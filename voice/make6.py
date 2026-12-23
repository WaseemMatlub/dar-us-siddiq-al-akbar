import json,re,os,sys,subprocess,traceback,difflib
import numpy as np, soundfile as sf, torch
SH,N=int(sys.argv[1]),int(sys.argv[2]); os.makedirs("out",exist_ok=True)
G=json.load(open("voice/games.json")); G=G if isinstance(G,list) else G["places"]; H=json.load(open("voice/games2.json"))
LN="أَلِفْ بَاءْ تَاءْ ثَاءْ جِيمْ حَاءْ خَاءْ دَالْ ذَالْ رَاءْ زَايْ سِينْ شِينْ صَادْ ضَادْ طَاءْ ظَاءْ عَيْنْ غَيْنْ فَاءْ قَافْ كَافْ لَامْ مِيمْ نُونْ هَاءْ وَاوْ يَاءْ".split()
def lines(f):
    d={}
    for x in G:
        for i,w in enumerate(x["w"]):
            v=(x.get("wf") or {}).get(str(i)) if f else None; d[f"{x['id']}_w{i}"+("f" if v else "")]=(v or w)[0]
        for i,s in enumerate(x["s"]):
            v=(x.get("sf") or {}).get(str(i)) if f else None; d[f"{x['id']}_s{i}"+("f" if v else "")]=" ".join((v or s)["a"])
    for i,n in enumerate(LN): d[f"l{i}"]=n
    for i,x in enumerate(H["num"]): d[f"num_{i}"]=x[0]
    for i,x in enumerate(H["col"]): d[f"col_{i}"]=x[0]
    for i,x in enumerate(H["day"]): d[f"day_{i}"]=x[0]
    for i,x in enumerate(H["opp"]): d[f"opp_{i}a"]=x[0]; d[f"opp_{i}b"]=x[2]
    for i,t in enumerate(["أَحْسَنْتِ!" if f else "أَحْسَنْتَ!","مُمْتَازٌ!","مَا شَاءَ اللَّهُ!","رَائِعٌ!","بَارَكَ اللَّهُ فِيكِ!" if f else "بَارَكَ اللَّهُ فِيكَ!"]): d[f"yes{i}"]=t
    d["go"]="هَيَّا يَا صَدِيقَتِي!" if f else "هَيَّا يَا صَدِيقِي!"; d["play"]="هَيَّا نَلْعَبْ!"; d["hi"]="السَّلَامُ عَلَيْكُمْ! اسْمِي أَمَايَا." if f else "السَّلَامُ عَلَيْكُمْ! اسْمِي أَبُو بَكْرٍ."
    return d
TAN="\u064B\u064C\u064D"
def phon(t):   # the tanween written out, so it is said: qalbun, shajaratun
    o=[]
    for w in t.split():
        m=re.match(r"^(.*?)([!؟.،]*)$",w); b,p=m[1],m[2]; b=re.sub("ىً$|ًى$|ًا$|اً$","ً",b)
        k=next((x for x in TAN if x in b[-3:]),None)
        if k:
            b=b.replace(k,""); b=re.sub("ة(ّ?)$",r"ت\1",b); b+={"\u064C":"ُنْ","\u064D":"ِنْ","\u064B":"َنْ"}[k]
        o.append(b+p)
    return " ".join(o)
EX=lambda f:{
"yes5":"صَحِيحٌ!","yes6":"جَيِّدٌ جِدًّا!","yes7":"أَنْتِ ذَكِيَّةٌ!" if f else "أَنْتَ ذَكِيٌّ!","yes8":"عَمَلٌ رَائِعٌ!","yes9":"زَادَكِ اللَّهُ عِلْمًا!" if f else "زَادَكَ اللَّهُ عِلْمًا!","yes10":"الْحَمْدُ لِلَّهِ!","yes11":"أَنَا فَخُورَةٌ بِكِ!" if f else "أَنَا فَخُورٌ بِكَ!","yes12":"اللَّهُ أَكْبَرُ!","yes13":"اسْتَمِرِّي هَكَذَا!" if f else "اسْتَمِرَّ هَكَذَا!","yes14":"وَفَّقَكِ اللَّهُ!" if f else "وَفَّقَكَ اللَّهُ!",
"no3":"لَا تَيْأَسِي!" if f else "لَا تَيْأَسْ!","no4":"فَكِّرِي قَلِيلًا!" if f else "فَكِّرْ قَلِيلًا!","no5":"اسْتَمِعِي جَيِّدًا!" if f else "اسْتَمِعْ جَيِّدًا!","no6":"انْظُرِي مَرَّةً أُخْرَى!" if f else "انْظُرْ مَرَّةً أُخْرَى!","no7":"لَيْسَ هَذَا!","no8":"تَعَلَّمْنَا كَلِمَةً جَدِيدَةً!","no9":"خُذِي وَقْتَكِ!" if f else "خُذْ وَقْتَكَ!","no10":"نَتَعَلَّمُ مَعًا!",
"b_happy":"أَنَا سَعِيدَةٌ بِرُؤْيَتِكِ!" if f else "أَنَا سَعِيدٌ بِرُؤْيَتِكَ!","b_morn":"صَبَاحَ الْخَيْرِ!","b_eve":"مَسَاءَ الْخَيْرِ!","b_ready":"هَلْ أَنْتِ مُسْتَعِدَّةٌ؟" if f else "هَلْ أَنْتَ مُسْتَعِدٌّ؟","b_how":"كَيْفَ حَالُكِ؟" if f else "كَيْفَ حَالُكَ؟","b_bis":"بِسْمِ اللَّهِ!","b_read":"هَيَّا نَقْرَأُ!","b_night":"تُصْبِحِينَ عَلَى خَيْرٍ!" if f else "تُصْبِحُ عَلَى خَيْرٍ!","b_friend":"أَنْتِ صَدِيقَتِي!" if f else "أَنْتَ صَدِيقِي!","b_jaza":"جَزَاكِ اللَّهُ خَيْرًا!" if f else "جَزَاكَ اللَّهُ خَيْرًا!","b_jum":"جُمُعَةٌ مُبَارَكَةٌ!","b_salam":"السَّلَامُ عَلَيْكُمْ!"}
J=[('abubakr', 'food_w4'), ('abubakr', 'salam_w2'), ('abubakr', 'opp_0b'), ('abubakr', 'opp_4b'), ('abubakr', 'animals_w1'), ('abubakr', 'home_w7'), ('abubakr', 'opp_11b'), ('abubakr', 'market_s1'), ('abubakr', 'animals_s7'), ('abubakr', 'listen'), ('abubakr', 'l20'), ('abubakr', 'l27'), ('abubakr', 'l3'), ('abubakr', 'l8'), ('abubakr', 'l14'), ('amaya', 'food_w4'), ('amaya', 'salam_w2'), ('amaya', 'food_w7'), ('amaya', 'market_w0'), ('amaya', 'masjid_w6'), ('amaya', 'opp_9b'), ('amaya', 'salam_w3'), ('amaya', 'animals_w1'), ('amaya', 'animals_w2'), ('amaya', 'market_s1'), ('amaya', 'animals_s7'), ('amaya', 'l20'), ('amaya', 'l3'), ('amaya', 'l6'), ('amaya', 'l9'), ('amaya', 'l16'), ('abubakr', 'l16'), ('abubakr', 'garden_s3'), ('abubakr', 'market_s4'), ('abubakr', 'l5'), ('abubakr', 'l11'), ('abubakr', 'l15'), ('abubakr', 'l18'), ('amaya', 'col_1'), ('amaya', 'col_2'), ('amaya', 'yes3')]
CF={'food_w4': 'عسل أسل حسل غسل عصل', 'salam_w2': 'عين أين هين إين غين', 'opp_0b': 'صغير سغير تغير سقير صخير', 'opp_4b': 'بعيد بأيد بهيد بيد بغيد', 'animals_w1': 'قطة كتة كطة قتة غطة', 'home_w7': 'نافذة نافزة نافدة نفيذة نافثة', 'opp_11b': 'وسخ وسح وسه وصخ وسك', 'market_s1': 'كم السعر|كم السير|كم السهر|كم الصعر', 'animals_s7': 'أحب القطة|أهب القطة|أحب الكتة|أحب القطعة', 'listen': 'استمع استمر استمأ استمه', 'l20': 'قاف كاف آف غاف', 'l27': 'ياء هاء لياء جاء', 'l3': 'ثاء ساء تاء فاء ذاء', 'l8': 'ذال زال دال ثال', 'l14': 'ضاد داد دال زاد', 'food_w7': 'بيضة بيدة بيتة بيزة', 'market_w0': 'ثوب سوب صوب توب فوب', 'masjid_w6': 'حذاء هذاء حزاء حداء خذاء', 'opp_9b': 'صعب سعب صاب صأب صهب', 'salam_w3': 'قلب كلب ألب غلب', 'animals_w2': 'حصان حسان هصان خصان', 'l6': 'خاء حاء غاء كاء', 'l9': 'راء لاء باء داء', 'l16': 'ظاء زاء داء ثاء', 'garden_s3': 'القمر في السماء|الكمر في السماءا|القمر في السما', 'market_s4': 'أشتري السمك|أشتري السمكا|أشتري السم', 'l5': 'حاء هاء خاء آاء', 'l11': 'سين شين ثين زين', 'l15': 'طاء تاء داء ضاء', 'l18': 'غين عين كين خين', 'col_1': 'أزرق|أزركا|أزر', 'col_2': 'أخضر|أخضرا|أخض', 'yes3': 'رائع|رائاا|رائ'}
ME=J[SH::N]; TX={"abubakr":lines(0),"amaya":lines(1)}; TX["abubakr"]["listen"]="اسْتَمِعْ!"
bare=lambda t:re.sub("[\u064B-\u0652\u0670]","",t)
DG={"1":"واحد","2":"اثنان","3":"ثلاثه","4":"اربعه","5":"خمسه","6":"سته","7":"سبعه","8":"ثمانيه","9":"تسعه","10":"عشره"}
def nz(t):
    t=bare(t); t=re.sub(r"\d+",lambda m:DG.get(m[0],m[0]),t); t=re.sub("[أإآٱ]","ا",t).replace("ة","ه").replace("ى","ي").replace("ئ","ي").replace("ؤ","و"); return re.sub("[^ء-ي]","",t).replace("ء","")
def segs(x,sr,gap=.09):
    n=int(sr*.01); m=len(x)//n; e=np.array([np.sqrt((x[i*n:(i+1)*n]**2).mean()) for i in range(m)]); on=e>max(e.max()*.035,1e-4); S=[]; i=0
    while i<m:
        if on[i]:
            j=i
            while j<m and on[j]: j+=1
            S.append([i,j]); i=j
        else: i+=1
    M=[]
    for s in S:
        if M and (s[0]-M[-1][1])*.01<gap: M[-1][1]=s[1]
        else: M.append(s)
    return M,e,n
def voiced(y,sr):
    """share of the stretch that has a real voice in it (a steady pitch)"""
    w=int(sr*.03); v=0; k=0; f=np.fft.rfftfreq(w,1/sr)
    for a in range(0,len(y)-w,int(sr*.01)):
        s=y[a:a+w]*np.hanning(w); s=s-s.mean()
        if (s**2).mean()<1e-7: continue
        k+=1; c=np.correlate(s,s,'full')[w-1:]; lo,hi=int(sr/500),int(sr/110); v+=c[lo:hi].max()/(c[0]+1e-12)>.45
    return v/max(k,1)
def cut(x,sr):
    """keep the speech, drop breaths and noises before and after it"""
    S,e,n=segs(x,sr)
    if not S: return x,[]
    I=[(a*.01,b*.01,round(float(e[a:b].max()/e.max()),2),round(float(voiced(x[a*n:b*n],sr)),2)) for a,b in S]; ok=[i for i,q in enumerate(I) if q[3]>=.35 and q[1]-q[0]>=.05 and q[2]>.12]
    if not ok: return x,I
    a,b=ok[0],ok[-1]
    while a>0 and S[a][0]-S[a-1][1]<14 and S[a-1][1]-S[a-1][0]<25: a-=1        # an s or sh just before the voice starts
    if b+1<len(S) and S[b+1][0]-S[b][1]<15 and S[b+1][1]-S[b+1][0]<=16: b+=1       # the release of a final b, d, t or k
    y=x[max(0,(S[a][0]-3)*n):(S[b][1]+4)*n].copy(); k=min(len(y),int(sr*.025)); y[-k:]*=np.linspace(1,0,k); return y,I
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from chatterbox.vc import ChatterboxVC
from faster_whisper import WhisperModel
import wave
from piper import PiperVoice
M=ChatterboxMultilingualTTS.from_pretrained(device="cpu"); V=None; W=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8"); P=PiperVoice.load("ar_JO-kareem-medium.onnx")
def trim(x,sr):
    x=np.asarray(x,dtype=np.float32); n=int(sr*.01); e=np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0,len(x)-n,n)]); 
    if not len(e) or e.max()<1e-3: return x[:0]
    g=np.where(e>max(.012,e.max()*.05))[0]; a=max(0,g[0]-5)*n; b=(g[-1]+12)*n; y=x[a:b].copy(); k=min(len(y),int(sr*.03)); y[-k:]*=np.linspace(1,0,k); return y/np.abs(y).max()*.9
def hear(p,word):
    s,_=W.transcribe(p,language="ar",beam_size=5,condition_on_previous_text=False,initial_prompt=None); return " ".join(x.text for x in s).strip()
def say(text,k,seed,ex,cfg):
    torch.manual_seed(seed); w=M.generate(text,language_id="ar",audio_prompt_path=f"voice/ref_{k}.mp3",exaggeration=ex,cfg_weight=cfg); return trim(w.squeeze().cpu().numpy(),M.sr),M.sr
def conv(text,k):
    global V
    if V is None: V=ChatterboxVC.from_pretrained(device="cpu")
    with wave.open("p.wav","wb") as wf: (P.synthesize_wav if hasattr(P,"synthesize_wav") else P.synthesize)(text,wf)
    # lift the reading to a child's pitch first, without slowing it, then give it the guide's own voice
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i","p.wav","-af",f"asetrate=22050*{1.5 if k=='abubakr' else 1.62},aresample=22050,atempo={.64 if k=='abubakr' else .6}","p2.wav"],check=True)
    w=V.generate("p2.wav",target_voice_path=f"voice/ref_{k}.mp3"); return trim(w.squeeze().cpu().numpy(),V.sr),V.sr


import time
from faster_whisper.tokenizer import Tokenizer
from faster_whisper.audio import decode_audio,pad_or_trim
TK=Tokenizer(W.hf_tokenizer,True,task="transcribe",language="ar")
def feats(p):
    a=decode_audio(p); f=W.feature_extractor(np.concatenate([np.zeros(3200,np.float32),a])); return W.encode(pad_or_trim(f)),(len(a)+3200)//160
def lp(enc,n,t):
    r=W.model.align(enc,TK.sot_sequence,[TK.encode(" "+t)],[n],median_filter_width=7)[0]; q=np.log(np.maximum(np.array(r.text_token_probs),1e-8)); return float(q.sum())
def judge(p,i):
    c=CF[i].split("|") if "|" in CF[i] else CF[i].split(); enc,n=feats(p); v=[lp(enc,n,x) for x in c]; h=hear(p,True); tn=max(lp(enc,n,c[0]+"ٌ"),lp(enc,n,c[0]+"ون"))-v[0] if "_w" in i or "opp" in i else 0
    return round(v[0]-max(v[1:]),2),round(v[0],2),h,nz(h),nz(c[0]),round(tn,2),c[1+int(np.argmax(v[1:]))]
def last(y,sr,words):
    """the word on its own, cut from the end of a spoken phrase"""
    sf.write("f.wav",y,sr); s,_=W.transcribe("f.wav",language="ar",beam_size=5,word_timestamps=True,condition_on_previous_text=False); w=[x for g in s for x in g.words]
    if len(w)<2: return None
    a=w[-words].start if len(w)>=words else 0; n=int(sr*.01); m=len(y)//n; e=np.array([np.sqrt((y[q*n:(q+1)*n]**2).mean()) for q in range(m)]); lo,hi=max(0,int(a*100)-22),min(m-1,int(a*100)+8)
    if hi<=lo: return None
    k=lo+int(np.argmin(e[lo:hi]))
    if e[k]>e.max()*.12: return None
    return y[k*n:].copy()
rep=[]
PRE=["قُلْ مَعِي، ","اسْمَعْ مَعِي، ","هَيَّا نَقُولُ، ","نَعَمْ، ",""]
for k,i in ME:
    t=TX[k][i]; ph=phon(t); cur=f"voice/cur/{k}/{i}.mp3"; t0=time.time(); C=[]
    if os.path.exists(cur):
        try: r=judge(cur,i); rep.append([k,i,"cur",*r]); print(rep[-1],flush=True)
        except Exception: traceback.print_exc()
    for z in range(40):
        if time.time()-t0>3300: break
        pre=PRE[z%5]; core=(ph if z%3 else t).rstrip("!؟."); ex,cf=[(.5,.5),(.35,.6),(.6,.4),(.45,.3),(.3,.75)][(z//5+z)%5]
        try:
            if z%9==8: y,sr=conv(core,k)
            else:
                y,sr=say(pre+core+".",k,1000+37*z,ex,cf)
                if pre: y=last(np.asarray(y,dtype=np.float32),sr,len(core.split()))
            if y is None: print(k,i,z,"no clean cut",flush=True); continue
            y,_=cut(np.asarray(y,dtype=np.float32),sr); d=len(y)/sr
            if d<.28 or d>.75+.6*len(core.split()): continue
            y=y/np.abs(y).max()*.9; sf.write("c.wav",y,sr); r=judge("c.wav",i); C.append((r[0]+(1.5 if r[3].startswith(r[4]) and len(r[3])-len(r[4])<=2 else 0)+.15*max(-4,min(2,r[5])),z,y,sr,d,r)); print(k,i,z,round(d,2),r,flush=True)
            if sum(1 for c in C if c[0]>4)>=4: break
        except Exception: traceback.print_exc()
    C.sort(key=lambda c:-c[0]); os.makedirs(f"out/{k}",exist_ok=True)
    for q,c in enumerate(C[:3]):
        sf.write("c.wav",c[2],c[3]); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","c.wav","-af","aresample=24000","-ac","1","-b:a","96k",f"out/{k}/{i}_{q}.mp3"],check=True); rep.append([k,i,q,*c[5],round(c[0],2),round(c[4],2)]); print("BEST",rep[-1],flush=True)
    json.dump(rep,open(f"out/rep6_{SH}.json","w"),ensure_ascii=False)
