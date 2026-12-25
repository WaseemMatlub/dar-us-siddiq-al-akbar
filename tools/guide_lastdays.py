"""Three things the sources say belong together: the Last Days and how to get ready, growing food and keeping animals, and the sports of the Sunnah.
Adds the guides "ready" and "grow" to data/guides.json, writes data/sports.json (with the Prophet's horses), and adds the lesson "aq_ready" and more
signs to data/learn.json. `ref` is the place in the app's own library (t_book|section|paragraph). Safe to run again."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "..", "data")
A, F, H, M = "رضي الله عنه", "رضي الله عنها", "رضي الله عنهما", "رضي الله عنهم"; S1, SM = "عليه السلام", "عليهم السلام"
def say(label, ar, tr, en, src): return {"label": label, "ar": ar, "tr": tr, "en": en, "src": src}
def S(t, do, src, ref="", says=(), note=None, more=None):
    d = {"t": t, "do": do, "src": src}
    if ref: d["ref"] = "t_" + ref
    if says: d["says"] = list(says)
    if note: d["note"] = note
    if more: d["more"] = more
    return d

READY = {"id": "ready", "group": "lastdays", "title": "Getting ready for the Last Day", "sub": "The signs, and what he ﷺ told us to do", "src": "Bukhari, Muslim, Abu Dawud, and Ibn Kathir's al-Nihayah fi al-Fitan", "steps": [
 S("It is near, and only Allah knows when", ["The Qur'an says that the Hour has drawn near.", "He ﷺ held up two fingers side by side and said that he ﷺ and the Hour were sent like those two.", "Nobody knows the date. We never set one, and we don't follow anybody who does."],
   "Qur'an, al-Qamar 54:1; Sahih al-Bukhari (5301)", "bukhari|523|9", more="Ibn Kathir says that no report which fixes the year of the Hour has a sound chain."),
 S("Signs we can already see", ["Knowledge is lifted and ignorance spreads.", "Trust is lost, and matters are given to people who are not fit for them.", "Time passes quickly, and earthquakes, killing and wealth increase.", "Poor shepherds compete in putting up tall buildings."],
   "Sahih al-Bukhari (59, 80 and 1036); Sahih Muslim (8)", "bukhari|105|0", note="These are here to wake us up, not to frighten us. We don't tie a sign to a news story or say how many years are left."),
 S("The ten great signs", ["The smoke, the Dajjal, the Beast, and the sun rising from the west.", f"'Isa ibn Maryam {S1} coming down, and Ya'juj and Ma'juj.", "Three places where the earth sinks: one in the east, one in the west and one in Arabia.", "Last, a fire from Yemen that drives people to where they will be gathered."],
   "Sahih Muslim (2901)", "muslim|654|8", more="None of these ten has come yet. Once the first appears, the others follow."),
 S("Ask yourself what you have prepared", ["A man asked him ﷺ when the Hour would be. He ﷺ asked: “What have you prepared for it?”", "The man said that he had only his love for Allah and His Messenger ﷺ.", "He ﷺ told him: “You will be with those you love.”"], "Sahih al-Bukhari (6167)", "bukhari|610|2"),
 S("Hurry to good deeds", ["Keep your five Prayers, and make up the ones you have missed.", "Turn back to Allah every day, put right what you owe people, and keep your word.", "Worship more, not less, when the world is in turmoil. He ﷺ said that this is like making Hijrah to him ﷺ."],
   "Sahih Muslim (118 and 2948)", "muslim|665|0"),
 S("Seek refuge in every Prayer", ["Say this in the last sitting, after the Salawat and before the Salam."], "Sahih Muslim (588)", "muslim|121|5",
   says=[say("Four things to ask protection from", "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
     "Allahumma inni a'udhu bika min 'adhabi jahannam, wa min 'adhabi al-qabr, wa min fitnati al-mahya wa al-mamat, wa min sharri fitnati al-masihi al-dajjal.",
     "O Allah, I seek refuge in You from the punishment of the Fire, from the punishment of the grave, from the trials of life and death, and from the evil of the trial of the Dajjal.", "Sahih Muslim (588)")]),
 S("Learn the first ten verses of al-Kahf", ["Whoever knows them by heart is protected from the Dajjal.", "Learn one verse a week, and you will have them in ten weeks."], "Sahih Muslim (809)", "muslim|169|6"),
 S("Keep away from trials", ["Don't go to look at the Dajjal, even out of curiosity. A man will go to him sure of his faith and end up following him.", "Do the same with smaller trials. Leave arguments, rumours and videos that shake your heart."], "Sunan Abi Dawud (4319)", "abudawud|1588|5"),
 S("Stay with the main body of the Muslims", [f"Hudhayfah {A} asked what to do when evil spreads. He ﷺ told him to stay with the main body of the Muslims and their leader, and to keep away from every breakaway group.", "Learn from teachers whose knowledge goes back, teacher by teacher, to him ﷺ."], "Sahih al-Bukhari (3606)", "bukhari|360|2"),
 S("Ask for a firm heart", ["He ﷺ said this more than any other Du'a at home."], "Jami' al-Tirmidhi (3522), in Riyad al-Salihin", "riyad|250|39",
   says=[say("Say it often", "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", "Ya muqalliba al-qulub, thabbit qalbi 'ala dinik.", "O Turner of hearts, keep my heart firm upon Your religion.", "Jami' al-Tirmidhi (3522)")]),
 S("Live simply, and from your own hands", ["He ﷺ said that a time is near when a Muslim's best wealth will be sheep, which he takes to the mountain tops and the places where rain falls, to keep his religion safe from trials.", "Grow some of your own food, keep animals if you can, and learn a useful skill."], "Sahih al-Bukhari (19)", "bukhari|2|1",
   more="A long narration in Sunan Ibn Majah (4077) says that three years of drought and hunger will come before the Dajjal, and that the believers will be kept going by saying La ilaha illa Allah, Allahu akbar, Subhan Allah and Alhamdulillah. Scholars have found weakness in its chain. Ibn Kathir quotes it in al-Nihayah."),
 S("Keep planting, and don't be afraid", ["If the Hour comes while you have a young palm in your hand, plant it if you can.", f"Good wins in the end. Al-Mahdi {A} will fill the earth with justice. 'Isa {S1} will come down and judge fairly, and there will be so much wealth that nobody will need charity."],
   "al-Bukhari, al-Adab al-Mufrad (479); Sunan Abi Dawud (4282); Sahih al-Bukhari (2222)", "bukhari|222|7")]}

GROW = {"id": "grow", "group": "home", "title": "Grow your own food", "sub": "Plant, save seed and keep animals, the Sunnah way", "src": "Bukhari, Muslim, Abu Dawud and al-Sarakhsi's al-Mabsut, with practical advice", "steps": [
 S("Intend it for Allah", ["Whenever a person, an animal or a bird eats from what a Muslim has planted, it counts as charity for him.", "So plant to feed your family, and plant to give."], "Sahih al-Bukhari (2320)", "bukhari|234|0",
   more="Food from a shop is fine when it is halal. Growing some yourself lets you know what went into the soil, keeps old kinds of seed alive, and means that you rely on others less."),
 S("Know what it is worth", [f"Nobody eats better food than what his own hands have earned. Dawud {S1} ate from the work of his hands.", "Al-Sarakhsi says that most of our Hanafi scholars held farming to be better than trade, because its good reaches more of creation."], "Sahih al-Bukhari (2072); al-Mabsut, Book of Earning", "mabsut|2628|1"),
 S("Start small, this week", ["Grow mint, coriander, salad leaves or chillies on a sunny windowsill.", "Grow potatoes, tomatoes or beans in deep pots by the back door.", "When you want more room, ask your council about an allotment, or share a garden with your Masjid."], "Practical advice"),
 S("Choose seed that you can save", ["Look for “open-pollinated” or “heritage” on the packet. Those grow true, so you can keep the seed for next year.", "Seed saved from an F1 hybrid won't grow the same plant again.", "Peas, beans, lettuce and tomatoes are the easiest to begin with."], "Royal Horticultural Society, F1 hybrids"),
 S("Plant it and look after it", ["Say Bismillah as you plant.", "Feed the soil with compost, water in the cool of the day, and pick pests off by hand before you reach for a spray.", "Give each child one plant to look after."], "Practical advice"),
 S("Give the first fruit to a child", ["When the first fruit of the year was brought to him ﷺ, he ﷺ made this Du'a, then called the youngest child there and gave it to them."], "Sahih Muslim (1373)", "muslim|297|9",
   says=[say("When you see the first fruit", "اللَّهُمَّ بَارِكْ لَنَا فِي ثَمَرِنَا، وَبَارِكْ لَنَا فِي مَدِينَتِنَا، وَبَارِكْ لَنَا فِي صَاعِنَا، وَبَارِكْ لَنَا فِي مُدِّنَا",
     "Allahumma barik lana fi thamarina, wa barik lana fi madinatina, wa barik lana fi sa'ina, wa barik lana fi muddina.", "O Allah, bless us in our fruit, bless us in our city, and bless us in our measures, the large and the small.", "Sahih Muslim (1373)")]),
 S("Give its due and waste nothing", ["Allah tells us to eat of the fruit when it ripens, to give what is due on the day of harvest, and not to waste.", "Send some to your neighbours and to anybody in need. Turn the peelings into compost."], "Qur'an, al-An'am 6:141; Tafsir al-Jalalayn", "jalalayn|53|21", note="If you farm to sell, ask a scholar about 'Ushr, the Zakat of the harvest."),
 S("Save your seed", ["Let your best plants ripen fully.", "Dry the seed, then keep it cool, dry and labelled with the name and the year.", "Swap some with other families, so that no kind is lost."], "Practical advice"),
 S("Plant a tree", ["What people eat from it, what is stolen from it, and what birds and animals take from it are all charity for whoever planted it.", "Apples, plums, figs and pears grow well in Britain."], "Sahih Muslim (1552)", "muslim|352|6"),
 S("Keep animals", [f"Every Prophet {SM} looked after sheep, and he ﷺ did too.", "Hens are a good way to begin. Give them room, shade, clean water and a house that a fox can't open.", "Goats and sheep need land, company and a vet. Learn from a farmer first."], "Sahih al-Bukhari (2262)", "bukhari|227|2",
   note="In England and Wales you must register within a month of getting any bird, even a single hen. Scotland has its own register."),
 S("Be kind to every living thing", ["He ﷺ told of a man who gave water to a thirsty dog, and Allah forgave him. He ﷺ said that there is a reward for kindness to every living creature.", "If you slaughter, learn it from somebody who knows. Sharpen the blade first, and let the animal rest."], "Sahih al-Bukhari (2363); Sahih Muslim (1955)", "bukhari|238|0"),
 S("Share the work", ["If you have no land, work somebody else's for a share of what grows. He ﷺ made this agreement with the people of Khaybar.", "A few families together can look after far more than one alone."], "Sahih al-Bukhari (2285); Sahih Muslim (1551)", "muslim|352|0")]}

G = json.load(open(os.path.join(D, "guides.json"))); G = [g for g in G if g["id"] not in ("ready", "grow")]; i = next(k for k, g in enumerate(G) if g["id"] == "umrah"); G[i:i] = [READY, GROW]
json.dump(G, open(os.path.join(D, "guides.json"), "w"), ensure_ascii=False, separators=(",", ":"))

# ---------------------------------------------------------------- the sports of the Sunnah
P = lambda x, src, ref="": {"x": x, "src": src, **({"ref": "t_" + ref} if ref else {})}
SPORTS = [
 {"k": "archery", "t": "Archery", "ar": "الرَّمْيُ", "why": [
   P(f"He ﷺ came upon some men shooting arrows and said: “Shoot, for your father was an archer.” He ﷺ meant Isma'il {S1}.", "Sahih al-Bukhari (2899)", "bukhari|292|2"),
   P("On the Minbar he ﷺ recited the verse about getting strength ready, and said three times that strength is shooting.", "Sahih Muslim (1917), in Riyad al-Salihin", "riyad|234|63")],
  "do": ["Join a club with a coach, and ask from what age they teach.", "Begin with a light bow and a big target close by.", "Say Bismillah, and only ever point an arrow at the target."],
  "adab": P("Never use a living creature as a target. He ﷺ forbade it.", "Sahih Muslim (1957)", "muslim|454|0")},
 {"k": "ride", "t": "Horse riding", "ar": "رُكُوبُ الْخَيْلِ", "why": [
   P("He ﷺ said that good is tied to the forelocks of horses until the Day of Rising.", "Sahih al-Bukhari (2850)", "bukhari|287|5"),
   P(f"He ﷺ held races between the horses of Madinah, and Ibn 'Umar {H} rode in them.", "Sahih al-Bukhari (420)", "bukhari|42|9")],
  "do": ["Learn to groom, feed and lead a horse before you ride it.", "Go to a riding school with a calm pony, and always wear a helmet.", "Say the Du'a of riding once you are in the saddle."],
  "say": say("When you are in the saddle", "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", "Subhana alladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina la-munqalibun.", "Glory be to Him who put this at our service, when we could not have done it ourselves. And to our Lord we will surely return.", "Qur'an, al-Zukhruf 43:13–14; Sahih Muslim (1342)"),
  "adab": P("Never hit an animal on the face. He ﷺ forbade it.", "Sahih Muslim (2116)", "muslim|496|6")},
 {"k": "swim", "t": "Swimming", "ar": "السِّبَاحَةُ", "why": [
   P(f"'Umar {A} wrote to Abu 'Ubaydah {A}: teach your children to swim, and teach your fighters to shoot.", "Musnad Ahmad (323)"),
   P("In one narration he ﷺ counted learning to swim among the pastimes that are never wasted, along with training a horse and shooting.", "al-Nasa'i, al-Sunan al-Kubra (8889)")],
  "do": ["Learn from a qualified teacher, and never swim alone.", "Begin where you can stand, and learn to float before you learn to race.", "Learn how to help somebody in trouble without going in after them."],
  "adab": P("Brothers cover from the navel to below the knee in loose shorts. Sisters wear loose, full swimwear at times set aside for women.", "Nur al-Idah, on what must be covered")},
 {"k": "run", "t": "Running", "ar": "الْجَرْيُ", "why": [
   P(f"'A'ishah {F} raced him ﷺ on foot during a journey, and she won. Later they raced again and he ﷺ won. He ﷺ said: “This one is for that one.”", "Sunan Abi Dawud (2578)", "abudawud|905|1"),
   P(f"Salamah ibn al-Akwa' {A} raced a man of the Ansar whom nobody could beat, with his ﷺ permission, and won.", "Tabyin al-Haqa'iq, on races", "tabyin|865|11")],
  "do": ["Race your family. It is a Sunnah for husbands and wives too.", "Start with a brisk walk, then run a little further each week."],
  "adab": P("Lose well. When a Bedouin's young camel beat his ﷺ fast she-camel, he ﷺ said that Allah raises nothing in this world without bringing it down again.", "Sahih al-Bukhari (2872)", "bukhari|289|7")},
 {"k": "wrestle", "t": "Wrestling", "ar": "الْمُصَارَعَةُ", "why": [
   P(f"Rukanah {A} was a very strong man. He wrestled him ﷺ, and he ﷺ put him down.", "Sunan Abi Dawud (4078); Ibn Hisham", "abudawud|1515|2"),
   P("He ﷺ said that the strong one is not the one who throws people down. The strong one controls himself when he is angry.", "Sahih al-Bukhari (6114)", "bukhari|605|0")],
  "do": ["Wrestling, judo and jiu-jitsu all teach holds and throws. Choose a club that keeps you safe.", "Learn how to fall before you learn how to throw.", "Give Salam and shake hands instead of bowing. We bow to Allah alone."],
  "adab": P("Keep away from the face. He ﷺ told us to avoid it, even in a fight. Brothers train with brothers and sisters with sisters, with the 'awrah covered.", "Sahih al-Bukhari (2559)", "bukhari|257|10")}]
MORE = [P(f"Spears. Men from Abyssinia practised with their spears in his ﷺ Masjid, and he ﷺ let 'A'ishah {F} watch for as long as she liked.", "Sahih al-Bukhari (455 and 5190)", "bukhari|513|3"),
 P("Walking. He ﷺ walked with energy, leaning forward as if he were coming down a slope.", "al-Tirmidhi, al-Shama'il", "shamail|1|4"),
 P("Strength. He ﷺ said that the strong believer is better and more beloved to Allah than the weak one, and that there is good in both.", "Sahih Muslim (2664)", "muslim|606|12")]
RULES = [P("Races on foot, on horses and on camels are allowed, and so are shooting contests. Al-Mawsili calls it recommended to learn whatever keeps you able.", "al-Ikhtiyar, on races and shooting", "ikhtiyar|876|0"),
 P("One side may offer a prize, or somebody else may. It is haram when both sides put money in and the winner takes it, because that is gambling.", "Kanz al-Daqa'iq", "kanz|198|77")]
NW, IK = "al-Nawawi's Seerah", "Ibn Kathir, al-Fusul"; NR = "nawawi_seerah|14|0"
HORSES = [
 {"k": "sakb", "n": "Al-Sakb", "ar": "السَّكْبُ", "m": "Pouring water, because it ran so smoothly", "look": "A bay with a white blaze and white feet, all but the right foreleg.", "x": "The first horse he ﷺ owned, and the first he ﷺ rode into battle.", "src": f"{NW}; Ibn al-Qayyim, Zad al-Ma'ad", "ref": "t_" + NR},
 {"k": "murtajiz", "n": "Al-Murtajiz", "ar": "الْمُرْتَجِزُ", "m": "The one who chants, because of its beautiful neigh", "look": "Grey.", "x": f"He ﷺ bought it from a Bedouin. The man later denied the sale, and Khuzaymah ibn Thabit {A} bore witness for him ﷺ.", "src": f"{NW}; Zad al-Ma'ad", "ref": "t_" + NR},
 {"k": "sabhah", "n": "Sabhah", "ar": "سَبْحَةُ", "m": "The swimmer, because it stretched its legs so far as it ran", "look": "A chestnut mare.", "x": "He ﷺ raced her, and she came first.", "src": f"{IK}; al-Sirah al-Halabiyyah", "ref": "t_fusul|73|1"},
 {"k": "luhayf", "n": "Al-Luhayf", "ar": "اللُّحَيْفُ", "m": "The one who covers, because its tail was so long that it swept the ground", "look": "A very long tail. The books we used don't give its colour.", "x": f"It was kept in the garden of the family of Sahl ibn Sa'd {A}.", "src": "Sahih al-Bukhari (2855); al-Sirah al-Halabiyyah", "ref": "t_bukhari|288|0"},
 {"k": "ward", "n": "Al-Ward", "ar": "الْوَرْدُ", "m": "The Arabic name for a reddish coat, between bay and chestnut", "look": "Reddish, as its name says.", "x": f"A gift from Tamim al-Dari {A}. He ﷺ gave it to 'Umar {A}.", "src": NW, "ref": "t_" + NR},
 {"k": "", "n": "Lizaz", "ar": "لِزَازٌ", "m": "", "look": "The books we used don't give its colour.", "x": "A gift from al-Muqawqis, the ruler of Egypt.", "src": NW, "ref": "t_" + NR},
 {"k": "", "n": "Al-Zarib", "ar": "الظَّرِبُ", "m": "A small hill, because it was so strong", "look": "The books we used don't give its colour.", "x": "A gift from Farwah ibn 'Amr al-Judhami رحمه الله.", "src": NW, "ref": "t_" + NR}]
json.dump({"L": SPORTS, "more": MORE, "rules": RULES, "horses": HORSES}, open(os.path.join(D, "sports.json"), "w"), ensure_ascii=False, separators=(",", ":"))

# ---------------------------------------------------------------- the lessons
R = lambda s: dict(zip("bij", (lambda b, i, j: ("t_" + b, int(i), int(j)))(*s.split("|"))))
L = json.load(open(os.path.join(D, "learn.json"))); U = next(u for u in L if u["id"] == "aqeedah"); LS = U["lessons"]; sg = next(l for l in LS if l["id"] == "aq_signs")
sg["about"] = "The small signs, the great signs, and what they are for."
NEWC = [{"t": "The small signs", "x": "The small signs come first, and we can already see many of them. Knowledge is lifted and ignorance spreads. Trust is lost, and time seems to pass quickly.", "src": "Sahih al-Bukhari (80, 59 and 1036)", "ref": R("bukhari|8|1")},
 {"t": "The ten great signs", "x": f"He ﷺ named ten: the smoke, the Dajjal, the Beast, the sun rising from the west, 'Isa {S1} coming down, Ya'juj and Ma'juj, three places where the earth sinks, and a fire from Yemen.", "src": "Sahih Muslim (2901)", "ref": R("muslim|654|8")}]
sg["cards"] = [c for c in sg["cards"] if c["t"] not in [n["t"] for n in NEWC]]; sg["cards"][1:1] = [NEWC[0]]; k = next(i for i, c in enumerate(sg["cards"]) if c["t"] == "Fortune-tellers"); sg["cards"][k:k] = [NEWC[1]]
NQ = {"q": "Which is a small sign of the Hour, seen before the great ones?", "a": "Knowledge is lifted and ignorance spreads", "w": ["The sun rises from the west", "Ya'juj and Ma'juj break out", "The Beast comes out of the earth"], "why": "The other three are among the ten great signs. The small signs come before them, and we can already see many.", "src": "Sahih al-Bukhari (80)", "ref": R("bukhari|8|1")}
sg["checks"] = [c for c in sg["checks"] if c["q"] != NQ["q"]] + [NQ]
RD = {"id": "aq_ready", "title": "Getting ready for the Hour", "about": "What he ﷺ told us to do, so that we are hopeful and not afraid.", "cards": [
 {"t": "It is near", "ar": "", "x": "The Hour has drawn near, and the moon has split.", "src": "Qur'an, al-Qamar 54:1", "q": [54, 1], "listen": [[54, 1, 1, "Listen"]], "ref": R("jalalayn|191|0")},
 {"t": "Only Allah knows when", "x": "Nobody knows the date, not even an angel or a Prophet. So we never guess a year, and we don't follow anybody who does.", "src": "Sahih Muslim (8), the Hadith of Jibril عليه السلام", "ref": R("muslim|9|0")},
 {"t": "What have you prepared?", "x": "A man asked him ﷺ when the Hour would be. He ﷺ asked him: “What have you prepared for it?” He had only his love for Allah and His Messenger ﷺ. He ﷺ said: “You will be with those you love.”", "src": "Sahih al-Bukhari (6167)", "ref": R("bukhari|610|2")},
 {"t": "Your shield from the Dajjal", "x": "Learn the first ten verses of Surah al-Kahf by heart. In every Prayer, before the Salam, ask Allah to protect you from his trial.", "src": "Sahih Muslim (809 and 588)", "ref": R("muslim|169|6")},
 {"t": "Hold on to worship", "x": "When the world is in turmoil, pray more and argue less. He ﷺ said that worship at such a time is like making Hijrah to him ﷺ.", "src": "Sahih Muslim (2948)", "ref": R("muslim|665|0")},
 {"t": "Live from your own hands", "x": "He ﷺ said that a time is near when a Muslim's best wealth will be sheep, kept in the hills where rain falls. Growing food and looking after animals is part of being ready.", "src": "Sahih al-Bukhari (19)", "ref": R("bukhari|2|1")},
 {"t": "Plant, even then", "x": "He ﷺ said that if the Hour comes while you have a young palm in your hand, plant it if you can. We keep doing good until the very end.", "src": "al-Bukhari, al-Adab al-Mufrad (479)"},
 {"t": "Good wins in the end", "x": f"'Isa {S1} will come down, end the Dajjal and judge fairly. The earth will be filled with justice. So we get ready with hope.", "src": "Sahih al-Bukhari (2222); Sunan Abi Dawud (4282)", "ref": R("bukhari|222|7")}],
 "checks": [
 {"q": "Somebody online says that the Hour will come in a certain year. What do you do?", "a": "Leave it, because only Allah knows when", "w": ["Share it, so that people wake up", "Believe it if he shows enough signs", "Wait for the year to see if he is right"], "why": "When he ﷺ was asked about the Hour, he ﷺ said that the one asked knew no more about it than the one asking.", "src": "Sahih Muslim (8)", "ref": R("muslim|9|0")},
 {"q": "A man asked him ﷺ when the Hour would come. What did he ﷺ ask in return?", "a": "What have you prepared for it?", "w": ["Which of the signs have you seen?", "Why are you afraid of it?", "Who told you that it was near?"], "why": "The question that helps us is not when it comes, but whether we are ready.", "src": "Sahih al-Bukhari (6167)", "ref": R("bukhari|610|2")},
 {"q": "Which verses protect whoever learns them from the Dajjal?", "a": "The first ten of al-Kahf", "w": ["The last ten of al-Baqarah", "The first ten of Ya Sin", "The whole of al-Mulk"], "why": "He ﷺ said that whoever learns ten verses from the start of al-Kahf is protected from him.", "src": "Sahih Muslim (809)", "ref": R("muslim|169|6")},
 {"q": "You hear that the Dajjal has appeared near your town. What did he ﷺ tell us to do?", "a": "Keep far away from him", "w": ["Go and argue with him", "Go and look, then leave", "Wait for him in the Masjid"], "why": "A man will go to him sure of his faith and end up following him, because of the doubts he spreads.", "src": "Sunan Abi Dawud (4319)", "ref": R("abudawud|1588|5")},
 {"q": "You are planting a young palm and the Hour begins. What should you do?", "a": "Plant it if you can", "w": ["Leave it and run", "Give it to somebody younger", "Throw it down and weep"], "why": "Doing good is never wasted, even at the very end.", "src": "al-Bukhari, al-Adab al-Mufrad (479)"}],
 "more": [{"k": "multi", "q": "Which of these did he ﷺ tell us to do to get ready? Choose all that are", "why": "He ﷺ told us to seek refuge in the Prayer, to learn from al-Kahf and to hold on to worship. He ﷺ never gave a date.", "src": "Sahih Muslim (588, 809 and 2948)", "ref": R("muslim|121|5"), "a": ["Ask for protection from the Dajjal in the Prayer", "Learn ten verses of al-Kahf", "Worship more when there is turmoil"], "w": ["Work out the year it will come", "Stop planting and building"]}]}
LS[:] = [l for l in LS if l["id"] != "aq_ready"]; LS.insert(next(i for i, l in enumerate(LS) if l["id"] == "aq_signs") + 1, RD)
import sys; sys.path.insert(0, HERE)
from learn_ayat import text
RD["cards"][0]["ar"] = text(54, 1, 1)
ST = {"id": "ad_strong", "title": "Keeping your body strong", "about": "Sport is a Sunnah, not a Fard. Here is what he ﷺ did and encouraged.", "cards": [
 {"t": "The strong believer", "x": "He ﷺ said that the strong believer is better and more beloved to Allah than the weak one, and that there is good in both. Sport is not Fard, but a strong body helps you to pray, fast and serve others.", "src": "Sahih Muslim (2664)", "ref": R("muslim|606|12")},
 {"t": "Shoot and ride", "x": "He ﷺ told people to practise archery. He ﷺ also said that good is tied to the forelocks of horses until the Day of Rising.", "src": "Sahih al-Bukhari (2899 and 2850)", "ref": R("bukhari|292|2")},
 {"t": "Swim", "x": f"'Umar {A} wrote to the Muslims of Sham and told them to teach their children to swim.", "src": "Musnad Ahmad (323)"},
 {"t": "Run together", "x": f"'A'ishah {F} raced him ﷺ on a journey and won. Years later they raced again and he ﷺ won. He ﷺ said: “This one is for that one.”", "src": "Sunan Abi Dawud (2578)", "ref": R("abudawud|905|1")},
 {"t": "The strongest of all", "x": f"He ﷺ wrestled Rukanah {A}, who was very strong, and put him down. But he ﷺ taught that the strong one is whoever controls himself when he is angry.", "src": "Sunan Abi Dawud (4078); Sahih al-Bukhari (6114)", "ref": R("bukhari|605|0")},
 {"t": "On the mat and on the pitch", "x": "Never hit the face. Don't bow to an opponent or a coach, because we bow to Allah alone. Give Salam and shake hands. Keep the 'awrah covered, and don't miss a Prayer for a game.", "src": "Sahih al-Bukhari (2559); Jami' al-Tirmidhi (2728)", "ref": R("riyad|143|3")},
 {"t": "Races and prizes", "x": "Contests are allowed, and one side or somebody else may give a prize. It is Haram when both sides put money in and the winner takes it, because that is gambling.", "src": "Kanz al-Daqa'iq", "ref": R("kanz|198|77")}],
 "checks": [
 {"q": "Is sport Fard on every Muslim?", "a": "No, but it is encouraged", "w": ["Yes, once every week", "Yes, but only for men", "No, and it is better left"], "why": "He ﷺ did it and encouraged it, and said that the strong believer is more beloved to Allah.", "src": "Sahih Muslim (2664)", "ref": R("muslim|606|12")},
 {"q": "Two friends each put in £10 for a race, and the winner keeps it all. What is the ruling?", "a": "Haram, because it is gambling", "w": ["Allowed, because they are racing", "Allowed, if both of them agree", "Disliked, but the money is Halal"], "why": "A prize may come from one side or from somebody else, but not from both sides.", "src": "Kanz al-Daqa'iq", "ref": R("kanz|198|77")},
 {"q": "An uncle offers a bike to whichever child runs the fastest. Is that allowed?", "a": "Yes, because the runners put no money in", "w": ["No, because every prize is gambling", "No, unless every child gets one", "Yes, but only in a horse race"], "why": "The prize comes from somebody who isn't racing, so nobody loses anything.", "src": "Kanz al-Daqa'iq", "ref": R("kanz|198|77")},
 {"q": "Who did he ﷺ say is truly strong?", "a": "The one who controls himself when he is angry", "w": ["The one who throws everybody down", "The one who never loses a race", "The one who can lift the most"], "why": "Holding back your anger is harder than winning a fight.", "src": "Sahih al-Bukhari (6114)", "ref": R("bukhari|605|0")},
 {"q": "Your coach asks everybody to bow before the match. What do you do?", "a": "Give Salam and shake hands instead", "w": ["Bow only a little", "Bow, because it is only a custom", "Bow, but say Bismillah first"], "why": "He ﷺ was asked if a man may bow to his brother, and he ﷺ said no. He ﷺ said yes to shaking hands.", "src": "Jami' al-Tirmidhi (2728)", "ref": R("riyad|143|3")}],
 "more": [{"k": "multi", "q": "Which of these did he ﷺ do or encourage? Choose all that are", "why": "He ﷺ raced, wrestled and told people to shoot. He ﷺ forbade using a living creature as a target.", "src": "Bukhari, Muslim and Abu Dawud", "ref": R("muslim|454|0"), "a": ["Racing on foot", "Archery", "Wrestling"], "w": ["Shooting at a live bird", "Betting on who will win"]}]}
AD = next(u for u in L if u["id"] == "adab")["lessons"]; AD[:] = [l for l in AD if l["id"] != "ad_strong"]; AD.insert(next(i for i, l in enumerate(AD) if l["id"] == "ad_sleep") + 1, ST)
json.dump(L, open(os.path.join(D, "learn.json"), "w"), ensure_ascii=False, separators=(",", ":"))
print("guides", len(G), "sports", len(SPORTS), "horses", len(HORSES), "aqeedah lessons", len(LS), RD["cards"][0]["ar"])
