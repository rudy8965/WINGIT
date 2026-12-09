"""Shot-by-shot reconstruction of 'Minta Kepala - Bagian 1' (81.8 s, 1080x1920).

Each shot function takes (t, T, fi): local time, shot length, global frame
index, and returns a float32 HxWx3 image (text is added later in render.py).
Cut times were measured from the reference with frame-difference analysis.
"""
import math
import numpy as np
from PIL import Image, ImageFilter
from core import *

ORANGE = [(0.0, (30, 10, 3)), (0.12, (62, 22, 6)), (0.33, (150, 60, 18)), (0.52, (196, 88, 28)),
          (0.64, (130, 52, 16)), (0.70, (52, 21, 8)), (1.0, (12, 5, 2))]
GROUND = (38, 16, 6)


def sunset_bg(key, gx=0.3, gy=0.48, gr=430, gs=0.65, stops=ORANGE):
    return make_bg(key, stops, [(gx, gy, gr, (255, 135, 45), gs)])


# ------------------------------------------------------------------ S01
def s01(t, T, fi):  # wide scaffold, two workers
    cam = Cam(1 + 0.035 * ease(t / T), 560, 1000)
    img = sunset_bg('s01')
    far = Layer(cam)
    far.rect(960, 1175, 1090, 1300); far.rect(990, 1140, 1040, 1180)
    comp(img, far, (70, 28, 9), 0.55, 3)
    g = Layer(cam)
    g.poly([(0, 1292), (300, 1285), (600, 1298), (900, 1288), (1080, 1294), (1080, 1920), (0, 1920)])
    comp(img, g, GROUND, 1, 2)
    hz = Layer(cam)
    hz.rect(500, 600, 700, 1322)
    comp(img, hz, (72, 28, 8), 0.6, 2)
    L = Layer(cam); Wl = Layer(cam); Dl = Layer(cam)
    rebar(L, 515, 685, 602, 85, 10, 3, seed=2)
    scaffold(L, [380, 525, 670, 810], [680, 855, 1030, 1210], 345, 850, 470, 1330,
             diag=[((385, 1205), (520, 1035)), ((675, 1030), (805, 860)), ((385, 855), (520, 685)), ((675, 680), (805, 520))])
    L.line([(385, 470), (385, 395), (450, 395)], 7, cap=False)
    L.line([(450, 395), (450, 410)], 3, cap=False)
    lamp_shade(L, 450, 410, 30, 18)
    hammer = math.sin(t * 7.0)
    figure(L, 765, 850, 300, 'worker', face=-1, arms=[(20, 20), (95 + 18 * hammer, -35 - 15 * hammer)])
    figure(L, 425, 1205, 300, 'worker', face=1, pose='walk', ph=t * 2.2, sack=True,
           arms=[(160, 30), (-10 * math.sin(t * 2.2), 15)])
    # foreground mound with grass
    L.poly([(0, 1236), (150, 1230), (225, 1248), (255, 1300), (255, 1920), (0, 1920)])
    grass(L, 0, 140, 1238, 18, 22, seed=5)
    comp(img, L, SIL, 1, 1.0)
    comp(img, Wl, WHITE, 1, 0.8)
    glow(img, 450, 432, 30, (255, 170, 80), 0.5, cam=cam)
    return img


# ------------------------------------------------------------------ S02
def s02(t, T, fi):  # pillar top close-up
    cam = Cam(1 + 0.04 * ease(t / T), 540, 980)
    img = sunset_bg('s02', 0.5, 0.42, 500, 0.7)
    hz = Layer(cam)
    hz.poly([(480, 720), (940, 720), (990, 1920), (430, 1920)])
    comp(img, hz, (48, 19, 6), 0.88, 2)
    L = Layer(cam)
    rebar(L, 500, 920, 722, 200, 11, 5, seed=4)
    L.line([(180, -50), (180, 1970)], 20, cap=False)
    L.line([(880, -50), (880, 1970)], 20, cap=False)
    L.line([(140, 560), (900, 560)], 15, cap=False)
    L.line([(40, 1350), (1100, 1332)], 18, cap=False)
    L.line([(880, 450), (780, 450)], 10, cap=False)
    L.line([(780, 450), (780, 482)], 3, cap=False)
    lamp_shade(L, 780, 480, 70, 26)
    comp(img, L, SIL, 1, 1.0)
    glow(img, 780, 512, 28, (255, 170, 80), 0.45, cam=cam)
    return img


# ------------------------------------------------------------------ S03
def s03(t, T, fi):  # father walking on scaffold plank (tracking)
    cam = Cam()
    img = sunset_bg('s03', 0.55, 0.38, 420, 0.75)
    off = -70 * t
    L = Layer(cam); Wl = Layer(cam)
    for x in (-100, 230, 600, 930, 1260, 1590):
        L.line([(x + off, 0), (x + off, 1920)], 16, cap=False)
    L.line([(-20, 762), (1100, 762)], 16, cap=False)
    L.line([(-20, 1212), (1100, 1212)], 24, cap=False)
    ph = t * 4.6
    figure(L, 490, 1200, 820, 'sarmin', face=1, pose='walk', ph=ph, Wl=Wl, sack=True,
           arms=[(175, -125), (-16 * math.sin(ph + math.pi), 14)], show_watch=False)
    figure(L, -30 + off * 0.3, 1200, 820, 'worker', face=1, pose='walk', ph=ph + 1.3)
    comp(img, L, SIL, 1, 1.0)
    comp(img, Wl, WHITE, 1, 0.8)
    return img


# ------------------------------------------------------------------ S04
def s04(t, T, fi):  # arm with wristwatch gripping the pole
    cam = Cam(1 + 0.02 * t / T)
    img = make_bg('s04', [(0, (70, 25, 6)), (0.4, (200, 92, 30)), (0.7, (150, 62, 18)), (1, (40, 15, 4))],
                  [(0.62, 0.46, 420, (255, 130, 40), 0.7)])
    hz = Layer(cam)
    hz.rect(-10, 380, 1090, 420); hz.rect(220, -10, 262, 1930)
    comp(img, hz, (60, 22, 6), 0.4, 14)
    L = Layer(cam); Wl = Layer(cam); Dl = Layer(cam)
    L.line([(622, -20), (622, 1940)], 20, cap=False)
    dy = 6 * math.sin(t * 1.7)
    L.taper([(-60, 1640), (200, 1420), (420, 1200), (560, 1060 + dy), (600, 1000 + dy)], 120, 72)
    L.poly([(585, 960 + dy), (640, 935 + dy), (660, 965 + dy), (650, 1030 + dy), (600, 1045 + dy)])
    for k in range(3):
        L.line([(600, 975 + k * 20 + dy), (642, 968 + k * 22 + dy)], 12)
    watch(Wl, Dl, 523, 1090 + dy, 34, t + 9)
    comp(img, L, SIL, 1, 1.0)
    comp(img, Wl, WHITE, 1, 0.7)
    comp(img, Dl, SIL, 1, 0.5)
    return img


# ------------------------------------------------------------------ S05
def s05(t, T, fi):  # slametan: villagers seated before the pillar
    cam = Cam(1 + 0.04 * ease(t / T), 560, 1080)
    img = make_bg('s05', [(0, (40, 13, 3)), (0.2, (110, 42, 10)), (0.45, (200, 92, 30)), (0.58, (235, 125, 45)),
                          (0.6, (60, 24, 8)), (1, (12, 5, 2))], [(0.5, 0.58, 480, (255, 150, 60), 0.6, 0.45)])
    hz = Layer(cam)
    hz.rect(760, 480, 920, 1140)
    comp(img, hz, (95, 40, 12), 0.5, 2)
    L = Layer(cam)
    rebar(L, 770, 910, 482, 70, 8, 3, seed=8)
    L.rect(-20, 1140, 1100, 1940)
    sway = math.sin(t * 1.3)
    figure(L, 70, 1142, 280, 'woman', face=1, pose='sit_floor', extra_lean=sway)
    figure(L, 165, 1142, 270, 'mbah', face=1, pose='sit_floor')
    # offerings: bowl with spikes, tumpeng cones, small bowls
    L.ell(400, 1125, 60, 22); L.rect(342, 1118, 458, 1142)
    for k in range(7):
        a = math.pi * (0.15 + 0.7 * k / 6)
        L.line([(400 + math.cos(a) * 40, 1110), (400 + math.cos(a) * 70, 1092 - math.sin(a) * 18)], 4)
    L.poly([(585, 1140), (600, 1095), (615, 1140)])
    L.poly([(500, 1140), (510, 1112), (520, 1140)])
    L.ell(470, 1136, 22, 8); L.ell(545, 1136, 18, 7); L.ell(655, 1136, 20, 8)
    figure(L, 770, 1142, 290, 'man', face=-1, pose='sit_floor')
    figure(L, 860, 1142, 280, 'man', face=-1, pose='sit_floor', extra_lean=-sway)
    figure(L, 1005, 1145, 340, 'worker', face=-1, arms=[(8, 12), (-6, 10)])
    comp(img, L, SIL, 1, 1.0)
    sm = Layer(cam)
    pts = [(580 + 14 * math.sin(k * 0.35 + t * 1.8) * (k / 16), 1112 - k * 14) for k in range(18)]
    sm.taper(pts, 5, 2)
    comp(img, sm, (70, 30, 12), 0.55, 2)
    return img


# ------------------------------------------------------------------ S06
def s06(t, T, fi):  # buffalo head lowered into the pit, then buried
    cam = Cam()
    img = make_bg('s06', [(0, (8, 3, 1)), (0.2, (40, 14, 4)), (0.45, (170, 75, 22)), (0.56, (240, 130, 50)),
                          (0.6, (70, 28, 9)), (1, (12, 5, 2))], [(0.5, 0.56, 380, (255, 160, 70), 0.55, 0.6)])
    sh = Layer(cam)
    sh.rect(700, 0, 1080, 1140)
    add_layer(img, sh, (90, 55, 25), 0.5, 40)
    L = Layer(cam)
    L.poly([(-10, 1105), (120, 1080), (250, 1098), (380, 1108), (700, 1110), (860, 1085), (980, 1092), (1090, 1100),
            (1090, 1930), (-10, 1930)])
    comp(img, L, (40, 17, 6), 1, 2)
    pit = Layer(cam)
    pit.ell(540, 1185, 390, 92)
    comp(img, pit, (9, 4, 1), 1, 3)
    A = Layer(cam)
    d1, d2 = 1.35, 2.2
    if t < d1:
        f = ease(t / d1)
        hy = lerp(680, 1150, f)
        lh, rh = (400, hy - 20), (690, hy - 20)
        A.taper([(300, -60), (330, 250), (lh[0], lh[1])], 70, 50)
        A.taper([(780, -60), (760, 250), (rh[0], rh[1])], 70, 50)
        hd = Layer(cam)
        hd.poly([(395, hy - 60), (685, hy - 60), (700, hy + 40), (660, hy + 85), (420, hy + 85), (380, hy + 40)])
        hd.line([(400, hy - 50), (330, hy - 95), (310, hy - 70)], 16)
        hd.line([(680, hy - 50), (750, hy - 95), (770, hy - 70)], 16)
        if hy > 1120:  # sinking below the pit rim
            hd.d.rectangle([0, cam.p(0, 1190)[1], W, H], fill=0)
        comp(img, hd, (30, 12, 4), 1, 1.2)
        wv = Layer(cam)
        for k in range(6):
            wv.line([(410 + k * 50, hy - 40), (440 + k * 45, hy + 70)], 3, cap=False)
            wv.line([(400, hy - 20 + k * 18), (690, hy - 25 + k * 18)], 2, cap=False)
        comp(img, wv, (90, 45, 18), 0.35, 1)
        comp(img, A, SIL, 1, 1.0)
    elif t < d2:
        f = ease((t - d1) / (d2 - d1))
        lx, rx = lerp(400, 300, f), lerp(690, 790, f)
        y = lerp(1100, 980, f)
        A.taper([(300, -60), (320, 300), (lx, y)], 70, 48)
        A.taper([(780, -60), (770, 300), (rx, y)], 70, 48)
        for k in range(4):
            A.line([(lx, y), (lx - 30 + k * 15, y + 55)], 9)
            A.line([(rx, y), (rx - 15 + k * 15, y + 55)], 9)
        comp(img, A, SIL, 1, 1.0)
        lump = Layer(cam); lump.ell(540, 1190, 120, 28)
        comp(img, lump, (60, 30, 12), 0.6, 10)
    else:
        f = ease((t - d2) / (T - d2))
        lump = Layer(cam); lump.ell(540, 1190, 120, 28)
        comp(img, lump, (60, 30, 12), 0.6 * (1 - f) + 0.2, 10)
        ang = lerp(-0.2, 0.25, math.sin(f * math.pi))
        bx, by = lerp(980, 820, f), lerp(1000, 1090, f)
        tx, ty = bx + math.cos(-0.9 + ang) * 520, by + math.sin(-0.9 + ang) * 520
        A.line([(tx, ty), (bx, by)], 14)
        A.poly([(bx - 40, by - 10), (bx + 20, by - 40), (bx + 10, by + 70), (bx - 50, by + 60)])
        rr = np.random.default_rng(fi)
        for k in range(10):
            A.ell(bx - 60 - rr.uniform(0, 200), by + 40 + rr.uniform(0, 120), 7, 6)
        comp(img, A, SIL, 1, 1.0)
    return img


# ------------------------------------------------------------------ S07
PALE = [(0, (70, 62, 50)), (0.18, (130, 118, 95)), (0.45, (205, 190, 155)), (0.57, (185, 172, 145)),
        (0.585, (60, 50, 38)), (1, (14, 11, 8))]


def s07(t, T, fi):  # morning: pillar, two workers discover
    cam = Cam(1 + 0.02 * t / T, 560, 1000)
    img = make_bg('s07', PALE, [(0.38, 0.47, 380, (60, 55, 40), 0.7)])
    hz = Layer(cam)
    hz.rect(640, 360, 860, 1122)
    comp(img, hz, (95, 85, 68), 0.7, 3)
    L = Layer(cam)
    rebar(L, 650, 850, 362, 80, 9, 4, seed=12)
    L.rect(-20, 1122, 1100, 1940)
    for i, x in enumerate((880, 990)):
        figure(L, x + 16 * t, 1124, 340, 'worker', face=1, pose='walk', ph=t * 3.2 + i * 2.1)
    comp(img, L, (30, 25, 20), 1, 1.0)
    mist = Layer(cam)
    mist.rect(-20, 1100, 1100, 1150)
    add_layer(img, mist, (70, 85, 100), 0.45, 18)
    return img


# ------------------------------------------------------------------ S08
def s08(t, T, fi):  # crack grows up the pillar
    cam = Cam(1 + 0.03 * t / T)
    img = make_bg('s08', [(0, (55, 48, 38)), (0.3, (110, 100, 80)), (0.55, (120, 108, 85)), (0.582, (100, 90, 72)),
                          (0.59, (40, 32, 24)), (1, (12, 10, 8))], [(0.5, 0.35, 400, (40, 36, 28), 0.6)])
    tex = Layer(cam)
    for x in (160, 430, 700, 960):
        tex.line([(x, 0), (x, 1120)], 3, cap=False)
    for (x, y) in ((160, 600), (430, 950), (700, 600), (960, 950), (160, 950), (700, 950)):
        tex.ring(x, y, 16, 16, 3)
    tex.line([(0, 900), (1080, 900)], 2, cap=False)
    comp(img, tex, (160, 145, 115), 0.25, 1)
    gl = Layer(cam); gl.line([(0, 1121), (1080, 1121)], 3, cap=False)
    add_layer(img, gl, (180, 150, 90), 0.6, 1.5)
    # floating dust
    r = np.random.default_rng(3)
    dust = Layer(cam)
    for k in range(90):
        x = (r.uniform(0, 1080) + 9 * t * r.uniform(-1, 1)) % 1080
        y = (r.uniform(0, 1120) - 14 * t * r.uniform(0.3, 1)) % 1120
        dust.ell(x, y, 2.2, 2.2)
    add_layer(img, dust, (200, 180, 140), 0.35, 0.8)
    c = Layer(cam)
    main = crack_path(21, 548, 1120, 560, 26, 16)
    f = ease(clamp((t - 0.15) / 2.1))
    c.taper(partial(main, f), 12, 3)
    br1 = [main[6], (main[6][0] + 40, main[6][1] - 60), (main[6][0] + 70, main[6][1] - 90), (main[6][0] + 85, main[6][1] - 150)]
    br2 = [main[10], (main[10][0] - 50, main[10][1] - 50), (main[10][0] - 70, main[10][1] - 110)]
    c.taper(partial(br1, clamp((f - 0.4) / 0.4)), 6, 2)
    c.taper(partial(br2, clamp((f - 0.65) / 0.35)), 5, 2)
    comp(img, c, (20, 15, 10), 1, 0.8)
    return img


# ------------------------------------------------------------------ S09
def s09(t, T, fi):  # Mandor Joko
    cam = Cam(1 + 0.03 * t / T, 540, 1000)
    img = make_bg('s09', [(0, (90, 70, 40)), (0.2, (200, 175, 125)), (0.45, (230, 205, 155)), (0.69, (205, 180, 130)),
                          (0.86, (150, 120, 80)), (0.87, (40, 25, 12)), (1, (12, 7, 3))],
                  [(0.47, 0.42, 330, (35, 30, 20), 1.0)])
    hz = Layer(cam)
    hz.rect(955, 280, 1045, 1330); hz.rect(-20, 1300, 1100, 1342)
    rebar(hz, 960, 1040, 282, 90, 5, 4, seed=3)
    comp(img, hz, (60, 40, 20), 0.5, 5)
    B = Layer(cam)
    figure(B, 150 + 20 * t, 1680, 1180, 'worker', face=1, pose='walk', ph=t * 2.2)
    comp(img, B, (40, 25, 12), 0.75, 12)
    L = Layer(cam)
    L.rect(-20, 1655, 1100, 1940)
    br = math.sin(t * 2.0) * 1.5
    figure(L, 560, 1660, 1060, 'joko', face=1, extra_lean=br, arms=[(8, 150), (14, 140)])
    comp(img, L, SIL, 1, 1.0)
    return img


# ------------------------------------------------------------------ kitchen helpers
WALL = [(0, (8, 4, 1)), (0.226, (10, 5, 2)), (0.232, (160, 100, 40)), (0.4, (205, 145, 66)),
        (0.6, (192, 128, 54)), (0.64, (28, 13, 5)), (1, (8, 4, 2))]


def planks(L, x0, x1, y0, y1, step):
    x = x0
    while x <= x1:
        L.line([(x, y0), (x, y1)], 3, cap=False)
        x += step


def flame(img, cam, x, y, t, s=1.0, k=1.0):
    fl = 1 + 0.08 * math.sin(t * 13) + 0.05 * math.sin(t * 7.3 + 1)
    glow(img, x, y, 9 * s, (255, 235, 170), 1.6 * fl * k, sq=1.6, cam=cam)
    glow(img, x, y, 140 * s, (255, 170, 70), 0.22 * fl * k, cam=cam)


def motes(img, cam, t, seed, n=40, box=(0, 440, 1080, 1230)):
    r = np.random.default_rng(seed)
    d = Layer(cam)
    for k in range(n):
        x = box[0] + (r.uniform(0, 1) * (box[2] - box[0]) + 8 * t * r.uniform(-1, 1)) % (box[2] - box[0])
        y = box[1] + (r.uniform(0, 1) * (box[3] - box[1]) - 10 * t * r.uniform(0.2, 1)) % (box[3] - box[1])
        d.ell(x, y, 2, 2)
    add_layer(img, d, (255, 210, 120), 0.4 + 0.2 * math.sin(t * 3), 0.7)


# ------------------------------------------------------------------ S10
def s10(t, T, fi):  # Mbah Rasimah before the cold stove
    cam = Cam(1 + 0.05 * ease(t / T), 600, 1000)
    img = make_bg('s10', WALL, [(0.82, 0.36, 300, (255, 190, 90), 0.25)])
    pl = Layer(cam)
    planks(pl, 0, 1080, 445, 1232, 82)
    comp(img, pl, (130, 75, 28), 0.3, 1)
    sh = Layer(cam); sh.rect(1020, 440, 1100, 1232)
    comp(img, sh, (60, 30, 10), 0.5, 10)
    L = Layer(cam)
    L.rect(-40, -40, 1120, 445)
    L.rect(-40, 1230, 1120, 1960)
    L.ell(118, 1110, 78, 122); L.rect(85, 960, 150, 1010); L.rect(68, 945, 168, 968)
    L.rect(230, 1035, 520, 1232)
    L.rect(270, 1012, 350, 1037); L.rect(262, 1006, 358, 1016)
    L.rect(372, 1006, 446, 1037); L.rect(364, 1000, 454, 1010)
    L.rect(592, 1118, 712, 1134); L.line([(600, 1134), (600, 1232)], 9, cap=False); L.line([(704, 1134), (704, 1232)], 9, cap=False)
    L.line([(600, 1190), (704, 1190)], 6, cap=False)
    figure(L, 655, 1230, 420, 'mbah', face=-1, pose='sit_stool', arms=[(55, 25), (62, 20)],
           extra_lean=1.5 * math.sin(t * 0.9))
    shelf(L, 790, 980, 730, 10, 40)
    pelita(L, 895, 726, 1.0)
    comp(img, L, SIL, 1, 1.0)
    arch = Layer(cam)
    arch.rect(330, 1140, 420, 1232); arch.ell(375, 1140, 45, 45)
    comp(img, arch, (70, 36, 14), 1, 2)
    flame(img, cam, 895, 668, t, 1.0)
    motes(img, cam, t, 10)
    return img


# ------------------------------------------------------------------ S11
def s11(t, T, fi):  # through the doorway: Mbah and Ilham on the mat
    cam = Cam(1 + 0.025 * t / T, 540, 960)
    img = make_bg('s11', [(0, (8, 4, 1)), (0.23, (10, 5, 2)), (0.24, (150, 95, 40)), (0.45, (200, 142, 66)),
                          (0.66, (185, 125, 54)), (0.67, (26, 12, 5)), (1, (8, 4, 2))],
                  [(0.88, 0.3, 300, (255, 190, 90), 0.22)])
    pl = Layer(cam); planks(pl, 0, 1080, 462, 1282, 82)
    comp(img, pl, (130, 75, 28), 0.3, 1)
    L = Layer(cam)
    L.rect(-40, -40, 1120, 462)
    L.rect(-40, 1280, 1120, 1960)
    L.rect(0, 462, 545, 494); L.rect(15, 462, 45, 1282); L.rect(505, 462, 537, 1282)
    L.rect(60, 1120, 170, 1282); L.rect(70, 1100, 150, 1122)
    figure(L, 250, 1280, 360, 'mbah', face=-1, pose='sit_stool', arms=[(55, 25), (60, 20)])
    L.rect(205, 1185, 290, 1197); L.line([(212, 1197), (212, 1280)], 7); L.line([(284, 1197), (284, 1280)], 7)
    # Ilham half-asleep on the mat (head right, propped on elbow)
    br = 3 * math.sin(t * 1.4)
    L.poly([(420, 1272), (560, 1262), (680, 1240 + br), (760, 1222 + br), (790, 1240), (760, 1272)])
    L.ell(800, 1210 + br, 26, 28)
    L.line([(770, 1236), (790, 1272)], 16)
    L.rect(400, 1270, 880, 1284)
    shelf(L, 840, 1060, 600, 10, 40)
    pelita(L, 960, 596, 1.0)
    comp(img, L, SIL, 1, 1.0)
    flame(img, cam, 960, 538, t, 1.0)
    motes(img, cam, t, 11, 25)
    return img


# ------------------------------------------------------------------ S12
def s12(t, T, fi):  # close-up Mbah, then the light dims ("entah kepada siapa")
    cam = Cam(1 + 0.05 * ease(t / T), 600, 900)
    img = make_bg('s12', [(0, (90, 55, 20)), (0.25, (190, 128, 58)), (0.45, (215, 152, 72)), (0.75, (175, 112, 48)),
                          (1, (60, 30, 12))], [(0.9, 0.28, 300, (255, 190, 90), 0.25)])
    pl = Layer(cam); planks(pl, -10, 1100, 0, 1920, 128)
    comp(img, pl, (130, 75, 28), 0.3, 1.5)
    L = Layer(cam)
    figure(L, 720, 2170, 2100, 'mbah', face=-1, pose='sit_stool', arms=[(60, 25), (66, 20)],
           extra_lean=1.2 * math.sin(t * 1.1))
    L.rect(180, 1080, 570, 1960)
    L.rect(230, 1000, 390, 1085); L.rect(215, 990, 405, 1008)
    L.ell(-20, 1350, 160, 260)
    shelf(L, 860, 1120, 600, 18, 70)
    lantern(L, 1010, 596, 0.9)
    comp(img, L, SIL, 1, 1.0)
    dim = ease((t - 2.8) / 0.6)
    flame(img, cam, 1010, 510, t, 1.0, 1 - 0.4 * dim)
    motes(img, cam, t, 12, 30, (0, 0, 1080, 1200))
    img *= (1 - 0.42 * dim)
    return img


# ------------------------------------------------------------------ S13
def s13(t, T, fi):  # far doorway, focus pull: "Jembatan itu minta kepala rumah."
    cam = Cam(1 + 0.03 * t / T, 540, 800)
    img = make_bg('s13', [(0, (6, 3, 1)), (0.5, (22, 10, 4)), (1, (6, 3, 1))])
    room = make_bg('s13r', [(0, (120, 72, 28)), (0.3, (210, 148, 70)), (0.55, (215, 150, 70)), (0.62, (150, 92, 38)),
                            (1, (60, 30, 10))], [(0.6, 0.24, 200, (255, 180, 80), 0.3)])
    dm = Layer(cam); dm.rect(300, 340, 780, 1240)
    a = np.asarray(dm.m.filter(ImageFilter.GaussianBlur(2)), np.float32)[..., None] / 255
    img = img * (1 - a) + room * a
    pl = Layer(cam); planks(pl, 330, 760, 340, 1240, 70)
    comp(img, pl, (130, 75, 28), 0.25, 1)
    L = Layer(cam)
    L.rect(285, 330, 310, 1250); L.rect(770, 330, 795, 1250); L.rect(285, 320, 795, 345)
    L.rect(300, 1238, 780, 1260)
    L.rect(330, 1110, 500, 1240); L.rect(360, 1085, 450, 1112)
    figure(L, 610, 1240, 430, 'mbah', face=-1, pose='sit_stool', arms=[(55, 25), (60, 20)])
    shelf(L, 600, 760, 470, 9, 32)
    pelita(L, 715, 466, 0.9)
    comp(img, L, SIL, 1, 1.0)
    flame(img, cam, 715, 414, t, 0.8)
    out = img
    b = 16 * (1 - ease(t / 1.7))
    if b > 0.4:
        u8 = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
        out = np.asarray(u8.filter(ImageFilter.GaussianBlur(b)), np.float32).copy()
    return out


# ------------------------------------------------------------------ S14
def s14(t, T, fi):  # village gossip, fades to black
    cam = Cam(1 + 0.03 * t / T, 540, 960)
    img = make_bg('s14', [(0, (110, 82, 40)), (0.2, (200, 160, 95)), (0.4, (232, 196, 125)), (0.6, (205, 165, 100)),
                          (0.615, (45, 28, 12)), (1, (12, 7, 3))], [(0.5, 0.35, 420, (40, 35, 20), 0.8)])
    hz = Layer(cam)
    hz.poly([(230, 770), (540, 570), (850, 770)]); hz.rect(300, 770, 780, 1000)
    for x in (320, 420, 660, 760):
        hz.line([(x, 1000), (x, 1182)], 10, cap=False)
    hz.poly([(-60, 800), (130, 690), (300, 800)]); hz.rect(-20, 800, 250, 1000)
    hz.poly([(800, 790), (1000, 650), (1160, 790)]); hz.rect(830, 790, 1100, 1010)
    comp(img, hz, (150, 115, 65), 0.55, 4)
    L = Layer(cam)
    L.rect(-20, 1180, 1100, 1940)
    L.poly([(-30, 650), (70, 560), (190, 660), (160, 668), (70, 590), (-30, 670)])
    L.line([(35, 640), (35, 1182)], 14, cap=False); L.rect(-20, 660, 30, 900)
    L.line([(995, 860), (995, 1182)], 12, cap=False); L.line([(1072, 860), (1072, 1182)], 12, cap=False)
    L.line([(900, 862), (1090, 862)], 12, cap=False); L.line([(960, 905), (1090, 905)], 8, cap=False)
    for k in range(7):
        x = 1002 + k * 11
        L.line([(x, 905), (x, 930 + (k % 3) * 8)], 3, cap=False); L.rect(x - 4, 930 + (k % 3) * 8, x + 4, 948 + (k % 3) * 8)
    L.rect(950, 1080, 1100, 1182)
    for k in range(4):
        L.rect(960 + k * 32, 1050, 982 + k * 32, 1082)
    s = math.sin(t * 1.6)
    figure(L, 95, 1184, 380, 'woman', face=1, extra_lean=s)
    figure(L, 175, 1184, 400, 'man', face=-1, arms=[(5, 10), (30, 100)])
    figure(L, 600, 1184, 375, 'woman', face=1, extra_lean=10 + 2 * s, arms=[(10, 15), (40, 110)])
    figure(L, 650, 1184, 385, 'ibu', face=-1, extra_lean=6 - s)
    figure(L, 830, 1184, 395, 'man', face=-1, arms=[(5, 8), (-10, 8)])
    comp(img, L, SIL, 1, 1.0)
    img *= (1 - ease((t - 4.4) / 0.8))
    return img


# ------------------------------------------------------------------ S15
def s15(t, T, fi):  # mother pulls the boy home at the door
    cam = Cam(1 + 0.03 * t / T, 540, 1000)
    img = sunset_bg('s15', 0.42, 0.45, 450, 0.7,
                    [(0, (60, 20, 5)), (0.3, (170, 72, 22)), (0.5, (205, 95, 32)), (0.84, (110, 45, 14)),
                     (0.86, (30, 12, 4)), (1, (10, 4, 2))])
    L = Layer(cam)
    L.rect(-20, 1655, 1100, 1960)
    L.rect(700, 185, 736, 1660); L.rect(-20, 185, 736, 212)
    pull = ease(t / T)
    bx = 845 - 30 * pull
    figure(L, 330, 1658, 1000, 'ibu', face=1, arms=[(15, 10), (55 - 8 * pull, 15)])
    figure(L, bx, 1658, 700, 'ilham', face=-1, extra_lean=-6 * pull, arms=[(10, 10), (62, 12)])
    comp(img, L, SIL, 1, 1.0)
    return img


# ------------------------------------------------------------------ S16
def s16(t, T, fi):  # children sent home before maghrib
    cam = Cam(1 + 0.02 * t / T, 540, 1000)
    img = sunset_bg('s16', 0.6, 0.6, 360, 0.8,
                    [(0, (90, 30, 6)), (0.3, (190, 80, 22)), (0.6, (245, 135, 50)), (0.67, (120, 45, 12)), (1, (12, 5, 2))])
    hz = Layer(cam)
    hz.rect(780, 500, 1020, 1300)
    comp(img, hz, (95, 38, 10), 0.5, 2)
    cr = Layer(cam)
    cr.taper(crack_path(5, 880, 1300, 760, 20, 10), 6, 2)
    comp(img, cr, (40, 15, 4), 0.6, 1)
    L = Layer(cam)
    rebar(L, 790, 1010, 502, 90, 8, 4, seed=16)
    scaffold(L, [705, 1060], [580, 1000, 1200], 700, 1090, 380, 1320, diag=[((710, 1195), (1050, 1005))])
    L.poly([(-20, 1282), (700, 1280), (722, 1305), (722, 1960), (-20, 1960)])
    L.poly([(720, 1318), (1100, 1312), (1100, 1960), (720, 1960)])
    grass(L, 0, 700, 1284, 16, 30, seed=9)
    for i, x0 in enumerate((90, 190, 285, 370, 520)):
        figure(L, x0 - 75 * t, 1284, 200 + (i % 2) * 14, 'kid', face=-1, pose='walk', ph=t * 6 + i * 1.7)
    comp(img, L, SIL, 1, 1.0)
    return img


# ------------------------------------------------------------------ S17
def s17(t, T, fi):  # Ilham runs past the cracked pillars
    cam = Cam()
    img = sunset_bg('s17', 0.5, 0.45, 420, 0.7,
                    [(0, (70, 25, 6)), (0.3, (180, 75, 22)), (0.6, (225, 105, 36)), (0.665, (120, 45, 12)), (1, (12, 5, 2))])
    off = -150 * t
    hz = Layer(cam)
    for x in (420, 900, 1380, 1860):
        hz.rect(x + off, -20, x + 140 + off, 1285)
    comp(img, hz, (65, 24, 6), 0.55, 10)
    cr = Layer(cam)
    for x in (420, 900, 1380):
        cr.taper([(p[0] + off, p[1]) for p in crack_path(int(x), x + 70, 1285, 700, 25, 10)], 5, 2)
    comp(img, cr, (30, 10, 2), 0.5, 3)
    L = Layer(cam)
    L.rect(-20, 1282, 1100, 1960)
    grass(L, -40, 1120, 1284, 26, 34, seed=17, off=-off)
    figure(L, 560 + 10 * math.sin(t), 1282, 640, 'ilham', face=1, pose='run', ph=t * 9.5)
    comp(img, L, SIL, 1, 1.0)
    return img


# ------------------------------------------------------------------ S18
def s18(t, T, fi):  # home interior: "Pak... kepalaku nanti diambil?"
    cam = Cam(1 + 0.03 * t / T, 540, 1000)
    img = make_bg('s18', [(0, (8, 4, 1)), (0.218, (10, 5, 2)), (0.225, (170, 115, 52)), (0.4, (215, 160, 85)),
                          (0.67, (190, 130, 60)), (0.68, (26, 12, 5)), (1, (8, 4, 2))],
                  [(0.28, 0.42, 260, (255, 190, 90), 0.25)])
    pl = Layer(cam); planks(pl, 0, 1080, 425, 1302, 82)
    comp(img, pl, (130, 75, 28), 0.3, 1)
    win = Layer(cam); win.rect(720, 720, 960, 1040)
    nb = make_bg('night', [(0, (14, 20, 40)), (0.6, (30, 42, 72)), (1, (48, 62, 96))])
    a = np.asarray(win.m, np.float32)[..., None] / 255
    img = img * (1 - a) + nb * a
    hill = Layer(cam); hill.poly([(720, 990), (800, 965), (870, 985), (960, 960), (960, 1040), (720, 1040)])
    hill.rect(815, 930, 828, 1000); hill.line([(800, 950), (845, 950)], 3, cap=False)
    comp(img, hill, (10, 12, 20), 1, 1)
    glow(img, 822, 925, 6, (255, 200, 120), 1.4, cam=cam)
    glow(img, 850, 945, 5, (255, 200, 120), 1.0, cam=cam)
    L = Layer(cam); Wl = Layer(cam); Dl = Layer(cam)
    L.rect(-40, -40, 1120, 425); L.rect(-40, 1300, 1120, 1960)
    L.rect(255, 655, 275, 1302); L.rect(-20, 655, 300, 672)
    shelf(L, 255, 395, 845, 9, 30); pelita(L, 300, 841, 0.85)
    L.line([(540, 640), (540, 662)], 3, cap=False)
    L.line([(720, 720), (960, 720), (960, 1040), (720, 1040), (720, 720)], 14, cap=False)
    L.line([(840, 720), (840, 1040)], 9, cap=False); L.line([(720, 880), (960, 880)], 8, cap=False)
    L.rect(705, 1038, 975, 1052)
    L.ell(990, 1282, 110, 22); L.rect(880, 1282, 1100, 1302)
    figure(L, 380, 1300, 540, 'sarmin', face=1, pose='sit_floor', Wl=None, arms=[(10, 40), (45, 40)])
    figure(L, 600, 1300, 400, 'ilham', face=-1, pose='sit_floor', extra_lean=-3 + 2 * math.sin(t * 2),
           arms=[(20, 30), (40, 30)])
    Wl.poly([(500 + 40 + math.cos(math.pi * i / 16) * 45, 702 - math.sin(math.pi * i / 16) * 32) for i in range(17)])
    Wl.rect(487, 698, 593, 708)
    comp(img, L, SIL, 1, 1.0)
    comp(img, Wl, WHITE, 1, 0.8)
    flame(img, cam, 300, 788, t, 0.9)
    return img


# ------------------------------------------------------------------ S19
def s19(t, T, fi):  # close-up Pak Sarmin: "Nggak ada yang bakal ambil kepalamu, Le."
    cam = Cam(1 + 0.03 * t / T, 540, 960)
    img = make_bg('s19', [(0, (120, 75, 30)), (0.3, (205, 145, 66)), (0.6, (200, 138, 60)), (0.66, (150, 98, 40)),
                          (0.75, (40, 20, 8)), (1, (10, 5, 2))], [(0.8, 0.12, 300, (255, 190, 90), 0.3)])
    pl = Layer(cam); planks(pl, -10, 1100, 0, 1400, 128)
    comp(img, pl, (130, 75, 28), 0.28, 1.5)
    L = Layer(cam); Wl = Layer(cam); Dl = Layer(cam)
    L.rect(-40, 1470, 1120, 1960)
    shelf(L, 680, 1120, 400, 20, 80)
    lantern(L, 870, 396, 0.9)
    figure(L, 440, 1560, 1300, 'sarmin', face=1, pose='kneel', arms=[(10, 30), (62 + 2 * math.sin(t * 1.5), 32)],
           Wl=None, extra_lean=1.5 * math.sin(t * 1.3))
    figure(L, 1080, 1560, 760, 'ilham', face=-1, pose='kneel', arms=[(10, 20), (20, 20)])
    comp(img, L, SIL, 1, 1.0)
    # watch on the outstretched wrist
    W2 = Layer(cam); D2 = Layer(cam)
    watch(W2, D2, 763, 1238 + 4 * math.sin(t * 1.5), 26, t + 3)
    comp(img, W2, WHITE, 1, 0.7)
    comp(img, D2, SIL, 1, 0.5)
    flame(img, cam, 870, 295, t, 0.9)
    return img


# ------------------------------------------------------------------ S20
def s20(t, T, fi):  # father strokes Ilham's head
    z = lerp(1.14, 1.0, ease(t / 1.1))
    cam = Cam(z, 540, 900)
    img = make_bg('s20', [(0, (120, 75, 30)), (0.3, (205, 145, 66)), (0.65, (190, 128, 55)), (1, (60, 30, 12))],
                  [(0.9, 0.12, 300, (255, 190, 90), 0.3)])
    pl = Layer(cam); planks(pl, -10, 1100, 0, 1920, 128)
    comp(img, pl, (130, 75, 28), 0.28, 1.5)
    L = Layer(cam); Wl = Layer(cam); Dl = Layer(cam)
    shelf(L, 870, 1120, 430, 22, 90)
    lantern(L, 990, 426, 0.9)
    L.ell(560, 820, 108, 122)
    L.ell(455, 835, 18, 28)
    L.poly([(515, 900), (605, 900), (625, 1090), (495, 1090)])
    L.ell(560, 1150, 230, 105)
    L.poly([(335, 1160), (785, 1160), (820, 1940), (300, 1940)])
    stroke = 28 * math.sin(t * 1.6)
    hx = 560 + stroke
    L.taper([(-80, 560), (150, 610), (360, 680), (hx - 60, 708)], 88, 62)
    L.poly([(hx - 80, 690), (hx + 70, 690), (hx + 95, 725), (hx + 60, 735), (hx - 70, 740)])
    for k in range(4):
        L.line([(hx - 20 + k * 25, 715), (hx - 10 + k * 28, 745)], 14)
    watch(Wl, Dl, hx - 110, 703, 32, t + 5)
    comp(img, L, SIL, 1, 1.0)
    comp(img, Wl, WHITE, 1, 0.7)
    comp(img, Dl, SIL, 1, 0.5)
    flame(img, cam, 990, 325, t, 0.9)
    return img


# ------------------------------------------------------------------ S21
def s21(t, T, fi):  # window at night, the far pillar lamp
    cam = Cam(1 + 0.03 * t / T, 540, 960)
    img = make_bg('s21', [(0, (6, 3, 1)), (0.25, (30, 16, 7)), (0.5, (70, 40, 18)), (0.7, (40, 22, 10)), (1, (6, 3, 1))],
                  [(0.5, 0.5, 380, (40, 22, 8), 0.8)])
    win = Layer(cam); win.rect(280, 640, 800, 1262)
    nb = make_bg('night2', [(0, (12, 18, 36)), (0.4, (22, 32, 60)), (0.62, (42, 58, 92)), (1, (30, 40, 70))])
    a = np.asarray(win.m, np.float32)[..., None] / 255
    img = img * (1 - a) + nb * a
    far = Layer(cam)
    far.poly([(280, 1150), (360, 1125), (450, 1140), (560, 1110), (680, 1135), (800, 1120), (800, 1262), (280, 1262)])
    far.rect(598, 960, 640, 1160)
    for y in (990, 1050, 1110):
        far.line([(580, y), (665, y)], 3, cap=False)
    far.line([(580, 960), (580, 1160)], 3, cap=False); far.line([(665, 960), (665, 1160)], 3, cap=False)
    comp(img, far, (8, 10, 18), 1, 1)
    fl = 1 + 0.15 * math.sin(t * 9) + 0.1 * math.sin(t * 4.1)
    glow(img, 655, 1010, 7, (255, 210, 140), 1.6 * fl, cam=cam)
    glow(img, 655, 1010, 50, (255, 170, 80), 0.25 * fl, cam=cam)
    L = Layer(cam)
    L.line([(280, 640), (800, 640), (800, 1262), (280, 1262), (280, 640)], 24, cap=False)
    L.line([(453, 640), (453, 1262)], 14, cap=False); L.line([(626, 640), (626, 1262)], 14, cap=False)
    L.rect(255, 1255, 825, 1290)
    comp(img, L, (12, 6, 3), 1, 1.0)
    cu = Layer(cam); cu.poly([(290, 650), (345, 650), (330, 1000), (350, 1250), (290, 1250)])
    comp(img, cu, (20, 12, 8), 0.75, 3)
    fg = Layer(cam)
    fg.ell(120, 900, 175, 205)
    fg.poly([(-200, 1180), (330, 1150), (470, 1960), (-200, 1960)])
    fg.rect(60, 1050, 200, 1200)
    comp(img, fg, (8, 4, 2), 0.9, 26)
    return img


# ------------------------------------------------------------------ night helpers
def ripples(img, cam, cx, cy, t, births, maxr, speed=150, ratio=0.15, k=1.0):
    R = Layer(cam)
    for b in births:
        age = t - b
        if age <= 0:
            continue
        r = 25 + age * speed
        if r > maxr:
            continue
        a = int(255 * (1 - r / maxr))
        R.ring(cx, cy, r, r * ratio, 3, a)
        if r > 60:
            R.ring(cx, cy, r * 0.75, r * 0.75 * ratio, 2, int(a * 0.6))
    add_layer(img, R, (200, 200, 205), 0.75 * k, 1.0)


# ------------------------------------------------------------------ S22
def s22(t, T, fi):  # night: lamps on the scaffold, ripples under the cracked pillar
    cam = Cam(1 + 0.04 * ease(t / T), 540, 900)
    img = make_bg('s22', [(0, (18, 15, 13)), (0.2, (60, 55, 50)), (0.4, (82, 76, 68)), (0.6, (62, 58, 56)),
                          (0.615, (28, 24, 22)), (1, (6, 5, 4))], [(0.45, 0.38, 420, (40, 36, 30), 0.9)])
    hz = Layer(cam); hz.rect(430, 400, 650, 1180)
    comp(img, hz, (42, 34, 28), 0.75, 3)
    glow(img, 640, 560, 160, (150, 110, 60), 0.3, sq=1.8, cam=cam)
    L = Layer(cam)
    rebar(L, 440, 640, 402, 110, 9, 4, seed=22)
    scaffold(L, [340, 740], [486, 680, 874, 1076], 300, 780, 300, 1180, wv=9, wh=10,
             diag=[((345, 1070), (735, 690)), ((345, 676), (560, 490))])
    L.line([(740, 340), (680, 340)], 6, cap=False); L.line([(680, 340), (680, 392)], 2, cap=False)
    lamp_shade(L, 680, 392, 34, 18)
    L.line([(340, 520), (405, 520)], 6, cap=False); L.line([(405, 520), (405, 556)], 2, cap=False)
    lamp_shade(L, 405, 556, 34, 18)
    L.rect(-20, 1182, 1100, 1960)
    comp(img, L, SIL_N, 1, 1.0)
    cr = Layer(cam); cr.taper(crack_path(70, 560, 1180, 760, 18, 12), 5, 2)
    comp(img, cr, (12, 10, 8), 0.9, 0.8)
    fl = 1 + 0.08 * math.sin(t * 11)
    for (x, y) in ((680, 414), (405, 578)):
        glow(img, x, y, 10, (255, 220, 150), 1.8 * fl, cam=cam)
        glow(img, x, y, 70, (255, 180, 90), 0.35 * fl, cam=cam)
    mist = Layer(cam); mist.rect(-20, 1130, 1100, 1190)
    add_layer(img, mist, (60, 75, 100), 0.55, 22)
    ripples(img, cam, 520, 1210, t, [0.0, 0.9, 1.8, 2.7, 3.6], 330, 110, 0.18)
    return img


# ------------------------------------------------------------------ S23
def s23(t, T, fi):  # close: lamp light on the water, "Ada yang memanggil."
    cam = Cam(1 + 0.03 * t / T, 540, 900)
    img = make_bg('s23', [(0, (30, 27, 25)), (0.2, (80, 76, 70)), (0.4, (100, 95, 88)), (0.55, (80, 76, 72)),
                          (0.565, (30, 28, 30)), (1, (5, 5, 5))], [(0.7, 0.3, 300, (40, 35, 25), 0.7)])
    cone = Layer(cam)
    cone.poly([(730, 390), (790, 390), (840, 1085), (680, 1085)])
    add_layer(img, cone, (160, 130, 80), 0.45, 18)
    cr = Layer(cam)
    cr.taper([(300, 150), (270, 330), (300, 470), (250, 620), (275, 760)], 6, 3)
    cr.taper([(275, 760), (240, 900), (260, 1060)], 4, 2)
    cr.taper([(270, 330), (200, 420), (180, 520)], 4, 2)
    comp(img, cr, (18, 14, 12), 0.9, 1)
    L = Layer(cam)
    L.rect(-20, 742, 1100, 775)
    L.line([(905, 200), (905, 1090)], 22, cap=False)
    L.line([(1040, -20), (1040, 1090)], 10, cap=False)
    L.line([(915, 228), (760, 228)], 14, cap=False)
    L.line([(760, 228), (760, 336)], 3, cap=False)
    L.poly([(735, 336), (785, 336), (800, 386), (720, 386)])
    comp(img, L, SIL_N, 1, 1.0)
    fl = 1 + 0.08 * math.sin(t * 11)
    glow(img, 760, 392, 14, (255, 225, 160), 2.0 * fl, cam=cam)
    glow(img, 760, 400, 110, (255, 190, 100), 0.35 * fl, cam=cam)
    wl = Layer(cam); wl.line([(-20, 1086), (1100, 1086)], 2, cap=False)
    add_layer(img, wl, (120, 120, 130), 0.5, 2)
    for k in range(6):
        glow(img, 760 + 6 * math.sin(t * 3 + k), 1110 + k * 22, 12, (255, 190, 100), 0.25, sq=0.25, cam=cam)
    ripples(img, cam, 760, 1095, t, [0.25, 0.9, 1.55, 2.2, 2.85], 480, 170, 0.12, 1.2)
    return img


# ------------------------------------------------------------------ S24
def s24(t, T, fi):
    return np.full((H, W, 3), 3.0, np.float32)


# ------------------------------------------------------------------ timeline
SHOTS = [
    (0.0, 4.0, s01), (4.0, 5.8, s02), (5.8, 8.7, s03), (8.7, 11.7, s04), (11.7, 15.2, s05),
    (15.2, 18.3, s06), (18.3, 21.2, s07), (21.2, 23.7, s08), (23.7, 26.5, s09), (26.5, 31.7, s10),
    (31.7, 33.8, s11), (33.8, 38.4, s12), (38.4, 43.0, s13), (43.0, 48.2, s14), (48.2, 50.3, s15),
    (50.3, 53.1, s16), (53.1, 56.3, s17), (56.3, 59.3, s18), (59.3, 62.6, s19), (62.6, 67.0, s20),
    (67.0, 70.2, s21), (70.2, 74.8, s22), (74.8, 78.6, s23), (78.6, 81.8, s24),
]

# (start, end, lines, speaker or None)
SUBS = [
    (0.3, 4.0, ['Jembatan itu belum jadi. Tapi sudah...'], None),
    (4.0, 5.8, ['minta kepala.'], None),
    (6.0, 8.7, ['Bapaknya Ilham kuli di proyek itu.'], None),
    (8.8, 11.4, ['Jam tangannya tidak pernah lepas.'], None),
    (12.0, 15.2, ['Waktu tiang pertama', 'dipasang, warga slametan.'], None),
    (15.3, 18.0, ['Kepala kerbau ditanam di bawahnya.'], None),
    (18.6, 21.2, ['Paginya, kepala kerbau itu hilang.'], None),
    (21.3, 23.7, ['Tiangnya retak.'], None),
    (23.8, 26.5, ['Nggak mau kepala kerbau.'], 'Mandor Joko'),
    (26.8, 31.7, ['Malamnya, Mbah Rasimah duduk lama', 'di depan tungku yang sudah dingin.'], None),
    (31.8, 33.8, ['Ilham setengah tidur di tikar.'], None),
    (34.1, 36.7, ['Lalu Mbah bicara pelan sekali...'], None),
    (36.7, 38.4, ['entah kepada siapa.'], None),
    (38.7, 42.0, ['Jembatan itu minta kepala rumah.'], 'Mbah Rasimah'),
    (43.3, 47.6, ['Besoknya, desas-desus', 'menyebar ke seluruh kampung.'], None),
    (48.3, 50.1, ['Jembatan itu minta kepala.'], None),
    (50.6, 53.1, ['Anak-anak disuruh', 'pulang sebelum magrib.'], None),
    (53.2, 56.3, ['Ilham ikut berlari,', 'lewat tiang yang retak.'], None),
    (56.6, 59.3, ['Pak... kepalaku nanti diambil?'], 'Ilham'),
    (59.6, 62.4, ['Nggak ada yang bakal', 'ambil kepalamu, Le.'], 'Pak Sarmin'),
    (62.9, 65.3, ['Bapak mengusap kepala Ilham.'], None),
    (65.4, 69.8, ['Lama... tapi matanya', 'tidak lepas dari jembatan.'], None),
    (70.4, 74.7, ['Malam itu, dari bawah tiang', 'yang retak, terdengar sesuatu.'], None),
    (74.9, 76.6, ['Ada yang memanggil.'], None),
]
