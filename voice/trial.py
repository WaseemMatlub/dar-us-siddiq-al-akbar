import numpy as np, soundfile as sf, pyworld as pw, json, subprocess, re, traceback
from kokoro import KPipeline
SR=24000
REF={"abubakr":("am_puck","Hello my friends! I'm so happy to see you today. Wow, look at that! Shall we play a game together? Come on, let's go! It's going to be so much fun, you will love it!",290,1.17),
     "amaya":("af_bella","Hello my friends! I'm so happy to see you today. Wow, look at that! Shall we play a game together? Come on, let's go! It's going to be so much fun, you will love it!",325,1.12)}
def shift(x,f0t,form,lively=1.15):
    x=x.astype(np.float64); f0,t=pw.harvest(x,SR,f0_floor=70,f0_ceil=500); f0=pw.stonemask(x,f0,t,SR); sp=pw.cheaptrick(x,f0,t,SR); ap=pw.d4c(x,f0,t,SR); v=f0>0; n=np.zeros_like(f0); n[v]=np.exp(np.clip((np.log(f0[v])-np.median(np.log(f0[v])))*lively+np.log(f0t),np.log(170),np.log(620)))
    F=np.arange(sp.shape[1]); W=np.array([np.exp(np.interp(F/form,F,np.log(s+1e-16))) for s in sp]); A=np.array([np.interp(F/form,F,a) for a in ap]); y=pw.synthesize(n,W.copy(order="C"),np.clip(A,0,1).copy(order="C"),SR); return y/np.abs(y).max()*.9
p=KPipeline(lang_code="a")
for k,(v,t,f,m) in REF.items():
    x=np.concatenate([np.asarray(r.audio) for r in p(t,voice=v,speed=1.05)]); sf.write(f"voice/ref_{k}.wav",shift(x,f,m),SR)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
import torch, inspect
print(inspect.signature(ChatterboxMultilingualTTS.generate))
M=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
L=["السَّلَامُ عَلَيْكُمْ! اسْمِي أَبُو بَكْرٍ.","هَيَّا نَلْعَبْ! أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ.","كَيْفَ حَالُكَ؟ أَنَا بِخَيْرٍ.","تُفَّاحَةٌ","جَمَلٌ","الْقَمَرُ فِي السَّمَاءِ.","أَحْسَنْتَ! مُمْتَازٌ!"]
out=[]
from faster_whisper import WhisperModel
W=WhisperModel("medium",device="cpu",compute_type="int8")
for k in REF:
    for i,t in enumerate(L):
        for tag,tx in (("h",t),("n",re.sub("[\u064B-\u0652\u0670]","",t))):
            try:
                torch.manual_seed(7); w=M.generate(tx,language_id="ar",audio_prompt_path=f"voice/ref_{k}.wav",exaggeration=.75,cfg_weight=.4); f=f"voice/{k}_{i}_{tag}.wav"; sf.write(f,w.squeeze().cpu().numpy(),M.sr); s,_=W.transcribe(f,language="ar"); h=" ".join(x.text for x in s).strip(); out.append([k,i,tag,t,h,round(w.shape[-1]/M.sr,2)]); print(out[-1],flush=True)
            except Exception as e: traceback.print_exc(); out.append([k,i,tag,t,"ERR "+str(e)[:120],0])
json.dump(out,open("voice/out.json","w"),ensure_ascii=False,indent=0)
