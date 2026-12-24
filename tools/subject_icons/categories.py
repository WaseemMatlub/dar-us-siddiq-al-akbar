import math,json,sys,os,re
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
R=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
G,GL,C,CD="#D8AC5C","#E9C987","#F4E8CF","#DCC9A3"
def star8(cx,cy,r,q=.76):
    P=[]
    for i in range(16):
        a=math.pi*i/8-math.pi/2; rr=r if i%2==0 else r*q
        P.append(f"{R(cx+rr*math.cos(a))} {R(cy+rr*math.sin(a))}")
    return "M"+"L".join(P)+"Z"
def glyph(ch,x,y,w):
    d='/home/claude/sirat-al-ihsan/data/fonts/'; import glob
    for f in ('/tmp/ic/font.ttf',):
        if os.path.exists(f): F=TTFont(f); break
    n=F.getBestCmap()[ord(ch)]; gs=F.getGlyphSet(); b=BoundsPen(gs); gs[n].draw(b); x0,y0,x1,y1=b.bounds; s=w/(x1-x0)
    p=SVGPathPen(gs,ntos=lambda v:R(v)); gs[n].draw(TransformPen(p,(s,0,0,-s,x-w/2-x0*s,y+(y0+y1)/2*s))); return p.getCommands()
K={}
# daily worship: the tasbih
B=[]; n=21; cx,cy,rx,ry=48,40,29,27
for i in range(n):
    a=math.pi/2+2*math.pi*(i+.5)/n; x,y=cx+rx*math.cos(a),cy+ry*math.sin(a); B.append(f'<circle cx="{R(x)}" cy="{R(y)}" r="3.9" fill="{G if i%7==3 else (C if i%2 else CD)}"/>')
K['worship']=f'<ellipse cx="48" cy="40" rx="29" ry="27" fill="none" stroke="{G}" stroke-width="1.400"/>'+''.join(B)+f'<path d="M45 66.500h6l1.600 9h-9.200Z" fill="{G}"/><circle cx="48" cy="66.500" r="4.600" fill="{GL}"/><path d="M44.500 76.500 42 92M48 76.500V93M51.500 76.500 54 92" stroke="{C}" stroke-width="2.600" stroke-linecap="round"/><rect x="42.500" y="74" width="11" height="4" rx="1.600" fill="{GL}"/>'
# family and home: the house
K['home']=f'<path d="M20 44v38h56V44L48 22Z" fill="{C}"/><path d="M48 22v60h28V44Z" fill="{CD}"/><path d="M12 48 48 17l36 31" fill="none" stroke="{G}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 22h7v17l-7-6Z" fill="{G}"/><path d="M39 82V62c0-6 5-8.500 9-12 4 3.500 9 6 9 12v20Z" fill="var(--tc)"/><path d="M42.500 82V63c0-4.300 3-6 5.500-8.200V82Z" fill="{G}"/><path d="M27 56.500c0-3 2-4 3.500-5.500 1.500 1.500 3.500 2.500 3.500 5.500V63h-7ZM62 56.500c0-3 2-4 3.500-5.500 1.500 1.500 3.500 2.500 3.500 5.500V63h-7Z" fill="var(--tc)"/><rect x="12" y="81" width="72" height="5" rx="1.600" fill="{GL}"/>'
# prayer: the masjid
K['prayer']=f'<path d="M10 82V40h9v42ZM77 82V40h9v42Z" fill="{C}"/><path d="M8.500 40h12v3.600h-12ZM75.500 40h12v3.600h-12ZM9.500 58h10v3h-10ZM76.500 58h10v3h-10Z" fill="{G}"/><path d="M11 40v-7c0-4 3.500-5.500 3.500-10 0 4.500 3.500 6 3.500 10v7ZM78 40v-7c0-4 3.500-5.500 3.500-10 0 4.500 3.500 6 3.500 10v7Z" fill="{C}"/><path d="M26 82V57h44v25Z" fill="{C}"/><path d="M48 57h22v25H48Z" fill="{CD}"/><path d="M27.500 55C25 43 33 36 41 31.500c4-2.300 6.300-4.500 7-8 .7 3.500 3 5.700 7 8C63 36 71 43 68.500 55Z" fill="{G}"/><path d="M48 23.500c.7 3.500 3 5.700 7 8C63 36 71 43 68.500 55H48Z" fill="#C2964A"/><rect x="25" y="53.500" width="46" height="4" rx="1.300" fill="{GL}"/><path d="M48 24v-6" stroke="{GL}" stroke-width="2.200" stroke-linecap="round"/><path d="M51.600 14.300a4.600 4.600 0 1 1-5.300-4.900 3.900 3.900 0 0 0 5.300 4.900Z" fill="{GL}"/><path d="M40.500 82V70.500c0-4.500 4.500-6 7.500-9 3 3 7.500 4.500 7.500 9V82Z" fill="var(--tc)"/><path d="M30 76v-6a3 3 0 0 1 6 0v6ZM60 76v-6a3 3 0 0 1 6 0v6Z" fill="var(--tc)"/><rect x="6" y="81" width="84" height="4.600" rx="1.500" fill="{G}"/>'
# dates and giving: the calendar page
dots=''.join(f'<rect x="{R(25.5+c*10)}" y="{R(62.5+r*8.5)}" width="5" height="4.400" rx="1.300" fill="{G if (r,c)==(1,3) else "#B79F70"}"/>' for r in range(2) for c in range(5))
K['giving']=f'<rect x="16" y="20" width="64" height="66" rx="8" fill="{C}"/><path d="M16 36V28a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8Z" fill="{G}"/><path d="M31 13v13M65 13v13" stroke="{GL}" stroke-width="5.400" stroke-linecap="round"/><path d="M55.500 51.500a10.500 10.500 0 1 1-9.500-10.300 8.500 8.500 0 0 0 9.500 10.300Z" fill="var(--tc)" transform="translate(1.500 -3) rotate(-8 46 50)"/><path d="{star8(57.500,43.500,4.600,.55)}" fill="{G}"/>'+dots
# read and study: books
K['read']=f'<rect x="17" y="18" width="19" height="64" rx="2.400" fill="{C}"/><path d="M17 27h19v4H17ZM17 69h19v4H17Z" fill="{G}"/><path d="{star8(26.5,50,6)}" fill="{G}"/><rect x="38" y="26" width="17" height="56" rx="2.400" fill="{G}"/><path d="M38 34h17v3.400H38ZM38 70h17v3.400H38Z" fill="{C}"/><path d="M46.500 45.500 50 54l-3.500 8.500L43 54Z" fill="{C}"/><g transform="rotate(-14 68 82)"><rect x="59" y="22" width="18" height="60" rx="2.400" fill="{CD}"/><path d="M59 30h18v3.600H59ZM59 70h18v3.600H59Z" fill="{G}"/><path d="{star8(68,51.5,5.400)}" fill="var(--tc)"/></g><rect x="10" y="81.500" width="78" height="5" rx="1.600" fill="{GL}"/>'
# arabic: the writing board
K['arabic']=f'<path d="M40 8h16v9H40Z" fill="{G}"/><circle cx="48" cy="12.500" r="2.400" fill="var(--tc)"/><path d="M20 24a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v52c0 4-3 5-6 6.500-6 3-14 5.500-22 5.500s-16-2.500-22-5.500c-3-1.500-6-2.500-6-6.500Z" fill="{C}"/><path d="M48 16h20a8 8 0 0 1 8 8v52c0 4-3 5-6 6.500-6 3-14 5.500-22 5.500Z" fill="{CD}" opacity=".7"/><path d="M26 28a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v46c0 2.500-2 3.400-4 4.400-5 2.300-11 4-18 4s-13-1.700-18-4c-2-1-4-1.900-4-4.400Z" fill="none" stroke="{G}" stroke-width="1.800"/><path d="{glyph("ع",48,51,26)}" fill="#3E2A17"/>'
K={k:re.sub(r'(\.\d*?[1-9])0+(?=\D)|\.0+(?=\D)',lambda m:m.group(1) or '',v) for k,v in K.items()}
json.dump(K,open('/tmp/ic/cats.json','w'),ensure_ascii=False); print({k:len(v) for k,v in K.items()})
