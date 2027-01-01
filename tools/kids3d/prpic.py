# still pictures of each position, for the written guide and for phones without 3D
import io,base64,os
from playwright.sync_api import sync_playwright
from PIL import Image
O='/home/claude/sirat-al-ihsan/data/art/pray'; os.makedirs(O,exist_ok=True); W,H=960,640
C=dict(takbir=(.45,.74,.05,1.76),fold=(.45,.74,.05,1.76),ruku=(1.36,.54,.18,1.38),stand=(1.05,.74,.05,1.76),sujud=(1.30,.25,.50,1.04),sit=(1.0,.48,.26,1.26),shah=(.42,.48,.24,1.26),right=(.42,.48,.24,1.26)); t=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for who in('abu','amy'):
        for mz in 'hmsb':
            pg=b.new_page(); pg.goto('file:///tmp/k3/t.html')
            pg.evaluate("([who,mz,W,H])=>{const S=window.S=B.stage(document.getElementById('c'));S.size(W,H,1);window.K=B.makeKid(who);S.sc.add(K.root);S.sc.add(B.matMesh());window.PP=B.prayerPoses(who==='amy',mz)}",[who,mz,W,H])
            for k,(a,y,z,v) in C.items():
                n='last' if k=='sit' and mz=='m' else k
                d=pg.evaluate("([n,a,y,z,v])=>{const o={...PP[n],bare:1};for(let i=0;i<8;i++)K.set(o,i/30,1/30);const D=v/.4617;S.look([Math.sin(a)*D,y+D*.13,z+Math.cos(a)*D],[0,y,z]);S.sc.fog.near=D+1.2;S.sc.fog.far=D+6;S.draw();return S.r.domElement.toDataURL('image/png')}",[n,a,y,z,v])
                f=f"{O}/{mz}{'f' if who=='amy' else 'm'}-{k}.webp"; Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').resize((600,400),Image.LANCZOS).save(f,quality=74,method=6); t+=os.path.getsize(f)
            pg.close()
print(t//1024,'KB')
S=Image.new('RGB',(8*200,4*134))
for r,q in enumerate(('hm','hf','mm','sf')):
    for c,k in enumerate(C): S.paste(Image.open(f'{O}/{q}-{k}.webp').resize((200,133)),(c*200,r*134))
S.save('/tmp/ar/q.png')
