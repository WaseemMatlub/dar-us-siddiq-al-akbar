# Eighth pass: every line judged letter by letter, and rebuilt from a correct reading wherever the child's own clip gets a sound wrong.
import json,re,os,sys,subprocess,traceback,difflib,glob,time
import numpy as np, soundfile as sf, torch
SH,N=int(sys.argv[1]),int(sys.argv[2]); LIM=int(os.environ.get("LIM","0")); os.makedirs("out",exist_ok=True); torch.set_num_threads(os.cpu_count() or 2)
src=open("voice/make7.py").read()
exec(src[src.index("G=json.load"):src.index("CF={")])                       # the lines, the tanween written out, the encouragements
exec(src[src.index("bare=lambda"):src.index("def segs(")]); exec(src[src.index("def segs("):src.index("from faster_whisper")])
import parselmouth
from parselmouth.praat import call
from faster_whisper import WhisperModel
from transformers import Wav2Vec2ForCTC,Wav2Vec2Processor
W=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8")
M="jonatasgrosman/wav2vec2-large-xlsr-53-arabic"; PR=Wav2Vec2Processor.from_pretrained(M); CT=Wav2Vec2ForCTC.from_pretrained(M).eval(); VO=PR.tokenizer.get_vocab(); BL=PR.tokenizer.pad_token_id
sr=24000; V=None; P=None
NEW={"talbiyah":"لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ!","subhan":"سُبْحَانَ اللَّهِ!","astagh":"أَسْتَغْفِرُ اللَّهَ!","salawat":"اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ!"}
TX={"abubakr":{**lines(0),**EX(0),**NEW},"amaya":{**lines(1),**EX(1),**NEW}}
def load(p,r=sr):
    b=subprocess.run(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","1","-ar",str(r),"-"],capture_output=True).stdout; return np.frombuffer(b,np.float32).astype(np.float64)
def rs(x,a,b):
    import librosa; return librosa.resample(np.asarray(x,dtype=np.float32),orig_sr=a,target_sr=b)
# ---------------- what was said, letter by letter
NF="".join
def ctc(x):
    y=rs(np.concatenate([np.zeros(int(sr*.12)),x,np.zeros(int(sr*.12))]),sr,16000); i=PR(y,sampling_rate=16000,return_tensors="pt")
    with torch.no_grad(): l=CT(i.input_values).logits[0].log_softmax(-1)
    ids=l.argmax(-1).tolist(); o=[]; pv=-1
    for q in ids:
        if q!=pv and q!=BL: o.append(q)
        pv=q
    return l,PR.tokenizer.decode(o,skip_special_tokens=True) if o else ""
def enc(t):
    t=t.replace(" ","|"); return [VO[c] for c in t if c in VO]
def ll(l,t):
    e=enc(t)
    if not e or len(e)*2+1>l.shape[0]*2: return -99.0
    return -float(torch.nn.functional.ctc_loss(l[:,None],torch.tensor([e]),torch.tensor([l.shape[0]]),torch.tensor([len(e)]),blank=BL,reduction="sum",zero_infinity=True))
CON={"ق":"كغا","ك":"ق","ح":"هخع","ه":"حا","خ":"حكغه","ع":"احغه","ص":"سز","س":"صثت","ث":"سفت","ض":"دظز","د":"ضذت","ط":"تد","ت":"طد","ظ":"زذضد","ذ":"زدظ","ز":"ذسظ","غ":"خقع","ر":"لغ","ل":"رن","ج":"شد","ش":"سج","ب":"مف","م":"بن","ن":"مل","ف":"ثبه","و":"ف","ي":"ج"}
def spell(t):      # as the recogniser writes it: no marks, the article kept
    t=bare(t); t=re.sub("[!؟.،]","",t).replace("ٱ","ا"); return re.sub(r"\s+"," ",t).strip()
def forms(t):
    b=spell(t); r=[b]
    if any(c in t.rstrip("!؟.، ")[-3:] for c in TAN) and " " not in b:
        k=b.rstrip("ا") if t.rstrip("!؟.، ").endswith("ًا") else b; k=re.sub("ة$","ت",k); r+=[k+"ن",k+"ون",k+"ٌ"]
    return r
def judge(x,t):
    l,g=ctc(x); F=forms(t); v=[ll(l,f) for f in F]; b=int(np.argmax(v)); best=v[b]; m=[]; word=F[b]
    for i,c in enumerate(word):
        for q in CON.get(c,""):
            if b and i>=len(word)-1: continue
            m.append((best-ll(l,word[:i]+q+word[i+1:]),c+">"+q))
    m.sort(); mg=m[0] if m else (3.0,"")
    n=max(1,len(word)); return dict(m=round(mg[0],2),why=mg[1],lp=round(best/n,2),g=g,s=round(max(difflib.SequenceMatcher(None,nz(g),nz(f)).ratio() for f in F),2),tan=b>0)
def hear(p):
    s,_=W.transcribe(p,language="ar",beam_size=5,condition_on_previous_text=False,initial_prompt=None); return " ".join(q.text for q in s).strip()
def score(x,t):
    sf.write("c.wav",x,sr); j=judge(x,t); h=hear("c.wav"); F=forms(t); w=max(difflib.SequenceMatcher(None,nz(h),nz(f)).ratio() for f in F); j["h"]=h; j["w"]=round(w,2); d=len(x)/sr; n=len(spell(t).replace(" ","")); j["d"]=round(d,2)
    ok=.10*n+.05<=d<=.26*n+1.0; j["t"]=round(3*j["s"]+2.2*w+.55*float(np.clip(j["m"],-5,2.5))+.5*float(np.clip(j["lp"]+1.2,-2,1))+(.35 if j["tan"] else 0)-(0 if ok else 1.2),2); return j
# ---------------- making it
AIM={"abubakr":(.955,228),"amaya":(1.045,306)}
def style(x,k,i,made):
    fr,md=AIM[k]; word=len(spell(TX[k].get(i) or TX[k].get(i+"f") or "a b").split())==1; md*=1.05 if i.startswith(("yes","go","play","hi","tal")) else 1.0
    s=parselmouth.Sound(np.concatenate([np.zeros(int(sr*.06)),x,np.zeros(int(sr*.06))]),sampling_frequency=sr); p=s.to_pitch(None,110.0,650.0); f=p.selected_array["frequency"]; f=f[f>0]
    if len(f)<6: y=call(s,"Change gender",110,650,fr if not made else 1.0,0,1.0,1.0)
    else:
        r=np.log(np.percentile(f,92)/np.percentile(f,8)+1e-6); rng=float(np.clip(np.log(1.75 if word else 2.0)/max(r,.12),.8,2.2)) if made else 1.0
        fm=fr if not made else 1.0; y=call(s,"Change gender",110,650,fm,md,rng,1.0)
    y=trim(np.asarray(y.values[0],dtype=np.float32),sr); return loud(y,k)
def loud(y,k):
    sf.write("st.wav",y,sr); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","st.wav","-af","highpass=f=100,equalizer=f=3000:t=q:w=1.1:g=%s,equalizer=f=7500:t=q:w=1:g=1.5,acompressor=threshold=-22dB:ratio=2.2:attack=5:release=80:makeup=2,alimiter=limit=0.93"%(1.5 if k=="abubakr" else 2.5),"-ar",str(sr),"st2.wav"],check=True)
    y,_=sf.read("st2.wav"); r=np.sqrt((y**2).mean()); y=y*min(.14/max(r,1e-4),.94/max(1e-4,np.abs(y).max())); return y.astype(np.float32)
def vc(p,k):
    global V
    if V is None:
        from chatterbox.vc import ChatterboxVC
        V=ChatterboxVC.from_pretrained(device="cpu")
    w=V.generate(p,target_voice_path=f"voice/ref_{k}.mp3"); return rs(w.squeeze().cpu().numpy(),V.sr,sr)
def piper(text,ls):
    global P
    from piper import PiperVoice
    import wave
    if P is None: P=PiperVoice.load("ar_JO-kareem-medium.onnx")
    try:
        from piper import SynthesisConfig; kw=dict(syn_config=SynthesisConfig(length_scale=ls,noise_scale=.6,noise_w_scale=.7))
    except Exception: kw={}
    with wave.open("p.wav","wb") as wf: (P.synthesize_wav if hasattr(P,"synthesize_wav") else P.synthesize)(text,wf,**kw)
    return trim(load("p.wav"),sr)
def up(x,k):       # a grown reader lifted to a child's register, so that the child's voice can take it
    fr,md=(1.20,240) if k=="abubakr" else (1.27,300); s=parselmouth.Sound(np.asarray(x,dtype=np.float64),sampling_frequency=sr); y=call(s,"Change gender",70,350,fr,md,1.35,1.0); return np.asarray(y.values[0],dtype=np.float32)
def parts(x,n):    # the takes in one long clip, split at the pauses
    S,e,h=segs(x,sr,.16); S=[q for q in S if (q[1]-q[0])>=12]; 
    if len(S)>n: S=sorted(sorted(S,key=lambda q:-(q[1]-q[0]))[:n])
    return [x[max(0,(a-4)*h):(b+6)*h] for a,b in S]
def takes(k,i,t,seed):
    one=len(spell(t).split())==1; txt=phon(t) if seed%2==0 else t; ls=(1.05,1.18,.98,1.1)[seed%4]; a=piper(re.sub("[!؟.]","",txt) if one else txt,ls); a=up(a,k); gap=np.zeros(int(sr*.34),np.float32); n=3 if one else 1
    x=np.concatenate([np.zeros(int(sr*.15),np.float32)]+sum(([a,gap] for _ in range(n)),[])); sf.write("u.wav",x,sr); torch.manual_seed(100+seed); w=vc("u.wav",k)
    return [("vc",y) for y in (parts(w,n) if one else [w])]+[("up",a)]
ALL=[(k,os.path.basename(p)[:-4]) for k in ("abubakr","amaya") for p in sorted(glob.glob(f"voice/clips7/{k}/*.mp3"))]
MISS=[(k,i) for k in ("abubakr","amaya") for i in list(NEW)+[f"l{q}" for q in range(28)] if not os.path.exists(f"voice/clips7/{k}/{i}.mp3")]; ALL+=MISS; J=ALL[SH::N]; J=J[:LIM] if LIM else J; rep=[]
for k,i in J:
    t0=time.time()
    try:
        t=TX[k].get(i) or TX[k].get(i+"f") or ""; os.makedirs(f"out/{k}",exist_ok=True); C=[]; p=f"voice/clips7/{k}/{i}.mp3"
        def add(tag,x,made):
            y,_=cut(np.asarray(x,dtype=np.float32),sr) if made else (np.asarray(x,dtype=np.float32),0)
            if len(y)<sr*.12: return
            y=style(y,k,i,True) if made else loud(y,k); j=score(y,t); j["tag"]=tag; C.append((j["t"]-(0 if tag=="own" else .35)-(.9 if tag.startswith("up") else 0),j,y)); print(k,i,tag,j["t"],j["m"],j["why"],"|",j["g"],"|",j["h"],"|",t,flush=True)
        if os.path.exists(p): add("own",load(p),False)
        good=lambda:any(c[1]["m"]>.6 and c[1]["s"]>=.8 and c[1]["w"]>=.7 for c in C)
        if t:
            for sd in range(4):
                if good() and (sd>0 or C[0][1]["tag"]=="own"): break
                for tag,y in takes(k,i,t,sd): add(f"{tag}{sd}",y,True)
        elif C: C[0][1]["t"]=9
        C.sort(key=lambda c:-c[0]); b=C[0]; sf.write("b.wav",b[2],sr); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","b.wav","-ac","1","-ar","24000","-b:a","64k",f"out/{k}/{i}.mp3"],check=True)
        rep.append([k,i,b[1]["tag"],b[1]["t"],{q:b[1][q] for q in ("m","why","g","h","s","w","d")},t,[(c[1]["tag"],c[1]["t"],c[1]["m"],c[1]["why"],c[1]["g"],c[1]["h"]) for c in C]]); print("==",k,i,b[1]["tag"],b[1]["t"],round(time.time()-t0),"s",flush=True)
    except Exception: traceback.print_exc(); rep.append([k,i,"FAILED",0,{},"",[]])
    json.dump(rep,open(f"out/rep8_{SH}.json","w"),ensure_ascii=False)
