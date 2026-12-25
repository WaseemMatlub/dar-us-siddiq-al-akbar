"""Builds data/live_quiz.json, the questions of the Live Quiz, from the questions of our lessons.
The true or false ones are in tools/live_quiz_tf.txt. Only questions that make sense on their own, are short enough for a big screen, don't give the answer away by its length,
and suit a class of children. A question's id is made from its words, so it stays the same in every version of the app.
python3 tools/live_quiz.py [--show topic]     tools/live_quiz_out.txt: ids that were read and left out"""
import json, re, os, sys, hashlib
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
AR = re.compile("[\u0621-\u064a]"); ar_share = lambda t: len(AR.findall(t)) / max(1, len(re.findall(r"\w", t)))
PRIV = re.compile(r"\b(Hayd|Nifas|marital|madhy|mani|wadi|urine|stool|semen|wet dream|private|pregnan\w*|divorc\w*|'Iddah|breast\w*|toilet|womb|virgin\w*|fianc\w*|propos\w*|second wife|widow|naked|gay|zina|desire|bra|period|Istinja|discharge|cousins?)\b", re.I)
CTX = re.compile(r"\b(this lesson|this story|this Hadith|this verse|these verses|this Surah|this book|this line|this Du'a|these words|this part|this rule|this name|this chain|in this|says here|here|the text|the lesson|the story|the verse|the Hadith)\b", re.I)
fid = lambda q, a, ar: hashlib.sha1((q + "|" + a + "|" + (ar or "")).encode()).hexdigest()[:8]
T = {}   # topic: list of (id, q, a, wrong, why, ar, from)
OUT = set(x.split()[0] for x in open("tools/live_quiz_out.txt", encoding="utf-8") if x.strip() and x[0] != "#") if os.path.exists("tools/live_quiz_out.txt") else set()
WHY = {}
def take(topic, x, src, ar=None):
    q, a, w = x.get("q", ""), x.get("a"), x.get("w")
    if x.get("k") or not isinstance(a, str) or not w or len(w) < 3: return
    w = w[:3]; ar = x.get("ar") or ar; o = [a] + w; L = [len(t) for t in w]
    def no(r): WHY[r] = WHY.get(r, 0) + 1
    if len(q) > 150 or max(map(len, o)) > 64 or (ar and len(ar) > 90): return no("long")
    if len(a) > max(L) * 1.15 + 2 or (len(a) < .5 * min(L) and min(L) > 14): return no("length gives it away")
    if PRIV.search(" ".join([q] + o)): return no("private")
    c = CTX.search(q)
    if c and not (ar and re.search(r"this verse|these words|this sentence|here|this Du'a", c[0], re.I)): return no("needs its lesson")
    if topic == "juz" and not ar and re.search(r"\b(this|these|those|that|such|the (?:last|first) verse|he|him|they|them|it)\b", q, re.I): return no("needs its lesson")
    if len({t.strip().lower() for t in o}) < 4: return no("same choice twice")
    k = fid(q, a, ar)
    if k in OUT: return no("left out by hand")
    T.setdefault(topic, []).append((k, q, a, w, x.get("why") or "", ar, src))
LE = {u["id"]: u for u in json.load(open("data/learn.json", encoding="utf-8"))}
SKIP = {"f_istinja", "f_discharge", "fiqh_hayd", "purity5", "f_nikah", "fm_wife", "fm_husband", "fm_together", "fm_divorce", "fm_mahram", "fm_before", "hh5", "hh_cover"}
PRAY = lambda i: not re.match(r"(f_sawm|f_moon|fasting|f_fast|f_itikaf|zakat|hj|f_fitr|f_udhiyah)", i)
for uid, topic in (("aqeedah", "belief"), ("doubts", "belief"), ("seerah", "seerah"), ("sahabah", "sahabah"), ("quran", "quran"), ("tilawah", "quran"), ("tazkiyah", "heart"), ("adab", "heart"), ("duas", "duas"), ("halal", "halal"), ("family", "halal")):
    for l in LE[uid]["lessons"]:
        if l["id"] in SKIP: continue
        for c in l["checks"]: take(topic, c, l["id"])
for l in LE["fiqh"]["lessons"]:
    if l["id"] not in SKIP:
        for c in l["checks"]: take("prayer" if PRAY(l["id"]) else "pillars", c, l["id"])
for f, topic in (("tahawiyya", "belief"), ("arbain", "hadith"), ("signs", "signs"), ("juz_amma", "juz"), ("arabic1", "arabic"), ("arabic2", "arabic"), ("arabic3", "arabic")):
    for l in json.load(open(f"data/lines/{f}.json", encoding="utf-8")):
        for x in l.get("q") or []: take(topic, x, l["id"])
for f, topic in (("seerah1", "seerah"), ("shamail_qa", "seerah")):
    for c in json.load(open(f"data/decks/{f}.json", encoding="utf-8")):
        if c.get("wr"): take(topic, {"q": c["f"], "a": (c.get("wa") or c["b"]).rstrip("."), "w": [t.rstrip(".") for t in c["wr"]], "why": ""}, c["id"])
# al-Quduri: worship, money and daily life; family matters and punishments stay in the course
for c in json.load(open("data/decks/quduri_qa.json", encoding="utf-8")):
    n = int((c.get("rd") or "x|0").split("|")[1]); t = "" if n in range(80, 103) or n in (4, 112) else "prayer" if n < 26 else "pillars" if n < 46 or n == 105 else "halal"
    if c.get("wr") and t: take(t, {"q": c["f"], "a": c["wa"], "w": c["wr"], "why": c["b"]}, c["id"])
seen = set(); Q = {}
for t, L in T.items():
    for k, q, a, w, why, ar, src in L:
        key = re.sub(r"\W", "", q.lower()) + (ar or "") + a
        if key in seen: continue
        seen.add(key); Q[k] = [t, q, a] + w + [why] + ([ar] if ar else [])
if len(sys.argv) > 2:
    for k, v in Q.items():
        if v[0] == sys.argv[2]: print(k, v[1], ("[" + v[7] + "]") if len(v) > 7 else "", "=>", v[2], "|", " / ".join(v[3:6]))
    sys.exit()
# the blessings as the small signs, as everywhere in the app, and the font of those signs for the page outside the app
SG = [("عليهما السلام", "\uFD49"), ("عليهم السلام", "\uFD48"), ("عليها السلام", "\uFD4D"), ("عليه السلام", "\uFD47"), ("رضي الله عنهما", "\uFD44"), ("رضي الله عنهم", "\uFD43"), ("رضي الله عنهن", "\uFD45"), ("رضي الله عنها", "\uFD42"), ("رضي الله عنه", "\uFD41"),
      ("رحمهما الله", "\uFBC7"), ("رحمهم الله", "\uFD4F"), ("رحمه الله", "\uFD40"), ("قدس سره", "\uFD4B"), ("حفظه الله", "\uFBCC"), ("سبحانه وتعالى", "\uFDFE"), ("عز وجل", "\uFDFF")]
def sign(t):
    if not re.search("[A-Za-z]", t): return t
    for a, b in SG: t = re.sub(re.sub("[\u0621-\u064a]", lambda m: m[0] + "[\u064b-\u0652\u0670]*", a).replace(" ", "\\s+") + "(?![\u0621-\u064a])", b, t)
    return re.sub("[ \u00a0]+(?=[\uFD40-\uFD4F\uFBC6-\uFBCC\uFDFA\uFDFE\uFDFF])", "\u00a0", t)
Q = {k: [v[0]] + [sign(t) for t in v[1:]] for k, v in Q.items()}
import base64
m = re.search(r'@font-face\{font-family:"Honor";src:url\(data:font/woff2;base64,([A-Za-z0-9+/=]+)\)', open("index.html", encoding="utf-8").read()); open("quiz/honor.woff2", "wb").write(base64.b64decode(m[1]))
for n, x in enumerate(open("tools/live_quiz_tf.txt", encoding="utf-8"), 1):      # [topic, what is said, 1 or 0, why]
    if not x.strip() or x[0] == "#": continue
    t, v, q, why = x.rstrip("\n").split("|"); assert t in T and v in "TF" and len(q) <= 120, (n, x); k = hashlib.sha1(("tf|" + q).encode()).hexdigest()[:8]; assert k not in Q; Q[k] = [t, sign(q), 1 if v == "T" else 0, sign(why)]
json.dump({"q": Q}, open("data/live_quiz.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
n = {}
for v in Q.values(): n[v[0]] = n.get(v[0], 0) + 1
print(len(Q), n, "left out:", WHY, os.path.getsize("data/live_quiz.json") // 1024, "KB")
