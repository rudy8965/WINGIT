"""KELIR ENGINE command line.

  python -m engine produce stories/<file>.txt            narration -> final video (+ QC)
  python -m engine plan    stories/<file>.txt            only build output/<name>/plan.json
  python -m engine render  output/<name>/plan.json       render an (edited) plan
  python -m engine preview stories/<file>.txt            one still per scene (fast check)
  python -m engine library                               list characters, locations, inserts

Run from the kelir_engine/ folder.
"""
import argparse, json, os, shutil, subprocess, sys, time

from .story import plan_story, finalize
from .characters import CHARACTERS
from .environments import LOCATIONS, INSERTS
from .dna import ROOT


def _outdir(name):
    d = os.path.join(ROOT, 'output', name)
    os.makedirs(d, exist_ok=True)
    return d


def _name(path):
    return os.path.splitext(os.path.basename(path))[0]


def cmd_plan(story, tts='auto', log=print, narasi=None):
    from .audio import detect_backend, voice_scenes
    raw = open(story, encoding='utf-8').read()
    plan = plan_story(raw)
    out = _outdir(_name(story))
    if narasi:                       # an existing narration recording replaces the synthetic voice
        from .align import align_scenes
        voice_scenes(plan, os.path.join(out, 'voice'), 'none', log)
        align_scenes(plan, os.path.abspath(narasi), log)
    else:
        backend = detect_backend(None if tts == 'auto' else tts)
        voice_scenes(plan, os.path.join(out, 'voice'), backend, log)
    finalize(plan)
    json.dump(plan, open(os.path.join(out, 'plan.json'), 'w'), indent=1, ensure_ascii=False)
    log(f'  plan: {len(plan["scenes"])} scenes, {plan["duration"]:.1f}s -> {out}/plan.json')
    return plan, out


def cmd_render(plan, out, log=print):
    from .render import render_video
    from .audio import build_mix
    from .qc import run_qc
    finalize(plan)
    vid = os.path.join(out, '_video.mp4')
    render_video(plan, vid, log=log)
    wav = build_mix(plan, os.path.join(out, 'mix.wav'), log)
    final = os.path.join(out, f'{os.path.basename(out)}.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', final], check=True)
    os.remove(vid)
    log(f'  final video: {final}')
    run_qc(plan, final, out, log)
    return final


def cmd_preview(plan, out, log=print):
    from .render import still
    from PIL import Image
    d = os.path.join(out, 'preview'); os.makedirs(d, exist_ok=True)
    paths = []
    for s in plan['scenes']:
        p = os.path.join(d, f"scene_{s['id']:03d}.png")
        still(plan, s['start'] + s['dur'] * 0.6, p)
        paths.append(p)
    cols = 6
    sheet = Image.new('RGB', (cols * 270, ((len(paths) + cols - 1) // cols) * 480))
    for i, p in enumerate(paths):
        sheet.paste(Image.open(p).resize((270, 480)), ((i % cols) * 270, (i // cols) * 480))
    sheet.save(os.path.join(out, 'preview_sheet.jpg'), quality=85)
    log(f'  preview sheet: {out}/preview_sheet.jpg')


def main():
    ap = argparse.ArgumentParser(prog='python -m engine', description='KELIR ENGINE: narasi -> video kelir')
    ap.add_argument('cmd', choices=['produce', 'plan', 'render', 'preview', 'library'])
    ap.add_argument('path', nargs='?')
    ap.add_argument('--narasi', default=None, help='existing narration .wav: scenes are timed to it')
    ap.add_argument('--tts', default='auto', help='auto | edge | mbrola | espeak | none')
    a = ap.parse_args()
    t0 = time.time()
    if a.cmd == 'library':
        print('CHARACTERS:'); [print(f'  {k:10s} {v["label"]:15s} kind={v["kind"]:7s} aliases={v["aliases"]}') for k, v in CHARACTERS.items()]
        print('LOCATIONS:'); [print(f'  {k:16s} interior={v["interior"]!s:5s} keywords={v["keywords"]}') for k, v in LOCATIONS.items()]
        print('INSERTS:'); [print(f'  {k:8s} keywords={v["keywords"]}') for k, v in INSERTS.items()]
        return
    if a.cmd == 'render':
        plan = json.load(open(a.path)); out = os.path.dirname(os.path.abspath(a.path))
        cmd_render(plan, out)
    elif a.cmd == 'plan':
        cmd_plan(a.path, a.tts, narasi=a.narasi)
    elif a.cmd == 'preview':
        plan, out = cmd_plan(a.path, 'none')
        cmd_preview(plan, out)
    else:
        plan, out = cmd_plan(a.path, a.tts, narasi=a.narasi)
        cmd_render(plan, out)
    print(f'done in {time.time() - t0:.0f}s')


if __name__ == '__main__':
    main()
