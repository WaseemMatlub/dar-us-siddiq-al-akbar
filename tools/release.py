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
lv = h(open("data/learn.json", "rb").read())[:8]
s = re.sub(r"learn\.json\?v=[0-9a-f]{8}", "learn.json?v=" + lv, s)
w = re.sub(r"learn\.json\?v=[0-9a-f]{8}", "learn.json?v=" + lv, w); w = re.sub(r'"v=[0-9a-f]{8}"', f'"v={lv}"', w)
ver = h(re.sub(r"sw\.js\?v=[0-9a-f]+", "", s).encode())[:10]
s = re.sub(r"sw\.js\?v=[0-9a-f]+", "sw.js?v=" + ver, s); w = re.sub(r'const V="ihsan-[0-9a-f]+"', f'const V="ihsan-{ver}"', w)
assert "localhost" not in s
open("index.html", "w", encoding="utf-8").write(s); open("sw.js", "w", encoding="utf-8").write(w)
print("learn", lv, "app", ver, "sw", w.count(lv), "refs")
