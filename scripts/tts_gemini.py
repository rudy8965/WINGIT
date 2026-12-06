#!/usr/bin/env python3
"""Narasi -> voice over (Gemini TTS, Google AI Studio API key) + timings per kalimat.
Kunci API dibaca HANYA dari variabel lingkungan GEMINI_API_KEY (jangan ditulis di file/chat).
Keluaran: <out>.wav (mono 24 kHz) dan <out>.timings.json  [{k,start,end,text,speech:[a,b]}]
Pakai: GEMINI_API_KEY=... python3 scripts/tts_gemini.py narasi.txt remotion/public/nama.wav --voice Kore
"""
import argparse, base64, json, os, re, sys, time, wave, urllib.request, urllib.error

RATE = 24000

def units(text):
    text = re.sub(r'[ \t]+', ' ', text.replace('\r', ''))
    out = []
    for para in [p.strip() for p in text.split('\n') if p.strip()]:
        out += [s.strip() for s in re.split(r'(?<=[.!?…])["”]?\s+(?=["“A-Z0-9])', para) if s.strip()]
    return out

def tts(sentence, key, model, voice, style):
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent'
    prompt = f'{style}: {sentence}' if style else sentence
    body = {'contents': [{'parts': [{'text': prompt}]}],
            'generationConfig': {'responseModalities': ['AUDIO'],
                                 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}}}
    req = urllib.request.Request(url, json.dumps(body).encode(), {'Content-Type': 'application/json', 'x-goog-api-key': key})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.load(r)
            part = d['candidates'][0]['content']['parts'][0]['inlineData']
            return base64.b64decode(part['data'])
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'ignore')[:300]
            if e.code in (429, 500, 503) and attempt < 5:
                time.sleep(8 * (attempt + 1)); continue
            sys.exit(f'HTTP {e.code} dari Gemini: {msg}')
        except (KeyError, IndexError):
            if attempt < 5: time.sleep(4); continue
            sys.exit('Respons tanpa audio: ' + json.dumps(d)[:300])

def trim(pcm, thr=300):
    s = [int.from_bytes(pcm[i:i + 2], 'little', signed=True) for i in range(0, len(pcm) - 1, 2)]
    a = next((i for i, v in enumerate(s) if abs(v) > thr), 0)
    b = next((i for i in range(len(s) - 1, -1, -1) if abs(s[i]) > thr), len(s) - 1)
    a = max(0, a - 600); b = min(len(s), b + 1200)
    return pcm[a * 2:b * 2]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('narasi'); ap.add_argument('out')
    ap.add_argument('--voice', default='Kore'); ap.add_argument('--model', default='gemini-3.1-flash-tts-preview')
    ap.add_argument('--style', default='Bacakan dalam bahasa Indonesia dengan tempo bicara normal-cepat seperti pendongeng horor, suara rendah dan tenang, jangan lambat')
    ap.add_argument('--gap', type=float, default=0.45, help='jeda antar kalimat (detik)')
    a = ap.parse_args()
    key = os.environ.get('GEMINI_API_KEY')
    if not key: sys.exit('GEMINI_API_KEY belum diatur.')
    U = units(open(a.narasi, encoding='utf-8').read())
    print(len(U), 'kalimat')
    pcm_all, timings, t = bytearray(), [], 0.0
    for k, s in enumerate(U):
        pcm = trim(tts(s, key, a.model, a.voice, a.style))
        dur = len(pcm) / 2 / RATE
        timings.append({'k': k, 'start': round(t, 3), 'end': round(t + dur + a.gap, 3), 'text': s, 'speech': [round(t, 3), round(t + dur, 3)]})
        pcm_all += pcm + b'\x00\x00' * int(a.gap * RATE)
        t += dur + a.gap
        print(k, round(dur, 2), s[:50], flush=True)
    with wave.open(a.out, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes(bytes(pcm_all))
    json.dump(timings, open(re.sub(r'\.wav$', '', a.out) + '.timings.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('selesai', round(t, 1), 'detik')

if __name__ == '__main__': main()
