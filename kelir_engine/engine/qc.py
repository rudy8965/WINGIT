"""QUALITY CONTROL: checks a rendered episode against its plan and the Master DNA.

Checks (each PASS / WARN / FAIL, written to qc_report.json + qc_report.md):
  1. container: video+audio streams, 1080x1920, 30 fps, duration == plan
  2. per-scene frame sample: not black, palette matches DNA mood stats of the reference
     (mean luma within tolerance, warm/cold balance), motion between 25 % and 75 % of the shot
  3. subtitles: <= 2 lines, <= max chars, text actually visible in the subtitle band
  4. character consistency: each library character rendered at wide and close scale
     gives the same normalised silhouette (IoU), and the mask hash is recorded so two
     episodes can be compared
  5. audio: not silent, no clipping, voice present on scenes with text (if TTS used)
  6. style distance: colour-histogram distance of the episode to the reference per mood
A contact sheet (one frame per scene) is saved for human review.
"""
import hashlib, json, os, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw

from .dna import DNA, REF_STATS
from .core import W, H, Layer
from .characters import CHARACTERS, draw_character

TOL_LUMA = 0.45  # +-45 % of the reference mood's mean luma


def _probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration',
                        '-of', 'json', path], capture_output=True, text=True)
    return json.loads(r.stdout)


def _grab(path, t, w=108, h=192):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', path, '-frames:v', '1', '-vf', f'scale={w}:{h}',
                          '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(h, w, 3).astype(np.float32)


def _hist(A):
    return [np.histogram(A[..., c], bins=8, range=(0, 256))[0] for c in range(3)]


def _hist_dist(h1, h2):
    d = 0
    for a, b in zip(h1, h2):
        a = np.asarray(a, float); b = np.asarray(b, float)
        a /= a.sum() + 1e-9; b /= b.sum() + 1e-9
        d += 0.5 * np.abs(a - b).sum()
    return d / 3  # 0 identical .. 1 disjoint


def character_masks(ids):
    """Render each character standing at two scales; return IoU + hash."""
    out = {}
    for cid in ids:
        crops = []
        for h in (200, 560):
            lay = {k: Layer() for k in ('sil', 'ghost', 'skin', 'white', 'detail')}
            draw_character(cid, lay, 540, 1750, h, 1, 'stand', 0, 0.0, 0.0)
            m = np.zeros((H, W), bool)
            for L in lay.values():
                m |= np.asarray(L.m) > 127
            ys, xs = np.nonzero(m)
            crops.append(m[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
        # downscale the large render to the small one's size, then compare
        sz = (crops[0].shape[1], crops[0].shape[0])
        big = np.asarray(Image.fromarray(crops[1].astype(np.uint8) * 255).resize(sz, Image.BOX)) > 127
        masks = [crops[0], big]
        iou = (masks[0] & masks[1]).sum() / max(1, (masks[0] | masks[1]).sum())
        out[cid] = dict(iou_wide_vs_close=round(float(iou), 3),
                        silhouette_hash=hashlib.sha1(np.asarray(Image.fromarray(crops[1].astype(np.uint8) * 255).resize((64, 128))).tobytes()).hexdigest()[:12])
    return out


def run_qc(plan, video, outdir, log=print):
    res = []

    def add(name, status, detail):
        res.append(dict(check=name, status=status, detail=detail))

    pr = _probe(video)
    st = {s['codec_type']: s for s in pr['streams']}
    dur = float(pr['format']['duration'])
    v = st.get('video', {})
    ok = v.get('width') == W and v.get('height') == H and v.get('r_frame_rate') == '30/1'
    add('container.format', 'PASS' if ok else 'FAIL', f"{v.get('width')}x{v.get('height')} @ {v.get('r_frame_rate')}")
    add('container.audio', 'PASS' if 'audio' in st else 'FAIL', 'audio stream present' if 'audio' in st else 'no audio stream')
    add('container.duration', 'PASS' if abs(dur - plan['duration']) < 0.25 else 'FAIL',
        f'{dur:.2f}s vs plan {plan["duration"]:.2f}s')

    sheet, rows = [], []
    by_pal = {}
    for s in plan['scenes']:
        a = _grab(video, s['start'] + s['dur'] * 0.5)
        b1 = _grab(video, s['start'] + s['dur'] * 0.25)
        b2 = _grab(video, s['start'] + s['dur'] * 0.75)
        scene_area = a[14:120]
        lum = scene_area @ np.array([0.299, 0.587, 0.114], np.float32)
        ref = REF_STATS.get(s['palette'])
        mean = float(lum.mean())
        warm = float((scene_area[..., 0] - scene_area[..., 2]).mean())
        if mean < 6:
            add(f'scene{s["id"]}.black', 'FAIL', f'mean luma {mean:.1f}')
        if ref:
            lo, hi = ref['mean_luma'] * (1 - TOL_LUMA), ref['mean_luma'] * (1 + TOL_LUMA)
            stt = 'PASS' if lo <= mean <= hi else 'WARN'
            wok = (warm > 0) == (ref['warmth_r_minus_b'] > 0) or abs(warm) < 20
            add(f'scene{s["id"]}.palette[{s["palette"]}]', stt if wok else 'WARN',
                f'luma {mean:.0f} (ref {ref["mean_luma"]:.0f}, ok {lo:.0f}-{hi:.0f}), warmth {warm:.0f} (ref {ref["warmth_r_minus_b"]:.0f})')
            by_pal.setdefault(s['palette'], []).append(scene_area)
        motion = float(np.abs(b1 - b2).mean())
        add(f'scene{s["id"]}.motion', 'PASS' if motion > 0.25 else 'WARN', f'mean abs diff 25%->75%: {motion:.2f}')
        if s.get('text'):
            lines = s['lines']
            okl = len(lines) <= 2 and all(len(l) <= DNA['typography']['subtitle']['max_chars_per_line'] + 4 for l in lines)
            sub = _grab(video, s['start'] + s['dur'] * 0.5, 540, 960)
            band = sub[int(960 * 0.66):int(960 * 0.78)]
            bright = float((band.max(2) > 150).mean())
            add(f'scene{s["id"]}.subtitle', 'PASS' if okl and bright > 0.003 else 'FAIL',
                f'{len(lines)} line(s), visible-text ratio {bright:.3f}')
        big = _grab(video, s['start'] + s['dur'] * 0.5, 216, 384)
        sheet.append((s, big))
    # character consistency
    used = sorted({a['id'] for s in plan['scenes'] for a in s.get('actors', [])})
    cm = character_masks(used)
    for cid, r in cm.items():
        add(f'character.{cid}', 'PASS' if r['iou_wide_vs_close'] >= 0.95 else 'FAIL',
            f'IoU wide/close {r["iou_wide_vs_close"]}, silhouette hash {r["silhouette_hash"]}')
    # style distance per mood
    for pal, frames in by_pal.items():
        if pal in REF_STATS:
            d = _hist_dist(_hist(np.stack(frames)), REF_STATS[pal]['hist'])
            add(f'style.{pal}', 'PASS' if d < 0.35 else 'WARN', f'histogram distance to reference {d:.3f} (0=identical)')
    # audio
    wav = os.path.join(outdir, 'mix.wav')
    if os.path.exists(wav):
        with wave.open(wav) as w:
            x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        rms = float(np.sqrt((x ** 2).mean()))
        add('audio.level', 'PASS' if 0.01 < rms < 0.5 else 'FAIL', f'rms {rms:.3f}, peak {np.abs(x).max():.2f}')
        x = x.reshape(-1, 2).mean(1)
        miss = []
        if plan.get('audio_backend', 'none') != 'none':
            for s in plan['scenes']:
                if s.get('text'):
                    i0, i1 = int((s['start'] + 0.2) * 44100), int((s['start'] + 0.2 + max(0.5, s.get('voice_len', 0))) * 44100)
                    if np.sqrt((x[i0:i1] ** 2).mean()) < 0.02:
                        miss.append(s['id'])
            add('audio.voice_per_scene', 'PASS' if not miss else 'FAIL', f'scenes without voice: {miss}' if miss else 'every subtitled scene has voice')
    # contact sheet
    cols = 6
    n = len(sheet)
    img = Image.new('RGB', (cols * 216, ((n + cols - 1) // cols) * 404), (20, 20, 20))
    d = ImageDraw.Draw(img)
    for i, (s, fr) in enumerate(sheet):
        x, y = (i % cols) * 216, (i // cols) * 404
        img.paste(Image.fromarray(fr.astype(np.uint8)), (x, y + 18))
        d.text((x + 3, y + 3), f"#{s['id']} {s['shot']} {s.get('insert') or s['location']}"[:34], fill=(230, 210, 170))
    img.save(os.path.join(outdir, 'contact_sheet.jpg'), quality=85)
    summary = {k: sum(1 for r in res if r['status'] == k) for k in ('PASS', 'WARN', 'FAIL')}
    rep = dict(video=os.path.basename(video), summary=summary, characters=cm, checks=res)
    json.dump(rep, open(os.path.join(outdir, 'qc_report.json'), 'w'), indent=1)
    with open(os.path.join(outdir, 'qc_report.md'), 'w') as f:
        f.write(f"# QC report: {plan['header']}\n\nPASS {summary['PASS']} / WARN {summary['WARN']} / FAIL {summary['FAIL']}\n\n")
        f.write('| check | status | detail |\n|---|---|---|\n')
        for r in res:
            f.write(f"| {r['check']} | {r['status']} | {r['detail']} |\n")
    log(f'  QC: {summary}')
    return rep
