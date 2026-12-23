"""Builds the small "Honor" font of honorific signs from Scheherazade New 4.500 (SIL Open Font License).
The signs are the font's own. Only "hafizahu Allah" is not in it, so that one is set from the font's own letters.
Each sign is sized to stand inside a normal line of text.   python3 tools/honor_font.py ScheherazadeNew-Regular.ttf honor.woff2"""
# "حفظه الله" in the same setting as the font's own "رحمه الله": its word "الله" above, the letters of "حفظه" below
import uharfbuzz as hb, glob, copy
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
import sys
F=sys.argv[1]; OUT=sys.argv[2]
t=TTFont(F); gs=t.getGlyphSet(); cm=t.getBestCmap()
def contours(name):
    p=DecomposingRecordingPen(gs); gs[name].draw(p); out=[]; cur=[]
    for op,a in p.value:
        cur.append((op,a))
        if op in('closePath','endPath'): out.append(cur); cur=[]
    return out
def bounds(cs):
    b=BoundsPen(None)
    for c in cs:
        for op,a in c: getattr(b,op)(*a)
    return b.bounds
from shapely.geometry import Polygon,MultiPolygon
from shapely.ops import unary_union
from shapely import affinity
def flat(cs,n=14):
    P=[]
    for c in cs:
        pts=[]; cur=None
        for op,a in c:
            if op=='moveTo': cur=a[0]; pts=[cur]
            elif op=='lineTo': cur=a[0]; pts.append(cur)
            elif op=='qCurveTo':
                off=list(a[:-1]); end=a[-1]; p0=cur
                if end is None: raise SystemExit('closed curve')
                for i,o in enumerate(off):
                    e=end if i==len(off)-1 else ((o[0]+off[i+1][0])/2,(o[1]+off[i+1][1])/2)
                    for k in range(1,n+1):
                        u=k/n; pts.append(((1-u)**2*p0[0]+2*u*(1-u)*o[0]+u*u*e[0],(1-u)**2*p0[1]+2*u*(1-u)*o[1]+u*u*e[1]))
                    p0=e
                cur=end
        P.append(pts)
    # fill rule: nonzero; use the direction of each contour to tell holes from bodies
    area=lambda q:sum(q[i][0]*q[(i+1)%len(q)][1]-q[(i+1)%len(q)][0]*q[i][1] for i in range(len(q)))/2
    solid=[Polygon(q).buffer(0) for q in P if area(q)<0]; hole=[Polygon(q).buffer(0) for q in P if area(q)>0]
    s=unary_union(solid); return s.difference(unary_union(hole)) if hole else s
def word(w,f,feat={}):
    fc=hb.Face(open(f,'rb').read()); fo=hb.Font(fc); T=TTFont(f); G=T.getGlyphSet(); bf=hb.Buffer(); bf.add_str(w); bf.guess_segment_properties(); hb.shape(fo,bf,feat); x=0; out=[]
    for i,p in zip(bf.glyph_infos,bf.glyph_positions):
        pen=DecomposingRecordingPen(G); G[T.getGlyphName(i.codepoint)].draw(TransformPen(pen,(1,0,0,1,x+p.x_offset,p.y_offset))) ; cs=[]; cur=[]
        for op,a in pen.value:
            cur.append((op,a))
            if op=='closePath': cs.append(cur); cur=[]
        out.append(flat(cs)); x+=p.x_advance
    return out
def topen(geom,pen,tol=1.2):
    g=geom.simplify(tol)
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        for r,ccw in [(p.exterior,False)]+[(h,True) for h in p.interiors]:
            c=list(r.coords)[:-1]; a=sum(c[i][0]*c[(i+1)%len(c)][1]-c[(i+1)%len(c)][0]*c[i][1] for i in range(len(c)))
            if (a>0)!=ccw: c=c[::-1]
            pen.moveTo((round(c[0][0]),round(c[0][1]))); [pen.lineTo((round(x),round(y))) for x,y in c[1:]]; pen.closePath()
def hifzahu():
    L=contours(cm[0xFD40]); top=affinity.translate(flat([L[i] for i in (2,8,9,10,11)]),330,300)
    s=.455; W=word('حَفِظَهُ',F); g=[affinity.scale(x,s,s,origin=(0,0)) for x in W]; big=max(x.area for x in g)
    u=unary_union([x.buffer(17 if x.area>big*.3 else 8,quad_segs=8) for x in g]); u=affinity.translate(u,150-u.bounds[0],-150-u.bounds[1])
    return unary_union([u,top])
def build(out):
    from fontTools import subset
    from fontTools.ttLib.tables._g_l_y_f import Glyph
    f=TTFont(F); keep=[0x20,0xFDFA,0xFD40,0xFD41,0xFD42,0xFD43,0xFD44,0xFD45,0xFD47,0xFD48,0xFD49,0xFD4A,0xFD4B,0xFD4D,0xFD4F,0xFD90,0xFD91,0xFBC6,0xFBC7,0xFDFB,0xFDFE,0xFDFF]
    o=subset.Options(); o.layout_features=[]; o.hinting=False; o.name_IDs=[1,2,13,14]; o.notdef_outline=False; o.drop_tables+=['GSUB','GPOS','GDEF','Silf','Glat','Gloc','Feat','Sill']; z=subset.Subsetter(o); z.populate(unicodes=keep); z.subset(f)
    g=hifzahu(); pen=TTGlyphPen(None); topen(g,pen); gl=pen.glyph(); f['glyf']['hifzahu']=gl; w=round(g.bounds[2])+150; f['hmtx']['hifzahu']=(w,round(g.bounds[0])); f.setGlyphOrder(f.getGlyphOrder() if 'hifzahu' in f.getGlyphOrder() else f.getGlyphOrder()+['hifzahu'])
    for t in f['cmap'].tables: t.cmap[0xFBCC]='hifzahu'
    for r in f['name'].names:
        if r.nameID==1: r.string='Honor'
    f['maxp'].numGlyphs=len(f.getGlyphOrder()); f.flavor='woff2'; f.save(out)
    return f
def fit(f, tall=1.12, mid=.36, up=None):
    # every sign is scaled and moved so that it stands inside an ordinary line of text: at most `tall` em high, centred on the small letters.
    # The size is part of the font itself, so that it is the same on every phone, and the font asks for no more room than the text does.
    U=f['head'].unitsPerEm; gs=f.getGlyphSet(); new={}
    for c,g in sorted(f.getBestCmap().items()):
        if c==0x20: continue
        bp=BoundsPen(gs); gs[g].draw(bp); x0,y0,x1,y1=bp.bounds; h=(y1-y0)/U
        k={0xFDFA:tall/h}.get(c,min(1.08/h,.86)); dy=mid*U-(y0+y1)/2*k; side=.030*U
        pen=TTGlyphPen(None); gs[g].draw(TransformPen(pen,(k,0,0,k,side-x0*k,dy))); new[g]=(pen.glyph(),round((x1-x0)*k+2*side),round(side))
    for g,(gl,w,l) in new.items(): f['glyf'][g]=gl; f['hmtx'][g]=(w,l)
    A,D=round(.96*U),round(.24*U); h=f['hhea']; h.ascent,h.descent,h.lineGap=A,-D,0; o=f['OS/2']; o.sTypoAscender,o.sTypoDescender,o.sTypoLineGap,o.usWinAscent,o.usWinDescent=A,-D,0,A,D
    return f
if __name__=='__main__':
    import os,base64
    f=build(OUT); fit(f); f.save(OUT); print(os.path.getsize(OUT))
    gs=f.getGlyphSet()
    for c,g in sorted(f.getBestCmap().items()):
        if c>0x20: bp=BoundsPen(gs); gs[g].draw(bp); print(hex(c),[round(v/2048,2) for v in bp.bounds],round(f['hmtx'][g][0]/2048,2),end='  ')
