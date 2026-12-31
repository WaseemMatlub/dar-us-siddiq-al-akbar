"""Sculpts the horse and writes tools/kids3d/horse.bin. Needs numpy, scipy, scikit-image, trimesh and fast-simplification. Run from the top folder: python3 tools/horse3d.py [faces] [grid] [out]"""
import numpy as np, struct, sys
from skimage.measure import marching_cubes
from scipy.interpolate import PchipInterpolator, CubicSpline
import fast_simplification
# An Arabian horse as one smooth skin. The trunk and the head follow drawn outlines (a level croup, a short back, a dished face); muscles, tendons and joints are blended on top and the hollows cut in.
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def cut(a,b,k): return -smin(-a,b,k)   # take b away from a, softly
def ell(p,c,r,rx=0.,rz=0.,ry=0.):
    q=p-np.array(c)
    if rx: s,k=np.sin(rx),np.cos(rx); q=np.stack([q[...,0],q[...,1]*k+q[...,2]*s,-q[...,1]*s+q[...,2]*k],-1)
    if rz: s,k=np.sin(rz),np.cos(rz); q=np.stack([q[...,0]*k+q[...,1]*s,-q[...,0]*s+q[...,1]*k,q[...,2]],-1)
    if ry: s,k=np.sin(ry),np.cos(ry); q=np.stack([q[...,0]*k-q[...,2]*s,q[...,1],q[...,0]*s+q[...,2]*k],-1)
    r=np.array(r); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def cone(p,a,b,r1,r2,sx=1.):
    a=np.array(a,float).copy(); b=np.array(b,float).copy(); q=p; cx=a[0]
    if sx!=1.: q=p.copy(); q[...,0]=cx+(q[...,0]-cx)/sx; b[0]=cx+(b[0]-cx)/sx
    ab=b-a; h=np.clip(((q-a)@ab)/(ab@ab),0,1); d=np.linalg.norm(q-a-h[...,None]*ab,axis=-1)-(r1+(r2-r1)*h); return d*(1 if sx==1. else .5+.5*sx)
def tube(p,P,R,k=.03,sx=1.):   # a run of tapered pieces
    d=None
    for i in range(len(P)-1): e=cone(p,P[i],P[i+1],R[i],R[i+1],sx); d=e if d is None else smin(d,e,k)
    return d
C=lambda K,Y:PchipInterpolator(K,Y,extrapolate=True)
# ---- the trunk: how high, how low and how wide at each point from the tail (-) to the breast (+)
ZT=[-.535,-.505,-.475,-.42,-.34,-.26,-.17,-.07,.03,.10,.165,.225,.285,.340,.385]
TOP=C(ZT,[.822,.892,.920,.942,.954,.950,.937,.927,.928,.943,.966,.957,.922,.862,.775]); BOT=C(ZT,[.735,.690,.660,.628,.606,.590,.572,.542,.522,.513,.512,.538,.580,.632,.705]); WID=C(ZT,[.022,.072,.100,.130,.144,.143,.152,.168,.172,.158,.134,.122,.108,.082,.028])
def trunk(p):
    z=np.clip(p[...,2],ZT[0],ZT[-1]); t,b,w=TOP(z),BOT(z),WID(z); c=(t+b)/2-.008; h=np.where(p[...,1]>c,t-c,c-b); qy=(p[...,1]-c)/h; up=np.clip(qy,0,1); w=w*(1-.16*up*up); n=2.15; r=(np.abs(p[...,0]/w)**n+np.abs(qy)**n)**(1/n); d=(r-1)*np.minimum(h,w); e=np.abs(p[...,2]-z); return np.where(e>0,np.sqrt(np.maximum(d,0)**2+e*e)+np.minimum(d,0)*0,d)
# ---- the head, in its own frame: s runs from the poll (0) to the lips (.348), v up towards the forehead
HS=np.array([0,-.012,.062]); A0=np.array([0,1.2900,.4600])+HS; A1=A0+.338*np.array([0,-np.sin(np.radians(54.5)),np.cos(np.radians(54.5))]); HL=np.linalg.norm(A1-A0); eu=(A1-A0)/HL; KH=1.0; ev=np.array([0,eu[2],-eu[1]])
SH=np.array([-.09,-.03,.06,.15,.25,.34,.43,.52,.61,.70,.79,.87,.93,.975,1.004])*HL
HT=C(SH,[.020,.048,.0660,.0765,.0805,.0780,.0690,.0565,.0468,.0425,.0430,.0452,.0428,.0325,.006]); HB=C(SH,[-.030,-.066,-.0940,-.1080,-.1105,-.1030,-.0850,-.0668,-.0555,-.0495,-.0480,-.0500,-.0485,-.0360,-.010]); HW=C(SH,[.022,.047,.0610,.0710,.0755,.0750,.0685,.0595,.0518,.0470,.0455,.0480,.0468,.0390,.013])
def skull(p):
    q=p-A0; s=q@eu; v=q@ev; x=p[...,0]; sc=np.clip(s,SH[0],SH[-1]); t,b,w=HT(sc),HB(sc),HW(sc); c=(t+b)/2+.10*(t-b); h=np.where(v>c,t-c,c-b); qy=(v-c)/h; lo=np.clip(-qy,0,1); hi=np.clip(qy,0,1); f=np.clip(s/HL,0,1); w=w*(1-(.34-.14*f)*lo*lo-.10*hi**3); n=2.25; r=(np.abs(x/w)**n+np.abs(qy)**n)**(1/n); d=(r-1)*np.minimum(h,w)*.95; e=np.abs(s-sc); return np.where(e>0,np.sqrt(np.maximum(d,0)**2+e*e),d)
hp=lambda s,v,x:[x*KH,*(A0+eu*s*HL+ev*v*KH)[1:]]   # a point on the head
KS=1.15; big=lambda q:A0+(np.asarray(q,float)-A0)*KS   # the whole head, made larger from the poll
EYE=hp(.348,.0285,.0640)
def head(p): return KS*head0(A0+(p-A0)/KS)
def head0(p):
    h=skull(p)
    h=smin(h,ell(p,hp(.262,-.0480,.0430),[.0270,.0640,.0640]),.018)                                  # the round cheek
    h=smin(h,ell(p,hp(.250,.0370,.0500),[.0200,.024,.036],.78),.020)                                  # temple
    h=smin(h,ell(p,hp(.322,.0535,.0540),[.0160,.013,.029],.78),.013)                                  # bone over the eye
    h=smin(h,cone(p,hp(.42,-.0020,.0615),hp(.64,-.0060,.0460),.0090,.0050),.016)                       # the ridge of the face
    h=cut(h,ell(p,hp(.225,.0580,.0480),[.010,.011,.018],.78),.016)                                    # hollow above the eye
    h=cut(h,cone(p,hp(.475,-.0200,.0700),hp(.470,-.0800,.0520),.0065,.0060),.020); h=cut(h,ell(p,hp(.60,-.0300,.0620),[.011,.016,.050],.95),.026)                                    # flat below the ridge
    h=cut(h,ell(p,EYE,[.0225,.0225,.0225]),.007)                                                      # socket
    h=smin(h,ell(p,hp(.872,.0165,.0375),[.0165,.0215,.0270],1.10),.011)                                # nostril, flared
    h=cut(h,ell(p,hp(.880,.0165,.0525),[.0150,.0098,.0180],1.35),.005)
    h=smin(h,ell(p,hp(.915,-.0430,0),[.0285,.0175,.0225],.9),.013)                                    # chin
    m=ell(p,hp(.905,-.0240,.0450),[.0120,.0018,.0340],.95); h=cut(h,m,.0035)                              # the line of the mouth
    return h
NK=[[0,.812,.216],[0,.922,.256],[0,1.034,.296],[0,1.146,.340],[0,1.232,.408],[0,1.268,.494]]; NR=[.172,.156,.1370,.1185,.0960,.0720]
def field(P):
    p=P.copy(); p[...,0]=np.abs(p[...,0])
    d=trunk(p)
    d=smin(d,tube(p,[[0,.930,.205],[0,.953,.140],[0,.925,.040]],[.032,.030,.020],.03),.050)            # withers
    d=smin(d,tube(p,NK,NR,.045,.63),.060)                                                              # neck
    d=smin(d,tube(p,[[.026,1.168,.424],[.046,1.035,.346],[.066,.890,.286]],[.040,.060,.066],.03),.040) # the long muscle down its side
    d=cut(d,tube(p,[[.050,1.085,.452],[.066,.975,.410],[.080,.845,.380]],[.004,.007,.009],.02),.026)  # the groove under it
    # shoulder, breast and elbow
    d=smin(d,ell(p,[.082,.830,.208],[.040,.158,.072],-.50),.036); d=smin(d,ell(p,[.092,.660,.178],[.047,.092,.082],.15),.034); d=smin(d,ell(p,[.080,.722,.312],[.040,.056,.044]),.040); d=smin(d,ell(p,[.040,.690,.345],[.042,.078,.042],.10),.036)
    d=cut(d,tube(p,[[.128,.800,.128],[.140,.700,.108],[.140,.610,.120]],[.007,.009,.006],.02),.030); d=cut(d,cone(p,[.118,.745,.262],[.126,.655,.258],.006,.007),.028)
    # quarters: rump, thigh, stifle and the seam behind
    d=smin(d,ell(p,[.066,.846,-.350],[.080,.100,.156],-.08),.050); d=smin(d,ell(p,[.088,.722,-.414],[.068,.174,.108],.10),.040); d=smin(d,ell(p,[.092,.735,-.318],[.052,.115,.092],-.14),.055);  d=smin(d,ell(p,[.062,.645,-.200],[.052,.052,.110],.16),.050)   # stifle, and the fold of skin that joins it to the belly
    d=cut(d,tube(p,[[.152,.825,-.440],[.164,.730,-.418],[.156,.610,-.368]],[.003,.004,.003],.02),.060); d=cut(d,ell(p,[.142,.750,-.205],[.016,.060,.030],-.3),.070)
    d=smin(d,cone(p,[0,.915,-.455],[0,.934,-.494],.034,.020),.040)                                      # root of the tail, carried high
    d=smin(d,smin(head(p),cone(p,NK[4],[0,1.256,.518],.066,.054,.74),.018),.018)
    # fore leg
    f=tube(p,[[.099,.640,.194],[.099,.525,.204],[.096,.372,.234]],[.074,.0620,.0325],.03,.86); f=smin(f,ell(p,[.106,.530,.226],[.026,.078,.030],-.10),.018); f=smin(f,ell(p,[.098,.560,.176],[.034,.060,.030],.12),.022)
    f=smin(f,ell(p,[.096,.338,.243],[.0285,.048,.0290]),.024); f=smin(f,ell(p,[.096,.352,.213],[.0120,.022,.0140]),.018)
    f=smin(f,cone(p,[.096,.312,.243],[.096,.140,.239],.0200,.0180),.022); f=smin(f,cone(p,[.096,.322,.216],[.096,.138,.213],.0122,.0130),.016)
    f=smin(f,ell(p,[.096,.120,.234],[.0236,.0290,.0256]),.020); f=smin(f,ell(p,[.096,.120,.211],[.0135,.0150,.0120]),.010); f=smin(f,cone(p,[.096,.106,.240],[.097,.054,.268],.0208,.0270),.018)
    # hind leg
    g=tube(p,[[.094,.730,-.360],[.100,.625,-.366],[.103,.525,-.382],[.099,.420,-.432]],[.096,.0840,.0610,.0345],.06,.84); g=smin(g,ell(p,[.108,.525,-.360],[.028,.075,.032],-.62),.026); g=smin(g,cone(p,[.098,.434,-.490],[.102,.570,-.412],.0092,.026),.014)
    g=smin(g,cone(p,[.099,.455,-.466],[.102,.560,-.392],.0150,.0360,.62),.020); g=smin(g,ell(p,[.098,.368,-.452],[.0255,.054,.0295],-.10),.024); g=smin(g,cone(p,[.098,.375,-.468],[.098,.432,-.488],.0200,.0140),.022)
    g=smin(g,cone(p,[.097,.330,-.451],[.097,.142,-.429],.0222,.0190),.022); g=smin(g,cone(p,[.097,.350,-.481],[.097,.140,-.456],.0130,.0132),.016)
    g=smin(g,ell(p,[.097,.121,-.429],[.0244,.0300,.0266]),.020); g=smin(g,ell(p,[.097,.122,-.453],[.0140,.0155,.0125]),.010); g=smin(g,cone(p,[.097,.108,-.423],[.097,.054,-.394],.0212,.0274),.018)
    return smin(smin(d,f,.026),g,.028)
if __name__=='__main__':
    goal=int(sys.argv[1]) if len(sys.argv)>1 else 24000; s=float(sys.argv[2]) if len(sys.argv)>2 else .0056; OUT=sys.argv[3] if len(sys.argv)>3 else 'tools/kids3d/horse.bin'
    xs=np.arange(-.225,.225+s,s); ys=np.arange(.030,1.41,s); zs=np.arange(-.585,.875,s); G=np.stack(np.meshgrid(xs,ys,zs,indexing='ij'),-1); F=np.empty(G.shape[:3],np.float32); H=len(xs)
    for i in range(H):
        j=H-1-i
        F[i]=F[j] if j<i and abs(xs[i]+xs[j])<1e-9 else field(G[i])
    V,T,_,_=marching_cubes(F,0,spacing=(s,s,s)); V+=np.array([xs[0],ys[0],zs[0]]); print('full',len(V),len(T))
    import trimesh
    m=trimesh.Trimesh(V,T,process=True); parts=m.split(only_watertight=False); m=max(parts,key=lambda q:len(q.faces)); V,T=np.asarray(m.vertices,np.float64),np.asarray(m.faces)
    v,t=fast_simplification.simplify(V.astype(np.float32),T.astype(np.int32),target_reduction=1-goal/len(T),agg=4)
    def grad(P,e=1e-3):
        g=np.empty_like(P)
        for a in range(3): d=np.zeros(3); d[a]=e; g[:,a]=field(P+d)-field(P-d)
        return g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9)
    v=v.astype(np.float64)
    for _ in range(3): n=grad(v); v-=n*np.clip(field(v),-.003,.003)[:,None]
    n=grad(v,1.6e-3)
    if ((np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])*n[t[:,0]]).sum(1)<0).mean()>.5: t=t[:,::-1]
    # how much light reaches each point: less in the hollows, under the belly and between the legs
    ao=np.zeros(len(v)); tw=0
    for hh,w in ((.010,1.),(.022,.9),(.045,.7),(.085,.5),(.14,.35)): ao+=w*np.clip((hh-field(v+n*hh))/hh,0,1); tw+=w
    ao=1-ao/tw
    FS,FK,FF=[.095,.700,.215],[.096,.338,.238],[.096,.118,.232]; HS,HK2,HF=[.092,.745,-.350],[.098,.372,-.456],[.097,.120,-.430]
    ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
    import scipy.sparse as sp, scipy.sparse.linalg as spl
    N=len(v); I=np.concatenate([t[:,0],t[:,1],t[:,2],t[:,1],t[:,2],t[:,0]]); J=np.concatenate([t[:,1],t[:,2],t[:,0],t[:,0],t[:,1],t[:,2]]); A=sp.coo_matrix((np.ones(len(I)),(I,J)),(N,N)).tocsr(); A.data[:]=1; el=np.linalg.norm(v[I]-v[J],axis=1).mean(); L=sp.diags(np.asarray(A.sum(1)).ravel())-A; A=sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
    # how much each bone moves each point: every bone warms the skin nearest to it and the warmth spreads, so that nothing creases or tears
    def seg(p,a,b): a=np.array(a,float); b=np.array(b,float); ab=b-a; h=np.clip(((p-a)@ab)/(ab@ab),0,1); return np.linalg.norm(p-a-h[:,None]*ab,axis=1)
    D=np.full((N,15),9.); D[:,0]=np.maximum(np.minimum(seg(v,[0,.80,-.40],[0,.79,.16]),seg(v,[0,.70,-.12],[0,.70,.20]))-.085,.012); D[:,1]=np.maximum(seg(v,[0,.95,.275],[0,1.165,.370])-.030,.012); D[:,2]=np.maximum(seg(v,[0,1.238,.532],[0,1.008,.712])-.020,.010)
    for c in range(4):
        fore=c<2; sx=-1 if c%2==0 else 1; a,kp,fp=[np.array(q)*np.array([sx,1,1]) for q in ((FS,FK,FF) if fore else (HS,HK2,HF))]; own=np.where(v[:,0]*sx>-.004,0,9.); hoof=np.array([sx*.097,.045,.268 if fore else -.392])
        up=(a*.55+kp*.45) if fore else np.array([sx*.100,.640,-.330]); D[:,3+3*c]=np.maximum(np.minimum(seg(v,up,kp),9 if fore else seg(v,[sx*.098,.68,-.375],up)+.010)-.012,.006)+own; D[:,4+3*c]=np.maximum(seg(v,kp,fp)-.012,.004)+own; D[:,5+3*c]=np.maximum(seg(v,fp,hoof)-.012,.004)+own
    nb=np.argmin(D,axis=1); dm=D[np.arange(N),nb]; Hh=.42/np.maximum(dm,.008)**2*el*el; M=(L+sp.diags(Hh)).tocsc(); lu=spl.splu(M); W=np.stack([lu.solve(Hh*(nb==b)) for b in range(15)],1); W=np.clip(W,0,1); W/=W.sum(1,keepdims=True)
    for _ in range(5): W=.5*W+.5*(A@W)
    for _ in range(2): ao=.5*ao+.5*(A@ao)
    o=np.argsort(-W,axis=1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=w4.sum(1,keepdims=True)
    q=np.clip(np.round(v/1.5*32767),-32767,32767).astype('<i2'); nq=np.round(n*127).astype('<i1'); wq=np.round(w4*255).astype('<u1'); wq[:,0]=255-wq[:,1:].sum(1); assert N<65536
    raw=struct.pack('<4sII',b'HRS2',N,len(t))+q.tobytes()+nq.tobytes()+o.astype('<u1').tobytes()+wq.tobytes()+np.round(ao*255).astype('<u1').tobytes(); raw+=b'\0'*(len(raw)%2); raw+=t.astype('<u2').tobytes()
    def ray(c,dv,far=.42,n=26):
        c=np.asarray(c,float); dv=np.asarray(dv,float); st=np.linspace(0,far,140); f=np.stack([field(c+dv*x) for x in st],1); k=np.argmax(f>0,axis=1); k=np.where(k==0,len(st)-1,k); lo=st[k-1]; hi=st[k]
        for _ in range(n): m=(lo+hi)/2; q=field(c+dv*m[:,None])<0; lo=np.where(q,m,lo); hi=np.where(q,hi,m)
        return lo
    NA=48; ang=np.arange(NA)/NA*2*np.pi; BZ=np.linspace(-.47,.40,45); bt=[ray([0,.755,z],np.stack([np.cos(ang),np.sin(ang),0*ang],1)) for z in BZ]
    ht=[ray(A0+(big(A1)-A0)*u,np.cos(ang)[:,None]*np.array([1,0,0])+np.sin(ang)[:,None]*ev,.23) for u in np.linspace(0,1,26)]
    cr=[]; NC=26; Pn=[np.array([0,.880,.150])]+[np.array(q) for q in NK[1:]]
    for i in range(NC):
        f=i/(NC-1)*(len(Pn)-1); k=min(len(Pn)-2,int(f)); a,b=Pn[k],Pn[k+1]; c=a+(b-a)*(f-k); tn=b-a; tn/=np.linalg.norm(tn); dv=np.array([[0,tn[2],-tn[1]]]); r=ray(c,dv,.30)[0]; cr.append(list(c+dv[0]*r)+list(dv[0]))
    raw+=np.clip(np.round(np.concatenate([np.array(bt).ravel(),np.array(ht).ravel(),np.array(cr).ravel()])/1.5*32767),-32767,32767).astype('<i2').tobytes(); open(OUT,'wb').write(raw)
    import gzip; print('light',N,len(t),'size',len(raw)//1024,'KB, zipped',len(gzip.compress(raw))//1024,'KB')
    import json; f4=lambda q:[round(float(x),4) for x in q]; json.dump({'A0':f4(A0),'A1':f4(big(A1)),'piv':[0,1.236,.494],'eye':f4(big(hp(.348,.0285,.0588))),'nos':f4(big(hp(.880,.0165,.0500))),'ear':f4(big(hp(-.035,.030,.0320))),'lock':[f4(big(hp(a,b,0))[1:]) for a,b in ((-.045,.030),(-.02,.060),(.12,.083),(.28,.092),(.44,.082))]},open(OUT+'.json','w')); print(open(OUT+'.json').read())
