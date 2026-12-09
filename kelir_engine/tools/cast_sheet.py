"""Export docs/cast_library.png: every library character, same pose, same scale ratio."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np
from PIL import Image, ImageDraw
from engine.core import Layer, comp, make_bg, F_NAME
from engine.characters import CHARACTERS, draw_character, SHROUD, SKIN
from engine.dna import DNA
img = make_bg('castbg', [(0, (60, 25, 8)), (0.5, (205, 150, 80)), (1, (60, 25, 8))])
ids = list(CHARACTERS)
lay = {k: Layer() for k in ('sil', 'ghost', 'skin', 'white', 'detail')}
pos = []
for i, cid in enumerate(ids):
    row, col = divmod(i, 6)
    x, y = 100 + col * 176, 560 + row * 560
    draw_character(cid, lay, x, y, CHARACTERS[cid]['h'] * 1.25, 1, 'stand', 0, 0.0, 0.0)
    pos.append((cid, x, y))
comp(img, lay['sil'], tuple(DNA['silhouette']['color']), 1, 1); comp(img, lay['ghost'], SHROUD, 0.95, 1)
comp(img, lay['skin'], SKIN, 1, 0.8); comp(img, lay['white'], tuple(DNA['silhouette']['accent_white']), 1, 0.8)
comp(img, lay['detail'], (22, 10, 4), 1, 0.5)
im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
for cid, x, y in pos:
    d.text((x, y + 30), cid, font=F_NAME, fill=(20, 10, 4), anchor='mm')
im.save(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'docs', 'cast_library.png'))
print('ok')
