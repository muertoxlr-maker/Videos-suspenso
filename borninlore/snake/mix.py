import soundfile as sf,numpy as np
import re
SR=48000;DUR=float(re.search(r'const DUR = ([\d.]+)',open('anim/shots.js').read()).group(1));N=int(DUR*SR)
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
import re,json,unicodedata
SH=open('anim/shots.js').read()
WF=json.load(open('audio/words_final.json'))
def nrm(x): x=unicodedata.normalize('NFD',x.lower()); return ''.join(c for c in x if (c.isalnum() or c=='ñ') and unicodedata.category(c)!='Mn')
def A(ph,n=1):
    k=[nrm(w) for w in ph.split()]; c=0
    for i in range(len(WF)-len(k)+1):
        if all(nrm(WF[i+j]['w'])==q for j,q in enumerate(k)):
            c+=1
            if c==n: return WF[i]['s']
    raise SystemExit('no: '+ph)
def ev(e):
    e=re.sub(r"A\('([^']+)'(?:, (\d+))?\)",lambda m:repr(A(m.group(1),int(m.group(2) or 1))),e); return eval(e)
EXPR=r"((?:A\('[^']+'(?:, \d+)?\))(?:\s*[+-]\s*[\d.]+)?)"
cuts=[ev(x.replace('S0','A')) for x in re.findall(r"^shot\((S0\('[^']+'(?:, \d+)?\))",SH,re.M)]
for c in cuts: put('whoosh',c-0.22,-22,rate=1.2)
for t in sorted(set(ev(e) for e in re.findall(r"(?:chip2?|card|popIn|bubble|badge|nameBanner|gameTitle2|dogTag|stencilTitle|charTitle)\(T, "+EXPR,SH))): put('pop',t,-19)
for t in sorted(set(ev(e) for e in re.findall(r"stamp\(T, "+EXPR,SH))): put('stamp',t,-15)
for w in ['bandana.','pistola.','cartón.']: put('marker',A(w)+.1,-18,dur=.4)
S['gunshot']=load('audio/gunshot.mp3')
# ---- sonidos propios del video (edita aquí): put('nombre', A('frase') + ajuste, dB, dur=..., rate=...) ----
put('baby',A('bebé')+0.2,-22,dur=1.2)
for d in [0.9,1.7,2.5]: put('gunshot',29.62+d,-20,dur=.6)                 # práctica de tiro
put('sparkle',A('Solid',2)-0.1,-20)
for k in range(3): put('boom',40.88+0.49+k*0.98,-20,dur=.7,rate=1.3)       # pasos de Metal Gear
put('punch_wood',A('derrotas')+0.2,-16); put('crash',A('derrotas')+0.6,-22,dur=.8)
for k in range(8): put('punch_wood',53.62+(k+0.5)/2.2,-19,dur=.3)           # pelea a puños
put('shutter',A('encendedor')-0.1,-18,dur=.3); put('fire',A('aerosol')+0.0,-16,dur=1.2); put('crash',A('aerosol')+0.9,-20,dur=.8)
put('wind',A('Alaska')-0.5,-26,dur=2.0,fi=.3,fo=.5)
put('sparkle',A('coronel')-0.3,-20,dur=.5)
put('steam',A('tortura')-0.1,-22,dur=1.0)
put('sword',A('ninja')-0.4,-16); put('sparkle',A('vida')+0.1,-18)
for k in range(5): put('punch_wood',89.92+(k+0.5)/2.4,-20,dur=.3)
put('boom',A('cae')+0.6,-22,dur=.6)
put('wind',A('buque')-0.3,-24,dur=2.0,fi=.3,fo=.5)
put('sparkle',A('cuarenta')-0.2,-18,dur=1.2)
put('gunshot',A('detienes')-0.1,-22,dur=.6)
put('riser',A('Venciste')-1.5,-24,dur=1.5)
for w in ['Venciste','detuviste','paces']: put('pop',A(w),-18)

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
