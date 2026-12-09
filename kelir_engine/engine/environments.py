"""ENVIRONMENT LIBRARY.

Each location draws itself in WORLD coordinates (1080x1920, ground y=1180)
into the frame context layers:
  ctx.far    haze layer, drawn with the parallax camera (blurred, translucent)
  ctx.sil    main silhouette layer
  ctx.lights list of (x, y, kind, strength) practical lights (flames, bulbs)
  ctx.fx     set of effect names (mist, fireflies, ripples, motes, rain)
Locations are time-agnostic: the palette (senja/pagi/lampu/malam) comes from
the scene, so the same set is reused at any hour.
"""
import math
import numpy as np
from .core import (Layer, scaffold, rebar, grass, crack_path, lamp_shade, pelita, lantern, shelf, lerp)

G = 1180  # outdoor ground line (world)
F = 1230  # interior floor line (world)


def _ground(ctx, y=G, wav=8, seed=0):
    r = np.random.default_rng(seed)
    pts = [(-200, y)] + [(x, y + r.uniform(-wav, wav)) for x in range(0, 1281, 160)] + [(1300, y), (1300, 2400), (-200, 2400)]
    ctx.sil.poly(pts)


def _house(L, x, w, roof_h, wall_h, y=G, stilts=False):
    L.poly([(x - w * 0.62, y - wall_h), (x, y - wall_h - roof_h), (x + w * 0.62, y - wall_h)])
    L.rect(x - w / 2, y - wall_h, x + w / 2, y - (30 if stilts else 0))
    if stilts:
        for k in (-0.4, 0, 0.4):
            L.line([(x + k * w, y - 30), (x + k * w, y)], 8, cap=False)


def _tree(L, x, y, h, seed, canopy=1.0):
    r = np.random.default_rng(seed)
    L.poly([(x - 0.05 * h, y), (x - 0.025 * h, y - 0.6 * h), (x + 0.025 * h, y - 0.6 * h), (x + 0.05 * h, y)])
    for k in range(7):
        L.ell(x + r.uniform(-0.25, 0.25) * h * canopy, y - h * r.uniform(0.6, 0.95), r.uniform(0.12, 0.2) * h * canopy,
              r.uniform(0.08, 0.13) * h * canopy)


def _banana(L, x, y, h, seed):
    r = np.random.default_rng(seed)
    L.line([(x, y), (x + 4, y - 0.6 * h)], 0.05 * h, cap=False)
    for k in range(5):
        a = r.uniform(-2.4, -0.7)
        ln = r.uniform(0.3, 0.45) * h
        tip = (x + math.cos(a) * ln * (1 if k % 2 else -1) * -1, y - 0.6 * h + math.sin(a) * ln * 0.6)
        L.poly([(x, y - 0.6 * h), (lerp(x, tip[0], 0.5), lerp(y - 0.6 * h, tip[1], 0.5) - 0.06 * h), tip,
                (lerp(x, tip[0], 0.5), lerp(y - 0.6 * h, tip[1], 0.5) + 0.03 * h)])


def _bamboo(L, x, y, h, lean, w=10):
    L.line([(x, y), (x + lean, y - h)], w, cap=False)
    for k in range(1, 8):
        yy = y - h * k / 8
        xx = x + lean * k / 8
        L.line([(xx - w * 0.9, yy), (xx + w * 0.9, yy)], 3, cap=False)
    for k in range(3):
        bx, by = x + lean * (0.6 + 0.15 * k), y - h * (0.6 + 0.15 * k)
        L.poly([(bx, by), (bx + 60, by - 14), (bx + 70, by - 8)])


def _lamp_post(ctx, x, y=G, top=700, arm=70):
    L = ctx.sil
    L.line([(x, y), (x, top)], 9, cap=False)
    L.line([(x, top), (x + arm, top)], 6, cap=False)
    L.line([(x + arm, top), (x + arm, top + 20)], 2, cap=False)
    lamp_shade(L, x + arm, top + 20, 34, 18)
    ctx.lights.append((x + arm, top + 44, 'bulb', 1.0))


def _nisan(L, x, y, s=1.0):
    L.poly([(x - 16 * s, y), (x - 14 * s, y - 50 * s), (x - 8 * s, y - 60 * s), (x + 8 * s, y - 60 * s), (x + 14 * s, y - 50 * s), (x + 16 * s, y)])
    L.rect(x - 26 * s, y - 6 * s, x + 26 * s, y + 4 * s)


def _planks(L, x0, x1, y0, y1, step=82):
    x = x0
    while x <= x1:
        L.line([(x, y0), (x, y1)], 3, cap=False)
        x += step


def _interior_shell(ctx, ceiling=445):
    L = ctx.sil
    L.rect(-300, -600, 1400, ceiling)
    L.rect(-300, F, 1400, 2500)
    _planks(ctx.wall, -300, 1400, ceiling, F)


def _window(ctx, x0, y0, x1, y1):
    ctx.windows.append((x0, y0, x1, y1))
    L = ctx.sil
    L.line([(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], 14, cap=False)
    L.line([((x0 + x1) / 2, y0), ((x0 + x1) / 2, y1)], 9, cap=False)
    L.rect(x0 - 15, y1 - 2, x1 + 15, y1 + 12)


# ------------------------------------------------------------------ locations
def desa_sukamati(ctx):
    f = ctx.far
    _house(f, 300, 330, 150, 170, stilts=True)
    _house(f, 720, 420, 190, 220)
    _house(f, 1080, 300, 140, 160, stilts=True)
    _tree(f, 520, G - 120, 520, 3)
    L = ctx.sil
    _ground(ctx, seed=1)
    _banana(L, 60, G, 420, 4)
    _banana(L, 980, G, 380, 5)
    for k in range(9):  # bamboo fence
        L.line([(140 + k * 28, G), (140 + k * 28, G - 70)], 7, cap=False)
    L.line([(130, G - 50), (380, G - 50)], 5, cap=False)
    _lamp_post(ctx, 860, top=760, arm=-70)
    grass(L, 380, 840, G + 2, 16, 34, seed=6)
    ctx.slots = [520, 660, 420, 760]


def hutan_larangan(ctx):
    f = ctx.far
    for k, x in enumerate((60, 250, 420, 640, 830, 1010)):
        f.poly([(x - 22, G), (x - 12, 0), (x + 12, 0), (x + 22, G)])
        f.ell(x + 40, 300 + 60 * (k % 3), 140, 70)
    L = ctx.sil
    _ground(ctx, wav=14, seed=2)
    for x, w in ((-10, 70), (150, 46), (930, 60), (1060, 80)):
        L.poly([(x - w / 2 - 20, G + 10), (x - w / 2, G - 60), (x - w * 0.4, -100), (x + w * 0.4, -100), (x + w / 2, G - 60), (x + w / 2 + 25, G + 10)])
        L.line([(x, G - 30), (x - 70, G + 15)], 10)
        L.line([(x, G - 30), (x + 80, G + 12)], 9)
    _bamboo(L, 230, G, 900, 60, 9)
    _bamboo(L, 270, G, 820, 110, 8)
    _bamboo(L, 840, G, 860, -70, 9)
    for k in range(6):
        L.ell(150 + 160 * k, 120 + 40 * (k % 2), 190, 120)
    grass(L, 120, 950, G + 4, 22, 30, seed=8)
    ctx.fx |= {'mist', 'fireflies'}
    ctx.slots = [540, 680, 400, 780]


def kuburan_keramat(ctx):
    f = ctx.far
    _tree(f, 900, G, 700, 11, 1.3)
    for x in (620, 700, 780):
        _nisan(f, x, G - 8, 0.8)
    L = ctx.sil
    _ground(ctx, wav=6, seed=3)
    # the ancient tree with hanging roots
    L.poly([(60, G + 10), (120, G - 300), (150, G - 640), (230, G - 640), (250, G - 300), (330, G + 10)])
    for k in range(9):
        L.ell(40 + 60 * k, G - 700 - 70 * math.sin(k * 1.3), 160, 110)
    for k in range(7):
        x = 230 + 45 * k
        L.line([(x, G - 660), (x + 6 * math.sin(k + ctx.t), G - 460 + 30 * (k % 3))], 3, cap=False)
    for x, s in ((430, 1.1), (560, 1.0), (680, 1.25), (850, 1.0), (980, 1.15)):
        _nisan(L, x, G + 4, s)
    # iron gate on the right edge
    for k in range(6):
        L.line([(1000 + k * 22, G), (1000 + k * 22, G - 220)], 5, cap=False)
        L.poly([(995 + k * 22, G - 220), (1000 + k * 22, G - 240), (1005 + k * 22, G - 220)])
    L.line([(990, G - 200), (1120, G - 200)], 6, cap=False)
    ctx.lights.append((760, G - 260, 'far_lantern', 0.6))
    ctx.fx |= {'mist'}
    ctx.slots = [600, 760, 480, 880]


def rumah_nomor_13(ctx):
    f = ctx.far
    _tree(f, 150, G, 600, 13)
    _tree(f, 950, G, 520, 14)
    L = ctx.sil
    _ground(ctx, seed=4)
    # crooked abandoned house
    L.poly([(250, G - 420), (560, G - 650), (880, G - 410), (860, G - 400), (560, G - 610), (270, G - 405)])
    L.poly([(300, G - 410), (830, G - 420), (835, G), (295, G)])
    ctx.cutouts.append(('door', (510, G - 270, 600, G), 0.55))
    ctx.cutouts.append(('win', (350, G - 330, 440, G - 230), 0.3))
    # crooked shutter
    L.poly([(440, G - 335), (470, G - 330), (478, G - 220), (446, G - 228)])
    L.rect(700, G - 330, 790, G - 230)
    L.line([(600, G), (650, G - 230)], 10, cap=False)  # half-open door leaf
    grass(L, 0, 1080, G + 2, 40, 22, seed=9)
    ctx.lights.append((555, G - 200, 'dim', 0.35))
    ctx.fx |= {'mist'}
    ctx.slots = [555, 700, 400, 820]


def rumah_dalam(ctx):
    """generic house interior at night (e.g. Pak Wardi's house)."""
    _interior_shell(ctx)
    L = ctx.sil
    L.rect(255, 655, 275, F); L.rect(-40, 655, 300, 672)          # door frame
    shelf(L, 330, 520, 760, 10, 40); pelita(L, 430, 756)
    ctx.lights.append((430, 698, 'flame', 1.0))
    _window(ctx, 720, 700, 960, 1010)
    L.rect(620, 1120, 880, 1136); L.line([(640, 1136), (640, F)], 9, cap=False); L.line([(860, 1136), (860, F)], 9, cap=False)
    L.ell(990, F - 18, 110, 22)                                     # rolled mat
    ctx.fx |= {'motes'}
    ctx.slots = [480, 640, 360, 760]
    ctx.ground = F


def dapur(ctx):
    _interior_shell(ctx)
    L = ctx.sil
    L.ell(118, 1110, 78, 122); L.rect(85, 960, 150, 1010); L.rect(68, 945, 168, 968)   # gentong
    L.rect(230, 1035, 520, F)                                                         # tungku
    L.rect(270, 1012, 350, 1037); L.rect(262, 1006, 358, 1016); L.rect(372, 1006, 446, 1037)
    ctx.cutouts.append(('arch', (330, 1140, 420, F), 0.25))
    shelf(L, 790, 980, 730, 10, 40); pelita(L, 895, 726)
    ctx.lights.append((895, 668, 'flame', 1.0))
    ctx.fx |= {'motes'}
    ctx.slots = [660, 820, 560, 900]
    ctx.ground = F


def jalan_desa(ctx):
    f = ctx.far
    _house(f, 160, 260, 120, 150)
    _house(f, 900, 300, 130, 170, stilts=True)
    for x in (380, 560, 700):
        _tree(f, x, G, 380, x)
    L = ctx.sil
    _ground(ctx, seed=5)
    # utility pole + sagging wire
    L.line([(990, G), (990, 520)], 12, cap=False); L.line([(950, 560), (1030, 560)], 8, cap=False)
    pts = [(990 - k * 70, 560 + 40 * math.sin(k / 16 * math.pi)) for k in range(17)]
    L.line(pts, 3, cap=False)
    _lamp_post(ctx, 120, top=720, arm=70)
    grass(L, -20, 1100, G + 3, 24, 26, seed=10)
    ctx.slots = [540, 700, 380, 820]


def warung_malam(ctx):
    f = ctx.far
    _house(f, 200, 300, 120, 160)
    _tree(f, 880, G, 450, 21)
    L = ctx.sil
    _ground(ctx, seed=6)
    L.poly([(520, 760), (1110, 700), (1110, 730), (520, 790)])       # tin roof
    for x in (560, 1060):
        L.line([(x, 780), (x, G)], 12, cap=False)
    L.rect(600, 1000, 1100, 1030); L.rect(620, 1030, 1080, G)          # counter
    for k in range(5):
        L.rect(640 + k * 80, 950, 690 + k * 80, 1000); L.rect(645 + k * 80, 940, 685 + k * 80, 952)  # jars
    for x in (700, 900):
        L.line([(x, 770), (x, 840)], 2, cap=False)
        L.ell(x, 850, 12, 14)
        ctx.lights.append((x, 852, 'bulb', 0.9))
    L.rect(430, G - 90, 520, G - 76); L.line([(440, G - 76), (440, G)], 6); L.line([(510, G - 76), (510, G)], 6)  # stool
    ctx.slots = [470, 360, 300, 620]


def sumur_tua(ctx):
    f = ctx.far
    _tree(f, 200, G, 650, 31, 1.2)
    for x in (820, 900, 980):
        _nisan(f, x, G - 6, 0.7)
    L = ctx.sil
    _ground(ctx, seed=7)
    L.rect(420, G - 170, 700, G + 5)                    # well wall
    L.ell(560, G - 172, 150, 28)
    ctx.cutouts.append(('well', (440, G - 186, 680, G - 158), 0.0))
    L.line([(440, G - 170), (440, G - 430)], 12, cap=False); L.line([(680, G - 170), (680, G - 430)], 12, cap=False)
    L.line([(420, G - 430), (700, G - 430)], 14, cap=False)
    L.line([(560, G - 430), (560, G - 300)], 3, cap=False)
    L.poly([(535, G - 300), (585, G - 300), (578, G - 255), (542, G - 255)])   # bucket
    for k in range(6):
        L.line([(700 + k * 30, G), (730 + k * 25, G - 30 - 10 * (k % 2))], 6)  # roots
    grass(L, -20, 400, G + 3, 22, 24, seed=11)
    ctx.fx |= {'mist'}
    ctx.slots = [780, 330, 860, 250]


def sungai(ctx):
    f = ctx.far
    f.poly([(-100, G - 40), (200, G - 120), (450, G - 70), (700, G - 140), (1180, G - 60), (1180, G), (-100, G)])
    L = ctx.sil
    L.poly([(-200, G - 10), (380, G - 4), (440, G + 30), (-200, G + 40)])   # bank left
    for k in range(12):
        x = 20 + k * 30
        L.line([(x, G), (x + 6 * math.sin(k), G - 80 - 30 * (k % 3))], 4, cap=False)   # reeds
    L.rect(-200, G + 260, 1400, 2500)
    ctx.water = (G + 10, G + 260)
    ctx.fx |= {'mist', 'ripples'}
    ctx.slots = [200, 300, 120, 360]


def proyek_jembatan(ctx):
    h = Layer(ctx.cam)
    ctx.far.rect(500, 600, 700, G + 2)
    L = ctx.sil
    _ground(ctx, seed=8)
    rebar(L, 515, 685, 602, 85, 10, 3, seed=2)
    scaffold(L, [380, 525, 670, 810], [680, 855, 1030, G], 345, 850, 470, G + 10,
             diag=[((385, G - 5), (520, 1035)), ((675, 1030), (805, 860)), ((385, 855), (520, 685))])
    L.line([(380, 470), (380, 395), (450, 395)], 7, cap=False)
    lamp_shade(L, 450, 410, 30, 18)
    ctx.lights.append((450, 432, 'bulb', 0.6))
    ctx.slots = [250, 920, 160, 980]


def pos_ronda(ctx):
    f = ctx.far
    _house(f, 850, 320, 140, 170, stilts=True)
    _tree(f, 150, G, 500, 41)
    L = ctx.sil
    _ground(ctx, seed=9)
    L.poly([(300, 760), (560, 690), (820, 760), (800, 775), (560, 715), (320, 775)])   # roof
    for x in (340, 780):
        L.line([(x, 770), (x, G)], 12, cap=False)
    L.rect(330, 1040, 790, 1060)                                                        # bale floor
    for x in (360, 760):
        L.line([(x, 1060), (x, G)], 9, cap=False)
    L.poly([(700, 800), (722, 800), (722, 930), (700, 930)])                           # kentongan
    L.line([(711, 775), (711, 800)], 3, cap=False)
    lantern(L, 420, 840, 0.5); L.line([(420, 775), (420, 795)], 2, cap=False)
    ctx.lights.append((420, 815, 'flame', 0.9))
    grass(L, 820, 1100, G + 3, 20, 26, seed=12)
    ctx.slots = [560, 900, 230, 640]


LOCATIONS = {
    'desa_sukamati': dict(fn=desa_sukamati, interior=False, label='Desa Sukamati',
                          keywords=['desa', 'kampung', 'sukamati', 'pemukiman', 'halaman']),
    'hutan_larangan': dict(fn=hutan_larangan, interior=False, label='Hutan Larangan',
                           keywords=['hutan', 'bambu', 'rimba', 'pepohonan', 'kebun']),
    'kuburan_keramat': dict(fn=kuburan_keramat, interior=False, label='Kuburan Keramat',
                            keywords=['kuburan', 'makam', 'pemakaman', 'nisan', 'kubur', 'keramat']),
    'rumah_nomor_13': dict(fn=rumah_nomor_13, interior=False, label='Rumah Nomor 13',
                           keywords=['rumah kosong', 'nomor 13', 'rumah tua', 'rumah angker']),
    'rumah_dalam': dict(fn=rumah_dalam, interior=True, label='Dalam rumah',
                        keywords=['kamar', 'ruang tamu', 'di dalam rumah', 'tikar', 'ranjang', 'rumah pak wardi', 'masuk rumah']),
    'dapur': dict(fn=dapur, interior=True, label='Dapur', keywords=['dapur', 'tungku', 'gentong']),
    'jalan_desa': dict(fn=jalan_desa, interior=False, label='Jalan desa',
                       keywords=['jalan', 'jalanan', 'gang', 'tiang listrik', 'perjalanan pulang']),
    'warung_malam': dict(fn=warung_malam, interior=False, label='Warung', keywords=['warung', 'kedai']),
    'sumur_tua': dict(fn=sumur_tua, interior=False, label='Sumur tua', keywords=['sumur']),
    'sungai': dict(fn=sungai, interior=False, label='Sungai', keywords=['sungai', 'kali', 'tepi air', 'rawa']),
    'proyek_jembatan': dict(fn=proyek_jembatan, interior=False, label='Proyek jembatan',
                            keywords=['jembatan', 'tiang', 'proyek', 'perancah']),
    'pos_ronda': dict(fn=pos_ronda, interior=False, label='Pos ronda', keywords=['pos ronda', 'ronda', 'kentongan', 'gardu']),
}


# ------------------------------------------------------------------ inserts (object close-ups)
def insert_lampu(ctx):
    L = ctx.sil
    shelf(L, 300, 1100, 900, 22, 90)
    lantern(L, 640, 896, 2.0)
    ctx.lights.append((640, 700, 'flame_big', 1.0))
    ctx.fx |= {'motes'}


def insert_jendela(ctx):
    ctx.windows.append((280, 640, 800, 1262))
    L = ctx.sil
    ctx.room = True   # dim lamp-lit room around the window (reference shot S21)
    L.rect(-300, 1420, 1400, 2500)
    L.line([(280, 640), (800, 640), (800, 1262), (280, 1262), (280, 640)], 24, cap=False)
    L.line([(453, 640), (453, 1262)], 14, cap=False); L.line([(626, 640), (626, 1262)], 14, cap=False)
    L.rect(255, 1255, 825, 1290)
    ctx.window_far = True


def insert_tangan(ctx):
    L = ctx.sil
    L.taper([(-60, 1640), (200, 1420), (420, 1200), (560, 1060), (600, 1000)], 120, 72)
    L.poly([(585, 960), (640, 935), (670, 975), (650, 1040), (600, 1045)])
    for k in range(3):
        L.line([(600, 975 + k * 20), (660, 968 + k * 22)], 12)
    _ground(ctx, y=1500, seed=12)


def insert_tanah(ctx):
    L = ctx.sil
    _ground(ctx, y=1050, wav=20, seed=13)
    grass(L, -40, 1120, 1052, 70, 40, seed=14)
    for k in range(4):  # footprints
        ctx.cutouts.append(('print', (300 + k * 150, 1240 + 60 * (k % 2), 360 + k * 150, 1270 + 60 * (k % 2)), 0.35))


def insert_air(ctx):
    L = ctx.sil
    L.rect(-300, 1086, 1400, 2500)
    ctx.water = (1086, 1700)
    ctx.fx |= {'ripples', 'mist'}
    ctx.lights.append((760, 392, 'bulb_big', 1.0))
    L.line([(905, 200), (905, 1090)], 22, cap=False)
    L.line([(915, 228), (760, 228)], 14, cap=False); L.line([(760, 228), (760, 336)], 3, cap=False)
    L.poly([(735, 336), (785, 336), (800, 386), (720, 386)])


def insert_pintu(ctx):
    L = ctx.sil
    L.rect(-300, -600, 1400, 2500)
    ctx.cutouts.append(('door_slit', (520, 420, 600, 1500), 0.9))
    ctx.lights.append((560, 950, 'slit', 0.8))


def insert_nisan(ctx):
    L = ctx.sil
    _ground(ctx, y=1300, seed=15)
    _nisan(L, 540, 1305, 6.5)
    grass(L, -40, 1120, 1302, 60, 34, seed=16)
    ctx.fx |= {'mist'}


INSERTS = {
    'lampu': dict(fn=insert_lampu, keywords=['lampu', 'pelita', 'lentera', 'api', 'cahaya']),
    'jendela': dict(fn=insert_jendela, keywords=['jendela']),
    'tangan': dict(fn=insert_tangan, keywords=['tangan', 'jari', 'menggenggam', 'memegang']),
    'tanah': dict(fn=insert_tanah, keywords=['jejak', 'tanah', 'rumput', 'kaki']),
    'air': dict(fn=insert_air, keywords=['air', 'riak', 'percikan', 'genangan']),
    'pintu': dict(fn=insert_pintu, keywords=['pintu', 'celah pintu']),
    'nisan': dict(fn=insert_nisan, keywords=['nisan', 'batu nisan']),
}
