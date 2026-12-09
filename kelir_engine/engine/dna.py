"""Loads the MASTER VISUAL DNA (dna/master_visual_dna.json)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DNA = json.load(open(os.path.join(ROOT, 'dna', 'master_visual_dna.json')))
REF_STATS = json.load(open(os.path.join(ROOT, 'dna', 'reference_stats.json')))


def palette(name):
    return DNA['palettes'][name]
