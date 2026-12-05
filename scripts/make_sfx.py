#!/usr/bin/env python3
"""Sintesis SFX dasar (tanpa unduhan) -> remotion/public/sfx/*.wav (44.1 kHz mono). Semua dinormalkan -3 dBFS; level akhir diatur di kode (volume kecil)."""
import numpy as np, wave, os
SR = 44100; rng = np.random.default_rng(7); out = os.path.join(os.path.dirname(__file__), '..', 'remotion', 'public', 'sfx'); os.makedirs(out, exist_ok=True)
def lp(x, fc):  # lowpass 1 kutub x2
    a = np.exp(-2*np.pi*fc/SR); y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x): s = (1-a)*v + a*s; y[i] = s
    z = np.zeros_like(y); s = 0.0
    for i, v in enumerate(y): s = (1-a)*v + a*s; z[i] = s
    return z
def hp(x, fc): return x - lp(x, fc)
def save(n, x):
    x = x/ (np.max(np.abs(x))+1e-9) * 0.7; w = wave.open(os.path.join(out, n+'.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
def tt(d): return np.arange(int(d*SR))/SR
for k in range(3):  # langkah di tanah: gedebuk + butir tanah
    t = tt(0.22); th = np.sin(2*np.pi*(62+k*8)*t)*np.exp(-t*34); nz = lp(rng.standard_normal(len(t)), 1400+k*300)*np.exp(-t*26)
    save(f'step{k}', th*0.9 + nz*0.7)
# jangkrik: kelompok cicit bernada ~4.7 kHz, dimodulasi, loop 10 dtk
t = tt(10.0); c = np.zeros_like(t)
for v in range(5):
    f0 = 4300+v*230+rng.random()*80; rate = 14+v*1.7; ph0 = rng.random()*10
    gate = (np.sin(2*np.pi*0.23*(t+ph0)*(1+v*0.07)) > 0.1).astype(float); gate = lp(gate, 30)
    c += np.sin(2*np.pi*f0*t)*(0.5+0.5*np.sign(np.sin(2*np.pi*rate*t)))*gate*0.3
save('crickets', c)
# angin: derau lowpass termodulasi lambat, loop mulus (crossfade)
n = rng.standard_normal(int(14*SR)); w = lp(n, 380)*(0.55+0.45*np.sin(2*np.pi*0.11*tt(14)+1))*(0.7+0.3*np.sin(2*np.pi*0.27*tt(14))); w = hp(w, 60)
f = int(2*SR); w = np.concatenate([w[f:-f]*1, ]); L = len(w); xf = np.linspace(0, 1, f); seg = w.copy(); seg[:f] = seg[:f]*xf + w[-f:]*(1-xf) if L > f else seg; save('wind', seg[:L-f])
# derit pintu
t = tt(1.7); fr = 150+110*np.sin(np.pi*t/1.7)**1.5+25*np.sin(2*np.pi*7*t); ph = np.cumsum(fr)/SR*2*np.pi
saw = (2*((ph/(2*np.pi)) % 1)-1)*0.6 + np.sign(np.sin(ph*3.1))*0.15; saw = lp(saw, 1900)*np.sin(np.pi*t/1.7)**0.6*(0.75+0.25*np.sin(2*np.pi*23*t)); save('creak', saw + hp(rng.standard_normal(len(t)), 800)*0.05*np.sin(np.pi*t/1.7))
# ketukan (3x)
t = tt(1.6); k = np.zeros_like(t)
for s0 in (0.05, 0.42, 0.80):
    i = int(s0*SR); m = tt(0.16); k[i:i+len(m)] += (np.sin(2*np.pi*150*m)*np.exp(-m*40) + lp(rng.standard_normal(len(m)), 2500)*np.exp(-m*55)*0.6)
save('knock', k)
# guruh jauh & detak jantung
t = tt(5.0); save('thunder', lp(rng.standard_normal(len(t)), 150)*np.exp(-((t-0.9)/1.3)**2*0.5)*(0.6+0.4*np.sin(2*np.pi*3.3*t)))
t = tt(1.0); hb = np.zeros_like(t)
for s0, a in ((0.02, 1), (0.30, 0.7)):
    i = int(s0*SR); m = tt(0.2); hb[i:i+len(m)] += np.sin(2*np.pi*52*m)*np.exp(-m*20)*a
save('heartbeat', hb)
# hujan (loop), ketukan tunggal, benda jatuh, palu, gembok, klik saklar
n = rng.standard_normal(int(12*SR)); r = hp(lp(n, 7000), 900)*(0.85+0.15*lp(rng.standard_normal(len(n)), 3)*8); save('rain', r)
m = tt(0.2); save('tok1', np.sin(2*np.pi*140*m)*np.exp(-m*38) + lp(rng.standard_normal(len(m)), 2200)*np.exp(-m*52)*0.6)
m = tt(0.7); save('thud', np.sin(2*np.pi*48*m)*np.exp(-m*9) + lp(rng.standard_normal(len(m)), 500)*np.exp(-m*14)*0.7 + lp(rng.standard_normal(len(m)), 3000)*np.exp(-m*40)*0.3)
m = tt(0.35); save('hammer', np.sin(2*np.pi*95*m)*np.exp(-m*22) + lp(rng.standard_normal(len(m)), 4000)*np.exp(-m*45)*0.8 + np.sin(2*np.pi*1300*m)*np.exp(-m*60)*0.2)
m = tt(0.9); g = np.zeros_like(m)
for s0 in (0.02, 0.17, 0.33, 0.62):
    i = int(s0*SR); q = tt(0.08); g[i:i+len(q)] += np.sin(2*np.pi*(2300+s0*900)*q)*np.exp(-q*70)*0.7 + hp(rng.standard_normal(len(q)), 1500)*np.exp(-q*80)*0.4
save('lock', g)
m = tt(0.06); save('click', hp(rng.standard_normal(len(m)), 1000)*np.exp(-m*90) + np.sin(2*np.pi*900*m)*np.exp(-m*120)*0.5)
print('ok', sorted(os.listdir(out)))
