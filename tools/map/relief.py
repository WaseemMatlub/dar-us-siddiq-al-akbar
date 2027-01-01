"""The Hijaz as a painted relief, from open elevation data (Terrain Tiles, AWS Open Data: SRTM and others)"""
import numpy as np, math, glob, os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, zoom, distance_transform_edt as dt
D='/home/claude/tex/dem/'; X0,X1,Y0,Y1=308,315,218,226
H=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256))
for x in range(X0,X1+1):
    for y in range(Y0,Y1+1):
        a=np.asarray(Image.open(f'{D}{x}_{y}.png').convert('RGB')).astype(float); H[(y-Y0)*256:(y-Y0+1)*256,(x-X0)*256:(x-X0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
n=512
def px(lon,lat): return ((lon+180)/360*n-X0)*256, ((1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n-Y0)*256
LO0,LO1,LA0,LA1=37.95,41.15,25.20,20.70; a=px(LO0,LA0); b=px(LO1,LA1); x0,y0,x1,y1=[int(v) for v in(*a,*b)]; H=H[y0:y1,x0:x1]; print(H.shape,H.min(),H.max())
S=2.2; H=zoom(H,S,order=3); h,w=H.shape
sea=gf((H<=.5).astype(float),1.5)>.5
# keep only the real sea: the part joined to the left edge
from scipy.ndimage import label
L,_=label(sea); k=set(L[:,0])-{0}; sea=np.isin(L,list(k))
land=np.where(sea,0,np.maximum(H,1))
def shade(h,az,alt,z):
    gy,gx=np.gradient(h); s=np.arctan(z*np.hypot(gx,gy)); asp=np.arctan2(-gx,gy); A=math.radians(az); T=math.radians(alt)
    return np.clip(math.sin(T)*np.cos(s)+math.cos(T)*np.sin(s)*np.cos(A-asp),0,1)
res=150/S*1.0   # metres to a pixel, about
s1=shade(gf(land,1.3),315,42,3.4/130); s2=shade(gf(land,5),300,38,6.0/130); s3=shade(gf(land,1.1),20,55,2.4/130)
sh=.52*s1+.33*s2+.15*s3; sh=(sh-np.percentile(sh[~sea],2))/(np.percentile(sh[~sea],98)-np.percentile(sh[~sea],2)); sh=np.clip(sh,0,1)
C=lambda q:np.array([int(q[i:i+2],16) for i in(1,3,5)])/255
ST=[(0,'#EFDDB6'),(120,'#EBD3A5'),(450,'#DDBB88'),(800,'#CCA274'),(1200,'#B98963'),(1700,'#A37558'),(2400,'#8A624C')]
E=gf(land,2); col=np.zeros((h,w,3)); col[:]=C(ST[0][1])
for (e0,c0),(e1,c1) in zip(ST,ST[1:]): t=np.clip((E-e0)/(e1-e0),0,1)[...,None]; col=np.where((E>=e0)[...,None],C(c0)*(1-t)+C(c1)*t,col)
# steep rock is darker and redder
gy,gx=np.gradient(gf(land,1.2)); sl=np.clip(np.hypot(gx,gy)/42,0,1)[...,None]; col=col*(1-.42*sl)+C('#8C5F49')*(.42*sl)
# the black lava fields (Harrat Rahat and others): smooth, high, broad ground with a fine rough skin
def ell(lon,lat,rx,ry,rot): cx,cy=px(lon,lat); cx=(cx-x0)*S; cy=(cy-y0)*S; Y,X=np.mgrid[0:h,0:w]; c,s=math.cos(rot),math.sin(rot); u=((X-cx)*c+(Y-cy)*s)/rx; v=(-(X-cx)*s+(Y-cy)*c)/ry; return np.hypot(u,v)
k=128*3/1.0
rs=np.random.RandomState(4); nz=sum(zoom(rs.rand(h//q+3,w//q+3),q,order=3)[:h,:w]*q for q in(64,32,16,8))/120
lav=np.zeros((h,w))
deg=px(40,23)[0]-px(39,23)[0]; deg*=S
for lon,lat,a,b,r in((40.05,23.35,.36,1.02,.28),(39.85,24.25,.20,.26,0),(40.75,22.75,.25,.42,.3),(40.35,22.05,.14,.22,.2)): lav=np.maximum(lav,np.clip((1.06-ell(lon,lat,a*deg,b*deg*1.08,r)+.85*(nz-.5)+.35*(rs.rand()-.5))/.22,0,1))
fn=sum(zoom(rs.rand(h//q+3,w//q+3),q,order=3)[:h,:w]*q for q in(24,12,6))/42; lav=np.clip(lav*1.5-1.5*np.clip(fn-.42,0,1),0,1); lav=gf(lav,1.0)[...,None]*.52; col=col*(1-lav)+(C('#6B5A4E')*(.86+.28*nz[...,None]))*lav
# wadis: thin pale threads in the low ground
low=gf(land,9)-gf(land,1.6); wad=np.clip((low-26)/60,0,1)[...,None]*np.clip(1-E[...,None]/1900,0,1); col=col*(1-.30*wad)+C('#F3E4C2')*(.30*wad)
img=col*(.50+.66*sh[...,None]); img=img*(.97+.06*rs.rand(h,w)[...,None])
# the Red Sea
d=dt(sea); t=np.clip(d/260,0,1)[...,None]; seaC=C('#9CC3BE')*(1-t)+C('#5E93A0')*t; seaC=seaC*(.97+.06*gf(nz,3)[...,None])
edge=np.clip(1-d/9,0,1)[...,None]*.5; seaC=seaC*(1-edge)+C('#E4EBDD')*edge; img=np.where(sea[...,None],seaC,img)
dl=dt(~sea); rim=np.clip(1-dl/4,0,1)[...,None]*(~sea[...,None])*.5; img=img*(1-rim)+C('#F7EBCD')*rim
im=Image.fromarray((np.clip(img,0,1)*255).astype('uint8')); print(im.size); im.save(D+'hijaz_full.png'); W=1200; im=im.resize((W,int(h*W/w)),Image.LANCZOS); im.save('/home/claude/tex/dem/hijaz.webp',quality=80); im.save('/home/claude/tex/dem/hijaz.png'); print(im.size,os.path.getsize('/home/claude/tex/dem/hijaz.webp'))
import json
N=dict(makkah=(39.826,21.4225),thawr=(39.85,21.377),taif=(40.416,21.27),badr=(38.79,23.78),abwa=(39.09,23.10),madinah=(39.611,24.467))
R=dict(hijrah=[(39.826,21.4225),(39.85,21.377),(39.70,21.33),(39.48,21.42),(39.30,21.66),(39.26,21.92),(39.20,22.12),(39.24,22.36),(39.15,22.68),(39.27,22.80),(39.40,22.96),(39.44,23.15),(39.48,23.42),(39.40,23.62),(39.39,23.82),(39.45,23.98),(39.50,24.16),(39.617,24.439),(39.611,24.467)],
 badr=[(39.611,24.467),(39.543,24.414),(39.40,24.30),(39.27,24.21),(39.17,24.13),(39.10,24.07),(38.98,24.00),(38.89,23.92),(38.79,23.78)],
 taif=[(39.826,21.4225),(39.93,21.50),(40.06,21.61),(40.22,21.65),(40.41,21.62),(40.44,21.45),(40.416,21.27)],
 mother=[(39.611,24.467),(39.53,24.20),(39.42,23.90),(39.34,23.62),(39.22,23.35),(39.09,23.10)])
f=lambda v:[round((px(*v)[0]-x0)/(x1-x0)*600,1),round((px(*v)[1]-y0)/(y1-y0)*600*h/w,1)]
json.dump(dict(w=600,h=round(600*h/w,1),n={k:f(v) for k,v in N.items()},r={k:[f(p) for p in v] for k,v in R.items()}),open(D+'hijaz.json','w')); print(open(D+'hijaz.json').read()[:900])
from PIL import ImageDraw
J=json.load(open(D+'hijaz.json')); im=im.convert('RGB'); d=ImageDraw.Draw(im)
for k,v in J['r'].items(): d.line([(p[0]*2,p[1]*2) for p in v],fill={'hijrah':'#0F5A43','badr':'#8A2B2B','taif':'#3A3F8F','mother':'#7A4B9A'}[k],width=5)
for k,p in J['n'].items(): d.ellipse([p[0]*2-9,p[1]*2-9,p[0]*2+9,p[1]*2+9],fill='white',outline='black'); d.text((p[0]*2+12,p[1]*2-6),k,fill='black')
im.save(D+'check.png')
