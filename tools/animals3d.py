"""Sculpts the camels, sheep and goat of old Madinah and writes tools/kids3d/animals.bin. Run from the top folder: python3 tools/animals3d.py [out]"""
import numpy as np, struct, sys, json, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from horse3d import smin,cut,ell,cone,tube
from skimage.measure import marching_cubes
import fast_simplification
def sym(P): p=P.copy(); p[...,0]=np.abs(p[...,0]); return p
def head_camel(p,o,k=1.):   # o: where the poll is
    f=lambda x,y,z:[x*k,o[1]+y*k,o[2]+z*k]
    h=smin(ell(p,f(0,-.02,.03),[.062*k,.070*k,.085*k]),cone(p,f(0,-.035,.06),f(0,-.085,.235),.052*k,.036*k,.9),.03)
    h=smin(h,ell(p,f(0,-.088,.225),[.040*k,.034*k,.045*k],.2),.02); h=smin(h,ell(p,f(0,-.118,.215),[.030*k,.018*k,.040*k],.2),.012); h=smin(h,ell(p,f(.046,.012,.045),[.018*k,.016*k,.026*k]),.014)
    h=smin(h,cone(p,f(.050,.030,-.030),f(.078,.085,-.050),.013*k,.008*k),.010); return h
def camel(P):
    p=sym(P); d=ell(p,[0,1.02,-.02],[.225,.250,.480],.03); d=smin(d,ell(p,[0,1.235,-.04],[.125,.215,.225]),.09); d=smin(d,ell(p,[0,.985,.34],[.165,.230,.210],.2),.08); d=smin(d,ell(p,[0,1.03,-.36],[.165,.200,.190]),.08)
    d=smin(d,tube(p,[[0,1.02,.42],[0,.905,.62],[0,.985,.80],[0,1.205,.895],[0,1.400,.925]],[.150,.112,.090,.074,.064],.05,.85),.07); d=smin(d,head_camel(p,[0,1.445,.925]),.03)
    f=tube(p,[[.105,.930,.300],[.110,.640,.290],[.105,.335,.305],[.105,.090,.300]],[.105,.066,.036,.034],.04,.85); f=smin(f,ell(p,[.105,.345,.312],[.048,.056,.050]),.02); f=smin(f,ell(p,[.105,.032,.325],[.066,.034,.082]),.03)
    g=tube(p,[[.100,.960,-.340],[.112,.700,-.330],[.105,.415,-.440],[.105,.090,-.400]],[.125,.082,.038,.033],.05,.85); g=smin(g,ell(p,[.105,.420,-.440],[.044,.056,.048]),.02); g=smin(g,ell(p,[.105,.032,-.375],[.064,.034,.080]),.03)
    d=smin(smin(d,f,.05),g,.05); return smin(d,tube(p,[[0,1.09,-.52],[0,.93,-.575],[0,.72,-.565]],[.026,.018,.028],.02),.03)
def kneel(P):   # a camel resting, legs folded under
    p=sym(P); d=ell(p,[0,.360,-.02],[.245,.250,.500]); d=smin(d,ell(p,[0,.590,-.04],[.125,.210,.225]),.09); d=smin(d,ell(p,[0,.345,.34],[.175,.225,.215]),.08); d=smin(d,ell(p,[0,.345,-.36],[.200,.215,.200]),.08)
    d=smin(d,tube(p,[[0,.36,.44],[0,.300,.62],[0,.395,.80],[0,.620,.885],[0,.815,.905]],[.150,.112,.090,.074,.064],.05,.85),.07); d=smin(d,head_camel(p,[0,.860,.905]),.03)
    d=smin(d,tube(p,[[.150,.215,.300],[.165,.070,.480],[.165,.050,.230]],[.075,.052,.036],.02,.9),.03); d=smin(d,tube(p,[[.170,.260,-.300],[.215,.085,-.080],[.215,.050,-.420]],[.105,.058,.036],.02,.9),.04); d=smin(d,ell(p,[.165,.035,.190],[.050,.032,.070]),.02); d=smin(d,ell(p,[.215,.035,-.470],[.048,.032,.070]),.02)
    return smin(d,tube(p,[[0,.40,-.54],[0,.24,-.60],[0,.08,-.62]],[.024,.018,.026],.02),.03)
def wool(p,a=.010): return a*(np.sin(p[...,0]*46+np.sin(p[...,1]*31))*np.sin(p[...,1]*44+np.sin(p[...,2]*29))*np.sin(p[...,2]*42))
def sheep(P):
    p=sym(P); d=ell(p,[0,.355,-.02],[.150,.160,.260])+wool(P); d=smin(d,ell(p,[0,.345,-.240],[.105,.120,.080])+wool(P),.05)   # the fat tail of the Arabian sheep
    d=smin(d,cone(p,[0,.420,.190],[0,.510,.270],.090,.062),.05); h=smin(ell(p,[0,.535,.300],[.052,.056,.062]),cone(p,[0,.520,.320],[0,.470,.400],.044,.028),.02); h=smin(h,cone(p,[.040,.545,.275],[.100,.500,.265],.016,.012),.012); d=smin(d,h,.015)
    for z in (.150,-.170): d=smin(d,cone(p,[.075,.260,z],[.075,.010,z],.034,.018),.02)
    return np.maximum(d,-(P[...,1]-.002))
def goat(P):
    p=sym(P); d=ell(p,[0,.420,-.02],[.105,.125,.255]); d=smin(d,ell(p,[0,.420,.180],[.085,.125,.100]),.05); d=smin(d,cone(p,[0,.460,.215],[0,.605,.315],.075,.048),.04); h=smin(ell(p,[0,.640,.335],[.046,.050,.056]),cone(p,[0,.625,.355],[0,.560,.445],.040,.025),.02); h=smin(h,cone(p,[.038,.640,.310],[.080,.545,.300],.014,.012),.01); h=smin(h,cone(p,[0,.560,.420],[0,.505,.405],.012,.004),.008)
    h=smin(h,tube(p,[[.022,.680,.325],[.040,.745,.285],[.062,.770,.225]],[.014,.011,.004],.01),.008); d=smin(d,h,.015); d=smin(d,cone(p,[0,.500,-.265],[0,.560,-.310],.024,.012),.02)
    for z in (.165,-.190): d=smin(d,tube(p,[[.062,.360,z],[.062,.190,z+(.0 if z>0 else -.02)],[.062,.010,z]],[.042,.018,.017],.02),.02)
    return np.maximum(d,-(P[...,1]-.002))
B={'camel':(camel,[-.34,.34,-.02,1.60,-.66,1.24],2600,.022),'kneel':(kneel,[-.36,.36,-.02,1.02,-.72,1.22],2400,.022),'sheep':(sheep,[-.22,.22,-.02,.64,-.36,.46],1500,.011),'goat':(goat,[-.18,.18,-.02,.82,-.38,.50],1500,.011)}
if __name__=='__main__':
    OUT=sys.argv[1] if len(sys.argv)>1 else 'tools/kids3d/animals.bin'; raw=struct.pack('<4sI',b'ANM1',len(B))
    for n,(F,b,goal,s) in B.items():
        X=[np.arange(b[2*i],b[2*i+1]+s,s) for i in range(3)]; D=F(np.stack(np.meshgrid(*X,indexing='ij'),-1)); V,T,_,_=marching_cubes(D,0,spacing=(s,)*3); V+=np.array([x[0] for x in X])
        v,t=fast_simplification.simplify(V.astype(np.float32),T.astype(np.int32),target_reduction=1-goal/len(T),agg=4); v=v.astype(float)
        def gr(P,e=2e-3): g=np.stack([F(P+np.eye(3)[a]*e)-F(P-np.eye(3)[a]*e) for a in range(3)],1); return g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9)
        for _ in range(2): v-=gr(v)*np.clip(F(v),-.006,.006)[:,None]
        nn=gr(v); 
        if ((np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])*nn[t[:,0]]).sum(1)<0).mean()>.5: t=t[:,::-1]
        ao=np.ones(len(v)); 
        for h,w in ((.03,.35),(.08,.35),(.16,.3)): ao-=w*np.clip((h-F(v+nn*h))/h,0,1)
        q=np.clip(np.round(v/2*32767),-32767,32767).astype('<i2').tobytes(); nq=np.round(nn*127).astype('<i1').tobytes(); a=np.round(np.clip(ao,0,1)*255).astype('<u1').tobytes(); blk=struct.pack('<8sII',n.encode(),len(v),len(t))+q+nq+a; blk+=b'\0'*(len(blk)%2); blk+=t.astype('<u2').tobytes(); raw+=blk; print(n,len(v),len(t))
    open(OUT,'wb').write(raw); print(len(raw)//1024,'KB')
