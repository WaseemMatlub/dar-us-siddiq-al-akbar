"""Sculpts the camels, sheep and goat of old Madinah and writes tools/kids3d/animals.bin. Run from the top folder: python3 tools/animals3d.py [out]"""
import numpy as np, struct, sys, json, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from horse3d import smin,cut,ell,cone,tube
from skimage.measure import marching_cubes
import fast_simplification
def sym(P): p=P.copy(); p[...,0]=np.abs(p[...,0]); return p
def head_camel(p,o,k=1.):   # o: where the poll is
    f=lambda x,y,z:[x*k,o[1]+y*k,o[2]+z*k]
    h=smin(ell(p,f(0,-.018,.025),[.060*k,.066*k,.086*k]),cone(p,f(0,-.035,.06),f(0,-.080,.215),.050*k,.034*k,.92),.035)
    h=smin(h,ell(p,f(0,-.080,.232),[.040*k,.033*k,.044*k],.28),.022)                                   # the soft upper lip
    h=smin(h,ell(p,f(.013,-.108,.258),[.018*k,.018*k,.018*k]),.010); h=smin(h,ell(p,f(0,-.122,.212),[.029*k,.017*k,.046*k],.30),.012)   # split lip, lower jaw
    h=smin(h,ell(p,f(.030,-.075,.090),[.026*k,.034*k,.052*k],.3),.022)                                   # cheek
    h=smin(h,ell(p,f(.046,.022,.066),[.018*k,.012*k,.034*k],.15),.013)                                   # brow over the eye
    h=cut(h,ell(p,f(.056,-.006,.070),[.014*k,.012*k,.017*k]),.006)
    h=cut(h,ell(p,f(.024,-.062,.258),[.007*k,.013*k,.020*k],.9),.004); h=cut(h,ell(p,f(.0,-.101,.268),[.045*k,.0035*k,.050*k],.35),.003); h=cut(h,ell(p,f(0,-.104,.285),[.0035*k,.014*k,.020*k]),.003)
    e=cone(p,f(.046,.034,-.028),f(.084,.080,-.052),.016*k,.009*k); e=cut(e,cone(p,f(.060,.052,-.022),f(.090,.086,-.040),.009*k,.004*k),.004)
    return smin(h,e,.010)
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
def wool(p,a=.011): return a*(np.sin(p[...,0]*52+np.sin(p[...,1]*37)*1.4)*np.sin(p[...,1]*50+np.sin(p[...,2]*33)*1.4)*np.sin(p[...,2]*48+np.sin(p[...,0]*41)*1.4))
def legs(p,d,x,zs,top,r):   # upper leg, knee, cannon, cloven hoof
    for z,b in zs:
        d=smin(d,tube(p,[[x,top,z],[x,top*.56,z+b],[x,.055,z+b*.35]],[r,r*.46,r*.40],.02),.028); d=smin(d,ell(p,[x,top*.55,z+b+.002],[r*.52,r*.62,r*.54]),.012)
        q=ell(p,[x,.022,z+b*.35+.012],[r*.56,.030,r*.86]); q=cut(q,ell(p,[x,.012,z+b*.35+.040],[.0032,.030,.022]),.002); d=smin(d,q,.008)
    return d
def head_small(p,f,g=0):
    h=smin(ell(p,f(0,0,0),[.044,.048,.056]),cone(p,f(0,-.012,.03),f(0,-.050,.118),.037,.024,.9),.024); h=smin(h,ell(p,f(0,-.054,.122),[.025,.021,.024],.3),.010); h=smin(h,ell(p,f(0,-.070,.090),[.020,.013,.036],.35),.010)
    h=smin(h,ell(p,f(.032,.012,.030),[.014,.010,.022],.2),.010); h=cut(h,ell(p,f(.040,-.004,.034),[.010,.009,.012]),.004); h=cut(h,ell(p,f(.013,-.042,.142),[.0045,.006,.011],.7),.003); h=cut(h,ell(p,f(0,-.064,.140),[.030,.0024,.032],.4),.002)
    e=ell(p-np.array(f(.074,-.012 if not g else -.030,-.012)),[0,0,0],[.036,.011,.018]) if not g else tube(p,[f(.036,.006,-.012),f(.064,-.030,-.010),f(.072,-.075,.006)],[.012,.017,.008],.01)
    return smin(h,e,.010)
def sheep(P):
    p=sym(P); d=ell(p,[0,.365,-.02],[.158,.165,.265])+wool(P); d=smin(d,ell(p,[0,.345,-.245],[.100,.125,.075])+wool(P),.05)   # the fat tail of the Arabian sheep
    d=smin(d,cone(p,[0,.420,.180],[0,.515,.262],.098,.070)+wool(P)*.8,.05); d=smin(d,head_small(p,lambda x,y,z:[x,.548+y,.300+z]),.018); d=legs(p,d,.078,((.155,.004),(-.170,-.018)),.270,.046)
    return np.maximum(d,-(P[...,1]-.002))
def goat(P):
    p=sym(P); d=ell(p,[0,.430,-.02],[.108,.130,.262]); d=smin(d,ell(p,[0,.425,.170],[.088,.132,.100]),.05); d=smin(d,ell(p,[0,.450,-.195],[.090,.110,.095]),.05); d=smin(d,cone(p,[0,.465,.205],[0,.615,.300],.076,.050),.04)
    h=head_small(p,lambda x,y,z:[x,.652+y,.330+z],1); h=smin(h,tube(p,[[.020,.694,.318],[.036,.760,.282],[.060,.800,.212],[.078,.792,.150]],[.0150,.0125,.0085,.003],.006),.007); h=smin(h,cone(p,[0,.580,.405],[0,.520,.398],.011,.003),.008)   # horns and beard
    d=smin(d,h,.016); d=smin(d,cone(p,[0,.510,-.272],[0,.580,-.318],.022,.010),.02); d=legs(p,d,.064,((.160,.004),(-.190,-.022)),.350,.044)
    return np.maximum(d,-(P[...,1]-.002))
def donkey(P):   # the donkey; the mule is the same animal, taller
    p=sym(P); d=ell(p,[0,.640,-.02],[.142,.160,.330],.02); d=smin(d,ell(p,[0,.645,.235],[.115,.165,.130],.1),.06); d=smin(d,ell(p,[0,.690,-.255],[.122,.140,.150]),.06)
    d=smin(d,tube(p,[[0,.690,.270],[0,.820,.400],[0,.945,.470]],[.112,.080,.062],.03,.72),.05); f=lambda x,y,z:[x,.985+y,.500+z]
    h=smin(ell(p,f(0,-.010,0),[.055,.064,.070]),cone(p,f(0,-.035,.045),f(0,-.150,.200),.050,.034,.86),.03); h=smin(h,ell(p,f(0,-.165,.215),[.038,.034,.040],.5),.016); h=smin(h,ell(p,f(.030,-.060,.045),[.026,.046,.058],.6),.02); h=smin(h,ell(p,f(.042,.004,.048),[.015,.011,.026],.5),.011)
    h=cut(h,ell(p,f(.050,-.016,.056),[.012,.011,.015]),.005); h=cut(h,ell(p,f(.022,-.146,.246),[.008,.012,.012]),.004); h=cut(h,ell(p,f(0,-.180,.240),[.045,.0030,.040],.7),.002)
    e=tube(p,[f(.028,.050,-.018),f(.052,.130,-.030),f(.062,.225,-.034)],[.017,.027,.007],.01); e=cut(e,tube(p,[f(.038,.075,-.002),f(.060,.130,-.008),f(.066,.200,-.018)],[.006,.016,.004],.006),.005); d=smin(d,smin(h,e,.012),.022)
    for z,b in ((.245,.006),(-.285,-.050)):
        d=smin(d,tube(p,[[.088,.560,z],[.092,.330 if z>0 else .345,z+b],[.088,.070,z+b*.45]],[.078,.036,.027],.03),.045); d=smin(d,ell(p,[.092,.325 if z>0 else .345,z+b],[.036,.044,.038]),.014); d=smin(d,ell(p,[.088,.095,z+b*.45],[.030,.030,.032]),.012); d=smin(d,cone(p,[.088,.050,z+b*.45+.004],[.088,.006,z+b*.45+.016],.029,.041),.008)
    d=smin(d,tube(p,[[0,.745,-.390],[0,.600,-.440],[0,.430,-.430],[0,.330,-.425]],[.024,.015,.026,.012],.02),.02)
    m=tube(p,[[0,.800,.300],[0,.930,.395],[0,1.045,.468]],[.016,.030,.018],.008,.9); d=smin(d,m,.010)   # the short standing mane
    return np.maximum(d,-(P[...,1]-.002))
B={'camel':(camel,[-.34,.34,-.02,1.60,-.66,1.24],9000,.0125),'kneel':(kneel,[-.36,.36,-.02,1.02,-.72,1.22],9000,.0125),'sheep':(sheep,[-.22,.22,-.02,.64,-.36,.46],6500,.0075),'goat':(goat,[-.18,.18,-.02,.84,-.40,.52],6000,.0075),'donkey':(donkey,[-.22,.22,-.02,1.28,-.52,.80],8500,.0105)}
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
