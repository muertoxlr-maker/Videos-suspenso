# RECONSTRUCCIÓN del paso words.json (Whisper) -> words_final.json (texto exacto del guion con tiempos).
# Whisper escribe mal nombres ("Fëy", "fin Bulbëtr") y a veces se salta frases. Este script copia los tiempos
# de Whisper sobre las palabras EXACTAS de audio/vo_text.txt (difflib) e interpola lo que falte.
# Si falta una frase entera, re-transcribe ese tramo (como words_gap.json) y pásalo como 3er argumento.
# uso: python3 herramientas/map_words.py audio/vo_text.txt audio/words.json [audio/words_gap.json] > audio/words_final.json
import sys,json,re,difflib,unicodedata
def nn(x): x=unicodedata.normalize('NFD',x.lower()); return ''.join(c for c in x if c.isalnum() and unicodedata.category(c)!='Mn')
script=open(sys.argv[1]).read().split()
W=json.load(open(sys.argv[2]))
if len(sys.argv)>3:
    G=json.load(open(sys.argv[3])); a,b=G[0]['s'],G[-1]['e']
    W=sorted([w for w in W if not (a<=w['s']<b)]+G,key=lambda w:w['s'])
sm=difflib.SequenceMatcher(a=[nn(x) for x in script],b=[nn(w['w']) for w in W],autojunk=False)
T=[None]*len(script)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): T[blk.a+k]=(W[blk.b+k]['s'],W[blk.b+k]['e'])
i=0
while i<len(script):
    if T[i] is None:
        j=i
        while j<len(script) and T[j] is None: j+=1
        t0=T[i-1][1] if i>0 else 0.0; t1=T[j][0] if j<len(script) else t0+0.4*(j-i)
        step=(t1-t0)/(j-i)
        for k in range(i,j): T[k]=(round(t0+step*(k-i),3),round(t0+step*(k-i+1),3))
        i=j
    else: i+=1
json.dump([{'w':w,'s':s,'e':e} for w,(s,e) in zip(script,T)],sys.stdout,ensure_ascii=False,indent=0)
