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
    'ardi':      dict(kind='human', cast='pemuda', h=335, label='Ardi', aliases=['ardi']),
    'kuntilanak': dict(kind='pocong', h=330, variant='kunti', label='Perempuan', aliases=['perempuan', 'sosok perempuan']),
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
    'kunti':    dict(w=0.8, head=0.12, knot='single', hunch=0, hair=True, waist=False),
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


def kunti(G, D, x, y, h, face=1, t=0.0, lean=0.0):
    """long-haired woman in a tattered white dress, floating above the ground, face hidden by her hair."""
    sway = 0.05 * math.sin(t * 1.7)
    fl = 0.07 * h + 0.012 * h * math.sin(t * 1.3)          # floats
    y = y - fl

    def P(u, off):
        return (x + face * off + sway * u * u * h * 0.6 + math.radians(lean) * u * u * h * 0.5, y - u * h)

    prof = [(0.0, 0.085), (0.10, 0.075), (0.30, 0.060), (0.50, 0.062), (0.66, 0.072), (0.74, 0.062), (0.78, 0.030)]
    right = [P(u, r * h * 1.45) for u, r in prof]
    left = [P(u, -r * h * 1.45) for u, r in prof]
    G.poly(right + left[::-1])
    for k in range(6):                                      # ragged hem
        a0 = (-0.085 + k * 0.034) * 1.45
        G.poly([P(0.02, a0 * h), P(-0.05 - 0.02 * (k % 2), (a0 + 0.025) * h), P(0.02, (a0 + 0.049) * h)])
    hx, hy = P(0.86, 0)
    hr = 0.062 * h
    G.ell(hx, hy, hr, hr * 1.1)
    for sgn in (-1, 1):                                     # thin arms hanging
        G.line([P(0.72, sgn * 0.065 * h), P(0.46, sgn * 0.085 * h + face * 0.01 * h), P(0.30, sgn * 0.07 * h + face * 0.04 * h)],
               0.032 * h)
    # hair: covers the face and falls past the waist
    D.ell(hx, hy - hr * 0.1, hr * 1.18, hr * 1.2)
    wob = 0.01 * h * math.sin(t * 2.0)
    top = [P(0.93, -0.07 * h), P(0.95, 0.0), P(0.93, 0.07 * h)]
    side_r = [P(0.80, 0.085 * h), P(0.62, 0.08 * h)]
    tips = []                                               # long pointed strands ending around the waist
    for k in range(6):
        off = (0.07 - k * 0.028) * h
        ln = 0.44 + 0.05 * ((k * 7) % 3) + 0.01 * math.sin(t * 2.0 + k)
        tips += [P(ln + 0.03, off - 0.012 * h + wob * (k % 2)), P(ln - 0.03 * (k % 2), off - 0.028 * h)]
    side_l = [P(0.62, -0.08 * h), P(0.80, -0.085 * h)]
    D.poly(top + side_r + tips + side_l)                   # hair curtain over face and chest
    return dict(head=(hx, hy), hr=hr * 1.2)


def motorbike(layers, x, y, h, face, ph, t, who, moving):
    """motorcycle in profile with a seated rider (cast entry `who`); (x,y) = ground under the middle."""
    L, Wl = layers['sil'], layers['white']
    f = face
    R = 0.19 * h
    wb = 0.74 * h
    rear = (x - f * wb / 2, y - R)
    front = (x + f * wb / 2, y - R)
    bob = 0.006 * h * math.sin(ph * 2) if moving else 0.0
    for cx_, cy_ in (rear, front):
        L.ring(cx_, cy_, R, R, 0.04 * h)
        L.ell(cx_, cy_, 0.035 * h, 0.035 * h)
        for k in range(4):
            a = ph * (3.0 if moving else 0.0) + k * math.pi / 4
            L.line([(cx_ - R * math.cos(a), cy_ - R * math.sin(a)), (cx_ + R * math.cos(a), cy_ + R * math.sin(a))], 0.008 * h)
    # fork, handlebar, headlight
    top = (front[0] - f * 0.07 * h, y - 0.60 * h - bob)
    L.line([front, top], 0.03 * h)
    L.line([top, (top[0] - f * 0.05 * h, top[1] - 0.035 * h)], 0.024 * h)
    L.ell(front[0] + f * 0.01 * h, top[1] + 0.03 * h, 0.034 * h, 0.04 * h)
    # mudguards
    L.poly([(front[0] - f * 0.12 * h, front[1] - R * 1.12), (front[0] + f * 0.12 * h, front[1] - R * 1.05),
            (front[0] + f * 0.12 * h, front[1] - R * 0.9), (front[0] - f * 0.12 * h, front[1] - R * 0.98)])
    L.poly([(rear[0] - f * 0.14 * h, rear[1] - R * 1.0), (rear[0] + f * 0.1 * h, rear[1] - R * 1.08),
            (rear[0] + f * 0.1 * h, rear[1] - R * 0.92), (rear[0] - f * 0.14 * h, rear[1] - R * 0.84)])
    # frame, tank, seat, engine, exhaust
    L.poly([(rear[0], rear[1] - 0.02 * h), (x - f * 0.16 * h, y - 0.44 * h - bob), (x + f * 0.10 * h, y - 0.51 * h - bob),
            (top[0], top[1] + 0.02 * h), (front[0] - f * 0.03 * h, front[1] + 0.02 * h), (x + f * 0.05 * h, y - 0.17 * h),
            (x - f * 0.12 * h, y - 0.18 * h)])
    L.ell(x + f * 0.02 * h, y - 0.24 * h, 0.12 * h, 0.09 * h)
    L.poly([(x - f * 0.20 * h, y - 0.42 * h - bob), (x - f * 0.02 * h, y - 0.44 * h - bob), (x - f * 0.02 * h, y - 0.48 * h - bob),
            (x - f * 0.20 * h, y - 0.47 * h - bob)])
    L.line([(x - f * 0.05 * h, y - 0.12 * h), (rear[0] - f * 0.2 * h, y - 0.12 * h)], 0.03 * h)
    # rider
    info = figure(L, x - f * 0.06 * h, y - 0.19 * h - bob, h, who, face=face, pose='sit_stool', ph=0.0,
                  arms=[(70, -20), (66, -18)], legs=[(88, -78), (80, -74)], lean=16, Wl=Wl, Dl=layers['detail'], t=t)
    info['light'] = (front[0] + f * 0.045 * h, top[1] + 0.03 * h, 0.0016 * h)
    info['head'] = info.get('head')
    return info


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
        if c['variant'] == 'kunti':
            return kunti(G, D, x, y, h, face, t, lean)
        return pocong(G, D, x, y, h, c['variant'], face, t, lean)
    if pose == 'ride':
        return motorbike(layers, x, y, h, face, ph, t, c['cast'], moving)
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
