"""Tafsir al-Nasafi came to us with its verses half in the spelling of the Mushaf, typed without the small alif and the hamza seats
(dhaalika, haadha, bi-aayaatina with two alifs...). This gives those words the everyday Arabic spelling the rest of the Library has.
Letters only: run tools/fix_harakat.py on the book afterwards. Usage: python3 tools/fix_nasafi.py [--dry]"""
import json, re, glob, sys, collections, itertools, difflib
R = "data/texts/"; MK = re.compile("[\u064b-\u0652\u0670]"); WD = re.compile("[\u0621-\u0652\u0670]+"); bare = lambda w: MK.sub("", w)
V = collections.Counter()
for b in ("jalalayn", "baydawi", "bukhari", "muslim", "riyad", "ihya", "ibnhisham", "tadhkira", "qisas", "radd", "badai", "ghunya", "adhkar", "tibyan"):
    for f in glob.glob(f"{R}{b}.json") + glob.glob(f"{R}{b}/*.json"):
        D = json.load(open(f, encoding="utf-8"))
        for s in (D["sections"] if isinstance(D, dict) else D):
            for p in s.get("p") or []: V.update(bare(w) for w in WD.findall(p))
HAND = dict(x.split("=") for x in """أوالاااك=أولئك وأوالاااك=وأولئك فأوالاااك=فأولئك فأوالائك=فأولئك ءآلاان=آلآن والااى=واللائي الااى=اللائي تلواا=تلووا يااادم=ياآدم وملاااكته=وملائكته الاان=الآن فالاان=فالآن رااآء=رئاء لاان=لئن
ولاان=ولئن فلاان=فلئن تساالوا=تسألوا الربواا=الربا ربواا=ربا تبوءا=تبوآ تراءا=تراءى سواءا=سوءا سوءا=سوءا جزءا=جزءا فجزءا=فجزءا الموءادة=الموءودة فادارءاتم=فادارأتم برءاؤا=برآء إلاى=إلى ألاى=ألا الاتى=اللاتي والاتى=واللاتي رآى=رأى ورآى=وراء
ولقآى=ولقاء تلقآى=تلقاء وإيتآى=وإيتاء شركآءى=شركائي دعآءى=دعائي ورآءى=ورائي ءابآءي=آبائي برآدى=برادي سااوى=سآوي استهزى=استهزئ شاطى=شاطئ نباونى=نبئوني يحاى=يحيي لنحاى=لنحيي أتحاجوانى=أتحاجوني تأمروانى=تأمروني نبإى=نبإ وءاتاانى=وآتاني خطيائتى=خطيئتي
أنابآء=أنباء ينابغى=ينبغي تنابت=تنبت ذنابه=ذنبه لذنابك=لذنبك فأنابتنا=فأنبتنا أنابئهم=أنبئهم الانابيآء=الأنبياء وأنابتنا=وأنبتنا بذنابهم=بذنبهم أنابيآء=أنبياء سنابلات=سنبلات ذناب=ذنب الانابآء=الأنباء أنابتكم=أنبتكم أنابئونى=أنبئوني أنابأهم=أنبأهم أنابتت=أنبتت سنابلة=سنبلة
وأنابتها=وأنبتها يستنابطونه=يستنبطونه أناباؤا=أنباء أنابه=أنبه أنابآئها=أنبائها فانابجست=فانبجست فانابذ=فانبذ انابعاثهم=انبعاثهم ويستنابئونك=ويستنبئونك سنابله=سنبله ينابت=ينبت ينابوعا=ينبوعا وأنابتت=وأنبتت تنابتوا=تنبتوا بذنابه=بذنبه أنابائكم=أنبائكم ذنابك=ذنبك منابثا=منبثا
أنابأك=أنبأك انابعث=انبعث لينابذن=لينبذن الذناب=الذنب فااتت=فآتت كقنى=كقنى لابتداءالغاية=لابتداءالغاية بئاياتنآ=بآياتنا مجارااها=مجراها السوءات=السوءات قراءات=قراءات نسآ=نسا بااياتى=بآياتي""".split())
A = "ا"
def units(w):
    out = []
    for ch in w:
        if MK.match(ch) and out: out[-1][1] += ch
        else: out.append([ch, ""])
    return out
UNK = collections.Counter(); CH = {}
def everyday(U):
    b = "".join(x for x, _ in U); r = b; mk = [m for _, m in U]
    if b in HAND: return HAND[b]
    r = re.sub("رءا$", "رأى", r)
    r = re.sub("أؤلا(?!د)", "أولا", re.sub("أؤلئ", "أولئ", r)); r = re.sub("ذال(?=ك)", "ذل", r); r = re.sub("هاذ(?!ي)|هاذي$", lambda m: m[0].replace("ا", ""), r); r = re.sub("^([وف]?)لاكن", "\\1لكن", r); r = re.sub("إلاه", "إله", r)
    r = re.sub("(?<=ل)رحمان|(?<=ل)لرحمان", lambda m: m[0].replace("ا", ""), r); r = re.sub("هاؤلا", "هؤلا", r); r = re.sub("(صل|زك|حي|مشك|غد|من|نج)واة", "\\1اة", r); r = re.sub("(?<!ا)ءا(?!ا)|(?<!ا)ءآ", "آ", r)
    r = re.sub("(?<=.)آ(?=[ءئؤ]|$)", A, r); r = re.sub("^([وفبلك]?)(ج|ض|ح|د|ص|ط|ك|ش)آ(?=[نلدبخمفجق])", "\\1\\2ا", r) if re.search("آ.", b) and any("\u0651" in m for m in mk) else r
    if "اا" in r:                                                                 # two or three alifs: which hamza was meant is told by the marks, and the word must be one we know
        n3 = "ااا" in r; pre = re.match("^(وأ|فأ|أ|و|ف|ب|ل|ك|وب|فب|ول|وك|يا)?اا", r); k = b.find("اا"); m1, m2 = (mk[k], mk[k + 1]) if 0 <= k < len(mk) - 1 else ("", "")
        if n3: opts = ["ئا", "ائ", "اآ", "ئ", "آ"]; r0 = "ااا"
        else:
            r0 = "اا"
            if pre: opts = ["آ", "ئ", "أ", "ا"] if "\u0650" not in m2 else ["ئ", "آ", "ا"]
            elif "\u0650" in m2: opts = ["ئ", "ا", "آ", "ئا"]
            elif m1 or m2: opts = ["ئا", "آ", "ئ", "أ", "ا", "ؤ"]
            else: opts = ["ا", "آ", "ئ", "ئا", "أ", "ؤ"]
        c = [r.replace(r0, o, 1) for o in opts]; good = [w for w in c if V[w]]; best = max(good, key=lambda w: V[w], default=None)
        r = (good[0] if good and V[good[0]] * 6 >= V[best] else best) if good else c[0]
        if not good: UNK[b, r] += 1
    if r.endswith("ى") and len(U) > 1:                                             # a final ya typed without its dots
        p, m = mk[-2], mk[-1]; alif = not (set(m) & set("\u064e\u064f\u0650\u0651\u0652\u064c\u064d")) and ("\u064e" in p or "\u064b" in p)
        if U[-2][0] in "اآ" or not alif: r = r[:-1] + "ي"
        elif V[r] == 0 and V[r[:-1] + "ي"] > 3: r = r[:-1] + "ي"
        if r[-1] == "ي" and U[-2][0] not in "اآ" and V[r[:-1] + "ى"] > 3 * V[r]: r = r[:-1] + "ى"
    if r != b and not V[r] and (b, r) not in UNK: UNK[b, r] += 1
    return r
MM = "[\u064b-\u0652\u0670]*"
def joined(t):
    """words that were typed in two pieces (a hamza in the middle), and the printed page numbers left in the text"""
    t = MKPAGE.sub(" ", t); t = re.sub(f"(?<=[ء-ي\u064b-\u0652])آ{MM} ا(?={MM}[ء-ي])", "ائ", t); t = re.sub(f"ى({MM}) ء(?!{MM}[ء-ي])", "يء", t); t = re.sub(f"(?<![ء-ي\u064b-\u0652])م({MM})ا{MM} ئ", "م\\1ائ", t)
    return re.sub(f"(س{MM}و{MM}ا){MM} ء(?!{MM}[ء-ي])", "\\1ء", t)
MKPAGE = re.compile("\\s*" + MM.join("جزء") + MM + "\\s*:\\s*\\d+\\s*" + MM.join("رقم") + MM + "\\s*" + MM.join("الصفحة") + MM + "\\s*:\\s*\\d+\\s*")
YA = re.compile("(?<![\u0621-\u0652])ي\u064e?ا([\u0621-\u0652\u0670]{3,})")
def ya(m):                                                                    # ya, "O ...", stands apart from the name that follows
    b = bare(m[1]); w = "يا" + b; k = {"اادم": "آدم"}.get(b, re.sub("[آ]$", "ا", b.replace("ءا", "آ")))
    return "يَا " + m[1] if V[w] < 8 and V[k] > 60 else m[0]
def put(w):
    U = units(w); b = "".join(x for x, _ in U); r = everyday(U)
    if r == b: return w
    CH[b, r] = CH.get((b, r), 0) + 1; out = []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, b, r, autojunk=False).get_opcodes():
        if op == "equal": out += [a + m for a, m in U[i1:i2]]
        elif op != "delete":
            ms = "".join(m for _, m in U[i1:i2])
            for q in range(j1, j2): out.append(r[q] + ("" if r[q] in "آاى" else ms if q == j1 else ""))
    return "".join(out)
if __name__ == "__main__":
    n = 0
    for f in [R + "nasafi.json"] + sorted(glob.glob(R + "nasafi/*.json")):
        D = json.load(open(f, encoding="utf-8"))
        for s in (D["sections"] if isinstance(D, dict) else D):
            if s.get("p"): s["p"] = [YA.sub(ya, p) for p in s["p"]]; s["p"] = [WD.sub(lambda m: put(m[0]), joined(p)).strip() for p in s["p"]]
            if s.get("he"): s["he"] = WD.sub(lambda m: put(m[0]), s["he"])
        if "--dry" not in sys.argv: json.dump(D, open(f, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("words changed", sum(CH.values()), "kinds", len(CH)); print("not met elsewhere:", " | ".join(f"{a} {b}" for a, b in UNK)); print("\n", " | ".join(f"{a} {b}" for a, b in CH if a[:-1] != b[:-1] or a[-1] != "ى"))
