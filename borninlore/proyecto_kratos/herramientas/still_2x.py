# Baja un PNG renderizado a 2x (2160x3840) a 1080x1920 con Lanczos.
# uso: python3 herramientas/still_2x.py stills/x@2x.png [stills/x.png]
import sys
from PIL import Image
src=sys.argv[1]; dst=sys.argv[2] if len(sys.argv)>2 else src.replace('@2x','')
Image.open(src).convert('RGB').resize((1080,1920),Image.LANCZOS).save(dst)
print('ok',dst)
