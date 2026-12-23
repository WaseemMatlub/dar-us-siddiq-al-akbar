#!/usr/bin/env python3
"""Acts of worship and Islamic terms are written with a capital letter everywhere people read them (Prayer, Wudu, Ruku', Sunnah...).
Runs over the text files in data/. Ids, links, the ways a question can be typed, transliteration and translated du'as are left alone.
Running it again changes nothing. release.py runs it before every release."""
import json, re, sys, pathlib
D = pathlib.Path(__file__).resolve().parent.parent / "data"
FILES = "learn guides answers schools stories prophets sunnahs duas salawat family dalail qaida".split()
TERMS = """ruku' sujud hayd nifas istihadah qunut tashahhud takbir tasbih salam adhan iqamah witr tahajjud tarawih istinja' miswak janabah kaffarah fidyah
imamah nisab sadaqah iftar suhur qada wajib fard sunnah makruh haram halal ihram tawaf sa'i sa'y talbiyah mawlid salawat dhikr du'a wudu ghusl tayammum zakat qurbani
udhiyah i'tikaf janazah jumu'ah qiblah qibla khushu' tawbah istighfar nafl fajr zuhr maghrib duha ishraq awwabin ta'awwudh riba shirk tawhid iman ihsan hadith
fiqh aqeedah tasawwuf tajweed seerah awliya wali mahr nikah talaq tariqah wird miqat khuffs surah tawassul istighathah jama'ah shahadah""".split()
WORD = re.compile(r"(?<![\w'’\-/#.$_ʿʾ:])(" + "|".join(sorted(map(re.escape, TERMS), key=len, reverse=True)) + r")(s?)(?![\w_=/])")
AYN = re.compile(r"(?<![\w\-/:])'(umrah|asr|isha'|iddah|awrah)(?![\w_])")
PRAYER = re.compile(r"(?<![\w'’\-/_:])prayer(s?)(?![\w_])")
# here "prayer" means a du'a, not the Salah
DUA = re.compile(r"a prayer of mercy|answer to the prayer of my father|hears all prayers|accept my prayer|answers? (?:my|his|her|your|their|our) prayer|last of our prayer|greetings, prayers|prayer of all creation|umble prayer|hears? (?:my|the|every) prayer|prayers? (?:is|was|were|are) answered|the prayer of (?:the oppressed|a|his|her|my|the one|Yunus|Zakariyya|Nuh|Musa)")
SKIP = set("tr listen id b ar arp ref img art k view color group kid pic go who sex themes links arsrc say arn person col".split())
up = lambda w: w[0].upper() + w[1:]

def fix(s, key):
    if re.fullmatch(r"[\w./\-|]+", s) or re.match(r"[A-Z]{1,3}:\S+$", s): return s   # an id, a file or a link
    s = AYN.sub(lambda m: "'" + up(m.group(1)), s)
    s = WORD.sub(lambda m: up(m.group(1)) + m.group(2), s)
    if key == "en": return s
    keep = [(m.start(), m.end()) for m in DUA.finditer(s)]
    return PRAYER.sub(lambda m: m.group(0) if any(a <= m.start() < b for a, b in keep) else "Prayer" + m.group(1), s)

def walk(o, key, f, path):
    if isinstance(o, dict): return {q: (v if q in SKIP and not (q == "b" and f == "prophets") else walk(v, q, f, path + (q,))) for q, v in o.items()}
    if isinstance(o, list): return [walk(v, key, f, path + (i,)) for i, v in enumerate(o)]
    if not isinstance(o, str): return o
    if f == "answers" and len(path) >= 3: return o   # the ways a question can be typed
    if f == "prophets" and "a" in path: return o     # drawings
    return fix(o, key)

def run():
    n = 0
    for f in FILES:
        p = D / (f + ".json"); raw = p.read_text(encoding="utf-8"); d = json.loads(raw)
        sep = (",", ":") if '": ' not in raw[:3000] else (", ", ": ")
        tail = "\n" if raw.endswith("\n") else ""
        assert json.dumps(d, ensure_ascii=False, separators=sep) + tail == raw, f"{f}: the file is not in its usual shape"
        out = json.dumps(walk(d, None, f, ()), ensure_ascii=False, separators=sep) + tail
        if out != raw: p.write_text(out, encoding="utf-8"); n += 1
    return n

if __name__ == "__main__": print("files changed:", run())
