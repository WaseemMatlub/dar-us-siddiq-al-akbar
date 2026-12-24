"""The books added on 24 December 2026: the main books of all four schools, more classical books of Tasawwuf, creed, Usul, Qur'an, Hadith and Seerah.
All are public-domain classical texts from OpenITI, vowelled by tools/harakat.py and checked by tools/fix_harakat.py.
  python3 tools/new_books.py import SRC [book ...]   bring vowelled texts into data/texts (chapter names cut to size, first words for chapters with no name)
  python3 tools/new_books.py list                    write their rows, counts and covers list into the app"""
import json, re, os, sys, glob, shutil
# id: (year, subject, title, Arabic title, author, author in Arabic, when, what it is, school)
B = {
 "safina": (1, "Fiqh", "Safīnat al-Najāh", "سَفِينَةُ النَّجَاةِ", "Shaykh Sālim ibn Sumayr al-Ḥaḍramī", "الشَّيْخُ سَالِمُ بْنُ سُمَيْرٍ الْحَضْرَمِيُّ", "d. 1271 AH", "The first book of Shafi'i fiqh: the basics of worship", "Shafi'i"),
 "abushuja": (1, "Fiqh", "Matn Abī Shujāʿ", "مَتْنُ أَبِي شُجَاعٍ", "Imam Abū Shujāʿ al-Aṣfahānī", "الْإِمَامُ أَبُو شُجَاعٍ الْأَصْفَهَانِيُّ", "d. 593 AH", "The whole of Shafi'i fiqh in a few pages", "Shafi'i"),
 "hadramiyya": (2, "Fiqh", "al-Muqaddimah al-Ḥaḍramiyyah", "الْمُقَدِّمَةُ الْحَضْرَمِيَّةُ", "Shaykh ʿAbdullāh Bā Faḍl al-Ḥaḍramī", "الشَّيْخُ عَبْدُ اللَّهِ بَافَضْلٍ الْحَضْرَمِيُّ", "d. 918 AH", "Shafi'i worship, clearly set out", "Shafi'i"),
 "fath_qarib": (2, "Fiqh", "Fatḥ al-Qarīb", "فَتْحُ الْقَرِيبِ الْمُجِيبِ", "Imam Ibn Qāsim al-Ghazzī", "الْإِمَامُ ابْنُ قَاسِمٍ الْغَزِّيُّ", "d. 918 AH", "The commentary on Matn Abi Shuja'", "Shafi'i"),
 "umdat_salik": (3, "Fiqh", "ʿUmdat al-Sālik", "عُمْدَةُ السَّالِكِ وَعُدَّةُ النَّاسِكِ", "Imam Ibn al-Naqīb al-Miṣrī", "الْإِمَامُ ابْنُ النَّقِيبِ الْمِصْرِيُّ", "d. 769 AH", "The Reliance of the Traveller: a full Shafi'i manual", "Shafi'i"),
 "muhadhdhab": (5, "Fiqh", "al-Muhadhdhab", "الْمُهَذَّبُ", "Imam Abū Isḥāq al-Shīrāzī", "الْإِمَامُ أَبُو إِسْحَاقَ الشِّيرَازِيُّ", "d. 476 AH", "Shafi'i fiqh with its proofs", "Shafi'i"),
 "umm_shafii": (6, "Fiqh", "al-Umm", "الْأُمُّ", "Imam al-Shāfiʿī", "الْإِمَامُ مُحَمَّدُ بْنُ إِدْرِيسَ الشَّافِعِيُّ", "d. 204 AH", "The Imam's own great book of fiqh", "Shafi'i"),
 "akhdari": (1, "Fiqh", "Mukhtaṣar al-Akhḍarī", "مُخْتَصَرُ الْأَخْضَرِيِّ", "Imam ʿAbd al-Raḥmān al-Akhḍarī", "الْإِمَامُ عَبْدُ الرَّحْمَنِ الْأَخْضَرِيُّ", "d. 983 AH", "The first book of Maliki fiqh: purity and Prayer", "Maliki"),
 "qawanin": (3, "Fiqh", "al-Qawānīn al-Fiqhiyyah", "الْقَوَانِينُ الْفِقْهِيَّةُ", "Imam Ibn Juzayy al-Kalbī", "الْإِمَامُ ابْنُ جُزَيٍّ الْكَلْبِيُّ", "d. 741 AH", "Maliki fiqh in order, beside the views of the other schools", "Maliki"),
 "khalil": (4, "Fiqh", "Mukhtaṣar Khalīl", "مُخْتَصَرُ خَلِيلٍ", "Imam Khalīl ibn Isḥāq al-Jundī", "الْإِمَامُ خَلِيلُ بْنُ إِسْحَاقَ الْجُنْدِيُّ", "d. 776 AH", "The manual that Maliki fatwas are given from", "Maliki"),
 "bidayat_mujtahid": (5, "Fiqh", "Bidāyat al-Mujtahid", "بِدَايَةُ الْمُجْتَهِدِ وَنِهَايَةُ الْمُقْتَصِدِ", "Imam Ibn Rushd", "الْإِمَامُ أَبُو الْوَلِيدِ ابْنُ رُشْدٍ", "d. 595 AH", "Where all the schools differ, and why", "Maliki"),
 "mudawwana": (6, "Fiqh", "al-Mudawwanah al-Kubrā", "الْمُدَوَّنَةُ الْكُبْرَى", "Imam Saḥnūn, from Imam Mālik", "الْإِمَامُ سَحْنُونُ عَنِ الْإِمَامِ مَالِكٍ", "d. 240 AH", "The rulings of Imam Malik, as his students handed them down", "Maliki"),
 "akhsar": (1, "Fiqh", "Akhṣar al-Mukhtaṣarāt", "أَخْصَرُ الْمُخْتَصَرَاتِ", "Imam Ibn Balbān al-Dimashqī", "الْإِمَامُ ابْنُ بَلْبَانَ الدِّمَشْقِيُّ", "d. 1083 AH", "The first book of Hanbali fiqh", "Hanbali"),
 "dalil_talib": (3, "Fiqh", "Dalīl al-Ṭālib", "دَلِيلُ الطَّالِبِ لِنَيْلِ الْمَطَالِبِ", "Shaykh Marʿī al-Karmī", "الشَّيْخُ مَرْعِيٌّ الْكَرْمِيُّ", "d. 1033 AH", "Hanbali fiqh, clear and in order", "Hanbali"),
 "zad_mustaqni": (4, "Fiqh", "Zād al-Mustaqniʿ", "زَادُ الْمُسْتَقْنِعِ", "Imam Sharaf al-Dīn al-Ḥajjāwī", "الْإِمَامُ شَرَفُ الدِّينِ الْحَجَّاوِيُّ", "d. 968 AH", "The main Hanbali manual", "Hanbali"),
 "khiraqi": (5, "Fiqh", "Mukhtaṣar al-Khiraqī", "مُخْتَصَرُ الْخِرَقِيِّ", "Imam Abū al-Qāsim al-Khiraqī", "الْإِمَامُ أَبُو الْقَاسِمِ الْخِرَقِيُّ", "d. 334 AH", "The first Hanbali manual ever written", "Hanbali"),
 "kafi": (5, "Fiqh", "al-Kāfī", "الْكَافِي فِي فِقْهِ الْإِمَامِ أَحْمَدَ", "Imam Ibn Qudāmah al-Maqdisī", "الْإِمَامُ مُوَفَّقُ الدِّينِ ابْنُ قُدَامَةَ", "d. 620 AH", "Hanbali fiqh with its proofs", "Hanbali"),
 "tuhfat_muluk": (2, "Fiqh", "Tuḥfat al-Mulūk", "تُحْفَةُ الْمُلُوكِ", "Imam Zayn al-Dīn al-Rāzī", "الْإِمَامُ زَيْنُ الدِّينِ الرَّازِيُّ", "d. 666 AH", "Hanafi worship, short and clear", ""),
 "lubab": (3, "Fiqh", "al-Lubāb fī Sharḥ al-Kitāb", "اللُّبَابُ فِي شَرْحِ الْكِتَابِ", "Shaykh ʿAbd al-Ghanī al-Maydānī", "الشَّيْخُ عَبْدُ الْغَنِيِّ الْمَيْدَانِيُّ", "d. 1298 AH", "The commentary on Mukhtasar al-Quduri", ""),
 "waraqat": (2, "Usul al-Fiqh", "al-Waraqāt", "الْوَرَقَاتُ", "Imam al-Ḥaramayn al-Juwaynī", "إِمَامُ الْحَرَمَيْنِ الْجُوَيْنِيُّ", "d. 478 AH", "The first book of Usul, in a few pages", ""),
 "mahalli_waraqat": (3, "Usul al-Fiqh", "Sharḥ al-Waraqāt", "شَرْحُ الْوَرَقَاتِ", "Imam Jalāl al-Dīn al-Maḥallī", "الْإِمَامُ جَلَالُ الدِّينِ الْمَحَلِّيُّ", "d. 864 AH", "The commentary on al-Waraqat", ""),
 "luma": (4, "Usul al-Fiqh", "al-Lumaʿ", "اللُّمَعُ فِي أُصُولِ الْفِقْهِ", "Imam Abū Isḥāq al-Shīrāzī", "الْإِمَامُ أَبُو إِسْحَاقَ الشِّيرَازِيُّ", "d. 476 AH", "Shafi'i Usul, step by step", ""),
 "rawda": (4, "Usul al-Fiqh", "Rawḍat al-Nāẓir", "رَوْضَةُ النَّاظِرِ وَجُنَّةُ الْمُنَاظِرِ", "Imam Ibn Qudāmah al-Maqdisī", "الْإِمَامُ مُوَفَّقُ الدِّينِ ابْنُ قُدَامَةَ", "d. 620 AH", "The main book of Hanbali Usul", ""),
 "risala_shafii": (5, "Usul al-Fiqh", "al-Risālah of Imam al-Shāfiʿī", "الرِّسَالَةُ", "Imam al-Shāfiʿī", "الْإِمَامُ مُحَمَّدُ بْنُ إِدْرِيسَ الشَّافِعِيُّ", "d. 204 AH", "The first book ever written on Usul", ""),
 "kashf_asrar": (6, "Usul al-Fiqh", "Kashf al-Asrār", "كَشْفُ الْأَسْرَارِ عَنْ أُصُولِ الْبَزْدَوِيِّ", "Imam ʿAlāʾ al-Dīn al-Bukhārī", "الْإِمَامُ عَلَاءُ الدِّينِ الْبُخَارِيُّ", "d. 730 AH", "The great work of Hanafi Usul, on al-Bazdawi", ""),
 "luma_ashari": (4, "Aqeedah", "al-Lumaʿ of Imam al-Ashʿarī", "اللُّمَعُ فِي الرَّدِّ عَلَى أَهْلِ الزَّيْغِ وَالْبِدَعِ", "Imam Abū al-Ḥasan al-Ashʿarī", "الْإِمَامُ أَبُو الْحَسَنِ الْأَشْعَرِيُّ", "d. 324 AH", "The Imam of the Ash'aris, in his own words", ""),
 "tawhid_maturidi": (6, "Aqeedah", "Kitāb al-Tawḥīd", "كِتَابُ التَّوْحِيدِ", "Imam Abū Manṣūr al-Māturīdī", "الْإِمَامُ أَبُو مَنْصُورٍ الْمَاتُرِيدِيُّ", "d. 333 AH", "The Imam of the Maturidis, in his own words", ""),
 "farq": (5, "Comparative Aqeedah", "al-Farq bayna al-Firaq", "الْفَرْقُ بَيْنَ الْفِرَقِ", "Imam ʿAbd al-Qāhir al-Baghdādī", "الْإِمَامُ عَبْدُ الْقَاهِرِ الْبَغْدَادِيُّ", "d. 429 AH", "The sects, and what Ahl al-Sunnah agree on", ""),
 "tabyin_kadhib": (5, "Comparative Aqeedah", "Tabyīn Kadhib al-Muftarī", "تَبْيِينُ كَذِبِ الْمُفْتَرِي", "Imam Ibn ʿAsākir", "الْإِمَامُ الْحَافِظُ ابْنُ عَسَاكِرَ", "d. 571 AH", "In defence of Imam al-Ash'ari, with the lives of his school", ""),
 "mawaqif": (6, "Aqeedah", "Sharḥ al-Mawāqif", "شَرْحُ الْمَوَاقِفِ", "Imam al-Sharīf al-Jurjānī", "الْإِمَامُ الشَّرِيفُ الْجُرْجَانِيُّ", "d. 816 AH", "The advanced book of creed, with every proof and reply", ""),
 "mustarshidin": (1, "Tasawwuf", "Risālat al-Mustarshidīn", "رِسَالَةُ الْمُسْتَرْشِدِينَ", "Imam al-Ḥārith al-Muḥāsibī", "الْإِمَامُ الْحَارِثُ الْمُحَاسِبِيُّ", "d. 243 AH", "Short advice for those who seek guidance", ""),
 "tabaqat_sufiyya": (3, "Tasawwuf", "Ṭabaqāt al-Ṣūfiyyah", "طَبَقَاتُ الصُّوفِيَّةِ", "Imam Abū ʿAbd al-Raḥmān al-Sulamī", "الْإِمَامُ أَبُو عَبْدِ الرَّحْمَنِ السُّلَمِيُّ", "d. 412 AH", "The lives and words of the early Sufi masters", ""),
 "qawaid_tasawwuf": (4, "Tasawwuf", "Qawāʿid al-Taṣawwuf", "قَوَاعِدُ التَّصَوُّفِ", "Imam Aḥmad Zarrūq", "الْإِمَامُ أَحْمَدُ زَرُّوقٌ الْفَاسِيُّ", "d. 899 AH", "The principles that keep Tasawwuf within the Shari'ah", ""),
 "manazil": (4, "Tasawwuf", "Manāzil al-Sāʾirīn", "مَنَازِلُ السَّائِرِينَ", "Shaykh al-Islām ʿAbdullāh al-Anṣārī", "شَيْخُ الْإِسْلَامِ عَبْدُ اللَّهِ الْأَنْصَارِيُّ", "d. 481 AH", "The hundred stations of those who travel to Allah", ""),
 "sirr_asrar": (3, "Tasawwuf", "Sirr al-Asrār", "سِرُّ الْأَسْرَارِ", "Shaykh ʿAbd al-Qādir al-Jīlānī قدس سره", "الشَّيْخُ عَبْدُ الْقَادِرِ الْجِيلَانِيُّ", "d. 561 AH", "The Secret of Secrets: the way to Allah, in twenty-four short chapters", ""),
 "mishkat_anwar": (4, "Tasawwuf", "Mishkāt al-Anwār", "مِشْكَاةُ الْأَنْوَارِ", "Imam al-Ghazālī", "الْإِمَامُ أَبُو حَامِدٍ الْغَزَالِيُّ", "d. 505 AH", "On the Verse of Light", ""),
 "awarif": (4, "Tasawwuf", "ʿAwārif al-Maʿārif", "عَوَارِفُ الْمَعَارِفِ", "Shaykh Shihāb al-Dīn al-Suhrawardī", "الشَّيْخُ شِهَابُ الدِّينِ السُّهْرَوَرْدِيُّ", "d. 632 AH", "The path of the Sufis: its manners, practices and states", ""),
 "durra": (5, "Tajweed", "al-Durrah al-Muḍiyyah", "الدُّرَّةُ الْمُضِيَّةُ", "Imam Ibn al-Jazarī", "الْإِمَامُ شَمْسُ الدِّينِ ابْنُ الْجَزَرِيِّ", "d. 833 AH", "The three readings that complete the ten, in verse", ""),
 "tayyiba": (6, "Tajweed", "Ṭayyibat al-Nashr", "طَيِّبَةُ النَّشْرِ فِي الْقِرَاءَاتِ الْعَشْرِ", "Imam Ibn al-Jazarī", "الْإِمَامُ شَمْسُ الدِّينِ ابْنُ الْجَزَرِيِّ", "d. 833 AH", "The ten readings of the Qur'an, in verse", ""),
 "itqan": (4, "Tafsir", "al-Itqān", "الْإِتْقَانُ فِي عُلُومِ الْقُرْآنِ", "Imam Jalāl al-Dīn al-Suyūṭī", "الْإِمَامُ جَلَالُ الدِّينِ السُّيُوطِيُّ", "d. 911 AH", "All the sciences of the Qur'an in one book", ""),
 "tadrib": (5, "Hadith", "Tadrīb al-Rāwī", "تَدْرِيبُ الرَّاوِي", "Imam Jalāl al-Dīn al-Suyūṭī", "الْإِمَامُ جَلَالُ الدِّينِ السُّيُوطِيُّ", "d. 911 AH", "The sciences of Hadith, in depth", ""),
 "ibnaqil": (5, "Arabic", "Sharḥ Ibn ʿAqīl", "شَرْحُ ابْنِ عَقِيلٍ عَلَى الْأَلْفِيَّةِ", "Imam Bahāʾ al-Dīn Ibn ʿAqīl", "الْإِمَامُ بَهَاءُ الدِّينِ ابْنُ عَقِيلٍ", "d. 769 AH", "The commentary on Alfiyyat Ibn Malik", ""),
 "khasais_kubra": (4, "Seerah", "al-Khaṣāʾiṣ al-Kubrā", "الْخَصَائِصُ الْكُبْرَى", "Imam Jalāl al-Dīn al-Suyūṭī", "الْإِمَامُ جَلَالُ الدِّينِ السُّيُوطِيُّ", "d. 911 AH", "The miracles and unique gifts of the Prophet ﷺ", ""),
 "mawahib": (5, "Seerah", "al-Mawāhib al-Ladunniyyah", "الْمَوَاهِبُ اللَّدُنِّيَّةُ بِالْمِنَحِ الْمُحَمَّدِيَّةِ", "Imam Aḥmad al-Qasṭallānī", "الْإِمَامُ أَحْمَدُ الْقَسْطَلَّانِيُّ", "d. 923 AH", "The life of the Prophet ﷺ, his ﷺ rank and what we owe him ﷺ", ""),
 "saadat_darayn": (5, "Seerah", "Saʿādat al-Dārayn", "سَعَادَةُ الدَّارَيْنِ فِي الصَّلَاةِ عَلَى سَيِّدِ الْكَوْنَيْنِ", "Shaykh Yūsuf al-Nabhānī", "الشَّيْخُ يُوسُفُ النَّبْهَانِيُّ", "d. 1350 AH", "On sending blessings on the Prophet ﷺ", ""),
}
FILE = {"umm": "umm_shafii"}                                                     # the name a text came with, where ours is another
MK = re.compile("[\u064b-\u0652\u0670]"); bare = lambda t: MK.sub("", t)
PLAINH = re.compile(r"^(فصل|باب|فرع|مسألة|تنبيه|فائدة|مطلب|تتمة|خاتمة|تنبيهات|فروع|قاعدة|ضابط|سؤال|جواب|بسم الله الرحمن الرحيم)$")
def cut(t, n):
    w = t.split(); r = " ".join(w[:n]); return re.sub(r"[\s،:؛.,\-«(\[{]+$", "", r) + ("…" if len(w) > n else "")
def put(src, b):
    f = FILE.get(b, b); D = json.load(open(f"{src}/{b}.json", encoding="utf-8")); D["id"] = f; k = D.get("split"); parts = {}
    if k:
        for g in glob.glob(f"{src}/{b}/*.json"): parts[int(os.path.basename(g)[:-5])] = json.load(open(g, encoding="utf-8"))
    for i, s in enumerate(D["sections"]):
        P = parts[i // k][i % k] if k else s; h = s["h"]; m = re.search(r"\s*\((\d+)/(\d+)\)$", h); h0 = h[:m.start()] if m else h
        if len(bare(h0)) > 78:                                                    # a sentence set as a heading: its first words name the chapter, the whole of it opens the text
            if not m or m[1] == "1": P["p"].insert(0, h0)
            h0 = cut(h0, 8); h = h0 + (m[0] if m else "")
        s["h"] = P["h"] = h
        if s.get("parent") and len(bare(s["parent"])) > 78: s["parent"] = cut(s["parent"], 8)
        if PLAINH.match(bare(h0).strip()) and P.get("p"): s["sn"] = cut(re.sub(r"^[\s\d\-–.،:]+", "", P["p"][0]), 7)
        if k: s["n"] = len(P["p"])
    os.makedirs("data/texts", exist_ok=True); json.dump(D, open(f"data/texts/{f}.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    if k:
        shutil.rmtree(f"data/texts/{f}", ignore_errors=True); os.makedirs(f"data/texts/{f}")
        for q, P in parts.items(): json.dump(P, open(f"data/texts/{f}/{q}.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f, len(D["sections"]), "chapters")
def rows():
    s = open("index.html", encoding="utf-8").read(); have = [b for b in B if os.path.exists(f"data/texts/{b}.json")]
    i = s.index("LIBRARY = ["); j = s.index("\n].map((", i); L = s[i:j]; new = ""
    for b in have:
        y, sub, t, ar, au, aua, when, what, sch = B[b]; row = "  " + json.dumps([y, "t_" + b, b, sub, t, ar, au, aua, when, what], ensure_ascii=False, separators=(",", ":")) + ",\n"
        L = re.sub(r"  \[\d,\"t_" + b + r"\",.*\],?\n", "", L + "\n").rstrip("\n"); new += row
    s = s[:i] + L.rstrip(",\n") + ",\n" + new.rstrip("\n") + s[j:]
    m = re.search(r"const META = (\{.*?\});", s); M = json.loads(m[1])
    for b in have:
        D = json.load(open(f"data/texts/{b}.json", encoding="utf-8")); M["texts"][b] = len(D["sections"]); M["textsEn"][b] = bool(any(x.get("en") for x in D["sections"]) or D.get("bilingual")); M["textsAudio"][b] = False; M.setdefault("kb", {}).pop(b, None); M["kb"].update({} if os.path.isdir(f"data/texts/{b}") else {b: max(1, os.path.getsize(f"data/texts/{b}.json") // 1024)})
    for f in glob.glob("data/lines/*.json"): M["lines"][os.path.basename(f)[:-5]] = len(json.load(open(f, encoding="utf-8")))
    s = s[:m.start(1)] + json.dumps(M, ensure_ascii=False) + s[m.end(1):]
    sch = {"t_risala_m": "Maliki", "t_minhaj": "Shafi'i", "t_umda": "Hanbali", **{"t_" + b: B[b][8] for b in have if B[b][8]}}
    s, n = re.subn(r"const FIQH_SCH = \{.*?\}, fiqhOf", lambda _: "const FIQH_SCH = " + json.dumps(sch, separators=(",", ":")) + ", fiqhOf", s); assert n == 1
    open("index.html", "w", encoding="utf-8").write(s)
    C = json.load(open("tools/covers/books.json", encoding="utf-8")); C = [c for c in C if c["id"][2:] not in B] + [{"id": "t_" + b, "ar": B[b][3], "au": B[b][5], "s": B[b][1], "y": B[b][0], "o": 1} for b in have]
    json.dump(C, open("tools/covers/books.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0); print(len(have), "books listed")
if __name__ == "__main__":
    if sys.argv[1] == "import":
        for b in sys.argv[3:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(sys.argv[2] + "/*.json")): put(sys.argv[2], b)
    else: rows()
