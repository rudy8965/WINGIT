"""KELIR ENGINE tests.  Run from kelir_engine/:  python3 tests/test_engine.py   (or pytest tests/)"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np

from engine.dna import DNA, REF_STATS
from engine.characters import CHARACTERS
from engine.environments import LOCATIONS, INSERTS
from engine.story import plan_story, wrap, parse_cast, finalize
from engine.qc import character_masks
from engine import render

STORY = """judul: Uji
bagian: Bagian 9
tokoh: Pocong, Pak Wardi, Tono=anak
---
[lokasi: hutan_larangan] [waktu: malam]
Malam itu, Tono berjalan sendirian di hutan bambu.
Tiba-tiba, Pocong muncul di belakangnya.
POCONG: Kamu lihat lampuku?
Besoknya, Pak Wardi duduk di dapur.
"""


def test_dna():
    for k in ('senja', 'pagi', 'lampu', 'malam'):
        assert k in DNA['palettes'] and k in REF_STATS


def test_characters_consistent():
    r = character_masks(list(CHARACTERS))
    bad = {k: v for k, v in r.items() if v['iou_wide_vs_close'] < 0.95}
    assert not bad, bad


def test_story_to_scene():
    p = plan_story(STORY)
    s = p['scenes']
    assert len(s) == 4
    assert s[0]['location'] == 'hutan_larangan' and s[0]['actors'][0]['id'] == 'anak' and s[0]['actors'][0]['action'] == 'walk'
    assert s[1]['actors'][0]['id'] == 'pocong' and s[1]['actors'][0].get('appear') and s[1]['shot'] == 'close'
    assert s[2]['speaker'] == 'Pocong' and s[2]['actors'][0]['action'] == 'talk'
    # explicit [lokasi] persists, so 'dapur' keyword does not override; time switches to pagi
    assert s[3]['time'] == 'pagi'
    assert p['header'] == 'Uji · Bagian 9'


def test_keyword_location_without_directive():
    p = plan_story("tokoh: Pocong\n---\nPocong melompat di kuburan.\nLalu Pocong masuk ke warung.")
    assert [x['location'] for x in p['scenes']] == ['kuburan_keramat', 'warung_malam']
    assert p['scenes'][0]['actors'][0]['action'] == 'hop'


def test_unknown_cast():
    try:
        parse_cast('Siapa')
    except ValueError:
        return
    raise AssertionError('unknown cast must raise')


def test_wrap():
    for t in ('Malam itu, dari bawah tiang yang retak, terdengar sesuatu yang memanggil namanya pelan sekali.',):
        assert len(wrap(t)) <= 2


def test_every_location_and_insert_renders():
    for i, lid in enumerate(list(LOCATIONS) + list(INSERTS)):
        ins = lid in INSERTS
        pal = 'lampu' if (not ins and LOCATIONS[lid]['interior']) else ['senja', 'pagi', 'malam'][i % 3]
        sc = dict(id=1, start=0, dur=3, kind='insert' if ins else 'location', location=None if ins else lid,
                  insert=lid if ins else None, palette=pal, shot='wide', move='push_in',
                  actors=[] if ins else [dict(id='pocong', x0=540, ground=1230 if LOCATIONS[lid]['interior'] else 1180, action='hop')])
        img = render.render_scene_frame({}, sc, 1.0, 30)
        m = float(img.mean())
        assert 5 < m < 200, (lid, m)


if __name__ == '__main__':
    n = 0
    for k, f in list(globals().items()):
        if k.startswith('test_') and callable(f):
            f(); n += 1; print('PASS', k)
    print(f'{n} tests passed')
