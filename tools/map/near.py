"""Makkah and Mount Thawr from close by, in the same paint as the big map. Open elevation data (Terrain Tiles, AWS Open Data)"""
import math,subprocess,os,json,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, zoom
Z=13; n=2**Z; D=os.path.dirname(os.path.abspath(__file__))+'/'
tx=lambda lon:(lon+180)/360*n
ty=lambda lat:(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n
LO0,LO1,LA0,LA1=39.735,39.935,21.478,21.352
X0,X1,Y0,Y1=int(tx(LO0)),int(tx(LO1)),int(ty(LA0)),int(ty(LA1)); H=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256))
for x in range(X0,X1+1):
    for y in range(Y0,Y1+1):
        f=f'{D}{x}_{y}.png'
        if not os.path.exists(f): subprocess.run(['curl','-sS','-m','40','-o',f,f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png'])
        a=np.asarray(Image.open(f).convert('RGB')).astype(float); H[(y-Y0)*256:(y-Y0+1)*256,(x-X0)*256:(x-X0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
px=lambda lon,lat:((tx(lon)-X0)*256,(ty(lat)-Y0)*256)
x0,y0=map(int,px(LO0,LA0)); x1,y1=map(int,px(LO1,LA1)); H=H[y0:y1,x0:x1]; S=1100/H.shape[1]; H=zoom(H,S,order=3); h,w=H.shape; print(w,h,H.min(),H.max())
def shade(H,az,alt,z):
    gy,gx=np.gradient(H); s=np.arctan(z*np.hypot(gx,gy)); asp=np.arctan2(-gx,gy); A=math.radians(az); T=math.radians(alt); return np.clip(math.sin(T)*np.cos(s)+math.cos(T)*np.sin(s)*np.cos(A-asp),0,1)
m=18/S; sh=.55*shade(gf(H,1.6),315,42,1.9/m)+.45*shade(gf(H,5),305,38,2.6/m); a,b=np.percentile(sh,[2,98]); sh=np.clip((sh-a)/(b-a),0,1)
C=lambda q:np.array([int(q[i:i+2],16) for i in(1,3,5)])/255
E=gf(H,2); ST=[(230,'#EBD3A5'),(330,'#DFBF8E'),(450,'#C79B70'),(600,'#A9795A'),(780,'#8A604A')]; col=np.zeros((h,w,3)); col[:]=C(ST[0][1])
for (e0,c0),(e1,c1) in zip(ST,ST[1:]): t=np.clip((E-e0)/(e1-e0),0,1)[...,None]; col=np.where((E>=e0)[...,None],C(c0)*(1-t)+C(c1)*t,col)
gy,gx=np.gradient(gf(H,1.5)); sl=np.clip(np.hypot(gx,gy)/(m*.75),0,1)[...,None]; col=col*(1-.42*sl)+C('#8C5F49')*(.42*sl)
rs=np.random.RandomState(4); img=col*(.52+.63*sh[...,None])*(.97+.06*rs.rand(h,w)[...,None]); im=Image.fromarray((np.clip(img,0,1)*255).astype('uint8')); im.save(D+'thawr.webp',quality=76); im.save(D+'near.png')
f=lambda p:[round((px(*p)[0]-x0)*S/w*100,1),round((px(*p)[1]-y0)*S/h*100,1)]
i,j=np.unravel_index(np.argmax(np.where(np.hypot(*np.meshgrid(np.arange(w)-(px(39.8497,21.3772)[0]-x0)*S,np.arange(h)-(px(39.8497,21.3772)[1]-y0)*S))<60,H,0)),H.shape); print('top',round(j/w*100,1),round(i/h*100,1),H[i,j],os.path.getsize(D+'thawr.webp')); print({k:f(v) for k,v in dict(kabah=(39.8262,21.4225),thawr=(39.8497,21.3772),hira=(39.8594,21.4577)).items()})
