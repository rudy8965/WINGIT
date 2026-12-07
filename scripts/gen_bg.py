#!/usr/bin/env python3
"""Buat gambar latar dengan model gambar Gemini. Kunci hanya dari env GEMINI_API_KEY.
Pakai: python3 scripts/gen_bg.py docs/bg_prompts.json remotion/public/bg [--model gemini-3.1-flash-image]"""
import argparse, base64, json, os, sys, time, urllib.request, urllib.error
ap = argparse.ArgumentParser(); ap.add_argument('prompts'); ap.add_argument('out'); ap.add_argument('--model', default='gemini-3.1-flash-image')
a = ap.parse_args(); key = os.environ.get('GEMINI_API_KEY') or sys.exit('GEMINI_API_KEY belum diatur.')
os.makedirs(a.out, exist_ok=True); gagal = 0
for p in json.load(open(a.prompts, encoding='utf-8')):
    body = {'contents': [{'parts': [{'text': p['prompt']}]}], 'generationConfig': {'responseModalities': ['TEXT', 'IMAGE'], 'imageConfig': {'aspectRatio': '9:16'}}}
    req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{a.model}:generateContent', json.dumps(body).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': key})
    ok = False
    for t in range(3):
        try:
            d = json.load(urllib.request.urlopen(req, timeout=180))
            img = next(x['inlineData'] for x in d['candidates'][0]['content']['parts'] if 'inlineData' in x)
            open(f"{a.out}/{p['name']}.png", 'wb').write(base64.b64decode(img['data'])); print('OK', p['name'], img.get('mimeType')); ok = True; break
        except urllib.error.HTTPError as e:
            m = e.read().decode('utf-8', 'ignore')[:260]; print('HTTP', e.code, p['name'], m)
            if e.code == 429 and 'PerDay' not in m: time.sleep(65); continue
            break
        except Exception as e: print('ERR', p['name'], repr(e)[:200]); time.sleep(5)
    gagal += not ok
sys.exit(1 if gagal else 0)
