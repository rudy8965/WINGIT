"""AUDIO ENGINE: narrator + dialogue (TTS), mood music, ambience, SFX, final mix.

TTS backends, tried in order (all free):
  1. edge-tts  (online Microsoft neural voices id-ID; used only if reachable)
  2. espeak-ng + MBROLA 'mb-id1' (offline Indonesian diphone voice)
  3. espeak-ng 'id'               (offline, robotic)
  4. none -> silent narration, subtitles only
Character voices are pitch/speed variants of the same backend so they stay
consistent from episode to episode.
"""
import os, shutil, subprocess, wave, json
import numpy as np
from .animation import resolve_action

SR = 44100

VOICES = {
    # id: (espeak pitch 0-99, speed wpm, edge voice)
    'narrator':  (38, 128, 'id-ID-ArdiNeural'),
    'pak_wardi': (30, 120, 'id-ID-ArdiNeural'),
    'anak':      (90, 150, 'id-ID-GadisNeural'),
    'anak_pr':   (96, 150, 'id-ID-GadisNeural'),
    'ibu':       (80, 135, 'id-ID-GadisNeural'),
    'gadis':     (84, 140, 'id-ID-GadisNeural'),
    'nenek':     (70, 115, 'id-ID-GadisNeural'),
    'pocong':    (10, 100, 'id-ID-ArdiNeural'),
}


def _have_mbrola():
    return shutil.which('espeak-ng') and os.path.exists('/usr/share/mbrola/id1')


def detect_backend(prefer=None):
    if prefer:
        return prefer
    try:
        import edge_tts  # noqa
        import socket
        socket.create_connection(('speech.platform.bing.com', 443), timeout=3).close()
        return 'edge'
    except Exception:
        pass
    if _have_mbrola():
        return 'mbrola'
    if shutil.which('espeak-ng'):
        return 'espeak'
    return 'none'


def _read_wav(path):
    with wave.open(path) as w:
        sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
        x = np.frombuffer(w.readframes(n), np.int16).astype(np.float32) / 32768
    if ch == 2:
        x = x.reshape(-1, 2).mean(1)
    if sr != SR:
        x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
    return x


def tts(text, voice, path, backend):
    pitch, speed, edge_voice = VOICES.get(voice, VOICES['narrator'])
    if backend == 'none':
        return None
    if backend == 'edge':
        mp3 = path + '.mp3'
        r = subprocess.run(['edge-tts', '--voice', edge_voice, '--text', text, '--write-media', mp3],
                           capture_output=True, timeout=60)
        if r.returncode == 0 and os.path.getsize(mp3) > 0:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ac', '1', '-ar', str(SR), path], check=True)
            return _read_wav(path)
        backend = 'mbrola' if _have_mbrola() else 'espeak'
    v = 'mb-id1' if backend == 'mbrola' else 'id'
    r = subprocess.run(['espeak-ng', '-v', v, '-p', str(pitch), '-s', str(speed), '-w', path, text], capture_output=True)
    if r.returncode != 0 or not os.path.exists(path):
        return None
    x = _read_wav(path)
    # gentle warmth: one-pole low-pass + slight room reverb
    k = np.exp(-np.arange(0, int(0.25 * SR), 400) / (0.08 * SR))
    rev = np.zeros_like(x)
    for j, g in enumerate(k[1:], 1):
        d = j * 400
        rev[d:] += x[:-d] * g * 0.18
    return x + rev


def voice_scenes(plan, workdir, backend, log=print):
    """Synthesise every subtitle, lengthen scenes whose audio is longer."""
    os.makedirs(workdir, exist_ok=True)
    plan['audio_backend'] = backend
    for s in plan['scenes']:
        if not s.get('text') or backend == 'none':
            s['voice_len'] = 0
            continue
        voice = 'narrator'
        if s.get('speaker'):
            voice = plan['cast'][s['speaker']]
            if voice not in VOICES:
                voice = 'narrator'
        p = os.path.join(workdir, f"line_{s['id']:03d}.wav")
        x = tts(s['text'], voice, p, backend)
        if x is None:
            s['voice_len'] = 0
            continue
        np.save(p + '.npy', x.astype(np.float32))
        s['voice'] = p + '.npy'
        s['voice_len'] = round(len(x) / SR, 2)
        need = s['voice_len'] + 0.75
        if s['dur'] < need:
            s['dur'] = round(need, 2)
    log(f'  TTS backend: {backend}')
    return plan


def _read_narration(path):
    from .align import read_wav
    x, sr = read_wav(path)
    if sr != SR:
        x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x).astype(np.float32)
    return x, SR


# ------------------------------------------------------------------ synthesis helpers
def _noise(n, seed, a=0.05):
    r = np.random.default_rng(seed).standard_normal(n).astype(np.float32)
    # one-pole low-pass via cumulative filter (vectorised approximation with FFT)
    f = np.fft.rfft(r)
    fr = np.fft.rfftfreq(n, 1 / SR)
    fc = a * SR / 6.28
    f /= (1 + 1j * fr / fc)
    y = np.fft.irfft(f, n)
    return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)


def _env(n, att, dec):
    k = np.arange(n) / SR
    return np.minimum(1, k / max(att, 1e-4)) * np.exp(-k / dec)


def _place(buf, x, t):
    i = int(t * SR)
    if i >= len(buf) or i < 0:
        return
    m = min(len(x), len(buf) - i)
    buf[i:i + m] += x[:m]


def footstep(seed, soft=False):
    n = int(0.18 * SR)
    return _noise(n, seed, 0.25) * _env(n, 0.002, 0.03 if not soft else 0.05) * (0.35 if soft else 0.5)


def thud(f=60, dur=0.5, amp=0.7):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * f * t * (1 + 0.6 * np.exp(-t * 18))) * _env(n, 0.003, dur / 4) * amp


def sting(seed):
    n = int(2.8 * SR)
    t = np.arange(n) / SR
    low = np.sin(2 * np.pi * 41 * t) * _env(n, 0.01, 1.2) * 0.6
    hi = sum(np.sin(2 * np.pi * f * t) for f in (1244, 1318, 1397)) * _env(n, 0.4, 0.9) * 0.05
    sw = _noise(n, seed, 0.6) * _env(n, 0.6, 0.6) * 0.12
    return low + hi + sw


def cricket(seed, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    r = np.random.default_rng(seed)
    gate = (np.sin(2 * np.pi * r.uniform(2.5, 4) * t) > 0.6).astype(np.float32)
    gate *= (np.sin(2 * np.pi * 0.4 * t + r.uniform(0, 6)) > -0.2)
    return np.sin(2 * np.pi * r.uniform(4200, 5200) * t) * gate * 0.025


def knock(seed):
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 520 * t) + 0.5 * np.sin(2 * np.pi * 1130 * t)) * _env(n, 0.001, 0.05) * 0.45


def drop(seed):
    n = int(0.4 * SR)
    t = np.arange(n) / SR
    f = 900 + 300 * np.random.default_rng(seed).uniform() + 700 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * _env(n, 0.001, 0.08) * 0.3


MOOD_ROOT = {'senja': 73.4, 'pagi': 82.4, 'lampu': 69.3, 'malam': 55.0}


def build_mix(plan, out_wav, log=print):
    dur = plan['duration']
    N = int(dur * SR)
    voice = np.zeros(N, np.float32)
    music = np.zeros(N, np.float32)
    amb = np.zeros(N, np.float32)
    sfx = np.zeros(N, np.float32)
    t_all = np.arange(N) / SR
    wind = _noise(N, 1, 0.02) * 0.5
    for s in plan['scenes']:
        a, b = s['start'], s['start'] + s['dur']
        i0, i1 = int(a * SR), min(N, int(b * SR))
        if i1 <= i0:
            continue
        seg_t = t_all[i0:i1]
        # music: mood drone with slow beating, crossfaded per scene
        f0 = MOOD_ROOT.get(s['palette'], 60)
        dr = (np.sin(2 * np.pi * f0 * seg_t) + 0.6 * np.sin(2 * np.pi * (f0 * 1.007) * seg_t)
              + 0.3 * np.sin(2 * np.pi * f0 * 1.5 * seg_t)) * 0.05
        if s['palette'] == 'malam':
            dr *= 1 + 0.4 * np.sin(2 * np.pi * 0.25 * seg_t)
        fade = np.minimum(1, np.minimum((seg_t - a) / 0.25, (b - seg_t) / 0.25))
        music[i0:i1] += dr * fade
        interior = s['palette'] == 'lampu'
        outdoor_night = s['palette'] == 'malam' and not interior
        amb[i0:i1] += wind[i0:i1] * (0.05 if interior else 0.12) * fade
        if outdoor_night or s['palette'] == 'senja':
            _place(amb, cricket(s['id'], s['dur']), a)
        # SFX from what happens on screen
        for k, act in enumerate(s.get('actors', [])):
            ac = resolve_action(act['id'], act.get('action', 'stand'))
            step = {'walk': 0.66, 'run': 0.33, 'hop': 1 / 1.1, 'crawl': 0.3}.get(ac)
            if step:
                tt = a + 0.1
                while tt < b - 0.1:
                    if ac == 'hop':
                        _place(sfx, thud(70, 0.35, 0.35), tt + 0.45)
                    else:
                        _place(sfx, footstep(int(tt * 100), soft=(ac == 'crawl')), tt)
                    tt += step
        if s.get('scare'):
            _place(sfx, sting(s['id']), a)
        if s.get('location') == 'pos_ronda' and 'kentongan' in s['text'].lower():
            for k in range(3):
                _place(sfx, knock(k), a + 0.5 + k * 0.45)
        if s.get('insert') == 'pintu' or 'ketuk' in s['text'].lower():
            for k in range(3):
                _place(sfx, knock(k) * 0.8, a + 0.6 + k * 0.35)
        if s.get('location') in ('sungai', 'sumur_tua') or s.get('insert') == 'air':
            for k in np.arange(a + 0.3, b, 0.8):
                _place(sfx, drop(int(k * 10)), k)
        # voice
        if s.get('voice') and os.path.exists(s['voice']):
            x = np.load(s['voice'])
            _place(voice, x * 0.9, a + 0.2)
    nar = plan.get('narration')
    if nar:                                   # one continuous recording, aligned so that its first phrase meets scene 1
        x, sr0 = _read_narration(nar['wav'])
        off = plan['scenes'][0]['start'] - nar['t0']
        i0 = max(0, int(off * SR))
        x = x[:max(0, N - i0)]
        voice[i0:i0 + len(x)] += x * 0.9
    # end card sting
    _place(sfx, thud(41, 2.5, 0.5), plan['end_card_start'])
    # duck music/ambience under the voice
    env = np.convolve(np.abs(voice), np.ones(4410) / 4410, 'same')
    duck = 1 - 0.55 * np.clip(env / 0.05, 0, 1)
    mix = voice + (music + amb) * duck + sfx * 0.8
    mix *= np.minimum(1, t_all / 0.5) * np.minimum(1, (dur - t_all) / 0.8)
    peak = np.abs(mix).max()
    if peak > 0.95:
        mix *= 0.95 / peak
    st = np.stack([mix + 0.015 * np.roll(mix, 300), mix + 0.015 * np.roll(mix, 520)], 1)
    with wave.open(out_wav, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
    log(f'  audio mix written ({dur:.1f}s, peak {min(peak, 0.95):.2f})')
    return out_wav
