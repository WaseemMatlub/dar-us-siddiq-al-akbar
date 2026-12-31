import json,re
R=lambda x,y,w,h,f,r=0,o='':f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}"'+(f' rx="{r}"' if r else '')+(f' {o}' if o else '')+'/>'
C=lambda x,y,r,f,o='':f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"'+(f' {o}' if o else '')+'/>'
E=lambda x,y,a,b,f:f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}"/>'
P=lambda d,f,o='':f'<path d="{d}" fill="{f}"'+(f' {o}' if o else '')+'/>'
L=lambda d,s,w=3:f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
CR,FL,WD,WD2,GR,GD,SK='#F7F0E1','#E6D3AE','#B98A58','#94683C','#2E7D5B','#D9A441','#CFE6F2'
room=lambda w=CR,f=FL:R(0,0,330,178,w)+R(0,142,330,36,f)+R(0,140,330,4,'#D8C193')
def win(x,y,k='day',w=62,h=66):
    s=R(x-5,y-5,w+10,h+10,'#fff',7)+R(x,y,w,h,{'day':SK,'sun':'#FBE3B5','night':'#27406B','snow':'#DCE8F0'}[k],3)
    s+={'day':C(x+44,y+18,8,'#F6D27A')+E(x+20,y+30,13,6,'#fff'),'sun':C(x+w/2,y+h-8,15,'#F2B84B')+R(x,y+h-9,w,9,'#A9C99A'),'night':C(x+42,y+20,9,'#F8E9B8')+C(x+38,y+17,8,'#27406B')+''.join(C(x+a,y+b,1.4,'#fff') for a,b in((12,14),(22,34),(50,46),(14,50))),'snow':R(x,y+h-12,w,12,'#fff')+''.join(C(x+a,y+b,2.2,'#fff') for a,b in((10,10),(28,22),(48,12),(16,36),(40,38),(54,30)))}[k]
    return s+R(x+w/2-1.5,y,3,h,'#fff')+R(x,y+h/2-1.5,w,3,'#fff')+R(x-9,y+h+4,w+18,6,'#EADFC8',2)
lamp=lambda x,y:L(f'M{x} {y+20}v22',WD2,4)+P(f'M{x-14} {y+22}l6-20h16l6 20z',GD)+E(x,y+43,11,3.5,WD2)
bed=lambda q:R(236,64,10,92,WD2,4)+R(318,52,12,104,WD2,4)+R(242,104,82,30,'#fff',6)+R(284,90,36,20,'#F3E9D6',8)+P('M240 114q30-12 84 0v34h-84z',q)+L('M240 124q30-10 84 0','#ffffff88',2)
tab=lambda x,w,y=124:R(x,y,w,7,WD,3)+R(x+8,y+6,6,46,WD2)+R(x+w-14,y+6,6,46,WD2)
book=lambda x,y,h,f:R(x,y-h,9,h,f,1.5)+R(x,y-h+5,9,2.5,GD)
books=lambda x,y:book(x,y,34,'#1F5C46')+book(x+10,y,40,'#7A2E2E')+book(x+20,y,31,'#2F4C7D')+book(x+30,y,37,'#8A6A2C')
hill='M0 128q60-34 130-12t200-10v72H0z'
out=lambda s=SK:R(0,0,330,178,s)+P(hill,'#BCD8AE')+P('M0 148q90-18 170-6t160-6v42H0z','#9CC68E')
cloud=lambda x,y:E(x,y,20,8,'#fff')+E(x+13,y-6,13,8,'#fff')+E(x-10,y-4,10,6,'#fff')
tree=lambda x,y,r=20:R(x-3,y,6,30,WD2,2)+C(x,y-8,r,'#5FA36B')+C(x-r*.6,y+2,r*.7,'#6FB07A')+C(x+r*.6,y+2,r*.7,'#54975F')
arch=lambda x,w=62,f='#EADBB9',i='#CFE0D3':P(f'M{x} 142V72q0-30 {w/2}-44q{w/2} 14 {w/2} 44v70z',f)+P(f'M{x+8} 142V76q0-24 {w/2-8}-36q{w/2-8} 12 {w/2-8} 36v66z',i)
lantern=lambda x,y:L(f'M{x} 0v{y}',WD2,1.6)+P(f'M{x-8} {y+6}l8-7 8 7z',GD)+R(x-7,y+6,14,17,'#FBE3A0',2)+L(f'M{x-7} {y+6}v17M{x+7} {y+6}v17M{x} {y+6}v17',GD,1.6)+P(f'M{x-8} {y+23}h16l-5 6h-6z',GD)
apple=lambda x,y:C(x,y,8,'#C94A3F')+L(f'M{x} {y-7}q1-5 4-6',WD2,2)+E(x+5,y-10,4,2,'#5FA36B')
glass=lambda x,y:P(f'M{x-7} {y-20}h14l-2 20h-10z','#D6EAF3')+P(f'M{x-6.300} {y-13}h12.600l-1.300 13h-10z','#A9D3E8')
S={}
S['wake']=room()+win(26,30,'sun')+bed('#8FB9A3')
S['night']=room('#DDE3EE','#C9B78F')+win(26,30,'night')+bed('#5F7FA8')
S['nightp']=room('#E9DFEA','#CDB792')+win(26,30,'night')+bed('#D79BB4')
S['door']=room('#E3EEF0','#CBD8DA')+''.join(L(f'M0 {y}h330','#fff',2) for y in(30,60,90,118))+R(20,24,72,120,WD2,4)+R(26,30,60,114,WD,3)+R(34,40,44,36,'#C99C6C',3)+R(34,86,44,46,'#C99C6C',3)+C(79,90,3.5,GD)+R(252,70,4,30,'#9DB4B8')+R(240,66,52,5,'#9DB4B8',2)+R(248,71,36,44,'#fff',3)+R(248,100,36,4,'#D79BB4')+E(48,160,11,4,GR)+E(72,162,11,4,GR)
S['tap']=room('#E3EEF0','#CBD8DA')+''.join(L(f'M0 {y}h330','#fff',2) for y in(26,54,82,110))+R(18,100,76,12,'#fff',5)+P('M24 112h64l-8 24H32z','#F4F8F8')+L('M40 100V78q0-10 12-10t12 10','#8FA6AB',6)+L('M64 82v14','#8CC7E3',4)+R(246,40,56,5,'#9DB4B8',2)+R(252,45,40,62,'#F0D9A5',3)+R(252,92,40,4,GR)
S['home']=room()+R(18,22,74,122,'#1F5C46',5)+R(26,30,58,114,'#2E7D5B',3)+R(34,40,18,34,SK,3)+R(58,40,18,34,SK,3)+C(77,94,3.6,GD)+R(20,142,70,7,'#C98A5A',2)+R(242,48,70,6,WD,3)+L('M254 54v8M278 54v8M300 54v8',WD2,3)+R(266,64,30,40,'#3F6FA6',8)+R(272,80,18,14,'#5C8BC0',4)+E(256,156,11,4.500,WD2)+E(282,156,11,4.500,WD2)
S['table']=(room()+win(24,24,'day')+R(248,34,60,6,WD,2)+''.join(C(x,27,6,f) for x,f in((258,'#D79BB4'),(276,GD),(294,GR))),R(20,140,290,9,WD,4)+R(20,149,290,29,WD2)+E(76,139,30,6,'#fff')+''.join(E(x,y,6,3.800,'#7A4326') for x,y in((62,135),(74,135),(86,135),(68,130),(80,130),(74,125)))+glass(262,140)+E(228,139,16,4,'#fff')+E(228,136,12,4.500,'#E3B872'))
S['kitchen']=(room()+win(24,24,'day')+R(238,26,78,54,WD,4)+R(243,31,32,44,'#CFA474',3)+R(279,31,32,44,'#CFA474',3),R(20,140,290,9,'#EFE6D4',4)+R(20,149,290,29,WD)+P('M44 122h64q-4 18-32 18t-32-18z','#3F8E8A')+apple(62,117)+apple(78,112)+apple(93,117)+glass(262,140))
S['masjid']=R(0,0,330,178,'#F3E8D0')+arch(14)+arch(254)+R(0,142,330,36,'#1F6A4E')+''.join(P(f'M{x} 178v-18q0-9 13-15 13 6 13 15v18z','#2E7D5B') for x in(8,48,88,128,168,208,248,288))+lantern(108,22)+lantern(222,22)
S['car']=out()+cloud(60,30)+cloud(262,38)+R(0,146,330,32,'#8E9499')+''.join(R(x,160,26,3,'#F6EEDD',1) for x in(10,60,250,300))+P('M10 148v-20q2-6 12-7l12-17q3-4 8-4h26q6 0 9 5l9 16q10 1 12 8v19z','#3F8E8A')+P('M34 120l9-12h13v12zM61 120v-12h9l8 12z','#DDF0F5')+C(32,149,9,'#39424A')+C(32,149,4,'#C9D1D6')+C(80,149,9,'#39424A')+C(80,149,4,'#C9D1D6')+tree(284,108,18)
S['dome']=R(0,0,330,178,'#FBE9C6')+C(268,44,15,'#F6CF7C')+R(0,140,330,38,'#E6D3AE')+R(18,96,82,46,'#EADBB9')+P('M30 96q0-34 29-38 29 4 29 38z','#2E7D5B')+L('M59 58V46',GD,3)+C(59,44,3,GD)+R(104,52,12,90,'#EADBB9')+P('M102 52l8-20 8 20z','#2E7D5B')+R(100,70,20,5,GD)+''.join(P(f'M{x} 142v-18q0-6 6-9 6 3 6 9v18z','#C9A66B') for x in(28,53,78))+L('M284 142q-3-24 2-44',WD2,5)+''.join(L(f'M286 98q{a} {b} {c} {d}','#5FA36B',5) for a,b,c,d in((-14,-14,-28,0),(14,-14,28,0),(-8,-20,-18,-22),(8,-20,18,-22)))
S['living']=room()+R(26,28,44,34,WD,3)+R(30,32,36,26,SK,2)+P('M30 58l12-14 9 8 6-6 9 12z','#8DB98A')+R(6,104,82,40,'#7FAE98',10)+R(0,92,24,50,'#6B9C86',9)+tab(246,72,112)+R(262,96,38,16,'#8FB9D6',4)+P('M274 96q2-14 8-10 8-4 8 10z','#fff')+lamp(306,68)
S['livingp']=S['living'].replace('#7FAE98','#D9A3B8').replace('#6B9C86','#C98AA3')
S['garden']=out('#DCEFF5')+C(48,36,15,'#F8D98A')+cloud(262,36)+tree(46,104,22)+tree(290,100,24)+''.join(C(x,y,3.500,f)+C(x,y,1.300,'#fff') for x,y,f in((90,152,'#D79BB4'),(104,163,GD),(240,154,'#D79BB4'),(256,166,GD),(26,164,'#C94A3F'),(310,160,'#C94A3F')))+L('M0 172q60-14 120 0t210-4','#8FCBE6',7)
S['desk']=(room()+win(24,24,'sun')+R(238,56,74,6,WD,2)+books(250,56)+R(296,40,10,16,'#3F8E8A',3)+R(14,138,302,8,WD,4)+R(14,146,302,32,WD2)+lamp(52,96)+R(248,130,44,8,'#1F5C46',2)+R(252,123,38,7,'#7A2E2E',2),)
S['sea']=R(0,0,330,178,'#22406B')+C(276,34,13,'#F8E9B8')+C(270,30,12,'#22406B')+''.join(C(a,b,1.500,'#fff') for a,b in((30,22),(70,40),(110,18),(226,24),(306,66),(16,60)))+R(0,92,330,86,'#1B5C86')+P('M8 140q2-34 46-36 40-1 50 24 8 0 12-10 4 10-2 18 8 2 8 10-10-2-18-2-18 14-52 13Q10 158 8 140z','#3E7FA8')+P('M10 146q34 14 80 2-14 9-40 9-32 0-40-11z','#A9CFE2')+C(28,130,2.400,'#12344F')+''.join(L(f'M{x} {y}q12-7 24 0t24 0',"#6FB0D2",2.500) for x,y in((4,102),(240,108),(272,130),(236,152),(130,168)))
S['sick']=room()+win(26,30,'day')+bed('#C9B3D9')+R(196,112,34,40,WD,3)+R(202,102,9,10,'#8FB9D6',2)+glass(220,112)
S['beach']=R(0,0,330,178,SK)+C(284,34,14,'#F6D27A')+cloud(60,30)+R(0,84,330,40,'#6FB7D6')+L('M20 98q10-6 20 0t20 0M240 104q10-6 20 0t20 0','#CDE9F4',2.500)+P('M0 124q80-12 170-4t160-4v62H0z','#F0DBA8')+P('M22 150l4-30h50l4 30z','#D9B673')+R(22,106,16,18,'#D9B673')+R(64,106,16,18,'#D9B673')+R(42,98,18,24,'#D9B673')+''.join(P(f'M{x} 106l8-14 8 14z','#C99F58') for x in(22,64))+P('M42 98l9-16 9 16z','#C99F58')+L('M51 82V70',WD2,2)+P('M51 70l12 4-12 4z','#C94A3F')+P('M46 150v-10q0-5 5-7 5 2 5 7v10z','#A67C3C')+P('M272 146h22l-3 20h-16z','#C94A3F')+L('M273 146q10-14 20 0','#8E2F27',2.500)
S['plant']=room()+win(236,26,'day')+R(24,136,70,6,WD,2)+P('M40 104h38l-5 32H45z','#C5704A')+R(37,99,44,8,'#D98560',3)+L('M59 100q-2-22 6-34','#7E8F4C',4)+E(48,84,11,5,'#B7A857')+E(74,78,11,5,'#A9A24E')+E(60,62,7,11,'#8FA457')
S['snow']=room()+win(20,26,'snow',74,76)+R(250,34,48,36,WD,3)+R(254,38,40,28,'#fff',2)+R(260,44,28,3,GR)+R(260,51,20,3,'#D8C193')+R(260,58,24,3,'#D8C193')+books(262,142)
S['class']=(room('#EEF1E6')+R(14,22,88,62,WD,4)+R(19,27,78,52,'#2F6B55',2)+L('M30 42h36M30 54h48M30 66h28','#EAF3EC',3)+win(238,26,'day'),R(14,146,302,8,WD,4)+R(14,154,302,24,WD2)+R(36,140,40,6,'#fff',1)+L('M88 144l22-5',GD,3.500)+R(256,136,36,10,'#2F4C7D',2))
S['camp']=out()+C(280,34,14,'#F6D27A')+cloud(70,28)+P('M4 150l44-64 44 64z','#E0A84E')+P('M48 86l44 64H70z','#C58C35')+P('M36 150l12-38 12 38z','#7A4E22')+tree(292,102,20)+tree(262,112,14)
S['shop']=room()+''.join(R(x,y,84,6,WD,2) for x in(8,238) for y in(58,96))+''.join(E(x,52,12,7,'#D69A55')+L(f'M{x-6} 49l3 5M{x} 48l3 5','#B57A38',2) for x in(24,50,76))+''.join(R(x,72,16,24,f,3)+R(x+2,80,12,8,'#fff',1) for x,f in((14,'#C94A3F'),(36,GR),(58,'#2F6FA6')))+''.join(R(x,34,14,24,f,3)+R(x+2,42,10,8,'#fff',1) for x,f in((246,GD),(266,'#3F8E8A'),(286,'#C94A3F')))+apple(254,88)+apple(274,88)+apple(294,88)
S['sweets']=S['shop']
S['street']=out()+cloud(64,28)+R(236,62,74,76,'#EADBB9')+P('M228 64l45-32 45 32z','#C5704A')+R(262,98,22,40,WD2,2)+R(242,74,16,16,'#fff',2)+R(288,74,16,16,'#fff',2)+R(0,150,330,28,'#C9CBC6')
S['bike']=S['street']+C(26,142,15,'none','stroke="#39424A" stroke-width="3.500"')+C(78,142,15,'none','stroke="#39424A" stroke-width="3.500"')+L('M26 142l14-24h28l10 24M40 118l14 24 14-24M54 142H26','#C94A3F',3.500)+L('M36 112h10M66 112l12-3','#39424A',3.500)+L('M68 118l-2-8','#39424A',3)
S['eid']=room('#FBF1DC')+L('M0 20q82 34 165 14T330 20','#C9A66B',2)+''.join(P(f'M{x} {y}h18l-9 17z',f) for x,y,f in((18,26,GR),(52,35,GD),(86,40,'#D79BB4'),(226,30,GR),(260,30,GD),(296,25,'#D79BB4')))+tab(12,78,124)+R(24,104,26,20,'#2E7D5B',2)+R(35,104,4,20,GD)+R(56,110,22,14,'#D79BB4',2)+R(65,110,4,14,'#fff')+tab(246,74,124)+E(283,122,26,5,'#fff')+''.join(E(x,y,6,4,'#7A4326') for x,y in((272,118),(284,118),(295,118),(278,113),(290,113)))
S['cow']=out()+cloud(262,32)+C(50,34,14,'#F6D27A')+''.join(R(x,110,6,38,'#D9BC8C',2) for x in(230,262,294,322))+R(224,118,106,5,'#D9BC8C',2)+R(224,132,106,5,'#D9BC8C',2)+R(18,112,60,30,'#fff',12)+E(38,122,10,7,'#6B4A33')+E(62,131,9,6,'#6B4A33')+''.join(R(x,138,6,20,'#E9DFD0',2) for x in(24,34,60,70))+R(74,100,22,20,'#fff',8)+E(91,115,8,6,'#EAB9AE')+C(84,107,1.800,'#333')+P('M76 102q-6-8 0-12 1 7 6 10zM92 100q6-6 2-12-3 6-7 9z','#D9BC8C')+L('M18 118q-9 8-6 22','#E9DFD0',3)
S['clock']=room()+C(54,62,31,WD)+C(54,62,26,'#fff')+L('M54 62V45M54 62l12 8','#39424A',3.500)+C(54,62,3,GD)+''.join(C(54+a,62+b,1.700,'#94683C') for a,b in((0,-21),(21,0),(0,21),(-21,0)))+win(242,30,'day')
S['rug']=room('#F3E8D0','#E6D3AE')+win(24,26,'sun')+arch(250,60)+P('M70 178l14-26h162l14 26z','#1F6A4E')+P('M86 176l10-20h138l10 20z','none','stroke="#D9A441" stroke-width="2"')
S['rugn']=S['rug'].replace(room('#F3E8D0','#E6D3AE'),room('#DDE3EE','#C9B78F')).replace(win(24,26,'sun'),win(24,26,'night')).replace(arch(250,60),lamp(276,98)+tab(246,62,140))
S['money']=(room()+win(24,24,'day')+R(238,56,74,6,WD,2)+books(250,56),R(14,146,302,8,WD,4)+R(14,154,302,24,WD2)+R(44,112,34,34,'#DDEFF3',7)+R(48,122,26,22,GD,4)+R(41,106,40,8,WD2,3)+''.join(E(262,y,13,4,GD)+E(262,y-1,13,4,'#F0CB78') for y in(143,138,133))+E(290,143,13,4,GD)+E(290,142,13,4,'#F0CB78'))
S['shelf']=room()+R(228,20,90,124,WD2,4)+R(234,26,78,34,'#7A5531',2)+R(234,66,78,34,'#7A5531',2)+R(234,106,78,32,'#7A5531',2)+R(252,40,42,9,'#1F6A4E',2)+R(252,43,42,2.500,GD)+P('M244 60l14-11h30l14 11z',WD)+books(240,100)+books(280,138)+win(24,28,'day')
S['tent']=S['camp']
M={(0,0,4):'plant',(0,2,4):'beach',(0,3,3):'snow',(0,16,4):'livingp',(0,18,6):'rug',(0,20,11):'livingp',(0,23,5):'class',(1,2,3):'tap',(1,3,5):'tap',(1,5,4):'tap',(1,8,4):'livingp',(1,9,4):'camp',(1,10,4):'clock',(1,25,3):'rug',(1,26,2):'rug',(1,27,8):'desk',(1,28,3):'nightp',(1,29,4):'rug',(1,33,4):'masjid',(1,34,6):'masjid',(1,34,7):'masjid',(1,34,8):'masjid',(1,35,4):'car',(1,37,2):'clock',(1,41,3):'eid',(1,43,2):'home',(1,44,2):'cow',(1,47,1):'kitchen',(1,47,5):'tap',(1,53,1):'money',(1,54,3):'money',(3,3,6):'shop',(3,7,7):'shop',(3,8,4):'money',(3,10,3):'bike',(3,11,7):'home',(4,7,5):'living',(4,9,4):'street',(5,0,2):'livingp',(5,4,1):'class',(7,0,2):'desk',(7,5,5):'shelf',(8,2,3):'desk',(8,6,5):'money',(8,7,2):'class',(8,8,1):'class',(8,10,4):'desk',(8,11,3):'living',(10,0,0):'wake',(10,1,0):'door',(10,2,0):'tap',(10,3,0):'home',(10,4,0):'table',(10,5,0):'masjid',(10,6,0):'masjid',(10,7,0):'car',(10,8,0):'night',(10,9,0):'nightp',(10,10,0):'rug',(10,11,0):'dome',(10,12,0):'living',(10,13,0):'livingp',(10,14,0):'garden',(10,15,0):'desk',(10,16,0):'rugn',(10,17,0):'sick',(11,3,4):'bike',(11,4,1):'table',(11,7,1):'living'}
if __name__=='__main__':
    D='/home/claude/sirat-al-ihsan/data/'; T=json.load(open(D+'learn.json')); n=0; by={}
    for i,u in enumerate(T):
        for j,l in enumerate(u['lessons']):
            for k,c in enumerate(l['cards']):
                if c.get('kid'):
                    assert (i,j,k) in M,(i,j,k); c['kid']=c['kid'][:2]+[M[(i,j,k)]]; by[c['t']]=c['kid']; n+=1
    json.dump(T,open(D+'learn.json','w'),ensure_ascii=False,separators=(',',':'))
    m=0; miss=[]
    for t,p in (("Abu Bakr's fifth Rak'ah",'rug'),("Abu Bakr's third Rak'ah",'rug'),("Amaya's basin",'tap'),("Amaya's forgotten Tashahhud",'rug'),('The mushaf on the shelf','shelf')): by[t]=[0,0,p]
    for f in 'msb':
        X=json.load(open(D+f'learn_{f}.json'))
        def w(o):
            global m
            if isinstance(o,dict):
                if o.get('kid') and 't' in o:
                    if o['t'] in by: o['kid']=o['kid'][:2]+[by[o['t']][2]]; m+=1
                    else: miss.append((f,o['t'],o['kid']))
                for v in o.values(): w(v)
            elif isinstance(o,list): [w(v) for v in o]
        w(X); json.dump(X,open(D+f'learn_{f}.json','w'),ensure_ascii=False,separators=(',',':'))
    used=set(M.values()); K={k:(v if isinstance(v,tuple) else (v,)) for k,v in S.items() if k in used}
    js='const KXS = '+json.dumps(K,ensure_ascii=False,separators=(',',':'))+';'
    p='/home/claude/sirat-al-ihsan/index.html'; s=open(p).read()
    if 'const KXS = ' in s: s=re.sub(r'const KXS = .*\n',lambda _:js+'\n',s,count=1)
    else:
        a='`<div class="kx kx-${c.kid[0]}">${kidOf(c.kid[0], c.kid[1])}</div>`'; assert s.count(a)==1; s=s.replace(a,'kxPic(c.kid)')
        a='const cardPic = d =>'; assert s.count(a)==1
        s=s.replace(a,'// where the child is: a quiet flat scene behind him, and sometimes a table in front\n'+js+'\nconst kxPic = ([w, m, p]) => { const K = p && KXS[p], g = (t, c) => t ? `<svg class="kx-s ${c}" viewBox="0 0 330 178" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${t}</svg>` : ""; return `<div class="kx kx-${w} ${K ? "kx-in" : ""}">${K ? g(K[0], "bg") : ""}${kidOf(w, m)}${K ? g(K[1], "fg") : ""}</div>`; };\n'+a)
        a='.kx .abu{width:150px;height:auto;overflow:visible}'; assert s.count(a)==1; s=s.replace(a,a+'\n.kx-in{position:relative}.kx-s{position:absolute;inset:0;width:100%;height:100%}.kx-in .abu{position:relative;width:138px;margin-top:14px}.kx-s.fg{z-index:1}')
    open(p,'w').write(s); print(n,m,miss,len(js)//1024,'KB',len(K))
