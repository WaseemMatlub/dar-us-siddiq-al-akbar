from f3 import *
import base64,json
from PIL import ImageDraw
mir=lambda A:(A+A[:,::-1])/2
B=np.load('boyh.npz'); Gk=np.load('girlh.npz'); Rb=B['R']; cb=B['c']; Rg=Gk['R']; cg=Gk['c']
lum=lambda c:c.mean(-1); sat=lambda c:c.max(-1)-c.min(-1); out={}
# --- ears off the boy
AZs=np.arctan2(D[...,0],D[...,2])/rad
ear=(AZ>74)&(AZ<128)&(EL>-42)&(EL<30); ref=nd.gaussian_filter(inpaint(Rb,ear,1500),0); Rb1=np.where(ear,ref,Rb)
def eye(name,R,c):
    p=P[name]; e=p['e']; C=np.array([e[0]*p['sx'],e[1]*p['s']+p['oy'],e[2]*p['s']+p['oz']]); re=e[3]*p['s']; X=warp(D,p)*R[...,None]; M=np.zeros(R.shape,bool)
    for s in(1,-1): d=np.linalg.norm(X-C*[s,1,1],axis=-1); near=(np.abs(X[...,0]*s-C[0])<re*1.22)&(np.abs(X[...,1]-C[1])<re*.95)&(X[...,2]>C[2]); M|=near&(d<re*1.05)&((sat(c)<70)|(lum(c)<74))
    M=nd.binary_closing(M,iterations=3); M=nd.binary_opening(M,iterations=1); M|=M[:,::-1]; M=nd.gaussian_filter(M.astype(float),1.3)>.5; C2=C.copy(); r2=re*MAG*.97; C2[2]=C[2]+(re-r2)*.93; Y=D*R[...,None]; cx=np.abs(Y[...,0])[M]; C2[0]=(cx.min()+cx.max())/2-.0025; C2[1]=(Y[...,1][M].min()+Y[...,1][M].max())/2+.0005; return C2,r2,M
for name,R,c in(('boyh',Rb1,cb),('girlh',Rg,cg)):
    C,re,M=eye(name,R,c); print(name,'eye',C.round(4),'r',round(re,4),'cells',M.sum())
    skin=np.ones_like(M)
    if name=='girlh': skin=(sat(c)>32)|(lum(c)<150); skin&=(AZ<80)&(EL<45)&(EL>-60); skin=nd.binary_opening(nd.binary_fill_holes(skin),iterations=2); skin=nd.binary_erosion(skin,iterations=3,border_value=0)|(nd.binary_erosion(np.roll(skin[:,:-1],82,1),iterations=3)[:, list(np.roll(np.arange(m),-82))+[82]] if False else False)
    if name=='girlh':
        # the seam (azimuth 0) must not be eaten by the erosion
        s2=np.concatenate([skin0:=((sat(c)>32)|(lum(c)<150))&(AZ<80)&(EL<45)&(EL>-60)],1); w=np.concatenate([s2[:,m//2:m],s2[:,:m//2]],1); w=nd.binary_erosion(nd.binary_opening(nd.binary_fill_holes(w),iterations=2),iterations=4); skin=np.concatenate([w[:,m-m//2:],w[:,:m//2],w[:,m-m//2:m-m//2+1]],1); skin&=skin[:,::-1]
    # brows: dark places above the eyes
    br=(lum(c)<118)&(EL>8)&(EL<34)&(AZ<62)&~M; br=nd.binary_dilation(br,iterations=3)&~nd.binary_dilation(M,iterations=4)&(EL>11); br|=br[:,::-1]
    R1=inpaint(R,br,500); 
    # lashes that stand out from the lid: take the thin spikes away, keep the lid
    ring=nd.binary_dilation(M,iterations=5)&~M; md=nd.median_filter(R1,size=5); R1=np.where(ring&(R1>md+.0012),md,R1)
    # the painted eyeball sinks behind the moving one
    R2=inpaint(R1,M,0) if 0 else R1.copy(); dirs=D; X=dirs*R2[...,None]
    for s in(1,-1):
        k=M&(dirs[...,0]*s>0); c0=C*[s,1,1]; b=dirs[k]@c0; R2[k]=np.minimum(R2[k],b+np.sqrt(np.maximum(0,b*b-(c0@c0-(re*.90)**2))))
    R2=mir(R2)
    c9=np.array([0,-.040,.130]); c9/=np.linalg.norm(c9); g9=np.arccos(np.clip(D@c9,-1,1))/rad; R2=R2-.0075*np.exp(-(g9/8.5)**2)
    # a child's cheeks are smooth: soften the folds beside the mouth
    lo=nd.gaussian_filter(R2,5,mode=('nearest','wrap')); q=(AZ>12)&(AZ<62)&(EL<-20)&(EL>-52); q=nd.gaussian_filter(q.astype(float),2.5,mode=('nearest','wrap')); q[M]=0; R2=R2*(1-.42*q)+lo*.42*q; q=(AZ<30)&(EL<-26)&(EL>-46); lo=nd.gaussian_filter(R2,2.2,mode=('nearest','wrap')); q=nd.gaussian_filter(q.astype(float),1.5,mode=('nearest','wrap')); R2=R2*(1-.3*q)+lo*.3*q
    q=(AZ>42)&(AZ<84)&(EL>-26)&(EL<30)&~nd.binary_dilation(M,iterations=2); lo=nd.gaussian_filter(np.where(M,R,R2),4,mode=('nearest','wrap')); q=nd.gaussian_filter(q.astype(float),1.2,mode=('nearest','wrap'))*~nd.binary_dilation(M,iterations=1); R2=R2*(1-.9*q)+lo*.9*q
    out[name]=dict(R=R2,C=C,re=re,M=M,skin=skin,c=c)
b=out['boyh']['R'].copy(); g=out['girlh']; w=nd.gaussian_filter(g['skin'].astype(float),2.5,mode=('nearest','wrap')); w=ss((w-.35)/.6); 
# outside the face the girl's head is the boy's, moved so that both meet at the edge
off=np.where(g['skin'],g['R']-b,np.nan); o2=inpaint(np.nan_to_num(off),~g['skin'],2500); fall=ss(1-nd.distance_transform_edt(~g['skin'])/26); g['R']=np.where(g['skin'],g['R'],b+o2*fall); g['R']=mir(g['R'])
def rim(name):
    """the edge of the upper and lower lid, from the inner to the outer corner, as points in space (his left eye)"""
    q=out[name]; M=q['M']; R=nd.gaussian_filter(np.where(M,np.nan,q['R']),0); H=[]; L=[]; cols=[k for k in range(m//2) if M[:,k].any()]
    for k in cols:
        r=np.where(M[:,k])[0]; H.append((D[r.min()-1,k]*q['R'][r.min()-1,k]).tolist()); L.append((D[r.max()+1,k]*q['R'][r.max()+1,k]).tolist())
    return np.array(H),np.array(L)
J={}
for name,key in(('boyh','m'),('girlh','f')):
    H,L=rim(name); sm=lambda A:nd.gaussian_filter1d(A,1.6,axis=0,mode='nearest'); H=sm(H);L=sm(L); pick=lambda A:[np.array([np.interp(t,np.linspace(0,1,len(A)),A[:,q]) for q in range(3)]).round(4).tolist() for t in np.linspace(0,1,9)]
    R=out[name]['R'][:,:m//2+1]; q=np.clip(np.round((R-.05)/.13*65535),0,65535).astype('<u2'); J[key]=dict(r=base64.b64encode(q.tobytes()).decode(),e=[*out[name]['C'].round(4).tolist(),round(float(out[name]['re']),4)],hi=pick(H),lo=pick(L)); print(key,'hi',J[key]['hi'][::2],'lo',J[key]['lo'][::4])
open('/tmp/k3/faces.js','w').write('/* the shape of the children\'s heads: how far the skin is from the middle, line by line (made by tools/heads3d.py) */\nexport const FACES='+json.dumps(J,separators=(',',':'))+';\n')
import os; print('faces.js',os.path.getsize('/tmp/k3/faces.js')//1024,'KB')
O=Image.new('RGB',(1648,1130))
for k,nme in enumerate(('boyh','girlh')):
    q=out[nme]; O.paste(Image.fromarray(np.clip((q['R']-.07)/.09*255,0,255).astype('uint8')).resize((824,565)).convert('RGB'),(0,565*k)); O.paste(Image.fromarray((q['M']*120+q['skin']*100).astype('uint8')).resize((824,565)).convert('RGB'),(824,565*k))
O.save('f.png')
