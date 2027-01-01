"""The small pictures on the dressing page: every outfit, hat and haircut, photographed from the 3D children themselves.
Needs appk.b.js (app.js bundled as K3) and sp.b.js (buddy.js bundled as B) beside sp.html. Usage: thumbs.py folder-with-bundles out-folder"""
import sys,io,math
from playwright.sync_api import sync_playwright
from PIL import Image
src,out=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=b.new_page(viewport={'width':480,'height':640}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200])); pg.goto(f'file://{src}/sp.html'); pg.add_script_tag(path='/tmp/ar/appk.b.js')
    D=pg.evaluate("""()=>{const c=document.getElementById('c');c.style.cssText='position:fixed;left:0;top:0;width:480px;height:640px';window.S9=B.stage(c,{bg:'#F4EEDF',floor:'#E9DFC8'});S9.size(480,640,1);window.K9={};for(const w of['abu','amy']){K9[w]=B.makeKid(w);S9.sc.add(K9[w].root);K9[w].wear(w==='abu'?{hat:'bald'}:{});K9[w].set(B.ACT.idle.f(0),0,.016);S9.sc.updateMatrixWorld(true);const x=new B.THREE.Box3();K9[w].root.traverse(q=>{if(q.isMesh&&q.visible)x.expandByObject(q)});K9[w].top=x.max.y}return K3.DRESS()}""")
    def sheet(L,name,w,h,head):
        n=D['cols']; R=math.ceil(len(L)/n); S=Image.new('RGB',(n*w,R*h),'#F4EEDF')
        for i,(who,W) in enumerate(L):
            pg.evaluate("""([who,W,head])=>{for(const k in K9)K9[k].root.visible=k===who;const K=K9[who];K.wear(W);for(let i=0;i<3;i++)K.set(B.ACT.idle.f(0),0,.016);S9.sc.updateMatrixWorld(true);const H=K.top;if(head){const long=['limmah','jummah','plaits','ears','lobes'].includes(W.hair)&&W.hat==='none',a=(long?62:38)*Math.PI/180,y=H-.185+(W.hat!=='none'?.055:0);S9.look([Math.sin(a)*1.36,y+.10,Math.cos(a)*1.36],[0,y,0])}else{const a=24*Math.PI/180,y=H*.535;S9.look([Math.sin(a)*3.35,y+.18,Math.cos(a)*3.35],[0,y,0])}S9.draw()}""",[who,W,head]); pg.wait_for_timeout(40)
            im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB')
            if head: im=im.crop((0,80,480,560)) 
            S.paste(im.resize((w,h),Image.LANCZOS),((i%n)*w,(i//n)*h))
        S.save(f'{out}/{name}.webp',quality=82); S.save(f'/tmp/ar/dress-{name}.png'); print(name,len(L),S.size)
    sheet(D['looks'],'l',168,224,0); sheet(D['heads'],'h',168,168,1); print(er[:3]); b.close()
