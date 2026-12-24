"""Put the exact harakat on what can be checked, in every book of the Library:
 1. verses of the Qur'an, from the Mushaf (tools/data/quran_uthmani.json);
 2. words of Hadith (and any other passage) that also stand in Sahih al-Bukhari or Sahih Muslim, whose harakat were added by people.
A passage is found by its strong consonants (every letter but the weak ones: alif, waw, ya and hamza), so different spellings of the same words still meet.
Only the marks change. Every word is compared before and after without its marks, and if a single letter differs the word is left as it was.
Usage: python3 tools/fix_harakat.py TEXTS_DIR [--hadith] [book ...]"""
import json, re, sys, os, glob, time, collections
HERE = os.path.dirname(os.path.abspath(__file__))
WEAK = set("اٱأإآءؤئىيوۥۦۧ"); MARK = re.compile("[\u064b-\u065f\u0670\u06d6-\u06ed\u0640]"); H8 = "\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652"
LET = "ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىي"; ISL = set(LET + "ٱ")
FA, DA, KA, SH, SU = "\u064e", "\u064f", "\u0650", "\u0651", "\u0652"
CAN = str.maketrans({"ة": "ه"})                                          # a final ta marbuta and ha meet
# ---------- the Mushaf, as units: [letter, marks] with a dagger alif as a unit of its own
def units(w):
    out = []
    for ch in w:
        if ch == "\u0670":
            if out and out[-1][0] == "و" and not out[-1][1]: out[-1] = ["ا", "", ""]; continue        # al-salah, al-zakah, al-riba
            if out and out[-1][0] == "ى" and not out[-1][1]: continue                                # huda, musa
            out.append(["ا", "", "dag"]); continue
        if ch in "\u0654\u0655":                                                   # hamza over a tatweel or a seat
            if out and out[-1][0] == "ـ": out[-1][0] = "ئ"
            elif out and out[-1][0] in "ىيوا": out[-1][0] = {"ى": "ئ", "ي": "ئ", "و": "ؤ", "ا": "أ"}[out[-1][0]]
            else: out.append(["ئ", "", ""])
            continue
        if ch == "ۧ": out.append(["ي", "", ""]); continue
        if ch == "ۦ": out.append(["ي", "", "" if out and out[-1][0] == "ي" and KA in out[-1][1] else "small"]); continue
        if ch == "ۥ": out.append(["و", "", "small"]); continue
        if ch == "ـ": out.append(["ـ", "", ""]); continue
        if ch in ISL: out.append([ch, "", ""]); continue
        m = {"\u0657": "\u064b", "\u0656": "\u064d", "\u065e": "\u064c", "\u06e1": SU}.get(ch, ch)
        if ch in "\u06e2\u06ed" and out:                                       # the small mim: a tanween, or a nun, read as mim
            k = len(out) - 1
            while k > 0 and out[k][2] == "dag": k -= 1
            v = out[k][1]; out[k][1] = v.replace(FA, "\u064b").replace(DA, "\u064c").replace(KA, "\u064d") if set(v) & {FA, DA, KA} else v + SU; continue
        if m == SU and out and (out[-1][0] == "ا" or out[-1][0] == "و" and len(out) > 1 and DA in out[-2][1]): out[-1][2] = "silent" if out[-1][0] == "ا" else ""; continue
        if m in H8 and out:
            k = len(out) - 1
            while k > 0 and out[k][2] == "dag": k -= 1
            out[k][1] += m
        elif ch == "\u06df" and out: out[-1][2] = "silent"
    return [u for u in out if u[0] != "ـ"]
def load_quran():
    Q = json.load(open(f"{HERE}/data/quran_uthmani.json", encoding="utf-8")); W, C, at = [], [], []
    for s in Q:
        for v in s["verses"]:
            for w in re.sub("ٱل([\u064e\u0651]{2})(?=يۡل|\u0640?\u0670تِ|\u0640?\u0670\u0653)", "ٱلل\\1", v["text"]).split():                    # al-layl, al-lati, al-la'i: two lams in the usual spelling
                u = units(w)
                if not any(x[0] in ISL for x in u): continue
                i = len(W); W.append((u, s["id"], v["id"]))
                for k, x in enumerate(u):
                    if x[0] not in WEAK: C.append(x[0].translate(CAN)); at.append((i, k))
    return W, "".join(C), at
def split(w):                                                                # a book word: [letter, marks]
    out = []
    for ch in w:
        if MARK.match(ch):
            if out: out[-1][1] += ch
        else: out.append([ch, ""])
    return out
def cls(c): return "a" if c in "اٱأإآى" else "w" if c in "وؤ" else "y" if c in "يئ" else "h" if c == "ء" else c
def cost(b, u):
    if b == u[0]: return 0
    if b == "آ" and u[0] in "ءأا": return .3
    if b in "اأإٱآ" and u[0] in "اٱأإ": return .2
    if b in "ىي" and u[0] in "ىي": return .1
    if b == "ا" and u[0] in "وى": return .4                                  # al-salah, al-tawrah
    if b == "ى" and u[0] == "ا": return .3
    if b == "ء" and u[0] in "أإؤئيى" or b == "ا" and u[0] in "ؤئء": return .3
    if b == "ي" and u[0] == "ئ" or b == "ئ" and u[0] == "ي": return .4
    if b in "أإؤئءا" and u[0] in "أإؤئء": return .3
    return 3
def gap(bs, us):                                                             # match the weak letters between two strong ones
    n, m = len(bs), len(us); D = [[0] * (m + 1) for _ in range(n + 1)]; B = {}
    for i in range(n + 1):
        for j in range(m + 1):
            if i == j == 0: continue
            best = None
            if i and j: best = (D[i-1][j-1] + cost(bs[i-1][0], us[j-1]) + (.05 if us[j-1][2] == "dag" else 0), "m")
            if j:
                c = D[i][j-1] + (.25 if us[j-1][2] in ("dag", "small", "silent") else 1.2 if us[j-1][0] in "اٱ" else 1.6)
                if not best or c < best[0]: best = (c, "u")
            if i and j > 1 and bs[i-1][0] == "آ" and us[j-2][0] in "ءأئؤ" and us[j-1][0] == "ا":      # hamza and alif, written as one
                c = D[i-1][j-2] + .1
                if not best or c < best[0]: best = (c, "2")
            if i:
                c = D[i-1][j] + (1.0 if bs[i-1][0] == "ا" else .4 if bs[i-1][0] == "ي" and i > 1 and bs[i-2][0] == "ي" else 1.6)
                if not best or c < best[0]: best = (c, "b")
            D[i][j], B[i, j] = best
    i, j, P = n, m, []
    while i or j:
        k = B[i, j]
        if k == "m": P.append((i-1, j-1)); i -= 1; j -= 1
        elif k == "2": P.append((i-1, j-2)); i -= 1; j -= 2
        elif k == "u": P.append((None, j-1)); j -= 1
        else: P.append((i-1, None)); i -= 1
    return D[n][m], P[::-1]
SHORT = {"\u064b", "\u064c", "\u064d", FA, DA, KA, SU}
def order(m): return ("" if SH not in m else SH) + "".join(x for x in m if x != SH and x in H8)[:1]
def fit(words, W, at, p, n):
    """The weak words at either end (ya, aw) may be words of their own in the Mushaf, or joined to the next word there: the closer reading wins."""
    al = lambda w: all(x[0] in WEAK for x in w); lw = next((k for k, w in enumerate(words) if not al(w)), 0); tw = next((k for k, w in enumerate(reversed(words)) if not al(w)), 0); best = None
    for x in {0, lw}:
        for y in {0, tw}:
            f = fit1(words, W, at, p, n, x, y)
            if f and (best is None or f[0] < best[0]): best = f
    return best if best and best[0] <= (.9 if len(words) == 1 else 1.3 + .12 * len(words)) else None
def fit1(words, W, at, p, n, lw, tw):
    """Marks for the book's words from the place in the Mushaf that starts at strong consonant p and runs for n of them. None if they are not the same words."""
    B = [(i, k, x) for i, w in enumerate(words) for k, x in enumerate(w)]; strong = [k for k, t in enumerate(B) if t[2][0] not in WEAK]
    if len(strong) != n: return None
    a, z = at[p], at[p + n - 1]
    if a[0] - lw < 0 or z[0] + tw >= len(W) or any(not all(x[0] in WEAK for x in W[i][0]) for i in [*range(a[0] - lw, a[0]), *range(z[0] + 1, z[0] + tw + 1)]): return None
    # weak letters before the first and after the last strong one: as many as the book has, inside the same words
    U = [(i, k, x) for i in range(a[0] - lw, z[0] + tw + 1) for k, x in enumerate(W[i][0])]; us = [k for k, t in enumerate(U) if (t[0], t[1]) >= a and t[2][0] not in WEAK][:n]
    if len(us) != n: return None
    # further whole words made of weak letters only (aw, ya, wa-la has a strong one) are left out of the match: the caller gave us whole words
    res = [None] * len(B); up = {}; tot = sum(.5 for x, y in zip(range(n - 1), range(1, n)) if (B[strong[x]][0] == B[strong[y]][0]) != (U[us[x]][0] == U[us[y]][0])); prevb, prevu = -1, -1
    for q in range(n + 1):
        nb = strong[q] if q < n else len(B); nu = us[q] if q < n else len(U)
        bs = [B[k][2] for k in range(prevb + 1, nb)]; uu = [U[k][2] for k in range(prevu + 1, nu)]
        if len(bs) > 9 or len(uu) > 12: return None
        if q == 0 and uu and len(uu) > len(bs) and uu[0][0] in "وأ" and (not bs or bs[0][0] not in "وأ"): uu = uu[1:]; prevu += 1        # the book leaves out the "and" the verse opens with
        c, P = gap(bs, uu); tot += c
        if c > 1.5: return None
        for i, j in P:
            if i is None: continue
            u = uu[j] if j is not None else None; ch = bs[i][0]; m = ""
            if u is not None and u[2] != "dag":
                m = order(u[1])
                if ch == "ا" and u[0] in "أإ": up[prevb + 1 + i] = u[0]                # a hamza the typist left out
                if ch == "آ": m = ""
                if ch == "ا" and u[0] in "وى": m = ""
                if u[2] in ("silent", "small"): m = ""
            res[prevb + 1 + i] = m
        # a dagger alif that the book does not write stays as a small alif on the letter before it
        for x, (i, j) in enumerate(P):
            if i is None and uu[j][2] == "dag":
                k = [y for y, _ in P[:x] if y is not None]; r = prevb + 1 + k[-1] if k else prevb
                if r >= 0 and res[r] is not None and B[r][2][0] not in "اىآ": res[r] = res[r] + "\u0670"
        if q < n: res[nb] = order(U[nu][2][1]); prevb, prevu = nb, nu
    out = []
    for i, w in enumerate(words):
        ks = [k for k, t in enumerate(B) if t[0] == i]; t = ""
        for y, k in enumerate(ks):
            ch, m = up.get(k, B[k][2][0]), res[k] or ""
            if y > 1 and SH in m and ch in "تكط" and B[ks[y-1]][2][0] in "دتطذظقك" and not (res[ks[y-1]] or ""): m = m.replace(SH, "")      # wajadtum, bare before a doubled ta
            if y == 0: m = m.replace(SH, "")                                     # the doubling that joins two words in recitation
            nx = (res[ks[y+1]] or "") if y + 1 < len(ks) else ""
            if not (set(m) & SHORT) and ch not in WEAK and "\u0670" not in m:
                art = ch == "ل" and y and B[ks[y-1]][2][0] in "الآ" and SH in nx
                if not art: m = m + SU if SH not in m else m
            if ch in "وي" and not (set(m) & SHORT) and SH not in m and y:         # a waw or ya that is a consonant carries its sukun
                pm = res[ks[y-1]] or ""
                if FA in pm and "\u0670" not in pm and y + 1 <= len(ks) and B[k][2][0] in "وي": m = SU
            t += ch + m
        if re.search("(?<!و)[\u064f\u0652]ا|\u0650ا$", t) or not set(t) & {FA, DA, KA, "\u064b", "\u064c", "\u064d"} and len(w) > 1: return None                          # not a possible word: some other verse was met
        if y + 1 and len(t) > 2 and t.endswith(DA + "وا" + SU): t = t[:-1]
        out.append(t)
    return tot, out
CUE = re.compile("قرئ|قراءة|قرأ (?!رسول|النبي|علي|قول|هذه|الآية)|بالجر|بالنصب|بالرفع|بالكسر|بالفتح|بالضم|بالتخفيف|بالتشديد|بالتاء|بالياء|بالنون|منون|القراء")
class Quran:
    def __init__(s): s.W, s.C, s.at = load_quran(); s.first = [k == next(j for j, x in enumerate(s.W[i][0]) if x[0] not in WEAK) for i, k in s.at]; s.last = [k == max(j for j, x in enumerate(s.W[i][0]) if x[0] not in WEAK) for i, k in s.at]; s.memo = {}
    def find(s, words, lim=60):
        c = "".join(x[0].translate(CAN) for w in words for x in w if x[0] not in WEAK)
        if not c: return [], 0
        P, p = [], s.C.find(c)
        while p >= 0 and len(P) < lim:
            if s.first[p] and s.last[p + len(c) - 1]: P.append(p)
            p = s.C.find(c, p + 1)
        return P, len(c)
    def best(s, raw, ref=None):
        words = [split(w) for w in raw]; key = (tuple("".join(x[0] for x in w) for w in words), ref)
        P, n = s.find(words); R = {}
        for p in P:
            f = fit(words, s.W, s.at, p, n)
            if not f: continue
            c, o = f; v = s.W[s.at[p][0]]; t = tuple(o); near = sum(1 for a, b in zip(raw, o) if a == b)
            sc = (c > .9, 0 if ref and v[2] == ref else 1, -near, c)
            if t not in R or sc < R[t]: R[t] = sc
        if not R: return None, 0
        t = min(R, key=lambda x: R[x]); return list(t), len(R)
# the same marks in the same places, whoever typed the book: la, illa, al-, and a hamza with a kasra under its alif
NORM = [(re.compile("([\u064b-\u0650\u0652])\u0651"), "\u0651\\1"), (re.compile("أ(?=\u0651?\u0650)"), "إ"), (re.compile("إ(?![\u064b-\u0652])"), "إ\u0650"), (re.compile("(?<=[وفبكل][\u064e\u0650])ا\u064e(?=ل)"), "ا"), (re.compile("اَّ"), "\u0651\u064eا"), (re.compile("(?<=[ء-ي])ا\u0651?\u064e(?![ء-ي])"), "\u064eا"), (re.compile("(?<=[ء-ي])اً"), "\u064bا"), (re.compile("(?<=[ء-ي\u064e-\u0652])(?<!ا)ل(\u0651?)ا\u064e"), "ل\\1\u064eا"), (re.compile("\u064e\u064e"), "\u064e"), (re.compile("\u0651\u064e\u064e"), "\u0651\u064e"),
  (re.compile(f"(?<![{LET}\u064b-\u0652])إِ?لاّ?(?![{LET}\u064b-\u0652])"), "إِلَّا"), (re.compile(f"(?<![{LET}\u064b-\u0652])((?:[وف]\u064e)?)لا(?![{LET}\u064b-\u0652])"), "\\1لَا"),
  (re.compile("(?<![ء-ي\u064e-\u0652])((?:[وف]\u064e?)?(?:[بك][\u064e\u0650])?ا)ل(?=[ءأإآبجحخعغفقكموهي][\u064b-\u0651])"), "\\1ل\u0652")]
def norm(t):
    for a, b in NORM: t = a.sub(b, t)
    return t
WORD = re.compile(f"[{LET}ٱ][{LET}ٱ\u064b-\u0652\u0670\u0640]*")
bare = lambda w: MARK.sub("", w); LET1 = str.maketrans("أإٱ", "ااا")
def put(text, spans, new):                                                   # write the new words over the old ones, only if every letter is the same
    out, last, ch = [], 0, 0
    for (a, b), w in zip(spans, new):
        old = text[a:b]
        if bare(old).translate(LET1) != bare(w).translate(LET1): w = old
        ch += w != old; out.append(text[last:a]); out.append(w); last = b
    out.append(text[last:]); return "".join(out), ch
SEG = re.compile(r"\{[^{}]{2,2500}\}|﴿[^﴾]{2,2500}﴾")
K = 16
class Fixer:
    def __init__(s, hadith=False):
        s.q = Quran(); s.seed = collections.defaultdict(list)
        for p in range(len(s.q.C) - K):
            if s.q.first[p]: s.seed[s.q.C[p:p+K]].append(p)
        s.st = collections.Counter(); s.h = None
        if hadith: s.h = Trusted()
    def quran_seg(s, t, a, b, ctx=""):
        ms = [(a + m.start(), a + m.end()) for m in WORD.finditer(t[a:b])]
        if not ms or re.search(r"/|\d", t[a:b]): return t, 0, False
        raw = [t[x:y] for x, y in ms]; r = re.match(r"\s*[\[(][^\])]{2,40}?[:/]\s*(\d+)", t[b:b+60]); ref = int(r[1]) if r else None
        if len(raw) <= 3 and CUE.search(bare(t[max(0, a-70):a] + " " + t[b:b+70])): return t, 0, False
        new, k = s.q.best(raw, ref)
        if new is None and len(raw) > 6:                                         # part of it may be the author's own words: try the two halves
            h = len(raw) // 2; done = 0
            for lo, hi in ((h, len(raw)), (0, h)):
                n2, _ = s.q.best(raw[lo:hi], ref)
                if n2: t, c = put(t, ms[lo:hi], n2); done += c
            return t, done, done > 0
        if new is None: return t, 0, False
        t, c = put(t, ms, new); return t, c, True
    def fix(s, t):
        if not re.search("[\u064b-\u0652]", t): return t
        t0 = t; t = norm(t); s.st["norm"] += t != t0
        for m in reversed(list(SEG.finditer(t))):
            t2, c, ok = s.quran_seg(t, m.start() + 1, m.end() - 1); s.st["segments"] += 1; s.st["found"] += ok; s.st["verse words"] += c; t = t2
        # verses that are quoted without brackets: long runs of the same consonants
        ms = [(m.start(), m.end()) for m in WORD.finditer(t)]; W = [split(t[a:b]) for a, b in ms]; cons = ["".join(x[0].translate(CAN) for x in w if x[0] not in WEAK) for w in W]
        i, new = 0, {}
        while i < len(W):
            if not cons[i]: i += 1; continue
            c, j = "", i
            while j < len(W) and len(c) < K: c += cons[j]; j += 1
            if len(c) < K: break
            hit = s.seed.get(c[:K])
            if hit:
                bestj = 0
                for p in hit[:12]:
                    q, e, jj, ok = p, i, i, i
                    while jj < len(W) and s.q.C.startswith(cons[jj], q) and jj - i < 260:
                        q += len(cons[jj]); jj += 1
                        if cons[jj-1] and s.q.last[q-1]: ok = jj
                    if ok > bestj: bestj = ok
                if bestj - i >= 4:
                    n2, _ = s.q.best([t[a:b] for a, b in ms[i:bestj]])
                    if n2:
                        for k, w in zip(range(i, bestj), n2): new[k] = w
                        i = bestj; continue
            i += 1
        if new: t, c = put(t, [ms[k] for k in sorted(new)], [new[k] for k in sorted(new)]); s.st["verse words"] += c
        return norm(s.h.fix(t, s.st)) if s.h else t
class Trusted:
    """Runs of the same words in al-Bukhari and Muslim give their harakat to the other books."""
    N = 5
    def __init__(s):
        s.G = {}; s.T = []
        for b in ("bukhari", "muslim"):
            for f in sorted(glob.glob(f"{TEXTS}/{b}/*.json"), key=lambda x: int(re.sub(r"\D", "", os.path.basename(x)) or 0)):
                for sec in json.load(open(f, encoding="utf-8")):
                    for t in sec.get("p", []): s.add([m[0] for m in WORD.finditer(norm(t))])
    def add(s, W):
        B = [bare(w).translate(CAN) for w in W]; o = len(s.T); s.T += list(zip(B, W)) + [("", "")]
        for i in range(len(W) - s.N + 1):
            if all(re.search("[\u064b-\u0652]", w) for w in W[i:i+s.N] if len(w) > 2): s.G.setdefault(" ".join(B[i:i+s.N]), []).append(o + i)
    def fix(s, t, st):
        ms = [(m.start(), m.end()) for m in WORD.finditer(t)]; raw = [t[a:b] for a, b in ms]; B = [bare(w).translate(CAN) for w in raw]; new = {}; i = 0
        while i + s.N <= len(B):
            hit = s.G.get(" ".join(B[i:i+s.N]))
            if not hit: i += 1; continue
            best, bl = None, 0
            for p in hit[:40]:
                k = s.N
                while i + k < len(B) and p + k < len(s.T) and s.T[p+k][0] == B[i+k]: k += 1
                if k > bl: best, bl = p, k
            # the last word may end otherwise, if the sentence goes on differently: its last vowel is left alone
            votes = [collections.Counter() for _ in range(bl)]
            for p in hit[:40]:
                for k in range(bl):
                    if p + k < len(s.T) and s.T[p+k][0] == B[i+k]: votes[k][s.T[p+k][1]] += 1
                    else: break
            for k in range(bl - 1):
                w, c = votes[k].most_common(1)[0]
                if c < .7 * sum(votes[k].values()) or not full(w) or bare(w) != bare(raw[i+k]): continue
                # the last vowel of a word follows the sentence before it, so it is only taken from well inside a long run, or where the book has none
                if END.sub("", tidy(w)) == END.sub("", tidy(raw[i+k])) and re.search("[\u064b-\u0652]$", raw[i+k]) and (k < 3 or bl < 8): continue
                if END.sub("", tidy(w)) != END.sub("", tidy(raw[i+k])) and k < 3: w = END.sub("", w) + (END.search(raw[i+k]) or END.search(w))[0]
                new[i+k] = w
            i += bl
        if new:
            ks = [k for k in sorted(new) if bare(raw[k]) == bare(new[k]) and tidy(raw[k]) != tidy(new[k])]
            t, c = put(t, [ms[k] for k in ks], [new[k] for k in ks]); st["hadith words"] += c
        return t
class Lex:
    """Words that the computer nearly always marks one way, and once in a while in a way that no one does: the odd one is put right.
    A form that is met in al-Bukhari or Muslim, or that is not rare, is left alone, for it may be meant (al-qublah beside al-qiblah)."""
    def __init__(s, dirs, trust):
        s.C = {}; s.T = collections.defaultdict(set); s.n = collections.Counter()
        for b, w in trust.T:
            if b: s.T[bare(w)].add(inner(w))
        for d in dirs:
            for f in glob.glob(f"{d}/*.json") + glob.glob(f"{d}/*/*.json"):
                D = json.load(open(f, encoding="utf-8"))
                for sec in (D["sections"] if isinstance(D, dict) else D):
                    for t in sec.get("p") or []:
                        for m in WORD.finditer(t):
                            w = m[0]
                            if len(w) > 5: b = bare(w); s.C.setdefault(b, collections.Counter())[inner(w)] += 1
        s.R = {}
        for b, c in s.C.items():
            n = sum(c.values())
            if n < 30 or len(b) < 3: continue
            top, k = c.most_common(1)[0]
            if k < .9 * n or b in s.T and top not in s.T[b]: continue
            for f, m in c.items():
                if f != top and m <= .02 * n and (b in s.T and f not in s.T[b]): s.R[b, f] = top
        s.C = None
    def fix(s, t):
        def one(m):
            w = m[0]; top = s.R.get((bare(w), inner(w)))
            if top is None: return w
            s.n["words"] += 1; e = END.search(w)[0]; return top + bare(w)[-1] + e
        return WORD.sub(one, t)
def inner(w): return re.sub(".[\u064b-\u0652\u0670]*$", "", w)                      # all of a word but its last letter, which follows the sentence
def tidy(w): return re.sub("(?<=[ايوى])\u0652|\u0670", "", w)
END = re.compile("[\u064b-\u0650\u0652]*$")
def full(w):                                                                 # a word whose every letter is marked, and marked in a way that can be read
    x = split(w)
    if not x: return False
    for k, (ch, m) in enumerate(x):
        v = [c for c in m if c != SH]
        if ch in "اىآ":
            if m and k: return False
        elif ch in "وي" and not m: continue
        elif len(v) != 1 or m.count(SH) > 1 or SU in v and SH in m: 
            if not (ch == "ل" and not m and k and x[k-1][0] in "ال" and k + 1 < len(x) and SH in x[k+1][1]): return False
    return not re.search("[إأ]\u0651", w) and not (x[0][0] == "أ" and KA in x[0][1])
if __name__ == "__main__":
    A = [a for a in sys.argv[1:] if not a.startswith("--")]; TEXTS = A[0]; ONLY = A[1:]; OUTD = next((a[6:] for a in sys.argv if a.startswith("--out=")), TEXTS); F = Fixer("--hadith" in sys.argv); T0 = time.time()
    LX = Lex({TEXTS, OUTD}, F.h) if "--lex" in sys.argv else None
    if LX: print("odd forms to put right:", len(LX.R), " | ".join(f"{f}{b[-1]} > {t}{b[-1]}" for (b, f), t in list(LX.R.items())[::max(1, len(LX.R) // 40)]), f"{time.time()-T0:.0f}s", flush=True)
    TEXTS = OUTD
    for idx in sorted(glob.glob(f"{TEXTS}/*.json")):
        b = os.path.basename(idx)[:-5]
        if ONLY and b not in ONLY or b in ("bukhari", "muslim") or os.path.getsize(idx) < 50: continue
        F.st.clear(); n = 0
        if LX: LX.n.clear()
        for f in [idx] + sorted(glob.glob(f"{TEXTS}/{b}/*.json")):
            D = json.load(open(f, encoding="utf-8")); S = D["sections"] if isinstance(D, dict) else D; ch = False
            for sec in S:
                for key in ("p", "v"):
                    for j, t in enumerate(sec.get(key) or []):
                        n += t.count(" ") + 1; t2 = F.fix(t)
                        if LX: t2 = LX.fix(t2)
                        if t2 != t: sec[key][j] = t2; ch = True
            if ch and "--dry" not in sys.argv: json.dump(D, open(f, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(f"{b:18} {n:8} words  brackets {F.st['segments']:6} matched {F.st['found']:6}  verse words changed {F.st['verse words']:6}  hadith words changed {F.st['hadith words']:6}  odd forms {LX.n['words'] if LX else 0}  {time.time()-T0:.0f}s", flush=True)
