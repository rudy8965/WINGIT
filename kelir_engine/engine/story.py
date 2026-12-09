"""STORY-TO-SCENE ENGINE.

Input: a narration text file (Indonesian), e.g.

    judul: Pocong di Ujung Jalan
    bagian: Bagian 1
    tokoh: Pocong, Pak Wardi, Raka=anak
    penutup: Bersambung | Bagian 2: Lentera yang Padam
    ---
    [lokasi: pos_ronda] [waktu: malam]
    Malam itu, Pak Wardi berjaga sendirian di pos ronda.
    PAK WARDI: Siapa di situ?

Every sentence (or dialogue line) becomes one shot.  For each shot the
engine infers: location (keywords, persists until changed), time of day,
which library characters appear, what they do (verbs), shot size and camera
move (rules measured from the master reference), and duration.
The result is a plan dict (saved as plan.json, editable by hand).
"""
import re
from .characters import CHARACTERS
from .environments import LOCATIONS, INSERTS
from .dna import DNA

TM = DNA['timing']
MAXC = DNA['typography']['subtitle']['max_chars_per_line']

TIME_WORDS = [
    ('pagi', ['pagi', 'subuh', 'siang', 'fajar', 'matahari terbit', 'keesokan harinya', 'besoknya', 'paginya']),
    ('senja', ['senja', 'sore', 'magrib', 'maghrib', 'petang', 'matahari terbenam']),
    ('malam', ['malam', 'tengah malam', 'gelap', 'larut', 'dini hari', 'malamnya']),
]
VERBS = [
    ('run', ['berlari', 'lari', 'kabur', 'mengejar', 'dikejar', 'lari terbirit']),
    ('hop', ['melompat', 'lompat', 'meloncat', 'loncat']),
    ('walk', ['berjalan', 'jalan', 'melangkah', 'pulang', 'menyusuri', 'mendekat', 'datang', 'pergi', 'lewat', 'kembali',
              'masuk', 'keluar', 'mengikuti', 'menuju', 'berkeliling', 'berpatroli']),
    ('appear', ['muncul', 'tiba-tiba ada', 'menampakkan']),
    ('vanish', ['menghilang', 'hilang', 'lenyap', 'sirna']),
    ('lie', ['tidur', 'berbaring', 'rebahan', 'terlelap']),
    ('sit', ['duduk']),
    ('kneel', ['berlutut', 'bersimpuh', 'jongkok']),
    ('reach', ['meraih', 'mengulurkan', 'menyentuh', 'mengusap', 'menunjuk', 'memukul']),
    ('talk', ['berkata', 'bertanya', 'berbisik', 'berteriak', 'memanggil', 'menjawab', 'bergumam', 'tertawa']),
    ('look', ['menatap', 'melihat', 'menoleh', 'memandang', 'mengintip', 'terdiam', 'diam']),
]
SCARE = ['tiba-tiba', 'muncul', 'menoleh', 'di belakang', 'sosok', 'mata', 'berdiri diam', 'menatap', 'tidak ada siapa',
         'suara', 'dingin', 'merinding', 'menjerit', 'memanggil']
BACKWARD = ['pulang', 'kembali', 'kabur', 'mundur']
PRONOUNS = [' ia ', ' dia ', 'nya ', 'nya.', 'nya,', ' mereka ']
INTERIOR_NIGHT = 'lampu'


def _norm(s):
    return ' ' + re.sub(r'\s+', ' ', s.lower()) + ' '


def _find_all(text, words):
    t = _norm(text)
    return [w for w in words if (' ' + w) in t or w.strip() in t.split()]


def parse_header(raw):
    head, body = {}, raw
    if '\n---' in raw:
        h, body = raw.split('\n---', 1)
        for line in h.splitlines():
            if ':' in line:
                k, v = line.split(':', 1)
                head[k.strip().lower()] = v.strip()
    return head, body


def parse_cast(spec):
    """'Pocong, Pak Wardi, Raka=anak' -> {display_name: library_id}"""
    cast = {}
    for item in [s.strip() for s in spec.split(',') if s.strip()]:
        if '=' in item:
            name, cid = [x.strip() for x in item.split('=', 1)]
        else:
            name = item
            key = item.lower().replace(' ', '_')
            cid = key if key in CHARACTERS else None
            if cid is None:
                for k, c in CHARACTERS.items():
                    if any(a.strip() == item.lower() for a in c['aliases']):
                        cid = k
            if cid is None:
                raise ValueError(f'tokoh "{item}" tidak ada di CHARACTER LIBRARY; tulis "{item}=<id>" (id: {", ".join(CHARACTERS)})')
        if cid not in CHARACTERS:
            raise ValueError(f'id karakter "{cid}" tidak dikenal. Pilihan: {", ".join(CHARACTERS)}')
        cast[name] = cid
    return cast


def split_sentences(text):
    return [p for p, _ in split_sentences_ex(text)]


def split_sentences_ex(text):
    """(part, index of the source sentence): long sentences are cut into subtitle-sized parts."""
    parts = re.split(r'(?<=[.!?…])\s+(?=[A-Z"\'“(\[])', text.strip())
    out = []
    for si, p in enumerate(parts):
        p = p.strip()
        if not p:
            continue
        # long sentences are split at commas so a subtitle never exceeds 2 lines
        while len(p) > MAXC * 2:
            cut = p.rfind(', ', 0, MAXC * 2)
            if cut < 12:
                cut = p.rfind(' ', 0, MAXC * 2)
            out.append((p[:cut + 1].strip(), si))
            p = p[cut + 1:].strip()
        out.append((p, si))
    return out


def wrap(text, n=MAXC):
    words, lines, cur = text.split(), [], ''
    for w in words:
        if cur and len(cur) + 1 + len(w) > n:
            lines.append(cur); cur = w
        else:
            cur = (cur + ' ' + w).strip()
    if cur:
        lines.append(cur)
    if len(lines) > 2:  # rebalance into two lines
        mid = len(text) // 2
        cut = text.rfind(' ', 0, mid + 6)
        lines = [text[:cut].strip(), text[cut:].strip()]
    return lines


def plan_story(raw, defaults=None):
    head, body = parse_header(raw)
    cast = parse_cast(head.get('tokoh', ''))
    names_sorted = sorted(cast, key=len, reverse=True)
    beats = []
    directives = {}
    sticky = {}
    sid = 0
    for line in body.splitlines():
        line = line.strip()
        if not line:
            continue
        for k, v in re.findall(r'\[(\w+)\s*:\s*([^\]]+)\]', line):
            if k.lower() == 'tetap':          # [tetap: hanya=Ardi ; aksi=park] stays until [tetap: -]
                if v.strip() == '-':
                    sticky.clear()
                for item in v.split(';'):
                    kk, _, vv = item.partition('=')
                    if vv:
                        sticky[kk.strip().lower()] = vv.strip()
            else:
                directives[k.lower()] = v.strip()
        line = re.sub(r'\[[^\]]*\]', '', line).strip()
        if not line:
            continue
        m = re.match(r'^([A-Za-zÀ-ÿ .\'-]{2,30}):\s*(.+)$', line)
        speaker = None
        if m:
            nm = m.group(1).strip()
            for n in names_sorted:
                if n.lower() == nm.lower():
                    speaker = n
        if speaker:
            sid += 1
            beats.append(dict(text=m.group(2).strip().strip('"“”'), speaker=speaker, dir={**sticky, **directives}, sent=sid))
            directives = {k: v for k, v in directives.items() if k == 'lokasi'}
        else:
            parts = split_sentences_ex(line)
            base = sid
            for s_, si in parts:
                sid = base + si + 1
                beats.append(dict(text=s_, speaker=None, dir={**sticky, **directives}, sent=sid))
                directives = {k: v for k, v in directives.items() if k == 'lokasi'}

    location, time_of_day = 'desa_sukamati', 'malam'
    last_focus, prev_loc, shots_hist, last_named = None, None, [], {}
    last_act = {}
    scenes, t = [], 0.6
    for i, b in enumerate(beats):
        text, d = b['text'], b['dir']
        low = _norm(text)
        # ---------- location
        if 'lokasi' in d and d['lokasi'] in LOCATIONS:
            location = d['lokasi']
        else:
            best = None
            for lid, L in LOCATIONS.items():
                for kw in L['keywords']:
                    if (' ' + kw) in low and (best is None or len(kw) > best[1]):
                        best = (lid, len(kw))
            if best:
                location = best[0]
        interior = LOCATIONS[location]['interior']
        # ---------- time
        if 'waktu' in d:
            time_of_day = d['waktu']
        else:
            for tod, words in TIME_WORDS:
                if _find_all(text, words):
                    time_of_day = tod
        pal = (INTERIOR_NIGHT if interior and time_of_day != 'pagi' else time_of_day)
        if pal not in DNA['palettes']:
            pal = 'malam'
        # ---------- who is in the shot
        present = []
        if b['speaker']:
            present.append(b['speaker'])
        for n in names_sorted:
            if n not in present and re.search(r'(?<![a-z])' + re.escape(n.lower()) + r'(?![a-z])', low):
                present.append(n)
        generic = []
        for cid in ('pocong', 'kuntilanak', 'warga', 'anak', 'ibu', 'nenek', 'ustadz', 'kakek', 'pemuda', 'gadis'):
            if cid in cast.values():
                continue
            if any((' ' + al.strip() + ' ') in low or (' ' + al.strip() + '-') in low for al in CHARACTERS[cid]['aliases']):
                generic.append(cid)
        # a generic word ("pocong itu", "si nenek") refers to the named cast member of that kind
        for g in list(generic):
            same = [n for n in cast if CHARACTERS[cast[n]]['kind'] == CHARACTERS[g]['kind'] and
                    (CHARACTERS[g]['kind'] != 'human' or CHARACTERS[cast[n]].get('cast') == CHARACTERS[g].get('cast'))]
            if same:
                generic.remove(g)
                pick = last_named.get(CHARACTERS[g]['kind'], same[0])
                if pick not in present:
                    present.append(pick)
        if not present and not generic and last_focus and any(p in low for p in PRONOUNS):
            present = [last_focus]
        if 'hanya' in d:           # [hanya: Ardi, Ibu] / [hanya: -]: exactly who is in the shot
            present = [n.strip() for n in d['hanya'].split(',') if n.strip() in cast]
            generic = []
        # ---------- action
        action = 'stand'
        for act, words in VERBS:
            if _find_all(text, words):
                action = act
                break
        if b['speaker']:
            action = 'talk'
        if 'aksi' in d:
            action = d['aksi'].split(',')[0].strip()
        backward = bool(_find_all(text, BACKWARD))
        scare = bool(_find_all(text, SCARE))
        # ---------- insert shots (object close-ups) when nobody is named
        insert = d.get('insert')
        if not insert and not present and not generic and location == prev_loc:
            for iid, I in INSERTS.items():
                if _find_all(text, I['keywords']):
                    insert = iid
                    break
        # ---------- actors
        actors = []
        ids = [cast[n] for n in present][:3] + generic[:max(0, 3 - len(present))]
        slots = SLOTS.get(location, [540, 700, 380, 820])
        ground = 1230 if interior else 1180
        for k, cid in enumerate(ids):
            x = slots[k % len(slots)]
            a = dict(id=cid, x0=x, ground=ground, action=action if k == 0 else 'stand')
            if k == 0 and action in ('walk', 'run', 'hop', 'ride'):
                span = {'run': 420, 'ride': 640}.get(action, 260)
                dirn = -1 if backward else 1
                a['x0'], a['x1'] = x - dirn * span / 2, x + dirn * span / 2
                a['face'] = dirn
            elif k > 0:
                a['face'] = 1 if x < slots[0] else -1
                if b['speaker'] is None and action == 'talk':
                    a['action'] = 'look'
            else:
                a['face'] = -1 if (len(ids) > 1 and slots[1] < x) else 1
            if k == 0 and action == 'appear':
                a['appear'] = True
            if k == 0 and action == 'vanish':
                a['vanish'] = True
            if CHARACTERS[cid]['kind'] == 'pocong' and k > 0 and action == 'appear':
                a['appear'] = True
            if a['action'] == 'sit' and interior is False:
                a['action'] = 'sit_floor'
                if location == 'pos_ronda':
                    a['ground'] = 1042
            if k == 0 and a['action'] in ('talk', 'stand') and last_act.get((cid, location)) in ('sit', 'sit_floor'):
                a['action'] = last_act[(cid, location)]       # keeps sitting while talking
            elif a['action'] != 'look':
                last_act[(cid, location)] = a['action']
            actors.append(a)
        # director overrides: [skala: 1.3] scales every actor, [x: 380, 640>900] places them (a>b = moves from a to b),
        # [hadap: 1, -1] sets facing, [aksi: walk, park] sets one action per actor
        if 'skala' in d:
            for a in actors:
                a['scale'] = float(d['skala'])
        if 'x' in d:
            for a, xv in zip(actors, [v.strip() for v in d['x'].split(',')]):
                if '>' in xv:
                    a['x0'], a['x1'] = [float(q) for q in xv.split('>')]
                else:
                    if a.get('x1') is not None:
                        a['x1'] += float(xv) - a['x0']
                    a['x0'] = float(xv)
        for k, a in enumerate(actors):
            if k > 0 and 'x' in d and 'hadap' not in d:
                a['face'] = 1 if a['x0'] < actors[0]['x0'] else -1
        if 'hadap' in d:
            for a, fv in zip(actors, d['hadap'].split(',')):
                a['face'] = int(fv)
        if 'aksi' in d and ',' in d['aksi']:
            for a, ac in zip(actors, [v.strip() for v in d['aksi'].split(',')]):
                a['action'] = ac
                if ac in ('walk', 'run', 'hop', 'ride') and a.get('x1') is None:
                    span = {'run': 420, 'ride': 640}.get(ac, 260)
                    a['x1'] = a['x0'] + (a.get('face') or 1) * span
        # ghosts that "appear" in a sentence about someone else
        if action == 'appear' and actors and CHARACTERS[actors[0]['id']]['kind'] == 'human':
            for a in actors[1:]:
                if CHARACTERS[a['id']]['kind'] != 'human':
                    a['appear'] = True
        if actors:
            last_focus = present[0] if present else None
        for n in present:
            last_named[CHARACTERS[cast[n]]['kind']] = n
        # ---------- shot size + camera move
        new_loc = location != prev_loc
        if 'shot' in d:
            shot = d['shot']
        elif insert:
            shot = 'insert'
        elif new_loc or not actors:
            shot = 'wide'
        elif b['speaker']:
            shot = 'close' if (text.endswith('?') or text.endswith('!') or len(text) < 22) else 'medium'
        elif scare:
            shot = 'close'
        elif action in ('run', 'walk', 'hop', 'ride') and len(shots_hist) and shots_hist[-1] != 'wide':
            shot = 'wide'
        else:
            shot = 'medium' if (shots_hist[-1:] == ['wide']) else 'wide'
        if shot == 'wide' and actors and CHARACTERS[actors[0]['id']]['h'] < 160 and not new_loc:
            shot = 'medium'   # tiny characters need a closer frame
        if 'shot' not in d and shots_hist[-2:] == [shot, shot] and shot in ('wide', 'medium') and actors:
            shot = 'medium' if shot == 'wide' else 'close'
        if 'gerak' in d:
            move = d['gerak']
        elif shot in ('medium',) and actors and actors[0].get('x1') is not None:
            move = 'track'
        elif shot == 'wide' and action == 'run':
            move = 'pan_right' if not backward else 'pan_left'
        elif scare and shot == 'close' and i % 3 == 0:
            move = 'rack_focus'
        elif shot in ('close', 'insert', 'wide'):
            move = 'push_in'
        else:
            move = 'push_in' if i % 2 else 'static'
        # ---------- duration
        words = len(text.split())
        dur = min(TM['max_shot_s'], max(TM['min_shot_s'], words / TM['words_per_second'] + TM['pad_s']))
        sc = dict(id=len(scenes) + 1, start=None, dur=round(dur, 2), kind='insert' if insert else 'location',
                  location=location, insert=insert, time=time_of_day, palette=pal, shot='wide' if insert else shot,
                  move=move, actors=actors, focus=0, text=text, lines=wrap(text),
                  speaker=b['speaker'], scare=scare, action=action, sent=b['sent'])
        if insert and insert == 'jendela':
            sc['palette'] = 'malam' if pal != 'pagi' else pal
        scenes.append(sc)
        shots_hist.append(shot)
        prev_loc = location
    return finalize(dict(title=head.get('judul', 'Tanpa Judul'), part=head.get('bagian', ''),
                         series=head.get('seri', ''), cast=cast, scenes=scenes,
                         end_card=_end_card(head.get('penutup', 'Bersambung'))))


def _end_card(spec):
    if '|' in spec:
        a, b = spec.split('|', 1)
        return dict(title=a.strip(), sub=b.strip())
    return dict(title=spec.strip(), sub='')


def finalize(plan):
    """assign start times, header and total duration (call again after audio adjusts durations)."""
    t = 0.6
    for s in plan['scenes']:
        s['start'] = round(t, 3)
        t += s['dur']
    plan['end_card_start'] = round(t, 3)
    plan['duration'] = round(t + TM['end_card_s'], 3)
    plan['header'] = ' · '.join(x for x in (plan['title'], plan['part']) if x)
    return plan


# actor slot positions per location (x in world px) - mirrors environments.ctx.slots
SLOTS = {
    'desa_sukamati': [520, 660, 420, 760], 'hutan_larangan': [540, 680, 400, 780], 'kuburan_keramat': [600, 760, 480, 880],
    'rumah_nomor_13': [555, 700, 400, 820], 'rumah_dalam': [480, 640, 360, 760], 'dapur': [660, 820, 560, 900],
    'jalan_desa': [540, 700, 380, 820], 'warung_malam': [470, 360, 300, 620], 'sumur_tua': [780, 330, 860, 250],
    'sungai': [200, 300, 120, 360], 'proyek_jembatan': [250, 920, 160, 980], 'pos_ronda': [560, 900, 230, 640],
}
