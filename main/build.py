import re
# dist.html: satu fail penuh. laman.html: untuk Netlify, suara (4 MB) dimuat kemudian supaya skrin pertama cepat keluar
S=['suara.js','suara2.js','suara3.js','suara4.js','suara5.js']
s=open('index.html').read().replace('/*FONT*/',open('font.css').read()).replace('/*KILAT*/',open('kilat.css').read())
def isi(s,luar=()):return re.sub(r'<script src="(\w+\.js)"></script>',lambda m:'' if m[1] in luar else '<script>\n'+open(m[1]).read()+'</script>',s)
open('dist.html','w').write(isi(s))
muat="<script>{let a=0;const f=()=>{if(a)return;a=1;for(const n of %s){const s=document.createElement('script');s.src=n;s.async=false;document.body.append(s)}};EK.w3.load().then(f,f);addEventListener('pointerdown',f,{once:true,capture:true})}</script>"%S
open('laman.html','w').write(isi(s,S)+muat)
