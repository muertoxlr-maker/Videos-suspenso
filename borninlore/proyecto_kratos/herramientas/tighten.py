# RECONSTRUCCIÓN del paso "apretar pausas" (el script original no quedó en disco).
# En Kratos la voz cruda duraba 143.04 s y la apretada 136.96 s (-6.1 s): se acortaron los silencios largos.
# uso: python3 herramientas/tighten.py audio/vo48.wav audio/vo_tight48.wav [max_pausa=0.30] [umbral_db=-42]
import sys,numpy as np,soundfile as sf
src,dst=sys.argv[1],sys.argv[2]; MAXP=float(sys.argv[3]) if len(sys.argv)>3 else 0.30; TH=float(sys.argv[4]) if len(sys.argv)>4 else -42
a,sr=sf.read(src); mono=a if a.ndim==1 else a.mean(1)
win=int(.02*sr); n=len(mono)//win
rms=np.array([np.sqrt(np.mean(mono[i*win:(i+1)*win]**2)+1e-12) for i in range(n)]); db=20*np.log10(rms)
sil=db<TH; keep=np.ones(len(mono),bool); i=0; cut=0
while i<n:
    if sil[i]:
        j=i
        while j<n and sil[j]: j+=1
        L=(j-i)*win
        if L>MAXP*sr and i>0:            # deja MAXP s de pausa: la mitad antes y la mitad después
            h=int(MAXP*sr/2); keep[i*win+h:j*win-h]=False; cut+=L-2*h
        i=j
    else: i+=1
out=a[keep]; sf.write(dst,out,sr,subtype='PCM_24')
print(f'{len(a)/sr:.2f}s -> {len(out)/sr:.2f}s (quitados {cut/sr:.2f}s)')
print('OJO: después de apretar hay que volver a alinear con Whisper (audio/align.py) sobre el archivo apretado.')
