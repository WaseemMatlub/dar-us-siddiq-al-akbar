"""The full stories of the Prophets عليهم السلام. Reads tools/prophets/*.txt (the format is in the first lines of each file's
entries: ## id | name | Arabic | line | scene,object,light | ref ; # chapter ; > verse | meaning ; = lessons ; ~ sources),
takes every verse from the Uthmani text, adds the honorifics and writes data/prophets.json."""
import json, glob, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
Q = {(s["id"], v["id"]): v["text"] for s in json.load(open(f"{R}/tools/data/quran_uthmani.json")) for v in s["verses"]}
SN = [x["transliteration"] for x in json.load(open(f"{R}/tools/data/quran_uthmani.json"))]
MARK = re.compile("[\u0610-\u061A\u0640\u064B-\u065F\u0670\u06D6-\u06ED]")
bare = lambda t: re.sub("[ٱأإآءئؤ]", "ا", MARK.sub("", t)).replace("ى", "ي").replace("ة", "ه")
# where the English quotes only part of a verse, the first and last words to keep
TRIM = {("adam", "2:38"): ("فاما", None), ("nuh", "11:38"): (None, "سخروا منه"), ("salih", "11:61"): ("قال يقوم", None), ("ibrahim", "2:260"): ("قال اولم", "قلبي"),
 ("ibrahim", "14:37"): (None, "ليقيموا الصلوه"), ("ibrahim", "11:73"): (None, "اهل البيت"), ("ibrahim", "4:125"): ("واتخذ الله", None), ("lut", "11:81"): (None, "منكم احد"),
 ("ismail", "37:102"): ("قال يابت", None), ("ismail", "2:127"): ("ربنا تقبل", None), ("yaqub", "12:18"): ("قال بل", None), ("yaqub", "12:86-87"): (None, "تايسوا من روح الله"),
 ("yaqub", "2:133"): ("اذ قال لبنيه", None), ("yusuf", "12:15"): ("واوحينا", None), ("yusuf", "12:24"): ("كذلك", None), ("yusuf", "12:101"): ("فاطر", None), ("ayyub", "38:44"): ("انا وجدنه", None),
 ("shuayb", "11:88"): ("وما اريد", None), ("shuayb", "7:89"): ("وسع ربنا", None), ("musa", "28:13"): (None, "وعد الله حق"), ("musa", "28:24"): ("رب اني", None), ("musa", "20:25-28"): ("رب اشرح", None),
 ("dawud", "2:251"): (None, "مما يشاا"), ("dawud", "38:17"): ("واذكر", None), ("dawud", "38:26"): (None, "عن سبيل الله"), ("sulayman", "27:44"): ("قالت رب", None), ("sulayman", "34:14"): (None, "تاكل منساته"),
 ("yunus", "21:87"): ("فنادي", None), ("yunus", "10:98"): (None, "الحيوه الدنيا"), ("zakariyya", "3:37"): ("كلما دخل", "عندها رزقا"), ("isa", "3:42"): (None, None), ("isa", "61:6"): (None, "اسمه احمد"),
 ("isa", "4:157"): ("وما قتلوه وما", "شبه لهم"), ("muhammad", "3:81"): ("ثم جااكم", "ولتنصرنه"), ("muhammad", "17:1"): (None, "من اايتنا"), ("muhammad", "33:40"): (None, "وخاتم النبين"), ("adam", "2:32"): (None, None)}
def cut(words, phrase, end):
    P = phrase.split(); B = [bare(w) for w in words]
    for i in range(len(B) - len(P) + 1):
        if B[i:i + len(P)] == P: return i + len(P) if end else i
    raise SystemExit(f"not found: {phrase} in {' '.join(B)}")
def verse(pid, ref):
    s, a = ref.split(":"); a = [int(x) for x in a.split("-")]; s = int(s)
    out = []
    for k in range(a[0], a[-1] + 1): out += re.sub("^۞", "", Q[(s, k)]).split() + [f"﴿{str(k).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))}﴾"]
    f, l = TRIM.get((pid, ref), (None, None)); n = len(out)
    j = cut(out, l, True) if l else n; i = cut(out, f, False) if f else 0
    t = " ".join(out[i:j]).strip().replace(" ﴿", "\u00a0﴿")
    t = re.sub("[\u06D6-\u06DC\u06DE]+$", "", t)
    return ("… " if i else "") + t + (" …" if j < n - (0 if j == n else 1) and j != n else "")
M = ["Adam", "Idris", "Nuh", "Hud", "Salih", "Ibrahim", "Lut", "Isma'il", "Ishaq", "Ya'qub", "Yusuf", "Ayyub", "Shu'ayb", "Dhu al-Kifl", "Musa", "Harun", "Dawud", "Sulayman", "Ilyas", "al-Yasa'", "Al-Yasa'", "Yunus", "Zakariyya", "Yahya", "'Isa", "al-Khidr", "Al-Khidr", "Shith", "Jibril"]
F = ["Hawwa'", "Sarah", "Hajar", "Maryam", "Asiyah"]
NM = "(?:" + "|".join(sorted(map(re.escape, M + F), key=len, reverse=True)) + ")"
SEQ = re.compile(rf"(?<![\w'])(?<!Abu )(?<!surah )(?<!Surah ){NM}(?:(?:, and |, | and ){NM})*(?!\w)")
def sign(names):
    n = len(names); f = all(x in F for x in names)
    return ("عليها السلام" if f else "عليه السلام") if n == 1 else "عليهما السلام" if n == 2 else ("عليهن السلام" if f else "عليهم السلام")
def adab(t):
    """add the greeting after the first mention of each name in a paragraph, never inside a quotation"""
    q, spans, inq = 0, [], False
    for i, c in enumerate(t):
        if c == '"': inq = not inq
        spans.append(inq)
    seen, ins = set(), []
    for poss in (False, True):
        for m in SEQ.finditer(t):
            if spans[m.start()]: continue
            nx = t[m.end():m.end() + 2]; P = nx.startswith("'s")
            if P != poss: continue
            names = re.findall(NM, m.group(0)); key = [x.replace("Al-", "al-") for x in names]
            if all(k in seen for k in key): continue
            if t[m.end():m.end() + 14].lstrip().startswith(("عليه", "ﷺ")): continue
            seen.update(key); ins.append((m.end() + (2 if P else 0), " " + sign(names)))
    for i, x in sorted(ins, reverse=True): t = t[:i] + x + t[i:]
    return t
OUT = []
for f in sorted(glob.glob(f"{R}/tools/prophets/*.txt")):
    P = None
    for ln in open(f, encoding="utf-8"):
        ln = ln.rstrip("\n")
        if not ln.strip(): continue
        if ln.startswith("## "):
            pid, n, ar, s, art, ref = [x.strip() for x in ln[3:].split("|", 5)]
            P = {"id": pid, "n": n, "ar": ar, "s": s, "art": art.split(",") + [0], "ref": ref, "c": []}; OUT.append(P)
        elif ln.startswith("# "): P["c"].append({"h": ln[2:].strip(), "b": []})
        elif ln.startswith("> "):
            ref, en = ln[2:].split("|", 1); ref = ref.strip(); P["c"][-1]["b"].append([ref, verse(P["id"], ref), en.strip().strip('"')])
        elif ln.startswith("= "): P["l"] = [adab(x.strip()) for x in ln[2:].split("|")]
        elif ln.startswith("~ "): P["src"] = ln[2:].strip()
        else: P["c"][-1]["b"].append(adab(ln.strip()))
AR = json.load(open(f"{R}/tools/prophets/art.json"))
ORDER = "adam idris nuh hud salih ibrahim lut ismail ishaq yaqub yusuf ayyub shuayb musa harun dhulkifl dawud sulayman ilyas alyasa yunus zakariyya yahya isa muhammad".split()
OUT.sort(key=lambda p: ORDER.index(p["id"]))
for P in OUT:
    if len(AR[P["id"]]) != len(P["c"]): raise SystemExit(f'{P["id"]}: {len(P["c"])} chapters, {len(AR[P["id"]])} pictures')
    for c, a in zip(P["c"], AR[P["id"]]): c["a"] = a.split(",") + [0]
    w = sum(len((b if isinstance(b, str) else b[2]).split()) for c in P["c"] for b in c["b"]); P["m"] = max(1, round(w / 190))
json.dump(OUT, open(f"{R}/data/prophets.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(OUT), "stories,", sum(len(p["c"]) for p in OUT), "chapters,", sum(p["m"] for p in OUT), "minutes")
if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        for P in OUT:
            for c in P["c"]:
                for b in c["b"]:
                    if isinstance(b, list): print(P["id"], b[0], "|", b[1], "|", b[2][:110])
