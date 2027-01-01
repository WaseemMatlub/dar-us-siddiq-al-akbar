# stills of the prayer poses: prs.py out.png who mz pose[,pose] az[,az] [dist] [midy]
import sys,io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
out,who,mz,poses,az=sys.argv[1:6]; D=float(sys.argv[6]) if len(sys.argv)>6 else 5.1; Y=float(sys.argv[7]) if len(sys.argv)>7 else .47; W,H=560,460
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',str(e)[:300])); pg.goto('file:///tmp/k3/t.html')
    print(pg.evaluate("([who,mz,W,H])=>{const S=window.S=B.stage(document.getElementById('c'));S.size(W,H);window.K=B.makeKid(who);S.sc.add(K.root);S.sc.add(B.matMesh());window.PP=B.prayerPoses?B.prayerPoses(who==='amy',mz):null;window.TL=B.prayer(who==='amy',mz);return [Object.keys(B).join(' ').slice(0,300)]}",[who,mz,W,H]))
    rows=poses.split(','); A=[float(x) for x in az.split(',')]; im=Image.new('RGB',(W*len(A),H*len(rows)))
    for j,k in enumerate(rows):
        for i,a in enumerate(A):
            d=pg.evaluate("([k,a,D,Y])=>{let o;if(k[0]==='@'){const n=k.slice(1);o={...(n[0]==='!'?PP.bad[n.slice(1)]:PP[n]),bare:1}}else if(isNaN(+k)){const q=TL.K.find(x=>x.s===k&&x.e-x.b>.3)||TL.K.find(x=>x.s===k);o={...B.sample(TL,(q.b+q.e)/2),bare:1}}else o={...B.sample(TL,+k),bare:1};for(let n=0;n<8;n++)K.set(o,n/30,1/30);const r=a*Math.PI/180;S.look([Math.sin(r)*D,Y+D*.16,.47+Math.cos(r)*D],[0,Y,.47]);S.draw();return S.r.domElement.toDataURL('image/png')}",[k,a,D,Y])
            im.paste(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB'),(W*i,H*j))
    im.save(out)
