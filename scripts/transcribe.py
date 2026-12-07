import base64, json, os, sys, time, urllib.request, urllib.error
audio, out = sys.argv[1], sys.argv[2]
models = sys.argv[3].split(',')
key = os.environ['GEMINI_API_KEY']
b64 = base64.b64encode(open(audio, 'rb').read()).decode()
prompt = ("Transkripsi audio ini persis kata demi kata (bahasa Indonesia bercampur Sunda). Pisahkan per kalimat. "
          "Untuk tiap kalimat beri waktu mulai dan selesai dalam detik (perkiraan terbaik), dan nama pembicara jika terdengar berbeda (Narator atau nama tokoh). "
          "Balas HANYA JSON: [{\"start\":0.0,\"end\":3.2,\"speaker\":\"Narator\",\"text\":\"...\"}]. Jangan merangkum, jangan menambah.")
body = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/mp3", "data": b64}}, {"text": prompt}]}],
        "generationConfig": {"temperature": 0, "responseMimeType": "application/json"}}
try:
    r = json.load(urllib.request.urlopen(urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", headers={"x-goog-api-key": key}), timeout=60))
    av = [x['name'].split('/')[-1] for x in r.get('models', []) if 'generateContent' in x.get('supportedGenerationMethods', [])]
    print('TERSEDIA', av)
    pref = [m for m in av if 'flash' in m and 'image' not in m and 'tts' not in m and 'live' not in m and 'lite' not in m]
    models = models + [m for m in sorted(pref, reverse=True)[:4] if m not in models]
except Exception as e:
    print('LIST ERR', e)
for m in models:
    for attempt in range(3):
        try:
            req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",
                data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
            r = json.load(urllib.request.urlopen(req, timeout=600))
            txt = r['candidates'][0]['content']['parts'][0]['text']
            open(out, 'w').write(txt); print('OK', m, len(txt)); sys.exit(0)
        except urllib.error.HTTPError as e:
            print('HTTP', e.code, m, e.read()[:300].decode('utf8', 'ignore'))
            if e.code in (429, 503): time.sleep(30)
            elif e.code in (400, 404): break
        except Exception as e:
            print('ERR', m, e); time.sleep(10)
print('GAGAL'); sys.exit(1)
