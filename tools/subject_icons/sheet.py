import json,base64,sys
from playwright.sync_api import sync_playwright
I=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'icons.json'))); O=['aqeedah','fiqh','tilawah','halal','family','doubts','seerah','quran','tazkiyah','sahabah','duas','adab']
u=lambda s:'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()
h='<body style="margin:0;background:#fff;font:600 15px Inter,sans-serif;padding:20px;width:1040px"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px">'+''.join(f'<div style="display:flex;align-items:flex-end;gap:12px"><img src="{u(I[k])}" style="width:150px;height:150px;border-radius:34px"><img src="{u(I[k])}" style="width:64px;height:64px;border-radius:17px"></div>' for k in O)+'</div></body>'
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1080,'height':560},device_scale_factor=1.8); g.set_content(h); g.wait_for_timeout(400); g.screenshot(path='sheet.png'); b.close()
from PIL import Image
im=Image.open('sheet.png').convert('RGB'); im.save('sheet.jpg',quality=88); print(im.size)
