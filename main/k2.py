import sys
from PIL import Image
n=sys.argv[2:];o=Image.new('RGB',(360*5,640*((len(n)+4)//5)))
for i,x in enumerate(n):
    try:o.paste(Image.open(f'q_360_{x}.png').convert('RGB'),(360*(i%5),640*(i//5)))
    except Exception as e:print(e)
o.save(sys.argv[1],quality=88)
