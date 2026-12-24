"""English in simple letters: al-Tahawi, not al-Ṭaḥāwī; Qur'an, not Qurʾān. The app's name (Siddīq) and Dār-uṣ-Ṣiddīq al-Akbar keep theirs.
Reading help (transliteration) is not touched: it needs its long vowels. Usage: python3 tools/plain_letters.py [--write]"""
import json,glob,re,sys,os,unicodedata,collections
M=str.maketrans({**dict(zip('āīūḥṣḍṭẓĀĪŪḤṢḌṬẒḏṯġẖǧḫẕšṃṇ','aiuhsdtzAIUHSDTZdtghghshzsmn')),'ʿ':"'",'ʾ':"'",'ʼ':"'"})
MG={'ǧ':'j','ġ':'gh','ḫ':'kh','ẖ':'kh','ṯ':'th','ḏ':'dh','š':'sh','ẕ':'dh'}
KEEP={'Siddīq':'\ue001','Dār-uṣ-Ṣiddīq':'\ue002','Dār-us-Ṣiddīq':'\ue003'}
SP=re.compile('[āīūḥṣḍṭẓĀĪŪḤṢḌṬẒḏṯġẖǧḫẕšṃṇʿʾʼ]')
L={'tāʾ':"ت",'ṭāʾ':"ط",'hāʾ':"ه",'ḥāʾ':"ح",'ẓāʾ':"ظ",'ṣād':"ص",'ḍād':"ض"}
LR=re.compile(r"(?<![\wāīūḥṣḍṭẓʿʾ-])("+'|'.join(L)+r")(?![\wāīūḥṣḍṭẓʿʾ])(?!\s*\()",re.I)
def plain(t,letters=False):
    if not SP.search(t): return t
    t=unicodedata.normalize('NFC',t) if not re.search('[\u0600-\u06ff]',t) else t
    for a,b in KEEP.items(): t=re.sub(r'(?<![\w])'+a+r'(?![\wʿʾ])',b,t)
    if letters: t=LR.sub(lambda m:m[1]+' ('+L[m[1].lower()]+')',t)
    for a,b in MG.items(): t=t.replace(a,b)
    t=t.translate(M)
    for a,b in KEEP.items(): t=t.replace(b,a)
    return t
def walk(o,f,k='',p=''):
    if isinstance(o,str): return f(o,k,p)
    if isinstance(o,list): return [walk(x,f,k,p+f'[{i}]') for i,x in enumerate(o)]
    if isinstance(o,dict): return {a:walk(b,f,a,p+'.'+a) for a,b in o.items()}
    return o
READ=re.compile(r'\.v\[\d+\]\[2\]$|\.index\[')   # the reading line of a poem
if __name__=='__main__':
    W='--write' in sys.argv; n=collections.Counter()
    SKIP={'philosophy.json'}
    for p in sorted(glob.glob('data/decks/*.json')+glob.glob('data/lines/*.json')+['data/qasaid.json','data/salawat.json','data/terms.json','data/dalail.json','data/learn_b.json']+glob.glob('data/texts/*.json')+glob.glob('data/texts/*/*.json')+glob.glob('data/qasaid/**/*.json',recursive=True)):
        if os.path.basename(p) in SKIP: continue
        raw=open(p,encoding='utf-8').read()
        if not SP.search(raw): continue
        let=bool(re.search(r"(?<![\wāīūḥṣḍṭẓʿʾ-])(ṭāʾ|ḥāʾ|ẓāʾ|ṣād|ḍād)(?![\wāīūḥṣḍṭẓʿʾ])",raw)) and '/decks/' in p
        D=json.loads(raw); 
        poem='qasaid' in p and '/decks/' not in p
        def f(t,k,q):
            if k in('id','rd','tl','ref','file','pic') or (poem and (READ.search(q) or ('/haddad/' in p and k in('t','sect')))): return t
            u=plain(t,let); 
            if u!=t: n[p]+=1
            return u
        E=walk(D,f)
        if W and E!=D:
            sep=(', ',': ') if '", "' in raw[:4000] and '","' not in raw[:4000] else (',',':')
            open(p,'w',encoding='utf-8').write(json.dumps(E,ensure_ascii=False,separators=sep)+('\n' if raw.endswith('\n') else ''))
    print(len(n),'files',sum(n.values()),'texts', n.most_common(30))
