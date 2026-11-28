import soundfile as sf,numpy as np
SR=48000;DUR=133.6;N=int(DUR*SR)
A='../proyecto_kratos/sfx/';C='../proyecto_kratos/sfx/'  # en el original: steve_2min/audio/sfx/ y cj_2min/audio/w/ (wav)
S={}
def load(p):
    a,sr=sf.read(p);a=a.astype(np.float64)
    if a.ndim==1:a=np.stack([a,a],1)
    if sr!=SR:
        idx=np.arange(0,len(a)-1,sr/SR);a=np.stack([np.interp(idx,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    pk=np.abs(a).max();return a/pk if pk>0 else a
for n in ['armor','baby','boom','bow','fireball','lava','night','roar','shatter','sparkle','steps','sword','wind','punch_wood','block_break','block_place','dig','torch','steam','hmm']: S[n]=load(A+n+'.mp3')
for n in ['pop','whoosh','stamp','pageflip','riser','fire','crash','shutter','marker']: S[n]=load(C+n+'.mp3')
S['gun']=load('audio/gunshot.mp3')
mix=np.zeros((N,2))
def fade(a,fi,fo):
    a=a.copy();i=int(fi*SR);o=int(fo*SR)
    if i: a[:i]*=np.linspace(0,1,i)[:,None]
    if o: a[-o:]*=np.linspace(1,0,o)[:,None]
    return a
def loop(a,dur,xf=0.25):
    x=int(xf*SR);out=a.copy()
    while len(out)<dur*SR:
        r=np.linspace(0,1,x)[:,None];out=np.concatenate([out[:-x],out[-x:]*(1-r)+a[:x]*r,a[x:]])
    return out[:int(dur*SR)]
def put(n,t,db,dur=None,fi=0.005,fo=0.06,rate=1.0):
    a=S[n]
    if rate!=1.0:
        idx=np.arange(0,len(a)-1,rate);a=np.stack([np.interp(idx,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    if dur: a=loop(a,dur) if dur*SR>len(a) else a[:int(dur*SR)]
    a=fade(a,fi,fo)*10**(db/20)
    i=int(max(0,t)*SR);j=min(N,i+len(a))
    if i<N: mix[i:j]+=a[:j-i]
import re
SH=open('anim/shots.js').read()
cuts=[float(x) for x in re.findall(r"^shot\(([\d.]+),",SH,re.M)][1:]
for c in cuts: put('whoosh',c-0.22,-22,rate=1.2)
pops=sorted(set(float(x) for x in re.findall(r"(?:chip2?|card|popIn|bubble|badge|nameBanner)\(T, ([\d.]+)",SH)))
for t in pops: put('pop',t,-19)
for t in sorted(set(float(x) for x in re.findall(r"stamp\(T, ([\d.]+)",SH))): put('stamp',t,-15)
for t in [6.95,8.1,9.9]: put('marker',t-.05,-18,dur=.4)
put('baby',4.7,-22); put('stamp',2.9,-14)
put('night',38.8,-30,dur=5.6,fi=.5,fo=.5); put('fire',38.8,-30,dur=5.6,fi=.4,fo=.4); put('hmm',39.7,-24,rate=.6)
put('roar',50.9,-20,rate=.6); put('steps',51.3,-24,dur=2.5,fo=.4,rate=.8)
put('boom',73.2,-14,rate=.75); put('crash',73.4,-22); put('fire',75.8,-28,dur=4.0,fi=.3,fo=.6)
put('steam',106.6,-24,dur=1.2,fo=.3); put('boom',113.8,-16,rate=.8); put('boom',114.4,-19)
put('gun',124.9,-12)
put('wind',112.44,-30,dur=3.8,fi=.3,fo=.5); put('riser',121.0,-22)
for t in (128.1,129.9,131.8): put('sparkle',t,-18); put('pop',t,-16)
# VO
vo,sr=sf.read('audio/vo_tight48.wav');vo=vo.astype(np.float64)
if vo.ndim==1: vo=np.stack([vo,vo],1)
v=np.zeros((N,2));v[:min(N,len(vo))]=vo[:N]
# duck sfx under voice a bit
env=np.abs(v[:,0]);k=int(.05*SR);env=np.convolve(env,np.ones(k)/k,'same');duck=1-0.35*np.clip(env/ (env.max()*.15),0,1)
out=v+mix*duck[:,None]
out[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None]
out/=max(1,np.abs(out).max()/0.95)
sf.write('audio/mix_pre.wav',out,SR,subtype='PCM_24');print('ok',out.shape[0]/SR)
