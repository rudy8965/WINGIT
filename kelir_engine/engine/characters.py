"""CHARACTER LIBRARY.

Every character is defined ONCE here and drawn by the same code in every
shot, so silhouettes stay identical between scenes and between episodes.

Human characters use core.figure() (dark silhouette).  Pocong-type characters
are drawn as pale ivory shrouds (the
DNA's single allowed light accent) with dark skin parts (face, hands, feet).
"""
import math
from .core import figure, Layer, lerp, lantern, pelita

# id -> definition.  h = standing height in world px for a WIDE shot
#   kind: human | pocong
#   cast: key into core.CAST (human wardrobe/proportions)
#   aliases: words the story parser maps to this character
CHARACTERS = {
    # ---- named characters
    'sarmin':    dict(kind='human', cast='man', h=330, label='Pak Sarmin', aliases=['pak sarmin']),   # Sarmin at home (no helmet)
    'pak_wardi': dict(kind='human', cast='pak_wardi', h=320, label='Pak Wardi', prop='lantern',
                      aliases=['pak wardi', 'wardi', 'penjaga malam', 'hansip']),
    # ---- generic cast (from the master reference)
    'pocong':    dict(kind='pocong', h=300, variant='plain', label='Pocong', aliases=['pocong', 'sosok putih']),
    'bapak':     dict(kind='human', cast='man', h=330, label='Bapak', aliases=['bapak', 'ayah', 'pak ']),
    'kuli':      dict(kind='human', cast='sarmin', h=330, label='Kuli', aliases=['kuli', 'pekerja', 'tukang']),
    'mandor':    dict(kind='human', cast='joko', h=335, label='Mandor', aliases=['mandor']),
    'ibu':       dict(kind='human', cast='ibu', h=310, label='Ibu', aliases=['ibu', 'emak', 'mak ']),
    'nenek':     dict(kind='human', cast='mbah', h=300, label='Nenek', aliases=['nenek', 'mbah', 'simbah', 'eyang']),
    'kakek':     dict(kind='human', cast='kakek', h=315, label='Kakek', aliases=['kakek', 'mbah kakung']),
    'ustadz':    dict(kind='human', cast='ustadz', h=330, label='Ustadz', aliases=['ustadz', 'pak kyai', 'kyai']),
    'pemuda':    dict(kind='human', cast='pemuda', h=335, label='Pemuda', aliases=['pemuda', 'mas ']),
    'gadis':     dict(kind='human', cast='gadis', h=305, label='Gadis', aliases=['gadis', 'mbak']),
    'anak':      dict(kind='human', cast='ilham', h=235, label='Anak', aliases=['anak', 'bocah']),
    'anak_pr':   dict(kind='human', cast='anak_pr', h=225, label='Anak perempuan', aliases=['anak perempuan']),
    'warga':     dict(kind='human', cast='man', h=330, label='Warga', aliases=['warga', 'orang-orang', 'penduduk']),
}

POCONG_VARIANTS = {
    #           width  head  knot      extra
    'plain':    dict(w=1.0, head=0.14, knot='single', hunch=0, hair=False, waist=False),
}

SHROUD = (196, 188, 170)
SKIN = (24, 26, 32)


def pocong(G, D, x, y, h, variant='plain', face=1, t=0.0, lean=0.0):
    """G: ghost (ivory) layer, D: dark-skin layer.  (x,y) = feet on ground."""
    v = POCONG_VARIANTS[variant]
    w = v['w']
    hunch = math.radians(v['hunch'] + lean)
    sway = 0.012 * h * math.sin(t * 2.3)

    def P(u, off):  # u: 0 feet .. 1 top, off: lateral (+ = face side)
        yy = y - u * h
        lx = x + face * (off + math.sin(hunch) * u * u * h * 0.5) + sway * u
        return (lx, yy)

    prof = [(0.02, 0.070), (0.08, 0.085), (0.25, 0.100), (0.45, 0.108), (0.62, 0.100), (0.74, 0.080), (0.78, 0.060)]
    right = [P(u, r * h * w) for u, r in prof]
    left = [P(u, -r * h * w) for u, r in prof]
    G.poly(right + left[::-1])
    # loose hem flaps
    for k in (-1, 1):
        G.poly([P(0.06, k * 0.07 * h * w), P(0.0, k * 0.10 * h * w), P(0.03, k * 0.03 * h * w)])
    # head in the hood
    hr = v['head'] * h
    hx, hy = P(0.86, 0)
    G.ell(hx, hy, hr * 0.95, hr)
    # face window (dark skin), facing direction
    D.ell(hx + face * hr * 0.4, hy + hr * 0.12, hr * 0.42, hr * 0.56)
    # knot on top
    kx, ky = P(1.0, 0)
    if v['knot'] == 'bow':
        G.ell(kx - hr * 0.35, ky - hr * 0.05, hr * 0.32, hr * 0.22)
        G.ell(kx + hr * 0.35, ky - hr * 0.05, hr * 0.32, hr * 0.22)
        G.ell(kx, ky + hr * 0.05, hr * 0.15, hr * 0.15)
    else:
        G.ell(kx, ky + hr * 0.05, hr * 0.2, hr * 0.18)
        G.line([(kx, ky), (kx - hr * 0.25, ky - hr * 0.4)], hr * 0.14)
        G.line([(kx, ky), (kx + hr * 0.2, ky - hr * 0.45)], hr * 0.12)
    # neck cord (optional waist cord)
    a, b = P(0.745, -0.075 * h * w), P(0.745, 0.075 * h * w)
    D.line([a, b], max(2, 0.012 * h), cap=False)
    if v['waist']:
        D.line([P(0.44, -0.108 * h * w), P(0.44, 0.108 * h * w)], max(2, 0.01 * h), cap=False)
    if v['hair']:
        for k in range(5):
            sx = hx - face * hr * (0.2 + 0.15 * k)
            D.line([(sx, hy - hr * 0.6), (sx - face * hr * 0.25, hy + hr * (1.6 + 0.3 * (k % 2)))], max(2, hr * 0.12))
    # tied end at the feet, fold lines in the cloth
    G.poly([P(0.03, -0.05 * h * w), P(-0.045, -0.085 * h * w), P(-0.03, 0.0), P(-0.045, 0.085 * h * w), P(0.03, 0.05 * h * w)])
    # bare hands and feet
    for k in (-1, 1):
        D.ell(x + k * 0.035 * h + face * 0.02 * h, y - 0.005 * h, 0.03 * h, 0.012 * h)
    return dict(head=(hx, hy), hr=hr)


def lying(L, x, y, h, face=1, breath=0.0):
    """a human lying on a mat (sleeping / half asleep)."""
    L.poly([(x - face * 0.5 * h, y - 0.02 * h), (x + face * 0.1 * h, y - 0.06 * h - breath),
            (x + face * 0.35 * h, y - 0.1 * h - breath), (x + face * 0.42 * h, y - 0.04 * h), (x + face * 0.35 * h, y)])
    L.ell(x + face * 0.5 * h, y - 0.09 * h, 0.075 * h, 0.07 * h)


def draw_character(cid, layers, x, y, h, face=1, pose='stand', ph=0.0, t=0.0, lean=0.0, arms=None, moving=False):
    """Single entry point used by the renderer for every character."""
    c = CHARACTERS[cid]
    L, G, D, Wl = layers['sil'], layers['ghost'], layers['skin'], layers['white']
    if c['kind'] == 'pocong':
        return pocong(G, D, x, y, h, c['variant'], face, t, lean)
    if pose != 'lie':
        from .sprites import draw as _sprite
        info = _sprite(cid, pose, layers, x, y, h, face, ph, moving)
        if info:
            return info
    if pose == 'lie':
        lying(L, x, y, h, face, 0.01 * h * math.sin(t * 1.4))
        return dict(head=(x + face * 0.5 * h, y - 0.09 * h), hr=0.07 * h)
    info = figure(L, x, y, h, c['cast'], face=face, pose=pose, ph=ph, arms=arms, Wl=Wl, Dl=layers['detail'],
                  extra_lean=lean, t=t)
    if c.get('prop') == 'lantern' and pose in ('stand', 'walk') and info['hands']:
        hx, hy = info['hands'][-1]
        L.line([(hx, hy), (hx, hy + 0.05 * h)], max(1.5, 0.008 * h), cap=False)
        lantern(L, hx, hy + 0.05 * h + 0.09 * h, 0.0016 * h)
        info['light'] = (hx, hy + 0.11 * h, 0.0016 * h)
    return info
