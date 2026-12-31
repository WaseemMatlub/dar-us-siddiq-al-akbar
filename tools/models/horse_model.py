import sys; sys.argv=['x']
exec(open('/home/claude/hw/h1.py').read().split("if __name__")[0])
import scipy.sparse as sp, scipy.sparse.linalg as spl
from PIL import ImageFilter,ImageDraw
ss=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
img_=img; uv=np.array(g.visual.uv,float); im=g.visual.material.baseColorTexture.convert('RGB')
v[:,1]-=v[:,1].min(); v*=1.36/v[:,1].max()
# --- straighten the head and neck
P0=np.array([0,.93,.20]); P1=np.array([0,1.27,.47])
def bend(v,a):
    d=(P1-P0)/np.linalg.norm(P1-P0); u=ss((v-P0)@d/np.linalg.norm(P1-P0)*.95+.02)*(v[:,2]>.05); ang=a*u
    # turn each slice about an upright axis that follows the neck
    q=v.copy(); zc=.24; x,z=v[:,0],v[:,2]-zc; q[:,0]=x*np.cos(ang)-z*np.sin(ang); q[:,2]=x*np.sin(ang)+z*np.cos(ang)+zc; return q
hd=(v[:,2]>.50)&(v[:,1]>1.0)
best=min(np.radians(np.arange(-60,61,2.5)),key=lambda a:(lambda q:abs(q[q[:,2]>q[:,2].max()-.06][:,0].mean())+0*0)(bend(v,a))); print('turn',np.degrees(best)); v=bend(v,best)
# the head may still look a little sideways about its own poll: line up nose and poll
for _ in range(3):
    nose=v[(v[:,2]>v[:,2].max()-.06)&(v[:,1]>.9)].mean(0); pl=v[(v[:,1]>1.16)&(v[:,1]<1.24)&(v[:,2]>.40)&(v[:,2]<.56)]; pc=np.array([(pl[:,0].max()+pl[:,0].min())/2,1.2,pl[:,2].mean()]); a=np.arctan2(nose[0]-pc[0],nose[2]-pc[2]); print('nose',nose.round(3),'poll',pc.round(3),'yaw',round(np.degrees(a),1))
    u=ss((v[:,2]*.72+v[:,1]*.45-.82)/.12)*(v[:,1]>.9); x,z=v[:,0]-pc[0],v[:,2]-pc[2]; c,s=np.cos(a*u),np.sin(a*u); v[:,0],v[:,2]=x*c-z*s+pc[0],x*s+z*c+pc[2]
    u=ss((v[:,1]-.85)/.38)*(v[:,2]>.1); v[:,0]-=pc[0]*u
# --- the body as long as before
rump=np.percentile(v[(v[:,1]>.80)&(v[:,1]<.88)&(np.abs(v[:,0])>.07)][:,2],1); print('rump z',rump); k=(-.505-.12)/(rump-.12); z=v[:,2]; v[:,2]=np.where(z<.12,.12+(z-.12)*k,z)
# --- each leg under its own joints
T={1:[(.02,.262),(.118,.236),(.338,.240),(.70,.215)],0:[(.02,-.402),(.120,-.432),(.372,-.452),(.62,-.372)]}
ft=v[v[:,1]<.05]; zc=(ft[:,2].min()+ft[:,2].max())/2; X=v.copy()
for sx in (1,-1):
    for fr in (1,0):
        own=(v[:,0]*sx>0)&((v[:,2]>-.10)==bool(fr))&(v[:,1]<.86); tail=(v[:,2]<rump*1.0-.02)&(np.abs(v[:,0])<.05); q=v[own&~tail]; ys=[y for y,_ in T[fr]]; D=[]
        for y,zt in T[fr]:
            r=q[(np.abs(q[:,1]-y)<.03)&((np.abs(q[:,2]-(.24 if fr else -.42))<.20))]
            if y>.55: D.append((0,0)) ; continue
            if y>.25: r=r[np.abs(r[:,0])>.045]
            c=((r[:,0].min()+r[:,0].max())/2,(r[:,2].min()+r[:,2].max())/2); D.append((sx*.0965-c[0],zt-c[1]))
        D=np.array(D); print('leg',sx,fr,D.round(3).tolist()); w=ss((.76-v[own,1])/.40); yy=v[own,1]
        ym=ys[:3]; X[own,0]+=w*np.interp(yy,ym,D[:3,0]); X[own,2]+=w*np.interp(yy,ym,D[:3,1])
v=X
# --- the grown tail goes (a moving one takes its place): press it into the rump
zs=np.arange(.30,1.05,.02); side=[]
for y in zs:
    r=v[(np.abs(v[:,1]-y)<.022)&(np.abs(v[:,0])>.066)&(np.abs(v[:,0])<.105)&(v[:,2]<-.25)]; side.append(np.percentile(r[:,2],3) if len(r)>2 else np.nan)
side=np.array(side); ok=~np.isnan(side); side=np.interp(zs,zs[ok],side[ok]); side=np.convolve(np.pad(side,2,'edge'),np.ones(5)/5,'valid'); lim=np.interp(v[:,1],zs,side)+.012
lim=np.where((v[:,1]<.84)&(v[:,1]>.62),np.maximum(lim,-.498),lim)
tl=(np.abs(v[:,0])<np.where(v[:,1]<.84,.10,.075))&(v[:,2]<lim-.004)&(v[:,1]>.30)&(v[:,1]<.965); 
low=(np.abs(v[:,0])<.050)&(v[:,2]<-.40)&(v[:,1]<.70)
v[tl,2]=lim[tl]; v[low]=[0,.80,-.38]
bump=(np.abs(v[:,0])<.06)&(v[:,2]>-.34)&(v[:,2]<-.02)&(v[:,1]<.66)&(v[:,1]>.40)
# --- a plain belly: nothing hangs below the line its two sides make
zz=np.arange(-.36,.14,.02); env=[]
for z0 in zz:
    q=v[(np.abs(v[:,2]-z0)<.03)&(np.abs(v[:,0])>.055)&(np.abs(v[:,0])<.10)&(v[:,1]>.50)&(v[:,1]<.80)]; env.append(np.percentile(q[:,1],10) if len(q)>3 else np.nan)
env=np.array(env); ok=~np.isnan(env); env=np.interp(zz,zz[ok],env[ok]); env=np.convolve(np.pad(env,2,'edge'),np.ones(5)/5,'valid'); tg=np.interp(v[:,2],zz,env)-.004-.10*np.maximum(0,.075-np.abs(v[:,0])); lowb=bump&(v[:,1]<tg-.0005); v[lowb,1]=tg[lowb]; print('belly',lowb.sum())
# --- weld for shape work
k=np.round(v*4000).astype(int); _,wi,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); wv=v[wi]; wt=inv[t]; wt2=wt[(wt[:,0]!=wt[:,1])&(wt[:,1]!=wt[:,2])&(wt[:,0]!=wt[:,2])]
N=len(wv); I=np.concatenate([wt2[:,0],wt2[:,1],wt2[:,2]]);J=np.concatenate([wt2[:,1],wt2[:,2],wt2[:,0]]); A=sp.coo_matrix((np.ones(2*len(I)),(np.concatenate([I,J]),np.concatenate([J,I]))),(N,N)).tocsr(); A.data[:]=1; dg=np.asarray(A.sum(1)).ravel(); el=np.linalg.norm(wv[I]-wv[J],axis=1).mean(); L=sp.diags(dg)-A; Av=sp.diags(1/np.maximum(dg,1))@A
sm=(tl|low|lowb); wsm=np.zeros(N); np.maximum.at(wsm,inv,sm.astype(float)); wsm=np.minimum(1,wsm+.6*(Av@wsm))[:,None]
for _ in range(10): wv=wv*(1-wsm)+(Av@wv)*wsm
# --- bones, the same fifteen as before
FS,FK,FF=[.095,.700,.215],[.096,.338,.238],[.096,.118,.232]; HS,HK2,HF=[.092,.745,-.350],[.098,.372,-.456],[.097,.120,-.430]
def seg(p,a,b): a=np.array(a,float); b=np.array(b,float); ab=b-a; h=np.clip(((p-a)@ab)/(ab@ab),0,1); return np.linalg.norm(p-a-h[:,None]*ab,axis=1)
D=np.full((N,15),9.); D[:,0]=np.maximum(np.minimum(seg(wv,[0,.80,-.40],[0,.79,.16]),seg(wv,[0,.70,-.12],[0,.70,.20]))-.085,.012); D[:,1]=np.maximum(seg(wv,[0,.95,.275],[0,1.165,.370])-.030,.012); D[:,2]=np.maximum(np.minimum(seg(wv,[0,1.238,.532],[0,1.008,.712]),seg(wv,[0,1.238,.51],[0,1.36,.55]))-.020,.010)
for c in range(4):
    fore=c<2; sx=-1 if c%2==0 else 1; a,kp,fp=[np.array(q)*np.array([sx,1,1]) for q in ((FS,FK,FF) if fore else (HS,HK2,HF))]; own=np.where(wv[:,0]*sx>-.004,0,9.); hoof=np.array([sx*.097,.03,.268 if fore else -.392])
    up=(a*.55+kp*.45) if fore else np.array([sx*.100,.640,-.330]); D[:,3+3*c]=np.maximum(np.minimum(seg(wv,up,kp),9 if fore else seg(wv,[sx*.098,.68,-.375],up)+.010)-.012,.006)+own; D[:,4+3*c]=np.maximum(seg(wv,kp,fp)-.012,.004)+own; D[:,5+3*c]=np.maximum(seg(wv,fp,hoof)-.012,.004)+own
nb=np.argmin(D,axis=1); dm=D[np.arange(N),nb]; Hh=.42/np.maximum(dm,.008)**2*.0075**2; lu=spl.splu((L+sp.diags(Hh+1e-9)).tocsc()); W=np.stack([lu.solve(Hh*(nb==b)) for b in range(15)],1); W=np.clip(W,0,1); W/=np.maximum(W.sum(1,keepdims=True),1e-9)
for _ in range(2): W=.5*W+.5*(Av@W)
o=np.argsort(-W,axis=1)[:,:4]; w4=np.take_along_axis(W,o,1); w4/=w4.sum(1,keepdims=True)
fn=np.cross(wv[wt[:,1]]-wv[wt[:,0]],wv[wt[:,2]]-wv[wt[:,0]]); nn=np.zeros_like(wv); [np.add.at(nn,wt[:,k],fn) for k in range(3)]; nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)
v=wv[inv]
keep=~((wt[:,0]==wt[:,1])|(wt[:,1]==wt[:,2])|(wt[:,0]==wt[:,2])); t=t[keep]
# --- the picture: only light and shade and markings; the colour of the coat comes from the game
img=np.array(im.resize((1024,1024),Image.LANCZOS)).astype(float); px=lambda m:img[np.clip((1-uv[m,1])*1023,0,1023).astype(int),np.clip(uv[m,0]*1023,0,1023).astype(int)]
body=(v[:,1]>.65)&(v[:,1]<1.)&(v[:,2]>-.3)&(v[:,2]<.2); base=np.median(px(body),0); print('coat',base)
mk=Image.new('L',(1024,1024)); dr=ImageDraw.Draw(mk)
for f in t[(sm[t]).any(1)]: dr.polygon([(uv[a,0]*1023,(1-uv[a,1])*1023) for a in f],fill=255,outline=255)
m=np.array(mk.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3))).astype(float)[...,None]/255; img=img*(1-m)+base*m
r=(img/base).mean(2); r=np.where(r<1,r,1+(r-1)*.6); tex=Image.fromarray(np.clip(r*.82*255,0,255).astype('uint8')).resize((768,768),Image.LANCZOS); tex.save('horse_tex.webp',quality=82,method=6)
# --- rays for saddle, bridle and mane
M=trimesh.Trimesh(wv,wt2,process=False); 
def ray(c,dv,far=.42):
    dv=np.asarray(dv,float); c=np.repeat(np.asarray(c,float)[None],len(dv),0); loc,ri,ti=M.ray.intersects_location(c,dv,multiple_hits=True); out=np.full(len(dv),np.nan)
    for l,a,b in zip(loc,ri,ti):
        d=np.linalg.norm(l-c[a]); 
        if M.face_normals[b]@dv[a]>0 and d<far and not(d>=out[a]): out[a]=d
    return out
def fill(R):
    R=np.array(R); 
    for i in range(R.shape[0]):
        ok=~np.isnan(R[i]); 
        if ok.sum()<3: R[i]=np.nan; continue
        x=np.arange(R.shape[1]); R[i]=np.interp(x,np.concatenate([x[ok]-R.shape[1],x[ok],x[ok]+R.shape[1]]),np.tile(R[i][ok],3))
    bad=np.isnan(R[:,0]); x=np.arange(len(R)); 
    for j in range(R.shape[1]): R[:,j]=np.interp(x,x[~bad],R[~bad,j])
    return R
NA=48; ang=np.arange(NA)/NA*2*np.pi; BZ=np.linspace(-.47,.40,45); bt=fill([ray([0,.755,z],np.stack([np.cos(ang),np.sin(ang),0*ang],1)) for z in BZ])
A0=np.array([0,1.29,.46]); A1=np.array([0,.9736,.6857]); hd=(A1-A0)/np.linalg.norm(A1-A0); hu=np.array([0,hd[2],-hd[1]])
ht=fill([ray(A0+(A1-A0)*u-hu*.0,np.cos(ang)[:,None]*np.array([1,0,0])+np.sin(ang)[:,None]*hu,.23) for u in np.linspace(0,1,26)])
old=np.frombuffer(b,'<i2',offset=len(b)-2*(45*NA+26*NA+26*6)).astype(float)/32767*1.5; oc=old[71*NA:].reshape(26,6); cr=[]
print('old body',old[:45*NA].reshape(45,NA)[[5,15,25,35]][:,[0,12,24,36]].round(3).tolist()); print('new body',bt[[5,15,25,35]][:,[0,12,24,36]].round(3).tolist()); print('old head',old[45*NA:71*NA].reshape(26,NA)[[2,10,18,24]][:,[0,12,24,36]].round(3).tolist()); print('new head',ht[[2,10,18,24]][:,[0,12,24,36]].round(3).tolist())
rs=[]
for q in oc:
    c=q[:3]-q[3:]*.10; r=ray(c,[q[3:]],.30)[0]; rs.append(r)
rs=np.array(rs); ok=~np.isnan(rs); rs=np.interp(np.arange(26),np.arange(26)[ok],rs[ok]); print('crest',(rs-.10).round(3).tolist())
rs=np.minimum(rs,.118)
for _ in range(4): rs=np.convolve(np.pad(rs,1,'edge'),[.25,.5,.25],'valid')
for q,r in zip(oc,rs): cr.append(list(q[:3]-q[3:]*.10+q[3:]*r)+list(q[3:]))
q=np.clip(np.round(v/1.5*32767),-32767,32767).astype('<i2'); nq=np.round(nn[inv]*127).astype('<i1'); wq=np.round(w4*255).astype('<u1'); wq[:,0]=255-wq[:,1:].sum(1); n2=len(v)
raw=struct.pack('<4sII',b'HRS3',n2,len(t))+q.tobytes()+np.round(np.clip(uv,0,1)*65535).astype('<u2').tobytes()+nq.tobytes()+o[inv].astype('<u1').tobytes()+wq[inv].tobytes(); raw+=b'\0'*(len(raw)%2); raw+=t.astype('<u2').tobytes()+np.clip(np.round(np.concatenate([bt.ravel(),ht.ravel(),np.array(cr).ravel()])/1.5*32767),-32767,32767).astype('<i2').tobytes()
tx=open('horse_tex.webp','rb').read(); raw+=tx; open('horse.bin','wb').write(raw); print('size',len(raw)//1024,'KB','pic',len(tx)//1024,n2,len(t))
# the eye: the darkest spot on the side of the head
g3=np.array(tex).astype(float); h=(v[:,1]>1.10)&(v[:,1]<1.27)&(v[:,2]>.50)&(v[:,2]<.66)&(np.abs(v[:,0])>.035); c9=g3[np.clip((1-uv[h,1])*767,0,767).astype(int),np.clip(uv[h,0]*767,0,767).astype(int)]; e=v[h][np.argsort(c9)[:14]]
for sx in (1,-1): print('eye',sx,np.median(e[e[:,0]*sx>0],0).round(4),len(e[e[:,0]*sx>0]))
bs=[]
for x in (0,.03,.06,.09,.12,.145):
    y=.735+(x/.15)**2*.055; l,_,ti=M.ray.intersects_location([[x,y,.05]],[[0,0,1.]],multiple_hits=True); bs.append([x,round(y,4),round(float(l[:,2].max()),4)] if len(l) else None)
print('breast',bs)
for sg in (1,-1):
    pts=[]
    for th in np.radians(np.arange(0,101,12.5)):
        y=.735+(th/np.radians(100))**1.6*.125; o9=[0,y,.12]; dv=[sg*np.sin(th),0,np.cos(th)]; l,_,ti=M.ray.intersects_location([o9],[dv],multiple_hits=True); d=max(np.linalg.norm(l-o9,axis=1)); pts+= [round(float(sg*np.sin(th)*d),3),round(float(y),3),round(float(.12+np.cos(th)*d),3)]
    print('strap',pts)
for y in (.70,): print('chest',y,wv[(np.abs(wv[:,1]-y)<.015)&(np.abs(wv[:,0])<.02)][:,2].max().round(4))
for y in (.86,.88,.90,.92,.94,.96): print('rump',y,wv[(np.abs(wv[:,1]-y)<.012)&(np.abs(wv[:,0])<.02)][:,2].min().round(4), wv[(np.abs(wv[:,1]-y)<.012)&(np.abs(wv[:,0])>.06)&(np.abs(wv[:,0])<.09)][:,2].min().round(4))
O=Image.new('RGB',(1520,640)); O.paste(img_([ov,v],['#d33','#36a'],2),(0,0)); O.paste(img_([ov,v],['#d33','#36a'],0),(760,0)); O.save('h1.png')
