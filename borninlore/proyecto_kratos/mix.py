import soundfile as sf,numpy as np
SR=48000;DUR=137.8;N=int(DUR*SR)
A='sfx/';C='sfx/'  # en el original: steve_2min/audio/sfx/ y cj_2min/audio/w/ (wav)
S={}
def load(p):
    a,sr=sf.read(p);a=a.astype(np.float64)
    if a.ndim==1:a=np.stack([a,a],1)
    if sr!=SR:
        idx=np.arange(0,len(a)-1,sr/SR);a=np.stack([np.interp(idx,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    pk=np.abs(a).max();return a/pk if pk>0 else a
for n in ['armor','baby','boom','bow','fireball','lava','night','roar','shatter','sparkle','steps','sword','wind','punch_wood','block_break','block_place','dig','torch','steam','hmm']: S[n]=load(A+n+'.mp3')
for n in ['pop','whoosh','stamp','pageflip','riser','fire','crash','shutter','marker']: S[n]=load(C+n+'.mp3')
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
cuts=[3.25,9.75,17.35,19.85,25.45,31.85,37.42,40.74,45.30,47.40,51.90,55.94,59.95,61.90,65.44,66.72,71.44,74.28,79.10,83.00,87.56,89.38,92.62,98.48,103.24,108.38,110.52,112.38,118.06,121.60,124.68,126.14,129.10]
for c in cuts: put('whoosh',c-0.22,-22,rate=1.2)
chips=[1.4,3.7,9.95,10.3,15.5,17.4,19.9,21.9,23.9,26.8,28.0,33.0,35.75,37.6,38.3,39.6,40.9,43.2,46.05,47.5,50.0,53.9,57.1,58.1,62.1,65.6,66.9,71.6,73.55,74.4,79.2,81.7,84.2,87.6,90.4,91.5,92.8,96.1,97.1,98.5,100.2,103.3,104.4,108.4,110.6,114.1,114.74,118.1,119.2,121.7,124.8,126.4,129.1]
for t in chips: put('pop',t,-19)
for t in [13.3,30.7,34.5,59.4,69.7,72.8,77.4,102.6,106.4,117.2,120.45]: put('stamp',t,-15)
for t in [5.3,6.45,7.7,30.35,95.3,116.9]: put('marker',t,-18,dur=.4)
# ambiences
put('fire',0,-24,dur=3.25,fi=.2,fo=.3); put('night',9.75,-30,dur=7.6,fi=.5,fo=.5)
put('wind',19.9,-28,dur=5.5,fi=.5,fo=.5); put('fire',40.74,-30,dur=4.5,fi=.3,fo=.4)
put('fire',45.3,-22,dur=6.6,fi=.1,fo=.5); put('wind',51.9,-22,dur=4.0,fi=.3,fo=.8)
put('fire',61.9,-32,dur=3.5,fi=.3,fo=.3); put('wind',66.72,-26,dur=4.7,fi=.4,fo=.5)
put('wind',83.0,-27,dur=4.5,fi=.5,fo=.5); put('wind',98.48,-29,dur=4.7,fi=.4,fo=.4)
put('wind',103.24,-31,dur=7.0,fi=.4,fo=.4); put('wind',112.38,-19,dur=5.7,fi=.4,fo=.6)
put('fire',118.06,-21,dur=3.5,fi=.2,fo=.5); put('wind',124.68,-30,dur=1.5,fi=.3,fo=.3)
put('wind',129.1,-31,dur=8.6,fi=.6,fo=1.2)
# actions
put('sparkle',2.3,-18); put('baby',3.6,-20,dur=1.4,fo=.3); put('baby',15.6,-24,dur=1.0,fo=.3)
for t in (17.7,18.4,19.1): put('punch_wood',t,-13); put('whoosh',t-.15,-24,rate=1.6)
put('boom',20.0,-20,rate=.8); put('riser',22.0,-20); put('sparkle',22.8,-15); put('crash',24.0,-26)
put('sword',26.7,-12); put('crash',26.78,-20); put('steam',28.3,-22,dur=1.0,fo=.4); put('sparkle',28.5,-20)
for i in range(14): put('pop',31.9+i*.17,-27,rate=1.5)
put('boom',34.4,-17); put('armor',34.5,-17)
put('sparkle',38.3,-22)
put('roar',40.9,-24,rate=.7); put('whoosh',41.6,-20,rate=.8); put('boom',43.0,-18,rate=.75); put('fireball',43.1,-20); put('pop',43.76,-18)
put('riser',44.6,-20); put('fireball',45.5,-13); put('armor',45.6,-16); put('boom',45.5,-20)
for t in np.arange(47.6,49.9,1.14): put('sword',t,-17); put('whoosh',t-.1,-22,rate=1.3)
put('roar',48.74,-24,rate=.85); put('wind',50.5,-24,dur=1.6,fi=.3,fo=.6); put('sparkle',50.8,-20,rate=.8)
put('boom',54.45,-20,rate=.8)
for i in range(10): put('marker',56.2+i*.12,-24,dur=.12)
put('pageflip',58.1,-16); put('sword',58.96,-14); put('riser',59.2,-20); put('sparkle',59.95,-13); put('boom',60.55,-19)
put('whoosh',63.9,-18,rate=1.3); put('pop',64.1,-18); put('boom',65.44,-17); put('sword',65.5,-15)
put('roar',66.8,-20,rate=.6); put('wind',68.3,-21,dur=1.4,fi=.2,fo=.6); put('sparkle',68.4,-20,rate=.7)
put('boom',71.5,-20,rate=.7); put('crash',72.74,-13); put('boom',72.74,-13); put('lava',73.5,-20,dur=.8,fo=.3); put('fireball',73.55,-18)
put('sparkle',75.0,-19,rate=.8); put('pageflip',77.0,-15)
put('shatter',79.3,-15); put('boom',79.5,-16,rate=.8)
for i in range(6): put('block_break',79.6+i*.25,-22,rate=.8)
put('riser',80.9,-18); put('sparkle',81.62,-13); put('sparkle',81.9,-17,rate=.8)
put('steps',85.0,-26,dur=1.2,fo=.3)
put('dig',88.2,-17); put('block_place',88.75,-15,rate=.7); put('punch_wood',89.05,-18)
put('armor',91.5,-16); put('baby',93.3,-20,dur=1.3,fo=.3)
put('steps',100.9,-24,dur=1.5,fo=.4)
put('whoosh',107.5,-14,rate=.9); put('punch_wood',107.72,-10); put('crash',107.72,-16); put('boom',107.72,-18)
put('pop',109.1,-18); put('hmm',109.2,-30)
put('boom',113.0,-22,rate=.7); put('boom',117.2,-18); put('crash',117.25,-24)
put('boom',118.1,-20,rate=.8); put('sword',118.6,-15); put('shatter',119.2,-24)
put('riser',123.3,-21); put('sparkle',123.9,-15)
put('steps',124.75,-26,dur=1.3,fo=.3)
put('riser',127.2,-19); put('boom',127.9,-17); put('sparkle',127.95,-16)
for t in (131.96,133.5,135.5): put('sparkle',t,-18); put('pop',t,-16)
# VO
vo,sr=sf.read('audio/vo_tight48.flac');vo=vo.astype(np.float64)
if vo.ndim==1: vo=np.stack([vo,vo],1)
v=np.zeros((N,2));v[:min(N,len(vo))]=vo[:N]
# duck sfx under voice a bit
env=np.abs(v[:,0]);k=int(.05*SR);env=np.convolve(env,np.ones(k)/k,'same');duck=1-0.35*np.clip(env/ (env.max()*.15),0,1)
out=v+mix*duck[:,None]
out[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))[:,None]
out/=max(1,np.abs(out).max()/0.95)
sf.write('audio/mix_pre.wav',out,SR,subtype='PCM_24');print('ok',out.shape[0]/SR)
