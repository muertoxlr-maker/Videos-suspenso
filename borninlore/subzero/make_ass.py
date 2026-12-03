import json,re,unicodedata
from PIL import ImageFont
W=json.load(open('audio/words_final.json'))
for i in range(1,len(W)):
    if W[i]['s']<W[i-1]['e']-0.05: W[i]['s']=W[i-1]['e']
stop={'de','del','la','el','los','las','un','una','y','a','al','en','que','con','por','te','tu','su','sin','es','se','lo','mi','no','para','como','ni','tus','sus'}
def nn(x):
    x=unicodedata.normalize('NFD',x.lower());return ''.join(c for c in x if c.isalnum() and unicodedata.category(c)!='Mn')
chunks=[];cur=[]
for i,w in enumerate(W):
    cur.append(w);nxt=W[i+1] if i+1<len(W) else None
    end_p=re.search(r'[.,?!¿;:…]$',w['w']);gap=(nxt['s']-w['e']) if nxt else 9
    nchar=sum(len(x['w'])+1 for x in cur)
    if end_p or gap>0.3 or len(cur)>=3 or nchar>16 or not nxt:
        if cur[-1]['w'] in ('God','of','de') and nxt and not end_p and cur[-1]['w']!='de': continue
        if not end_p and gap<=0.3 and nxt and len(cur)>1 and nn(cur[-1]['w']) in stop:
            last=cur.pop();chunks.append(cur);cur=[last]
        else: chunks.append(cur);cur=[]
chunks=[c for c in chunks if c]
FT=ImageFont.truetype('../proyecto_kratos/fonts/NunitoSubBlack.ttf',84)
def wid(c): return FT.getlength(' '.join(x['w'] for x in c).upper())
out=[]
def split(c):
    if wid(c)<=900 or len(c)==1: out.append(c);return
    k=max(range(1,len(c)),key=lambda k:-max(wid(c[:k]),wid(c[k:])))
    split(c[:k]);split(c[k:])
for c in chunks: split(c)
chunks=out
# chest height per time window (default 1200)
Y=[(4.0,9.3,1580),(27.1,33.0,1480),(56.9,60.1,1580),(60.1,67.2,1520),(74.8,78.9,1560),(101.2,112.6,1580),(112.6,122,1640)]  # (inicio, fin, altura): baja o sube los subtítulos en tomas donde tapan caras o tarjetas
def ypos(t):
    for a,b,y in Y:
        if a<=t<b: return y
    return 1200
def ts(t):
    h=int(t//3600);m=int(t%3600//60);s=t%60;return f"{h}:{m:02d}:{s:05.2f}"
YEL='&H0030D8FF&';WHT='&H00FFFFFF&'
L=[]
for k,c in enumerate(chunks):
    a=max(0,c[0]['s']-0.03);b=c[-1]['e']+0.25
    if k+1<len(chunks): b=min(b,chunks[k+1][0]['s']-0.02)
    b=max(b,a+0.4)
    y=ypos(a)
    for j,w in enumerate(c):
        s0=a if j==0 else w['s']
        s1=c[j+1]['s'] if j+1<len(c) else b
        if s1<=s0: continue
        txt=' '.join((f"{{\\1c{YEL}}}" if i==j else f"{{\\1c{WHT}}}")+x['w'].upper() for i,x in enumerate(c)).replace('"','').replace('“','').replace('”','')
        pop='\\fscx112\\fscy112\\t(0,90,\\fscx100\\fscy100)' if j==0 else ''
        L.append(f"Dialogue: 0,{ts(s0)},{ts(s1)},Sub,,0,0,0,,{{\\an5\\pos(540,{y}){pop}}}{txt}")
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Nunito SubBlack,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,0,0,0,0,100,100,1,0,1,6,4,5,60,60,0,1
"""
open('final/subs.ass','w').write(hdr+"\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+'\n'.join(L)+'\n')
print(len(chunks),'chunks',len(L),'events; max width',max(wid(c) for c in chunks))
print(' | '.join(' '.join(x['w'] for x in c) for c in chunks[:40]))
