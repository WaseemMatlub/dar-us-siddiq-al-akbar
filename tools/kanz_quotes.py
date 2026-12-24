#!/usr/bin/env python3
"""Every verse quoted in English in the lessons and the stories of the Prophets is given in the words of Kanz-ul-Iman,
the app's only translation of the Qur'an (used with permission, nothing changed).

Run it after changing data/learn*.json or data/prophets.json:  python3 tools/kanz_quotes.py --write
P says which part of a long verse is quoted; a verse that isn't in P is quoted whole."""
import json, re, sys, os, unicodedata
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data") + "/"
def n(t):
    t=unicodedata.normalize('NFC',t); t=t.replace('\u0670','').replace('ٱ','ا')
    t=re.sub('[\u0610-\u061a\u064b-\u065f\u06d6-\u06ed\u0640\u08d3-\u08ff]','',t); t=re.sub('[أإآ]','ا',t).replace('ى','ي').replace('ی','ي').replace('ک','ك').replace('ؤ','و').replace('ئ','ي').replace('ة','ه').replace('ء','').replace('ہ','ه')
    t=re.sub(r'[^\u0621-\u064a ]',' ',t); return re.sub(r'\s+',' ',t).strip()
nal=lambda t:n(t).replace('ا','').replace('و','').replace(' ','')
A=json.load(open(R+'quran/ar.json',encoding='utf-8')); K=json.load(open(R+'quran/en.json',encoding='utf-8'))
def vtx(s,a): v=A[s-1][a-1]; return v if isinstance(v,str) else v[0]
def rng(q): return (q[0],q[1],q[2] if len(q)>2 else q[1])
def kui(s,a,b): return [K[s-1][i-1].strip() for i in range(a,b+1)]
def items():
    d=json.load(open(R+'prophets.json',encoding='utf-8')); out=[]
    def walk(x,path):
        if isinstance(x,list):
            if len(x)==3 and isinstance(x[0],str) and re.fullmatch(r'\d+:\d+([–-]\d+)?',x[0]):
                s,a=x[0].split(':'); a1,_,b=a.replace('–','-').partition('-'); out.append(('prophets.json',path+[2],(int(s),int(a1),int(b or a1)),x[1],x[2])); return
            for i,v in enumerate(x): walk(v,path+[i])
        elif isinstance(x,dict):
            for k,v in x.items(): walk(v,path+[k])
    walk(d,[])
    for f in ('learn.json','learn_s.json','learn_m.json','learn_b.json'):
        L=json.load(open(R+f,encoding='utf-8'))
        def cards(x,path):
            if isinstance(x,dict):
                if x.get('q') and isinstance(x['q'],list) and x.get('x'): out.append((f,path+['x'],rng(x['q']),x.get('ar') or '',x['x']))
                for k,v in x.items(): cards(v,path+[k])
            elif isinstance(x,list):
                for i,v in enumerate(x): cards(v,path+[i])
        cards(L,[])
    return out
def cover(r,ar):
    whole=''.join(nal(vtx(r[0],i)) for i in range(r[1],r[2]+1)); part=nal(re.sub(r'[﴿﴾\d٠-٩…]','',ar)); return (part==whole, len(part)/max(1,len(whole)), part in whole)
# verse -> list of (start of our old English or '', [segments]); a segment = (surah, ayah, start, end) ; None = whole
def S(s,a,st='',en=''):
    t=K[s-1][a-1].strip(); i=t.index(st) if st else 0; j=t.index(en,i)+len(en) if en else len(t); x=t[i:j].strip()
    if st and x and i>0: x='…'+x if x[0].islower() else x
    if en and j<len(t) and x[-1] not in ".!?'": x=x.rstrip(",; ")+'…'
    return x
def W(s,a,b=None): return ' '.join(K[s-1][i-1].strip() for i in range(a,(b or a)+1))
P={ (2,38):lambda:S(2,38,'Then, if any'),(11,38):lambda:S(11,38,'','laugh at him.'),(11,61):lambda:S(11,61,'he said,'),(2,260):lambda:S(2,260,"He (Allah) said, 'Do","heart at ease.'"),(14,37):lambda:S(14,37,'','establish Salah'),(11,73):lambda:S(11,73,'','(of Ibrahim)!')+"'",
 (4,125):lambda:S(4,125,'And Allah made'),(11,81):lambda:S(11,81,'','turn around to see')+"'",(2,127):lambda:S(2,127,"'O our Lord"),(12,18):lambda:S(12,18,'He said'),(12,86):lambda:W(12,86)+' '+S(12,87,'','Mercy of Allah.')+"'",(2,133):lambda:S(2,133,'When he said'),
 (12,15):lambda:S(12,15,'We sent the revelation'),(12,24):lambda:S(12,24,'We did that'),(12,101):lambda:S(12,101,'O Creator'),(38,44):lambda:S(38,44,'We indeed found'),(11,88):lambda:S(11,88,'And I do not want'),(7,89):lambda:S(7,89,'The knowledge of our'),
 (28,13):lambda:S(28,13,'',"promise is true"),(28,24):lambda:S(28,24,"'O my Lord"),(20,25):lambda:S(20,25,"'O my Lord")+' '+W(20,26,28),(2,251):lambda:S(2,251,'','whatever He willed.'),(38,17):lambda:S(38,17,'remember Our'),(38,26):lambda:S(38,26,'',"Allah's path.")+"'",
 (27,44):lambda:S(27,44,"She said, 'O my Lord"),(34,14):lambda:S(34,14,'','eating his staff.'),(21,87):lambda:S(21,87,'he therefore called'),(10,98):lambda:S(10,98,'','life of this world'),(3,37):lambda:S(3,37,'Whenever Zakariyya','with her.'),(61,6):lambda:S(61,6,'',"is Ahmad.'"),
 (4,157):lambda:S(4,157,'neither did they','face of \'Eisa).'),(3,81):lambda:S(3,81,'then the magnificent',"help him.'").rstrip("'"),(17,1):lambda:S(17,1,'','Our great signs.'),(37,102):lambda:S(37,102,'(The son) said'),(33,40):lambda:S(33,40,'','all the Prophets.'),
 (112,1):lambda:W(112,1,4),(4,122):lambda:S(4,122,'whose words are'),(9,65):lambda:W(9,65)+' '+S(9,66,'',"being Muslims.'"),(113,1):lambda:W(113,1,5),(99,7):lambda:W(99,7,8),(75,22):lambda:W(75,22,23),(10,62):lambda:W(10,62,63),(23,1):lambda:W(23,1,2),(84,20):lambda:W(84,20,21),
 (6,121):lambda:S(6,121,'','indeed disobedience.'),(24,30):lambda:W(24,30)+' '+S(24,31,'','protect their chastity'),(2,278):lambda:W(2,278)+' '+S(2,279,'','His Messenger.'),(83,1):lambda:W(83,1,3),(17,23):lambda:W(17,23,24),(96,1):lambda:W(96,1,5),(91,9):lambda:W(91,9,10),(72,16):lambda:S(72,16,'that if they').rstrip("'"),
 (33,6):lambda:S(33,6,'','are their mothers.'),(3,19):lambda:S(3,19,'','is Islam'),(42,11):lambda:S(42,11,'no one is like'),(4,164):lambda:S(4,164,'And, in reality'),(47,19):lambda:S(47,19,'','believing men and women.'),(21,47):lambda:S(21,47,'','in the least.'),
 (5,6):lambda:S(5,6,'','yourselves thoroughly'),(4,43):lambda:S(4,43,'you do not find water;'),(2,286):lambda:S(2,286,'','extent of its strength'),(4,103):lambda:S(4,103,'indeed, Salah'),(4,101):lambda:S(4,101,'','(obligatory) Salahs'),(2,185):lambda:S(2,185,'',"Qur'aan descended")+' '+S(2,185,'So, whosoever','(whole) month.'),
 (3,97):lambda:S(3,97,'performing Hajj','to reach it.'),(2,197):lambda:S(2,197,'','(completes).'),(2,198):lambda:S(2,198,'when you return','in Muzdalifah)'),(49,12):lambda:S(49,12,'And do not search','tolerate this.'),(2,275):lambda:S(2,275,'','usury unlawful.'),(4,23):lambda:S(4,23,'',"wife's mothers"),
 (4,19):lambda:S(4,19,'And deal with'),(2,228):lambda:S(2,228,'And the women'),(2,229):lambda:S(2,229,'','with kindness.'),(66,6):lambda:S(66,6,'','and stones'),(48,18):lambda:S(48,18,'','(at Hudaybiyyah)'),(3,144):lambda:S(3,144,'','on your heels?'),(73,4):lambda:S(73,4,'recite the'),
 (98,5):lambda:S(98,5,'','(i.e. towards Islam only)'),(66,8):lambda:S(66,8,'','advice for the future'),(24,31):lambda:S(24,31,'And O Muslims!'),(5,54):lambda:S(5,54,'Allah will soon','stern towards disbelievers'),(18,110):lambda:S(18,110,'So, whoever hopes').rstrip("'"),(13,28):lambda:S(13,28,'Pay heed!').rstrip("'"),
 (65,3):lambda:S(65,3,'whoever relies','Sufficient for him'),(18,28):lambda:S(18,28,'','His pleasure.'),(31,15):lambda:S(31,15,'follow the path','turned to Me.'),(48,29):lambda:S(48,29,'','amongst themselves.'),(9,40):lambda:S(9,40,'just two souls',"with us.'"),(33,33):lambda:S(33,33,'Allah wills only'),
 (4,86):lambda:S(4,86,'','return the same'),(7,31):lambda:S(7,31,'eat and drink'),(20,114):lambda:S(20,114,'And submit'),(39,9):lambda:S(39,9,'Say you',"equal?'") }
def tidy(t):
    t=re.sub(r"(?<=[.!?])['\"]\s+['\"](?=\S)",' ',t)         # one speech over several verses: no break in the quote marks between them
    t=t.strip()
    op=len(re.findall(r"(?:(?<=\s)|^|(?<=\())'(?=\S)",t)); cl=len(re.findall(r"(?<=[.!?,])'(?=\s|$|\.)",t))
    if t.startswith("'") and cl<1: t=t[1:]
    if t.endswith("'") and op<1: t=t[:-1]
    if t.startswith('"'): t=t[1:]
    if t.endswith('"') and t.count('"')==1: t=t[:-1]
    return t
I=items(); out=[]
for f,path,r,ar,e in I:
    if r[:2]==(2,255) and nal(ar)!=nal(vtx(2,255)): x=S(2,255,'He knows whatever') if nal(ar).startswith(nal('يعلم')) else S(2,255,'','without His permission?')
    elif r[:2]==(5,3): x=S(5,3,'','other than Allah') if e.startswith('Forbidden') else S(5,3,'Today, I have','as your religion.')
    elif r[:2]==(2,127) and f=='prophets.json' and r[2]==127: x=P[(2,127)]()
    elif r[:2] in P and not (cover(r,ar)[0] and len(e)>.75*len(W(*r)) and r[:2] not in ((112,1),(113,1),(99,7),(24,30))): x=P[r[:2]]()
    else: x=W(*r)
    x=tidy(x)
    if r[:2] in P and e in (tidy(P[r[:2]]()),tidy(W(*r))): x=e          # already done
    out.append((f,path,r,e,x))
def put(root, path, v):
    x = root
    for p in path[:-1]: x = x[p]
    x[path[-1]] = v
if __name__ == "__main__":
    F = {}; n = 0
    for f, p, r, e, x in out:
        if e == x: continue
        n += 1; F.setdefault(f, []).append((p, x))
    print(n, "to change", {f: len(v) for f, v in F.items()})
    if "--write" in sys.argv:
        for f, L in F.items():
            d = json.load(open(R + f, encoding="utf-8"))
            for p, x in L: put(d, p, x)
            json.dump(d, open(R + f, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
