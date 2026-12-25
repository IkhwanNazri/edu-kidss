import sys
from PIL import Image
n=sys.argv[2:];c=min(5,len(n));r=(len(n)+c-1)//c;W,H=390,780
o=Image.new('RGB',(W*c,H*r))
for i,x in enumerate(n):
    try:o.paste(Image.open(x if '.' in x else f'q_390_{x}.png').convert('RGB'),(W*(i%c),H*(i//c)))
    except Exception as e:print(e)
o.save(sys.argv[1],quality=88)
