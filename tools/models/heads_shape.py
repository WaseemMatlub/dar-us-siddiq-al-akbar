from f1 import *
import scipy.ndimage as nd
rad=np.pi/180; ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
P={'boyh':dict(s=.296,sx=.296*1.06,oy=-.008,oz=.002,ym=1.30,e=(.1266,.0165,.1917,.0960)),'girlh':dict(s=.318,sx=.318*1.05,oy=-.0106,oz=-.004,ym=1.62,e=(.1244,.024,.2003,.1055))}
n,m=112,164; i=np.arange(n+1)/n; j=np.arange(m+1)/m; th=(i+.055*np.sin(i*np.pi*2))*np.pi; a=j*2*np.pi; a=a-.55*np.sin(a)
D=np.stack([np.sin(th)[:,None]*np.sin(a)[None],np.repeat(np.cos(th)[:,None],m+1,1),np.sin(th)[:,None]*np.cos(a)[None]],-1); AZ=np.abs(np.arctan2(D[...,0],D[...,2]))/rad; EL=np.arcsin(D[...,1])/rad
MAG=1.24
def warp(D,p):
    """larger, rounder eyes and a smaller nose, the way a child's are"""
    e=p['e']; C=np.array([e[0]*p['sx'],e[1]*p['s']+p['oy'],e[2]*p['s']+p['oz']+e[3]*p['s']]); Q=D.copy()
    ax=np.abs(np.arctan2(D[...,0],D[...,2]))/rad
    for s in(1,-1):
        c=C*[s,1,1]; c=c/np.linalg.norm(c); g=np.arccos(np.clip(D@c,-1,1))/rad; f=(1-ss((g-15)/16))*ss((ax-5)/11); w=g<31; o=D[w]-c; k=f[w][:,None]*np.array([[1-1/MAG,1-1/p['ym'],1-1/MAG]]); Q[w]=c+o*(1-k)
    c=np.array([0,-.040,.128]); c/=np.linalg.norm(c); g=np.arccos(np.clip(D@c,-1,1))/rad; w=g<20; k=1+.09*(1-ss((g-6)/14)); Q[w]=c+(Q[w]-c)*k[w][:,None]
    return Q/np.linalg.norm(Q,axis=-1,keepdims=True)
def cast(name):
    p=P[name]; v,t,uv,im=load(name); v=v*[p['sx'],p['s'],p['s']]+[0,p['oy'],p['oz']]; M=trimesh.Trimesh(v,t,process=False); d=warp(D,p).reshape(-1,3); loc,ri,ti=M.ray.intersects_location(np.zeros_like(d),d,multiple_hits=True)
    r=np.linalg.norm(loc,axis=1); R=np.full(len(d),np.nan); T=np.full(len(d),-1); o=np.argsort(r); R[ri[o]]=r[o]; T[ri[o]]=ti[o]
    bc=trimesh.triangles.points_to_barycentric(M.triangles[np.maximum(T,0)],d*np.nan_to_num(R)[:,None]); q=(uv[t[np.maximum(T,0)]]*bc[...,None]).sum(1); A=np.array(im).astype(float); W=A.shape[0]-1; c=A[np.clip((1-q[:,1])*W,0,W).astype(int),np.clip(q[:,0]*W,0,W).astype(int)]
    c[T<0]=0; return R.reshape(n+1,m+1),c.reshape(n+1,m+1,3),p
def inpaint(R,mask,it=900):
    R=R.copy(); f=nd.distance_transform_edt(mask,return_distances=False,return_indices=True); R[mask]=R[tuple(f[:,mask])]
    for _ in range(it):
        S=np.pad(R,1,'edge'); S[1:-1,0]=R[:,-2]; S[1:-1,-1]=R[:,1]; q=(S[:-2,1:-1]+S[2:,1:-1]+S[1:-1,:-2]+S[1:-1,2:])/4; R[mask]=q[mask]
    return R
if __name__=='__main__':
    out={}
    for name in('boyh','girlh'):
        R,c,p=cast(name); print(name,'holes',np.isnan(R).sum()); out[name]=(R,c); np.savez(name+'.npz',R=R,c=c)
        Image.fromarray(np.clip(c,0,255).astype('uint8')).resize((824,565)).save(name+'_c.png')
        k=np.nan_to_num(R); Image.fromarray(np.clip((k-.07)/.09*255,0,255).astype('uint8')).resize((824,565)).save(name+'_r.png')
