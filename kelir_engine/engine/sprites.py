"""Character sprites cut out of the master reference video (tools/extract_sprites.py).

A sprite is one real pose from the reference.  A character uses its sprite for the poses listed in
SPRITE_MAP and falls back to the procedural figure() for every other pose, so any story still renders.
All sprites face right; they are mirrored when the actor faces left.
"""
import os, math
from PIL import Image


def lerp(a, b, t):
    return a + (b - a) * t

DIR = os.path.join(os.path.dirname(__file__), '..', 'assets', 'sprites')
_CACHE = {}

# character id -> list of (poses, sprite name, height as fraction of the character's h, bottom offset as fraction of h)
#   bottom offset > 0 lifts the sprite bottom above the ground (busts that end at the hip)
SPRITE_MAP = {
    'mandor': [(('stand', 'talk', 'look', 'reach'), 'joko', 1.0, 0.0)],
    'anak':   [(('walk', 'run'), 'ilham_walk', 1.0, 0.0)],
    'ibu':    [(('stand', 'talk', 'look', 'walk'), 'ibu', 1.0, 0.0)],
    'kuli':   [(('walk', 'run'), 'sarmin_walk', 1.0, 0.0),
               (('sit_stool', 'sit_floor', 'kneel', 'talk'), 'sarmin_sit', 0.66, 0.26)],
    'sarmin': [(('stand', 'talk', 'look', 'reach', 'sit_stool', 'sit_floor', 'kneel'), 'sarmin_sit', 0.66, 0.26)],
    'bapak':  [(('sit_stool', 'sit_floor', 'kneel', 'talk'), 'sarmin_sit', 0.66, 0.26)],
    'nenek':  [(('sit_stool', 'sit_floor', 'kneel', 'sit'), 'mbah', 0.62, 0.27)],
}

# busts end at the hip: a skirt / lap mass (left, right edge as fractions of sprite width) joins them to the ground
FILL = {
    'mbah': (-0.42, 0.46, 1.25),
    'sarmin_sit': (-0.50, 0.12, 1.35),
}


def load(name):
    if name not in _CACHE:
        im = Image.open(os.path.join(DIR, name + '.png')).convert('RGBA')
        r, g, b, a = im.split()
        _CACHE[name] = (a, g, im.width / im.height)
    return _CACHE[name]


def pick(cid, pose):
    for poses, name, hf, off in SPRITE_MAP.get(cid, ()):
        if pose in poses and os.path.exists(os.path.join(DIR, name + '.png')):
            return name, hf, off
    return None


def draw(cid, pose, layers, x, y, h, face, ph, moving):
    """draw the sprite for (cid, pose) and return a figure-like info dict, or None when there is none."""
    sp = pick(cid, pose)
    if not sp:
        return None
    name, hf, off = sp
    alpha, white, aspect = load(name)
    sh = h * hf
    bob = 0.012 * h * abs(math.sin(ph)) if moving else 0.0
    bottom = y - off * h - bob
    w = sh * aspect
    layers['sil'].paste(alpha, x, bottom, w, sh, face)
    layers['white'].paste(white, x, bottom, w, sh, face)
    if name in FILL and off > 0:
        l, r, flare = FILL[name]
        lay = layers['sil']
        a, b = x + face * l * w, x + face * r * w
        lay.poly([(a, bottom - 0.02 * h), (b, bottom - 0.02 * h), (lerp(b, x + face * r * w * flare, 1), y), (x + face * l * w * flare, y)])
    return dict(head=(x, bottom - sh * 0.93), hr=0.07 * h, hands=[], sprite=name)
