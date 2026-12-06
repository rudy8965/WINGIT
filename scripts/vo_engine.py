#!/usr/bin/env python3
"""Mesin voice over: narasi -> pembicara -> emosi -> sintesis (Gemini TTS, fallback Edge TTS) -> wav/mp3/srt/timeline.
Format naskah:  baris tanpa label = narator (ZEPHYR).  'DIMAS: teks'  atau  'DIMAS (takut): teks' = dialog.
Kunci: env GEMINI_API_KEY (jangan ditulis di berkas). --mock = nada uji tanpa API (HANYA uji pipeline, bukan suara).
"""
import argparse, array, base64, hashlib, json, os, re, shutil, subprocess, sys, time, urllib.request, urllib.error
from pathlib import Path
RATE = 24000
ROOT = Path(__file__).resolve().parents[1]
CFG = json.load(open(ROOT / 'data' / 'voices.json', encoding='utf-8'))
EMO = {'takut': 'FEAR', 'berbisik': 'WHISPER', 'bisik': 'WHISPER', 'kaget': 'SHOCK', 'terkejut': 'SHOCK', 'sedih': 'SAD', 'marah': 'ANGRY', 'menangis': 'CRYING', 'tertawa': 'LAUGHING', 'panik': 'PANIC', 'misterius': 'MYSTERIOUS', 'tegang': 'SUSPENSE', 'normal': 'NEUTRAL', 'horor': 'HORROR'}
RULES = [('CRYING', ['menangis', 'terisak']), ('LAUGHING', ['tertawa', 'terkekeh', 'cekikikan']), ('PANIC', ['panik', 'berlari', 'teriak', 'menjerit']), ('ANGRY', ['marah', 'membentak', 'murka']),
         ('WHISPER', ['berbisik', 'bisikan', 'lirih']), ('SHOCK', ['tiba-tiba', 'mendadak', 'seketika', 'terkejut']), ('FEAR', ['takut', 'gemetar', 'ketakutan', 'ngeri', 'merinding']),
         ('HORROR', ['hantu', 'pocong', 'mata hitam', 'jenazah', 'darah', 'tumbal']), ('SAD', ['sedih', 'kehilangan', 'duka']), ('SUSPENSE', ['perlahan', 'sunyi', 'hening', 'kemudian...']),
         ('MYSTERIOUS', ['konon', 'misterius', 'aneh', 'rahasia', 'dikenal', 'dahulu'])]

def sentences(line):
    return [s.strip() for s in re.split(r'(?<=[.!?…])["”]?\s+(?=["“A-Z0-9])', line) if s.strip()]

def parse(text):
    segs, flags = [], []
    known = set(CFG['profiles'])
    for raw in text.replace('\r', '').split('\n'):
        raw = raw.strip()
        if not raw: continue
        m = re.match(r'^([A-Z][A-Z0-9 ]{1,20}?)\s*(?:\(([^)]+)\))?\s*:\s+(.+)$', raw)
        if m:
            name, tag, body = m.group(1).strip(), (m.group(2) or '').lower(), m.group(3)
            if name not in known:
                flags.append(f'pembicara tidak dikenal "{name}" -> narator, mohon koreksi/tambah di data/voices.json'); sp, body = CFG['narrator'], raw
            else: sp = name
            for s in sentences(body): segs.append({'speaker': sp, 'text': s, 'tag': tag})
        else:
            for s in sentences(raw):
                if re.match(r'^["“]', s): flags.append(f'dialog tanpa label pembicara, dibacakan narator: {s[:50]}')
                segs.append({'speaker': CFG['narrator'], 'text': s, 'tag': ''})
    return segs, flags

def emotion(seg):
    low = seg['text'].lower(); prof = CFG['profiles'][seg['speaker']]
    if seg['tag']:
        for k, v in EMO.items():
            if k in seg['tag']: return v, 4
    hits, emo = 0, None
    for e, ws in RULES:
        n = sum(w in low for w in ws)
        if n and emo is None: emo = e
        hits += n if emo == e else 0
    emo = emo or prof['default_emotion']
    inten = min(5, 1 + hits + low.count('!') + (1 if '...' in low or '…' in low else 0) + (1 if seg['text'].isupper() else 0))
    return emo, inten

def pauses(emo, inten, text):
    pb = {'SUSPENSE': 0.5, 'SHOCK': 0.3, 'MYSTERIOUS': 0.2, 'HORROR': 0.3}.get(emo, 0.0)
    pa = 0.35 + (0.3 if text.rstrip().endswith(('...', '…')) else 0) + (0.15 if emo in ('SUSPENSE', 'FEAR') else 0)
    return round(pb, 2), round(pa, 2)

def run(cmd, **k): return subprocess.run(cmd, check=True, capture_output=True, **k)

def synth_gemini(prompt, voice, model, key):
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent'
    body = {'contents': [{'parts': [{'text': prompt}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}
    req = urllib.request.Request(url, json.dumps(body).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': key})
    err = ''
    for a in range(5):
        try:
            with urllib.request.urlopen(req, timeout=120) as r: d = json.load(r)
            return base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        except urllib.error.HTTPError as e:
            err = f'HTTP {e.code} {e.read().decode("utf-8", "ignore")[:200]}'
            if 'PerDay' in err or 'per day' in err.lower(): break
            if e.code in (429, 500, 503): time.sleep(65 if e.code == 429 else 8 * (a + 1)); continue
            break
        except (KeyError, IndexError): err = 'respons tanpa audio'; time.sleep(3)
    raise RuntimeError(err)

def synth_edge(text, voice, tmp):
    mp3 = tmp.with_suffix('.mp3')
    run(['edge-tts', '--voice', voice, '--text', text, '--write-media', str(mp3)])
    return run(['ffmpeg', '-y', '-i', str(mp3), '-f', 's16le', '-ac', '1', '-ar', str(RATE), '-'], ).stdout

def mock(text):
    d = max(0.6, len(text) / 14)
    return run(['ffmpeg', '-y', '-f', 'lavfi', '-i', f'sine=frequency=220:sample_rate={RATE}:duration={d}', '-f', 's16le', '-ac', '1', '-'], ).stdout

def fx(pcm, prof_fx, speed):
    f = []
    if speed != 1.0: f.append(f'atempo={speed}')
    if prof_fx == 'pocong': f += [f'asetrate={int(RATE*0.88)}', f'aresample={RATE}', 'aecho=0.8:0.6:60:0.25', 'lowpass=f=4500']
    if not f: return pcm
    return run(['ffmpeg', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-af', ','.join(f), '-f', 's16le', '-ac', '1', '-ar', str(RATE), '-'], input=pcm).stdout

def trim(pcm, thr=300):
    s = array.array('h'); s.frombytes(pcm[:len(pcm) // 2 * 2])
    if not s: return pcm
    a = next((i for i, v in enumerate(s) if abs(v) > thr), 0); b = next((i for i in range(len(s) - 1, -1, -1) if abs(s[i]) > thr), len(s) - 1)
    return s[max(0, a - 500):min(len(s), b + 1000)].tobytes()

def ts(x):
    h, m, s = int(x // 3600), int(x % 3600 // 60), x % 60
    return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s % 1) * 1000)):03d}'

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('narasi'); ap.add_argument('outdir')
    ap.add_argument('--model', default='gemini-3.1-flash-tts-preview'); ap.add_argument('--mock', action='store_true')
    ap.add_argument('--speed', type=float, default=1.0, help='pengali tempo global'); ap.add_argument('--cache', default=str(ROOT / '.tts_cache'))
    ap.add_argument('--no-edge', action='store_true')
    a = ap.parse_args(); out = Path(a.outdir); (out / 'audio_segments').mkdir(parents=True, exist_ok=True); (out / 'character_audio').mkdir(exist_ok=True); Path(a.cache).mkdir(exist_ok=True)
    text = open(a.narasi, encoding='utf-8').read(); segs, flags = parse(text)
    key = os.environ.get('GEMINI_API_KEY')
    if not key and not a.mock: print('GEMINI_API_KEY tidak ada: hanya Edge TTS yang dipakai.', file=sys.stderr)
    log = {'gemini': 0, 'edge': 0, 'cache': 0, 'mock': 0, 'gagal': 0}
    t, mix, items = 0.0, bytearray(), []
    for k, s in enumerate(segs):
        prof = CFG['profiles'][s['speaker']]; emo, inten = emotion(s); pb, pa = pauses(emo, inten, s['text'])
        instr = f"Bacakan dalam bahasa Indonesia {CFG['emosi'][emo]}" + (', intensitas tinggi' if inten >= 4 else '') + f", gaya {prof['speaking_style']}, tempo natural"
        prompt = f'{instr}: {s["text"]}'
        ck = Path(a.cache) / (hashlib.sha1(f'{a.model}|{prof["voice_id"]}|{prompt}'.encode()).hexdigest() + '.pcm')
        src = ''
        if a.mock: pcm, src = mock(s['text']), 'mock'
        elif ck.exists(): pcm, src = ck.read_bytes(), 'cache'
        else:
            pcm = None
            if key:
                try: pcm = synth_gemini(prompt, prof['voice_id'], a.model, key); src = 'gemini'
                except Exception as e: print(f'  [{k}] Gemini gagal: {e}', file=sys.stderr)
            if pcm is None and not a.no_edge and shutil.which('edge-tts'):
                try: pcm = synth_edge(s['text'], prof['edge_voice'], out / 'audio_segments' / f'e{k}'); src = 'edge'
                except Exception as e: print(f'  [{k}] Edge TTS gagal: {e}', file=sys.stderr)
            if pcm is None: log['gagal'] += 1; sys.exit(f'Sintesis segmen {k} gagal (Gemini dan Edge). Tidak ada audio palsu dibuat.')
            if src == 'gemini': ck.write_bytes(pcm)
        log[src] += 1
        pcm = trim(fx(trim(pcm), prof['fx'], round(prof['speed'] * a.speed, 3)))
        (out / 'audio_segments' / f'{k:03d}_{s["speaker"].replace(" ", "_")}.pcm').write_bytes(pcm)
        dur = len(pcm) / 2 / RATE; st = t + pb
        mix += b'\0\0' * int(pb * RATE) + pcm + b'\0\0' * int(pa * RATE)
        items.append({'k': k, 'start': round(t, 3), 'end': round(st + dur + pa, 3), 'text': s['text'], 'speech': [round(st, 3), round(st + dur, 3)], 'speaker': s['speaker'], 'emotion': emo, 'intensity': inten, 'pause_before': pb, 'pause_after': pa, 'source': src})
        t = st + dur + pa; print(k, s['speaker'], emo, inten, src, round(dur, 2), s['text'][:40], flush=True)
    # master + stem
    def wav(path, pcm, af=None):
        cmd = ['ffmpeg', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-'] + (['-af', af] if af else []) + [str(path)]
        run(cmd, input=bytes(pcm))
    wav(out / 'voiceover.wav', mix, 'loudnorm=I=-16:TP=-1.5:LRA=11')
    run(['ffmpeg', '-y', '-i', str(out / 'voiceover.wav'), '-b:a', '192k', str(out / 'voiceover.mp3')])
    for sp in sorted({i['speaker'] for i in items}):
        st = bytearray(len(mix))
        for i in items:
            if i['speaker'] != sp: continue
            p = (out / 'audio_segments' / f'{i["k"]:03d}_{sp.replace(" ", "_")}.pcm').read_bytes(); o = int(i['speech'][0] * RATE) * 2
            st[o:o + len(p)] = p[:max(0, len(st) - o)]
        wav(out / 'character_audio' / f'{sp.replace(" ", "_")}.wav', st)
    shutil.copy(out / 'character_audio' / f'{CFG["narrator"]}.wav', out / 'audio_narator_ZEPHYR.wav') if (out / 'character_audio' / f'{CFG["narrator"]}.wav').exists() else None
    # SRT + berkas data
    with open(out / 'subtitle.srt', 'w', encoding='utf-8') as f:
        for n, i in enumerate(items, 1):
            lab = '' if i['speaker'] == CFG['narrator'] else f"{i['speaker']}: "
            f.write(f"{n}\n{ts(i['speech'][0])} --> {ts(i['speech'][1])}\n{lab}{i['text']}\n\n")
    sys.path.insert(0, str(ROOT / 'scripts'))
    try:
        import narasi_ke_shot as ns; prev = None
        for i in items: i['scene_id'] = prev = ns.scene_of(i['text'].lower(), prev)
    except Exception: pass
    (out / 'narration.txt').write_text(text, encoding='utf-8')
    json.dump([{k: v for k, v in i.items() if k in ('k', 'speaker', 'text', 'emotion', 'intensity')} for i in items], open(out / 'dialogue.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump([{k: v for k, v in i.items() if k in ('k', 'emotion', 'intensity', 'pause_before', 'pause_after')} for i in items], open(out / 'emotion_analysis.json', 'w', encoding='utf-8'), indent=1)
    json.dump(CFG['profiles'], open(out / 'character_voice_profiles.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump(items, open(out / 'scene_timeline.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump(items, open(out / 'timings.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    json.dump({'peringatan': flags, 'sumber': log, 'durasi_detik': round(t, 2), 'model': a.model, 'mock': a.mock}, open(out / 'laporan.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('SELESAI', round(t, 1), 'dtk', log, f'{len(flags)} peringatan')
    for f in flags: print(' !', f)

if __name__ == '__main__': main()
