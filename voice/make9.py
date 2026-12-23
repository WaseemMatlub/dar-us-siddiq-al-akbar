# Ninth pass: the letters, and the few words that neither listener recognised, said inside a short phrase ("the letter Ba", "this is a flower"),
# where the child's own voice has room to say every sound. Many takes of each; the clearest is kept.
import sys,os,json,glob
_src=open("voice/make8.py").read(); exec(_src[:_src.index("ALL=[(k,")])
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
M9=None
def say(text,k,seed):
    global M9
    if M9 is None: M9=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
    ex,cf,tp=[(.6,.5,.7),(.75,.4,.8),(.5,.6,.6),(.85,.35,.8),(.65,.3,.7),(.9,.5,.75)][seed%6]; torch.manual_seed(900+seed)
    w=M9.generate(text,language_id="ar",audio_prompt_path=f"voice/ref_{k}.mp3",exaggeration=ex,cfg_weight=cf,temperature=tp); return rs(trim(w.squeeze().cpu().numpy(),M9.sr),M9.sr,sr)
SUN="تثدذرزسشصضطظلن"
def letter(n): c=n[0]; return "حَرْفُ الْأَلِفْ." if c in "أا" else "حَرْفُ "+("ال"+c+"ّ"+n[1:] if c in SUN else "الْ"+n)+"."
PH={"garden_w1":"هَذِهِ زَهْرَةٌ.","home_w5":"هَذِهِ سَاعَةٌ.","market_w0":"هَذَا ثَوْبٌ.","home_w6":"هَذَا مِصْبَاحٌ.","opp_2b":"هَذَا بَارِدٌ.","opp_10a":"هَذَا ثَقِيلٌ.","day_1":"يَوْمُ الِاثْنَيْنِ.","num_8":"الرَّقْمُ تِسْعَةٌ.","num_5":"الرَّقْمُ سِتَّةٌ."}
DO={"abubakr":[f"l{i}" for i in range(28)]+["garden_w1","home_w5","market_w0","home_w6","opp_2b","opp_10a","day_1"],"amaya":[f"l{i}" for i in range(28)]+["market_w0","num_8","num_5","opp_10a"]}
OLD={}
for f in glob.glob("voice/clips8/rep8_*.json"):
    for r in json.load(open(f)): OLD[(r[0],r[1])]=r
def fine(k,i):    # a letter that both listeners already hear inside its phrase stays as it is
    r=OLD.get((k,i)); 
    if not r or not i.startswith("l"): return False
    c=spell(letter(LN[int(i[1:])])).rstrip("."); return min(difflib.SequenceMatcher(None,nz(r[4]["g"]),nz(c)).ratio(),difflib.SequenceMatcher(None,nz(r[4]["h"]),nz(c)).ratio())>=.9
T9=[(k,i) for k in DO for i in DO[k] if not fine(k,i)]; print(len(T9),"to say again",flush=True); J=T9[SH::N]; J=J[:LIM] if LIM else J; rep=[]
for k,i in J:
    t0=time.time(); t=letter(LN[int(i[1:])]) if i.startswith("l") else PH[i]; t1=t.rstrip("."); os.makedirs(f"out/{k}",exist_ok=True); C=[]
    try:
        for sd in range(16):
            x=say(phon(t) if sd%2 else t,k,sd)
            y,_=cut(np.asarray(x,dtype=np.float32),sr)
            if len(y)<sr*.3: continue
            y=style(y,k,i,True); j=score(y,t1); C.append((j["t"],j,y)); print(k,i,sd,j["t"],j["m"],j["why"],"|",j["g"],"|",j["h"],"|",t1,flush=True)
            if sd>=3 and sum(c[1]["s"]>=.92 and c[1]["w"]>=.92 and c[1]["m"]>.6 for c in C)>=2: break
        C.sort(key=lambda c:-c[0]); b=C[0]; sf.write("b.wav",b[2],sr); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","b.wav","-ac","1","-ar","24000","-b:a","64k",f"out/{k}/{i}.mp3"],check=True)
        rep.append([k,i,"phrase",b[1]["t"],{q:b[1][q] for q in ("m","why","g","h","s","w","d")},t1,[(c[1]["t"],c[1]["m"],c[1]["why"],c[1]["g"],c[1]["h"]) for c in C]]); print("==",k,i,b[1]["t"],b[1]["g"],"|",b[1]["h"],round(time.time()-t0),"s",flush=True)
    except Exception: traceback.print_exc(); rep.append([k,i,"FAILED",0,{},"",[]])
    json.dump(rep,open(f"out/rep9_{SH}.json","w"),ensure_ascii=False)
