"""Cut the character silhouettes out of the reference video into RGBA sprites.

usage: python3 tools/extract_sprites.py <reference.mp4>

Each spec = (name, time_s, bbox(x0,y0,x1,y1), seed(x,y), bar_rows)
 * dark pixels (luma < THR) inside bbox that are connected to the seed form the silhouette
 * subtitle / watermark glyphs punch holes in the mask: a morphological closing fills them
 * bar_rows: scaffold bars crossing the body are replaced by the body outline above/below them
 * bright pixels touching the silhouette (helmet, watch face) go to a separate white mask
Output: assets/sprites/<name>.png (L = silhouette alpha, white accents in the G channel of an RGBA image)
        assets/sprites/manifest.json (feet anchor, native height)
"""
import sys, json, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

THR = 52
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sprites')

SPECS = [
    # name, time, bbox, seed, options: bars (scaffold rows), erase (rects), white (keep bright accents), open_from (row)
    dict(name='joko', t=24.5, bbox=(380, 620, 720, 1650), seed=(500, 900)),
    dict(name='ilham_walk', t=55.0, bbox=(330, 650, 700, 1296), seed=(480, 880), open_from=1225),
    dict(name='ibu', t=49.0, bbox=(190, 590, 560, 1690), seed=(300, 840)),
    dict(name='sarmin_sit', t=60.5, bbox=(260, 610, 860, 1262), seed=(420, 900), want_white=True),
    dict(name='mbah', t=36.0, bbox=(480, 640, 900, 1200), seed=(600, 1000), erase=[(480, 1130, 560, 1200)]),
    dict(name='sarmin_walk', t=7.5, bbox=(290, 410, 580, 1225), seed=(420, 940), want_white=True,
         bars=[(742, 778), (1195, 1230)]),
]


def grab(video, t):
    p = f'/tmp/_ref_{t}.png'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', video, '-frames:v', '1', p], check=True)
    return Image.open(p).convert('RGB')


def flood(mask_img, seed):
    """connected component containing the seed (PIL flood fill on a 0/255 image)."""
    m = mask_img.copy()
    if m.getpixel(seed) == 0:  # snap to the nearest dark pixel
        a = np.asarray(m)
        ys, xs = np.nonzero(a)
        k = np.argmin((xs - seed[0]) ** 2 + (ys - seed[1]) ** 2)
        seed = (int(xs[k]), int(ys[k]))
    ImageDraw.floodfill(m, seed, 128)
    a = np.asarray(m)
    return Image.fromarray(((a == 128) * 255).astype(np.uint8))


def extract(video, name, t, bbox, seed, bars=(), erase=(), want_white=False, open_from=None):
    im = grab(video, t)
    g = np.asarray(im.convert('L'), np.float32)
    x0, y0, x1, y1 = bbox
    dark = np.zeros_like(g, np.uint8)
    dark[y0:y1, x0:x1] = (g[y0:y1, x0:x1] < THR) * 255
    d = Image.fromarray(dark)
    d = d.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))      # close text/watermark holes
    a = np.asarray(d).copy()
    for (ex0, ey0, ex1, ey1) in erase:
        a[ey0:ey1, ex0:ex1] = 0
    if open_from:                                    # drop thin grass blades around the feet
        low = Image.fromarray(a[open_from:]).filter(ImageFilter.MinFilter(13)).filter(ImageFilter.MaxFilter(13))
        a[open_from:] = np.minimum(a[open_from:], np.asarray(low))
    d = Image.fromarray(a)
    if bars:
        a = np.asarray(d).copy()
        for (b0, b1) in bars:
            k = np.ones(9)
            above = np.convolve(a[b0 - 3] > 0, k, 'same') > 0
            below = np.convolve(a[b1 + 3] > 0, k, 'same') > 0
            keep = above & below
            a[b0:b1] = keep[None, :] * 255
        d = Image.fromarray(a)
    body = flood(d, seed)
    # bright accents (helmet, watch face) that touch the silhouette
    bright = np.zeros_like(g, np.uint8)
    bright[y0:y1, x0:x1] = (g[y0:y1, x0:x1] > 205) * 255
    white = Image.new('L', body.size, 0)
    if want_white:
        near = (np.asarray(body.filter(ImageFilter.MaxFilter(9))) > 0) & (np.asarray(bright) > 0)
        bi = Image.fromarray(bright)
        ys0, xs0 = np.nonzero(near)
        done = np.zeros(bright.shape, bool)
        for yy, xx in list(zip(ys0, xs0))[::7]:
            if done[yy, xx]:
                continue
            comp_ = np.asarray(flood(bi, (int(xx), int(yy)))) > 0
            if comp_.sum() > 150:            # ignore specks and glyph pixels
                done |= comp_
        white = Image.fromarray((done * 255).astype(np.uint8))
    white = white.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
    # the watch / helmet sit inside the silhouette outline: fill them dark in the body mask too
    body_np = np.maximum(np.asarray(body), np.asarray(white))
    ys, xs = np.nonzero(body_np)
    bb = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    body_c = Image.fromarray(body_np).crop(bb).filter(ImageFilter.GaussianBlur(0.8))
    white_c = white.crop(bb)
    rgba = Image.merge('RGBA', (Image.new('L', body_c.size, 0), white_c, Image.new('L', body_c.size, 0), body_c))
    rgba.save(os.path.join(OUT, name + '.png'))
    w, h = body_c.size
    return dict(w=w, h=h, feet_x=0.5, src_t=t)


if __name__ == '__main__':
    video = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    man = {}
    for sp in SPECS:
        man[sp['name']] = extract(video, **sp)
        print(sp['name'], man[sp['name']])
    json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1)
