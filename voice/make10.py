# Tenth pass, a small one: the lines heard most often ("your turn", "good try", "goodbye"), and the last letters and words where one sound still came out as another.
import sys,os,json,glob
_s9=open("voice/make9.py").read(); exec(_s9[:_s9.index("T9=[(k,i)")])
BOTH={"no2":"مُحَاوَلَةٌ جَيِّدَةٌ!","bye":"مَعَ السَّلَامَةِ!"}
T10={"abubakr":{**BOTH,"turn":"دَوْرُكَ! رَدِّدْ مَعِي!","again":"حَاوِلْ مَرَّةً أُخْرَى!","l16":"حَرْفُ الظَّاءْ.","opp_6b":"الْبَابُ مُغْلَقٌ.","num_1":"هُمَا اثْنَانِ.","opp_8a":"هُوَ قَوِيٌّ.","opp_7a":"هُوَ غَنِيٌّ.","home_w3":"هَذَا كُرْسِيٌّ."},
 "amaya":{**BOTH,"turn":"دَوْرُكِ! رَدِّدِي مَعِي!","l3":"حَرْفُ الثَّاءْ.","l9":"حَرْفُ الرَّاءْ.","l13":"حَرْفُ الصَّادْ.","l15":"حَرْفُ الطَّاءْ.","l6":"حَرْفُ الْخَاءْ.","l16":"حَرْفُ الظَّاءْ.","num_1":"هُمَا اثْنَانِ.","num_2":"هَذِهِ ثَلَاثَةٌ.","num_4":"هَذِهِ خَمْسَةٌ.","num_5":"هَذِهِ سِتَّةٌ.","num_7":"هَذِهِ ثَمَانِيَةٌ.","num_8":"هَذِهِ تِسْعَةٌ.","day_1":"يَوْمُ الِاثْنَيْنِ.","day_5":"يَوْمُ الْجُمُعَةِ.","food_w1":"هَذَا خُبْزٌ.","food_w6":"هَذَا مَوْزٌ.","col_0":"لَوْنُهُ أَحْمَرُ.","animals_w3":"هَذِهِ بَقَرَةٌ.","masjid_w3":"هَذَا هِلَالٌ.","salam_w3":"هَذَا قَلْبٌ.","school_w1":"هَذَا قَلَمٌ.","market_s3":"أُرِيدُ ثَوْبًا أَبْيَضَ."}}
SIB={i:f"voice/clips9/abubakr/{i}.mp3" for i in ("l3","l9","l13","l15","l6","day_1")}   # the same words, already right in the boy's clip
A=[(k,i) for k in T10 for i in T10[k]]; J=A[SH::N]; J=J[:LIM] if LIM else J; rep=[]
for k,i in J:
    t0=time.time(); t=T10[k][i]; t1=t.rstrip("."); TX[k][i]=t1; os.makedirs(f"out/{k}",exist_ok=True); C=[]
    def add(tag,x):
        try:
            y,_=cut(np.asarray(x,dtype=np.float32),sr)
            if len(y)<sr*.3: return
            y=style(y,k,i,True); j=score(y,t1); v=j["t"]+.4*float(np.clip(j["m"],-6,3))-(1.0 if tag.startswith("up") else 0); C.append((v,j,y,tag)); print(k,i,tag,round(v,2),j["m"],j["why"],"|",j["g"],"|",j["h"],"|",t1,flush=True)
        except Exception: traceback.print_exc()
    good=lambda n:sum(c[1]["s"]>=.92 and c[1]["w"]>=.85 and c[1]["m"]>.6 for c in C)>=n
    try:
        if k=="amaya" and i in SIB:
            for sd in range(4): torch.manual_seed(300+sd); add(f"sib{sd}",vc(SIB[i],k))
        for sd in range(12):
            if good(3): break
            add(f"say{sd}",say(phon(t) if sd%2 else t,k,40+sd))
        for sd in range(4):
            if good(2): break
            for tag,y in takes(k,i,t1,sd): add(f"{tag}{sd}",y)
        C.sort(key=lambda c:-c[0])
        for n,b in enumerate(C[:3]): sf.write("b.wav",b[2],sr); subprocess.run(["ffmpeg","-loglevel","error","-y","-i","b.wav","-ac","1","-ar","24000","-b:a","64k",f"out/{k}/{i}{'' if not n else '_'+str(n+1)}.mp3"],check=True)
        rep.append([k,i,C[0][3],round(C[0][0],2),{q:C[0][1][q] for q in ("m","why","g","h","s","w","d")},t1,[(c[3],round(c[0],2),c[1]["m"],c[1]["why"],c[1]["g"],c[1]["h"]) for c in C]]); print("==",k,i,C[0][3],C[0][1]["g"],"|",C[0][1]["h"],round(time.time()-t0),"s",flush=True)
    except Exception: traceback.print_exc(); rep.append([k,i,"FAILED",0,{},"",[]])
    json.dump(rep,open(f"out/rep10_{SH}.json","w"),ensure_ascii=False)
