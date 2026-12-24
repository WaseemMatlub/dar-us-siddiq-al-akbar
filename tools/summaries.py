#!/usr/bin/env python3
"""English chapter titles and plain explanations for the Arabic course books.

tools/summaries/<book>.txt holds one line a chapter:  number | English title | what the chapter says, in plain words
This writes them into data/texts/<book>.json as `he` (title) and `sum` (explanation).
Run it again after changing a text. A line that has only a title is fine."""
import json, os, sys, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def main(only):
    for f in sorted(glob.glob(os.path.join(R, "tools/summaries/*.txt"))):
        b = os.path.basename(f)[:-4]
        if only and b not in only: continue
        p = os.path.join(R, "data/texts", b + ".json"); d = json.load(open(p, encoding="utf-8")); S = d["sections"]; n = m = 0; seen = set()
        for k, line in enumerate(open(f, encoding="utf-8"), 1):
            line = line.rstrip("\n")
            if not line.strip() or line.startswith("#"): continue
            x = line.split("|", 2); i = int(x[0]); assert i < len(S) and i not in seen, (b, k, line[:80]); seen.add(i)
            t = x[1].strip(); s = x[2].strip() if len(x) > 2 else ""
            if t: S[i]["he"] = t; n += 1
            if s: S[i]["sum"] = s; m += 1
            elif "sum" in S[i]: del S[i]["sum"]
        json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(f"{b}: {len(S)} chapters, {n} titles, {m} explanations" + ("" if len(seen) == len(S) else f"  (missing: {[i for i in range(len(S)) if i not in seen][:20]})"))
main(sys.argv[1:])
