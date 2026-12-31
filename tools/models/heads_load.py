import numpy as np,trimesh
from PIL import Image
def load(n):
    g=list(trimesh.load(f'/home/claude/hf3d/{n}.glb').geometry.values())[0]; v=np.array(g.vertices,float); v=np.stack([-v[:,2],v[:,1],v[:,0]],1); return v,np.array(g.faces),np.array(g.visual.uv,float),g.visual.material.baseColorTexture.convert('RGB')
if __name__=='__main__':
    for n in ('boyh','girlh'):
        v,t,uv,im=load(n); print(n,len(v),len(t),im.size,v.min(0).round(3),v.max(0).round(3))
        # centre profile: front z for each height at x~0
        mid=np.abs(v[:,0])<.012
        for y in np.linspace(v[:,1].min(),v[:,1].max(),34): 
            q=v[mid&(np.abs(v[:,1]-y)<.012)]; w=v[np.abs(v[:,1]-y)<.012]; print(round(y,3),'front',q[:,2].max().round(3) if len(q) else None,'back',q[:,2].min().round(3) if len(q) else None,'half width',np.abs(w[:,0]).max().round(3),end=' | ')
        print()
