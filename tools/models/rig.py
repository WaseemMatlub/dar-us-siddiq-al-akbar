"""Gives the animal models bones and packs them small. Usage: rig.py out_dir"""
import sys,struct,json,numpy as np,trimesh,scipy.sparse as sp,scipy.sparse.linalg as spl
from PIL import Image,ImageFilter
SR='/home/claude/hf3d/'; ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
# name: real height (m, ground to top of the model), degrees the head is turned back, texture size
A={'donkey':(1.36,0,512),'mule':(1.62,33,512),'camel':(2.12,0,512),'kneel':(1.42,0,512),'sheep':(.92,0,512),'goat':(.90,0,512)}
def load(n):
    g=list(trimesh.load(SR+n+'_s.glb').geometry.values())[0]; v=np.array(g.vertices,float); uv=np.array(g.visual.uv,float); im=g.visual.material.baseColorTexture.convert('RGB'); return v,np.array(g.faces),uv,im,np.array(g.vertex_normals,float)
def weldidx(v):
    k=np.round(v*4000).astype(int); _,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); return i,inv.ravel()
def seg(p,a,b): a=np.array(a,float);b=np.array(b,float);ab=b-a;h=np.clip(((p-a)@ab)/max(ab@ab,1e-9),0,1);return np.linalg.norm(p-a-h[:,None]*ab,axis=1)
def heat(v,t,D,k=.42):
    N=len(v); I=np.concatenate([t[:,0],t[:,1],t[:,2]]);J=np.concatenate([t[:,1],t[:,2],t[:,0]]); m=I!=J;I=I[m];J=J[m]; M=sp.coo_matrix((np.ones(2*len(I)),(np.concatenate([I,J]),np.concatenate([J,I]))),(N,N)).tocsr(); M.data[:]=1; d=np.asarray(M.sum(1)).ravel(); d[d==0]=1; L=sp.diags(d)-M; Av=sp.diags(1/d)@M; el=np.linalg.norm(v[I]-v[J],axis=1).mean()
    nb=np.argmin(D,1); dm=D[np.arange(N),nb]; H=k/np.maximum(dm,.008)**2*el*el*6; lu=spl.splu((L+sp.diags(H+1e-9)).tocsc()); W=np.stack([lu.solve(H*(nb==b)) for b in range(D.shape[1])],1); W=np.clip(W,0,1); W/=np.maximum(W.sum(1,keepdims=True),1e-9)
    for _ in range(3): W=.5*W+.5*(Av@W)
    return W
def legs(v):
    """the middle of each leg at each height, and how high the belly is"""
    zc=(v[:,2].min()+v[:,2].max())/2; feet=v[v[:,1]<.06*v[:,1].max()]; zc=(feet[:,2].min()+feet[:,2].max())/2; out={}
    for nm,sx,fr in (('fl',1,1),('fr',-1,1),('hl',1,0),('hr',-1,0)):
        q=v[(v[:,0]*sx>0)&((v[:,2]>zc)==bool(fr))]; out[nm]=lambda y,h=.05*v[:,1].max(),q=q:q[np.abs(q[:,1]-y)<h].mean(0)
    return out,zc
R={}
def build(n):
    H,turn,ts=A[n]; v,t,uv,im,nn=load(n)
    if n=='kneel': v=np.stack([-v[:,2],v[:,1],v[:,0]],1); nn=np.stack([-nn[:,2],nn[:,1],nn[:,0]],1)
    s=H/(v[:,1].max()-v[:,1].min()); v*=s; v[:,1]-=v[:,1].min(); feet=v[v[:,1]<.05*H]; v[:,0]-=np.median(v[:,0]) if n!='x' else 0; v[:,2]-=(feet[:,2].min()+feet[:,2].max())/2 if n!='kneel' else (v[:,2].min()+v[:,2].max())/2
    zmin,zmax=v[:,2].min(),v[:,2].max(); i,inv=weldidx(v); wv=v[i]; wt=inv[t]
    img=np.array(im.resize((1024,1024),Image.LANCZOS)).astype(float)
    J={}; LG=None
    if n in('sheep','goat'): md=np.array(im.resize((1024,1024),Image.LANCZOS).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(4))).astype(float); img=np.maximum(img,md*(.80 if n=='sheep' else .5))
    if n!='kneel':
        LG,zc=legs(v)
        # belly: the lowest skin in the middle of the body
        mid=wv[(np.abs(wv[:,0])<.05*H)&(np.abs(wv[:,2]-zc)<.10*H)]; yb=np.percentile(mid[:,1],4)
        # a plain, smooth belly
        zl,zh=LG['hl'](yb*.8)[2]+.02*H,zc+.03*H; line=lambda z:yb+(z-zc)*-.02
        zs=np.arange(zl-.10*H,zh+.02*H,.02*H); env=[]
        for z0 in zs:
            q=v[(np.abs(v[:,2]-z0)<.028*H)&(np.abs(v[:,0])>.050*H)&(np.abs(v[:,0])<.095*H)&(v[:,1]>yb-.10*H)&(v[:,1]<yb+.30*H)]; env.append(np.percentile(q[:,1],12) if len(q)>3 else np.nan)
        env=np.array(env); ok=~np.isnan(env); env=np.interp(zs,zs[ok],env[ok]); env=np.convolve(np.pad(env,2,'edge'),np.ones(5)/5,'valid'); ev=np.interp(v[:,2],zs,env)
        sel=(np.abs(v[:,0])<.060*H)&(v[:,2]>zs[0])&(v[:,2]<zh)&(v[:,1]<ev+.05*H)&(v[:,1]>yb-.20*H); line=lambda z:np.interp(z,zs,env)-.004*H
        front=(np.abs(v[:,0])<.10*H)&(np.abs(v[:,2]-zc-.05*H)<.05*H)&(np.abs(v[:,1]-yb)<.03*H); col=np.median(img[(np.clip((1-uv[front,1])*1023,0,1023)).astype(int),(np.clip(uv[front,0]*1023,0,1023)).astype(int)],0)
        tgt=line(v[:,2])-.10*np.maximum(0,.055*H-np.abs(v[:,0])); low=sel&(v[:,1]<tgt-.0005); v[low,1]=tgt[low]
        # paint the same place in the coat's own colour
        from PIL import ImageDraw
        mk=Image.new('L',(1024,1024)); dr=ImageDraw.Draw(mk)
        for f in t[(low[t]).any(1)]: dr.polygon([(uv[a,0]*1023,(1-uv[a,1])*1023) for a in f],fill=255,outline=255)
        m=np.array(mk.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3))).astype(float)[...,None]/255; img=img*(1-m)+col*m
        wv=v[i]
    # the head and neck
    hz=zmax-.02*H; head=v[v[:,2]>zmax-.12*H]; nose=head[np.argmax(head[:,2])]
    P={'donkey':dict(nb=[.62,.30],po=[.90,.66],mz=[.60,.97],ear=1,tail=[.70,.03,.32]),'mule':dict(nb=[.62,.30],po=[.90,.64],mz=[.62,.97],ear=1,tail=[.74,.02,.30]),'camel':dict(nb=[.56,.24],po=[.93,.80],mz=[.86,.98],ear=0,tail=[.70,.02,.42]),'kneel':dict(nb=[.40,.44],po=[.93,.80],mz=[.84,.99],ear=0,tail=None),'sheep':dict(nb=[.66,.44],po=[.90,.78],mz=[.72,.98],ear=2,tail=[.70,.02,.45]),'goat':dict(nb=[.62,.38],po=[.84,.76],mz=[.70,.98],ear=2,tail=[.70,.03,.55])}[n]
    # z as a share of the front half of the body
    Z=lambda f:f*zmax; nb=np.array([0,P['nb'][0]*H,Z(P['nb'][1])]); po=np.array([0,P['po'][0]*H*(.86 if P['ear']==1 else 1),Z(P['po'][1])]); mz=np.array([0,P['mz'][0]*H,Z(P['mz'][1])])
    if turn:
        a=np.radians(turn); u=ss(((v-nb)@((po-nb)/np.linalg.norm(po-nb)))/np.linalg.norm(po-nb)*.95+.05)*(v[:,1]>.42*H)*(v[:,2]>.0)
        ang=-a*u; q=v-nb; c,s_=np.cos(ang),np.sin(ang); sgn=-1 if head[:,0].mean()>0 else 1; s_=s_*-sgn*-1
        x=q[:,0]*c+q[:,2]*s_*sgn*-1; z=-q[:,0]*s_*sgn*-1+q[:,2]*c; v=np.stack([x,q[:,1],z],1)+nb; wv=v[i]
    J['n']=nb;J['h']=po
    bones=[('b',None)]; S=[lambda p:np.minimum(seg(p,[0,nb[1]*.92,zmin*.62],[0,nb[1]*.92,nb[2]*.55]),seg(p,[0,nb[1]*.72,zmin*.45],[0,nb[1]*.72,nb[2]*.45]))-.11*H]
    S.append(lambda p:seg(p,nb+(po-nb)*.18,po-(po-nb)*.10)-.030*H); S.append(lambda p:seg(p,po,mz)-.030*H)
    hd=v[(v[:,2]>po[2]-.10*H)&(v[:,1]>mz[1])]
    ears=[]
    for sx in (1,-1):
        e=hd[hd[:,0]*sx>0]
        if P['ear']==1: tip=e[np.argmax(e[:,1])]; base=np.array([tip[0]*.42,tip[1]-.155*H,tip[2]+.02*H])
        elif P['ear']==2: tip=e[np.argmax(np.abs(e[:,0])-.0*e[:,1])]; base=np.array([tip[0]*.42,tip[1]+.05*H,tip[2]+.0*H])
        else: tip=e[np.argmax(e[:,1])]; base=tip-np.array([0,.03*H,0])
        ears.append((base,tip)); S.append((lambda b,tp:(lambda p:seg(p,b+(tp-b)*.35,tp)-.008*H+(0 if P['ear'] else 9)))(base,tip))
    if P['tail']:
        ty,_,tl=P['tail']; bk=v[(v[:,2]<zmin+.05*H)&(v[:,1]>.3*H)]; tb=np.array([0,ty*H*(.92 if P['ear']==1 else 1),zmin+.05*H]); te=np.array([0,tl*H,zmin+.02*H]); S.append(lambda p:seg(p,tb+(te-tb)*.18,te)-.012*H+np.where(np.abs(p[:,0])<.05*H,0,9)); J['t']=tb
    else: S.append(lambda p:np.full(len(p),9.)); J['t']=None
    if LG:
        for nm in ('fl','fr','hl','hr'):
            f=nm[0]=='f'; sx=1 if nm[1]=='l' else -1; cy=lambda y:LG[nm](y); kn=cy(yb*(.60 if f else .66)); an=cy(yb*.18); ft=cy(yb*.05); tp=cy(yb*.95); up=np.array([tp[0]*.80,yb*1.18 if f else yb*1.30,tp[2]+(.01 if f else .02)*H]); own=lambda p,sx=sx:np.where(p[:,0]*sx>-.004,0,9.)
            S.append((lambda a,b,o:(lambda p:seg(p,a,b)-.020*H+o(p)))(tp*.6+up*.4,kn,own)); S.append((lambda a,b,c,o:(lambda p:np.minimum(seg(p,a,b),seg(p,b,c))-.020*H+o(p)))(kn,an,ft,own)); J[nm]=[up,kn,an]
    D=np.maximum(np.stack([f(wv) for f in S],1),.004); W=heat(wv,wt,D); 
    o=np.argsort(-W,1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=w4.sum(1,keepdims=True)
    # normals again, from the shape as it is now
    fn=np.cross(wv[wt[:,1]]-wv[wt[:,0]],wv[wt[:,2]]-wv[wt[:,0]]); nn=np.zeros_like(wv); [np.add.at(nn,wt[:,k],fn) for k in range(3)]; nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)
    im2=Image.fromarray(np.clip(img,0,255).astype('uint8')).resize((ts,ts),Image.LANCZOS)
    N=len(v); wq=np.round(w4*255).astype('<u1'); wq[:,0]=255-wq[:,1:].sum(1)
    raw=struct.pack('<II',N,len(t))+np.clip(np.round(v/2.2*32767),-32767,32767).astype('<i2').tobytes()+np.round(np.clip(uv,0,1)*65535).astype('<u2').tobytes()+np.round(nn[inv]*127).astype('<i1').tobytes()+o[inv].astype('<u1').tobytes()+wq[inv].tobytes(); raw+=b'\0'*(len(raw)%2); raw+=t.astype('<u2').tobytes()
    eye=None; info=dict(H=H,n=nb.tolist(),h=po.tolist(),e=[ears[0][0].tolist(),ears[1][0].tolist()],t=None if J['t'] is None else J['t'].tolist(),legs=[[q.tolist() for q in J[k]] for k in ('fl','fr','hl','hr')] if LG else None,z=[float(v[:,2].min()),float(v[:,2].max())],w=float(np.percentile(np.abs(v[np.abs(v[:,2])<.2*H][:,0]),97)),mz=mz.tolist(),yb=float(yb) if LG else 0)
    return raw,im2,info,(v,t,uv,o[inv],w4[inv])
if __name__=='__main__':
    out=sys.argv[1]; blob=b''; idx={}
    for n in A:
        raw,im,info,_=build(n); im.save(f'{out}/{n}.webp',quality=80,method=6); raw+=b'\0'*(-len(raw)%4); info['o']=len(blob); info['l']=len(raw); blob+=raw; idx[n]=info; print(n,len(raw)//1024,'KB',{k:np.round(info[k],2).tolist() for k in('n','h','t','w','yb') if info[k] is not None},info['legs'] and np.round(info['legs'][0],2).tolist())
    j=json.dumps(idx,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); open(f'{out}/animals.bin','wb').write(b'AN2 '+struct.pack('<I',len(j))+j+blob); print(len(blob)//1024,'KB')
