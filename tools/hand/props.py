import base64,sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    B=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
    for n in sys.argv[1:]:
        g=B.new_page(); g.set_default_timeout(200000); g.on('pageerror',lambda e:print('ERR',n,str(e)[:300])); g.add_script_tag(path='/tmp/hand/p.b.js')
        try: d=g.evaluate('n=>PP.prop(n)',n); Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).resize((450,450),Image.LANCZOS).save(f'/tmp/hand/p_{n}.png')
        except Exception as e: print(n,str(e)[:200])
        print(n,str(g.evaluate('window.KK'))[:900]) if n=='imamah' else 0
        g.close()
    B.close()
