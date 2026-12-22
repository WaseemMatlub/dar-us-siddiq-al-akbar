from PIL import Image
S="aqeedah fiqh tilawah adab seerah sahabah quran tazkiyah halal family doubts".split(); M="first seven thirty salawat dhikr story guide reciter subject student firm cards".split()
o=Image.new('RGB',(4*384,3*289+2*196),'#fafafa')
for i,k in enumerate(S): o.paste(Image.open(k+'.png').convert('RGB').resize((380,285)),(i%4*384,i//4*289))
for i,k in enumerate(M): m=Image.open('m_'+k+'.png').convert('RGBA').resize((190,190)); o.paste(m,(i%8*192,867+i//8*196),m)
o.save('sheet.png')
