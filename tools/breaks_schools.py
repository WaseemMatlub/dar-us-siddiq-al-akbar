"""'Does it break it?' for the Shafi'i, Maliki and Hanbali schools: data/breaks.json.
Each line: (what happened, 0 no / 1 yes / 2 put it right / 3 it depends, note, "book|section|paragraph" or ""). Every place is checked to exist.
Run from the top folder: python3 tools/breaks_schools.py"""
import json, os
INH = ("An asthma inhaler", 1, "Make up the day. If you need it, use it.", ""); SMK = ("Smoking, or inhaling smoke on purpose", 1, "Make up the day.", "")
INJ = ("An injection", 0, "This is the view of most scholars today.", ""); BKB = ("Talking badly about somebody", 0, "But it takes away the reward of the fast.", ""); HAY = lambda r: ("Hayd starting", 1, "Make up the day later.", r)
REL = "Marital relations"; RAM = "In Ramadan: make up the day, and the Kaffarah is due too."; PEB = "Swallowing something that is not food, like a small stone"; FOR = "Eating or drinking, having forgotten"; PUR = "Eating or drinking on purpose"
S = {
 "s": {"src": "Shafi'i school, from Safinat al-Najah, Matn Abi Shuja', 'Umdat al-Salik and Minhaj al-Talibin.",
  "wudu": ("s_breaks", [("Urine, stool or wind", 1, "", "safina|12|0"), ("Madhy or wadi", 1, "Wash it off and make Wudu. You don't need Ghusl.", "safina|12|0"), ("Sleeping lying down or leaning", 1, "", "safina|12|1"), ("Dozing while sitting firmly on the ground", 0, "", "safina|12|1"), ("Fainting", 1, "", "safina|12|1"),
   ("Touching the skin of your husband or wife", 1, "The Wudu of both breaks. So does the touch of any grown man and woman who aren't Mahram.", "safina|12|2"), ("Touching a Mahram, such as your mother or your brother", 0, "", "safina|12|2"), ("Touching through clothes", 0, "", "safina|12|2"),
   ("Touching a private part", 1, "With the palm or the inside of the fingers.", "safina|12|3"), ("Blood from a cut", 0, "Wash it off.", "umdat_salik|6|8"), ("Vomiting", 0, "Wash your mouth.", "umdat_salik|6|8"), ("Laughing aloud in the Prayer", 0, "It breaks the Prayer, not the Wudu.", "umdat_salik|6|8"),
   ("Eating or drinking", 0, "", "umdat_salik|6|8"), ("Crying", 0, "", ""), ("Cutting your nails or hair", 0, "", ""), ("Taking off Khuffs you wiped over", 2, "Wash your feet. The rest of your Wudu stays.", "umdat_salik|5|17")]),
  "fast": ("s_sawm2", [(FOR, 0, "Stop as soon as you remember, and carry on fasting.", "safina|57|0"), (PUR, 1, "Make up the day and repent. There is no Kaffarah for this in the Shafi'i school.", "safina|54|1"), (REL, 1, RAM, "abushuja|43|0"),
   ("Water slipping down while you rinse your mouth", 3, "If you rinsed gently, no. If you rinsed hard, yes: make up the day.", "minhaj|30|2"), (PEB, 1, "Make up the day.", "minhaj|30|2"), INH, SMK, ("Dust or a fly going in by itself", 0, "", "minhaj|30|2"), ("Vomiting without meaning to", 0, "", "minhaj|30|2"), ("Making yourself vomit", 1, "Make up the day.", "minhaj|30|2"),
   ("Swallowing your own saliva", 0, "", "minhaj|30|2"), ("Miswak", 0, "It is Makruh after midday.", "umdat_salik|45|30"), ("Kohl or eye drops", 0, "Even if you taste it.", "minhaj|30|2"), ("Ear drops", 1, "Make up the day.", "minhaj|30|2"), ("Nose drops that go inside", 1, "Make up the day.", "minhaj|30|2"),
   ("Cupping (Hijamah)", 0, "It is better to leave it.", "minhaj|30|3"), ("A blood test", 0, "", "minhaj|30|3"), INJ, ("Waking up and needing Ghusl", 0, "Make Ghusl in time to pray Fajr.", ""), BKB, HAY("abushuja|43|0")]),
  "prayer": ("s_spoil", [("Speaking on purpose", 1, "Even two letters, or one that has a meaning.", "safina|39|0"), ("A few words, having forgotten", 0, "", "minhaj|11|2"), ("Eating or drinking, even a little", 1, "Unless you forgot and it was very little.", "minhaj|11|2"), ("Laughing aloud", 1, "", "abushuja|20|0"), ("Smiling", 0, "", ""), ("Losing your Wudu", 1, "", "safina|39|0"),
   ("Three big movements in a row", 1, "Even if you forgot.", "safina|39|1"), ("One or two movements", 0, "", "minhaj|11|2"), ("Scratching, or moving your fingers", 0, "", "minhaj|11|2"), ("Turning the chest from the Qiblah", 1, "", "safina|39|0"), ("Looking around with your eyes", 0, "It is Makruh without a need.", "minhaj|11|2"),
   ("Crying or moaning", 3, "It breaks the Prayer if two letters come out.", "minhaj|11|2"), ("Someone walking in front of you", 0, "The sin is on the one who walks past.", "minhaj|11|2"), ("Forgetting the first Tashahhud", 2, "Carry on, and make two Sujuds before the Salam.", "abushuja|22|0"),
   ("Forgetting a Sujud or the Ruku'", 2, "Go back and do it, then make two Sujuds before the Salam.", "abushuja|22|0"), ("Your covering slipping", 3, "Not if you put it right at once.", "safina|39|0"), ("Yawning", 0, "Hold it back if you can. If you can't, cover your mouth.", "umdat_salik|22|19")])},
 "m": {"src": "Maliki school, from Mukhtasar al-Akhdari, the Risalah, al-Qawanin al-Fiqhiyyah and Mukhtasar Khalil.",
  "wudu": ("m_breaks", [("Urine, stool or wind", 1, "", "akhdari|4|0"), ("Madhy or wadi", 1, "For Madhy, wash the whole private part and make Wudu. You don't need Ghusl.", "akhdari|4|3"), ("Heavy sleep", 1, "", "akhdari|4|1"), ("A light nap", 0, "", "akhdari|4|1"), ("Fainting", 1, "", "akhdari|4|1"),
   ("Touching your husband or wife", 3, "Only if you wanted pleasure or felt it.", "akhdari|4|1"), ("A man touching his private part", 1, "With the palm or the inside of the fingers.", "akhdari|4|1"), ("Not being sure whether it broke", 1, "Make Wudu again. If you doubt all the time, pay no attention.", "akhdari|4|2"),
   ("Blood from a cut", 0, "Wash it off.", "qawanin|17|1"), ("Vomiting", 0, "", "qawanin|17|1"), ("Laughing aloud in the Prayer", 0, "It breaks the Prayer, not the Wudu.", "qawanin|17|1"), ("Eating or drinking", 0, "", "qawanin|17|1"), ("Crying", 0, "", ""), ("Cutting your nails or hair", 0, "", ""), ("Taking off Khuffs you wiped over", 2, "Wash your feet at once.", "khalil|11|0")]),
  "fast": ("m_sawm2", [(FOR, 1, "In Ramadan: keep from food for the rest of the day, and make up one day. There is no sin. In a voluntary fast, carry on.", "risala_maliki|23|1"), (PUR, 1, RAM, "risala_maliki|23|2"), (REL, 1, RAM, "risala_maliki|23|2"),
   ("Water slipping down while you rinse your mouth", 1, "Make up the day. No Kaffarah.", "qawanin|79|0"), (PEB, 1, "Make up the day.", "qawanin|79|0"), INH, SMK, ("Dust or a fly going in by itself", 0, "", "qawanin|79|0"), ("Vomiting without meaning to", 0, "", "risala_maliki|23|0"), ("Making yourself vomit", 1, "Make up the day.", "risala_maliki|23|0"),
   ("Swallowing your own saliva", 0, "", ""), ("Miswak", 0, "At any time of the day, as long as nothing comes off it.", "qawanin|79|0"), ("Kohl or eye drops", 3, "Only if it reaches your throat. Then make up the day.", "qawanin|79|0"), ("Cupping (Hijamah)", 0, "It is Makruh for someone who is ill.", "khalil|50|0"), ("A blood test", 0, "", ""), INJ,
   ("Waking up and needing Ghusl", 0, "Make Ghusl in time to pray Fajr.", "khalil|50|2"), BKB, HAY("risala_maliki|23|1")]),
  "prayer": ("m_spoil", [("Speaking on purpose", 1, "Unless it is a few words to put the Prayer right.", "qawanin|31|3"), ("Eating or drinking", 1, "", "qawanin|31|3"), ("Laughing aloud", 1, "On purpose or not.", "akhdari|15|4"), ("Smiling", 0, "", "akhdari|15|6"), ("Crying from awe of Allah", 0, "", "akhdari|15|6"),
   ("Blowing", 3, "On purpose it breaks the Prayer. If you forgot, make two Sujuds after the Salam.", "akhdari|15|8"), ("Losing your Wudu", 1, "", "qawanin|31|3"), ("A lot of movement", 1, "", "qawanin|31|3"), ("A sign with the hand or head", 0, "", "akhdari|15|1"), ("Turning your back to the Qiblah", 1, "", "akhdari|15|10"), ("Looking around with your eyes", 0, "On purpose it is Makruh.", "akhdari|15|10"),
   ("Saying al-hamdu lillah when you sneeze", 0, "It is better not to.", "akhdari|15|8"), ("Sending Salawat when you hear his ﷺ name", 0, "", "akhdari|15|0"), ("Falling into a deep sleep", 1, "Make Wudu and pray again.", "akhdari|15|12"), ("Someone walking in front of you", 0, "You may hold him back.", "akhdari|15|16"),
   ("Yawning", 0, "Cover your mouth.", "akhdari|15|9"), ("Forgetting the first sitting", 2, "Carry on, and make two Sujuds before the Salam.", "akhdari|15|7"), ("Forgetting the Ruku' or a Sujud", 2, "Go back and do it, then make two Sujuds after the Salam.", "akhdari|17|0")])},
 "b": {"src": "Hanbali school, from Akhsar al-Mukhtasarat and Zad al-Mustaqni'.",
  "wudu": ("b_breaks", [("Urine, stool or wind", 1, "", "akhsar|8|0"), ("Madhy or wadi", 1, "Wash it off and make Wudu. You don't need Ghusl.", "akhsar|8|0"), ("A lot of blood or vomit", 1, "", "akhsar|8|0"), ("A little blood", 0, "", "akhsar|8|0"), ("Sleeping", 1, "", "akhsar|8|0"), ("A short nap while sitting or standing", 0, "", "akhsar|8|0"), ("Fainting", 1, "", "akhsar|8|0"),
   ("Touching a private part with the hand", 1, "With nothing between.", "akhsar|8|0"), ("Touching your husband or wife", 3, "Only with desire. Then the Wudu of the one who touched breaks.", "akhsar|8|0"), ("Eating camel meat", 1, "", "akhsar|8|0"), ("Eating other food", 0, "", "akhsar|8|0"), ("Washing someone who has died", 1, "", "akhsar|8|0"),
   ("Not being sure whether it broke", 0, "Stay with what you are sure of.", "akhsar|8|1"), ("Laughing aloud in the Prayer", 0, "It breaks the Prayer, not the Wudu.", ""), ("Crying", 0, "", ""), ("Cutting your nails or hair", 0, "", ""), ("Taking off Khuffs you wiped over", 1, "Make Wudu again.", "akhsar|7|2")]),
  "fast": ("b_sawm2", [(FOR, 0, "Stop as soon as you remember, and carry on fasting.", "akhsar|35|0"), (PUR, 1, "Make up the day and repent. There is no Kaffarah for this in the Hanbali school.", "akhsar|35|0"), (REL, 1, RAM, "akhsar|35|1"), ("Water slipping down while you rinse your mouth", 0, "Even if you rinsed hard.", "akhsar|35|0"), (PEB, 1, "Make up the day.", "akhsar|35|0"),
   INH, SMK, ("Dust or a fly going in by itself", 0, "", "zad_mustaqni|55|0"), ("Vomiting without meaning to", 0, "", "akhsar|35|0"), ("Making yourself vomit", 1, "Make up the day.", "akhsar|35|0"), ("Swallowing your own saliva", 0, "", ""), ("Miswak", 0, "It is Makruh after midday.", "akhsar|5|0"),
   ("Kohl or eye drops", 3, "Only if it reaches your throat. Then make up the day.", "zad_mustaqni|55|0"), ("Cupping (Hijamah)", 1, "For the one who does it and the one it is done to.", "akhsar|35|0"), ("A blood test", 0, "A small sample is not cupping.", ""), INJ, ("Waking up and needing Ghusl", 0, "Make Ghusl in time to pray Fajr.", ""), BKB, HAY("akhsar|35|3")]),
  "prayer": ("b_spoil", [("Speaking, even by mistake", 1, "", "zad_mustaqni|17|3"), ("Eating or drinking on purpose", 1, "", "zad_mustaqni|17|2"), ("A little food or drink, having forgotten", 0, "", "zad_mustaqni|17|2"), ("Laughing aloud", 1, "", "akhsar|17|2"), ("Smiling", 0, "", ""), ("Losing your Wudu", 1, "", "akhsar|17|2"),
   ("A lot of movement", 1, "Even if you forgot.", "zad_mustaqni|17|2"), ("A small movement", 0, "", "zad_mustaqni|17|2"), ("Turning from the Qiblah", 1, "", "akhsar|15|0"), ("Crying out of fear of Allah", 0, "", "akhsar|17|2"), ("Sobbing for any other reason", 3, "It breaks the Prayer if two letters come out.", "akhsar|17|2"), ("Blowing", 3, "It breaks the Prayer if two letters come out.", "akhsar|17|2"),
   ("Someone walking in front of you", 0, "Only a black dog walking past breaks it.", "zad_mustaqni|15|4"), ("Forgetting the first Tashahhud", 2, "Go back if you haven't begun to recite. If you have, carry on. Make two Sujuds before the Salam.", "akhsar|17|3"),
   ("Forgetting the Ruku' or a Sujud", 2, "Go back to it, unless you have begun to recite in the next Rak'ah. Then that Rak'ah takes its place.", "akhsar|17|3")])}}
if __name__ == "__main__":
    T = {}; bad = 0; ids = {l["id"] for k in "smb" for l in json.load(open(f"data/learn_{k}.json", encoding="utf-8"))["fiqh"]["lessons"]}; BK = {}
    import re
    for m in re.finditer(r'\[\d,"(t_[a-z_0-9]+)","([a-z_0-9]+)"', open("index.html", encoding="utf-8").read()): BK[m[2]] = m[1]
    out = {}
    for k, v in S.items():
        o = out[k] = {"src": v["src"]}
        for part, t in (("wudu", "Wudu"), ("fast", "The Fast"), ("prayer", "The Prayer")):
            l, L = v[part]; assert l in ids, l; rows = []
            for x, y, n, r in L:
                row = [x, y]
                if n or r: row.append(n)
                if r:
                    b, i, j = r.split("|")
                    if b not in T: T[b] = json.load(open(f"data/texts/{b}.json", encoding="utf-8"))
                    sec = T[b]["sections"][int(i)]; ok = int(j) < (len(sec["p"]) if sec.get("p") else sec.get("n", 0)); bad += not ok
                    if not ok: print("no such place", r)
                    row.append(f"{BK[b]}|{i}|{j}")
                rows.append(row)
            o[part] = {"t": t, "l": l, "i": rows}
    json.dump(out, open("data/breaks.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); print({k: [len(v[p]["i"]) for p in ("wudu", "fast", "prayer")] for k, v in out.items()}, "bad", bad, os.path.getsize("data/breaks.json"))
