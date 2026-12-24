import math,json,sys
import os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE); from gl import g
R=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
def star8(cx,cy,r,q=.76):      # the eight-pointed star of two squares
    P=[]
    for i in range(16):
        a=math.pi*i/8-math.pi/2; rr=r if i%2==0 else r*q
        P.append(f"{R(cx+rr*math.cos(a))} {R(cy+rr*math.sin(a))}")
    return "M"+"L".join(P)+"Z"
def spark(cx,cy,r,w=.2):       # a four-pointed twinkle
    k=r*w; return f"M{R(cx)} {R(cy-r)}Q{R(cx+k*.4)} {R(cy-k*.4)} {R(cx+r)} {R(cy)}Q{R(cx+k*.4)} {R(cy+k*.4)} {R(cx)} {R(cy+r)}Q{R(cx-k*.4)} {R(cy+k*.4)} {R(cx-r)} {R(cy)}Q{R(cx-k*.4)} {R(cy-k*.4)} {R(cx)} {R(cy-r)}Z"
def rays(cx,cy,n=12,r=90,w=.5,off=0,op=.1,c="#fff"):
    s=""
    for i in range(n):
        a=2*math.pi*(i+off)/n; d=math.pi/n*w; s+=f"M{R(cx)} {R(cy)}L{R(cx+r*math.cos(a-d))} {R(cy+r*math.sin(a-d))}L{R(cx+r*math.cos(a+d))} {R(cy+r*math.sin(a+d))}Z"
    return f'<path d="{s}" fill="{c}" opacity="{op}"/>'
def lg(i,a,b,x2=0,y2=1): return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
def rg(i,a,b,cx=.35,cy=.28,r=.8): return f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}"><stop stop-color="{a}"/><stop offset="1" stop-color="{b}"/></radialGradient>'
def glow(cx,cy,r,c="#fff",o=.45): return f'<radialGradient id="gw"><stop stop-color="{c}" stop-opacity="{o}"/><stop offset="1" stop-color="{c}" stop-opacity="0"/></radialGradient>',f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#gw)"/>'
def svg(defs,body,c1,c2): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs>{lg("b",c1,c2)}{defs}</defs><rect width="96" height="96" fill="url(#b)"/>{body}</svg>'
I={}
# ---- Aqeedah: the light of Iman in the heart
gd,gb=glow(48,44,46,"#CFF5DF",.55)
H="M48 82C26 66 13 53 13 36.500C13 24 22 16 32.500 16C39.500 16 45 19.600 48 25.400C51 19.600 56.500 16 63.500 16C74 16 83 24 83 36.500C83 53 70 66 48 82Z"
I['aqeedah']=svg(gd+rg("h","#FF8C86","#C3173A")+rg("s","#FFF7CF","#FFC23D",.5,.5,.6),
  rays(48,44,14,80,.5,.5,.12)+gb+f'<ellipse cx="48" cy="86" rx="22" ry="3.600" fill="#062B20" opacity=".35"/><path d="{H}" fill="url(#h)"/><path d="M83 36.500C83 53 70 66 48 82C40 76 33.400 70.600 28 65.300C52 70 72 58 77 24.500C80.800 27.600 83 31.800 83 36.500Z" fill="#8E0E2C" opacity=".35"/><path d="M21 37C20.400 29 25 23.600 31.500 23" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><circle cx="48" cy="46" r="21" fill="#FFE38A" opacity=".28"/><path d="{star8(48,46,17.500)}" fill="url(#s)"/><path d="{star8(48,46,9.500)}" fill="#fff" opacity=".9"/>',"#1B8C69","#0A4534")
# ---- Fiqh: the prayer mat, and water for purity
gd,gb=glow(44,40,48,"#D6EEFF",.5)
fr="".join(f"M{R(24.500+i*4.300)} 12v-5M{R(24.500+i*4.300)} 80v5" for i in range(10))
I['fiqh']=svg(gd+lg("r","#C13B4C","#86202F")+lg("m","#2FA57C","#0F6A4B")+lg("d","#D8F3FF","#3E9FE8"),
  gb+f'<ellipse cx="46" cy="88" rx="30" ry="3.200" fill="#08223A" opacity=".35"/><g transform="rotate(-7 44 46)"><path d="{fr}" stroke="#F6E7C6" stroke-width="2" stroke-linecap="round"/><rect x="21" y="11" width="46" height="70" rx="2.500" fill="url(#r)"/><rect x="24.500" y="14.500" width="39" height="63" rx="1.500" fill="none" stroke="#F2C35B" stroke-width="2"/><path d="M29 73V40C29 30 36 25 44 18.500C52 25 59 30 59 40V73Z" fill="#F6E2B4"/><path d="M32.500 73V41C32.500 33 38 28.600 44 23.500C50 28.600 55.500 33 55.500 41V73Z" fill="url(#m)"/><path d="M44 28v7" stroke="#F2C35B" stroke-width="1.600"/><path d="M40.500 36h7l1.800 8.500a5.300 5.300 0 0 1-10.600 0Z" fill="#FFD56A"/><circle cx="44" cy="43" r="2.300" fill="#fff"/><path d="M36 62h16M36 67h16" stroke="#F2C35B" stroke-width="1.700" stroke-linecap="round" opacity=".85"/></g><path d="M71 40C78 51 86 58.500 86 68.500A15 15 0 0 1 56 68.500C56 58.500 64 51 71 40Z" fill="url(#d)" stroke="#fff" stroke-width="2.400"/><path d="M62.500 69a8.600 8.600 0 0 0 6.300 8.300" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/>',"#3C93CC","#154A73")
# ---- Reading the Qur'an: the wooden lawh children learn their letters on
gd,gb=glow(48,44,46,"#CFFAF2",.5)
al,_=g('ا',69.500,43.500,18); be,_=g('ب',55.500,47,9.800); te,_=g('ت',34,44.500,10.200)
I['tilawah']=svg(gd+lg("w","#E7B06A","#A9682F")+lg("p","#FFF4D9","#F3D9A6"),
  rays(48,40,12,80,.5,0,.08)+gb+f'<ellipse cx="48" cy="87" rx="30" ry="3.400" fill="#06312F" opacity=".4"/><path d="M39 18a9 9 0 0 1 18 0v5H39Z" fill="url(#w)"/><circle cx="48" cy="17.500" r="3.400" fill="#0D5553"/><rect x="15" y="21" width="66" height="62" rx="9" fill="url(#w)"/><rect x="15" y="74" width="66" height="9" rx="4.500" fill="#8A4F20" opacity=".45"/><rect x="21" y="27" width="54" height="47" rx="5" fill="url(#p)"/><g fill="#3B2413"><path d="{al}"/><path d="{be}"/><path d="{te}"/></g><path d="M28 60h40M34 67h28" stroke="#C79A5B" stroke-width="2.200" stroke-linecap="round"/><path d="M88 46 68 78l-5.500 5 1.500-7.300L84 43.500Z" fill="#7B4A24"/><path d="M88 46 68 78l-2.200-1.300 20-32Z" fill="#B57A42"/><path d="m64 75.700 4 2.300-5.500 5Z" fill="#241409"/>',"#26AFA4","#0B5450")
# ---- Halal and Haram: yes and no
gd,gb=glow(40,40,46,"#FFF3CF",.6)
I['halal']=svg(gd+rg("a","#5BE08D","#128249")+rg("c","#FF8577","#C11F2C"),
  gb+f'<ellipse cx="50" cy="88" rx="30" ry="3.200" fill="#5A2A08" opacity=".35"/><circle cx="66" cy="66" r="20" fill="url(#c)" stroke="#fff" stroke-width="3"/><path d="m59 59 14 14M73 59 59 73" stroke="#fff" stroke-width="5.600" stroke-linecap="round"/><circle cx="38" cy="39" r="28" fill="url(#a)" stroke="#fff" stroke-width="3.400"/><path d="M18 34a20.500 20.500 0 0 1 13-14.500" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="m25.500 40 9 9.300 17-19" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',"#FFC457","#C9701C")
# ---- Marriage and family: two rings
gd,gb=glow(48,46,46,"#FFE0EC",.5)
ring=lambda cx,cy,i,sh=1: (f'<circle cx="{cx}" cy="{cy}" r="19" fill="none" stroke="#4A0E2E" stroke-opacity=".3" stroke-width="11"/>' if sh else '')+f'<circle cx="{cx}" cy="{cy}" r="19" fill="none" stroke="url(#{i})" stroke-width="8.500"/><circle cx="{cx}" cy="{cy}" r="21.600" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.300"/>'
I['family']=svg(gd+lg("o","#FFE9A6","#D9952A",1,1)+lg("v","#FFFFFF","#A9B4C6",1,1)+'<clipPath id="k"><circle cx="49" cy="71.500" r="8.500"/></clipPath>',
  rays(48,50,12,80,.5,0,.07)+gb+'<ellipse cx="48" cy="86" rx="32" ry="3.200" fill="#3E0A22" opacity=".35"/>'+ring(36,57,"o")+ring(62,57,"v")+f'<g clip-path="url(#k)">{ring(36,57,"o",0)}</g>'+f'<path d="M36 26l-7 7 7 8 7-8Z" fill="#7FE3FF"/><path d="M29 33h14l-7 8Z" fill="#2FA9D6"/><path d="M36 26l-3 7h6Z" fill="#D9F7FF"/><path d="M64 28.500c-6.500-4.400-10.200-8.200-10.200-13A5.700 5.700 0 0 1 64 12a5.700 5.700 0 0 1 10.200 3.500c0 4.800-3.700 8.600-10.200 13Z" fill="#FF7C90"/><path d="M57 15.500a2.800 2.800 0 0 1 2.600-2.600" stroke="#fff" stroke-width="1.900" stroke-linecap="round" fill="none"/><path d="{spark(83,33,6)}{spark(14,33,5)}{spark(47,14,3.400)}" fill="#fff"/>',"#D25A8B","#74204A")
# ---- Doubts: the sun comes out from behind the cloud
gd,gb=glow(64,32,44,"#FFE9A8",.75)
I['doubts']=svg(gd+rg("y","#FFF3B8","#FFB52E",.4,.35,.7)+lg("c","#FFFFFF","#C9C2F0"),
  rays(64,33,16,70,.42,0,.22,"#FFE28A")+gb+f'<circle cx="64" cy="33" r="17" fill="url(#y)"/><ellipse cx="44" cy="88" rx="28" ry="3" fill="#1C1148" opacity=".35"/><path d="M26 82A17 17 0 0 1 22.500 48.300 22 22 0 0 1 63 42.500 18.500 18.500 0 0 1 66.500 82Z" fill="url(#c)"/><path d="M26 82A17 17 0 0 1 10 70C24 77 56 78 82 70A18.500 18.500 0 0 1 66.500 82Z" fill="#8F83D6" opacity=".45"/><path d="M37.500 53.500a8 8 0 1 1 11.500 7.200c-2.400 1.200-3.400 2.600-3.400 5.300" fill="none" stroke="#5B43B5" stroke-width="5.600" stroke-linecap="round"/><circle cx="45.500" cy="73.600" r="3.500" fill="#5B43B5"/>',"#8D72E6","#3B2784")
json.dump(I,open(os.path.join(HERE,'icons.json'),'w')); print({k:len(v) for k,v in I.items()})
