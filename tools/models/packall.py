"""Puts the animals and the surfaces of old Madinah into one file: tools/kids3d/animals.bin"""
import sys,struct,json,io; sys.path.insert(0,'/home/claude/hf3d'); from PIL import Image; import rig,numpy as np
blob=b''; idx={}; pics={}
def pic(name,im,q):
    global blob
    b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6); d=b.getvalue(); pics[name]=[len(blob),len(d)]; blob+=d+b'\0'*(-len(d)%4); print(name,len(d)//1024,'KB')
for n in rig.A:
    raw,im,info,_=rig.build(n); raw+=b'\0'*(-len(raw)%4); info['o']=len(blob); info['l']=len(raw); blob+=raw; idx[n]=info; pic(n,im,82)
def tile(im,b=96):
    """no seam where the picture repeats"""
    a=np.array(im).astype(float); h,w,_=a.shape
    for ax in (0,1):
        a=np.moveaxis(a,ax,0); n=a.shape[0]; r=np.roll(a,n//2,0); w9=np.clip((np.abs(np.arange(n)-n/2)-(n/2-b))/b,0,1)[:,None,None]; a=a*(1-w9)+r*w9; a=np.moveaxis(a,0,ax)
    return Image.fromarray(a.astype('uint8'))
def plain(im,lift,con):
    """only light and dark, with a trace of its own hue: the colour comes from the wall itself"""
    a=np.array(im).astype(float); m=a.reshape(-1,3).mean(0); r=a/m; g=r.mean(2,keepdims=True); r=g*.65+r*.35; return Image.fromarray(np.clip(255*lift*(1+(r-1)*con),0,255).astype('uint8'))
S='/home/claude/hf3d/'
for name,f,sz,q in (('mud','5.png',1024,68),('sand','6.png',768,60),('reed','7.png',768,60),('hair','8.png',384,70)): pic(name,plain(tile(Image.open(S+f).convert('RGB').resize((sz,sz),Image.LANCZOS)),*{'mud':(.90,.72),'sand':(.93,.80),'reed':(.86,.85)}[name]) if name!='hair' else Image.open(S+f).convert('RGB').resize((sz,sz),Image.LANCZOS),q)
idx['pics']=pics; j=json.dumps(idx,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); open('/tmp/k3/animals.bin','wb').write(b'AN2 '+struct.pack('<I',len(j))+j+blob); print('all',(len(blob)+len(j))//1024,'KB')
