#!/usr/bin/env python3
"""Writes the number of cards of every deck, and of lessons of every guided book, into META in index.html."""
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); p = f"{R}/index.html"; s = open(p, encoding="utf-8").read()
i = s.index("const META = ") + len("const META = "); M, n = json.JSONDecoder().raw_decode(s[i:]); ch = []
for k in list(M["decks"]):
    f = f"{R}/data/decks/{k}.json"
    if not os.path.exists(f): continue
    d = json.load(open(f, encoding="utf-8")); c = len(d["cards"] if isinstance(d, dict) else d)
    if c != M["decks"][k]: ch.append((k, M["decks"][k], c)); M["decks"][k] = c
for k in list(M.get("lines", {})):
    f = f"{R}/data/lines/{k}.json"
    if os.path.exists(f):
        c = len(json.load(open(f, encoding="utf-8")))
        if c != M["lines"][k]: ch.append((k, M["lines"][k], c)); M["lines"][k] = c
if ch: open(p, "w", encoding="utf-8").write(s[:i] + json.dumps(M, ensure_ascii=False) + s[i + n:])
print("counts changed:", ch)
