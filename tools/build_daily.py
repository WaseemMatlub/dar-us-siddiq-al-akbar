"""Hadith of the Day. Reads tools/data/daily.txt (number in Sahih al-Bukhari | narrator | our own plain English) and
finds the place of each one in the library, so that "Read in context" opens it. Writes data/daily.json."""
import json, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); B = json.load(open(f"{R}/data/texts/bukhari.json")); sp = B["split"]; n = len(B["sections"]); at = {}
for k in range((n + sp - 1) // sp):
    for q, s in enumerate(json.load(open(f"{R}/data/texts/bukhari/{k}.json"))):
        for j, e in enumerate(s.get("en") or []):
            m = re.match(r"Bukhari (\d+)(?:\s*[–,-]\s*(\d+))?\.", (e or "").strip())
            if m:
                for x in range(int(m[1]), int(m[2] or m[1]) + 1): at.setdefault(x, (k * sp + q, j, s["parent"]))
        m = re.search(r"(\d+)[–-](\d+)", s["h"])
        if m:
            for x in range(int(m[1]), int(m[2]) + 1): at.setdefault(("sec", x), (k * sp + q, 0, s["parent"]))
W = {"'A'ishah": "رضي الله عنها", "Ibn 'Umar": "رضي الله عنهما", "Ibn 'Abbas": "رضي الله عنهما", "'Abdullah ibn 'Amr": "رضي الله عنهما", "al-Nu'man ibn Bashir": "رضي الله عنهما", "Jabir": "رضي الله عنهما", "Abu Sa'id and Abu Hurayrah": "رضي الله عنهما", "Usamah ibn Zayd": "رضي الله عنهما", "al-Miswar": "رضي الله عنهما", "'Umar ibn Abi Salamah": "رضي الله عنهما", "'Imran ibn Husayn": "رضي الله عنهما"}
out = []; sec = []; miss = []
for l in open(f"{R}/tools/data/daily.txt", encoding="utf-8"):
    if not l.strip(): continue
    num, by, e = [x.strip() for x in l.split("|", 2)]; num, _, lib = num.partition("="); num = int(num); p = at.get(int(lib or num))   # "6114=6110": our library's copy numbers it 6110
    if not p: p = at.get(("sec", num)); (sec if p else miss).append(num)
    if not p: continue
    out.append({"n": 0 if lib else num, "by": f"{by} {W.get(by, 'رضي الله عنه')}", "e": e, "i": p[0], "j": p[1]})
json.dump(out, open(f"{R}/data/daily.json", "w"), ensure_ascii=False, separators=(",", ":")); print(len(out), "hadith; by section only:", sec, "missing:", miss, os.path.getsize(f"{R}/data/daily.json"))
