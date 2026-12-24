"""Puts back the hamza on the first alif of words that were typed without it (وان for وإن, اكثر for أكثر).
Which hamza belongs there is learnt from the books that were typed with care: for every such word we count how often each spelling stands after
the word before it and before the word after it, and take the most likely one. A spelling is changed only when it is clearly more likely.
  python3 tools/fix_hamza.py learn OUT.pkl DIR/book DIR/book ...      count one group of careful books (run several in parallel)
  python3 tools/fix_hamza.py fix A.pkl,B.pkl DIR/book ... [--bare OUTDIR]
Without --bare the word also gets the harakat it nearly always has in those books, and keeps its own ending.
With --bare the whole book is written without harakat to OUTDIR, for tools/harakat.py to vowel again."""
import json, re, sys, os, glob, pickle, collections, math
MK = re.compile("[\u064b-\u0652\u0670]"); WD = re.compile("[\u0621-\u064a][\u0621-\u0652\u0670]*"); bare = lambda w: MK.sub("", w)
HEAD = re.compile("^([وفبلك]{0,2}|لل|[وف]لل|أ)([اأإآ])(?!ل(?!ى$|يه|يك|ينا|ا$|اه|ه[اميك]?|هنا))(.*)$")
def skel(k):
    m = HEAD.match(k); return (m[1] + "ا" + m[3], m[2]) if m and len(m[3]) else (None, None)
def files(b): return [f for f in [b + ".json"] if os.path.exists(f)] + sorted(glob.glob(b + "/*.json"))
def paras(b):
    for f in files(b):
        D = json.load(open(f, encoding="utf-8"))
        for s in (D["sections"] if isinstance(D, dict) else D):
            for p in s.get("p") or []: yield p
def learn(out, books):
    U = collections.Counter(); P = collections.Counter(); N = collections.Counter(); H = collections.defaultdict(collections.Counter)
    for b in books:
        for p in paras(b):
            W = WD.findall(p); K = [bare(w) for w in W]
            for i, k in enumerate(K):
                if "ا" in k[:4] or "أ" in k[:4] or "إ" in k[:4] or "آ" in k[:4]:
                    s, h = skel(k)
                    if s:
                        U[s, h] += 1; P[s, h, K[i - 1] if i else "^"] += 1; N[s, h, K[i + 1] if i + 1 < len(K) else "$"] += 1
                        w = W[i]
                        if len(w) > len(k): H[s, h][re.sub(".[\u064b-\u0652\u0670]*$", "", w)] += 1
    pickle.dump((U, {k: v for k, v in P.items() if v > 1}, {k: v for k, v in N.items() if v > 1}, {k: c.most_common(2) for k, c in H.items()}), open(out, "wb")); print(out, len(U), sum(U.values()))
class Model:
    def __init__(s, pk):
        s.U = collections.Counter(); s.P = collections.Counter(); s.N = collections.Counter(); s.H = {}
        for f in pk.split(","):
            U, P, N, H = pickle.load(open(f, "rb")); s.U.update(U); s.P.update(P); s.N.update(N)
            for k, v in H.items():
                c = s.H.setdefault(k, collections.Counter())
                for a, n in v: c[a] += n
    def best(s, sk, prev, nxt):
        """(letter, how much more likely than a bare alif, in logs)"""
        c = {h: s.U[sk, h] for h in "اأإآ" if s.U[sk, h]}
        if not c: return None, 0
        t = sum(c.values())
        def sc(h):
            n = c.get(h, 0) + .02; return math.log(n / t) + .8 * math.log((s.P[sk, h, prev] + .3 * n / t) / (n + 1)) + .8 * math.log((s.N[sk, h, nxt] + .3 * n / t) / (n + 1))
        r = {h: sc(h) for h in set(c) | {"ا"}}; b = max(r, key=r.get); return b, r[b] - r["ا"]
def fix_par(M, p, st, bare_out=False, lo=2.0):
    W = [(m.start(), m.end(), m[0]) for m in WD.finditer(p)]; K = [bare(w) for _, _, w in W]; out = []; at = 0
    for i, (a, e, w) in enumerate(W):
        k = K[i]; s, h = skel(k)
        if s and h == "ا":
            b, d = M.best(s, K[i - 1] if i else "^", K[i + 1] if i + 1 < len(K) else "$")
            if b and b != "ا" and d > lo and M.U[s, b] > 3:
                j = len(HEAD.match(k)[1]); new = k[:j] + b + k[j + 1:]; st[k + ">" + new] += 1; K[i] = new
                c = M.H.get((s, b))
                if c and not bare_out:
                    top, n = c.most_common(1)[0]; end = re.search("[\u064b-\u0652\u0670]*$", w)[0]; new = top + new[-1] + end
                elif not bare_out:                                                # no model for its marks: the new letter takes the marks of the old one
                    q = 0; r = []
                    for ch in w:
                        if not MK.match(ch): r.append(b if q == j else ch); q += 1
                        else: r.append(ch)
                    new = "".join(r)
                out.append(p[at:a] + new); at = e
    return "".join(out) + p[at:]
if __name__ == "__main__":
    if sys.argv[1] == "learn": learn(sys.argv[2], sys.argv[3:]); sys.exit()
    A = sys.argv[2:]; OUT = A[A.index("--bare") + 1] if "--bare" in A else None; A = [a for a in A if a not in ("--bare", OUT)]; M = Model(A[0])
    for b in A[1:]:
        st = collections.Counter()
        for f in files(b):
            D = json.load(open(f, encoding="utf-8"))
            for s in (D["sections"] if isinstance(D, dict) else D):
                for key in ("p", "h"):
                    if not s.get(key) or key == "h" and not re.search("[\u0621-\u064a]", s["h"]): continue
                    v = [fix_par(M, p, st, bool(OUT)) for p in (s[key] if key == "p" else [s[key]])]
                    if OUT: v = [MK.sub("", p) for p in v]
                    s[key] = v if key == "p" else v[0]
            g = f if not OUT else OUT + "/" + os.path.relpath(f, os.path.dirname(b)); os.makedirs(os.path.dirname(g), exist_ok=True)
            json.dump(D, open(g, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(os.path.basename(b), sum(st.values()), " ".join(f"{k}:{n}" for k, n in st.most_common(40)), flush=True)
