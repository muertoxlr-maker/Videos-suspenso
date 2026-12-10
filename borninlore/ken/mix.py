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
put('fire',A('Ken')+0.6,-20,dur=1.2,fi=.05,fo=.4)                         # el puño se prende en el gancho
put('baby',A('Naces')+0.3,-22,dur=1.2)
for w in ['mansión,','dinero','pides.']: put('marker',A(w)+.2,-18,dur=.4)
for k in range(int(A('peleonero')*2.4),int(A('Tu papá')*2.4)): put('punch_wood',(0.5+k)/2.4,-24,dur=.2)
# pasos de los que entran caminando
for a,d in [(A('Tu papá')+0.1,A('manda')-0.6-A('Tu papá')),(A('a un dojo'),A('Gouken')-0.4-A('a un dojo')),(A('Ya de joven'),A('Entras')-0.4-A('Ya de joven')),(A('Conoces', 2),A('Eliza')-0.1-A('Conoces', 2)),(A('Su líder'),A('Bison')-0.1-A('Su líder')),(A('escapan')-0.4,1.6),(A('Y Ryu'),A('lado')-0.4-A('Y Ryu'))]: put('steps',a,-24,dur=max(0.4,d))
put('sparkle',A('amigos')+0.05,-19,dur=.6)
put('sparkle',A('energía')-0.2,-20,dur=1.0); put('fireball',A('Hadoken')-0.2,-17,dur=1.0)
put('wind',A('patada')-0.1,-20,dur=1.6,fi=.1,fo=.4)
put('whoosh',A('Shoryuken')-0.25,-16,rate=0.9); put('punch_wood',A('Shoryuken')+0.1,-18,dur=.3)
put('whoosh',A('fuego')-0.4,-16,rate=0.9); put('fire',A('fuego')-0.3,-16,dur=1.2,fi=.02,fo=.4)
put('whoosh',A('ganas')-0.5,-16,rate=0.9); put('fire',A('ganas')-0.4,-18,dur=1.0,fi=.02,fo=.4); put('riser',A('ganas')-0.2,-24,dur=1.0)
for i in range(6): put('shutter',A('famoso')-0.2+i*0.18,-22,dur=.25)
put('boom',A('secuestra')-0.1,-17,dur=.9)
put('roar',A('cerebro')-0.3,-26,dur=2.0,fi=.3,fo=.6)
for k in range(6): put('punch_wood',A('y te obliga')+(0.25+k)/1.0,-20,dur=.25)
put('sparkle',A('reaccionar')-0.2,-19,dur=.8)
put('baby',A('Mel')+0.1,-24,dur=1.0)
for k in range(int(A('Le enseñas')*1.8),int(A('Hasta que')*1.8)): put('punch_wood',(0.25+k)/1.8,-24,dur=.2)
put('pageflip',A('acusan')-0.2,-18,dur=.6); put('boom',A('trampa')-0.1,-22,dur=.7)
for t in [A('empresa'),A('casa'),A('dinero', 3)]: put('marker',t+.2,-17,dur=.4)
for k in range(int(A('Pero no te')*1.8),int(A('Y Ryu')*1.8)): put('punch_wood',(0.25+k)/1.8,-24,dur=.2)
put('sparkle',A('lado')+0.15,-19,dur=.6)
put('riser',A('Tienes', 2)-1.5,-24,dur=1.5); put('fire',A('Shoryuken', 2)-0.4,-20,dur=1.4,fi=.05,fo=.5)
for w in ['hermano','una familia','Shoryuken']: put('pop',A(w) if w!='Shoryuken' else A(w,2),-18)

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
