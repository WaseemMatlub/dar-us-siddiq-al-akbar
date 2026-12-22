import uharfbuzz as hb, io, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
B='/tmp/cov/node_modules/@fontsource/'
FN={'amiri':B+'amiri/files/amiri-arabic-700-normal.woff2','ruqaa':B+'aref-ruqaa/files/aref-ruqaa-arabic-400-normal.woff2','nast':B+'noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-400-normal.woff2','gulzar':B+'gulzar/files/gulzar-arabic-400-normal.woff2'}
def path(text,font):
    t=TTFont(FN[font]); t.flavor=None; b=io.BytesIO(); t.save(b); face=hb.Face(b.getvalue()); f=hb.Font(face); buf=hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(f,buf)
    gs=t.getGlyphSet(); names=t.getGlyphOrder(); out=SVGPathPen(gs,ntos=lambda n:str(round(n))); bp=BoundsPen(gs); x=y=0
    for i,p in zip(buf.glyph_infos,buf.glyph_positions):
        assert i.codepoint!=0,(font,text)
        for pen in (out,bp): gs[names[i.codepoint]].draw(TransformPen(pen,(1,0,0,-1,x+p.x_offset,-(y+p.y_offset))))
        x+=p.x_advance; y+=p.y_advance
    a=bp.bounds; return out.getCommands(),(round(a[0])-20,round(a[1])-20,round(a[2]-a[0])+40,round(a[3]-a[1])+40)
T=['السَّلَامُ عَلَيْكُمْ','رَبِّ زِدْنِي عِلْمًا','وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ']
if __name__=='__main__':
    h='<body style="margin:0;background:#0F6249;font:14px sans-serif;color:#fff">'
    for f in FN:
        h+=f'<p style="margin:8px">{f}</p><div style="display:flex;gap:40px;align-items:center;margin:0 20px">'
        for t in T:
            try: d,b=path(t,f); h+=f'<svg height="110" viewBox="{b[0]} {b[1]} {b[2]} {b[3]}" fill="#F3D68F"><path d="{d}"/></svg>'
            except AssertionError as e: h+='missing'
        h+='</div>'
    open('/tmp/orn/c.html','w').write(h)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={'width':1300,'height':640}); pg.goto('file:///tmp/orn/c.html'); pg.screenshot(path='/tmp/orn/c.png')
