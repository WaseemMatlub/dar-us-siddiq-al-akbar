import sys as _s, pathlib as _p
_s.path.insert(0,str(_p.Path(__file__).resolve().parent)); import capitals as _c; print('capital letters put right in',_c.run(),'files')
import gzip as _g, os as _o, json as _j, hashlib as _h
# the list behind "Save Everything": every lesson, book and sound file with its size
def _offline():
    G={"core":[],"books":[],"dict":[],"audio":[]}
    for r,d,f in _o.walk("."):
        r=_o.path.normpath(r)
        if not (r=="data" or r.startswith("data/") or r=="audio" or r.startswith("audio/")): continue
        for x in sorted(f):
            p=f"{r}/{x}"
            if x in("offline.json","config.json") or x.startswith("."): continue
            g="audio" if p.startswith("audio/") and not p.startswith("audio/games/") else "books" if p.startswith("data/texts/") else "dict" if p.startswith(("data/dict/","data/sharh/","data/covers/")) and not p.startswith("data/covers/s/") or (p.startswith("data/decks/") and not _o.path.basename(p).startswith(("fard_","quran"))) else "core"
            G[g].append([p,len(_g.compress(open(p,"rb").read(),6,mtime=0)) if p.endswith(".json") else _o.path.getsize(p)])
    for v in G.values(): v.sort()
    b=_j.dumps(G,separators=(",",":")); G["v"]=_h.md5(b.encode()).hexdigest()[:8]
    open("data/offline.json","w").write(_j.dumps(G,separators=(",",":"))); print("offline",{k:(len(v),round(sum(y for _,y in v)/1e6,1)) for k,v in G.items() if k!="v"})
_offline()
"""Run before every publish. Keeps the lesson file's version the same in index.html and sw.js, and gives the app a new version
so phones refresh their offline copy. Usage: python3 tools/release.py"""
import hashlib, re
s = open("index.html", encoding="utf-8").read(); w = open("sw.js", encoding="utf-8").read()
h = lambda b: hashlib.md5(b).hexdigest()
import os, json
# the version of every lesson, book, deck and list
dv = {}
for r, d, f in os.walk("data"):
    if any(k in r for k in ("data/dict", "data/sharh", "data/covers", "data/art")): continue
    for n in f:
        if n.endswith(".json") and n not in ("offline.json", "config.json", "fixes.json"): dv[f"{r}/{n}"] = h(open(f"{r}/{n}", "rb").read())[:6]
dv["data/offline.json"] = h(open("data/offline.json", "rb").read())[:6]
s, k = re.subn(r"const DV = \{.*?\};", lambda m: "const DV = " + json.dumps(dict(sorted(dv.items())), separators=(",", ":")) + ";", s, count=1); assert k == 1
w = re.sub(r'\["(data/[^"]+)","[0-9a-f]*"\]', lambda m: f'["{m[1]}","{dv[m[1]]}"]', w); lv = dv["data/learn.json"]
# the Live Quiz is shared by the app and its own page: both ask for the same version
qv = h(open("quiz/live.js", "rb").read() + open("quiz/desk.js", "rb").read() + open("quiz/live.css", "rb").read())[:8]; s, k = re.subn(r'const LQ_V = "[0-9a-f]*";', f'const LQ_V = "{qv}";', s); assert k == 1
mv = h(b"".join(open(f, "rb").read() for f in sorted(__import__("glob").glob("madinah/*.js") + __import__("glob").glob("madinah/*.css"))))[:8]; s, k = re.subn(r'const MW_V = "[0-9a-f]*";', f'const MW_V = "{mv}";', s); assert k == 1
tv = h(b"".join(open(f, "rb").read() for f in sorted(__import__("glob").glob("teach/*.js") + __import__("glob").glob("teach/*.css"))))[:8]; s, k = re.subn(r'const TCH_V = "[0-9a-f]*"', f'const TCH_V = "{tv}"', s); assert k == 1      # the teachers' page
rv = h(open("live/room.js", "rb").read())[:8]; s, k = re.subn(r'const LV_V = "[0-9a-f]*"', f'const LV_V = "{rv}"', s); assert k == 1      # the live classroom
qp = open("quiz/index.html", encoding="utf-8").read(); qp, k = re.subn(r'live\.(js|css)(\?v=[0-9a-f]+)?"', lambda m: f'live.{m[1]}?v={qv}"', qp); assert k == 2; open("quiz/index.html", "w", encoding="utf-8").write(qp)
ver = h(re.sub(r"sw\.js\?g=2&v=[0-9a-f]+", "", s).encode())[:10]
s = re.sub(r"sw\.js\?g=2&v=[0-9a-f]+", "sw.js?g=2&v=" + ver, s); w = re.sub(r'const V="ihsan-[0-9a-f]+"', f'const V="ihsan-{ver}"', w)
assert "localhost" not in s
open("index.html", "w", encoding="utf-8").write(s); open("sw.js", "w", encoding="utf-8").write(w)
print("learn", lv, "app", ver, "sw", w.count(lv), "refs")
