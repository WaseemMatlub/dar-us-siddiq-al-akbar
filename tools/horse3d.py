"""Sculpts the horse and writes tools/kids3d/horse.bin. Needs numpy, scikit-image and fast-simplification. Run from the top folder: python3 tools/horse3d.py"""
import numpy as np, json, struct, sys
from skimage.measure import marching_cubes
import fast_simplification
# An Arabian horse as one smooth skin: ovals and tapered limbs blended together, then cut down to a light mesh with weights for its bones.
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def ell(p,c,r,rx=0.):  # an oval, turned by rx radians about the side-to-side axis
    q=p-np.array(c)
    if rx: s,c2=np.sin(rx),np.cos(rx); q=np.stack([q[...,0],q[...,1]*c2+q[...,2]*s,-q[...,1]*s+q[...,2]*c2],-1)
    r=np.array(r); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def cone(p,a,b,r1,r2,sx=1.):  # a limb that tapers from a to b; sx<1 makes it narrower from side to side
    a=np.array(a,float).copy(); b=np.array(b,float).copy(); q=p.copy(); cx=a[0]
    if sx!=1.: q=q.copy(); q[...,0]=cx+(q[...,0]-cx)/sx; b[0]=cx+(b[0]-cx)/sx
    ab=b-a; h=np.clip(((q-a)@ab)/(ab@ab),0,1); d=np.linalg.norm(q-a-h[...,None]*ab,axis=-1)-(r1+(r2-r1)*h); return d*(1 if sx==1. else .5+.5*sx)
def field(P):
    p=P.copy(); p[...,0]=np.abs(p[...,0])   # both sides alike
    X=lambda *a:list(a)
    d=ell(p,[0,.742,-.035],[.170,.196,.345])                                   # barrel
    d=smin(d,ell(p,[0,.735,.215],[.150,.192,.185]),.07)                        # chest
    d=smin(d,ell(p,[0,.690,.330],[.112,.120,.105]),.06)                        # breast
    d=smin(d,ell(p,[0,.800,-.300],[.140,.142,.205],-.10),.06)                  # croup
    d=smin(d,ell(p,[.074,.742,-.365],[.108,.178,.165],.18),.05)                # haunch
    d=smin(d,ell(p,[.088,.735,.205],[.074,.180,.112],-.42),.045)               # shoulder
    d=smin(d,cone(p,[0,.872,.185],[0,.880,.045],.066,.050),.055)               # withers
    n=cone(p,[0,.800,.215],[0,.965,.318],.168,.131,.74); n=smin(n,cone(p,[0,.965,.318],[0,1.130,.402],.131,.103,.74),.03); n=smin(n,cone(p,[0,1.130,.402],[0,1.262,.462],.103,.084,.76),.03); n=smin(n,cone(p,[0,1.262,.462],[0,1.312,.500],.084,.066,.80),.03)
    d=smin(d,n,.075)                                                           # neck, arched
    h=ell(p,[0,1.292,.545],[.066,.074,.082],.35)                               # skull
    h=smin(h,ell(p,[.030,1.196,.576],[.036,.072,.070],.25),.030)               # cheeks
    h=smin(h,cone(p,[0,1.262,.603],[0,1.166,.684],.054,.0385),.035); h=smin(h,cone(p,[0,1.166,.684],[0,1.086,.744],.0385,.037),.022)   # the hollow of the nose
    h=smin(h,ell(p,[0,1.074,.748],[.0405,.037,.043],.5),.020); h=smin(h,ell(p,[0,1.045,.720],[.028,.021,.031],.3),.016)                # muzzle and chin
    h=smin(h,ell(p,[.0265,1.084,.768],[.0135,.018,.0135],.5),.012)             # nostrils
    h=smin(h,ell(p,[.0560,1.272,.601],[.0165,.026,.030],.5),.020)              # brow over the eye
    h=smin(h,cone(p,[.018,1.176,.560],[.012,1.074,.700],.030,.022),.028)       # jaw line
    d=smin(d,h,.040)
    # fore leg
    f=cone(p,[.094,.690,.215],[.096,.545,.208],.080,.057); f=smin(f,cone(p,[.096,.545,.208],[.096,.362,.236],.057,.034),.03); f=smin(f,ell(p,[.096,.338,.240],[.0335,.041,.035]),.018)
    f=smin(f,cone(p,[.096,.312,.238],[.096,.140,.232],.0270,.0235,.92),.014); f=smin(f,cone(p,[.096,.300,.222],[.096,.140,.217],.0165,.0170),.012); f=smin(f,ell(p,[.096,.118,.232],[.0290,.030,.0310]),.014); f=smin(f,cone(p,[.096,.108,.238],[.097,.056,.266],.0265,.0290),.014)
    # hind leg
    g=cone(p,[.088,.735,-.350],[.103,.590,-.262],.118,.084); g=smin(g,cone(p,[.103,.590,-.262],[.099,.392,-.446],.084,.038),.045); g=smin(g,ell(p,[.098,.362,-.460],[.0320,.050,.0380],.35),.020); g=smin(g,cone(p,[.099,.560,-.360],[.098,.395,-.482],.036,.0175),.030)
    g=smin(g,cone(p,[.098,.330,-.452],[.097,.142,-.430],.0295,.0245,.92),.016); g=smin(g,cone(p,[.098,.325,-.470],[.097,.142,-.446],.0170,.0175),.012); g=smin(g,ell(p,[.097,.120,-.430],[.0300,.031,.0325]),.014); g=smin(g,cone(p,[.097,.110,-.424],[.097,.056,-.396],.0270,.0295),.014)
    d=smin(d,f,.032); d=smin(d,g,.036)
    return d
# mesh
s=.0068; xs=np.arange(-.262,.262+s,s); ys=np.arange(.030,1.42,s); zs=np.arange(-.585,.850,s); G=np.stack(np.meshgrid(xs,ys,zs,indexing='ij'),-1); F=np.empty(G.shape[:3],np.float32)
for i in range(G.shape[0]): F[i]=field(G[i])
V,T,_,_=marching_cubes(F,0,spacing=(s,s,s)); V+=np.array([xs[0],ys[0],zs[0]]); print('full',len(V),len(T))
# one piece only (no stray crumbs)
import trimesh
m=trimesh.Trimesh(V,T,process=True); parts=m.split(only_watertight=False); m=max(parts,key=lambda q:len(q.faces)); V,T=np.asarray(m.vertices,np.float64),np.asarray(m.faces)
goal=int(sys.argv[1]) if len(sys.argv)>1 else 17000
v,t=fast_simplification.simplify(V.astype(np.float32),T.astype(np.int32),target_reduction=1-goal/len(T),agg=4)
# back onto the smooth shape, with its exact normals
def grad(P,e=1e-3):
    g=np.empty_like(P)
    for a in range(3): d=np.zeros(3); d[a]=e; g[:,a]=field(P+d)-field(P-d)
    return g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9)
v=v.astype(np.float64)
for _ in range(3): n=grad(v); v-=n*np.clip(field(v),-.004,.004)[:,None]
n=grad(v,2.5e-3)
if ((np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])*n[t[:,0]]).sum(1)<0).mean()>.5: t=t[:,::-1]
# bones: body, neck, head, then for each leg: upper, lower, foot
FS,FK,FF=[.095,.700,.215],[.096,.338,.238],[.096,.118,.232]; HS,HK2,HF=[.092,.745,-.350],[.098,.372,-.456],[.097,.120,-.430]
B=[('body',[0,.76,-.45],[0,.76,.20]),('neck',[0,.90,.27],[0,1.25,.455]),('head',[0,1.300,.520],[0,1.07,.745])]
for sx in (-1,1):
    B+=[(f'f{sx}u',FS,FK),(f'f{sx}l',FK,FF),(f'f{sx}h',FF,[.097,.045,.268])]
for sx in (-1,1):
    B+=[(f'h{sx}u',HS,HK2),(f'h{sx}l',HK2,HF),(f'h{sx}h',HF,[.097,.045,-.392])]
B=[(nm,np.array(a,float)*np.array([(-1 if '-1' in nm else 1),1,1]),np.array(b,float)*np.array([(-1 if '-1' in nm else 1),1,1])) for nm,a,b in B]
W=np.zeros((len(v),len(B)))
def seg(p,a,b): ab=b-a; h=np.clip(((p-a)@ab)/(ab@ab),0,1); return np.linalg.norm(p-a-h[:,None]*ab,axis=1)
ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
# along the spine: body to neck to head
nx=np.array([0,1.0,.55]); nx/=np.linalg.norm(nx); k=(v-np.array([0,.900,.262]))@nx; wn=ss((k+.085)/.20)*(v[:,2]>.0); hd=(v-np.array([0,1.285,.490])); wh=ss((hd@np.array([0,-.35,.94])+.050)/.085)*(v[:,1]>.98); wn=wn*(1-wh)
leg=np.zeros(len(v))
for c in range(4):
    base=3+3*c; fore=c<2; sx=-1 if c%2==0 else 1; a,kp,fp=[np.array(q)*np.array([sx,1,1]) for q in ((FS,FK,FF) if fore else (HS,HK2,HF))]
    side=v[:,0]*sx; zc=.215 if fore else -.36; near=ss((side+.004)/.030)
    top=.700 if fore else .800; low=.545 if fore else .560
    up=ss((top-v[:,1])/(top-low)); rng=1-ss((np.abs(v[:,2]-(zc if fore else zc-.02))-(.085 if fore else .115))/(.075 if fore else .085)); out=ss((side-.018)/.055)
    w=up*np.where(v[:,1]<low-.01,1,rng*out)*near; w=np.where(v[:,1]<.50,near*(v[:,2]>-.05 if fore else v[:,2]<=-.05),w)
    lo=ss((kp[1]+.030-v[:,1])/.060); ft=ss((fp[1]+.020-v[:,1])/.040)
    W[:,base]=w*(1-lo); W[:,base+1]=w*lo*(1-ft); W[:,base+2]=w*lo*ft; leg+=w
W[:,1]=wn*(1-np.clip(leg,0,1)); W[:,2]=wh; W[:,0]=np.clip(1-W[:,1:].sum(1),0,1)
# smooth the weights over the skin so that nothing creases
import scipy.sparse as sp
N=len(v); I=np.concatenate([t[:,0],t[:,1],t[:,2],t[:,1],t[:,2],t[:,0]]); J=np.concatenate([t[:,1],t[:,2],t[:,0],t[:,0],t[:,1],t[:,2]]); A=sp.coo_matrix((np.ones(len(I)),(I,J)),(N,N)).tocsr(); A.data[:]=1; A=sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
for _ in range(9): W=.45*W+.55*(A@W)
o=np.argsort(-W,axis=1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=w4.sum(1,keepdims=True)
# order the faces for the graphics card and write it small
q=np.clip(np.round(v/1.5*32767),-32767,32767).astype('<i2'); nq=np.round(n*127).astype('<i1'); wq=np.round(w4*255).astype('<u1'); wq[:,0]=255-wq[:,1:].sum(1); assert N<65536
raw=struct.pack('<4sII',b'HRS1',N,len(t))+q.tobytes()+nq.tobytes()+o.astype('<u1').tobytes()+wq.tobytes(); raw+=b'\0'*(len(raw)%2); raw+=t.astype('<u2').tobytes()
open('tools/kids3d/horse.bin','wb').write(raw); import gzip; print('light',N,len(t),'size',len(raw)//1024,'KB, zipped',len(gzip.compress(raw))//1024,'KB')
# ---- where the saddle cloth, straps and mane sit: distances from the middle of the body and of the head out to the skin
def ray(c,dv,far=.42,n=26):
    c=np.asarray(c,float); dv=np.asarray(dv,float); lo=np.zeros(len(dv)); hi=np.full(len(dv),far); st=np.linspace(0,far,140); f=np.stack([field(c+dv*x) for x in st],1); k=np.argmax(f>0,axis=1); k=np.where(k==0,len(st)-1,k); lo=st[k-1]; hi=st[k]
    for _ in range(n): m=(lo+hi)/2; q=field(c+dv*m[:,None])<0; lo=np.where(q,m,lo); hi=np.where(q,hi,m)
    return lo
NA=48; ang=np.arange(NA)/NA*2*np.pi; BZ=np.linspace(-.47,.40,45); bt=[]
for z in BZ:
    dv=np.stack([np.cos(ang),np.sin(ang),0*ang],1); bt.append(ray([0,.755,z],dv))
A0,A1=np.array([0,1.318,.512]),np.array([0,1.066,.752]); hd9=(A1-A0)/np.linalg.norm(A1-A0); up9=np.array([0,-hd9[2],hd9[1]])*-1; up9=np.array([0,hd9[2],-hd9[1]]); ht=[]; HU=np.linspace(0,1,26)
for u in HU:
    c=A0+(A1-A0)*u; dv=np.cos(ang)[:,None]*np.array([1,0,0])+np.sin(ang)[:,None]*up9; ht.append(ray(c,dv,.20))
# the crest of the neck
cr=[]; NC=26
Pn=[np.array([0,.890,.150]),np.array([0,.965,.318-.02]),np.array([0,1.130,.402-.005]),np.array([0,1.262,.462]),np.array([0,1.318,.500])]
for i in range(NC):
    f=i/(NC-1)*4; k=min(3,int(f)); a,b=Pn[k],Pn[k+1]; c=a+(b-a)*(f-k); tn=b-a; tn/=np.linalg.norm(tn); dv=np.array([[0,tn[2],-tn[1]]]); r=ray(c,dv,.30)[0]; cr.append(list(c+dv[0]*r)+list(dv[0]))
tb=np.concatenate([np.array(bt).ravel(),np.array(ht).ravel(),np.array(cr).ravel()]); raw+=np.clip(np.round(tb/1.5*32767),-32767,32767).astype('<i2').tobytes(); open('tools/kids3d/horse.bin','wb').write(raw); print('tables',np.array(bt).shape,np.array(ht).shape,np.array(cr).shape,len(raw)//1024,'KB'); print('body',np.round(np.array(bt)[20][::12],3),'head',np.round(np.array(ht)[6][::12],3),'crest',np.round(cr[0],3),np.round(cr[-1],3))
