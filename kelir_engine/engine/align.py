"""Fit the scenes of a plan to an existing narration recording (no speech recognition needed).

1. find the pauses in the recording (silence detection)
2. every source sentence of the story is one block of the narration; choose, by dynamic programming, which pauses
   separate the sentences so that each block's length is proportional to its text length
3. subtitle parts of a long sentence share that block in proportion to their text length
"""
import wave
import numpy as np

HOP = 0.02


def read_wav(path):
    with wave.open(path) as w:
        sr, ch = w.getframerate(), w.getnchannels()
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    if ch > 1:
        x = x.reshape(-1, ch).mean(1)
    return x, sr


def speech_segments(x, sr, thr_db=-38.0, bridge_s=0.34):
    hop = int(sr * HOP)
    n = len(x) // hop
    env = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1))
    sp = 20 * np.log10(env + 1e-6) > thr_db
    segs, i, b = [], 0, int(bridge_s / HOP)
    while i < n:
        if sp[i]:
            j = i
            while j < n and (sp[j] or sp[j:j + b].any()):
                j += 1
            segs.append((i * HOP, j * HOP))
            i = j
        else:
            i += 1
    return segs


def align_scenes(plan, wav_path, log=print):
    x, sr = read_wav(wav_path)
    segs = speech_segments(x, sr)
    # a very short last burst is the spoken closing word (e.g. "TAMAT"): not a story sentence
    if len(segs) > 2 and segs[-1][1] - segs[-1][0] < 0.5:
        segs = segs[:-1]
    t0, t1 = max(0.0, segs[0][0] - 0.25), segs[-1][1] + 0.5
    gaps = [(segs[k][1] + segs[k + 1][0]) / 2 for k in range(len(segs) - 1)]
    scenes = [s for s in plan['scenes'] if s.get('text')]
    # blocks = source sentences
    blocks = []
    for s in scenes:
        if blocks and blocks[-1]['sent'] == s['sent']:
            blocks[-1]['scenes'].append(s)
        else:
            blocks.append(dict(sent=s['sent'], scenes=[s]))
    for b in blocks:
        b['w'] = sum(len(s['text']) for s in b['scenes']) + 10
    n, m = len(blocks), len(gaps)
    if n - 1 > m:
        raise ValueError(f'narration has {m + 1} phrases but the story has {n} sentences: shorten the story or the pauses')
    tot = sum(b['w'] for b in blocks)
    per = (t1 - t0) / tot
    glen = [segs[k + 1][0] - segs[k][1] for k in range(m)]
    pts = [t0] + gaps + [t1]                                # pts[0] = start, pts[1+j] = gap j, pts[m+1] = end
    INF = 1e18
    LAM = 2.5                                               # reward for ending a sentence on a long pause (s of pause -> cost)

    def cost(i, pa, pb, j):
        exp = blocks[i]['w'] * per
        c = ((pts[pb] - pts[pa]) - exp) ** 2 / exp
        if j is not None:
            c -= LAM * min(glen[j], 1.2)
        return c

    # dp[i][j]: best cost with blocks 0..i placed and block i ending at gap j (pts index j+1)
    dp = np.full((n - 1, m), INF)
    arg = np.zeros((n - 1, m), int)
    for j in range(m):
        dp[0][j] = cost(0, 0, j + 1, j)
    for i in range(1, n - 1):
        for j in range(i, m):
            best, bj = INF, -1
            for jp in range(i - 1, j):
                v = dp[i - 1][jp] + cost(i, jp + 1, j + 1, j)
                if v < best:
                    best, bj = v, jp
            dp[i][j], arg[i][j] = best, bj
    last = [dp[n - 2][j] + cost(n - 1, j + 1, m + 1, None) if n > 1 else INF for j in range(m)]
    j = int(np.argmin(last))
    ends = []
    for i in range(n - 2, -1, -1):
        ends.append(gaps[j])
        j = arg[i][j]
    ends = ends[::-1] + [t1]
    start = t0
    for b, end in zip(blocks, ends):
        span = end - start
        tw = sum(len(s['text']) for s in b['scenes'])
        a = start
        for s in b['scenes']:
            d = span * len(s['text']) / tw
            s['dur'] = round(d, 3)
            a += d
        start = end
    # scenes without text keep their own length
    plan['narration'] = dict(wav=wav_path, t0=t0, t1=t1)
    log(f'  narration: {len(segs)} speech segments, {n} sentences, {t1 - t0:.1f}s aligned')
    return plan
