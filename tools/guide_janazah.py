"""The funeral guides (Hanafi): last moments, washing, shrouding, the Janazah Prayer, burial and after.
Rulings from Nur al-Idah, Maraqi al-Falah, Mukhtasar al-Quduri and Radd al-Muhtar; du'as from the hadith collections and
al-Nawawi's al-Adhkar. Every step carries `ref`, the place in the app's own library (t_book|section|paragraph).
Adds the guides to data/guides.json and the four schools' differences to data/schools.json. Safe to run again."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "..", "data")
NI, RM, MF, QD, AD = "Nur al-Idah", "Radd al-Muhtar", "Maraqi al-Falah", "Mukhtasar al-Quduri", "al-Nawawi, al-Adhkar"
G = json.load(open(os.path.join(D, "guides.json")))
salah = next(g for g in G if g["id"] == "salah")
def found(word):
    for s in salah["steps"]:
        for x in s.get("says", []):
            if word in x["label"].lower(): return x
    raise SystemExit("not found: " + word)
def say(label, ar, tr, en, src): return {"label": label, "ar": ar, "tr": tr, "en": en, "src": src}
def S(t, do, src, ref, rule=None, says=(), note=None, more=None):
    d = {"t": t, "do": do, "src": src, "ref": ref}
    if rule: d["rule"] = rule
    if says: d["says"] = list(says)
    if note: d["note"] = note
    if more: d["more"] = more
    return d

# ---------------------------------------------------------------- the words
INNA = say("When you hear the news", "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
    "Inna lillahi wa inna ilayhi raji'un. Allahumma ajurni fi musibati, wa akhlif li khayran minha.",
    "To Allah we belong, and to Him we return. O Allah, reward me in my loss, and give me something better after it.", "Qur'an 2:156; Sahih Muslim (918), from Umm Salamah رضي الله عنها")
SHAHADAH = say("Say it softly, near them", "لَا إِلَهَ إِلَّا اللَّهُ، مُحَمَّدٌ رَسُولُ اللَّهِ", "La ilaha illa Allah, Muhammadun rasulullah.",
    "There is no god but Allah, Muhammad is the Messenger of Allah.", "Sahih Muslim (916); Radd al-Muhtar, prompting the dying person")
EYES = say("While closing the eyes", "بِسْمِ اللَّهِ وَعَلَى مِلَّةِ رَسُولِ اللَّهِ، اللَّهُمَّ يَسِّرْ عَلَيْهِ أَمْرَهُ، وَسَهِّلْ عَلَيْهِ مَا بَعْدَهُ، وَأَسْعِدْهُ بِلِقَائِكَ، وَاجْعَلْ مَا خَرَجَ إِلَيْهِ خَيْرًا مِمَّا خَرَجَ عَنْهُ",
    "Bismillahi wa 'ala millati rasulillah. Allahumma yassir 'alayhi amrah, wa sahhil 'alayhi ma ba'dah, wa as'idhu bi-liqa'ik, wa ij'al ma kharaja ilayhi khayran mimma kharaja 'anh.",
    "In the name of Allah and upon the way of the Messenger of Allah. O Allah, make his affair easy for him, make what comes after easy for him, gladden him with meeting You, and make what he has gone to better than what he has left.",
    f"{NI} and {RM}")
SHORT = say("If you don't know the others yet", "اللَّهُمَّ اغْفِرْ لَنَا وَلِوَالِدَيْنَا وَلَهُ، وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
    "Allahumma ighfir lana wa li-walidayna wa lah, wa lil-mu'minina wa al-mu'minat.",
    "O Allah, forgive us, our parents and him, and the believing men and women.", f"{RM}: for whoever hasn't learned the reported Du'as")
HAYY = say("The well-known Du'a, for a man or a woman", "اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ",
    "Allahumma ighfir li-hayyina wa mayyitina, wa shahidina wa gha'ibina, wa saghirina wa kabirina, wa dhakarina wa unthana. Allahumma man ahyaytahu minna fa-ahyihi 'ala al-islam, wa man tawaffaytahu minna fa-tawaffahu 'ala al-iman.",
    "O Allah, forgive our living and our dead, those of us present and absent, our young and old, our men and women. O Allah, whoever of us You keep alive, keep alive upon Islam; and whoever of us You take, take upon faith.",
    f"Jami' al-Tirmidhi (1024), Sunan Ibn Majah (1498); {RM}")
AWF_M = say("From the Prophet ﷺ, for a man", "اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ، وَزَوْجًا خَيْرًا مِنْ زَوْجِهِ، وَأَدْخِلْهُ الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ",
    "Allahumma ighfir lahu warhamhu, wa 'afihi wa'fu 'anhu, wa akrim nuzulahu, wa wassi' mudkhalahu, waghsilhu bil-ma'i wa al-thalji wa al-barad, wa naqqihi min al-khataya kama yunaqqa al-thawbu al-abyadu min al-danas, wa abdilhu daran khayran min darih, wa ahlan khayran min ahlih, wa zawjan khayran min zawjih, wa adkhilhu al-jannah, wa a'idhhu min 'adhabi al-qabri wa 'adhabi al-nar.",
    "O Allah, forgive him and have mercy on him, give him well-being and pardon him. Honour his place of rest and widen his entrance. Wash him with water, snow and hail, and cleanse him of sins as a white cloth is cleansed of dirt. Give him a home better than his home, a family better than his family and a spouse better than his spouse. Admit him to the Garden, and protect him from the punishment of the grave and the punishment of the Fire.",
    f"Sahih Muslim (963), from 'Awf ibn Malik رضي الله عنه; {NI}")
AWF_F = say("The same, for a woman", "اللَّهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا، وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مُدْخَلَهَا، وَاغْسِلْهَا بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهَا مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، وَأَبْدِلْهَا دَارًا خَيْرًا مِنْ دَارِهَا، وَأَهْلًا خَيْرًا مِنْ أَهْلِهَا، وَأَدْخِلْهَا الْجَنَّةَ، وَأَعِذْهَا مِنْ عَذَابِ الْقَبْرِ وَعَذَابِ النَّارِ",
    "Allahumma ighfir laha warhamha, wa 'afiha wa'fu 'anha, wa akrim nuzulaha, wa wassi' mudkhalaha, waghsilha bil-ma'i wa al-thalji wa al-barad, wa naqqiha min al-khataya kama yunaqqa al-thawbu al-abyadu min al-danas, wa abdilha daran khayran min dariha, wa ahlan khayran min ahliha, wa adkhilha al-jannah, wa a'idhha min 'adhabi al-qabri wa 'adhabi al-nar.",
    "O Allah, forgive her and have mercy on her, give her well-being and pardon her. Honour her place of rest and widen her entrance. Wash her with water, snow and hail, and cleanse her of sins as a white cloth is cleansed of dirt. Give her a home better than her home and a family better than her family. Admit her to the Garden, and protect her from the punishment of the grave and the punishment of the Fire.",
    "Sahih Muslim (963), with the wording changed for a woman")
BOY = say("For a young boy", "اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا، وَاجْعَلْهُ لَنَا أَجْرًا وَذُخْرًا، وَاجْعَلْهُ لَنَا شَافِعًا مُشَفَّعًا",
    "Allahumma ij'alhu lana farata, waj'alhu lana ajran wa dhukhra, waj'alhu lana shafi'an mushaffa'a.",
    "O Allah, let him go ahead of us to prepare for us, let him be a reward and a treasure for us, and let him plead for us and be answered.", NI)
GIRL = say("For a young girl", "اللَّهُمَّ اجْعَلْهَا لَنَا فَرَطًا، وَاجْعَلْهَا لَنَا أَجْرًا وَذُخْرًا، وَاجْعَلْهَا لَنَا شَافِعَةً مُشَفَّعَةً",
    "Allahumma ij'alha lana farata, waj'alha lana ajran wa dhukhra, waj'alha lana shafi'atan mushaffa'ah.",
    "O Allah, let her go ahead of us to prepare for us, let her be a reward and a treasure for us, and let her plead for us and be answered.", f"{NI}, with the wording changed for a girl")
THANA = say("The opening praise", "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَجَلَّ ثَنَاؤُكَ، وَلَا إِلَهَ غَيْرُكَ",
    "Subhanaka Allahumma wa bihamdik, wa tabaraka ismuk, wa ta'ala jadduk, wa jalla thana'uk, wa la ilaha ghayruk.",
    "Glory and praise be to You, O Allah. Blessed is Your name, exalted is Your majesty, great is Your praise, and there is no god but You.",
    f"{NI}; the words 'wa jalla thana'uk' are said in Janazah: {RM}")
LOWER = say("The one placing them in the grave says", "بِسْمِ اللَّهِ، وَعَلَى مِلَّةِ رَسُولِ اللَّهِ", "Bismillah, wa 'ala millati rasulillah.",
    "In the name of Allah, and upon the way of the Messenger of Allah.", f"Jami' al-Tirmidhi (1046); {NI}")
SOIL1 = say("With the first handful", "مِنْهَا خَلَقْنَاكُمْ", "Minha khalaqnakum", "From it We created you", f"Qur'an 20:55; {RM}; {AD}")
SOIL2 = say("With the second handful", "وَفِيهَا نُعِيدُكُمْ", "Wa fiha nu'idukum", "and into it We return you", "Qur'an 20:55")
SOIL3 = say("With the third handful", "وَمِنْهَا نُخْرِجُكُمْ تَارَةً أُخْرَى", "Wa minha nukhrijukum taratan ukhra", "and from it We bring you out once more.", "Qur'an 20:55")
FIRM = say("The Prophet ﷺ would stand by the grave and say", "اسْتَغْفِرُوا لِأَخِيكُمْ، وَسَلُوا لَهُ التَّثْبِيتَ، فَإِنَّهُ الْآنَ يُسْأَلُ", "Istaghfiru li-akhikum, wa salu lahu al-tathbit, fa-innahu al-ana yus'al.",
    "Ask forgiveness for your brother, and ask that he be kept firm, for he is being questioned now.", "Sunan Abi Dawud (3221), from 'Uthman رضي الله عنه")
TALQIN = say("The Talqin", "يَا فُلَانُ ابْنَ فُلَانٍ، اذْكُرْ دِينَكَ الَّذِي كُنْتَ عَلَيْهِ مِنْ شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَأَنَّ الْجَنَّةَ حَقٌّ، وَالنَّارَ حَقٌّ، وَأَنَّ الْبَعْثَ حَقٌّ، وَأَنَّ السَّاعَةَ آتِيَةٌ لَا رَيْبَ فِيهَا، وَأَنَّ اللَّهَ يَبْعَثُ مَنْ فِي الْقُبُورِ، وَأَنَّكَ رَضِيتَ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا، وَبِالْقُرْآنِ إِمَامًا، وَبِالْكَعْبَةِ قِبْلَةً، وَبِالْمُؤْمِنِينَ إِخْوَانًا",
    "Ya fulan ibna fulan, udhkur dinaka alladhi kunta 'alayhi min shahadati an la ilaha illa Allah wa anna Muhammadan rasulullah, wa anna al-jannata haqq, wa al-nara haqq, wa anna al-ba'tha haqq, wa anna al-sa'ata atiyatun la rayba fiha, wa anna Allaha yab'athu man fi al-qubur, wa annaka radita billahi rabba, wa bil-islami dina, wa bi-Muhammadin ﷺ nabiyya, wa bil-qur'ani imama, wa bil-ka'bati qiblah, wa bil-mu'minina ikhwana.",
    "O so-and-so, son of so-and-so, remember the faith you held: that there is no god but Allah and that Muhammad is the Messenger of Allah; that the Garden is true and the Fire is true; that the raising is true; that the Hour is coming, there is no doubt about it; that Allah will raise those in the graves; and that you were pleased with Allah as Lord, Islam as your way, Muhammad ﷺ as a Prophet, the Qur'an as a guide, the Ka'bah as a direction and the believers as brothers.",
    f"{RM}, prompting after burial")
AZA = say("To the family", "أَعْظَمَ اللَّهُ أَجْرَكَ، وَأَحْسَنَ عَزَاءَكَ، وَغَفَرَ لِمَيِّتِكَ", "A'zama Allahu ajrak, wa ahsana 'aza'ak, wa ghafara li-mayyitik.",
    "May Allah make your reward great, give you good comfort, and forgive the one you have lost.", f"{RM}; {AD}")
AZA2 = say("What the Prophet ﷺ sent to his daughter", "إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ", "Inna lillahi ma akhadh, wa lahu ma a'ta, wa kullu shay'in 'indahu bi-ajalin musamma, fal-tasbir wal-tahtasib.",
    "What Allah has taken is His, and what He gave is His, and everything has a set time with Him; so let her be patient and hope for the reward.", "Sahih al-Bukhari (1284), Sahih Muslim (923), from Usamah ibn Zayd رضي الله عنهما")
QUBUR = say("On reaching the graves", "السَّلَامُ عَلَيْكُمْ دَارَ قَوْمٍ مُؤْمِنِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ", "Al-salamu 'alaykum dara qawmin mu'minin, wa inna in sha' Allahu bikum lahiqun.",
    "Peace be upon you, home of a believing people. We will join you, if Allah wills.", f"Sahih Muslim (249); {MF} and {RM}")
SALAWAT = found("salaw") if any("salaw" in x["label"].lower() for s in salah["steps"] for x in s.get("says", [])) else found("blessings")

UK = "In the UK: a doctor confirms the death and a medical examiner checks the cause. Their office then tells you that you can register it. Register within 5 days (8 in Scotland), and you are given the certificate for burial, often called the green form, which the cemetery needs. Ring your masjid's funeral service early: they do this often, and will guide you. (gov.uk, what to do after someone dies)"

# ---------------------------------------------------------------- 1. the last moments
LAST = [
 S("Turn them gently to the qiblah", ["Lay them on the right side, facing the qiblah.", "On the back is fine too, with the head raised a little so that the face is towards the qiblah.", "If moving them is hard on them, leave them as they are."],
   f"{NI}; {RM}", "t_nur|199|0", "Sunnah"),
 S("Say the Shahadah near them", ["Sit close and say it softly, so that they hear it and say it themselves.", "Don't press them, and don't tell them to say it.", "Once they have said it, leave it there. Say it again only if they speak of something else, so that it stays their last word."],
   f"{NI}; {RM}", "t_radd|524|4", "Recommended", says=[SHAHADAH], note="The Prophet ﷺ said that whoever's last words are 'La ilaha illa Allah' will enter the Garden (Sunan Abi Dawud 3116)."),
 S("Sit with them and read Ya-Sin", ["Family and neighbours come in and read Surah Ya-Sin near them. Surah al-Ra'd is recommended too.", "Keep the room calm and sweet-smelling.", "Speak only good. The angels say Amin to what you say (Sahih Muslim 919)."],
   f"{NI}; {RM}; {AD}", "t_nur|199|1", "Recommended"),
 S("When they have passed away", ["Close the eyes gently, with the Du'a below.", "Tie the jaw with a soft cloth.", "Straighten the limbs and lay the hands at the sides, not on the chest.", "Rest something with a little weight on the stomach, so that it doesn't swell.", "Cover them, and have something fragrant near."],
   f"{NI}; {RM}", "t_nur|200|0", "Recommended", says=[EYES, INNA], more="Reading the Qur'an aloud right beside them is disliked until they have been washed. You can read in another room, or make Du'a and dhikr (Nur al-Idah)."),
 S("Let people know, and don't delay", ["Tell family, neighbours and the masjid, so that they can come and pray.", "Begin the washing and the burial as soon as you can.", "Ask whether they owed anyone anything, and see that it is paid."],
   f"{NI}; {RM}", "t_nur|200|0", "Recommended", note="Crying is a mercy. The Prophet ﷺ wept for his son Ibrahim and said: 'The eye sheds tears and the heart grieves, and we say only what pleases our Lord' (Sahih al-Bukhari 1303). Wailing and tearing clothes are what is forbidden.", more=UK),
]
# ---------------------------------------------------------------- 2. washing
WASH = [
 S("Who washes, and what you need", ["Men wash a man, and women wash a woman. A wife may wash her husband. A young child may be washed by either.", "Best is the closest relative who knows how; otherwise someone trustworthy and careful.",
   "Have ready: warm water, lote leaves (sidr) or soap, camphor, perfume, towels, gloves, two or three cloths for covering, and the shroud.", "Keep to yourself anything you would not want said about you."],
   f"{NI}; {RM}", "t_radd|531|1", "Fard on the community", note="The Prophet ﷺ said: 'Whoever washes a dead person and keeps what he sees to himself, Allah forgives him forty times' (al-Hakim; Riyad al-Salihin).",
   more="In the Hanafi school a husband may look at his wife but does not wash her; the other three schools allow it. If nobody of the same sex is present, Tayammum is given instead: a relative she could not marry does it with bare hands, anyone else with a cloth over the hand (Nur al-Idah)."),
 S("Lay them on the washing table", ["Pass incense round the table an odd number of times.", "Cover from the navel to the knees with a cloth, and keep it covered the whole time.", "Take the clothes off from under the cover."],
   f"{NI}; {RM}", "t_nur|201|0", "Sunnah", note="The covering is not removed at any point. They are treated with the same modesty as in life."),
 S("Clean them", ["Wrap a cloth round your hand, or wear a glove.", "Wash the private parts under the cover, without looking and without touching skin to skin."], RM, "t_radd|527|0"),
 S("Give them Wudu", ["Begin with the face, then the arms, wipe the head, and wash the feet.", "Don't put water in the mouth or nose. You may wipe the teeth, gums and nostrils with a damp cloth."], f"{NI}; {RM}", "t_radd|528|0", "Sunnah"),
 S("Wash the head and beard", ["Use soap or marsh mallow, and rinse.", "Use warm water, with lote leaves boiled in it if you have them."], f"{NI}; {RM}", "t_nur|201|0", "Sunnah"),
 S("First wash: the right side", ["Turn them gently onto the left side, so that the right side is up.", "Pour water three times from head to foot, until it reaches the part against the table."], f"{NI}; {RM}", "t_nur|201|0", "Fard: once over the whole body"),
 S("Second wash: the left side", ["Turn them onto the right side, so that the left side is up.", "Pour water three times in the same way."], f"{NI}; {RM}", "t_nur|201|0", "Sunnah"),
 S("Sit them up a little", ["Support the back against you and stroke the stomach gently downwards.", "Wash away anything that comes out. The Wudu and the washing are not repeated."], f"{NI}; {RM}", "t_radd|528|8", "Sunnah"),
 S("Third wash", ["Lay them on the left side again and pour water over the whole body.", "Put a little camphor in this last water if you have it."], RM, "t_radd|528|8", "Sunnah",
   note="Washing once is the obligation, and three times is the Sunnah. Do more only if it is needed, and keep it an odd number."),
 S("Dry and perfume them", ["Dry them with a clean cloth.", "Put perfume on the head and beard.", "Put camphor on the places of Sujud: the forehead, nose, palms, knees and feet.", "Don't comb the hair, and don't cut the hair or nails."], f"{NI}; {MF}", "t_nur|201|0", "Recommended",
   note="It is recommended for those who washed them to have a bath afterwards (Nur al-Idah)."),
]
# ---------------------------------------------------------------- 3. shrouding
KAFAN = [
 S("What you need", ["A man has three cloths: a long shirt without sleeves (qamis), from the neck to the feet; a wrap (izar), from head to foot; and an outer wrap (lifafah), a little longer at both ends so that it can be tied.",
   "A woman has five: the same three, with a head covering (khimar) and a cloth for the chest.", "Plain white cotton is best. Clean and simple, not costly."], f"{NI}; {RM}", "t_nur|203|0", "Sunnah",
   more="If that is all there is, two cloths are enough for a man and three for a woman. In hardship, whatever can be found. The shroud is paid for from their own money, before anything else; a husband pays for his wife's (Nur al-Idah)."),
 S("Spread the cloths", ["Scent them with incense an odd number of times.", "Lay the outer wrap flat first, then the second wrap on top of it."], f"{NI}; {RM}", "t_radd|532|11", "Sunnah"),
 S("Shrouding a man", ["Put the shirt on him and lay him on the wraps.", "Fold the inner wrap over from his left, then from his right, so that the right side is on top.", "Do the same with the outer wrap."], f"{NI}; {RM}", "t_radd|532|11", "Sunnah",
   note="A turban is disliked, according to the soundest view."),
 S("Shrouding a woman", ["Put the shirt on her. Lay her hair in two plaits on her chest, over the shirt.", "Lay the head covering over her hair and face. It is not wrapped round.", "Fold the inner wrap from her left, then her right, then the outer wrap the same way.", "Tie the chest cloth over it, across the chest."], f"{NI}; {RM}", "t_nur|203|1", "Sunnah",
   more="The books differ on whether the chest cloth goes over the outer wrap or under it, and on how wide it is. Either is fine (Radd al-Muhtar)."),
 S("Tie the ends", ["If it might come open, tie it above the head, below the feet and round the middle. The ties are undone in the grave."], f"{NI}; {RM}", "t_nur|203|0"),
 S("For a child", ["A child near the age of maturity is shrouded like an adult.", "For a younger child one cloth is enough.", "A baby born without life is washed, named and wrapped in a cloth."], RM, "t_radd|532|12"),
]
# ---------------------------------------------------------------- 4. the Prayer
PRAY = [
 S("Before it begins", ["You need Wudu, clean clothes, the qiblah and a covered 'awrah, as for any Prayer.", "You stand the whole time. There is no ruku' and no sujud.", "Stand in rows behind the imam. Three rows or more are recommended.", "Make the intention in your heart: to pray for Allah and make Du'a for this person, behind this imam."],
   f"{NI}; {RM}", "t_nur|204|0", "Fard on the community", note="If some people pray it, everyone is cleared. If nobody does, everyone is at fault.",
   more="If you would miss it by going to make Wudu, you may make Tayammum and join, as long as you are not the next of kin (Mukhtasar al-Quduri). The body must be washed, in front of the rows and on the ground, and the imam stands level with the chest."),
 S("First Takbir: the praise", ["Raise your hands to your ears, say 'Allahu akbar', and fold them as in Prayer.", "Read the opening praise quietly."], f"{NI}; {RM}", "t_nur|206|0", "Pillar: the Takbir", says=[THANA],
   note="Women raise the hands to the shoulders and fold them on the chest."),
 S("Second Takbir: Salawat", ["Say 'Allahu akbar' without raising your hands.", "Read the same Salawat that you read at the end of every Prayer."], f"{NI}; {RM}", "t_nur|206|0", "Pillar: the Takbir", says=[SALAWAT]),
 S("Third Takbir: the Du'a", ["Say 'Allahu akbar' without raising your hands.", "Make Du'a for the one who has died. Any Du'a counts, and the ones from the Sunnah are best."], f"{NI}; {RM}", "t_nur|207|0", "Pillar: the Takbir", says=[HAYY, SHORT, dict(AWF_M, fold=1), dict(AWF_F, fold=1)],
   more="Some add for a woman 'wa zawjan khayran min zawjiha' as well: Ibn 'Abidin explains that it means better in qualities. The Maliki school leaves it out, since she may be with her husband in the Garden (al-Risalah)."),
 S("If it is a child", ["Forgiveness isn't asked for a child, who has no sins. Say this instead."], NI, "t_nur|207|3", says=[BOY, GIRL]),
 S("Fourth Takbir: the Salam", ["Say 'Allahu akbar' without raising your hands, and read nothing after it.", "Give Salam to the right and to the left.", "The imam says the Takbirs and the Salam aloud. Everything else is quiet."], f"{NI}; {MF}", "t_nur|207|3", "Pillar: the Takbir. Wajib: the Salam"),
 S("If you come late", ["Don't start on your own. Wait for the imam's next Takbir and join with it.", "After the imam's Salam, say the Takbirs you missed one after the other, before the bier is lifted.", "If the fourth Takbir has already been said, join before the Salam and then say three Takbirs."],
   f"{NI}; {RM}", "t_radd|540|4", more="Nur al-Idah says that whoever comes after the fourth Takbir has missed it. Maraqi al-Falah and Radd al-Muhtar report that the fatwa is on Abu Yusuf's view, that he may still join."),
 S("Good to know", ["A baby who showed any sign of life at birth is named, washed and prayed over. A baby born without life is washed, named, wrapped and buried, without the Prayer.", "Someone who was buried without the Prayer is prayed over at the grave.", "The Prophet ﷺ said that whoever follows a Janazah until the Prayer has one qirat of reward, and whoever stays until the burial has two, each like a great mountain (Sahih al-Bukhari 1325)."],
   f"{NI}; {RM}", "t_radd|546|5"),
]
# ---------------------------------------------------------------- 5. burial
BURY = [
 S("Carrying them", ["Four men carry the bier, and others take turns.", "Try to carry it for forty steps, ten at each corner: front right, back right, front left, back left.", "Walk briskly but gently. In our school it is better to walk behind.", "Be quiet, and remember Allah in your heart. Don't sit until it has been put down."], NI, "t_nur|215|0", "Sunnah"),
 S("The grave", ["It is dug to half a person's height, or to the chest. Deeper is better.", "The Sunnah is a niche on the qiblah side (lahd). In soft ground a trench is dug instead (shaqq), and a coffin is fine there."], f"{NI}; {MF}", "t_nur|216|0", "Fard on the community"),
 S("Lowering them", ["Bring them in from the qiblah side.", "A woman is lowered by relatives she could not marry, and a cloth is held over the grave while she is lowered.", "Lay them on the right side, facing the qiblah, and undo the ties."], f"{NI}; {MF}", "t_nur|216|0", "Sunnah", says=[LOWER]),
 S("Closing the niche", ["Close it with unbaked bricks and reeds, so that no soil falls on them.", "Baked bricks and wood are disliked when there is no need. Where the ground is soft, or the cemetery asks for it, there is no harm."], f"{NI}; {MF}", "t_nur|216|0"),
 S("Putting soil on the grave", ["Everyone there takes three handfuls of soil, using both hands.", "Stand at the head end, and put them in one at a time, with the words below."], f"{RM}; {AD}", "t_radd|552|0", "Recommended", says=[SOIL1, SOIL2, SOIL3],
   more="Another wording is given in Radd al-Muhtar. First: Allahumma jafi al-arda 'an janbayh (O Allah, keep the earth away from his sides). Second: Allahumma iftah abwaba al-sama'i li-ruhih (O Allah, open the doors of heaven for his soul). Third: Allahumma zawwijhu min al-hur al-'in (O Allah, give him companions in the Garden). For a woman the third is: Allahumma adkhilha al-jannata bi-rahmatik (O Allah, admit her to the Garden by Your mercy)."),
 S("Shaping it", ["Fill in the rest of the soil, and shape it like a low hump, about a hand span high.", "Sprinkle water over it.", "A simple marker is fine, so that the grave is known. Building over it for show is forbidden."], f"{NI}; {RM}", "t_nur|216|1", "Sunnah"),
 S("Stay a while and make Du'a", ["Don't rush off. Stay and ask Allah to forgive them and keep them firm.", "Read the beginning and the end of Surah al-Baqarah. Ibn 'Umar رضي الله عنهما liked this.", "Read any other Qur'an you know."], f"{RM}; {AD}", "t_radd|552|0", "Recommended", says=[FIRM],
   note="'Amr ibn al-'As رضي الله عنه asked his family to stay round his grave for as long as it takes to slaughter a camel and share out its meat, so that he would find comfort in them (Sahih Muslim 121)."),
 S("Talqin at the grave", ["Some then remind them of their faith with these words, standing at the head.", "Nur al-Idah allows it. Others say that it is neither asked for nor forbidden. Follow your masjid and your shaykh."], f"{NI}; {RM}", "t_radd|525|1", says=[TALQIN]),
]
# ---------------------------------------------------------------- 6. after
AFTER = [
 S("Comfort the family", ["Visit them within three days. The first day is best.", "If you were away, go when you can.", "Say something short and kind, and let them talk."], RM, "t_radd|554|5", "Recommended", says=[AZA, AZA2],
   note="The Prophet ﷺ said: 'Whoever comforts someone in a loss has the same reward as him' (Jami' al-Tirmidhi 1073)."),
 S("Bring them food", ["Neighbours and relatives cook for the family, enough for a day and a night.", "Encourage them gently to eat.", "The family shouldn't have to host guests. Feeding the poor on behalf of the one who has died is good."], f"{RM}; {MF}", "t_radd|555|3", "Recommended",
   note="When Ja'far رضي الله عنه was martyred, the Prophet ﷺ said: 'Make food for the family of Ja'far, for something has come to them that keeps them busy' (Jami' al-Tirmidhi 998)."),
 S("Settle what they owed", ["First comes the cost of the funeral, then their debts, then any will up to a third, and then the inheritance.", "If they left a will for missed Prayers and fasts, the fidyah is paid from that third."], f"Qur'an 4:11; {NI}", "t_nur|202|0", "Fard", note="The Prophet ﷺ said: 'The soul of the believer hangs on his debt until it is paid for him' (Jami' al-Tirmidhi 1079)."),
 S("Send them reward", ["Make Du'a for them often.", "Read Qur'an, give charity, fast or perform Hajj, and give the reward to them. It reaches them, and yours isn't made any less.", "Start something that goes on: a well, a Qur'an for a masjid, teaching a child."], f"{RM}; {MF}", "t_radd|556|6", "Recommended",
   note="The Prophet ﷺ said that when a person dies, his deeds end except three: a lasting charity, knowledge people benefit from, and a good child who prays for him (Sahih Muslim 1631).", more="The Maliki and Shafi'i schools differ on whether the reward of Prayer and recitation reaches the dead. They agree on Du'a, charity and Hajj (Radd al-Muhtar)."),
 S("Visit the grave", ["It is recommended for men and women. Friday is best.", "Stand, greet them, and read Ya-Sin, or al-Ikhlas eleven times, and give them the reward.", "Don't walk on graves or sit on them."], f"{MF}; {RM}", "t_maraqi|71|4", "Recommended", says=[QUBUR]),
 S("Mourning", ["Three days for any relative.", "A widow mourns for four months and ten days, or until she gives birth if she is expecting. She lives in her own home, may go out in the day for what she needs, and leaves off perfume and adornment.", "Grief has no time limit. Ask for help when it is heavy."], f"Qur'an 2:234 and 65:4; {QD}", "t_quduri|88|13", "Wajib for a widow", note="It isn't lawful to mourn more than three days for anyone, except a wife for her husband (Sahih al-Bukhari 1280)."),
]
NEW = [
 {"id": "jlast", "group": "funeral", "title": "The last moments", "sub": "What to do and say near them, and just after", "src": f"{NI} and {RM}", "steps": LAST},
 {"id": "jwash", "group": "funeral", "title": "Washing them (Ghusl)", "sub": "Gently, step by step", "src": f"{NI} and {RM}", "steps": WASH},
 {"id": "jkafan", "group": "funeral", "title": "Shrouding them (Kafan)", "sub": "For a man, a woman and a child", "src": f"{NI} and {RM}", "steps": KAFAN},
 {"id": "janazah", "group": "funeral", "title": "How to pray Janazah", "sub": "Four Takbirs, standing, and what to say in each", "src": f"{NI} and {RM}", "steps": PRAY},
 {"id": "jbury", "group": "funeral", "title": "The burial", "sub": "Lowering them, the soil, and what to say", "src": f"{NI}, {MF} and {RM}", "steps": BURY},
 {"id": "jafter", "group": "funeral", "title": "After the burial", "sub": "Comforting the family, debts, sending reward and visiting", "src": f"{MF} and {RM}", "steps": AFTER},
]
ids = {g["id"] for g in NEW}
G = [g for g in G if g["id"] not in ids]
i = next(k for k, g in enumerate(G) if g["id"] == "umrah")
G[i:i] = NEW
json.dump(G, open(os.path.join(D, "guides.json"), "w"), ensure_ascii=False, separators=(",", ":"))

# ---------------------------------------------------------------- where the schools differ
NC = "Not covered in the chapters used here"
ROWS = [
 ["After the first Takbir", "The opening praise. Al-Fatihah only as a Du'a", "Praise of Allah, then Du'a", "Al-Fatihah: a pillar", "Al-Fatihah: required"],
 ["Raising the hands", "At the first Takbir only", "At the first. At every one is fine", "At every Takbir", "At every Takbir"],
 ["After the fourth Takbir", "Salam straight away", "A Du'a, or Salam straight away", "A short Du'a, then Salam", "Salam"],
 ["The Salam", "Two", "One, said quietly", "Two", "One, to the right"],
 ["Praying it inside the masjid", "Disliked", NC, "Allowed", NC],
 ["Praying for someone buried far away", "Not prayed: the body must be present", "Not prayed again once it has been prayed", "Prayed", "Prayed, by intention"],
 ["A husband washing his wife", "She may wash him, but not the reverse", "Either may wash the other", "Either may wash the other", "Either may wash the other"],
 ["Walking with the Janazah", "Behind is better", "In front is better", "In front is better", NC],
 ["The shape of the grave", "A low hump", NC, "Flat is better", NC],
]
P = os.path.join(D, "schools.json"); SC = json.load(open(P))
SC["diff"] = [x for x in SC["diff"] if x[0] != "Janazah"] + [["Janazah", ROWS]]
json.dump(SC, open(P, "w"), ensure_ascii=False, separators=(",", ":"))
print([(g["id"], len(g["steps"])) for g in G], [x[0] for x in SC["diff"]])
