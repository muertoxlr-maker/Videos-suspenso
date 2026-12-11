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
put('sparkle',A('Chun-Li')-0.2,-20,dur=.8)
put('baby',A('Naces')+0.3,-22,dur=1.2)
# pasos de los que entran o salen caminando
for a,b in [(A('Tu papá')+0.1,A('Dorai')+0.2),(A('Desde')+0.2,A('amanecer')-0.2),(A('Ya de joven'),A('Entras a la')-0.5),(A('sale')-0.1,A('sale')+3.5),(A('Para llegar'),A('Los peleadores')-0.6),(A('Por fin'),A('Bison', 2)+0.4),(A('Con los'),A('Pero también')-0.6),(A('Pero también'),A('encuentras')+0.3)]:
    put('steps',a,-24,dur=max(0.4,b-a),fi=.05,fo=.2)
t0=A('pateas')-0.2
for i in range(7): put('punch_wood',t0+0.85*i+0.25,-20,dur=.25)
put('sparkle',A('proteger')-0.1,-20,dur=.7)
put('sparkle',A('sueñas')+0.2,-20,dur=.7)
put('roar',A('regresa')-0.3,-30,dur=1.5,fi=.3,fo=.6)
put('pageflip',A('pistas')-0.2,-20,dur=.6)
put('boom',A('Bison')-0.2,-22,dur=.7)
put('whoosh',A('dejas')-0.3,-16,rate=0.9); put('punch_wood',A('dejas')-0.05,-15,dur=.3); put('boom',A('dejas'),-20,dur=.6)
t1=A('Lanzas')+0.3
for i in range(9): put('whoosh',t1+i*0.38+0.05,-21,rate=1.4); put('punch_wood',t1+i*0.38+0.12,-24,dur=.15)
put('wind',A('Giras')+0.2,-18,dur=4.4,fi=.2,fo=.6)
put('sparkle',A('energía')-0.2,-20,dur=1.0); put('fireball',A('Kikoken')-0.2,-17,dur=1.0)
t2=A('Peleas')+0.2
for i in range(3): put('whoosh',t2+0.8*i,-19,rate=1.1); put('punch_wood',t2+0.8*i+0.25,-19,dur=.25)
put('whoosh',A('derrotas')-0.35,-15,rate=0.9); put('punch_wood',A('derrotas')-0.1,-14,dur=.3); put('boom',A('derrotas'),-18,dur=.8)
put('riser',A('justicia')-1.0,-24,dur=1.0)
t3=A('entrenar', 2)-0.6
for i in range(3): put('punch_wood',t3+0.85*i+0.25,-21,dur=.25)
put('riser',A('Nada')-1.0,-24,dur=1.0)
for w,n in [('justicia',2),('piernas',3),('alumna',1)]: put('pop',A(w,n),-18)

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
