import base64, json, os, sys, time, urllib.request, urllib.error
meta = json.load(open(sys.argv[1])); out = sys.argv[2]; models = sys.argv[3].split(',')
key = os.environ['GEMINI_API_KEY']
prompt = ("Transkripsi audio pendek ini persis kata demi kata (Indonesia bercampur Sunda), dipisah per kalimat. "
          "Beri waktu mulai dan selesai tiap kalimat dalam detik RELATIF terhadap awal audio ini, setepat mungkin (ukur dari kapan suara kalimat benar-benar mulai dan berhenti, jangan merata-ratakan). "
          "Sertakan pembicara (Narator atau nama tokoh). Balas HANYA JSON: [{\"start\":0.0,\"end\":3.2,\"speaker\":\"Narator\",\"text\":\"...\"}]")
res = []
for m in meta:
    b64 = base64.b64encode(open(m['file'], 'rb').read()).decode()
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": "audio/mp3", "data": b64}}, {"text": prompt}]}], "generationConfig": {"temperature": 0, "responseMimeType": "application/json"}}
    done = False
    for mod in models:
        for att in range(4):
            try:
                req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{mod}:generateContent", data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
                r = json.load(urllib.request.urlopen(req, timeout=300))
                txt = r['candidates'][0]['content']['parts'][0]['text']
                try: arr = json.loads(txt)
                except Exception:
                    import re
                    arr = [json.loads(o) for o in re.findall(r'\{[^{}]*\}', txt)]
                for a in arr:
                    if a.get('text'): res.append({"start": round(m['offset'] + float(a['start']), 2), "end": round(m['offset'] + float(a['end']), 2), "speaker": a.get('speaker'), "text": a['text'], "chunk": m['file']})
                print('OK', m['file'], mod, len(arr)); done = True; break
            except urllib.error.HTTPError as e:
                print('HTTP', e.code, mod)
                if e.code in (429, 503): time.sleep(30)
                else: break
            except Exception as e:
                print('ERR', mod, e); time.sleep(10)
        if done: break
    if not done: print('GAGAL', m['file'])
json.dump(res, open(out, 'w'), ensure_ascii=False, indent=0)
