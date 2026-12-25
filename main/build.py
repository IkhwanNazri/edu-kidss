import re
s=open('index.html').read().replace('/*FONT*/',open('font.css').read())
s=re.sub(r'<script src="(\w+\.js)"></script>',lambda m:'<script>\n'+open(m[1]).read()+'</script>',s)
open('dist.html','w').write(s)
