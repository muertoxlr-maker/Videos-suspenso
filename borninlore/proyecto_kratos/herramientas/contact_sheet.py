import sys,glob,os
from PIL import Image,ImageDraw
d=sys.argv[1];out=sys.argv[2];cols=int(sys.argv[3]) if len(sys.argv)>3 else 4
fs=sorted(glob.glob(d+'/s_*.jpg'),key=lambda p:float(os.path.basename(p)[2:-4]))
w,h=360,640;rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(cols*w,rows*(h+24)),'white');D=ImageDraw.Draw(S)
for i,p in enumerate(fs):
    im=Image.open(p).resize((w,h));x=(i%cols)*w;y=(i//cols)*(h+24);S.paste(im,(x,y+24));D.text((x+6,y+4),os.path.basename(p)[2:-4],fill='black')
S.save(out,quality=88)
