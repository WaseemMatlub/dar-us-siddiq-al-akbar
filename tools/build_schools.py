"""The Library books of the other three schools, from OpenITI (public-domain classical texts):
al-Risalah of Ibn Abi Zayd (Maliki), Minhaj al-Talibin of al-Nawawi (Shafi'i), 'Umdat al-Fiqh of Ibn Qudamah (Hanbali).
Usage: python3 tools/build_schools.py RAW_DIR OUT_DIR"""
import re, sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_lib_common as C
RAW, OUT = sys.argv[1:3]; C.OUT = OUT; os.makedirs(OUT, exist_ok=True)
def clean(f):
    t = open(f"{RAW}/{f}.txt", encoding="utf-8").read().split("#META#Header#End#", 1)[-1]
    t = re.sub(r"[ \t]*PageV\d+P\d+[ \t]*", " ", t); t = re.sub(r"[ \t]*\bms\d+\b[ \t]*", " ", t); t = re.sub(r"\n[ \t]*~~", " ", t); t = t.replace("~~", " ")
    t = re.sub(r"\s*### \|+ AUTO\s+(?!باب|كتاب)", " ", t); t = re.sub(r"### (\|+) AUTO\s+", r"\n### \1 ", t)     # headings the digitiser put in the middle of a sentence
    t = re.sub(r"\s*=\s*(كتاب[^=\n]{2,40}?)\s*=\s*", r"\n### | \1\n# ", t); t = re.sub(r"(?<!\n)(### \|)", r"\n\1", t)
    t = re.sub(r"\n#\s+#\s+", " ", t)                                    # a page turning in the middle of a sentence
    return t
def build(f, book, lead=None):
    secs, cur, kitab = [], None, None; body = clean(f)
    if lead: a, b = lead(body); secs.append({"h": "المقدمة", "lvl": 1, "p": a}); body = b
    for line in body.split("\n"):
        line = line.strip()
        m = re.match(r"^#?\s*### (\|+)\s*(.*)$", line)
        if m:
            h = re.sub(r"\s+", " ", re.sub(r"[\d\[\]()*]", "", m[2])).strip(" .:-")
            if len(h) < 3: continue
            if h.startswith("كتاب"): kitab = h
            cur = {"h": h, "lvl": 1 if h.startswith("كتاب") or not kitab else 2, "p": []}
            if kitab and h != kitab: cur["parent"] = kitab
            secs.append(cur); continue
        p = re.sub(r"^#\s*", "", line); p = re.sub(r"(?<=[^\d\s(])\s?\d{1,2}(?=[\s.،:\"»)]|$)", "", p); p = re.sub(r"\s+", " ", p).strip()
        if len(p) < 2 or cur is None or p == "المؤلف" or "EDITOR" in p or "ENDNOTES" in p: continue
        for q in re.split(r"\s(?=فصل\s)", p) if book == "minhaj" else [p]:
            while len(q) > 1500:                                          # long paragraphs open into readable ones, always between words and before a new ruling
                k = [m.start() for m in re.finditer(r"\s(?=(?:ومن|وإذا|وإن|ولو|ويسن|ويستحب|ويجب|ثم|وتسن|وأما|وأقل)\s)", q[700:1400])]
                k = 700 + k[len(k)//2] if k else q.rfind(" ", 0, 1200); cur["p"].append(q[:k].strip()); q = q[k:].strip()
            cur["p"].append(q)
    secs = [s for s in secs if s["p"]]
    C.write(book, C.paginate(secs)); return secs
def parts(t):                                                             # an introduction, opened into paragraphs
    t = re.sub(r"\s+", " ", re.sub(r"[|#]", " ", t)).strip(); return [x.strip() for x in re.split(r"\s(?=\(? ?أما بعد|وسأفصل|ومنها\s|فأجبتك|واعلم أن)", t) if x.strip()]
def risala(body):                                                         # the author's own opening is only in the other copy of the text
    t = open(f"{RAW}/risala.txt", encoding="utf-8").read().split("#META#Header#End#", 1)[-1]; t = re.sub(r"PageV\d+P\d+|\bms\d+\b|~~", " ", t)
    return parts(t[:re.search(r"باب\s*\|?\s*ما\s*\|?\s*تنطق", t).start()]), body[body.index("### |"):]
def minhaj(body):
    i = body.index("### |"); a = body[:i]; return parts(a[a.index("بسم الله الرحمن الرحيم"):]), body[i:]
for f, b, l in (("risala2", "risala_maliki", risala), ("minhaj2", "minhaj", minhaj), ("umda2", "umda", None)):
    s = build(f, b, l); print(b, sum(len(p.split()) for x in s for p in x["p"]), "words", [x["h"] for x in s][:4], s[0]["p"][0][:160])
