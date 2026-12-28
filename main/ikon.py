# bina ikon.js daripada ikon.json (dijana g_ikon.mjs): potong rapat, 144px, webp
import json,base64,io,sys
from PIL import Image,ImageChops
d=json.load(open(sys.argv[1]));o={}
for k,v in d.items():
    im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[1]))).convert('RGB');bg=im.getpixel((3,3))
    b=ImageChops.difference(im,Image.new('RGB',im.size,bg)).convert('L').point(lambda x:255*(x>14)).getbbox()
    s=int(max(b[2]-b[0],b[3]-b[1])*1.16);cx,cy=(b[0]+b[2])//2,(b[1]+b[3])//2
    q=Image.new('RGB',(s,s),bg);q.paste(im,(s//2-cx,s//2-cy));f=io.BytesIO()
    q.resize((144,144),Image.LANCZOS).save(f,'webp',quality=80,method=6);o[k]=base64.b64encode(f.getvalue()).decode()
# gambar khas daripada ikhwan (ikon-gambar/<id>.webp) menggantikan foto model
import glob,os
for g in glob.glob('ikon-gambar/*.webp'):
    f=io.BytesIO();Image.open(g).convert('RGBA').resize((256,256),Image.LANCZOS).save(f,'webp',quality=82,method=6);o[os.path.basename(g)[:-5]]=base64.b64encode(f.getvalue()).decode()
open('ikon.js','w').write('/* gambar kecil setiap permainan; jana semula dengan g_ikon.mjs dan ikon.py */\nEK.IKON='+json.dumps(o,separators=(',',':'))+';\n/* ikon bergambar: ada bingkai sendiri dan penjuru telus */\nEK.IKONG='+json.dumps([os.path.basename(g)[:-5] for g in sorted(glob.glob('ikon-gambar/*.webp'))])+';\n')
print(len(o),sum(map(len,o.values()))//1024,'KB')
