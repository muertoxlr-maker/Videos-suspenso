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
# ---- sonidos propios del video (edita aquí): put('nombre', A('frase') + ajuste, dB, dur=..., rate=...) ----
for w in ['familia,','dinero,','ciudad.']: put('marker',A(w)+.2,-18,dur=.4)
put('baby',A('Naces')+0.3,-22,dur=1.2)
# pasos de los que entran caminando
for a,d in [(A('Gouken')-1.4,1.2),(A('Ken')-1.4,1.2),(A('Sagat')-1.3,1.1),(A('Bison')-2.0,1.9),(A('ya')-1.5,1.4),(A('Akuma')-2.2,1.9),(A('seguía')-2.0,1.8)]: put('steps',a,-24,dur=d)
for k in range(41,44): put('punch_wood',(0.25+k)/1.1,-21,dur=.25)          # kata al ritmo (picos de punch(T,2.2))
put('sparkle',A('energía')-0.2,-20,dur=1.0); put('fireball',A('Hadoken')-0.2,-17,dur=1.0)
put('whoosh',A('Shoryuken')-0.25,-16,rate=0.9); put('punch_wood',A('Shoryuken')+0.1,-18,dur=.3)
put('wind',A('patada')-0.1,-20,dur=1.6,fi=.1,fo=.4)
put('boom',A('ataca')-0.1,-17,dur=.9); put('crash',A('ataca')+0.2,-21,dur=.8)
put('roar',A('poder')-0.2,-26,dur=2.0,fi=.3,fo=.6)
put('whoosh',A('Shoryuken',2)-0.25,-16,rate=0.9); put('punch_wood',A('Shoryuken',2)+0.15,-15,dur=.3)
put('roar',A('vive')-0.3,-27,dur=2.4,fi=.4,fo=.8)
for w in ['una y','otra','rendirte']: put('fireball',A(w)-0.15,-19,dur=.7); put('shatter',A(w)+0.35,-24,dur=.4)
put('sparkle',A('seguía')-0.4,-19,dur=.8)
put('wind',A('Viajas')-0.3,-26,dur=2.0,fi=.3,fo=.5)
for k in range(85,91):
    for o in (0,0.625):
        t=(0.25+k)/0.8+o
        if A('Hoy sigues')<t<A('Nada mal'): put('punch_wood',t,-23,dur=.25)
put('riser',A('Tuviste')-1.5,-24,dur=1.5)
for w in ['Tuviste','amigo para','venciste']: put('pop',A(w),-18)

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
