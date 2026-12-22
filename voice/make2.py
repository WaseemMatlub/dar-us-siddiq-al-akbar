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
import glob
ALL=[(k,i,t) for k,f in(("abubakr",0),("amaya",1)) for i,t in lines(f).items()]; REP={(r[0],r[1]):r for f in glob.glob("voice/clips/rep_*.json") for r in json.load(open(f))}
def weak(k,i,t):
    r=REP.get((k,i)); 
    if not r or r[3]=="NONE" or not os.path.exists(f"voice/clips/{k}/{i}.mp3"): return True
    one=" " not in t.strip(); return r[4]<(.99 if one else .93)
ALL=[x for x in ALL if weak(*x)]; ME=ALL[SH::N]; print(len(ALL),len(ME),flush=True)
bare=lambda t:re.sub("[\u064B-\u0652\u0670]","",t)
def stop(t):   # how a word is said when you stop on it
    t=re.sub("[ًٌٍَُِ]+(?=[!؟.]?$)","",t); return t
DG={"1":"واحد","2":"اثنان","3":"ثلاثه","4":"اربعه","5":"خمسه","6":"سته","7":"سبعه","8":"ثمانيه","9":"تسعه","10":"عشره","1000":"الف"}
def nz(t):
    t=bare(t); t=re.sub(r"\d+",lambda m:DG.get(m[0],m[0]),t); t=re.sub("[أإآٱ]","ا",t).replace("ة","ه").replace("ى","ي").replace("ئ","ي").replace("ؤ","و"); return re.sub("[^ء-ي]","",t).replace("ء","")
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
GEN=re.compile("ةٌ$|^(شَمْسٌ|يَدٌ|عَيْنٌ|نَارٌ|بِنْتٌ)$")
def phrase(i,t):
    p=stop(t).rstrip("!؟.")
    if re.match(r"l\d+$",i):
        c=p[0]; q=re.sub("^(.)",lambda m:m[1],p); return "حَرْفُ "+("الْأَلِفْ" if c in "أا" else ("ال"+c+"ّ"+q[1:] if c in "تثدذرزسشصضطظلن" else "الْ"+q))
    if i.startswith("num_"): return "الرَّقْمُ "+p
    if i.startswith("col_"): return "لَوْنُهُ "+p
    if i.startswith("opp_"): return "هُوَ "+p
    if i.startswith("day_"): return "يَوْمُ "+p
    if "_w" in i: return ("هَذِهِ " if GEN.search(t) else "هَذَا ")+p
    return p
rep=[]
for k,i,t in ME:
    one=" " not in t.strip(); best=(-1,None,None,"","",t)
    ph=phrase(i,t); T=[(ph,ph+".",7,.55,.45),(ph,bare(ph)+".",11,.55,.45),(t,stop(t)+".",101,.45,.5),(ph,ph+".",23,.4,.55),(ph,bare(ph),31,.7,.35),(t,bare(t),57,.5,.5),(ph,ph,71,.5,.6),(ph,bare(ph)+"!",83,.6,.4),(ph,None,0,0,0)]
    if not one: T=[(t,t,s,e,c) for s,e,c in((101,.5,.5),(113,.4,.6),(127,.6,.45),(131,.7,.4))]+[(t,bare(t),s,e,c) for s,e,c in((137,.5,.5),(139,.4,.6),(149,.65,.4))]
    for want,tx,sd,ex,cf in T:
        try:
            y,sr=conv(want,k) if tx is None else say(tx,k,sd,ex,cf); d=len(y)/sr; mx=.9+.65*len(want.split())
            if d<.3: continue
            sf.write("c.wav",y,sr); h=hear("c.wav",one); r=difflib.SequenceMatcher(None,nz(h),nz(want)).ratio()-(.25 if d>mx else 0)
            if r>best[0]: best=(r,y,sr,h,"v2",want)
            if r>=.999: break
        except Exception: traceback.print_exc()
    if best[1] is None: continue
    os.makedirs(f"out/{k}",exist_ok=True); sf.write("c.wav",best[1],best[2]); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","c.wav","-af","aresample=24000","-ac","1","-b:a","96k",f"out/{k}/{i}.mp3"],check=True)
    rep.append([k,i,best[5],best[3],round(best[0],2),"v2",round(len(best[1])/best[2],2)]); print(rep[-1],flush=True)
json.dump(rep,open(f"out/rep2_{SH}.json","w"),ensure_ascii=False)
