"""ANIMATION ENGINE: turns an actor directive into a pose at time t."""
import math
from .core import ease, lerp, clamp
from .characters import CHARACTERS
from .dna import DNA

M = DNA['motion']
TWO_PI = 2 * math.pi

# story verbs -> canonical actions
ACTIONS = ['stand', 'talk', 'walk', 'run', 'hop', 'crawl', 'sit', 'sit_floor', 'kneel', 'lie', 'appear', 'vanish', 'look', 'reach', 'ride', 'park']


def resolve_action(cid, action):
    kind = CHARACTERS[cid]['kind']
    if kind == 'pocong' and CHARACTERS[cid].get('variant') == 'kunti':
        return 'walk' if action in ('walk', 'run', 'hop') else 'stand'      # glides, never hops
    if kind == 'pocong':
        if action in ('walk', 'run'):
            return 'hop'
        if action in ('sit', 'sit_floor', 'kneel', 'lie', 'crawl', 'reach'):
            return 'stand'
    if kind == 'human' and action in ('hop', 'crawl'):
        return 'walk'
    return action


def actor_state(a, t, T):
    """a: dict(id, action, x0, x1, face).  Returns pose parameters for draw_character."""
    cid = a['id']
    c = CHARACTERS[cid]
    h = c['h'] * a.get('scale', 1.0)
    act = resolve_action(cid, a.get('action', 'stand'))
    moving = act in ('walk', 'run', 'hop', 'crawl', 'ride')
    u = t / max(T, 1e-3)
    x = lerp(a['x0'], a.get('x1', a['x0']), u if moving else 0.0)
    face = a.get('face') or (1 if a.get('x1', a['x0']) >= a['x0'] else -1)
    st = dict(x=x, y=a.get('ground', 1180), h=h, face=face, pose='stand', ph=0.0, lean=0.0,
              alpha=1.0, arms=None, moving=moving)
    sway = M['idle_sway_deg'] * math.sin(t * 1.3 + a['x0'] * 0.01)
    if act in ('ride', 'park'):
        st.update(pose='ride', ph=t * TWO_PI * 2.2 if act == 'ride' else 0.0)
    elif act == 'walk':
        st.update(pose='walk', ph=t * TWO_PI * M['walk_cycle_hz'])
    elif act == 'run':
        st.update(pose='run', ph=t * TWO_PI * M['run_cycle_hz'])
    elif act == 'hop':
        p = t * M['hop_hz']
        st['y'] -= abs(math.sin(math.pi * p)) * 0.14 * h
        st['lean'] = 4 * math.sin(TWO_PI * p)
    elif act == 'crawl':
        st['ph'] = t * TWO_PI * 1.6
    elif act in ('sit', 'sit_floor', 'kneel', 'lie'):
        st['pose'] = {'sit': 'sit_stool', 'sit_floor': 'sit_floor', 'kneel': 'kneel', 'lie': 'lie'}[act]
        st['lean'] = sway * 0.6
    elif act == 'talk':
        st['lean'] = sway + 2.5 * math.sin(t * 5.0) * (0.5 + 0.5 * math.sin(t * 1.7))
        st['arms'] = [(6, 10), (25 + 12 * math.sin(t * 3.1), 40)]
    elif act == 'reach':
        k = ease(t / 0.8)
        st['arms'] = [(6, 10), (lerp(10, 75, k), lerp(10, 15, k))]
    elif act == 'look':
        st['lean'] = -4 + sway
    else:
        st['lean'] = sway
    if act == 'appear' or a.get('appear'):
        st['alpha'] = ease(t / 1.2)
    if act == 'vanish' or a.get('vanish'):
        st['alpha'] = 1 - ease((t - (T - 1.4)) / 1.2)
    return st
