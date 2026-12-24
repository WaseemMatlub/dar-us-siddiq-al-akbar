"""Builds data/learn_s.json, learn_m.json and learn_b.json: the Fiqh lessons of the Fard al-'Ayn for a student of the Shafi'i, Maliki or Hanbali school,
and the few lessons of the other subjects where that school differs. The words are in school_s.py, school_m.py and school_b.py.
Run from the top folder: python3 tools/school_lessons.py [--refs]   (--refs prints the Arabic each reference points to)"""
import json, re, sys, os, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
MK = re.compile("[\u064b-\u0652\u0670]"); bare = lambda t: MK.sub("", t)
BOOK = {"s": ("t_safina", "safina", "Safinat al-Najah"), "a": ("t_abushuja", "abushuja", "Matn Abi Shuja'"), "w": ("t_waraqat", "waraqat", "al-Waraqat"), "t": ("t_muwatta", "muwatta", "al-Muwatta'"), "n": ("t_minhaj", "minhaj", "Minhaj al-Talibin"), "u": ("t_umdat_salik", "umdat_salik", "'Umdat al-Salik"),
        "k": ("t_akhdari", "akhdari", "Mukhtasar al-Akhdari"), "r": ("t_risala_m", "risala_maliki", "al-Risalah of Ibn Abi Zayd"), "q": ("t_qawanin", "qawanin", "al-Qawanin al-Fiqhiyyah"), "x": ("t_khalil", "khalil", "Mukhtasar Khalil"),
        "h": ("t_akhsar", "akhsar", "Akhsar al-Mukhtasarat"), "e": ("t_umda", "umda", "'Umdat al-Fiqh"), "z": ("t_zad_mustaqni", "zad_mustaqni", "Zad al-Mustaqni'"), "y": ("t_rawda", "rawda", "Rawdat al-Nazir"), "K": ("t_kafi", "kafi", "al-Kafi")}
TX = {}
def book(c):
    if c not in TX:
        f = BOOK[c][1]; D = json.load(open(f"data/texts/{f}.json", encoding="utf-8")); S = D["sections"]; k = D.get("split")
        if k:
            for i in range(0, len(S), k):
                for j, P in enumerate(json.load(open(f"data/texts/{f}/{i // k}.json", encoding="utf-8"))): S[i + j]["p"] = P["p"]; S[i + j]["en"] = P.get("en")
        TX[c] = S
    return TX[c]
SEEN = {}; BAD = []
def ref(r):
    c, i, j = r[0], *map(int, r[1:].split(".")); S = book(c)
    if i >= len(S) or j >= len(S[i].get("p") or []): BAD.append(r); return {}, BOOK[c][2]
    SEEN.setdefault(r, (bare(S[i]["h"])[:34], bare(S[i]["p"][j])[:150])); he = S[i].get("he")
    return {"b": BOOK[c][0], "i": i, "j": j}, BOOK[c][2] + (", " + he[0].lower() + he[1:] if he and not he.startswith(("Hayd", "Ghusl", "Wudu", "Tayammum", "Sujud", "Nifas", "Ramadan")) else ", " + he if he else "")
def lesson(row, k):
    id, title, about, art, cards, checks, more = row; o = {"id": id, "title": title, "about": about, "cards": [], "checks": []}
    for c in cards:
        R, src = ref(c[2]); d = {"t": c[0], "x": c[1], "src": src, "ref": R}
        if len(c) > 4: d.update(c[4])
        if "kid" in d: d["kid"] = list(d["kid"])
        o["cards"].append(d)
    for q, a, w, why, r in checks:
        R, src = ref(r); assert len(set(w + [a])) == 4, (id, q); o["checks"].append({"q": q, "a": a, "w": w, "why": why, "src": src, "ref": R})
    if more:
        kind = more[0]; R, src = ref(more[-1]); m = {"k": kind, "q": more[1], "why": more[-2], "src": src, "ref": R}
        if kind == "sort": m["bins"] = more[2]; m["items"] = more[3]
        elif kind == "match": m["pairs"] = more[2]
        elif kind == "order": m["items"] = more[2]
        elif kind == "multi": m["a"] = more[2]; m["w"] = more[3]
        o["more"] = [m]
    else: o["more"] = []
    o["art"] = art + "|" + " ".join(c[3] for c in cards)
    if k: o["id"] = f"{id}_{k}"; o["for"] = id
    return o
BASE = {l["id"]: l for u in json.load(open("data/learn.json", encoding="utf-8")) for l in u["lessons"]}
def art_rows():
    s = open("index.html", encoding="utf-8").read(); i = s.index("const ART_PLAN"); a = s.index("`", i) + 1
    return {r.split("|")[0]: r.split("|")[1:] for r in s[a:s.index("`", a)].split("\n") if r.count("|") == 2}
ART = art_rows()
def keep(l, k, K):
    """the general cards of the usual lesson, put with ours"""
    b = BASE[l["for"]]; cs, qs = K; row = ART.get(l["for"], ["", ""])[1].split(); a, mine = l["art"].split("|"); mine = mine.split()
    for c in cs:
        d = json.loads(json.dumps(b["cards"][c])); o = row[c] if c < len(row) else "-"
        if d.get("ref", {}).get("b") in ("t_quduri", "t_nur"): d.pop("ref"); d["src"] = GEN[l["for"], c][0]; d["x"] = GEN[l["for"], c][1] or d["x"]
        if c == 1: l["cards"].insert(1, d); mine.insert(1, o)
        else: l["cards"].append(d); mine.append(o)
    for q in qs:
        d = json.loads(json.dumps(b["checks"][q]))
        if d.get("ref", {}).get("b") in ("t_quduri", "t_nur"): d.pop("ref"); d["src"] = "Qur'an, al-Baqarah 2:221" if l["for"] == "f_nikah" else "Qur'an, al-Ma'idah 5:3"
        l["checks"].append(d)
    l["art"] = a + "|" + " ".join(mine)
GEN = {("hh3", 6): ("Qur'an, al-Ma'idah 5:3", None), ("f_nikah", 4): ("Qur'an, al-Ma'idah 5:5 and al-Baqarah 2:221", "A Muslim man may marry a Muslim woman, or a chaste Christian or Jewish woman, though scholars warn against it where it endangers the children's faith. A Muslim woman may only marry a Muslim man."), ("f_nikah", 5): ("Qur'an, al-Nisa' 4:3", None)}
def patch(id, P, k):
    l = json.loads(json.dumps(BASE[id])); row = ART.get(id); objs = row[1].split() if row else []; gone = []
    for p in P:
        kind, j = p[0][0], int(p[0][1:]); L = l[{"C": "cards", "Q": "checks", "M": "more"}[kind]]
        if p[1] is None: gone.append(j); continue
        d = L[j]; d.update(p[1])
        if len(p) > 2: d["ref"], d["src"] = ref(p[2].replace("k", "K") if k == "b" else p[2])
        elif "ref" in d and d["ref"].get("b") in ("t_quduri", "t_nur", "t_radd", "t_hidaya", "t_maraqi"): d.pop("ref")
        if kind == "Q" and "w" in d: assert len(set(d["w"] + [d["a"]])) == 4, (id, d["q"])
    for j in sorted(gone, reverse=True):
        l["cards"].pop(j)
        if j < len(objs): objs.pop(j)
    l["id"] = f"{id}_{k}"; l["for"] = id
    if row: l["art"] = row[0] + "|" + " ".join(objs)
    return l
if __name__ == "__main__":
    for k in "smb":
        try: M = importlib.import_module("school_" + k)
        except ModuleNotFoundError: continue
        out = {"fiqh": {**M.UNIT, "lessons": [lesson(r, "") for r in M.L]}, "swap": [lesson(r, k) for r in getattr(M, "SWAP", [])]}
        for l in out["swap"]:
            if l["for"] in getattr(M, "KEEP", {}): keep(l, k, M.KEEP[l["for"]])
        out["swap"] += [patch(id, P, k) for id, P in getattr(M, "PATCH", {}).items()]
        for l in out["swap"]:
            for c in l["cards"] + l["checks"] + l["more"]:
                t = json.dumps(c, ensure_ascii=False)
                if re.search(r"Hanafi|Quduri|t_nur|t_radd|t_hidaya|al-Hidayah, Book|Nur al-Idah|Radd al-", t) and "--left" in sys.argv: print("  still Hanafi:", l["id"], t[:200])
        ids = [l["id"] for l in out["fiqh"]["lessons"]]; assert len(ids) == len(set(ids))
        # is the right answer too often the longest?
        q = [c for l in out["fiqh"]["lessons"] for c in l["checks"]]; lg = sum(len(c["a"]) > max(map(len, c["w"])) for c in q); mw = max((len(c["a"].split()), c["a"]) for c in q)
        json.dump(out, open(f"data/learn_{k}.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(k, len(ids), "lessons", sum(len(l["cards"]) for l in out["fiqh"]["lessons"]), "cards", len(q), "questions; right answer is the longest in", lg, "| swaps", len(out["swap"]), os.path.getsize(f"data/learn_{k}.json") // 1024, "KB")
        if "--long" in sys.argv: print("\n".join(f"{c['q'][:60]} | {c['a']} | {c['w']}" for c in q if len(c["a"]) > max(map(len, c["w"])) + 6))
    if BAD: print("NO SUCH PLACE:", sorted(set(BAD)))
    if "--refs" in sys.argv:
        for r in sorted(SEEN, key=lambda r: (r[0], *map(int, r[1:].split(".")))): print(r, "[", SEEN[r][0], "]", SEEN[r][1])
