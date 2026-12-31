import sys,struct,numpy as np,trimesh
from PIL import Image,ImageDraw
g=list(trimesh.load('/home/claude/hf3d/horse_s.glb').geometry.values())[0]; v=np.array(g.vertices,float); t=np.array(g.faces)
b=open('/tmp/k3/horse.bin','rb').read() if False else open('/home/claude/sirat-al-ihsan/data/3d/horse-af572ca3.bin','rb').read(); _,N,F=struct.unpack('<4sII',b[:12]); ov=np.frombuffer(b,'<i2',N*3,12).reshape(-1,3)/32767*1.5
hv=v[v[:,1]>.25]; print('head side z',hv[:,2].mean(),'old',ov.min(0),ov.max(0))
def img(vs,cols,ax,sc=420):
    im=Image.new('RGB',(760,640),'white'); d=ImageDraw.Draw(im)
    for V,c in zip(vs,cols):
        for p in V: x=380+p[ax]*sc*(-1 if ax==2 else 1); y=620-p[1]*sc; d.point((x,y),fill=c); d.point((x+1,y),fill=c)
    return im
if __name__=='__main__':
    s=1.0; n=v.copy(); n[:,1]-=n[:,1].min()
    # withers height: old about 1.0
    print('new H',n[:,1].max()); k=1.36/n[:,1].max(); n*=k; n[:,2]*=(1 if hv[:,2].mean()>0 else -1); n[:,0]*=(1 if hv[:,2].mean()>0 else -1)
    O=Image.new('RGB',(1520,640)); O.paste(img([ov,n],['#d33','#36a'],2),(0,0)); O.paste(img([ov,n],['#d33','#36a'],0),(760,0)); O.save('h1.png')
