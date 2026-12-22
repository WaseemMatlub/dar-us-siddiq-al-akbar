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
ALL=[(k,i,t) for k,f in(("abubakr",0),("amaya",1)) for i,t in lines(f).items()]; ME=ALL[SH::N]; print(len(ALL),len(ME),flush=True)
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
rep=[]
for k,i,t in ME:
    one=" " not in t.strip(); tgt=nz(t); best=(-1,None,None,"","")
    T=[("h",stop(t) if one else t,7,.6,.45),("n",bare(t),11,.6,.45),("h",t,23,.5,.5),("n",bare(t)+".",31,.7,.35),("v",stop(t),0,0,0),("h",stop(t)+".",47,.4,.6)]
    if one: T=[T[4]]+T[:4] if len(tgt)<=4 else T
    for tag,tx,sd,ex,cf in T:
        try:
            y,sr=conv(tx,k) if tag=="v" else say(tx,k,sd,ex,cf)
            d=len(y)/sr; mx=1.9 if one else 1.0+.62*len(t.split())
            if d<.25: continue
            sf.write("c.wav",y,sr); h=hear("c.wav",one); r=difflib.SequenceMatcher(None,nz(h),tgt).ratio()-(.25 if d>mx else 0)
            if r>best[0]: best=(r,y,sr,h,tag)
            if r>=.999: break
        except Exception: traceback.print_exc()
    if best[1] is None: rep.append([k,i,t,"NONE",0,""]); continue
    os.makedirs(f"out/{k}",exist_ok=True); sf.write("c.wav",best[1],best[2]); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","c.wav","-af","loudnorm=I=-15:TP=-1.5,aresample=24000","-ac","1","-b:a","56k",f"out/{k}/{i}.mp3"],check=True)
    rep.append([k,i,t,best[3],round(best[0],2),best[4],round(len(best[1])/best[2],2)]); print(rep[-1],flush=True)
json.dump(rep,open(f"out/rep_{SH}.json","w"),ensure_ascii=False)
