"""Every icon of the app, drawn from the logo's own shapes in index.html:  python3 tools/make_icons.py [folder to write previews to]"""
import re, sys, os, io, glob
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); t = open(ROOT + '/index.html', encoding='utf-8').read()
i = t.index('<svg width="0" height="0"'); DEFS = t[i:t.index('</svg>', i) + 6]
use = lambda s: f'<use href="#lg" transform="translate(256 256) scale({s}) translate(-259 -259)"/>'
KIND = {
 'tile':  f'<rect width="512" height="512" rx="116" fill="url(#lg-gr)"/>{use(1.04)}',           # with its own round corners
 'full':  f'<rect width="512" height="512" fill="url(#lg-gr)"/>{use(1.0)}',                        # the phone rounds the corners
 'mask':  f'<rect width="512" height="512" fill="url(#lg-gr)"/>{use(.86)}',                        # may be cut to a circle
 'round': f'<circle cx="256" cy="256" r="256" fill="url(#lg-gr)"/>{use(.9)}',
 'fore':  use(.62) }                                                                                # Android's front layer: the letters alone
R = 'native/android/app/src/main/res/'; JOBS = [('icon-192.png','tile'),('icon-512.png','tile'),('logo-256.png','tile'),('favicon.png','tile'),('apple-touch-icon.png','full'),('icon-maskable-192.png','mask'),('icon-maskable-512.png','mask')]
for f in glob.glob(ROOT + '/' + R + 'mipmap-*/*.png'): f = os.path.relpath(f, ROOT); JOBS.append((f, 'fore' if 'foreground' in f else 'round' if 'round' in f else 'tile'))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1024, 'height': 1024}); art = {}
    for k, v in KIND.items():
        pg.set_content(f'<body style="margin:0;background:transparent">{DEFS}<svg viewBox="0 0 512 512" width="1024" height="1024" style="display:block">{v}</svg>'); art[k] = Image.open(io.BytesIO(pg.screenshot(omit_background=True))).convert('RGBA')
    for f, k in JOBS:
        n = Image.open(ROOT + '/' + f).size[0]; im = art[k].resize((n, n), Image.LANCZOS); im = im.convert('RGB') if f == 'apple-touch-icon.png' else im; im.save(ROOT + '/' + f, optimize=False)
    for f in glob.glob(ROOT + '/' + R + 'drawable*/splash.png'):
        w, h = Image.open(f).size; s = min(w, h) * .5
        pg.set_viewport_size({'width': w, 'height': h}); pg.set_content(f'<body style="margin:0;background:radial-gradient(circle at 50% 50%,#15762B 0,#0E6423 34vmin,#085419 68vmin,#054313 110vmin);height:{h}px">{DEFS}<svg viewBox="0 0 512 512" width="{s}" height="{s}" style="position:absolute;left:{(w-s)/2}px;top:{(h-s)/2}px">{use(1.1)}</svg>'); Image.open(io.BytesIO(pg.screenshot())).convert('RGB').save(f)
    b.close()
if len(sys.argv) > 1: art['tile'].save(sys.argv[1] + '/tile.png'); art['mask'].save(sys.argv[1] + '/mask.png')
print(len(JOBS), 'icons')
