"""Step-by-step Wudu, Ghusl and Janazah Prayer for the Shafi'i, Maliki and Hanbali schools, added to data/schools.json beside "salah".
Every step names its place in that school's book (ref = book|section|paragraph). Run:  python3 tools/guides_schools.py"""
import json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
load = lambda f: json.load(open(os.path.join(ROOT, f), encoding="utf-8"))
SCH, G = load("schools.json"), {g["id"]: g for g in load("guides.json")}
U, SF, AS, AK, RI, QW, AH, ZD, MH = "'Umdat al-Salik", "Safinat al-Najah", "Matn Abi Shuja'", "Mukhtasar al-Akhdari", "The Risalah of Ibn Abi Zayd", "al-Qawanin al-Fiqhiyyah", "Akhsar al-Mukhtasarat", "Zad al-Mustaqni'", "Minhaj al-Talibin"
ID = {U: "t_umdat_salik", SF: "t_safina", AS: "t_abushuja", AK: "t_akhdari", RI: "t_risala_m", QW: "t_qawanin", AH: "t_akhsar", ZD: "t_zad_mustaqni", MH: "t_minhaj"}
def st(t, do, src, at, rule=None, note=None, more=None, says=None):
    d = dict(t=t, do=do, src=src, ref=f"{ID[src]}|{at}")
    for k, v in (("rule", rule), ("note", note), ("more", more), ("says", says)):
        if v: d[k] = v
    return d
say = lambda label, ar, tr, en, src, fold=0: dict(label=label, ar=ar, tr=tr, en=en, src=src, **({"fold": 1} if fold else {}))
BIS = say("At the start", "بِسْمِ اللَّهِ", "Bismillah.", "In the name of Allah.", "")
W = G["wudu"]["steps"][-1]["says"][0]
wend = lambda src, extra=("", "", ""): say("After Wudu", W["ar"] + extra[0], W["tr"] + extra[1], W["en"] + extra[2], src)
J = {x["label"]: x for s in G["janazah"]["steps"] for x in s.get("says", [])}
def re_src(x, src, label=None, fold=None):
    y = dict(x, src=src); y.pop("fold", None)
    if label: y["label"] = label
    if fold: y["fold"] = 1
    return y
sal = lambda k, w: next(x for s in SCH["salah"][k]["steps"] for x in s.get("says", []) if x["label"].startswith(w))
bis = lambda src: dict(BIS, src=src)
MUSLIM = "Sahih Muslim (963)"

# ------------------------------------------------------------------ Wudu
wudu = {
 "s": dict(title="How to make Wudu", sub="The Shafi'i way", src="'Umdat al-Salik and Safinat al-Najah", steps=[
  st("Before you begin", ["Face the Qiblah.", "Say 'Bismillah'. If you forget it, say it when you remember.", "Wash both hands to the wrists, three times."], U, "4|5", "Sunnah", says=[bis(U)]),
  st("Miswak, mouth and nose", ["Use the Miswak.", "Take a handful of water. Rinse the mouth with some of it, then draw the rest into the nose.", "Do this three times, thoroughly, unless you are fasting."], U, "4|7", "Sunnah"),
  st("The intention and the face", ["As the water first touches your face, intend Wudu in your heart.", "Wash the whole face: from where the hair usually grows to the chin, and from ear to ear.", "Do it three times."], U, "4|9", "Fard: the intention, and the face once",
     note="Water must reach the skin under a thin beard. For a thick one, wash the outside and run wet fingers through it.", more="Saying the intention aloud is recommended. If you make it only at the face, the Wudu is complete, but what you washed before it carries no reward ('Umdat al-Salik)."),
  st("The arms", ["Wash the right arm with the elbow, three times.", "Then the left. Move a ring so that water goes under it."], U, "4|11", "Fard once", note="Anything under or on the nails that stops the water makes the Wudu invalid."),
  st("The head", ["With wet hands, wipe from the front to the back of the head and return, three times."], U, "4|13", "Fard: a small part", note="Wiping even a little of the hair is enough for the Fard."),
  st("The ears", ["Take fresh water and wipe them inside and out, three times."], U, "4|14", "Sunnah", note="The neck is not wiped in this school."),
  st("The feet", ["Wash the right foot with the ankle, three times, then the left.", "Pass the little finger of the left hand between the toes, from the little toe of the right foot to the little toe of the left."], U, "4|28", "Fard once"),
  st("In this order", ["Keep to this order: face, arms, head, feet.", "Go on without a long break, and begin with the right."], SF, "7|1", "Fard: the order. The rest is Sunnah"),
  st("When you finish", ["Say this Du'a."], U, "4|21", "Sunnah", says=[wend("Sahih Muslim (234) and al-Tirmidhi (55); 'Umdat al-Salik",
     ("، وَاجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ، سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
      " Waj'alni min 'ibadika al-salihin. Subhanaka Allahumma wa bihamdik, ashhadu an la ilaha illa ant, astaghfiruka wa atubu ilayk.",
      " And make me of Your righteous servants. Glory and praise be to You, O Allah. I bear witness that there is no god but You. I ask Your forgiveness and turn to You."))])]),
 "m": dict(title="How to make Wudu", sub="The Maliki way", src="Mukhtasar al-Akhdari and the Risalah of Ibn Abi Zayd", steps=[
  st("The intention", ["As you begin, intend Wudu in your heart.", "Say 'Bismillah', and use the Miswak or your finger."], AK, "3|0", "Fard: the intention. The rest is recommended", says=[bis("Mukhtasar al-Akhdari, the virtues of Wudu")]),
  st("The hands", ["Wash both hands to the wrists, three times, before you put them in the water."], RI, "4|0", "Sunnah"),
  st("The mouth", ["Rinse it, three times."], RI, "4|0", "Sunnah"),
  st("The nose", ["Draw water into the nose, then blow it out with your hand on your nose, three times."], RI, "4|1", "Sunnah"),
  st("The face", ["Wash the whole face, from where the hair usually grows to the chin. Pass your hands over it as you wash.", "Up to three times."], RI, "4|1", "Fard once", note="Water must reach the skin under a thin beard. A thick beard is only washed on the outside."),
  st("The arms", ["Wash the right arm with the elbow, two or three times, rubbing it with the left hand. Then the left.", "Run the fingers of each hand between those of the other."], RI, "4|1", "Fard once, with the fingers"),
  st("The head", ["Wipe the whole head: from the front hairline to the nape of the neck.", "Then bring your hands back to the front."], RI, "4|1", "Fard: all of it. Coming back is Sunnah"),
  st("The ears", ["Take fresh water and wipe them, inside and out."], RI, "4|2", "Sunnah"),
  st("The feet", ["Wash the right foot with the ankle, rubbing it with your left hand, up to three times. Then the left.", "Take care with the heels. Going between the toes is recommended."], RI, "4|2", "Fard once"),
  st("Two things all the way through", ["Rub every limb as you wash it. Letting water run over it isn't enough.", "Go from one limb to the next without a long break."], AK, "3|0", "Fard", note="Keeping the order is a Sunnah in this school."),
  st("When you finish", ["Look up to the sky and say this Du'a."], RI, "4|2", "Recommended", says=[wend("Sahih Muslim (234) and al-Tirmidhi (55); the Risalah")])]),
 "b": dict(title="How to make Wudu", sub="The Hanbali way", src="Akhsar al-Mukhtasarat", steps=[
  st("The intention and Bismillah", ["Intend Wudu in your heart.", "Say 'Bismillah'.", "Face the Qiblah and use the Miswak."], AH, "6|3", "The intention is a condition, and Bismillah is Wajib", note="If you forget Bismillah, the Wudu still counts.", says=[bis(AH)]),
  st("The hands", ["Wash both hands to the wrists, three times."], AH, "6|4", "Sunnah", note="After sleeping in the night, it is Wajib."),
  st("The mouth and nose", ["Rinse the mouth, then draw water into the nose. Do it thoroughly, unless you are fasting."], AH, "6|1", "Fard, as part of the face"),
  st("The face", ["Wash the whole face, and run wet fingers through a thick beard."], AH, "6|1", "Fard once", note="Two or three times is Sunnah. More than three is disliked."),
  st("The arms", ["Wash the right arm with the elbow, then the left."], AH, "6|1", "Fard once"),
  st("The head and ears", ["Wipe the whole head, once.", "Wipe the ears with it."], AH, "6|1", "Fard: all of it, with the ears"),
  st("The feet", ["Wash the right foot with the ankle, then the left.", "Pass your fingers between the toes."], AH, "6|1", "Fard once"),
  st("In order, without a gap", ["Keep to this order.", "Wash each limb before the one before it has dried."], AH, "6|1", "Fard"),
  st("When you finish", ["Look up to the sky and say this Du'a."], AH, "6|4", "Sunnah", says=[wend("Sahih Muslim (234) and al-Tirmidhi (55)")])]) }

# ------------------------------------------------------------------ Ghusl
ghusl = {
 "s": dict(title="How to make Ghusl", sub="The Shafi'i way", src="'Umdat al-Salik and Matn Abi Shuja'", steps=[
  st("When you need it", ["After marital relations, or when Mani is released.", "For a sister, when Hayd or Nifas ends, and after giving birth."], AS, "8|0", "Know this first"),
  st("Begin", ["Say 'Bismillah'.", "Wash off anything impure on your body."], U, "9|0", "Washing it off is Fard"),
  st("Wudu", ["Make a full Wudu, as you do for Prayer."], U, "9|0", "Sunnah"),
  st("The intention and the head", ["As you begin to pour, intend to lift the major impurity.", "Pour water over the head three times, and run your fingers through the hair."], U, "9|3", "Fard: the intention"),
  st("The whole body", ["Pour water over the right side three times, then the left three times.", "Rub your body as you go.", "Reach every part: under the arms, the navel, behind the knees and between the toes."], U, "9|4", "Fard once: all the skin and hair", note="Undo plaits only if the water doesn't reach inside them. Rinsing the mouth and nose is a Sunnah here."),
  st("Afterwards", ["You may pray straight away. This Ghusl counts for Wudu too, unless something breaks it."], MH, "5|0", None)]),
 "m": dict(title="How to make Ghusl", sub="The Maliki way", src="Mukhtasar al-Akhdari", steps=[
  st("When you need it", ["After marital relations, or when Mani is released with pleasure, asleep or awake.", "For a sister, when Hayd or Nifas ends."], AK, "5|0", "Know this first"),
  st("Begin", ["Wash your hands to the wrists.", "Wash off anything impure."], AK, "5|5", "Sunnah: the hands"),
  st("The intention", ["Wash your private parts, and make the intention for Ghusl as you do."], AK, "5|5", "Fard: the intention"),
  st("Mouth, nose and ears", ["Rinse the mouth.", "Draw water into the nose and blow it out.", "Wash the inside of the ears."], AK, "5|4", "Sunnah"),
  st("The limbs of Wudu", ["Wash them once each."], AK, "5|5", "Recommended"),
  st("The head", ["Pour water over it three times.", "Run your fingers through your hair and your beard, even a thick one."], AK, "3|5", "Fard: going through the hair"),
  st("The whole body", ["Wash the right side, then the left, from the top down.", "Rub every part as you wash it.", "Go on without a long break."], AK, "5|3", "Fard: all of it, rubbed, without a gap"),
  st("If you missed a spot", ["Wash it as soon as you remember, even after a month, and pray again what you prayed before that."], AK, "5|6", None)]),
 "b": dict(title="How to make Ghusl", sub="The Hanbali way", src="Zad al-Mustaqni' and Akhsar al-Mukhtasarat", steps=[
  st("When you need it", ["After marital relations, or when Mani is released with pleasure.", "For a sister, when Hayd or Nifas ends.", "When someone enters Islam."], ZD, "7|2", "Know this first"),
  st("The intention and Bismillah", ["Make the intention in your heart.", "Say 'Bismillah'."], ZD, "7|6", "The intention is a condition, and Bismillah is Wajib"),
  st("Hands, and anything impure", ["Wash your hands three times.", "Wash off anything impure."], ZD, "7|5", "Sunnah: the hands"),
  st("Wudu", ["Make a full Wudu, with the mouth and nose."], ZD, "7|5", "Sunnah", note="Rinsing the mouth and nose is Fard in Ghusl as well."),
  st("The head", ["Pour three handfuls over it, until the roots are wet."], ZD, "7|5", "Fard: that the roots are wet", note="A sister undoes her plaits for the Ghusl of Hayd and Nifas. For Janabah she need not, as long as the roots get wet."),
  st("The whole body", ["Wash all of it, three times, beginning with the right.", "Rub it as you wash."], ZD, "7|5", "Fard once"),
  st("Finish", ["Step to another place and wash your feet."], ZD, "7|5", "Sunnah", note="If you intended it for both, this Ghusl counts for Wudu too.")]) }

# ------------------------------------------------------------------ the Janazah Prayer
HAYYINA, FORHIM, FORHER = J["The well-known Du'a, for a man or a woman"], J["From the Prophet ﷺ, for a man"], J["The same, for a woman"]
long2 = lambda src: [re_src(FORHIM, f"{MUSLIM}, from 'Awf ibn Malik رضي الله عنه{src}", fold=1), re_src(FORHER, f"{MUSLIM}, with the wording changed for a woman", fold=1)]
janazah = {
 "s": dict(title="How to pray Janazah", sub="The Shafi'i way", src="'Umdat al-Salik and Safinat al-Najah", steps=[
  st("Before it begins", ["You need Wudu, clean clothes, the Qiblah and a covered 'Awrah, as for any Prayer.", "You stand the whole time. There is no Ruku' and no Sujud.", "The imam stands level with a man's head, or with the middle of a woman.", "Intend to pray the Fard Janazah Prayer for this person."], U, "38|2", "Fard on the community"),
  st("First Takbir: al-Fatihah", ["Raise your hands, say 'Allahu akbar' and fold them.", "Say A'udhu billah and read al-Fatihah quietly. There is no opening Du'a and no Surah."], U, "38|3", "Pillar: the Takbir and al-Fatihah", says=[re_src(sal("s", "Al-Fatihah"), "'Umdat al-Salik")]),
  st("Second Takbir: Salawat", ["Raise your hands and say 'Allahu akbar', here and at every Takbir.", "Read the Salawat, then make Du'a for the believers."], U, "38|3", "Pillar: the Takbir and the Salawat", says=[re_src(sal("s", "Salawat"), "Sahih al-Bukhari (3370)")]),
  st("Third Takbir: the Du'a", ["Raise your hands and say 'Allahu akbar'.", "Make Du'a for the one who has died."], U, "38|4", "Pillar: the Takbir and a Du'a for them", says=[
     say("The shortest", "اللَّهُمَّ اغْفِرْ لِهَذَا الْمَيِّتِ", "Allahumma ighfir li-hadha al-mayyit.", "O Allah, forgive this person who has died.", "'Umdat al-Salik"),
     re_src(HAYYINA, "Jami' al-Tirmidhi (1024), Sunan Ibn Majah (1498); 'Umdat al-Salik"), *long2("")]),
  st("If it is a child", ["Read the Du'a above, then this one."], U, "38|5", None, says=[
     say("For a young child", "اللَّهُمَّ اجْعَلْهُ فَرَطًا لِأَبَوَيْهِ، وَسَلَفًا وَذُخْرًا، وَعِظَةً وَاعْتِبَارًا وَشَفِيعًا، وَثَقِّلْ بِهِ مَوَازِينَهُمَا، وَأَفْرِغِ الصَّبْرَ عَلَى قُلُوبِهِمَا",
         "Allahumma ij'alhu faratan li-abawayh, wa salafan wa dhukhra, wa 'izatan wa'tibaran wa shafi'a, wa thaqqil bihi mawazinahuma, wa afrigh al-sabra 'ala qulubihima.",
         "O Allah, let him go ahead to prepare for his parents, and be a treasure, a lesson and an intercessor for them. Make their scales heavy with him, and pour patience into their hearts.", "'Umdat al-Salik")]),
  st("Fourth Takbir", ["Raise your hands, say 'Allahu akbar', and make this Du'a."], U, "38|6", "Pillar: the Takbir", says=[
     say("After the fourth", "اللَّهُمَّ لَا تَحْرِمْنَا أَجْرَهُ، وَلَا تَفْتِنَّا بَعْدَهُ، وَاغْفِرْ لَنَا وَلَهُ", "Allahumma la tahrimna ajrah, wa la taftinna ba'dah, waghfir lana wa lah.",
         "O Allah, do not keep his reward from us, do not let us go astray after him, and forgive us and him.", "Muwatta' Malik; Sunan Abi Dawud (3201); 'Umdat al-Salik")]),
  st("Salam", ["Give Salam to the right, then to the left."], U, "38|8", "Pillar: the first Salam"),
  st("If you come late", ["Join at once with your own Takbir, and read what comes first for you: al-Fatihah.", "After the imam's Salam, say the Takbirs you missed with their Du'as, then give Salam."], U, "38|10", None),
  st("Good to know", ["In this school you may pray it for someone who died in another town.", "If you missed it, you may pray it at the grave."], U, "38|11", None)]),
 "m": dict(title="How to pray Janazah", sub="The Maliki way", src="The Risalah of Ibn Abi Zayd and al-Qawanin al-Fiqhiyyah", steps=[
  st("Before it begins", ["You need Wudu, clean clothes, the Qiblah and a covered 'Awrah, as for any Prayer.", "You stand the whole time. There is no Ruku' and no Sujud.", "The imam stands level with the middle of a man, or with the shoulders of a woman.", "Make the intention in your heart."], RI, "21|0", "Fard on the community"),
  st("Four Takbirs", ["Say 'Allahu akbar' four times, with a Du'a after each.", "Raise your hands at the first. Raising them at the others is fine too."], RI, "21|0", "Pillar: the four Takbirs", note="Al-Fatihah is not read in it in this school (al-Qawanin al-Fiqhiyyah)."),
  st("What to say", ["There is no set Du'a. The best way is to praise Allah, send Salawat, then ask for the one who has died."], RI, "21|0", "Pillar: a Du'a for them", says=[
     say("The praise", "الْحَمْدُ لِلَّهِ الَّذِي أَمَاتَ وَأَحْيَا، وَالْحَمْدُ لِلَّهِ الَّذِي يُحْيِي الْمَوْتَى، لَهُ الْعَظَمَةُ وَالْكِبْرِيَاءُ وَالْمُلْكُ وَالْقُدْرَةُ وَالسَّنَاءُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
         "Al-hamdu lillahi alladhi amata wa ahya, wal-hamdu lillahi alladhi yuhyi al-mawta, lahu al-'azamatu wal-kibriya'u wal-mulku wal-qudratu wal-sana', wa huwa 'ala kulli shay'in qadir.",
         "Praise be to Allah, who gives death and gives life. Praise be to Allah, who brings the dead to life. His are might, greatness, dominion, power and splendour, and He has power over all things.", "The Risalah"),
     say("Salawat", "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ وَرَحِمْتَ وَبَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
         "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad, kama sallayta wa rahimta wa barakta 'ala Ibrahima wa 'ala ali Ibrahima fil-'alamin, innaka hamidun majid.",
         "O Allah, send blessings on Muhammad and the family of Muhammad, as You sent blessings, mercy and grace on Ibrahim and the family of Ibrahim in all the worlds; You are Praiseworthy, Glorious.", "The Risalah"),
     say("For the one who has died", "اللَّهُمَّ إِنَّهُ عَبْدُكَ وَابْنُ عَبْدِكَ وَابْنُ أَمَتِكَ، أَنْتَ خَلَقْتَهُ وَرَزَقْتَهُ، وَأَنْتَ أَمَتَّهُ وَأَنْتَ تُحْيِيهِ، وَأَنْتَ أَعْلَمُ بِسِرِّهِ وَعَلَانِيَتِهِ، جِئْنَاكَ شُفَعَاءَ لَهُ فَشَفِّعْنَا فِيهِ",
         "Allahumma innahu 'abduka wabnu 'abdika wabnu amatik, anta khalaqtahu wa razaqtah, wa anta amattahu wa anta tuhyih, wa anta a'lamu bi-sirrihi wa 'alaniyatih, ji'naka shufa'a'a lahu fa-shaffi'na fih.",
         "O Allah, he is Your servant, the son of Your servant and Your handmaid. You created him and provided for him. You gave him death and You will give him life. You know best what he hid and what he showed. We have come to plead for him, so accept our plea.", "The Risalah"),
     *long2("; the Risalah has it with a small difference")]),
  st("After the fourth", ["Make another Du'a if you wish, or give Salam straight away."], RI, "21|0", None),
  st("Salam", ["One quiet Salam, for the imam and for everyone behind him."], RI, "21|0", "Pillar"),
  st("If it is a child", ["Praise Allah and send Salawat, then say this after each Takbir."], RI, "22|0", None, says=[
     say("For a young child", "اللَّهُمَّ فَاجْعَلْهُ لِوَالِدَيْهِ سَلَفًا وَذُخْرًا وَفَرَطًا وَأَجْرًا، وَثَقِّلْ بِهِ مَوَازِينَهُمْ، وَأَعْظِمْ بِهِ أُجُورَهُمْ، وَلَا تَحْرِمْنَا وَإِيَّاهُمْ أَجْرَهُ، وَلَا تَفْتِنَّا وَإِيَّاهُمْ بَعْدَهُ",
         "Allahumma faj'alhu li-walidayhi salafan wa dhukhran wa faratan wa ajra, wa thaqqil bihi mawazinahum, wa a'zim bihi ujurahum, wa la tahrimna wa iyyahum ajrah, wa la taftinna wa iyyahum ba'dah.",
         "O Allah, let him go ahead of his parents as a treasure and a reward for them. Make their scales heavy with him and their reward great. Do not keep his reward from us or from them, and do not let us or them go astray after him.", "The Risalah")])]),
 "b": dict(title="How to pray Janazah", sub="The Hanbali way", src="Akhsar al-Mukhtasarat", steps=[
  st("Before it begins", ["You need Wudu, clean clothes, the Qiblah and a covered 'Awrah, as for any Prayer.", "You stand the whole time. There is no Ruku' and no Sujud.", "The imam stands level with a man's chest, or with the middle of a woman.", "Make the intention in your heart."], AH, "28|0", "Fard on the community"),
  st("First Takbir: al-Fatihah", ["Raise your hands and say 'Allahu akbar'.", "Say A'udhu billah and read al-Fatihah quietly, without an opening Du'a."], AH, "28|0", "Pillar", says=[re_src(sal("b", "Al-Fatihah"), AH)]),
  st("Second Takbir: Salawat", ["Raise your hands and say 'Allahu akbar', here and at every Takbir.", "Read the Salawat."], AH, "28|0", "Pillar", says=[re_src(sal("b", "Salawat"), "Sahih al-Bukhari (3370)")]),
  st("Third Takbir: the Du'a", ["Raise your hands and say 'Allahu akbar'.", "Make Du'a for the one who has died. What has come from the Sunnah is best."], AH, "28|0", "Pillar", says=[re_src(HAYYINA, "Jami' al-Tirmidhi (1024), Sunan Ibn Majah (1498)"), *long2("; Akhsar al-Mukhtasarat")]),
  st("If it is a child", ["Say this in place of it."], AH, "28|1", None, says=[
     say("For a young child", "اللَّهُمَّ اجْعَلْهُ ذُخْرًا لِوَالِدَيْهِ، وَفَرَطًا وَأَجْرًا وَشَفِيعًا مُجَابًا، اللَّهُمَّ ثَقِّلْ بِهِ مَوَازِينَهُمَا، وَأَعْظِمْ بِهِ أُجُورَهُمَا، وَأَلْحِقْهُ بِصَالِحِ سَلَفِ الْمُؤْمِنِينَ، وَاجْعَلْهُ فِي كَفَالَةِ إِبْرَاهِيمَ، وَقِهِ بِرَحْمَتِكَ عَذَابَ الْجَحِيمِ",
         "Allahumma ij'alhu dhukhran li-walidayh, wa faratan wa ajran wa shafi'an mujaba. Allahumma thaqqil bihi mawazinahuma, wa a'zim bihi ujurahuma, wa alhiqhu bi-salihi salafi al-mu'minin, waj'alhu fi kafalati Ibrahim, wa qihi bi-rahmatika 'adhab al-jahim.",
         "O Allah, let him be a treasure for his parents, one who goes ahead of them, a reward, and an intercessor who is answered. Make their scales heavy with him and their reward great. Join him with the righteous believers who went before, place him in the care of Ibrahim, and by Your mercy keep him from the punishment of the Fire.", AH)]),
  st("Fourth Takbir, then Salam", ["Raise your hands, say 'Allahu akbar', and stand for a moment.", "Give one Salam."], AH, "28|1", "Pillar")]) }

SCH["wudu"], SCH["ghusl"], SCH["janazah"] = wudu, ghusl, janazah
# every place must exist
FILE = {"t_umdat_salik": "umdat_salik", "t_safina": "safina", "t_abushuja": "abushuja", "t_akhdari": "akhdari", "t_risala_m": "risala_maliki", "t_qawanin": "qawanin", "t_akhsar": "akhsar", "t_zad_mustaqni": "zad_mustaqni", "t_minhaj": "minhaj"}
T = {k: load(f"texts/{v}.json")["sections"] for k, v in FILE.items()}; bad = 0; n = 0
for kind in ("wudu", "ghusl", "janazah"):
    for k, g in SCH[kind].items():
        for s in g["steps"]:
            b, i, j = s["ref"].split("|"); n += 1
            if int(i) >= len(T[b]) or ("p" in T[b][int(i)] and int(j) >= len(T[b][int(i)]["p"])): print("BAD", kind, k, s["t"], s["ref"]); bad += 1
            for x in s.get("says", []):
                w = re.sub("[^\u0621-\u064a]", "", x["ar"]); v = re.findall("[\u064b-\u0652]", x["ar"])
                if len(v) < len(w) * .5: print("few vowel marks", kind, k, x["label"])
json.dump(SCH, open(os.path.join(ROOT, "schools.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("steps", n, "bad", bad, os.path.getsize(os.path.join(ROOT, "schools.json")))
