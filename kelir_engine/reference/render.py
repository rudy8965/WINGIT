#!/usr/bin/env python3
"""Render the reconstruction.

  python3 reference/render.py stills 1 5 27 ...  -> output/reference_minta_kepala/qc/still_XX.png
  python3 reference/render.py video              -> output/reference_minta_kepala/_video_only.mp4
"""
import os, sys, subprocess, time
from multiprocessing import Pool
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), 'engine'))
sys.path.insert(0, HERE)
from core import *  # noqa
from shots import SHOTS, SUBS

DUR = 81.8
NF = int(round(DUR * FPS))
OUT = os.path.join(ROOT, 'output', 'reference_minta_kepala')


def fade(t, a, b, d=0.18):
    return clamp((t - a) / d) * clamp((b - t) / d)


def frame(fi):
    t = fi / FPS
    for a, b, fn in SHOTS:
        if a <= t < b or (fn is SHOTS[-1][2] and t >= a):
            img = fn(t - a, b - a, fi)
            break
    img = finish(img, fi, grain=4.5, vig=True)
    # header (story title) - fades out with the end card
    ha = 0.78 * (1 - clamp((t - 78.4) / 0.4))
    draw_text(img, [('minta kepala · bagian 1', F_HDR, 136, 0.2 * 41)], HDR_COL, ha, shadow=0.4)
    for a, b, lines, who in SUBS:
        al = fade(t, a, b)
        if al <= 0:
            continue
        n = len(lines)
        ys = [1440 - 64 * (n - 1 - i) for i in range(n)]
        if who:
            draw_text(img, [(who.lower(), F_NAME, ys[0] - 58, 0.18 * 30)], NAME_COL, al, 0.6)
            draw_text(img, [(l, F_SUB, y, 0) for l, y in zip(lines, ys)], DLG_COL, al)
        else:
            draw_text(img, [(l, F_SUB, y, 0) for l, y in zip(lines, ys)], SUB_COL, al)
    if t >= 78.6:  # end card
        al = clamp((t - 78.9) / 0.7)
        draw_text(img, [('Bersambung', F_END, 852, 0)], (236, 218, 190), al, 0)
        draw_text(img, [('bagian 2: dipanggil dari sungai', F_END2, 964, 0.12 * 34)], (186, 152, 110), al, 0)
    return np.clip(img, 0, 255).astype(np.uint8)


def stills(times):
    os.makedirs(os.path.join(OUT, 'qc'), exist_ok=True)
    for s in times:
        fi = int(round(float(s) * FPS))
        Image.fromarray(frame(fi)).save(os.path.join(OUT, 'qc', f'still_{float(s):05.1f}.png'))


def _job(fi):
    return frame(fi).tobytes()


def video(audio=None):
    os.makedirs(OUT, exist_ok=True)
    silent = os.path.join(OUT, '_video_only.mp4')
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
           '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
           '-movflags', '+faststart', silent]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    with Pool(os.cpu_count()) as pool:
        for i, b in enumerate(pool.imap(_job, range(NF), chunksize=4)):
            p.stdin.write(b)
            if i % 150 == 0:
                print(f'frame {i}/{NF}  {time.time() - t0:.0f}s', flush=True)
    p.stdin.close()
    p.wait()
    print('video done', time.time() - t0)
    return silent


if __name__ == '__main__':
    if sys.argv[1] == 'stills':
        stills(sys.argv[2:])
    else:
        video()
