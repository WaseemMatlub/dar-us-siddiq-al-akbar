"""Adds the honorifics that are still missing in the app's own words: every time a Prophet or a Companion is named, and the first time a scholar is
named in a passage. Nothing is added inside quotation marks (the Prophet's words, the Qur'an, what people said), in translated verses or Du'as, or in
the names of books and places. Safe to run again.   python3 tools/adab.py [--write]"""
import json, os, re, sys
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data"); WRITE = "--write" in sys.argv
AS, ASF, RA, RAF, RA2, RH = "عليه السلام", "عليها السلام", "رضي الله عنه", "رضي الله عنها", "رضي الله عنهما", "رحمه الله"
SIGN = r"(?:ﷺ|رضي|عليه|عليها|عليهم|عليهما|رحم|قدس|حفظ|صلى|[\uFD40-\uFD4F])"
PRE = r"(?<![\w'’-])(?<!Abu )(?<!Abi )(?<!Banu )(?<!ibn )(?<!bint )(?<!bin )(?<!Surah )(?<!Imam )(?<!Shaykh )(?<!Sidi )(?<!Sayyid )(?<!Qadi )(?<!Hafiz )(?<!Mawlana )(?<!Sultan )(?<!Qur'an, )(?<!al-)(?<!son )"
PROPH = ["Adam", "Nuh", "Ibrahim", "Musa", "'Isa", "Isma'il", "Ishaq", "Ya'qub", "Yusuf", "Dawud", "Sulayman", "Ayyub", "Yunus", "Harun", "Zakariyya", "Yahya", "Idris", "Hud", "Salih", "Shu'ayb", "Lut", "Ilyas", "al-Yasa'", "Dhu al-Kifl", "Jibril", "Mika'il", "Israfil"]
SCH = ["Abu Hanifah", "Imam Malik", "Imam al-Shafi'i", "al-Shafi'i", "Imam Ahmad(?! Rida)", "Imam Ahmad Rida Khan", "Abu Yusuf", "al-Ghazali", "al-Nawawi", "al-Tahawi", "al-Quduri", "Ibn 'Abidin", "al-Shurunbulali", "al-Qushayri", "al-Sarakhsi", "al-Mawsili", "Ibn Kathir", "Ibn al-Qayyim"]
OTHER = r"(?!\s+(?:ibn|bin|al-|ﷺ|'?[A-Z]))"          # Ibrahim ibn Adham, Yusuf al-Nabhani and so on are other people
def quoted(t):                                            # which letters stand inside quotation marks
    q = [False] * len(t); on = False; one = False
    for i, c in enumerate(t):
        if c in "“": on = True
        elif c in "”": on = False
        elif c == '"': on = not on
        elif c == "'" and not on and re.match(r"(?:^|[\s(:])$", t[i-1:i] or " ") and re.match(r"[A-Z…]", t[i+1:i+2] or "") and not re.match(r"(?:Isa|A'ishah|Umar|Uthman|Ali|Abd|Umrah|Asr|Isha|Ulu|Aqid|Abidin|Illiyy|Ikrim|Uqb|Imran|Amr|Ad\b|Alim|Arsh|Awrah|Arafa|Ashura|Azra|Urwa|Ubad|Ubay|Iddah|Ushr|Ammar|Abbas|Id\b|Eid|Aqiq|Itban|Idda|Ibad|Amma|Ajwa|Umar)", t[i+1:]): one = True
        elif c == "'" and one and re.match(r"[\s.,;:)?!]|$", t[i+1:i+2]): one = False
        q[i] = on or one
    return q
def tag(t, rx, sign, first=False, group=None):
    out, last = [], 0; q = quoted(t); n = 0
    for m in re.finditer(rx, t):
        end = m.end(); p = re.match(r"['’]s\b", t[end:]); end += p.end() if p else 0; a = t[end:end+90]
        if q[m.start()] or re.match(rf"[\s,]*(?:\([^)]{{0,30}}\)\s*)?{SIGN}", a): n += re.match(rf"[\s,]*{SIGN}", a) is not None; continue
        if group and re.match(rf"(?:\s*(?:,|and|or|with|then|&|,\s*and)\s+(?:(?:his|and|the)\s+(?:son|brother|father|wife)\s+)?(?:{group})){{1,7}}[\s,]*{SIGN}", a): continue
        n += 1
        if first and n > 1: continue
        out.append(t[last:end] + " " + sign); last = end
    return "".join(out) + t[last:]
ALLP = "|".join(PROPH + ["Hawwa'", "al-Khidr", "Maryam"])
def fix(t, proph=True):
    if not re.search(r"[A-Za-z]{3}", t) or re.search(r"You (?:sent blessings|blessed)|you are to me as|You are to me as", t): return t
    for n in PROPH if proph else []:
        t = tag(t, PRE + n + OTHER + r"(?![\w-])(?!\s*\d+:)(?! \d)(?!, \d)", AS, group=ALLP)
    t = tag(t, r"(?<![\w'’-])(?<!ibn )(?<!Surah )(?<!al-Isra', )Maryam(?![\w-])(?!\s*\d+)(?! bint)(?!, the first)", ASF, group=ALLP)
    t = tag(t, r"(?<![\w'’-])(?<!Mufti )Ibn '(?:Abbas|Umar)(?![\w-])", RA2)
    t = tag(t, r"(?<![\w'’-])(?:Hafsah|'A'ishah|Khadijah|Umm Salamah)(?![\w-])(?!, (?:Zaynab|Umm|Hafsah))(?! bint)", RAF, group=r"Khadijah|'A'ishah|Fatimah|Hafsah|Sawdah|Zaynab|Umm \w+|Mariyah|Asma'")
    for n in SCH:
        t = tag(t, r"(?<![\w'’-])(?<!Mukhtasar )(?<!book of )(?<!named )(?<!little )(?<!call )" + n + r"(?![\w-])(?!, [A-Z][\w']+ al-)(?! ibn)(?! al-)(?! \d)", RH, first=True, group="|".join(x.replace("(?! Rida)", "") for x in SCH) + "|Muhammad|Muhammad ibn al-Hasan|Shah Wali Allah|his companions")
    return t
SKIP = {"src", "ref", "ar", "arp", "arsrc", "tr", "en", "book", "listen", "names", "lines", "id", "b", "k", "sub", "loc", "url", "credit", "cols", "g"}
CH = []; PR = [True]
# places a rule can't settle: two or more people share one sign, or the name belongs to somebody else
HAND = [("Imam Abu Hanifa and Abu Yusuf:", "Imam Abu Hanifah and Abu Yusuf رحمهما الله:"), ("Abu Hanifah and Muhammad.", "Abu Hanifah and Muhammad رحمهما الله."), ("al-Nawawi, Ibn 'Abidin and Shah Wali Allah, praised", "al-Nawawi, Ibn 'Abidin and Shah Wali Allah رحمهم الله, praised"),
  ("as Imam Abu Hanifah and his companions held", "as Imam Abu Hanifah and his companions رحمهم الله held"), ("what al-Rafi'i and al-Nawawi agree on", "what al-Rafi'i and al-Nawawi رحمهما الله agree on"), ("After him come Ibrahim, Musa, 'Isa and Nuh.", "After him ﷺ come Ibrahim, Musa, 'Isa and Nuh عليهم السلام."),
  ("Ibrahim and his son Isma'il raised its foundations", "Ibrahim and his son Isma'il عليهما السلام raised its foundations"), ("رضي الله عنها except Ibrahim, from Mariyah", "رضي الله عنها except Ibrahim رضي الله عنه, from Mariyah"), ("رضي الله عنها except Ibrahim, whose mother", "رضي الله عنها except Ibrahim رضي الله عنه, whose mother"),
  ("the mother of his children except Ibrahim.", "the mother of his ﷺ children except Ibrahim رضي الله عنه."), ("Ayyub said to them, \"Will you keep", "Ayyub رحمه الله said to them, \"Will you keep"), ("about Malik", "about Malik رحمه الله"), ("about Ahmad", "about Ahmad رحمه الله"), ("about Muhammad ibn al-Hasan, student", "about Muhammad ibn al-Hasan رحمه الله, student")]
def hand(t):
    for a, b in HAND:
        if a in t and b not in t: t = re.sub(re.escape(a) + (r"$" if a.startswith("about") and not a.endswith("student") else ""), lambda m: b, t)
    return t
def walk(o, key, f):
    if isinstance(o, dict):
        if f == "stories" and "person" in o: PR[0] = "عليه" in json.dumps(o["person"], ensure_ascii=False)
        verse = bool(o.get("q") and o.get("ar")) and "listen" in o
        return {k: (v if (k in SKIP and not (f == "prophets" and k == "b")) or (verse and k == "x") or (f == "prophets" and k == "n") or (f == "schools" and k == "q") else walk(v, k, f)) for k, v in o.items()}
    if isinstance(o, list):
        if o and isinstance(o[0], str) and re.fullmatch(r"\d+:[\d-]+", o[0]): return o           # a verse, with its translation
        return [walk(v, key, f) for v in o]
    if isinstance(o, str):
        n = o if f == "schools" and key == "said" and re.search(r"[.!?]$", o) else o if f == "family" and "newborn of Abu Musa" in o else fix(hand(o), f != "stories" or PR[0])
        if "رضي الله عنهم" in n and "uch as Khadijah" in n: n = o
        if "Seven: al-Qasim" in n: n = o
        if n != o: CH.append((f + ":" + key, o, n))
        return n
    return o
def answers(L): return [[r[0], *(walk(x, "a", "answers") if i < 2 else x for i, x in enumerate(r[1:]))] for r in L]
for f in ("learn", "stories", "prophets", "sunnahs", "guides", "schools", "family", "sports", "answers"):
    p = os.path.join(D, f + ".json"); o = json.load(open(p, encoding="utf-8")); raw = open(p, encoding="utf-8").read(); sep = (", ", ": ") if raw[1:40].count('": ') or raw[:60].count('": ') else (",", ":")
    n = answers(o) if f == "answers" else walk(o, "", f)
    if f == "schools":
        for L in n["scholars"].values():
            for x in L:
                if not re.search(SIGN, x[0]): x[0] += " رحمهما الله" if " and " in x[0] else " " + RH
    if WRITE and n != o: json.dump(n, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=sep)
if __name__ == "__main__":
    for w, a, b in CH:
        import difflib
        s = difflib.SequenceMatcher(None, a, b, autojunk=False); print(w, "|", " … ".join(b[max(0, j1-34):j2+16].replace("\n", " ") for op, i1, i2, j1, j2 in s.get_opcodes() if op != "equal"))
    print(len(CH), "changed", "(written)" if WRITE else "(not written)")
