# the building helpers of old Madinah, shared with Badr and Makkah: kit.js is cut out of world.js
import re
s=open('/tmp/k3/world.js').read(); L=s.split('\n')
def line(start):
    q=[l for l in L if l.startswith(start)]; assert len(q)==1,(start,len(q)); return q[0]
def span(a,b):
    i=s.index(a); j=s.index(b,i); return s[i:j]
imp='\n'.join(l for l in L if l.startswith('import ') and 'birds' not in l and 'rooms' not in l)
top=span('const cl=(x,a=0,b=1)','/* ---- where things are */').replace('const cl=','const cl=',1)
seg=line('const segD=')
pics=span('/* ---- pictures painted once','export {cvs,rnd')
base=span("  const G=new Group(), R=rnd(20)","  /* the land */")
mount=span("  let top=()=>-9; /* mountains */","  mount(2,-104,").replace("let top=()=>-9;","const TOPS=[], top=(x,z)=>{ let m=-9; for(const f of TOPS) m=Math.max(m,f(x,z)); return m };").replace("if(dip) top=(x,z)=>{","TOPS.push((x,z)=>{").replace("lp(at(i+1,j),at(i+1,j+1),w),u) }; const m=new Mesh(g,M.rock);","lp(at(i+1,j),at(i+1,j+1),w),u) }); const m=new Mesh(g,M.rock);").replace("m.receiveShadow=false; G.add(m) };","m.receiveShadow=false; G.add(m); return m };")
far=span("  /* far hills all round","  const MUD=")
build=span("  const MUD=","  /* his Masjid")
rooms=span("  /* a room one can walk into","  const jar=(L,x,z,k=1")
things=span("  const jar=(L,x,z,k=1","  /* the blessed rooms along the east side.")
well=span("{ const x=0,z=0, L=new Lot(M), WG=new Group();","WELLS.forEach(([id,a,b],i)")
ins=span("  /* palms */ const inst1=","  { const PH=4.9,")
tree=span("    const tr=post(0,0,PH,.150,0,.2)","  /* stones, thorn bushes and grass */")
stones=span("{ const s=new IcosahedronGeometry(.26,1)","  /* the animals.") if "{ const s=new IcosahedronGeometry(.26,1)" in s else None
st=line("  /* stones, thorn bushes and grass */"); st2=st[st.index("const s=new IcosahedronGeometry(.26,1)"):]; assert st2.rstrip().endswith('}'); st2=st2.rstrip()[:-1]
tags=span("  const TAGS=[]; { const tag=","    const A='\\u00A0\\uFD42'").replace("const TAGS=[]; { const tag=","const TAGS=[], tag=")
mk=span("  /* a gold star marks each place.","  const sky=")
sky=line("  const sky=")
i=s.index("for(const k in marks){const m=marks[k]"); j=s.index("BD.tick("); tmarks=s[i:j]
i=s.index("for(const [a,b,c,d,g,m=1] of ROOF)"); j=s.index("BE.tick("); troof=s[i:j]
i=s.index("for(const d of DR) if(d.k!==d.open)"); j=s.index("}, doors:DR,"); tdoor=s[i:j]
done=span("done(ids){","\n")
out=f'''/* Made by mkkit.py out of world.js: how houses, walls, mountains, palms, signs and stars are built. Shared by Badr and Makkah. */
{imp}
{top}{seg}
export {{cl,ss,lp,hs,fbm,segD,Lot,rnd,box,post,paint,cvs,clothT}};
/* a path up a mountain: where it goes, and how high it is */
export const climb=(UP,H)=>{{ const UL=UP.slice(1).reduce((q,p,i)=>{{q.push(q[i]+Math.hypot(p[0]-UP[i][0],p[1]-UP[i][1]));return q}},[0]), UT=UL[UL.length-1], at=(x,z)=>{{ let m=1e9,t=0,px=0,pz=0; for(let i=0;i<UP.length-1;i++){{ const [a,b]=UP[i],[c,d]=UP[i+1],p=c-a,q=d-b,k=cl(((x-a)*p+(z-b)*q)/(p*p+q*q)),u=a+p*k,w=b+q*k,e=Math.hypot(x-u,z-w); if(e<m){{m=e;t=(UL[i]+(UL[i+1]-UL[i])*k)/UT;px=u;pz=w}} }} return [m,t,px,pz] }}, h=t=>H*ss((t-.06)/.84), pt=t=>{{ const w=t*UT; let i=0; while(i<UP.length-2&&w>UL[i+1]) i++; const k=(w-UL[i])/(UL[i+1]-UL[i]); return [lp(UP[i][0],UP[i+1][0],k),lp(UP[i][1],UP[i+1][1],k)] }}; const X=UP.map(p=>p[0]),Z=UP.map(p=>p[1]), bb=[Math.min(...X)-7,Math.max(...X)+7,Math.min(...Z)-7,Math.max(...Z)+7]; return {{UP,at,h,pt,H,bb,in:(x,z)=>x>bb[0]&&x<bb[1]&&z>bb[2]&&z<bb[3]}} }};
{pics}
/* x, z: where; yaw: the way one walks through it */
export function gateAt({{G,M,C,height,tag,gates}},x,z,yaw,label,to){{ const L=new Lot(M), y=height(x,z), c=Math.cos(yaw), s=Math.sin(yaw), g=new Group(), P=(w,h,d,X,Y,Z,col,m='rock')=>L.add(m,box(w,h,d,X,Y,Z,1.4),col); for(const e of[-1,1]){{ for(let i=0;i<6;i++) P(.56+.05*hs(i,e+3),.40,.56+.05*hs(i,e),e*1.25+.02*(hs(i,9)-.5),.18+i*.39,0,['#B39B7C','#A58C6E','#BFA98B'][i%3]); P(.68,.14,.68,e*1.25,2.44,0,'#9A8163') }} L.add('plain',box(3.4,.22,.34,0,2.60,0),'#8A6442'); L.add('plain',box(3.7,.10,.46,0,2.76,0),'#75533A'); for(const e of[-1,1]){{ const q=new PlaneGeometry(.34,2.3,8,8),p=q.attributes.position; for(let i=0;i<p.count;i++) p.setZ(i,.05*Math.sin(p.getX(i)*38)); q.computeVertexNormals(); q.translate(e*.80,1.36,0); L.add('c2',q,'#FFFFFF') }} const st=new PlaneGeometry(2.1,1.5); st.rotateX(-Math.PI/2); st.translate(0,.02,0); L.add('plain',st,'#E9D9B4'); L.build(g); g.position.set(x,y,z); g.rotation.y=yaw; G.add(g); for(const e of[-1,1]){{ const X=x+e*1.25*c,Z=z-e*1.25*s; C.push([X-.32,X+.32,Z-.32,Z+.32,2.4]) }} tag(label,'',x,y+3.25,z); gates.push({{x,z,to}}) }}
export function kit(buf,FK,height,PLACES,zone){{
{base}
{mount}{far}{build}{rooms}{things}
  /* a well of stone */ const wells=W=>{well}W.forEach(([id,a,b],i)=>{{ const g=i?WG.clone():WG; g.position.set(a,height(a,b),b); g.rotation.y=i*.9; G.add(g); C.push([a-.86,a+.86,b-.86,b+.86,1]) }}) }};
{ins}
  const PH=4.9, palms=P=>{{
{tree.rstrip()}
  const scatter=(st,bu,gr)=>{{ {st2} }};
{tags}
{mk}{sky}
  /* the land itself: how big, and what colour where */ const land=(W,N,cx,cz,tint,low)=>{{ const g=new PlaneGeometry(W,W,N,N); g.rotateX(-Math.PI/2); g.translate(cx,0,cz); const p=g.attributes.position,A=new Float32Array(p.count*3),u=g.attributes.uv,c=new Color(); for(let i=0;i<p.count;i++){{ const x=p.getX(i),z=p.getZ(i),h=height(x,z); p.setY(i,low&&low(x,z)?h-.45:h); u.setXY(i,x/2.6,z/2.6); tint(c,x,z,h); A[i*3]=c.r;A[i*3+1]=c.g;A[i*3+2]=c.b }} g.setAttribute('color',new BufferAttribute(A,3)); g.computeVertexNormals(); const m=new Mesh(g,M.sand); m.receiveShadow=true; G.add(m) }};
  /* a stone, and a path up between the rocks with a cave at its end */ const rockAt=(L,x,y,z,r,sx,sy,sz,col,sd)=>{{ const k=new IcosahedronGeometry(r,2),p=k.attributes.position; for(let i=0;i<p.count;i++){{ const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),w=1+.20*Math.sin(X*2.6/r+sd)+.14*Math.cos(Y*3.3/r+Z*2.2/r+sd*2); p.setXYZ(i,X*w*sx,Y*w*sy,Z*w*sz) }} k.computeVertexNormals(); k.translate(x,y,z); L.add('rock',k,col) }};
  const way=(U,cave,cols=['#9A7860','#8C6B56','#A98869'],sand=['#CDB084','#A98A66'])=>{{ const P=[],K=[],I=[],U9=[],n=90,m=12,a=new Color(sand[0]),b=new Color(sand[1]),c=new Color(); for(let i=0;i<=n;i++){{ const t=i/n,[x,z]=U.pt(t),[x1,z1]=U.pt(Math.max(0,t-.03)),[x2,z2]=U.pt(Math.min(1,t+.03)),l=Math.hypot(x2-x1,z2-z1)||1,ux=-(z2-z1)/l,uz=(x2-x1)/l; for(let j=0;j<=m;j++){{ const o=(j/m-.5)*6.4, X=x+ux*o, Z=z+uz*o, ed=ss((Math.abs(o)-2.2)/1.0); P.push(X,height(X,Z)+.02-(i<3?.12*(3-i)/3:0)+ed*.25*fbm(X*.9,Z*.9,2),Z); c.copy(a).lerp(b,cl(.9*ed+.5*fbm(X*.6,Z*.6,3)-.1)); K.push(c.r,c.g,c.b); U9.push(X/2.6,Z/2.6); if(i<n&&j<m){{const q=i*(m+1)+j;I.push(q,q+1,q+m+1,q+1,q+m+2,q+m+1)}} }} }} const g=new BufferGeometry(); g.setAttribute('position',new BufferAttribute(new Float32Array(P),3)); g.setAttribute('color',new BufferAttribute(new Float32Array(K),3)); g.setAttribute('uv',new BufferAttribute(new Float32Array(U9),2)); g.setIndex(I); g.computeVertexNormals(); M.sand.side=DoubleSide; const q=new Mesh(g,M.sand); q.receiveShadow=true; G.add(q);
    const L=new Lot(M), N=Math.round(U.UP.length*6); for(let i=0;i<N;i++){{ const t=(i+.5)/N,[x,z]=U.pt(t),[x2,z2]=U.pt(Math.min(1,t+.03)),l=Math.hypot(x2-x,z2-z)||1,sg=i%2?1:-1,o=sg*(2.5+.5*hs(i,2)); if(t>.965) continue; const X=x-(z2-z)/l*o,Z=z+(x2-x)/l*o; rockAt(L,X,height(X,Z)+.12,Z,.30+.42*hs(i,5),1.1,.8,1,cols[i%3],i) }}
    if(cave){{ const [cx,cz,yaw]=cave, y=U.h(1), C9=Math.cos(yaw),S9=Math.sin(yaw), at=(x,z)=>[cx+x*C9+z*S9,cz-x*S9+z*C9]; const inr=new SphereGeometry(1,20,14); inr.scale(1.45,1.75,1.9); inr.translate(0,y+.35,-.35); inr.rotateY(yaw); inr.translate(cx,0,cz); G.add(new Mesh(inr,new MeshBasicMaterial({{color:'#2C2119',side:BackSide}}))); for(const [x,yy,z,r,a,b,c,sd] of[[-1.75,.45,.35,.95,.8,1.25,1,1],[1.8,.4,.3,.95,.85,1.2,1,2],[-1.35,1.85,.15,.85,1,.8,1,3],[1.3,1.9,.1,.9,1,.8,1,4],[0,2.35,.05,1.05,1.35,.62,1,5],[-2.6,1.3,-.4,1.3,1,1.2,1.1,6],[2.7,1.4,-.5,1.35,1,1.2,1.1,7],[0,3.3,-.8,1.7,1.6,.8,1,8],[-2.7,.1,1.5,.6,1,.9,1,9],[2.6,.05,1.6,.55,1,.9,1,10]]){{ const [X,Z]=at(x,z); rockAt(L,X,y+yy,Z,r,a,b,c,cols[sd%3],sd) }} }} L.build(G) }};
  /* the mountain keeps away from the path */ const clear=(...Us)=>(x,z,y)=>{{ for(const [U,cave] of Us){{ if(!U.in(x,z)) continue; if(cave&&Math.hypot(x-cave[0]+Math.sin(cave[2])*2.2,z-cave[1]+Math.cos(cave[2])*2.2)<3.4) return Math.min(y,U.h(1)-.7); const [d,t]=U.at(x,z); if(d<5.4) return lp(Math.min(y,U.h(t)-.7),Math.max(y,U.h(t)+1.2),ss((d-2.3)/2.7)) }} return y }};
  /* a gateway to another land: two posts of stone, a beam, and a cloth that hangs in it */ const gates=[], gate=(x,z,yaw,label,to='madinah')=>{{ gateAt({{G,M,C,height,tag,gates}},x,z,yaw,label,to) }};
  const ticks=(t,x,z,eye,dt)=>{{ {tmarks}{troof}{tdoor}}};
  return {{G,R,C,F9,M,wall,mount,house,run,shade,floor,mat,hang,room,DR,HOMES,LOOK,jar,cup,bed,pillow,skin,mill,basket,bread,shelf,wells,inst,inst1,palms,scatter,tag,TAGS,marks,sky,land,rockAt,way,clear,top,TOPS,ticks,gate,gates,MUD,WOOD,TRK,REED,DARK,{done.strip().rstrip(',')} }} }}
'''
open('/tmp/k3/kit.js','w').write(out); print(len(out))
