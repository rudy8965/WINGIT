#!/usr/bin/env python3
"""Pustaka suara sintetis (numpy+ffmpeg). Output: remotion/public/sfx/*.wav (mono 44.1k). Tidak otomatis dipasang ke video."""
import numpy as np, wave, os
from scipy.signal import butter, lfilter
SR=44100; rng=np.random.default_rng(7); O="remotion/public/sfx"; os.makedirs(O,exist_ok=True)
def bp(x,lo,hi,o=2): b,a=butter(o,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(b,a,x)
def lp(x,f,o=2): b,a=butter(o,f/(SR/2),'low'); return lfilter(b,a,x)
def noise(d): return rng.standard_normal(int(SR*d))
def tt(d): return np.arange(int(SR*d))/SR
def env(n,a,r): e=np.ones(n); na=int(SR*a); nr=int(SR*r); e[:na]=np.linspace(0,1,na); e[-nr:]=np.linspace(1,0,nr); return e
def save(nm,x,g=0.8):
    x=x/(np.max(np.abs(x))+1e-9)*g; w=wave.open(f"{O}/{nm}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
def loopfix(x,f=1.0):
    n=int(SR*f); y=x.copy(); y[:n]=x[:n]*np.linspace(0,1,n)+x[-n:]*np.linspace(1,0,n); return y[:-n]
# --- ambience (loop) ---
d=14; n=noise(d); save("angin",loopfix(lp(n,500)*(0.6+0.4*np.sin(2*np.pi*0.13*tt(d)))))
d=12; x=np.zeros(int(SR*d)); t=tt(d)
for k in range(5):
    f=4200+k*180; ph=rng.random()
    for s in np.arange(0.2+ph*0.3,d-0.3,0.55+0.07*k):
        i=int(s*SR); m=int(0.06*SR); x[i:i+m]+=np.sin(2*np.pi*f*np.arange(m)/SR)*np.hanning(m)*0.25
save("jangkrik",loopfix(x))
d=14; save("hujan",loopfix(bp(noise(d),1500,9000)*0.8+lp(noise(d),400)*0.3))
d=10; save("api",loopfix(lp(noise(d),900)*0.3+sum(np.pad(np.hanning(200)*rng.random(),(int(rng.random()*SR*d),0))[:int(SR*d)] if False else 0 for _ in range(1))))
x=lp(noise(d),700)*0.25
for _ in range(60):
    i=int(rng.random()*(SR*d-400)); x[i:i+300]+=rng.standard_normal(300)*np.hanning(300)*rng.random()
save("api",loopfix(x))
d=16; t=tt(d); save("dengung",loopfix(np.sin(2*np.pi*48*t)*0.6+np.sin(2*np.pi*72.3*t)*0.3+lp(noise(d),120)*0.5))
# --- efek ---
d=3.5; n=lp(noise(d),250,3)*env(int(SR*d),0.05,2.5)*(1+np.sin(2*np.pi*3*tt(d))*0.5)
c=np.zeros(int(SR*d)); c[:int(SR*0.04)]=rng.standard_normal(int(SR*0.04)); save("petir",lp(c,3000)*0.6+n*1.2)
d=1.6; t=tt(d); f=300+120*np.sin(2*np.pi*7*t)+ -80*t; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*0.3; x=bp(x,200,1800)*bp(noise(d),300,900)*3+bp(x,200,1500)*0.5; save("pintu_berderit",x*env(len(x),0.1,0.4))
def thud(f=60,d=0.25):
    t=tt(d); return np.sin(2*np.pi*(f+60*np.exp(-t*30))*t)*np.exp(-t*18)
x=np.zeros(int(SR*8))
for k in range(8):
    i=int(k*SR*1.0); x[i:i+len(thud())]+=thud(); j=i+int(0.22*SR); x[j:j+len(thud(55))]+=0.7*thud(55)
save("detak_jantung",x)
x=np.zeros(int(SR*6))
for k in range(8):
    i=int((0.4+k*0.7)*SR); m=int(0.12*SR); x[i:i+m]+=lp(noise(0.12),700)*np.exp(-tt(0.12)*35)
save("langkah",x)
d=3; t=tt(d); x=(lp(noise(d),180)*0.6+np.sin(2*np.pi*(55+8*np.sin(2*np.pi*5*t))*t)*0.8)*(0.5+0.5*np.sin(2*np.pi*0.7*t)**2)*env(len(t),0.3,1); save("geraman",x)
d=6; t=tt(d); x=sum(np.sin(2*np.pi*f*t)*a for f,a in [(220,1),(551,.6),(612,.5),(880,.3),(1317,.2)])*np.exp(-t*0.9); save("lonceng",x)
d=3; x=bp(noise(d),2500,7000)*(0.5+0.5*np.sin(2*np.pi*3.3*tt(d)))*env(int(SR*d),0.5,0.8); save("bisikan",x)
x=np.zeros(int(SR*2))
for k in range(3):
    i=int((0.1+k*0.45)*SR); y=bp(noise(0.12),150,900)*np.exp(-tt(0.12)*30)+np.sin(2*np.pi*110*tt(0.12))*np.exp(-tt(0.12)*40); x[i:i+len(y)]+=y
save("ketukan",x)
d=2.5; t=tt(d); x=np.sin(2*np.pi*(400+500*np.minimum(t/1.5,1)**2)*t)*0.3+bp(noise(d),600,3000)*0.2; save("jumpscare_stinger",x*env(len(t),0.01,0.8)+lp(noise(d),300)*np.exp(-t*3))
d=5; t=tt(d); save("drone_tegang",sum(np.sin(2*np.pi*f*t+rng.random()*6)*a for f,a in [(55,1),(55.7,.8),(82.4,.4),(116,.25)])*env(len(t),1.5,1.5))
x=np.zeros(int(SR*3))
for k in range(2):
    i=int((0.2+k*1.2)*SR); y=bp(noise(0.4),300,1200)*np.sin(np.pi*np.linspace(0,1,int(SR*0.4)))*np.sin(2*np.pi*40*tt(0.4)); x[i:i+len(y)]+=y
save("anjing_jauh",x+0)
print(sorted(os.listdir(O)))
