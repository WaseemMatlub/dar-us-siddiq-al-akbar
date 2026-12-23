"""More Awliya for data/stories.json, and the "Read more" parts. Safe to run again.
tools/awliya/1.txt, 2.txt  ## id | person | title | scene,object,light | who ; paragraphs ; + heading | ref ; = lesson ; ~ source | book,section,paragraph ; @ themes ; > unit: lesson ; * verse
tools/awliya/more.txt      ## id of a story that is already there ; + heading | book,section,paragraph ; paragraphs"""
import json, glob, os, re, html
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); P = f"{R}/data/stories.json"; D = json.load(open(P)); L = D["stories"]
LE = {}
def units(x):
    if isinstance(x, dict):
        if "lessons" in x and "id" in x: LE[x["id"]] = [l.get("t") or l.get("title") for l in x["lessons"]]
        for v in x.values(): units(v)
    elif isinstance(x, list):
        for v in x: units(v)
units(json.load(open(f"{R}/data/learn.json")))
clean = lambda t: re.sub("[^a-z0-9]", "", re.sub("[\u0600-\u06FF﷽ﷺ]", "", t.lower().replace("&#39;", "'")))
def link(u, t):
    T = [clean(x) for x in LE[u]]; c = clean(t)
    if c in T: return f"{u}|{T.index(c)}|{LE[u][T.index(c)]}"
    near = [i for i, x in enumerate(T) if c and (c in x or x in c)]
    if len(near) == 1: return f"{u}|{near[0]}|{LE[u][near[0]]}"
    return None
Q = {(s["id"], v["id"]): v["text"] for s in json.load(open(f"{R}/tools/data/quran_uthmani.json")) for v in s["verses"]}
MARK = re.compile("[\u0610-\u061A\u0640\u064B-\u065F\u0670\u06D6-\u06ED]"); bare = lambda t: re.sub("[ٱأإآءئؤ]", "ا", MARK.sub("", t)).replace("ى", "ي").replace("ة", "ه")
def verse(ref, a, b):
    s, n = map(int, ref.split(":")); W = re.sub("^۞\\s*", "", Q[(s, n)]).split(); B = [bare(w) for w in W]
    def at(p, end):
        p = [bare(x) for x in p.split()]
        for i in range(len(B)):
            if B[i:i + len(p)] == p: return i + len(p) if end else i
        raise SystemExit(f"not in {ref}: {p} {B}")
    t = " ".join(W[at(a, False):at(b, True)]); return re.sub("[\u06D6-\u06DC\u06DE]+$", "", t)
def refs(t):
    b, s, p = [x.strip() for x in t.split(",")]; f = json.load(open(f"{R}/data/texts/{b}.json")); assert int(s) < len(f["sections"]), t; return f"t_{b}|{s}|{p}"
def blocks(f):
    for b in re.split(r"(?m)^## ", open(f, encoding="utf-8").read())[1:]: yield b.strip().split("\n")
new = []
for f in ("1", "2"):
    for B in blocks(f"{R}/tools/awliya/{f}.txt"):
        h = [x.strip() for x in B[0].split("|")]; a = h[3].split(","); s = {"id": h[0], "col": "awliya", "person": h[1], "title": h[2], "art": a + [0], "text": [], "lesson": "", "themes": [], "src": "", "links": []}
        if len(h) > 4: s["who"] = h[4]
        for l in B[1:]:
            l = l.strip()
            if not l: continue
            k, v = l[0], l[1:].strip()
            if k == "=": s["lesson"] = v
            elif k == "~":
                q = v.rsplit("|", 1); s["src"] = q[0].strip()
                if len(q) > 1: s["ref"] = refs(q[1])
            elif k == "@": s["themes"] = [x.strip() for x in v.split(",")]
            elif k == ">":
                for x in v.split(" ; "):
                    u, t = x.split(":", 1); y = link(u.strip(), t.strip()); assert y, (h[0], x); s["links"].append(y)
            elif k == "*":
                r, x, y, m = [z.strip() for z in v.split("|")]; s["ar"] = verse(r, x, y); s["arsrc"] = f"Surah al-An'am, {r}. " + m.replace('"', "").join("“”") if r.startswith("6:") else r
            elif k == "+": s.setdefault("more", []).append({"h": v.split("|")[0].strip(), "text": []})
            elif s.get("more"): s["more"][-1]["text"].append(l)
            else: s["text"].append(l)
        if h[0] in ("w_umar", "w_khalid", "w_shamil", "w_mehr"): s["review"] = "Modern biography: details to confirm by the reviewers"
        assert s["lesson"] and s["src"] and s["themes"] and len(s["text"]) > 1, h[0]; new.append(s)
ids = {s["id"] for s in new}; L = [s for s in L if s["id"] not in ids] + new; by = {s["id"]: s for s in L}
for B in blocks(f"{R}/tools/awliya/more.txt"):
    s = by[B[0].strip()]; s["more"] = []
    for l in B[1:]:
        l = l.strip()
        if not l: continue
        if l[0] == "+": q = l[1:].split("|"); s["more"].append({"h": q[0].strip(), "ref": refs(q[1]), "text": []})
        else: s["more"][-1]["text"].append(l)
# links in the older stories were written as numbers, and lessons have been added since: find each one again by its name
OLD = {"sunnahs and dislikes of prayer": "Sunnahs and dislikes of Prayer"}; lost = []
for s in L:
    out = []
    for x in s.get("links") or []:
        u, i, t = x.split("|"); y = link(u, t)
        if not y: lost.append((s["id"], x, LE[u][int(i)] if int(i) < len(LE[u]) else None))
        out.append(y or x)
    s["links"] = out
print("links not found by name:", lost)
D["people"]["umar"] = {"name": "Habib Umar bin Hafiz حفظه الله", "when": "Born 1963", "place": "Tarim, Yemen", "pic": "data/people/umar.webp"}
# in the order in which they lived, in four groups
YR = dict(w_uwais=37, w_dog=80, w_musayyib=94, w_zayn=95, w_umarabd=101, w_hasan=110, w_azraq=122, w_dinar=130, w_ayyub=131, w_habib=140, w_jafar=148, w_hanifah=150, w_shayban=158, w_adham=162, w_taai=165, w_malik=179, w_mubarak=181, w_rabia=185, w_habibah=186, w_fudayl=187, w_shaqiq=194, w_aswad=198, w_maruf=200,
 w_shafii=204, w_nafisah=208, w_darani=215, w_maid=220, w_bishr=227, w_hatim=237, w_ahmad=241, w_muhasibi=243, w_dhulnun=245, w_sari=253, w_bistami=261, w_abuhafs=265, w_sahl=283, w_khawwas=291, w_porter=292, w_zaytunah=293, w_junayd=297, w_bunan=316, w_khayr=322, w_shibli1=334, w_shibli2=334.1, w_husband=340,
 w_hujwiri=465, w_ghazali=505, w_jilani1=561, w_jilani2=561.1, w_zangi=569, w_rifai1=578, w_rifai2=578.1, w_chishti=633, w_shadhili=656, w_farid=664, w_nawawi=676, w_busiri=695, w_nizam=725, w_naqshband=791, w_jazuli1=870, w_jazuli2=870.1, w_sirhindi=1034, w_haddad=1132, w_khalid=1242, w_shamil=1287,
 w_ridwi1=1340, w_ridwi2=1340.1, w_ridwi3=1340.2, w_ridwi4=1340.3, w_mehr=1356, w_nawab1=1385, w_nawab2=1385.1, w_aslam1=1420, w_aslam2=1420.1, w_abdullah=1420.2, w_nazim=1420.3, w_adil=1420.4, w_shaghouri1=1425, w_shaghouri2=1425.1, w_bouti=1434, w_kazim=1440, w_umar=1440.1, w_habbal=1440.2, w_ibrahim=1440.3, w_shukri=1440.4, w_yaqoubi=1440.5)
D["eras"] = ["The first generations", "The age of al-Junayd", "The masters of the paths", "Close to our own time"]
W = [s for s in L if s["col"] == "awliya"]; miss = [s["id"] for s in W if s["id"] not in YR]; assert not miss, miss
W.sort(key=lambda s: YR[s["id"]])
for s in W: y = YR[s["id"]]; s["era"] = 0 if y <= 200 else 1 if y <= 450 else 2 if y <= 1300 else 3
D["stories"] = [s for s in L if s["col"] != "awliya"] + W
json.dump(D, open(P, "w"), ensure_ascii=False, separators=(",", ":"))
words = sum(len(" ".join(s["text"] + [q for m in s.get("more", []) for q in m["text"]]).split()) for s in W); print(len(D["stories"]), "stories;", len(W), "awliya,", words, "words; read more on", sum(1 for s in W if s.get("more")))
