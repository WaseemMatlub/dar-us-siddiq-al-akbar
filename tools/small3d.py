"""Sculpts the cat, the hen and the rooster of old Madinah and adds them to animals.bin: python3 small3d.py in.bin out.bin"""
import numpy as np,struct,sys,json; sys.path.insert(0,'/home/claude/sirat-al-ihsan/tools')
from horse3d import smin,cut,ell,cone,tube
from skimage.measure import marching_cubes
import fast_simplification, trimesh
def sym(P): p=P.copy(); p[...,0]=np.abs(p[...,0]); return p
def hx(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)/255
ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
def cat(P):
    p=sym(P); d=tube(p,[[0,.212,-.150],[0,.200,-.02],[0,.205,.125]],[.066,.062,.066],.03,.92); d=smin(d,ell(p,[0,.185,.02],[.050,.052,.110]),.03)
    d=smin(d,tube(p,[[0,.225,.140],[0,.265,.190],[0,.300,.215]],[.056,.046,.042],.02),.03)
    h=smin(ell(p,[0,.315,.236],[.056,.049,.052]),ell(p,[.022,.298,.262],[.026,.020,.024]),.018); h=smin(h,ell(p,[0,.300,.284],[.020,.014,.016]),.012); h=smin(h,ell(p,[0,.286,.272],[.018,.010,.016]),.010)
    e=cone(p,[.030,.345,.226],[.043,.397,.214],.024,.003,.72); e=cut(e,cone(p,[.032,.350,.243],[.043,.390,.230],.015,.002),.004); h=smin(h,e,.010); d=smin(d,h,.014)
    f=tube(p,[[.036,.195,.112],[.038,.105,.114],[.037,.020,.116]],[.034,.0185,.0155],.02); f=smin(f,ell(p,[.037,.0145,.128],[.0195,.0145,.026]),.010)
    g=tube(p,[[.042,.190,-.130],[.050,.118,-.098],[.048,.062,-.168],[.046,.020,-.160]],[.054,.030,.0160,.0150],.02); g=smin(g,ell(p,[.046,.0140,-.143],[.0195,.0140,.028]),.010)
    d=smin(smin(d,f,.022),g,.026); return smin(d,tube(P,[[0,.238,-.190],[0,.262,-.262],[0,.345,-.300],[.010,.430,-.290],[.018,.480,-.262]],[.017,.0145,.0140,.0135,.0115],.02),.020)
def bird(P,cock):
    p=sym(P); k=1.16 if cock else 1.; d=ell(p,[0,.205,-.005],[.088,.088,.135],.12 if not cock else .22); d=smin(d,ell(p,[0,.200,.070],[.074,.082,.080]),.04)
    hy=.455 if cock else .385; hz=.150 if cock else .140
    d=smin(d,tube(p,[[0,.240,.085],[0,.320,.125],[0,hy-.01,hz]],[.064,.036,.026],.03),.035); d=smin(d,ell(p,[0,hy,hz+.006],[.025,.026,.033]),.012)
    d=smin(d,ell(p,[.082,.215,-.020],[.017,.054,.098],.18),.008)     # the folded wing
    if cock:
        for i,(y,z,y2,z2,y3,z3) in enumerate(((.36,-.17,.46,-.25,.36,-.37),(.34,-.18,.42,-.28,.30,-.37),(.32,-.17,.36,-.27,.25,-.33),(.37,-.15,.49,-.21,.44,-.33))): d=smin(d,tube(p,[[.006+.008*i,.25,-.10],[.010+.008*i,y,z],[.014+.008*i,y2,z2],[.016+.008*i,y3,z3]],[.030,.022,.017,.007],.02),.012)
    else: d=smin(d,tube(p,[[0,.235,-.10],[0,.300,-.165],[0,.345,-.200]],[.055,.034,.014],.02,.55),.025); 
    d=smin(d,ell(p,[.038,.135,-.005],[.030,.040,.036]),.02)
    return d
def parts(k):
    """small separate pieces: (mesh, colour, bone)"""
    L=[]; S=lambda c,r,col,b,n=2:(lambda m:(m.apply_scale(r),m.apply_translation(c),L.append((m,hx(col),b))))(trimesh.creation.icosphere(subdivisions=n))
    def cyl(a,b,r,col,bone,r2=None):
        a=np.array(a,float);b=np.array(b,float); m=trimesh.creation.cone(radius=r,height=np.linalg.norm(b-a),sections=8) if r2==0 else trimesh.creation.cylinder(radius=r,segment=[a,b],sections=7)
        if r2==0: m.apply_transform(trimesh.geometry.align_vectors([0,0,1],b-a)); m.apply_translation(a)
        L.append((m,hx(col),bone))
    if k=='cat':
        for s in (1,-1):
            S([s*.0245,.322,.2775],[.0098,.0105,.0060],'#C9A93F',2); S([s*.0250,.322,.2822],[.0030,.0086,.0030],'#12100D',2,1); S([s*.0268,.3258,.2842],[.0018,.0018,.0012],'#FFFFFF',2,1)
            for i,a in enumerate((.10,0,-.10)): cyl([s*.018,.297+.002*i,.288],[s*.066,.300+a*.10+.002*i,.296],.0005,'#F2EEE4',2)
        S([0,.3065,.2990],[.0062,.0044,.0036],'#B9726A',2)
    else:
        c=k=='cock'; hy=.455 if c else .385; hz=.150 if c else .140; R='#B8302A'
        for i,z in enumerate((-.020,-.006,.008,.020,.030)): S([0,hy+.030+(.016 if c else .004)*(1-abs(i-2)/3),hz+z],[.0042,(.022 if c else .010),.0085],R,2,1)
        for s in (1,-1):
            S([s*.009,hy-.030,hz+.030],[.0058,(.017 if c else .009),.0065],R,2,1); S([s*.0222,hy+.004,hz+.014],[.0050,.0056,.0056],'#D98A2B',2,1); S([s*.0256,hy+.004,hz+.015],[.0026,.0030,.0030],'#120E0A',2,1)
            b=6 if s>0 else 8; cyl([s*.040,.125,-.004],[s*.040,.062,-.012],.0078,'#C79A45',b); cyl([s*.040,.064,-.012],[s*.040,.008,.004],.0066,'#C79A45',b+1)
            for a in (-.5,0,.5): cyl([s*.040,.006,.004],[s*.040+np.sin(a)*.048,.004,.004+np.cos(a)*.048],.0042,'#C79A45',b+1)
            cyl([s*.040,.006,.004],[s*.040,.005,-.026],.0038,'#C79A45',b+1)
        cyl([0,hy-.002,hz+.028],[0,hy-.007,hz+.062],.0095,'#D9B25E',2,0)
    return L
def col(k,v,n):
    x,y,z=v.T; w=np.sin(z*61+2.2*np.sin(y*23+x*17))
    if k=='cat':
        b,dk,lt=hx('#B08E63'),hx('#5B4430'),hx('#F0E5D2'); st=ss((w-.15)/.5)*ss((y-.10)/.07)*(z<.16); st=np.maximum(st,ss((np.sin(y*120)-.2)/.5)*(z<-.20)*.8); st=np.maximum(st,ss((np.sin(x*190+1.57)-.35)/.4)*ss((y-.335)/.012)*(z>.17)*.7); st=np.maximum(st,ss((np.sin(y*95)-.3)/.5)*(y<.14)*(y>.04)*.45)
        lg=np.clip(ss((-n[:,1]-.15)/.5)*(y>.10)+ss((.040-y)/.02)+ss((z-.262)/.02)*ss((.314-y)/.012)+ss((.205-y)/.05)*ss((z-.12)/.04)*(y>.1),0,1); c=b+(dk-b)*st[:,None]*.85; c=c+(lt-c)*lg[:,None]; e=(y>.352)&(n[:,2]>.35)&(z>.205); c[e]=hx('#C79A8C'); return c
    fe=.5+.5*np.sin(z*150+6*np.sin(y*70)); 
    if k=='hen':
        b,d2,h=hx('#A5623A'),hx('#6A3A22'),hx('#C98B4E'); c=b+(d2-b)*(.45*fe)[:,None]; c=c+(h-c)*ss((y-.27)/.07)[:,None]*(z>.05)[:,None]; c=c+(hx('#3A251B')-c)*ss((-z-.13)/.05)[:,None]; c[(y>.36)&(z>.155)]=hx('#B5483A'); return c
    b,d2,h=hx('#7C2F1C'),hx('#33180F'),hx('#D9912F'); c=b+(d2-b)*(.4*fe)[:,None]; c=c+(h-c)*ss((y-.275)/.05)[:,None]*(z>.04)[:,None]; c=c+(hx('#15382F')-c)*ss((-z-.115)/.03)[:,None]; c=c+(hx('#1B2A24')-c)*(ss((.215-y)/.03)*ss((z-.02)/.05))[:,None]; c[(y>.43)&(z>.166)]=hx('#B8302A'); return c
INF=dict(cat=dict(H=.36,n=[0,.245,.165],h=[0,.300,.212],e=[[.032,.350,.226],[-.032,.350,.226]],t=[0,.238,-.190],legs=[[[.036,.175,.112],[.038,.105,.114],[.037,.020,.116]],[[-.036,.175,.112],[-.038,.105,.114],[-.037,.020,.116]],[[.042,.175,-.125],[.050,.095,-.125],[.046,.020,-.160]],[[-.042,.175,-.125],[-.050,.095,-.125],[-.046,.020,-.160]]],z=[-.23,.30],w=.066,mz=[0,.30,.29],yb=.15),
  hen=dict(H=.40,n=[0,.245,.095],h=[0,.370,.140],e=[[0,.4,.14],[0,.4,.14]],t=[0,.235,-.12],legs=[[[.040,.125,-.004],[.040,.063,-.012],[.040,.008,.004]],[[-.040,.125,-.004],[-.040,.063,-.012],[-.040,.008,.004]],[[.02,.12,0],[.02,.06,0],[.02,.01,0]],[[-.02,.12,0],[-.02,.06,0],[-.02,.01,0]]],z=[-.20,.20],w=.088,mz=[0,.38,.2],yb=.12)); INF['cock']=json.loads(json.dumps(INF['hen'])); INF['cock'].update(H=.50,h=[0,.435,.148],e=[[0,.47,.15],[0,.47,.15]])
def build(k,tris):
    f=cat if k=='cat' else (lambda P:bird(P,k=='cock')); st=.0052; lo=np.array([-.13,-.01,-.42]);hi=np.array([.13,.56,.34]); X=[np.arange(a,b,st) for a,b in zip(lo,hi)]; G=np.stack(np.meshgrid(*X,indexing='ij'),-1); D=f(G); v,t,_,_=marching_cubes(D,0,spacing=(st,)*3); v=v+lo; m=trimesh.Trimesh(v,t); m=max(m.split(only_watertight=False),key=lambda q:len(q.faces)); trimesh.smoothing.filter_taubin(m,iterations=8); v,t=fast_simplification.simplify(m.vertices.astype('f4'),m.faces,1-tris/len(m.faces)); m=trimesh.Trimesh(v,t); 
    if m.volume<0: m.invert()
    v=np.array(m.vertices,float); n=np.array(m.vertex_normals); t=np.array(m.faces); I=INF[k]; c=col(k,v,n); N=len(v); W=np.zeros((N,14)); x,y,z=v.T
    nb,po=np.array(I['n']),np.array(I['h']); ax=(po-nb)/np.linalg.norm(po-nb); u=((v-nb)@ax)/np.linalg.norm(po-nb); fr=(z>nb[2]-.05)&(y>nb[1]-.06); a=ss((u+.35)/.7)*fr; hd=ss((u-.72)/.40)*fr; W[:,2]=hd; W[:,1]=a*(1-hd); rest=1-W[:,1]-W[:,2]
    if k=='cat':
        for j,(sx,zz) in enumerate(((1,1),(-1,1),(1,-1),(-1,-1))):
            tp=np.array(I['legs'][j][0]); q=(x*sx>.002)&(np.abs(z-tp[2])<.085)&((z>0)==(zz>0)); up=ss((.172-y)/.055)*q*ss((x*sx-.006)/.014); kn=I['legs'][j][1][1]; lo2=ss((kn+.014-y)/.028); W[:,6+2*j]=up*(1-lo2)*rest; W[:,7+2*j]=up*lo2*rest
        tl=ss((-z-.185)/.045)*(y>.2); W[:,5]=tl*rest; 
        for j,sx in((3,1),(4,-1)): e=ss((y-.345)/.02)*(x*sx>.008)*(z>.15); W[:,j]=e*W[:,2]; W[:,2]*=(1-e)
    else: W[:,5]=ss((-z-.11)/.06)*rest
    W[:,0]=np.clip(1-W[:,1:].sum(1),0,1)
    V=[v];T=[t];C=[c];Nn=[n];WW=[W]; o=N
    for m2,cc,b in parts(k): vv=np.array(m2.vertices,float); w=np.zeros((len(vv),14)); w[:,b]=1; V.append(vv);T.append(np.array(m2.faces)+o);C.append(np.tile(cc,(len(vv),1)));Nn.append(np.array(m2.vertex_normals));WW.append(w); o+=len(vv)
    v=np.concatenate(V);t=np.concatenate(T);c=np.concatenate(C);n=np.concatenate(Nn);W=np.concatenate(WW); W/=W.sum(1,keepdims=True); od=np.argsort(-W,1)[:,:4]; w4=np.take_along_axis(W,od,1); w4/=w4.sum(1,keepdims=True); wq=np.round(w4*255).astype('<u1'); wq[:,0]=255-wq[:,1:].sum(1)
    N=len(v); raw=struct.pack('<II',N,len(t))+np.round(v/2.2*32767).astype('<i2').tobytes()+np.zeros((N,2),'<u2').tobytes()+np.round(np.clip(n,-1,1)*127).astype('<i1').tobytes()+od.astype('<u1').tobytes()+wq.tobytes(); raw+=b'\0'*(len(raw)%2); raw+=t.astype('<u2').tobytes(); lin=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); raw+=np.round(np.clip(np.sqrt(lin),0,1)*255).astype('<u1').tobytes(); print(k,N,len(t),len(raw)//1024,'KB'); I=dict(I); I['vc']=1; return raw,I
if __name__=='__main__':
    b=open(sys.argv[1],'rb').read(); n=struct.unpack('<I',b[4:8])[0]; idx=json.loads(b[8:8+n]); blob=b[8+n:]
    if 'cat' in idx: cutat=min(idx[k]['o'] for k in('cat','hen','cock')); blob=blob[:cutat]
    for k,q in(('cat',5200),('hen',3200),('cock',3600)): raw,I=build(k,q); raw+=b'\0'*(-len(raw)%4); I['o']=len(blob); I['l']=len(raw); blob+=raw; idx[k]=I
    j=json.dumps(idx,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); open(sys.argv[2],'wb').write(b'AN2 '+struct.pack('<I',len(j))+j+blob); print((len(blob)+len(j))//1024,'KB')
