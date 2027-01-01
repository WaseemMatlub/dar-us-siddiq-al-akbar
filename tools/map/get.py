# open elevation tiles (Terrain Tiles on AWS Open Data) for the Hijaz
import math,subprocess,os,sys
Z=9; n=2**Z
tx=lambda lon:(lon+180)/360*n
ty=lambda lat:(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n
x0,x1=int(tx(37.2)),int(tx(41.6)); y0,y1=int(ty(25.4)),int(ty(20.3)); print(x0,x1,y0,y1,(x1-x0+1)*(y1-y0+1))
L=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
if len(sys.argv)>1: L=L[:1]
for x,y in L:
    f=f'{x}_{y}.png'
    if not os.path.exists(f): r=subprocess.run(['curl','-sS','-m','40','-o',f,'-w','%{http_code}',f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png'],capture_output=True,text=True); 
    if len(sys.argv)>1: print(r.stdout,r.stderr[:200],os.path.getsize(f))
print('done',len([f for f in os.listdir('.') if f.endswith('.png')]))
