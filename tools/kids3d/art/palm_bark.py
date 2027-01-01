"""bark of a date palm: the stubs of old fronds climb the trunk in a spiral, each one standing out over the next, with brown fibre between"""
import numpy as np
from PIL import Image
S=640; COL=4; ROW=8; rs=np.random.RandomState(7)
Y,X=np.mgrid[0:S,0:S]; X=(X+.5)/S*COL; Y=(1-(Y+.5)/S)*ROW           # X in scars, Y upward in rows
def noise(fx,fy,seed):
    r=np.random.RandomState(seed); g=r.rand(fy,fx); x=X/COL*fx; y=Y/ROW*fy; i=np.floor(x).astype(int); j=np.floor(y).astype(int); u=x-i; v=y-j; u=u*u*(3-2*u); v=v*v*(3-2*v); G=lambda a,b:g[b%fy,a%fx]
    return (G(i,j)*(1-u)+G(i+1,j)*u)*(1-v)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*v
warp=(noise(8,16,1)-.5)*.14+(noise(40,40,11)-.5)*.07+(noise(120,90,12)-.5)*.035; wy=(noise(8,16,2)-.5)*.20+(noise(48,24,13)-.5)*.16+(noise(160,60,14)-.5)*.10
H=np.zeros((S,S)); top=np.zeros((S,S)); tone=np.zeros((S,S)); ins=np.zeros((S,S)); U=np.zeros((S,S)); V=np.zeros((S,S))
R=rs.rand(ROW,COL,4); LN=1.85
k0=np.floor(Y).astype(int)
for dk in range(-3,1):
    k=k0+dk; off=(k%2)*.5; x=X+warp-off; c0=np.round(x).astype(int)
    for dc in(-1,0,1):
        c=c0+dc; r=R[k%ROW,c%COL]; a=x-c+(r[...,0]-.5)*.10; b=(Y+wy-k-(r[...,1]-.5)*.22)/LN        # b 0 at the base, 1 at the cut
        cut=.93+.07*r[...,2]-.22*a*a*2; w=.56*(1-np.clip(b,0,1)**1.5*.60)*(.9+.2*r[...,2])
        on=(b>-.02)&(b<cut)&(np.abs(a)<w); rim=np.clip((w-np.abs(a))/.07,0,1); rim=rim*rim*(3-2*rim); up=np.clip((cut-b)/.035,0,1)
        h=(.16+.84*np.clip(b,0,1)**.85)*(.35+.65*rim)*(.35+.65*up)*(1-.25*np.abs(a)); h=np.where(on,h,0); m=h>H
        H=np.where(m,h,H); top=np.where(m,np.clip((b-(cut-.13))/.03,0,1),top); tone=np.where(m,r[...,3],tone); ins=np.where(m,rim,ins); U=np.where(m,a,U); V=np.where(m,b,V)
fib=np.random.RandomState(3).rand(S); fib=(fib+np.roll(fib,1)+np.roll(fib,2))/3
st=noise(260,20,5)*.5+noise(130,10,6)*.3+noise(40,16,9)*.2; st=np.clip((st-.5)*1.7+.5,0,1); fine=noise(220,220,8)*.6+noise(90,90,10)*.4; crack=np.clip((noise(150,9,15)-.70)/.10,0,1)*np.clip((noise(20,20,16)-.35)/.2,0,1)
web=np.abs(np.sin((X*3.1+Y*.9+.5*noise(16,16,17))*np.pi*4))*np.abs(np.sin((X*3.1-Y*.9+.5*noise(16,16,18))*np.pi*4)); H2=H+.10*(st-.5)*(H>.05)+.05*(fine-.5)-.10*crack*(H>.05)+.06*web*(H<=.12)
# colours
def C(h): return np.array([int(h[i:i+2],16) for i in(1,3,5)])/255
body=(C('#85705A')[None,None]*(1-.5*noise(12,12,19)[...,None])+C('#7A5C41')[None,None]*(.5*noise(12,12,19)[...,None]))*(.74+.48*tone[...,None])*(.70+.60*st[...,None])*(1-.5*crack[...,None])*(.80+.35*np.clip(V,0,1)[...,None]); cutc=C('#A8967C')[None,None]*(.55+.75*fine[...,None]); gap=C('#6A4A30')[None,None]*(.35+1.0*web[...,None]*(.5+st[...,None]))
col=body*(1-(.72*top)[...,None])+cutc*(.72*top)[...,None]; g=1-np.clip(H/.22,0,1); col=col*(1-g[...,None])+gap*g[...,None]
# the shade that each stub throws on the one above its edge
sh=np.zeros((S,S))
for d in range(2,26,3): sh=np.maximum(sh,np.clip((np.roll(H,-d,0)-H)*1.5-.02*d,0,1))   # from the stub just below
ao=np.zeros((S,S)); 
for d in(4,9,16):
    for ax in(0,1):
        for s in(-1,1): ao+=np.clip(np.roll(H,s*d,ax)-H,0,1)/12
lit=(1-.55*sh)*(1-1.5*np.clip(ao,0,.5)); col=np.clip(col*lit[...,None]*1.22,0,1)
Image.fromarray((col*255).astype('uint8')).save('/home/claude/tex/palm/trunk.png')
gy=(np.roll(H2,1,0)-np.roll(H2,-1,0)); gx=(np.roll(H2,-1,1)-np.roll(H2,1,1)); k=5.2
n=np.dstack([-gx*k,-gy*k,np.ones((S,S))]); 
n=n/np.linalg.norm(n,axis=2,keepdims=True); Image.fromarray(((n*.5+.5)*255).astype('uint8')).save('/home/claude/tex/palm/trunkn.png')
for a in('trunk','trunkn'): Image.open(f'/home/claude/tex/palm/{a}.png').resize((512,512),Image.LANCZOS).save(f'/home/claude/tex/palm/{a}.webp',quality=78 if a=='trunk' else 86)
T=Image.open('/home/claude/tex/palm/trunk.png'); W=Image.new('RGB',(S*2+10,S)); W.paste(T,(0,0)); W.paste(Image.open('/home/claude/tex/palm/trunkn.png'),(S+10,0)); W.save('/home/claude/tex/palm/t.png')
np.save('/home/claude/tex/palm/H.npy',H)
# ---- the same trunk trimmed and worn smooth by hands and years, as a pillar: the scars are still there, but shallow and soft
def blur(A,n):
    for _ in range(n): A=(A+np.roll(A,1,0)+np.roll(A,-1,0)+np.roll(A,1,1)+np.roll(A,-1,1))/5
    return A
edge=blur(np.clip(1-ins,0,1)*(H>.05)+(H<=.12)*1.0,9); lip=blur(top,7); Hs=blur(H,26); scar=np.clip(edge,0,1)
long=noise(64,4,21)*.5+noise(150,7,22)*.5; w=C('#9A7D60')[None,None]*(.5*long+.25*noise(6,10,23)+.62)[...,None]*(.90+.18*blur(tone,10)[...,None])*(.88+.24*st[...,None])
w=w*(1-.34*scar[...,None])*(1+.13*lip[...,None])*(1-.35*crack[...,None]); w=np.clip(w*1.10,0,1); Image.fromarray((w*255).astype('uint8')).save('/home/claude/tex/palm/trunkw.png')
H3=.22*Hs-.10*scar+.05*(st-.5)+.02*(fine-.5)-.07*crack; gy=(np.roll(H3,1,0)-np.roll(H3,-1,0)); gx=(np.roll(H3,-1,1)-np.roll(H3,1,1)); n=np.dstack([-gx*k,-gy*k,np.ones((S,S))]); n=n/np.linalg.norm(n,axis=2,keepdims=True); Image.fromarray(((n*.5+.5)*255).astype('uint8')).save('/home/claude/tex/palm/trunkwn.png')
for a in('trunkw','trunkwn'): Image.open(f'/home/claude/tex/palm/{a}.png').resize((512,512),Image.LANCZOS).save(f'/home/claude/tex/palm/{a}.webp',quality=80)
W=Image.new('RGB',(S*2+10,S)); W.paste(Image.open('/home/claude/tex/palm/trunkw.png'),(0,0)); W.paste(Image.open('/home/claude/tex/palm/trunkwn.png'),(S+10,0)); W.save('/home/claude/tex/palm/t.png')
