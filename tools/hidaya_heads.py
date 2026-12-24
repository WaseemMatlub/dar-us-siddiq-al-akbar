#!/usr/bin/env python3
"""Chapter titles of al-Hidayah: the Arabic headings the import had lost, an English title for every chapter,
and the main chapter (Kitab) each one belongs to. Titles are in tools/summaries/hidaya_titles.lst.  Safe to repeat."""
import json, os, re, unicodedata
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
K = """1 كِتَابُ الطَّهَارَاتِ;14 كِتَابُ الصَّلَاةِ;53 كِتَابُ الزَّكَاةِ;68 كِتَابُ الصَّوْمِ;75 كِتَابُ الْحَجِّ;98 كِتَابُ النِّكَاحِ;113 كِتَابُ الرَّضَاعِ;114 كِتَابُ الطَّلَاقِ;146 كِتَابُ الْعَتَاقِ;155 كِتَابُ الْأَيْمَانِ;170 كِتَابُ الْحُدُودِ;180 كِتَابُ السَّرِقَةِ;187 كِتَابُ السِّيَرِ;205 كِتَابُ اللَّقِيطِ;206 كِتَابُ اللُّقَطَةِ;207 كِتَابُ الْإِبَاقِ;208 كِتَابُ الْمَفْقُودِ;209 كِتَابُ الشَّرِكَةِ;214 كِتَابُ الْوَقْفِ;217 كِتَابُ الْبُيُوعِ;243 كِتَابُ الصَّرْفِ;245 كِتَابُ الْكَفَالَةِ;251 كِتَابُ الْحَوَالَةِ;252 كِتَابُ أَدَبِ الْقَاضِي;260 كِتَابُ الشَّهَادَاتِ;268 كِتَابُ الرُّجُوعِ عَنِ الشَّهَادَةِ;269 كِتَابُ الْوَكَالَةِ;277 كِتَابُ الدَّعْوَى;287 كِتَابُ الْإِقْرَارِ;293 كِتَابُ الصُّلْحِ;299 كِتَابُ الْمُضَارَبَةِ;307 كِتَابُ الْوَدِيعَةِ;309 كِتَابُ الْعَارِيَّةِ;310 كِتَابُ الْهِبَةِ;314 كِتَابُ الْإِجَارَاتِ;326 كِتَابُ الْمُكَاتَبِ;334 كِتَابُ الْوَلَاءِ;336 كِتَابُ الْإِكْرَاهِ;338 كِتَابُ الْحَجْرِ;342 كِتَابُ الْمَأْذُونِ;346 كِتَابُ الْغَصْبِ;350 كِتَابُ الشُّفْعَةِ;359 كِتَابُ الْقِسْمَةِ;365 كِتَابُ الْمُزَارَعَةِ;367 كِتَابُ الْمُسَاقَاةِ;368 كِتَابُ الذَّبَائِحِ;371 كِتَابُ الْأُضْحِيَّةِ;374 كِتَابُ الْكَرَاهِيَةِ;381 كِتَابُ إِحْيَاءِ الْمَوَاتِ;386 كِتَابُ الْأَشْرِبَةِ;389 كِتَابُ الصَّيْدِ;394 كِتَابُ الرَّهْنِ;407 كِتَابُ الْجِنَايَاتِ;415 كِتَابُ الدِّيَاتِ;435 كِتَابُ الْمَعَاقِلِ;438 كِتَابُ الْوَصَايَا;453 كِتَابُ الْخُنْثَى"""
sh = lambda t: re.sub("([\u064b-\u0650])\u0651", "\u0651\\1", unicodedata.normalize("NFC", t))     # the shadda first, as in the data
kit = [(int(x.split(" ", 1)[0]), sh(x.split(" ", 1)[1])) for x in K.split(";")]
p = os.path.join(R, "data/texts/hidaya.json"); d = json.load(open(p, encoding="utf-8")); S = d["sections"]
for l in open(os.path.join(R, "tools/summaries/hidaya_titles.lst"), encoding="utf-8"):
    if not l.strip() or l[0] == "#": continue
    i, ar, en = l.rstrip("\n").split("|"); i = int(i); s = S[i]
    if ar:
        part = re.search(r"\s*\(\d+/\d+\)\s*$", s["h"]); s["h"] = sh(ar) + (" " + part[0].strip() if part else "")
    s["he"] = en; s["parent"] = next((k for a, k in reversed(kit) if a <= i), s["h"])
json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(S), "chapters,", len(kit), "main chapters")
# the parts hold the headings again; and the first lines of a chapter that only repeat its heading are left empty (the numbering stays)
pl = lambda t: re.sub(r"[^\u0621-\u064a ]", "", re.sub("[\u064b-\u0652\u0670]", "", t)).strip()
sp = d["split"]; n = 0
for k in range((len(S) + sp - 1) // sp):
    q = os.path.join(R, f"data/texts/hidaya/{k}.json"); P = json.load(open(q, encoding="utf-8"))
    for j, x in enumerate(P):
        s = S[k * sp + j]
        for f in ("h", "he", "parent"):
            if f in s: x[f] = s[f]
        own = {pl(s["h"]), pl(s["parent"]), pl(re.sub(r"\s*\(\d+/\d+\)", "", s["h"]))}; own |= {re.sub(r"^(باب|كتاب|فصل) (في )?", "", o) for o in own}
        for i, t in enumerate(x["p"][:3]):
            if not t: continue
            u = pl(t)
            if len(u) < 60 and (u in own or re.sub(r"^(باب|كتاب|فصل) (في )?", "", u) in own or u in ("فصل", "فصل ")): x["p"][i] = ""; n += 1
            else: break
    json.dump(P, open(q, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(n, "repeated headings left empty")
