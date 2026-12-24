"""The books of the four schools, and those the Course had marked as coming, from OpenITI (classical texts, public domain).
The page numbers, the editors' note numbers and the digitiser's marks are taken out; a sentence cut by a page turning is joined again.
Usage: python3 tools/build_madhhabs.py RAW_DIR OUT_DIR [book ...]"""
import re, sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_lib_common as C
RAW, OUT = sys.argv[1:3]; ONLY = sys.argv[3:]; C.OUT = OUT; os.makedirs(OUT, exist_ok=True)
A = "\u0621-\u064a"
# book: (file, options). fasl: a line that opens with "fasl" starts a chapter; drop: headings to leave out; start: first heading of the author's own text
B = {
 "akhdari": ("akhdari@Shamela0009548-ara1", {}), "khalil": ("khalil@Shamela0011355-ara1", {"fasl": 1}), "qawanin": ("qawanin@Shamela0006193-ara1", {"drop": ["ترجمة المؤلف"]}),
 "safina": ("safina@ShamAY0037367-ara1", {"fasl": 2}), "abushuja": ("abushuja@Shamela0011370-ara1", {"fasl": 1}), "hadramiyya": ("hadramiyya@Shamela0006125-ara1", {"fasl": 1}),
 "umdat_salik": ("umdat_salik@Shamela0037344-ara1", {"fasl": 1}), "fath_qarib": ("fath_qarib@Shamela0035120-ara1", {}), "muhadhdhab": ("muhadhdhab@Shamela0011813-ara1", {}),
 "akhsar": ("akhsar@Shamela0006084-ara1", {"fasl": 1}), "dalil_talib": ("dalil_talib@ShamAY0034260-ara1", {"fasl": 1}), "zad_mustaqni": ("zad_mustaqni@Shamela0011230-ara1", {"fasl": 1}), "khiraqi": ("khiraqi@Shamela0002977-ara1", {}),
 "bidayat_mujtahid": ("bidayat_mujtahid@Shamela0021739-ara1", {}), "tuhfat_muluk": ("tuhfat_muluk@Shamela0006173-ara1", {}), "lubab": ("lubab@Shamela0021496-ara1", {}),
 "waraqat": ("waraqat@Shamela0006297-ara1", {}), "mahalli_waraqat": ("mahalli_waraqat@Shamela0021547-ara1", {}), "luma": ("luma@Shamela0008536-ara1", {"in": 1}), "rawda": ("rawda@ShamAY0034197-ara1", {"fasl": 1}), "risala_shafii": ("risala_shafii@LAL2013020402-ara2", {}),
 "mawaqif": ("mawaqif@ShamAY0033881-ara1", {}), "farq": ("farq@Shamela0006520-ara1", {"fasl": 1}), "tabyin_kadhib": ("tabyin_kadhib@Shamela0006549-ara1", {}), "durra": ("durra@Shamela0007749-ara1", {"verse": 1}), "tayyiba": ("tayyiba@Shamela0007795-ara1", {"verse": 1}),
 "itqan": ("itqan@Shamela0011728-ara1", {"fasl": 1}), "tadrib": ("tadrib@ShamAY0034038-ara1", {}), "ibnaqil": ("ibnaqil@Shamela0009904-ara1", {"drop": ["مقدمة الطبعة الثانية"]}), "kashf_asrar": ("kashf_asrar@Shamela0009062-ara1", {"skip": ["كشف الأسرار"]}), "awarif": ("awarif@Shamela0033122-ara1", {}), "mawahib": ("mawahib@Shamela0023685-ara1", {"fasl": 1}),
 # the second group: classical books of Tasawwuf and creed, and the great reference of each school
 "mustarshidin": ("mustarshidin@Shamela0006871-ara1", {"name": "رسالة المسترشدين"}), "tabaqat_sufiyya": ("tabaqat_sufiyya@Shamela0006686BK1-ara1", {}), "qawaid_tasawwuf": ("qawaid_tasawwuf@IAC00128-ara1", {}), "mishkat_anwar": ("mishkat_anwar@Shamela0012421-ara1", {"start": "مقدمة"}), "manazil": ("manazil@Shamela0006876-ara1", {}),
 "saadat_darayn": ("saadat_darayn@IAC00118-ara1", {}), "tawhid_maturidi": ("tawhid_maturidi@Shamela0006365-ara1", {}), "luma_ashari": ("luma_ashari@Rafed0003452-ara1", {}), "khasais_kubra": ("khasais_kubra@Shamela0006590-ara1", {}),
 "kafi": ("kafi@Shamela0021731-ara1", {"in": 1}), "umm": ("umm@Shamela0001655-ara1", {}), "mudawwana": ("mudawwana@Shamela0000587-ara1", {}),
}
def clean(f):
    t = open(f"{RAW}/{f}.txt", encoding="utf-8", errors="ignore").read().split("#META#Header#End#", 1)[-1]
    t = t.replace("\r", ""); t = re.sub(r"@QUR@\d+", "", t); t = re.sub(r"\s*@Q?B@\s*", " ﴿", t); t = re.sub(r"\s*@Q?E@\s*", "﴾ ", t); t = re.sub(r"@[A-Z]+@?\d*", " ", t)
    t = re.sub(r"[ \t]*\bms[A-Z]?\d+\b[ \t]*", " ", t); t = re.sub(r"\n#?[ \t]*~~", " ", t); t = t.replace("~~", " ")
    # a page turning: a mark that tells a sentence cut in two from a real new paragraph
    t = re.sub(r"[ \t]*PageV\d+P\d+[ \t]*", " \ue000 ", t)
    t = re.sub(r"\n# *\ue000 *(?=\n)", "\ue000", t)                                       # a line that is only a page number
    t = re.sub(r"([^.؟!»\"”:}\])﴾\s\ue000])\s*\ue000[\s\ue000]*\n# (?![\"(\[]?\s*(?:فصل|باب|كتاب)\b)", r"\1 ", t)
    t = re.sub(r"\s*=\s*(كتاب[^=\n]{2,60}?)\s*=\s*", r"\n### | \1\n# ", t); t = re.sub(r"(?<!\n)(### \|)", r"\n\1", t); t = re.sub(r"### \|+ AUTO\s*\n(?=### )", "", t)
    t = t.replace("\ue000", " "); t = re.sub(r"</?[a-zA-Z][^>]*>|&[a-z]+;", " ", t); t = re.sub(r"\(?¬\s*\d+\)?|\^+|(?<!### )(?<!\$)\$", " ", t)
    return t
def line_(p):
    p = re.sub(rf"(?<=[{A}\"»)])\s?[\(\[]?\d{{1,3}}[\)\]]?(?=[\s.،,؛:\"»)]|$)(?!\s*[-:–]\s*[{A}])", "", p)     # the editor's note numbers
    p = re.sub(r"\[\s*\d+\s*\]|\(\s*\d+\s*\)", " ", p); p = p.replace(",", "،").replace(";", "؛").replace("?", "؟").replace("ـ", "")
    p = re.sub(r"\[?EDITOR\]?[|:]?|\|", " ", p); p = re.sub(r"\s+([،؛:.؟!»)\]])", r"\1", p); p = re.sub(r"([«(\[])\s+", r"\1", p); p = re.sub(r"\.{4,}|(?:\. ){3,}", "…", p); p = re.sub(r"\*+", " ", p)
    return re.sub(r"\s+", " ", p).strip(" \t-–")
def head(h):
    h = re.sub(r"\b(AUTO|CHECK)\b", " ", h); h = h.replace("•", " ").replace("الجتهاد", "الاجتهاد"); h = re.sub(r"\[\s*جزء\s*\d+\s*\]|\[|\]", " ", h); h = line_(h); h = re.sub(r"\d+", " ", h); h = re.sub(r"\s+", " ", h).strip(" .:-*\"«»،")
    if re.fullmatch(r"\(.*\)", h): h = h[1:-1].strip()
    return h
def cut(q, lim=1300):                                                                       # a very long paragraph opens into readable ones, between sentences
    out = []
    while len(q) > lim * 1.35:
        k = [m.end() for m in re.finditer(r"[.؟!](?=\s)", q[int(lim*.5):lim])]
        if not k: k = [m.start() for m in re.finditer(r"\s(?=(?:وأما|وإذا|وإن|ولو|ومن|وقال|قال|فإن|ثم|ويسن|ويستحب|ويجب|وتسن|والثاني|والثالث|الثاني|الثالث)\s)", q[int(lim*.5):lim])]
        p = int(lim*.5) + k[-1] if k else q.rfind(" ", 0, lim); out.append(q[:p].strip()); q = q[p:].strip()
    return out + [q]
def build(book):
    f, o = B[book]; secs, cur, kit, lead, off = [], None, None, "", False
    def new(h, lvl):
        nonlocal cur, kit
        if re.match(r"(كتاب|القسم|الباب|باب)\b", h) and lvl == 1: kit = h
        cur = {"h": h, "lvl": lvl, "p": []}
        if kit and kit != h and lvl > 1: cur["parent"] = kit
        secs.append(cur)
    for ln in clean(f).split("\n"):
        ln = ln.strip(); m = re.match(r"^#?\s*### (\|+|\$+)\s*(.*)$", ln)
        if m and m[1][0] == "$":                                                          # one man's life in a book of lives
            h = head(re.sub(r"^\s*\d*\s*[-–]?\s*و?منهم\s*", "", m[2])); w = h.split(); new(" ".join(w[:9]), 2)
            if len(w) > 9: lead = h
            continue
        if m:
            h = head(m[2]); auto = "AUTO" in m[2]; off = False
            if lead: (cur or new("مقدمة", 1) or cur)["p"].append(lead); lead = ""
            if len(re.findall(f"[{A}]", h)) < 3 or h in o.get("skip", []): continue
            if h in o.get("drop", []): off = True; continue
            g = re.match(r"^فصل\s+(?!في\s|فى\s)(.+)$", h)
            if auto and g: new("فصل", 2); lead = g[1]; continue                                # the digitiser took the first words of the text for a title
            if len(h) > 60 and not re.match(r"(ال)?(كتاب|باب|فصل|نوع|مقصد|قسم|مرصد|موقف|مسألة|مبحث|ذكر|في|فى|تعريف|معنى)", h) and cur: cur["p"] += cut(line_(m[2])); continue
            if o.get("in") and h == "فصل" and cur: lead = "فصل:"; continue
            new(h, len(m[1])); continue
        p = line_(re.sub(r"^#\s*", "", ln))
        if lead and p: p = lead + " " + p; lead = ""
        if off or len(re.findall(f"[{A}]", p)) < 2 or p in ("المؤلف", "المؤلف.") or "ENDNOTES" in ln: continue
        if o.get("fasl"):
            g = re.match(r"^[\"(\[«]?\s*فصل\s*[\")\]»]?\s*[:.،]?\s*(.*)$", p)
            if g:
                t = g[1].strip()
                if o["fasl"] == 2 or not t or len(t) < 60: new(head("فصل " + t) if t and o["fasl"] != 2 else "فصل", 2); p = t if (o["fasl"] == 2 or len(t) >= 60) else ""
                else: new("فصل", 2); p = t
                if not p: continue
        if cur is None: new("مقدمة", 1)
        cur["p"] += cut(p) if not o.get("verse") else [p]
    secs = [s for s in secs if s["p"]]
    if o.get("start"): secs = secs[next(k for k, s in enumerate(secs) if s["h"] == o["start"]):]
    if o.get("name") and len(secs) == 1: secs[0]["h"] = o["name"]
    for s in secs: s["h"] = re.sub("^ف صل$", "فصل", s["h"])
    C.write(book, C.paginate(secs)); return secs
if __name__ == "__main__":
    for b in ONLY or B:
        S = build(b); w = sum(len(p.split()) for s in S for p in s["p"]); L = max(len(p) for s in S for p in s["p"])
        print("   ", b, "chapters", len(S), "words", w, "longest", L, "|", " / ".join(s["h"][:34] for s in S[:7]))
