import io,math,sys
LK=23
from playwright.sync_api import sync_playwright
from PIL import Image
FC=['happy','wink','joy','happy','laugh','happy','joy','content','happy','wink','playful','laugh']; BO=[0,2,10,13,15,19,LK,29,30,37,47,49]; GI=[[50,0],[51,0],[54,0],[57,0],[64,0],[67,0],[53,0],[55,'#8FAE8B'],[60,'#7E4A86'],[52,'#1E7F86'],[62,'#2E3B46'],[58,'#B5476E']]
BG=['#9CCBB4','#F2CE8B','#A9C8E8','#F0B9A6','#C9B8E4','#BFD89A','#F3D9A8','#8FC7CC']
only=sys.argv[1:] 
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=b.new_page(viewport={'width':480,'height':480}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.goto('file:///tmp/av/sp.html'); pg.add_script_tag(path='/tmp/av/toy.js'); pg.add_script_tag(path='/tmp/ar/appk.b.js')
    D=pg.evaluate("""()=>{const c=document.getElementById('c');document.body.style.margin=0;c.style.cssText='position:fixed;left:0;top:0;width:480px;height:480px';window.S9=B.stage(c,{bg:'#F4EEDF',floor:'#E9DFC8'});S9.size(480,480,1);const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
      window.ST0=new Set(S9.sc.children);S9.sc.traverse(o=>{if(o.isMesh)o.visible=false});window.K9={};for(const w of['abu','amy']){K9[w]=B.makeKid(w);S9.sc.add(K9[w].root)}
      return {n:K3.DRESS().looks.length,sky:S9.sc.children.map(x=>x.type)}}"""); print(D)
    pg.wait_for_timeout(800); out=[]
    L=[('k',i) for i in BO]+[('g',i) for i in GI]+[('a',i) for i in range(16)]
    for n,(t,i) in enumerate(L):
        bg=BG[(n*3+n//8)%8]
        if t in 'kg':
            i,hj=(i if t=='g' else (i,0))
            r=pg.evaluate("""([i,bg,hj,fc])=>{S9.sc.background=new B.T.Color(bg);if(S9.sc.fog)S9.sc.fog=null;const [who,W]=K3.DRESS().looks[i];for(const k in K9)K9[k].root.visible=k===who;const K=K9[who];K.wear(hj?{...W,hijabColor:hj}:W);const po=B.look('stand',fc);for(let j=0;j<3;j++)K.set(po,0,.0001);S9.sc.updateMatrixWorld(true);const a=14*Math.PI/180,y=who==='abu'?1.165:1.13;S9.look([Math.sin(a)*1.64,y+.05,Math.cos(a)*1.64],[0,y,0]);S9.draw();return who}""",[i,bg,hj,FC[n%12]])
        else:
            pg.evaluate("""([i,bg])=>{for(const k in K9)K9[k].root.visible=false;if(window.Q)S9.sc.remove(Q);window.Q=toy(TOYS[i]);Q.scale.setScalar(.16);Q.position.y=1.2;S9.sc.add(Q);S9.sc.background=new B.T.Color(bg);S9.sc.updateMatrixWorld(true);const k=TOYS[i],a=.22,t={rabbit:[1.225,1.42],giraffe:[1.20,1.14],bee:[1.195,1.16],penguin:[1.20,1.12],elephant:[1.175,1.28],lion:[1.18,1.24]}[k]||[1.18,1.15];S9.look([Math.sin(a)*t[1],t[0]+.05,Math.cos(a)*t[1]],[0,t[0],0]);S9.draw()}""",[i,bg])
        pg.wait_for_timeout(50); im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); im.save(f'/tmp/av/{n:02d}.png'); out.append(im)
    S=Image.new('RGB',(8*176,5*176))
    for n,im in enumerate(out): S.paste(im.resize((176,176),Image.LANCZOS),((n%8)*176,(n//8)*176))
    
    from PIL import ImageDraw
    V=S.copy(); m=Image.new('L',(176,176),0); ImageDraw.Draw(m).ellipse((4,4,172,172),fill=255); W=Image.new('RGB',V.size,(14,70,52))
    for n in range(40): W.paste(V.crop(((n%8)*176,(n//8)*176,(n%8)*176+176,(n//8)*176+176)),((n%8)*176,(n//8)*176),m)
    W.save('/tmp/av/round.png'); S.save('/tmp/av/sheet.png'); Z=Image.new('RGB',(8*144,5*144)); [Z.paste(im.resize((144,144),Image.LANCZOS),((n%8)*144,(n//8)*144)) for n,im in enumerate(out)]; Z.save('/home/claude/sirat-al-ihsan/quiz/art/faces.webp',quality=82,method=6); print(er[:3]); b.close()
