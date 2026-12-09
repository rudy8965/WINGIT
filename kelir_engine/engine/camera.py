"""CAMERA ENGINE: shot sizes, framing rules and camera moves (from the DNA)."""
from .core import Cam, ease, lerp, clamp, W, H
from .dna import DNA

SIZES = {k: v['zoom'] for k, v in DNA['camera']['shot_sizes'].items()}
PUSH = DNA['camera']['default_push']
PARALLAX = DNA['camera']['parallax_far']


def frame_camera(scene, t, T, focus=None):
    """Return (cam, far_cam, rack_blur_px).

    focus: dict(x, ground, h, head) of the actor the shot is about (or None).
    Rules (measured from the master reference):
      wide   - whole set, ground line near 61 % of frame height
      medium - actor torso; ground kept at ~67 % so subtitles sit on dark ground
      close  - head placed at ~40 % of frame height, body runs off the bottom
    """
    size = scene.get('shot', 'wide')
    if focus is None and size in ('medium', 'close'):
        size = 'wide'
    z = SIZES.get(size, 1.0)
    cx, cy = W / 2, 1000
    if size == 'medium':
        cx = focus['x']
        cy = focus['ground'] - (1290 - H / 2) / z
    elif size == 'close':
        cx = focus['head'][0]
        cy = focus['head'][1] + (H / 2 - 770) / z
    move = scene.get('move', 'static')
    u = ease(t / max(T, 1e-3))
    amt = scene.get('move_amount', PUSH * (1.6 if size == 'close' else 1.0))
    if move == 'push_in':
        z *= 1 + amt * u
    elif move == 'pull_out':
        z *= 1 + amt * (1 - u)
    elif move in ('pan_left', 'pan_right'):
        s = -1 if move == 'pan_left' else 1
        cx += s * (90 / z) * (u - 0.5)
    elif move == 'track' and focus is not None:
        cx = focus['x'] if size != 'wide' else lerp(W / 2, focus['x'], 0.5)
    # keep the frame inside the drawn world horizontally
    half = W / 2 / z
    cx = clamp(cx, -60 + half, W + 60 - half) if z > 1.05 else cx
    cam = Cam(z, cx, cy)
    zf = 1 + (z - 1) * PARALLAX
    far = Cam(zf, lerp(W / 2, cx, PARALLAX), lerp(1000, cy, PARALLAX))
    rack = 0.0
    if move == 'rack_focus':
        rack = 14 * (1 - ease(t / 1.4))
    return cam, far, rack
