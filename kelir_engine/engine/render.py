"""RENDER ENGINE: plan.json -> frames -> H.264 video (multiprocess)."""
import math, os, subprocess, time
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter, ImageChops

from .core import (W, H, Layer, comp, add_layer, glow, make_bg, finish, draw_text, font, ease, clamp, lerp,
                   _tracked, F_SUB, F_HDR, F_NAME, F_END, F_END2)
from .dna import DNA, palette
from .camera import frame_camera
from .animation import actor_state
from .characters import CHARACTERS, draw_character, SHROUD, SKIN
from .environments import LOCATIONS, INSERTS

FPS = DNA['format']['fps']
TY = DNA['typography']
SIL_COL = tuple(DNA['silhouette']['color'])
NIGHT_SIL = tuple(DNA['silhouette']['night_color'])
WHITE = tuple(DNA['silhouette']['accent_white'])


class Ctx:
    def __init__(self, cam, camf, t):
        self.cam, self.camf, self.t = cam, camf, t
        self.far, self.sil, self.wall = Layer(camf), Layer(cam), Layer(cam)
        self.lights, self.fx, self.windows, self.cutouts = [], set(), [], []
        self.slots, self.ground, self.water, self.window_far = [540, 700, 380, 820], 1180, None, False
        self.room = False


def _bg(pal_name):
    p = palette(pal_name)
    g = p.get('glow')
    return make_bg('pal_' + pal_name, [(a, tuple(c)) for a, c in p['stops']],
                   [tuple(g)] if g else [])


def _sil_color(p):
    s = p.get('sil', 'color')
    if s == 'color':
        return SIL_COL
    if s == 'night_color':
        return NIGHT_SIL
    return tuple(s)


def _focus_info(scene, T):
    """Pose of the focus actor at mid-shot (for framing that does not jitter)."""
    acts = scene.get('actors', [])
    if not acts:
        return None
    a = acts[min(scene.get('focus', 0), len(acts) - 1)]
    st = actor_state(a, T * 0.5, T)
    h = st['h']
    if st['pose'] in ('sit_stool', 'kneel'):
        head = (st['x'], st['y'] - 0.70 * h)
    elif st['pose'] == 'sit_floor':
        head = (st['x'], st['y'] - 0.50 * h)
    elif st['pose'] == 'lie':
        head = (st['x'] + st['face'] * 0.5 * h, st['y'] - 0.1 * h)
    else:
        head = (st['x'], st['y'] - 0.88 * h)
    if scene.get('move') == 'track':  # follow the actor through the shot
        st2 = actor_state(a, scene.get('_t', T * 0.5), T)
        dx = st2['x'] - st['x']
        head = (head[0] + dx, head[1])
        st['x'] = st2['x']
    return dict(x=st['x'], ground=a.get('ground', 1180), h=h, head=head)


def _window_fill(img, ctx, t):
    nb = _bg('malam_jendela')
    for (x0, y0, x1, y1) in ctx.windows:
        m = Layer(ctx.cam); m.rect(x0, y0, x1, y1)
        a = np.asarray(m.m, np.float32)[..., None] / 255
        img[:] = img * (1 - a) + nb * a
        far = Layer(ctx.cam)
        yb = y1 - (y1 - y0) * 0.18
        far.poly([(x0, yb), (x0 + (x1 - x0) * 0.3, yb - 25), (x0 + (x1 - x0) * 0.6, yb - 8), (x1, yb - 30), (x1, y1), (x0, y1)])
        lx = x0 + (x1 - x0) * 0.62
        far.rect(lx - 6, yb - (y1 - y0) * 0.32, lx + 6, yb)
        comp(img, far, (8, 10, 18), 1, 1)
        fl = 1 + 0.15 * math.sin(t * 9) + 0.1 * math.sin(t * 4.1)
        glow(img, lx + 14, yb - (y1 - y0) * 0.3, 6, (255, 210, 140), 1.5 * fl, cam=ctx.cam)
        glow(img, lx + 14, yb - (y1 - y0) * 0.3, 40, (255, 170, 80), 0.25 * fl, cam=ctx.cam)


def _lights(img, ctx, t):
    fl = 1 + 0.08 * math.sin(t * 13) + 0.05 * math.sin(t * 7.3 + 1)
    for (x, y, kind, s) in ctx.lights:
        if kind in ('flame', 'flame_big'):
            k = 2.6 if kind == 'flame_big' else 1.0
            glow(img, x, y, 9 * k, (255, 235, 170), 1.6 * fl * s, sq=1.6, cam=ctx.cam)
            glow(img, x, y, 140 * k, (255, 170, 70), 0.24 * fl * s, cam=ctx.cam)
        elif kind in ('bulb', 'bulb_big'):
            k = 1.6 if kind == 'bulb_big' else 1.0
            glow(img, x, y, 10 * k, (255, 220, 150), 1.7 * fl * s, cam=ctx.cam)
            glow(img, x, y, 75 * k, (255, 180, 90), 0.33 * fl * s, cam=ctx.cam)
        elif kind == 'far_lantern':
            glow(img, x, y, 6, (255, 210, 140), 1.4 * fl * s, cam=ctx.camf)
            glow(img, x, y, 45, (255, 170, 80), 0.25 * fl * s, cam=ctx.camf)
        elif kind == 'dim':
            glow(img, x, y, 70, (200, 150, 80), 0.6 * fl * s, sq=1.6, cam=ctx.cam)
        elif kind == 'slit':
            glow(img, x, y, 60, (255, 190, 110), 0.8 * fl * s, sq=6, cam=ctx.cam)


def _fx(img, ctx, t, p, fi):
    if 'mist' in ctx.fx and p.get('mist'):
        m = Layer(ctx.cam); m.rect(-300, ctx.ground - 60, 1400, ctx.ground + 10)
        add_layer(img, m, tuple(p['mist']), 0.5, 22 * ctx.cam.z)
    if 'fireflies' in ctx.fx and p is palette('malam'):
        r = np.random.default_rng(5)
        for k in range(14):
            x = r.uniform(100, 1000) + 30 * math.sin(t * r.uniform(0.3, 0.9) + k)
            y = r.uniform(700, 1150) + 20 * math.cos(t * r.uniform(0.3, 0.8) + k)
            glow(img, x, y, 4, (210, 255, 150), 0.9 * (0.5 + 0.5 * math.sin(t * 3 + k)), cam=ctx.cam)
    if 'motes' in ctx.fx:
        r = np.random.default_rng(11)
        d = Layer(ctx.cam)
        for k in range(36):
            x = (r.uniform(0, 1080) + 8 * t * r.uniform(-1, 1)) % 1080
            y = 445 + (r.uniform(0, 785) - 10 * t * r.uniform(0.2, 1)) % 785
            d.ell(x, y, 2, 2)
        add_layer(img, d, (255, 210, 120), 0.4 + 0.2 * math.sin(t * 3), 0.7)
    if ctx.water:
        y0, y1 = ctx.water
        wl = Layer(ctx.cam); wl.line([(-300, y0), (1400, y0)], 2, cap=False)
        add_layer(img, wl, (120, 120, 130), 0.5, 2)
        cx = ctx.slots[0] + 300 if ctx.slots else 640
        R = Layer(ctx.cam)
        for b in np.arange(0, 12, 0.8):
            age = t - b
            if age <= 0:
                continue
            r = 25 + age * 150
            if r > 460:
                continue
            a = int(255 * (1 - r / 460))
            R.ring(cx, y0 + 12, r, r * 0.13, 3, a)
        add_layer(img, R, (200, 200, 205), 0.75, 1.0)
    if 'rain' in ctx.fx:
        r = np.random.default_rng(fi)
        d = Layer()
        for k in range(160):
            x, y = r.uniform(0, W), r.uniform(0, H)
            d.d.line([(x, y), (x - 6, y + 40)], fill=255, width=2)
        add_layer(img, d, (150, 150, 160), 0.25, 0.5)


def _cutouts(img, ctx, p):
    for kind, (x0, y0, x1, y1), s in ctx.cutouts:
        m = Layer(ctx.cam)
        if kind == 'print':
            m.ell((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2)
            comp(img, m, (5, 3, 2), 0.8, 2)
            continue
        if kind == 'arch':
            m.rect(x0, y0 + 45, x1, y1); m.ell((x0 + x1) / 2, y0 + 45, (x1 - x0) / 2, 45)
            comp(img, m, (70, 36, 14), 1, 2)
            continue
        m.rect(x0, y0, x1, y1)
        if kind == 'well':
            comp(img, m, (2, 2, 2), 1, 2)
        else:
            comp(img, m, (190, 140, 75), s, 2 if kind != 'door_slit' else 8)


def render_scene_frame(plan, scene, t, fi):
    T = scene['dur']
    p = palette(scene['palette'])
    scene['_t'] = t
    focus = _focus_info(scene, T)
    cam, camf, rack = frame_camera(scene, t, T, focus)
    img = _bg(scene['palette'])
    ctx = Ctx(cam, camf, t)
    if scene.get('kind') == 'insert':
        INSERTS[scene['insert']]['fn'](ctx)
    else:
        LOCATIONS[scene['location']]['fn'](ctx)
    if ctx.room:
        img = make_bg('room_dim', [(0, (6, 3, 1)), (0.25, (34, 18, 8)), (0.5, (78, 45, 20)), (0.7, (44, 24, 10)), (1, (6, 3, 1))],
                      [(0.5, 0.5, 380, (50, 28, 10), 0.8)])
    if ctx.windows:
        _window_fill(img, ctx, t)
    comp(img, ctx.wall, tuple(p['haze']), 0.3, 1)
    comp(img, ctx.far, tuple(p['haze']), 0.55, 3 + 5 * (cam.z - 1))
    _fx_pre = {'mist'} & ctx.fx
    sil = _sil_color(p)
    comp(img, ctx.sil, sil, 1, 1.0)
    _cutouts(img, ctx, p)
    # kelir signature: a large soft shadow of the actor cast on the wall behind (lit palettes, close framing)
    if scene['palette'] in ('senja', 'lampu', 'malam') and scene.get('shot') in ('medium', 'close') and scene.get('actors'):
        for a in scene['actors'][:1]:
            if CHARACTERS[a['id']]['kind'] != 'human':
                continue
            st = actor_state(a, t, T)
            if st['alpha'] <= 0.01 or st['pose'] in ('lie',):
                continue
            sh = Layer(cam)
            side = -st['face']
            draw_character(a['id'], {k: sh for k in ('sil', 'ghost', 'skin', 'white', 'detail')},
                           st['x'] + side * 0.30 * W / cam.z, st['y'] + 0.06 * st['h'], st['h'] * 1.35, st['face'], st['pose'], st['ph'], t,
                           st['lean'], st['arms'], st['moving'])
            comp(img, sh, sil, (0.46 if scene['palette'] != 'malam' else 0.30) * st['alpha'], 14)
    # actors
    for a in scene.get('actors', []):
        st = actor_state(a, t, T)
        if st['alpha'] <= 0.01:
            continue
        lay = {k: Layer(cam) for k in ('sil', 'ghost', 'skin', 'white', 'detail')}
        info = draw_character(a['id'], lay, st['x'], st['y'], st['h'], st['face'], st['pose'], st['ph'], t,
                              st['lean'], st['arms'], st['moving'])
        al = st['alpha']
        comp(img, lay['sil'], sil, al, 1.0)
        gm = lay['ghost'].m.filter(ImageFilter.GaussianBlur(1.2))
        comp(img, ImageChops.multiply(gm, GHOST_RAMP), SHROUD, (0.78 if scene['palette'] == 'malam' else 0.9) * al, 0)
        comp(img, lay['skin'], SKIN, al, 0.8)
        comp(img, lay['white'], WHITE, al, 0.8)
        comp(img, lay['detail'], sil, al, 0.5)
        if info and info.get('light'):
            lx, ly, s = info['light']
            ctx.lights.append((lx, ly, 'flame', 0.9))
        if CHARACTERS[a['id']]['kind'] == 'pocong' and scene['palette'] == 'malam':
            hx, hy = info['head']
            glow(img, hx, hy + info['hr'] * 2, info['hr'] * 3.5, (60, 70, 90), 0.35 * al, cam=cam)
    _lights(img, ctx, t)
    _fx(img, ctx, t, p, fi)
    if rack > 0.4:
        u8 = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
        img = np.asarray(u8.filter(ImageFilter.GaussianBlur(rack)), np.float32).copy()
    if scene.get('dim'):
        img *= 1 - 0.4 * ease((t - T * 0.5) / 0.6)
    return img


def wrap(text, n):
    words, lines, cur = text.split(), [], ''
    for w in words:
        if cur and len(cur) + 1 + len(w) > n:
            lines.append(cur); cur = w
        else:
            cur = (cur + ' ' + w).strip()
    if cur:
        lines.append(cur)
    return lines


def _fade(t, a, b, d):
    return clamp((t - a) / d) * clamp((b - t) / d)


def frame(plan, fi):
    t = fi / FPS
    scenes = plan['scenes']
    end0 = plan['end_card_start']
    if t >= end0:
        img = np.full((H, W, 3), 3.0, np.float32)
    else:
        sc = scenes[-1]
        for s in scenes:
            if s['start'] <= t < s['start'] + s['dur']:
                sc = s
                break
        img = render_scene_frame(plan, sc, t - sc['start'], fi)
    img = finish(img, fi, grain=DNA['layout']['grain_sigma'], vig=True)
    # opening fade + fade to black before the end card
    img *= clamp(t / 0.5) * (1 - 0.85 * ease((t - (end0 - 0.6)) / 0.6) if t < end0 else 1)
    hd = TY['header']
    ha = hd['alpha'] * (1 - clamp((t - end0 + 0.3) / 0.3))
    hl = wrap(plan['header'].lower(), 30) if len(plan['header']) > 34 else [plan['header'].lower()]     # long titles: 2 lines
    draw_text(img, [(l, F_HDR, hd['y'] + 40 * i, hd['tracking_em'] * hd['size']) for i, l in enumerate(hl[:2])],
              tuple(hd['color']), ha, 0.4)
    st = TY['subtitle']
    for s in scenes:
        if not s.get('text'):
            continue
        a0 = s['start'] + DNA['timing']['subtitle_lead_s']
        al = _fade(t, a0, s['start'] + s['dur'], st['fade_s'])
        if al <= 0:
            continue
        lines = s['lines']
        n = len(lines)
        ys = [st['baseline_center_y'] - st['line_gap'] * (n - 1 - i) for i in range(n)]
        if s.get('speaker'):
            dl = TY['dialogue']
            draw_text(img, [(s['speaker'].lower(), F_NAME, ys[0] + dl['speaker_offset_y'], 0.18 * 30)],
                      tuple(dl['speaker_color']), al, 0.6)
            draw_text(img, [(l, F_SUB, y, 0) for l, y in zip(lines, ys)], tuple(dl['color']), al)
        else:
            draw_text(img, [(l, F_SUB, y, 0) for l, y in zip(lines, ys)], tuple(st['color']), al)
    if t >= end0:
        ec = TY['end_card']
        al = clamp((t - end0 - 0.3) / 0.7)
        draw_text(img, [(plan['end_card']['title'], F_END, ec['title_y'], 0)], tuple(ec['title_color']), al, 0)
        if plan['end_card'].get('sub'):
            draw_text(img, [(plan['end_card']['sub'].lower(), F_END2, ec['sub_y'], 0.12 * 34)], tuple(ec['sub_color']), al, 0)
    return np.clip(img, 0, 255).astype(np.uint8)


# ghosts fade out towards the ground so subtitles stay readable (kelir ghost look)
_r = np.clip(1 - (np.arange(H, dtype=np.float32) - 1180) / 260, 0.22, 1.0)
GHOST_RAMP = Image.fromarray((np.repeat(_r[:, None], W, 1) * 255).astype(np.uint8), 'L')

_PLAN = None


def _init(plan):
    global _PLAN
    _PLAN = plan


def _job(fi):
    return frame(_PLAN, fi).tobytes()


def render_video(plan, out_path, workers=None, log=print):
    nf = int(round(plan['duration'] * FPS))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS),
           '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', out_path]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    with Pool(workers or os.cpu_count(), initializer=_init, initargs=(plan,)) as pool:
        for i, b in enumerate(pool.imap(_job, range(nf), chunksize=4)):
            proc.stdin.write(b)
            if i % 300 == 0:
                log(f'  frame {i}/{nf}  {time.time() - t0:.0f}s')
    proc.stdin.close()
    if proc.wait() != 0:
        raise RuntimeError('ffmpeg encode failed')
    log(f'  video encoded in {time.time() - t0:.0f}s')
    return out_path


def still(plan, t, path):
    Image.fromarray(frame(plan, int(round(t * FPS)))).save(path)
