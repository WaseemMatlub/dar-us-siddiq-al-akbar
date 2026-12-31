import base64,sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
b=base64.b64encode(open('/tmp/hand/pk/package/dist/profiles/generic-hand/right.glb','rb').read()).decode()
SZ={'palmR':(1000,1000),'palmL':(1000,1000)}
with sync_playwright() as p:
    B=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']); g=B.new_page(); g.set_default_timeout(280000); g.on('pageerror',lambda e:print('ERR',str(e)[:300])); g.on('console',lambda m:print(m.text[:300]) if m.type=='error' or 'INFO' in m.text else None); g.add_script_tag(path='/tmp/hand/h.b.js'); g.evaluate('b=>HH.init(b)',b)
    for n in sys.argv[1:]:
        w,h=SZ.get(n,(1800,1000)); d=g.evaluate('v=>HH.pic(...v)',[n,w,h]); Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).resize((w//2,h//2),Image.LANCZOS).save(f'/tmp/hand/{n}.png')
    B.close()
