from PIL import Image,ImageDraw
import json,os,sys
d=json.load(open('/tmp/qz/b3/lmap.json')); K=[]
for v in d.values():
    if v not in K and os.path.exists(f'/tmp/qz/b3/l/{v}.png'): K.append(v)
a,b=int(sys.argv[1]),int(sys.argv[2]); K=K[a:b]; o=Image.new('RGB',(7*276,(len(K)+6)//7*162),'#fff'); g=ImageDraw.Draw(o)
for i,k in enumerate(K): o.paste(Image.open(f'/tmp/qz/b3/l/{k}.png').convert('RGB').resize((272,158)),(i%7*276,i//7*162)); g.text((i%7*276+4,i//7*162+3),k,fill='#f00')
o.save('/tmp/qz/b3/ls.png'); print(len(K))
