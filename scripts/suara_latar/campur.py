"""Campur voice over + suara latar menjadi satu trek video: VO dikompres ringan, latar +4 dB, lalu seluruhnya
dinaikkan ke target -14 LUFS dengan pembatas puncak -2 dBFS. Pakai: python3 campur.py <vo_48k.wav> <latar.wav> <keluaran.mp3>"""
import re, subprocess, sys
vo, latar, out = sys.argv[1:4]; TARGET = -14.0
pra = "[0]acompressor=threshold=-26dB:ratio=3:attack=5:release=120:makeup=2[v];[1]volume=4dB[l];[v][l]amix=inputs=2:normalize=0"
def ukur(extra):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', vo, '-i', latar, '-filter_complex', pra + extra + ',ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)[-1])
i0, _ = ukur('')
g = TARGET - i0
for _ in range(3):  # pembatas sedikit menurunkan loudness: koreksi beberapa kali
    i1, pk = ukur(f',volume={g:.2f}dB,alimiter=limit=0.79:attack=3:release=60:level=disabled')
    if abs(i1 - TARGET) < 0.15: break
    g += TARGET - i1
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', vo, '-i', latar, '-filter_complex',
                pra + f',volume={g:.2f}dB,alimiter=limit=0.79:attack=3:release=60:level=disabled', '-ar', '48000', '-c:a', 'libmp3lame', '-b:a', '256k', out], check=True)
print(f'gain {g:+.2f} dB, loudness {i1:.1f} LUFS, puncak sejati {pk:.1f} dBFS')
