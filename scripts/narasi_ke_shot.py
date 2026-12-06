#!/usr/bin/env python3
"""Narasi + timings.json -> daftar shot kelir (TypeScript), heuristik kata kunci.
Diadaptasi dari ide story_to_scene.py (RH-POCONG-UNIVERSE): analisis kalimat -> lokasi/aksi/kamera
dengan 'state' yang terbawa antar kalimat. Hasil = DRAFT; rapikan manual bila perlu.
Pakai: python3 scripts/narasi_ke_shot.py remotion/src/bubrah/timings.json remotion/src/kelir/kshots.auto.ts
"""
import json, re, sys

CLOSE = ['tiba-tiba','mendadak','seketika','namun','gemetar','terbangun','menoleh','wajah','mata','tersenyum','pucat']
WALK = ['berjalan','menuju','melangkah','mencari','berlari']
SCENES = [  # (scene, kata kunci) — urutan = prioritas
 ('wajah',  ['wajahnya pucat','mata','tersenyum']),
 ('tpalu',  ['tok','memukul kayu','suara palu','ketukan','mengetuk']),
 ('tlampu', ['menyalakan lampu','lampu']),
 ('tgagang',['pintu yang','gagang','membuka pintu']),
 ('belakang',['ruang belakang','dinding','telapak','palu','perempuan tua','perempuan itu','tulisan','tanah merah']),
 ('lorong', ['senter','lorong','berjalan menuju']),
 ('kamar',  ['tidur','berbisik','bisik','terbangun','mimpi','kamar','malam']),
 ('pagi',   ['pagi','keesokan','warga menemukan']),
 ('luar',   ['atap','roboh','rumah itu','membeli','merenovasi','rumah tersebut']),
 ('desa',   ['desa','konon','orang-orang tua','warga','tanah tempat']),
]
OPT = {'kamar':'{ bale: true, rak: true, kotak: true, lampu: true }','belakang':'{ furn: true, kotak: true }'}
LUM = {'kamar':0.35,'belakang':0.5,'lorong':0.4,'wajah':0,'tpalu':0.4,'tlampu':0,'tgagang':0.1,'desa':0.1,'luar':0.05,'pagi':0}
ZOOMS = [[1.02,1.1],[1.04,1.16],[1.12,1.3],[1.3,1.1],[1.2,1.6]]

def scene_of(low, prev):
    for sc, ws in SCENES:
        if any(re.search(r'\b'+re.escape(w), low) for w in ws): return sc
    return prev or 'desa'

def cast_of(low, sc, st):
    who = []
    if re.search(r'wiryo|\bia\b|\bdia\b|senter', low): st['w'] = True
    if re.search(r'perempuan|nenek|palu', low): st['n'] = True
    if sc in ('desa','luar','pagi','wajah','tpalu','tlampu','tgagang'): return []
    walking = any(w in low for w in WALK)
    close = any(w in low for w in CLOSE) or '"' in low or '“' in low
    n = st.get('n') and sc == 'belakang'
    if st.get('w') and sc in ('kamar','lorong','belakang'):
        if close and not n:
            who.append("{k:'wiryo',x:640,y:1880,s:3.0,dir:-1,rim:'f'}")
        elif walking:
            who.append("{k:'wiryo',x:[140,480] as any,y:1190,s:1.7,dir:1,walk:0.7%s}" % (",torch:true" if sc!='kamar' else ""))
        elif sc == 'kamar':
            who.append("{k:'duduk',x:780,y:1010,s:1.12}")
        else:
            who.append("{k:'wiryo',x:250,y:1190,s:1.9,dir:1%s}" % (",torch:true" if 'senter' in low or sc=='belakang' else ""))
    if n:
        who.append("{k:'nenek',x:680,y:1190,s:1.1%s}" % (",turn:1" if 'menoleh' in low else ""))
    return who

def split(e):
    t = e['text']; k = e['k']
    if len(t) > 110 and ', ' in t:
        return [(k, k+.5, t[:t.index(', ')]), (k+.5, k+1, t[t.index(', ')+2:])]
    return [(k, k+1, t)]

def main(src, out):
    T = json.load(open(src, encoding='utf-8'))
    st, prev, rows, zi = {}, None, [], 0
    for e in T:
        for a, b, txt in split(e):
            low = txt.lower()
            sc = scene_of(low, prev)
            c = cast_of(low, sc, st)
            z = ZOOMS[zi % len(ZOOMS)]; zi += 1
            if sc == prev and rows and rows[-1][1] == sc and not c and not rows[-1][3]:
                z = z[::-1]  # variasi bila adegan sama berturut-turut
            rows.append([(a, b), sc, z, c, LUM.get(sc, 0.2), txt[:60]])
            prev = sc
    L = ["import type { KShot } from './kshots';", "// DIHASILKAN scripts/narasi_ke_shot.py — draft heuristik, rapikan manual.", "export const KS_AUTO: KShot[] = ["]
    for (r, sc, z, c, lum, txt) in rows:
        L.append("  { r: [%g, %g], sc: '%s', o: %s, c: [%s], z: [%g, %g], lum: %g }, // %s" % (r[0], r[1], sc, OPT.get(sc,'{}'), ", ".join(c), z[0], z[1], lum, txt.replace('\n',' ')))
    L.append("];")
    open(out, 'w', encoding='utf-8').write("\n".join(L) + "\n")
    from collections import Counter
    print(len(rows), 'shot ->', out); print(Counter(r[1] for r in rows))

if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
