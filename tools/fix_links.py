"""Links in stories.json and answers.json name a lesson by its number in the unit. After adding or moving lessons, run this:
story links carry the lesson's title, so they are put right by title; the answers are listed for a look."""
import json, re, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); L = json.load(open(R + "/data/learn.json", encoding="utf-8")); U = {u["id"]: u["lessons"] for u in (L if isinstance(L, list) else L["units"])}
n = lambda s: re.sub(r"[^a-z0-9]", "", re.sub(r"[\u0600-\u06ff\ufdf0-\ufdff]", "", s).lower())
p = R + "/data/stories.json"; s = open(p, encoding="utf-8").read(); fixed, lost = [], []
def one(m):
    u, k, t = m[1], int(m[2]), m[3]
    if u not in U: return m[0]
    if k < len(U[u]) and n(U[u][k]["title"]) == n(t): return m[0]
    hit = [i for i, l in enumerate(U[u]) if n(l["title"]) == n(t)] or [i for i, l in enumerate(U[u]) if n(t) and (n(t) in n(l["title"]) or n(l["title"]) in n(t))]
    if not hit: lost.append(m[0]); return m[0]
    fixed.append(f"{u} {k}->{hit[0]} {t}"); return f'"{u}|{hit[0]}|{U[u][hit[0]]["title"]}"'
s2 = re.sub(r'"([a-z_]+)\|(\d+)\|([^"]+)"', one, s)
if s2 != s: json.loads(s2); open(p, "w", encoding="utf-8").write(s2)
print("fixed", len(fixed), fixed[:20]); print("not found", len(lost), lost[:20])
if "-v" in sys.argv:
    for a in json.load(open(R + "/data/answers.json", encoding="utf-8")):
        m = re.match(r"L:(\w+):(\d+)", a[-1] if isinstance(a[-1], str) else "")
        if m: print(f"{a[0][0]}  ->  {U[m[1]][int(m[2])]['title'] if int(m[2]) < len(U[m[1]]) else '!!! none'}")
