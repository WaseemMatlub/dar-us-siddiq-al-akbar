"""The noble parents of the Prophet: the lesson, the search answer, and the sign after their names.
Sources, all in the library: Ibn 'Abidin (Radd al-Muhtar 937 and 1626), al-Qurtubi (al-Tadhkirah 3), al-Qastallani (al-Mawahib 18), al-Suyuti (al-Khasa'is al-Kubra 231).
Safe to run again: it replaces the lesson and only shifts the numbered links once."""
import json, re, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = R + "/data/"
load = lambda f: json.load(open(D + f, encoding="utf-8"))
def save(f, x, like):
    s = open(D + f, encoding="utf-8").read(); tight = '": ' not in s[:4000]
    json.dump(x, open(D + f, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":") if tight else None)
M, F, P = "رضي الله عنه", "رضي الله عنها", "رضي الله عنهما"
Q = {(s["id"], v["id"]): v["text"] for s in json.load(open(R + "/tools/data/quran_uthmani.json", encoding="utf-8")) for v in s["verses"]}
v = Q[(17, 15)]; bare = lambda s: re.sub(r"[\u064b-\u065f\u0670\u0640\u06d6-\u06ed]", "", s); v = next(v[i:] for i in range(len(v)) if bare(v[i:]).startswith("وما كنا معذبين") and v[i] == "و").strip()
MUR, PAR, MAW, KH = "Ibn 'Abidin, Radd al-Muhtar, the chapter on apostasy", "Ibn 'Abidin, Radd al-Muhtar, on the parents of the Prophet ﷺ", "Al-Qastallani, al-Mawahib al-Ladunniyyah", "Al-Suyuti, al-Khasa'is al-Kubra"
r = lambda b, i, j: {"b": b, "i": i, "j": j}
LESSON = {
 "id": "aq_parents", "title": "The Noble Parents of the Prophet ﷺ", "about": f"What we believe about 'Abdullah {M} and Aminah {F}, and why.",
 "cards": [
  {"t": "Who they are", "x": f"His ﷺ father was 'Abdullah {M}, son of 'Abd al-Muttalib. His ﷺ mother was Aminah {F}, daughter of Wahb. His ﷺ father passed away before he ﷺ was born, and his ﷺ mother when he ﷺ was six.", "src": "al-Fusul fi Sirat al-Rasul, his birth, nursing and upbringing", "ref": {"b": "t_fusul", "i": 2}},
  {"t": "What we believe", "x": f"We believe that both of them are saved and in Paradise, so we say {P} after their names. Imam al-Suyuti رحمه الله wrote several works to prove it.", "src": KH + ", what no other Prophet was given", "ref": r("t_khasais_kubra", 231, 0)},
  {"t": "An honour for him ﷺ", "ar": "قَدْ أَكْرَمَهُ اللَّهُ تَعَالَى بِحَيَاةِ أَبَوَيْهِ لَهُ حَتَّى آمَنَا بِهِ", "x": "Ibn 'Abidin رحمه الله writes that Allah honoured our Prophet ﷺ by giving his ﷺ parents life again, until they believed in him ﷺ. He says that al-Qurtubi and others graded this Hadith sound. Other Hadith scholars did not accept its chain.", "src": MUR, "ref": r("t_radd", 1626, 2)},
  {"t": "They lived before the message", "ar": v, "x": "'We never punish until We have sent a Messenger.' They passed away long before he ﷺ was sent. The Imams of the Ash'aris and the Shafi'i jurists hold that whoever dies without the call reaching them is saved.", "src": "Qur'an, al-Isra' 17:15; " + MAW, "listen": [[17, 15, 15, "Listen"]], "ref": r("t_mawahib", 18, 3)},
  {"t": "Two Hadith you may hear", "x": "Two Hadith in Sahih Muslim seem to say otherwise. Al-Qurtubi and Ibn 'Abidin رحمهما الله answer that they came first: his ﷺ parents were given life again later, at the Farewell Pilgrimage. So the two do not clash.", "src": PAR, "ref": r("t_radd", 937, 5)},
  {"t": "Speak of them with adab", "ar": "لَا يَنْبَغِي ذِكْرُ هَذِهِ الْمَسْأَلَةِ إِلَّا مَعَ مَزِيدِ الْأَدَبِ", "x": "This should only be spoken of with the greatest adab. Ibn 'Abidin رحمه الله adds that we are not asked about it in the grave, and that it is better and safer to say nothing about them except good.", "src": PAR, "ref": r("t_radd", 937, 7)},
 ],
 "checks": [
  {"q": "Which Imam wrote several works to prove that the parents of the Prophet ﷺ are saved?", "a": "Imam al-Suyuti", "w": ["Imam al-Quduri", "Imam al-Bukhari", "Imam al-Shatibi"], "why": "He also counts it among the honours given to the Prophet ﷺ alone, in al-Khasa'is al-Kubra.", "src": KH, "ref": r("t_khasais_kubra", 231, 0)},
  {"q": "Ibn 'Abidin writes that Allah honoured the Prophet ﷺ through his ﷺ parents. How?", "a": "They were given life again and believed in him ﷺ", "w": ["They met him ﷺ in the heavens on the night of the Mi'raj", "An angel told them of him ﷺ before they passed away", "They lived to see the first revelation and believed"], "why": "It was after they had passed away, as a special honour for him ﷺ.", "src": MUR, "ref": r("t_radd", 1626, 2)},
  {"q": "They passed away before the message came. Which verse do the scholars bring here?", "a": "'We never punish until We have sent a Messenger'", "w": ["'Allah does not burden a soul beyond what it can bear'", "'Every soul will taste death, then to Us you will return'", "'Whoever does an atom's weight of good will see it'"], "why": "It is in Surat al-Isra', verse 15.", "src": MAW, "ref": r("t_mawahib", 18, 2)},
  {"q": "What does Ibn 'Abidin say about the two Hadith in Sahih Muslim?", "a": "They came before his ﷺ parents were given life again", "w": ["They are missing from the oldest copies of the book", "They were narrated by only one of the Companions", "They are about the parents of another Prophet"], "why": "Their being given life again was at the Farewell Pilgrimage, near the end of his ﷺ life.", "src": PAR, "ref": r("t_radd", 937, 5)},
  {"q": "Someone wants to argue about his ﷺ parents. What does Ibn 'Abidin advise?", "a": "Say nothing about them except good", "w": ["Answer him, because it is asked about in the grave", "Tell him that no scholar has written about it", "Send him to look for it in the history books"], "why": "He says it is not one of the matters we are asked about in the grave, and that guarding the tongue is better and safer.", "src": PAR, "ref": r("t_radd", 937, 7)},
 ],
 "more": [{"k": "order", "q": "Put these in order", "why": "Both of them passed away long before revelation began. They were given life again at the Farewell Pilgrimage.", "src": PAR, "ref": r("t_radd", 937, 5), "items": [f"His ﷺ father 'Abdullah {M} passes away", "The Prophet ﷺ is born", f"His ﷺ mother Aminah {F} passes away", "Revelation begins", "The Farewell Pilgrimage"]}],
}
L = load("learn.json"); U = L if isinstance(L, list) else L["units"]; aq = next(u for u in U if u["id"] == "aqeedah"); had = any(l["id"] == "aq_parents" for l in aq["lessons"])
aq["lessons"] = [l for l in aq["lessons"] if l["id"] != "aq_parents"]; AT = next(i for i, l in enumerate(aq["lessons"]) if l["id"] == "aq_nabi") + 1; aq["lessons"].insert(AT, LESSON)
def rep(o, pairs):   # exact words only, and only once each
    s = json.dumps(o, ensure_ascii=False)
    for a, b in pairs:
        if b in s: continue
        assert s.count(a) >= 1, a; s = s.replace(a, b)
    return json.loads(s)
L = rep(L, [("Muhammad ﷺ son of 'Abdullah is the last Prophet", f"Muhammad ﷺ son of 'Abdullah {M} is the last Prophet"),
  ("Muhammad ﷺ, son of 'Abdullah, son of 'Abd al-Muttalib, son of Hashim", f"Muhammad ﷺ, son of 'Abdullah {M}, son of 'Abd al-Muttalib, son of Hashim"),
  ("His ﷺ father died before he ﷺ was born. His ﷺ mother Aminah died when he ﷺ was six, his ﷺ grandfather 'Abd al-Muttalib when he ﷺ was eight; then", f"His ﷺ father {M} passed away before he ﷺ was born. His ﷺ mother Aminah {F} passed away when he ﷺ was six, and his ﷺ grandfather 'Abd al-Muttalib when he ﷺ was eight; then"),
  ("His ﷺ father died before his birth, his mother when he ﷺ was six and his grandfather when he ﷺ was eight.", f"His ﷺ father {M} passed away before his ﷺ birth, his ﷺ mother {F} when he ﷺ was six and his ﷺ grandfather when he ﷺ was eight."),
  ('"His ﷺ father dies"', f'"His ﷺ father {M} passes away"'), ('"His ﷺ mother Aminah dies"', f'"His ﷺ mother Aminah {F} passes away"'), ('"His ﷺ grandfather dies"', '"His ﷺ grandfather passes away"'),
  ("His ﷺ mother took him ﷺ to visit relatives in Madinah and died at al-Abwa' on the way back", f"His ﷺ mother {F} took him ﷺ to visit relatives in Madinah and passed away at al-Abwa' on the way back"),
  ("Where did his ﷺ mother, Aminah, pass away?", f"Where did his ﷺ mother, Aminah {F}, pass away?"), ("She died at al-Abwa' returning from Madinah.", "She passed away at al-Abwa', returning from Madinah."),
  ("See his ﷺ parents, all eleven", f"See his ﷺ parents {P}, all eleven")])
save("learn.json", L, None)
# links that count the lessons of this unit by number move on by one, once
if not had:
    for f in ("answers.json", "stories.json"):
        s = open(D + f, encoding="utf-8").read(); s = re.sub(r"aqeedah([:|])(\d+)", lambda m: f"aqeedah{m[1]}{int(m[2]) + (int(m[2]) >= AT)}", s); open(D + f, "w", encoding="utf-8").write(s)
A = load("answers.json")
A = rep(A, [("His ﷺ mother was Aminah bint Wahb, and his father was 'Abdullah ibn 'Abd al-Muttalib.", f"His ﷺ mother was Aminah bint Wahb {F}, and his ﷺ father was 'Abdullah ibn 'Abd al-Muttalib {M}."),
  ("His father died before he ﷺ was born, and his mother when he ﷺ was six.", "His ﷺ father passed away before he ﷺ was born, and his ﷺ mother when he ﷺ was six. We believe that both are in Paradise.")])
A = [a for a in A if a[0][0] != "are the prophet's parents in paradise"]
k = next(i for i, a in enumerate(A) if "who was the prophet's mother" in a[0])
A.insert(k + 1, [["are the prophet's parents in paradise", "are the prophet's parents in jannah", "were the prophet's parents muslim", "are the prophet's parents in hell", "is the prophet's mother in jannah", "is the prophet's father in jannah", "is the prophet's father in the fire", "did the prophet's parents believe in him", "are the parents of the prophet saved", "what do we believe about the prophet's parents"],
  "Yes. We believe that both his ﷺ parents are saved and in Paradise.", "Ibn 'Abidin writes that Allah honoured the Prophet ﷺ by giving them life again, until they believed in him ﷺ. They had also passed away before the message came, and Allah never punishes until He has sent a Messenger. We say nothing about them except good.", "Radd al-Muhtar, on the parents of the Prophet ﷺ", f"L:aqeedah:{AT}"])
save("answers.json", A, None)
# the flashcards on his life: the sign on every lady and man in the answers, so that it gives nothing away
C = load("decks/seerah1.json")
C = rep(C, [("'Abdullah ibn 'Abd al-Muttalib; he died before the Prophet ﷺ was born.", f"'Abdullah ibn 'Abd al-Muttalib {M}; he passed away before the Prophet ﷺ was born."), ("'Abdullah, who died when he ﷺ was six", f"'Abdullah {M}, who died when he ﷺ was six"), ("'Abdullah, who died before he ﷺ was born", f"'Abdullah {M}, who died before he ﷺ was born"),
  ('"b": "Aminah bint Wahb."', f'"b": "Aminah bint Wahb {F}."'), ('"wa": "Aminah bint Wahb"', f'"wa": "Aminah bint Wahb {F}"'), ('"wr": ["Fatimah bint Asad", "Halimah al-Sa\'diyyah", "Barakah, known as Umm Ayman"]', f'"wr": ["Fatimah bint Asad {F}", "Halimah al-Sa\'diyyah {F}", "Barakah {F}, known as Umm Ayman"]'),
  ('"b": "Halimah al-Sa\'diyyah of Banu Sa\'d."', f'"b": "Halimah al-Sa\'diyyah {F}, of Banu Sa\'d."'), ('"wr": ["Al-Shayma\' of Banu Sa\'d", "Fatimah bint Asad", "Umm Ayman"], "wa": "Halimah al-Sa\'diyyah"', f'"wr": ["Al-Shayma\' of Banu Sa\'d {F}", "Fatimah bint Asad {F}", "Umm Ayman {F}"], "wa": "Halimah al-Sa\'diyyah {F}"'),
  ("How old was the Prophet ﷺ when his mother died, and where did she die?", f"How old was the Prophet ﷺ when his ﷺ mother {F} passed away, and where was it?"), ("About six; she died at al-Abwa' on the way back from Madinah.", "About six; it was at al-Abwa', on the way back from Madinah."),
  ('"wr": ["About eight; she died in Makkah", "About four; she died in Madinah", "About ten; she died at Ta\'if"], "wa": "About six; she died at al-Abwa\'"', '"wr": ["About eight, in Makkah", "About four, in Madinah", "About ten, at Ta\'if"], "wa": "About six, at al-Abwa\'"'),
  ("Who took care of the Prophet ﷺ after his mother died?", f"Who took care of the Prophet ﷺ after his ﷺ mother {F} passed away?"), ("Halimah and her husband, then his ﷺ uncle al-Zubayr", f"Halimah {F} and her husband, then his ﷺ uncle al-Zubayr")])
save("decks/seerah1.json", C, None)
G = load("family.json"); G = rep(G, [('"Mother of the Prophet ﷺ"', f'"Mother of the Prophet ﷺ {F}"')]); save("family.json", G, None)
H = load("prophets.json")
H = rep(H, [("His mother Aminah saw a light come out from her that lit up the castles of al-Sham. His father had died before he was born, his mother died when he was six, and his grandfather when he was eight.", f"His ﷺ mother Aminah {F} saw a light come out from her that lit up the castles of al-Sham. His ﷺ father 'Abdullah {M} had passed away before he ﷺ was born, his ﷺ mother passed away when he ﷺ was six, and his ﷺ grandfather when he ﷺ was eight.")])
save("prophets.json", H, None)
print("lesson at", AT, "of", len(aq["lessons"]), "| first run" if not had else "| again")
