#!/usr/bin/env python3
"""Joins sentences that a page or line break had cut into pieces, in books that have an English translation.

A paragraph is joined to the one before it when the English before it has no full stop and it begins with a small letter
(or when a list begins after a colon). The place it came from is left empty, so every other paragraph keeps its number;
links in data/*.json that pointed to it now point to the joined paragraph."""
import json, os, re, sys, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
END = re.compile(r"[A-Za-z0-9,;:)\u0600-\u06ff'’]$"); LOW = re.compile(r"[a-z(‘'\"“]*[a-z]")
def cut(a, b):
    a, b = a.strip(), b.strip()
    if not a or not b or not LOW.match(b) or re.match(r"[‘'\"“(]*[A-Z]", b): return False
    return bool(re.search(r"[A-Za-z,;:)]$", a))
def main(books):
    for b in books:
        p = f"{R}/data/texts/{b}.json"; d = json.load(open(p, encoding="utf-8")); mv = {}; n = 0
        for i, s in enumerate(d["sections"]):
            P, E = s["p"], s.get("en") or []
            j = None
            for k in range(len(P)):
                if k >= len(E) or not E[k].strip(): 
                    if P[k].strip(): j = None
                    continue
                if j is not None and cut(E[j], E[k]) and len(E[j]) + len(E[k]) < 1500:
                    P[j] = (P[j].rstrip() + " " + P[k].lstrip()).strip(); E[j] = E[j].rstrip() + " " + E[k].lstrip(); P[k] = E[k] = ""; mv[i, k] = j; n += 1
                else: j = k
        if not n: print(b, "nothing to join"); continue
        json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); m = 0
        for f in glob.glob(f"{R}/data/*.json"):
            t = o = open(f, encoding="utf-8").read()
            t = re.sub(r'("b":\s?"t_%s",\s?"i":\s?)(\d+)(,\s?"j":\s?)(\d+)' % b, lambda x: x[1] + x[2] + x[3] + str(mv.get((int(x[2]), int(x[4])), int(x[4]))), t)
            t = re.sub(r"\bt_%s\|(\d+)\|(\d+)" % b, lambda x: f"t_{b}|{x[1]}|{mv.get((int(x[1]), int(x[2])), int(x[2]))}", t)
            if t != o: m += sum(a != c for a, c in zip(re.findall(r"\d+", o), re.findall(r"\d+", t))); open(f, "w", encoding="utf-8").write(t)
        print(f"{b}: {n} pieces joined, {m} links moved")
main(sys.argv[1:])
