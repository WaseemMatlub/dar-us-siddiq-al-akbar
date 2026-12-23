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
ALL=[]
for k,f in(("abubakr",0),("amaya",1)):
    L=lines(f); ALL+=[(k,i,t) for i,t in L.items() if any(c in t for c in TAN) and not i.startswith("yes")]+[(k,i,t) for i,t in EX(f).items()]
if os.environ.get("LIST"): print(len(ALL)); print("\n".join(f"{i} {t} -> {phon(t)}" for k,i,t in ALL if k=="abubakr")); sys.exit()
RD={tuple(x) for x in [["abubakr","animals_w1"],["amaya","animals_w1"],["amaya","animals_w2"],["amaya","food_w4"],["abubakr","food_w4"],["amaya","food_w7"],["abubakr","garden_w1"],["amaya","market_w0"],["amaya","market_w6"],["amaya","masjid_w6"],["abubakr","num_8"],["abubakr","opp_0b"],["abubakr","opp_10a"],["abubakr","opp_4b"],["abubakr","opp_7a"],["abubakr","opp_8a"],["amaya","opp_9b"],["abubakr","salam_w2"],["amaya","salam_w2"],["amaya","salam_w3"]]}|{(k,i) for k,f in(("abubakr",0),("amaya",1)) for i in EX(f)}
ALL=[x for x in ALL if (x[0],x[1]) in RD]
ME=ALL[SH::N]; print(len(ALL),len(ME),flush=True)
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
M=ChatterboxMultilingualTTS.from_pretrained(device="cpu"); V=None; W=WhisperModel("medium",device="cpu",compute_type="int8"); P=PiperVoice.load("ar_JO-kareem-medium.onnx")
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

rat=lambda a,b:difflib.SequenceMatcher(None,a,b).ratio()
rep=[]
for k,i,t in ME:
    ph=phon(t); A=nz(ph); B=nz(t); C=[]
    nat=t.replace("ً ","ً ") 
    T=[(nat,301,.5,.5),(ph,313,.5,.4),(nat+" "+nat if False else nat,127,.35,.65),(ph.rstrip("!؟.")+"،",331,.45,.55),(ph,349,.3,.7),(nat,363,.65,.35),(ph.rstrip("!؟.")+".",379,.4,.5),(ph,391,.6,.5),(ph,311,.35,.45),(None,0,0,0)]
    for tx,sd,ex,cf in T:
        try:
            y,sr=conv(ph,k) if tx is None else say(tx,k,sd,ex,cf); y,_=cut(np.asarray(y,dtype=np.float32),sr); d=len(y)/sr
            if d<.25: continue
            sf.write("c.wav",y,sr); h=hear("c.wav",True); H=nz(h); a,b=rat(H,A),rat(H,B); pen=.3 if d>.8+.6*len(ph.split()) else 0
            C.append((a-pen,b-pen,tx is None,y,sr,h,d))
            if a-pen>=.97: break
        except Exception: traceback.print_exc()
    if not C: continue
    full=[c for c in C if c[0]>=.9]; pi=[c for c in C if c[2] and max(c[0],c[1])>=.8]
    w=max(full,key=lambda c:c[0]) if full else pi[0] if pi else max(C,key=lambda c:max(c[0],c[1]-.05))
    os.makedirs(f"out/{k}",exist_ok=True); sf.write("c.wav",w[3],w[4]); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","c.wav","-af","aresample=24000","-ac","1","-b:a","96k",f"out/{k}/{i}.mp3"],check=True)
    rep.append([k,i,ph,w[5],round(w[0],2),round(w[1],2),"piper" if w[2] else "tts",round(w[6],2)]); print(rep[-1],flush=True)
json.dump(rep,open(f"out/rep5_{SH}.json","w"),ensure_ascii=False)
