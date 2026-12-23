# Listens to every finished clip exactly as it is in the app, after the stray breaths were cut off, and writes down what is heard.
import sys,os,json,traceback
_src=open("voice/make8.py").read(); exec(_src[:_src.index("ALL=[(k,")])
import librosa
T=json.load(open("voice/check_text.json")); A=[(w,i) for w in "bg" for i in sorted(T[w])]; rep=[]
for w,i in A[SH::N]:
    try:
        y,_=librosa.load(f"voice/v9g/{w}/{i}.mp3",sr=sr); j=score(y,T[w][i] or "نعم"); rep.append([w,i,T[w][i],{q:j[q] for q in ("t","m","why","g","h","s","w","d")}]); print(w,i,T[w][i],"|",j["g"],"|",j["h"],"|",j["m"],j["why"],j["s"],j["w"],flush=True)
    except Exception: traceback.print_exc(); rep.append([w,i,T[w][i],{}])
    json.dump(rep,open(f"out/rep13_{SH}.json","w"),ensure_ascii=False)
