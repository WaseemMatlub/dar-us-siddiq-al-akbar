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
