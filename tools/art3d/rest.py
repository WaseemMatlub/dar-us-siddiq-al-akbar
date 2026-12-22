import sys,time,random; sys.argv=['x','-hq']; sys.path.insert(0,'/tmp/qz/b3')
from PIL import Image
import less; from less import *
seen={}
for k,f in O.items(): seen.setdefault(f,k)
for f,k in seen.items():
    p=f'/tmp/qz/b3/l/{k}.png'
    if k not in('seven','timetable') and Image.open(p).size[0]==720: continue
    reset(); random.seed(1); t=time.time(); f(); render(p,720,416,24); print('L',k,round(time.time()-t),flush=True)
