s=open('templat.html').read().replace('/*FONT*/','\n'.join(l for l in open('../main/font.css').read().split('\n') if 'Baloo' in l))
s=s.replace('/*KOD*/',''.join('<script>\n'+open(f).read()+'</script>\n' for f in('../main/kotak.js','../main/watak.js','studio.js')))
open('studio.html','w').write(s)
