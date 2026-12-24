from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/../../data/fonts/amiri-arabic-700-normal.woff2'); gs=f.getGlyphSet(); cm=f.getBestCmap(); upm=f['head'].unitsPerEm
def g(ch,cx,cy,h):      # glyph centred on cx,cy, h high
    n=cm[ord(ch)]; b=BoundsPen(gs); gs[n].draw(b); x0,y0,x1,y1=b.bounds; s=h/(y1-y0)
    p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.')); gs[n].draw(TransformPen(p,(s,0,0,-s,cx-s*(x0+x1)/2,cy+s*(y0+y1)/2))); return p.getCommands(),(x1-x0)*s
if __name__=='__main__':
    for c in 'ابتقلم': print(c,g(c,0,0,20)[1],len(g(c,0,0,20)[0]))
