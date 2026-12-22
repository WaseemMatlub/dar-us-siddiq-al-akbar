from PIL import Image
import os,glob,sys
R='/home/claude/sirat-al-ihsan/data/art/'; B='/tmp/qz/b3/'
for d in('s','m','l'): os.makedirs(R+d,exist_ok=True)
S="aqeedah fiqh tilawah adab seerah sahabah quran tazkiyah halal family doubts".split()
for k in S: Image.open(B+k+'.png').convert('RGB').resize((516,387),Image.LANCZOS).save(R+f's/{k}.webp',quality=82,method=6)
for f in glob.glob(B+'m_*.png'): Image.open(f).convert('RGBA').resize((240,240),Image.LANCZOS).save(R+f"m/{os.path.basename(f)[2:-4]}.webp",quality=84,method=6)
for f in glob.glob(B+'l/*.png'): Image.open(f).convert('RGB').save(R+f"l/{os.path.basename(f)[:-4]}.webp",quality=80,method=6)
for d in('s','m','l'): F=glob.glob(R+d+'/*'); print(d,len(F),sum(map(os.path.getsize,F))//1024,'KB')
os.makedirs(R+'i',exist_ok=True); os.makedirs(R+'f',exist_ok=True); import re
ids=set(re.findall(r'"(\w+)"',re.search(r'const IC3 = \{(.*?)\}',open('/home/claude/sirat-al-ihsan/index.html').read()).group(1))); mp=__import__('json').load(open(B+'lmap.json'))
for k in ids:
    v=mp.get(k,k); src=B+f'l/{v}.png'; im=Image.open(src).convert('RGB'); w,h=im.size; e=int(h*.98); cx={'seven':.5}.get(k,.5); x=int(w*cx-e/2); im.crop((x,(h-e)//2,x+e,(h-e)//2+e)).resize((176,176),Image.LANCZOS).save(R+f'i/{k}.webp',quality=80,method=6)
for f in glob.glob(B+'f/*.png'): Image.open(f).convert('RGB').save(R+f"f/{os.path.basename(f)[:-4]}.webp",quality=80,method=6)
for d in('i','f'): F=glob.glob(R+d+'/*'); print(d,len(F),sum(map(os.path.getsize,F))//1024,'KB')
