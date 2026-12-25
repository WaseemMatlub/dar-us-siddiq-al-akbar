"""The Daily Du'as subject: Abu Bakr and Amaya teach the Du'as of the day, part by part. Wording from data/duas.json (al-Adhkar and the Hadith books) and the Qur'an.
Run from the top folder: python3 tools/authored_duas.py  (writes the subject into data/learn.json)"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import learn_ayat
P = "data/learn.json"
def verse(s, a, i=0, j=None): return learn_ayat.simple(" ".join(learn_ayat.Q[s - 1]["verses"][a - 1]["text"].split()[i:j]))  # words i to j of a verse, straight from the Mushaf text
def V(*a): t = verse(*a); return t[0] + t[1:3].replace("\u0651", "") + t[3:]   # said on its own: the doubling that joins it to the word before is left off
R = lambda b, i, j=None: {"b": "t_" + b, "i": i, **({} if j is None else {"j": j})}
def kid(t, x, who, pose, src, ref=None): return {"t": t, "x": x, "kid": [who, pose], "src": src, **({"ref": ref} if ref else {})}
def dua(t, ar, x, src, ref=None, **k): return {"t": t, "ar": ar, "x": x, "say": 1, "src": src, **({"ref": ref} if ref else {}), **k}
def card(t, x, src, ref=None): return {"t": t, "x": x, "src": src, **({"ref": ref} if ref else {})}
def aya(t, ar, x, src, listen, **k): return {"t": t, "ar": ar, "x": x, "listen": [[*listen, "Listen"]], "src": src, **k}   # words of the Qur'an: a reciter, never a machine voice
def parts(P2, src, ref=None, t="Part by part", say=1, listen=None): return {"t": t, "x": "", "parts": P2, **({"say": 1} if say else {}), **({"listen": [[*listen, "Listen"]]} if listen else {}), "src": src, **({"ref": ref} if ref else {})}
def q(s, a, w, why, src, ref=None, ar=None): return {"q": s, **({"ar": ar} if ar else {}), "a": a, "w": w, "why": why, "src": src, **({"ref": ref} if ref else {})}
def order(s, items, why, src, ref=None): return {"k": "order", "q": s, "items": items, "why": why, "src": src, **({"ref": ref} if ref else {})}
def match(s, pairs, why, src, ref=None): return {"k": "match", "q": s, "pairs": pairs, "why": why, "src": src, **({"ref": ref} if ref else {})}
def multi(s, a, w, why, src, ref=None): return {"k": "multi", "q": s, "a": a, "w": w, "why": why, "src": src, **({"ref": ref} if ref else {})}
def sort(s, bins, items, why, src, ref=None): return {"k": "sort", "q": s, "bins": bins, "items": items, "why": why, "src": src, **({"ref": ref} if ref else {})}
A = lambda pp: [x[0] for x in pp]
L = []
def lesson(id, title, about, cards, checks, more): L.append({"id": id, "title": title, "about": about, "cards": cards, "checks": checks, "more": more})

# 1 ---- waking
p = [["الْحَمْدُ لِلَّهِ", "Praise be to Allah"], ["الَّذِي أَحْيَانَا", "who gave us life"], ["بَعْدَ مَا أَمَاتَنَا", "after He caused us to die"], ["وَإِلَيْهِ النُّشُورُ", "and to Him is the return"]]; s, r = "Sahih al-Bukhari (6312)", R("bukhari", 624, 8)
lesson("du_wake", "Waking Up", "The first words of the day.", [
  kid("A new day", "Abu Bakr opens his eyes, and before anything else he thanks Allah. Sleep is like a small death, and he has been given his life back.", "abu", "yay", s, r),
  dua("Say this when you wake up", "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", "Praise be to Allah, who gave us life after He caused us to die, and to Him is the return.", s, r),
  parts(p, s, r)], [
  q("In this Du'a, what is sleep compared to?", "Death", ["A journey", "A blessing", "Forgetting"], "The Du'a thanks Allah for giving us life after He caused us to die, so waking up reminds us of the Day we are raised.", s, r),
  q("Which word means ‘He gave us life’?", "أَحْيَانَا", ["أَمَاتَنَا", "النُّشُورُ", "أَطْعَمَنَا"], "أَحْيَانَا is ‘He gave us life’ and أَمَاتَنَا is ‘He caused us to die’.", s, r),
  q("What does النُّشُورُ mean here?", "Being raised and returning to Allah", ["Getting out of bed", "The light of the morning", "The work of the day"], "On that Day everyone is raised, and all of us return to Him.", s, r)], [
  order("Put the Du'a for waking up in order", A(p), "First the praise, then the reason for it, then the return to Allah.", s, r),
  match("Match each part with its meaning", p, "Knowing the parts makes the whole Du'a easy to remember.", s, r)])

# 2 ---- the toilet
p = [["غُفْرَانَكَ", "I ask Your forgiveness"], ["الْحَمْدُ لِلَّهِ", "Praise be to Allah"], ["الَّذِي أَذْهَبَ عَنِّي الْأَذَى", "who took the harm away from me"], ["وَعَافَانِي", "and gave me well-being"]]; s, r = "al-Nawawi, al-Adhkar", R("adhkar", 9, 2); s1, r1 = "Sahih al-Bukhari (142)", R("bukhari", 14, 7); s2, r2 = "Imam al-Ghazali, Bidayat al-Hidayah", R("bidaya", 4, 0)
lesson("du_toilet", "Going to the Toilet", "One Du'a before you go in, and one after you come out.", [
  kid("Left foot in, right foot out", "Amaya goes in with her left foot and comes out with her right. She leaves outside anything with the name of Allah on it.", "amy", "point", s2, r2),
  dua("Before you go in", "بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", "In the name of Allah. O Allah, I seek refuge in You from male and female devils.", s1, r1),
  dua("When you have come out", "غُفْرَانَكَ، الْحَمْدُ لِلَّهِ الَّذِي أَذْهَبَ عَنِّي الْأَذَى وَعَافَانِي", "I ask Your forgiveness. Praise be to Allah, who took the harm away from me and gave me well-being.", s, r),
  parts(p, s, r)], [
  q("Which foot goes in first?", "The left", ["The right", "Either one", "The one nearest the door"], "The left foot goes in first and the right foot comes out first. For the Masjid it is the other way round.", s2, r2),
  q("Amaya has just come out. Which one does she say?", "غُفْرَانَكَ", ["أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", "تَوَكَّلْتُ عَلَى اللَّهِ", "افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"], "She asks forgiveness and thanks Allah for her health. The words about seeking refuge are said before going in.", s, r),
  q("What does أَعُوذُ بِكَ mean?", "I seek refuge in You", ["I ask You for good", "I put my trust in You", "I turn to You in repentance"], "أَعُوذُ بِكَ asks for protection.", s1, r1)], [
  order("Put the Du'a for coming out in order", A(p), "Forgiveness first, then praise, then what Allah has done for us.", s, r),
  sort("Before going in, or after coming out?", ["Going in", "Coming out"], [["Left foot first", 0], ["Right foot first", 1], ["أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", 0], ["غُفْرَانَكَ", 1]], "Seek refuge before you go in, and give thanks when you are out.", s2, r2)])

# 3 ---- after wudu
p = [["أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ", "I bear witness that there is no god but Allah"], ["وَحْدَهُ لَا شَرِيكَ لَهُ", "alone, with no partner"], ["وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ", "and I bear witness that Muhammad is His servant and Messenger"], ["اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ", "O Allah, make me one of those who repent"], ["وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ", "and make me one of those who purify themselves"]]; s, r = "al-Nawawi, al-Adhkar, after Wudu", R("adhkar", 11, 1); s1, r1 = "Sahih Muslim (234)", R("adhkar", 11, 2)
lesson("du_wudu", "After Wudu", "Eight gates are opened for the one who says it.", [
  kid("Eight gates", "Abu Bakr dries his hands and says the Shahadah. For the one who says it after Wudu, the eight gates of Paradise are opened, and he goes in by whichever he likes.", "abu", "yay", s1, r1),
  dua("Say this after Wudu", "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ", "I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and Messenger. O Allah, make me one of those who repent, and make me one of those who purify themselves.", s, r),
  parts(p, s, r)], [
  q("What is opened for the one who says the Shahadah after Wudu?", "The eight gates of Paradise", ["The gates of the sky", "The gate of al-Rayyan", "The doors of provision"], "He goes in by whichever gate he likes. Al-Rayyan is the gate for those who fast.", s1, r1),
  q("Who are الْمُتَطَهِّرِينَ?", "Those who purify themselves", ["Those who repent", "Those who are patient", "Those who give charity"], "Those who repent are التَّوَّابِينَ. One word is for a clean heart and the other for a clean body.", s, r),
  q("Which word is missing?", "اجْعَلْنِي", ["ارْزُقْنِي", "ارْحَمْنِي", "اهْدِنِي"], "اجْعَلْنِي means ‘make me’.", s, r, ar="اللَّهُمَّ ــــ مِنَ التَّوَّابِينَ")], [
  order("Put the Du'a after Wudu in order", A(p), "The Shahadah comes first, then the two requests.", s, r),
  match("Match each part with its meaning", p[1:], "The last two both begin with ‘make me one of’.", s, r)])

# 4 ---- home
p = [["بِسْمِ اللَّهِ", "In the name of Allah"], ["تَوَكَّلْتُ عَلَى اللَّهِ", "I put my trust in Allah"], ["لَا حَوْلَ وَلَا قُوَّةَ", "There is no power and no strength"], ["إِلَّا بِاللَّهِ", "except by Allah"]]; s, r = "Abu Dawud (5095) and al-Tirmidhi (3426)", R("abudawud", 1811, 1); s1, r1 = "Sunan Abi Dawud (5096)", R("abudawud", 1812, 0)
lesson("du_home", "Leaving and Coming Home", "Guided, protected and looked after, all day long.", [
  kid("At the front door", "Abu Bakr is off to school. He stops at the door and makes his Du'a, and it is said to him: you are guided, looked after and protected. Shaytan moves away from him.", "abu", "hi", s, r),
  dua("When you leave home", "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "In the name of Allah. I put my trust in Allah. There is no power and no strength except by Allah.", s, r),
  parts(p, s, r),
  dua("When you come home", "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ، وَخَيْرَ الْمَخْرَجِ، بِاسْمِ اللَّهِ وَلَجْنَا، وَبِاسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا", "O Allah, I ask You for the good of entering and the good of leaving. In the name of Allah we enter, in the name of Allah we leave, and on Allah our Lord we rely. Then greet your family with Salam.", s1, r1)], [
  q("Amaya comes home from school. Which Du'a does she say?", "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ", ["بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"], "She asks for the good of entering and leaving. The one with ‘I put my trust in Allah’ is for going out.", s1, r1),
  q("After her Du'a at the door, what does she do next?", "Greets her family with Salam", ["Prays two Rak'ahs", "Recites Ayat al-Kursi", "Says it twice more"], "The Hadith ends: then let him greet his family with Salam.", s1, r1),
  q("What does تَوَكَّلْتُ mean?", "I put my trust", ["I ask", "I give thanks", "I seek refuge"], "Tawakkul is relying on Allah while you do your part.", s, r)], [
  order("Put the Du'a for leaving home in order", A(p), "His name first, then trust in Him, then the reason: all power is His.", s, r),
  multi("What is said to the one who leaves home with this Du'a? Choose all three", ["You are guided", "You are looked after", "You are protected"], ["You are forgiven", "You are victorious"], "And Shaytan moves away from him.", s, r)])

# 5 ---- eating
p = [["الْحَمْدُ لِلَّهِ", "Praise be to Allah"], ["الَّذِي أَطْعَمَنِي هَذَا", "who fed me this"], ["وَرَزَقَنِيهِ", "and provided it for me"], ["مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ", "with no power or strength from me"]]; s, r = "Sahih al-Bukhari (5376)", R("bukhari", 531, 3); s1, r1 = "Abu Dawud (3767) and al-Tirmidhi (1858)", R("adhkar", 178, 1); s2, r2 = "al-Tirmidhi (3458)", R("adhkar", 189, 14)
lesson("du_eat", "Before and After Eating", "Begin with His name and end with His praise.", [
  kid("Three manners at the table", "Our Prophet Muhammad ﷺ taught a young boy three things: say Bismillah, eat with your right hand, and eat from what is near you. Abu Bakr does all three.", "abu", "dates", s, r),
  dua("If you forget Bismillah at the start", "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ", "In the name of Allah, at its beginning and at its end. Say it as soon as you remember.", s1, r1),
  dua("After you have eaten", "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ", "Praise be to Allah, who fed me this and provided it for me, with no power or strength from me. Whoever says it has his past sins forgiven.", s2, r2),
  parts(p, s2, r2)], [
  q("Abu Bakr is halfway through his lunch when he remembers he didn't say Bismillah. What does he say?", "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ", ["الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا", "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ", "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ"], "It means ‘in the name of Allah, at its beginning and at its end’, so the whole meal is covered.", s1, r1),
  q("What is promised to the one who says the Du'a after eating?", "His past sins are forgiven", ["His food is doubled", "His Du'as are answered that day", "Seventy angels pray for him"], "Al-Tirmidhi called this Hadith good (Hasan).", s2, r2),
  q("Which word means ‘He fed me’?", "أَطْعَمَنِي", ["رَزَقَنِيهِ", "كَسَانِي", "عَافَانِي"], "رَزَقَنِيهِ is ‘He provided it for me’, كَسَانِي is ‘He clothed me’ and عَافَانِي is ‘He gave me well-being’.", s2, r2)], [
  multi("What did Muhammad ﷺ teach the boy at the table? Choose all three", ["Say Bismillah", "Eat with your right hand", "Eat from what is near you"], ["Wait for the eldest to begin", "Eat in silence"], "The boy was 'Umar ibn Abi Salamah رضي الله عنهما, and he said he ate that way ever after.", s, r),
  order("Put the Du'a after eating in order", A(p), "Praise, the food, the provision, and then admitting that none of it came from our own strength.", s2, r2)])

# 6 ---- the masjid
p = [["اللَّهُمَّ افْتَحْ لِي", "O Allah, open for me"], ["أَبْوَابَ رَحْمَتِكَ", "the doors of Your mercy"], ["اللَّهُمَّ إِنِّي أَسْأَلُكَ", "O Allah, I ask You"], ["مِنْ فَضْلِكَ", "of Your bounty"]]; s, r = "Sahih Muslim (713)", R("muslim", 149, 9); s1, r1 = "al-Nawawi, al-Adhkar", R("adhkar", 12, 11); s2, r2 = "al-Nawawi, al-Adhkar", R("adhkar", 12, 12)
lesson("du_masjid", "Entering and Leaving the Masjid", "Ask for mercy going in and bounty coming out.", [
  kid("Right foot in, left foot out", "Amaya steps into the Masjid with her right foot. She sends Salam on Muhammad ﷺ first, and then she makes her Du'a.", "amy", "hi", s1, r1),
  dua("When you go in", "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", "O Allah, open for me the doors of Your mercy.", s, r),
  dua("When you leave", "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ", "O Allah, I ask You of Your bounty.", s, r),
  parts(p, s, r, "Both Du'as, part by part")], [
  q("What does Amaya do before the Du'a for entering?", "Sends Salam on Muhammad ﷺ", ["Recites al-Fatihah", "Prays two Rak'ahs", "Makes Tasbih"], "‘When one of you enters the Masjid, let him send Salam on the Prophet, then say…’", s2, r2),
  q("Which word is missing?", "أَبْوَابَ", ["أَيَّامَ", "أَنْوَارَ", "أَسْبَابَ"], "أَبْوَاب are doors.", s, r, ar="اللَّهُمَّ افْتَحْ لِي ــــ رَحْمَتِكَ"),
  q("You are leaving the Masjid. What do you ask for?", "Allah's bounty", ["Allah's mercy", "Allah's protection", "Allah's forgiveness"], "Mercy is asked for on the way in, for worship. Bounty is asked for on the way out, for the day ahead.", s, r)], [
  sort("Going in, or coming out?", ["Going in", "Coming out"], [["Right foot first", 0], ["Left foot first", 1], ["أَبْوَابَ رَحْمَتِكَ", 0], ["مِنْ فَضْلِكَ", 1]], "It is the opposite of the toilet: the right foot goes in first and the left foot comes out first.", s1, r1),
  match("Match each part with its meaning", p, "The two Du'as are short, so learn them together.", s, r)])

# 7 ---- i'tikaf
s, r = "Radd al-Muhtar, from al-Fatawa al-Hindiyyah", R("radd", 390, 8); s1, r1 = "Tabyin al-Haqa'iq, on I'tikaf", R("tabyin", 143, 3); s2, r2 = "Radd al-Muhtar", R("radd", 39, 20)
lesson("du_itikaf", "I'tikaf in the Masjid", "One small intention that turns waiting into worship.", [
  kid("However long you stay", "Abu Bakr is early for the Prayer. As he goes in he intends I'tikaf, so every minute he sits there is worship. A voluntary I'tikaf has no shortest time.", "abu", "chest", s1, r1),
  dua("Make the intention", "نَوَيْتُ سُنَّةَ الِاعْتِكَافِ", "I intend the Sunnah of I'tikaf. The intention is made in the heart, and saying it helps you to make it.", s2, r2),
  card("Eating and sleeping there", "Eating, drinking and sleeping in the Masjid are disliked for someone who isn't in I'tikaf. So intend it first, make some Dhikr or pray, and then eat or rest. Leave the place as clean as you found it.", s, r)], [
  q("Abu Bakr wants to eat his dates in the Masjid. What should he do first?", "Intend I'tikaf, then make some Dhikr or pray", ["Ask everyone there if they mind", "Give something in charity", "Go and sit by the door"], "Then he may eat or rest, because he is now in I'tikaf.", s, r),
  q("What is the shortest time for a voluntary I'tikaf?", "There isn't one", ["From one Prayer to the next", "A full day and night", "Three days"], "If someone goes into the Masjid and intends I'tikaf until he leaves, it is valid. The one in the last ten days of Ramadan is different.", s1, r1),
  q("Where is the intention made?", "In the heart", ["On the tongue", "At the door", "In the first Prayer"], "The words help the heart, but the heart is what counts.", s2, r2)], [
  match("Match each word with its meaning", [["نَوَيْتُ", "I intend"], ["سُنَّةَ", "the Sunnah of"], ["الِاعْتِكَافِ", "staying in the Masjid for worship"]], "Three words, and they go with you to every Masjid.", s2, r2),
  order("Put it in order for someone who wants to rest in the Masjid", ["Go in with the right foot", "Intend I'tikaf", "Make some Dhikr or pray", "Then eat or rest"], "The intention and the worship come before the rest.", s, r)])

# 8 ---- travel
p = [["سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا", "Glory be to the One who put this in our service"], ["وَمَا كُنَّا لَهُ مُقْرِنِينَ", "and we could not have done it ourselves"], ["وَإِنَّا إِلَى رَبِّنَا", "and to our Lord"], ["لَمُنْقَلِبُونَ", "we will surely return"]]; s, r = "Sahih Muslim (1342)", R("muslim", 292, 3)
lesson("du_travel", "Travelling", "For the car, the bus, the train and the plane.", [
  kid("Before you set off", "Amaya puts her seat belt on. She says Allahu Akbar three times, as Muhammad ﷺ did when he had settled on his camel, and then she makes her Du'a.", "amy", "point", s, r),
  dua("Say this when you set off", "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", "Glory be to the One who put this in our service, and we could not have done it ourselves, and to our Lord we will surely return.", s, r),
  parts(p, s, r),
  dua("For a long journey, add this", "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا، وَاطْوِ عَنَّا بُعْدَهُ", "O Allah, make this journey easy for us and shorten its distance.", s, r)], [
  q("What did Muhammad ﷺ say three times before this Du'a?", "Allahu Akbar", ["Bismillah", "Subhan Allah", "Alhamdulillah"], "Three Takbirs, and then the Du'a.", s, r),
  q("What does this Du'a remind every traveller of?", "The return to Allah", ["The people left at home", "The dangers of the road", "The reward for travelling"], "وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ: every journey is a reminder of the last one.", s, r),
  q("Which word is missing?", "سَخَّرَ", ["خَلَقَ", "وَهَبَ", "فَتَحَ"], "سَخَّرَ means He put it in our service, so that it does as we ask.", s, r, ar="سُبْحَانَ الَّذِي ــــ لَنَا هَذَا")], [
  order("Put the travel Du'a in order", A(p), "It is from the Qur'an, al-Zukhruf 43:13 and 14.", s, r),
  match("Match each part with its meaning", p, "Say it slowly the first few times.", s, r)])

# 9 ---- sleep
p = [["بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي", "In Your name, my Lord, I lay down my side"], ["وَبِكَ أَرْفَعُهُ", "and by You I raise it"], ["إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا", "If You take my soul, have mercy on it"], ["وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا", "and if You send it back, protect it"], ["بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ", "as You protect Your righteous servants"]]; s, r = "Sahih al-Bukhari (6320)", R("bukhari", 625, 6); s1, r1 = "Sahih al-Bukhari (247)", R("bukhari", 24, 12); s2, r2 = "al-Nawawi, al-Adhkar", R("adhkar", 5, 27); s3, r3 = "Sahih al-Bukhari (5017)", R("bukhari", 495, 8)
lesson("du_sleep", "Going to Sleep", "Give the night to Allah before you close your eyes.", [
  kid("Ready for bed", "Abu Bakr makes Wudu as he does for the Prayer, and then he lies down on his right side.", "abu", "sleep", s1, r1),
  dua("The short one", "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ", "In Your name, O Allah, I live and I die.", s2, r2),
  dua("As you lie down", "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ", "In Your name, my Lord, I lay down my side, and by You I raise it. If You take my soul, have mercy on it, and if You send it back, protect it as You protect Your righteous servants.", s, r),
  parts(p, s, r),
  card("The three Quls", "Every night Muhammad ﷺ put his palms together, blew into them, recited al-Ikhlas, al-Falaq and al-Nas, and wiped over as much of his body as he could. He did this three times.", s3, r3)], [
  q("Which side does Abu Bakr lie down on?", "The right", ["The left", "His back", "Whichever is more comfortable"], "‘Then lie down on your right side.’", s1, r1),
  q("Which of these is for going to sleep?", "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ", ["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا", "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ", "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ"], "‘In Your name, O Allah, I live and I die.’ The one that begins with praise is for waking up.", s2, r2),
  q("What does فَاحْفَظْهَا mean?", "Then protect it", ["Then forgive it", "Then raise it", "Then have mercy on it"], "If He sends the soul back, we ask Him to protect it.", s, r)], [
  order("Put the longer Du'a in order", A(p), "Lying down, getting up, and then the two things that could happen in the night.", s, r),
  multi("What did Muhammad ﷺ recite into his hands every night? Choose all three", ["al-Ikhlas", "al-Falaq", "al-Nas"], ["al-Kawthar", "al-'Asr"], "Then he ﷺ wiped them over his body, three times.", s3, r3)])

# 10, 11 ---- ayat al-kursi
K = [[V(2, 255, 0, 5), "Allah: there is no god but He"],
     [V(2, 255, 5, 7), "the Ever-Living, the One who sustains all"],
     [V(2, 255, 7, 12), "Neither drowsiness nor sleep takes Him"],
     [V(2, 255, 12, 19), "To Him belongs all that is in the heavens and on the earth"],
     [V(2, 255, 19, 26), "Who can intercede with Him except by His permission?"],
     [V(2, 255, 26, 32), "He knows what is before them and what is behind them"],
     [V(2, 255, 32, 40), "and they grasp nothing of His knowledge except what He wills"],
     [V(2, 255, 40, 44), "His Kursi extends over the heavens and the earth"],
     [V(2, 255, 44, 47), "and guarding them both does not tire Him"],
     [V(2, 255, 47, 50), "and He is the Most High, the Most Great"]]
s, r = "Qur'an, al-Baqarah 2:255", None; s1, r1 = "Sahih al-Bukhari (2311)", R("bukhari", 233, 0); s2, r2 = "Maraqi al-Falah, Dhikr after the Prayer", R("maraqi", 39, 4); LK = {"q": [2, 255], "listen": [[2, 255, 255, "Listen to the verse"]]}
def ayah(t, a, b): return {"t": t, "ar": verse(2, 255, *((0, 26) if a == 0 else (26, 50))), "x": ". ".join(x[1][0].upper() + x[1][1:] for x in K[a:b]).replace("?.", "?") + ("" if K[b-1][1].endswith("?") else "."), "src": s, **LK}
lesson("du_kursi1", "Ayat al-Kursi: The First Half", "Your guard for the night, learnt in five short parts.", [
  kid("A guard until morning", "Whoever recites Ayat al-Kursi when he goes to bed has a guard from Allah with him, and no Shaytan comes near him until morning. Amaya never misses it.", "amy", "sleep", s1, r1),
  ayah("The first half", 0, 5), parts(K[:5], s, r, say=0, listen=[2, 255, 255])], [
  q("What does this verse give the one who recites it at bedtime?", "A guard from Allah until morning", ["The reward of praying all night", "A palace in Paradise", "Good dreams"], "And no Shaytan comes near him until morning.", s1, r1),
  q("What does this name of Allah mean?", "The One who sustains all", ["The One who never dies", "The One who knows all", "The Most Great"], "Everything stands by Him, and He needs nothing. The name before it, الْحَيُّ, is the Ever-Living.", s, r, ar=V(2, 255, 6, 7)),
  q("Which part comes straight after this one?", K[2][0], [K[3][0], K[9][0], K[4][0]], "Neither drowsiness nor sleep takes Him.", s, r, ar=K[1][0])], [
  order("Put the first half in order", A(K[:5]), "Listen to the reciter and follow with your finger.", s, r),
  match("Match each part with its meaning", K[1:5], "Every part tells you something about Allah.", s, r)])
lesson("du_kursi2", "Ayat al-Kursi: The Second Half", "Five more parts, and you know the greatest verse.", [
  kid("After every Prayer too", "Whoever recites it after every Fard Prayer, nothing keeps him from Paradise except death. That is five times a day to practise.", "abu", "tasbih", s2, r2),
  ayah("The second half", 5, 10), parts(K[5:], s, r, say=0, listen=[2, 255, 255])], [
  q("Besides bedtime, when else should you recite it?", "After every Fard Prayer", ["Before every meal", "Only on Friday", "When it rains"], "It is read after the Prayer, with the Tasbih.", s2, r2),
  q("What does this part mean?", "Guarding them both does not tire Him", ["Nobody can grasp His knowledge", "Neither drowsiness nor sleep takes Him", "He knows what is behind them"], "The heavens and the earth are held by Him with no effort at all.", s, r, ar=K[8][0]),
  q("How does the verse end?", K[9][0], [K[8][0], K[1][0], "وَهُوَ السَّمِيعُ الْعَلِيمُ"], "He is the Most High, the Most Great.", s, r)], [
  order("Put the second half in order", A(K[5:]), "Now join the two halves together.", s, r),
  match("Match each part with its meaning", [K[5], K[7], K[8], K[9]], "Read it with its meaning in your heart.", s, r)])

# 12 ---- salawat
p = [["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", "O Allah, send blessings on Muhammad"], ["وَعَلَى آلِ مُحَمَّدٍ", "and on the family of Muhammad"], ["وَسَلِّمْ", "and give them peace"]]; s, r = "al-Nawawi, al-Adhkar", R("adhkar", 39, 8); s1, r1 = "Sahih Muslim (408)", R("adhkar", 74, 5); s2, r2 = "Radd al-Muhtar", R("radd", 301, 6)
lesson("du_salawat", "Salawat", "The easiest way to have Allah's blessings come down on you.", [
  kid("One from you, ten for you", "Muhammad ﷺ told us that whoever sends one blessing on him, Allah sends ten on that person. Abu Bakr says it on his way to school.", "abu", "tasbih", s1, r1),
  dua("Say this as often as you can", "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ وَسَلِّمْ", "O Allah, send blessings on Muhammad and on the family of Muhammad, and give them peace.", s, r),
  parts(p, s, r),
  card("Adding ‘our master’", "Many people say Sayyidina, ‘our master’, before his ﷺ name. Our Hanafi books call this recommended, even in the Prayer: it says something true about him, and that is good manners.", s2, r2)], [
  q("You send one blessing on Muhammad ﷺ. How many does Allah send on you?", "Ten", ["One", "Seven", "A hundred"], "One from you brings ten from Allah.", s1, r1),
  q("Who is included by وَعَلَى آلِ مُحَمَّدٍ?", "His ﷺ family", ["All the Prophets", "The angels", "The scholars"], "آل means family.", s, r),
  q("What does سَيِّدِنَا add?", "‘Our master’, out of good manners", ["‘Our teacher’, out of thanks", "‘Our Prophet’, to be clear", "‘Our beloved’, out of love"], "سَيِّد means master.", s2, r2)], [
  order("Put the Salawat in order", A(p), "Him ﷺ, then his ﷺ family, then peace.", s, r),
  match("Match each part with its meaning", p, "Say it now, three times.", s, r)])

# 13 ---- sneezing
s, r = "Sahih al-Bukhari (6224)", R("bukhari", 615, 7); s1, r1 = "Sahih al-Bukhari (6221)", R("bukhari", 615, 4)
lesson("du_sneeze", "When Someone Sneezes", "Three short Du'as, said back and forth.", [
  kid("Alhamdulillah!", "Abu Bakr sneezes and says Alhamdulillah. Now everybody who heard him has something to say back.", "abu", "oops", s, r),
  dua("You heard him, so you say", "يَرْحَمُكَ اللَّهُ", "May Allah have mercy on you. Say it once he has praised Allah.", s, r),
  dua("And he answers you", "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ", "May Allah guide you and put your affairs right.", s, r)], [
  q("Amaya sneezes and says nothing. Do you say يَرْحَمُكِ اللَّهُ to her?", "Not until she praises Allah", ["Yes, straight away", "Yes, three times", "No, only men answer"], "Two men sneezed in front of Muhammad ﷺ and he answered only the one who had praised Allah. It is good to remind her, and then answer her.", s1, r1),
  q("Who says يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ?", "The one who sneezed", ["The one who heard him", "Everybody together", "The eldest person there"], "It is his answer to the Du'a you made for him.", s, r),
  q("What does يَرْحَمُكَ اللَّهُ mean?", "May Allah have mercy on you", ["May Allah guide you", "May Allah cure you", "May Allah reward you"], "رَحْمَة is mercy.", s, r)], [
  order("Put the conversation in order", ["الْحَمْدُ لِلَّهِ", "يَرْحَمُكَ اللَّهُ", "يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ"], "He praises Allah, you pray for him, and he prays for you.", s, r),
  sort("Who says it?", ["The one who sneezed", "The one who heard"], [["الْحَمْدُ لِلَّهِ", 0], ["يَرْحَمُكَ اللَّهُ", 1], ["يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ", 0]], "The first and the last belong to the one who sneezed.", s, r)])

# 14 ---- parents and knowledge
p = [[V(17, 24, 7, 9), "My Lord, have mercy on them both"], [V(17, 24, 9, 11), "as they raised me"], [V(17, 24, 11, 12), "when I was small"]]; s = "Qur'an, al-Isra' 17:24"; s1 = "Qur'an, Ta Ha 20:114"
lesson("du_parents", "For Your Parents, and for Knowledge", "Two of the shortest Du'as in the Qur'an.", [
  kid("They looked after you first", "Amaya thinks about everything her mother and father did for her when she was little. Allah taught us exactly what to ask for them.", "amy", "hug", s),
  aya("For your parents", V(17, 24, 7, 12), "My Lord, have mercy on them both, as they raised me when I was small.", s, [17, 24, 24]),
  parts(p, s, say=0, listen=[17, 24, 24]),
  aya("Before you study", V(20, 114, 14, 17), "My Lord, increase me in knowledge.", s1, [20, 114, 114])], [
  q("Who are the ‘two’ in this Du'a?", "Your mother and father", ["Your two grandfathers", "Your brother and sister", "Your teacher and your Shaykh"], "The ending هُمَا means ‘the two of them’.", s, ar=p[0][0]),
  q("Abu Bakr is about to open his book. Which Du'a fits best?", V(20, 114, 14, 17), [V(17, 24, 7, 12), "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا", "اللَّهُمَّ صَيِّبًا نَافِعًا"], "‘My Lord, increase me in knowledge.’ Allah told our Prophet ﷺ to ask for it.", s1),
  q("What does this word mean?", "Small", ["Kindly", "Patiently", "Always"], "It reminds us of when we couldn't do anything for ourselves.", s, ar=p[2][0])], [
  order("Put the Du'a for parents in order", A(p), "Mercy for them, as they raised you, when you were small.", s),
  match("Match each word with its meaning", [[V(17, 24, 8, 9), "have mercy on them both"], [V(17, 24, 10, 11), "they raised me"], [V(20, 114, 15, 16), "increase me"], [V(20, 114, 16, 17), "in knowledge"]], "Four words from two Du'as.", s)])

# 15 ---- good in both worlds
p = [[V(2, 201, 3, 8), "Our Lord, give us good in this world"], [V(2, 201, 8, 11), "and good in the Hereafter"], [V(2, 201, 11, 14), "and protect us from the punishment of the Fire"]]; s = "Qur'an, al-Baqarah 2:201"; s1, r1 = "Sahih al-Bukhari (6389)", R("bukhari", 632, 3)
lesson("du_good", "Good in Both Worlds", "The Du'a Muhammad ﷺ made more than any other.", [
  kid("The one he ﷺ made most", "Anas رضي الله عنه said that this was the Du'a Muhammad ﷺ made most. It asks for everything good in a single line.", "abu", "dua", s1, r1),
  aya("Say this in any Du'a", V(2, 201, 3, 14), "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.", s, [2, 201, 201]),
  parts(p, s, say=0, listen=[2, 201, 201])], [
  q("Who told us this was the Du'a Muhammad ﷺ made most?", "Anas رضي الله عنه", ["Abu Hurayrah رضي الله عنه", "Bilal رضي الله عنه", "'Umar رضي الله عنه"], "Anas رضي الله عنه served him ﷺ for ten years, so he heard it often.", s1, r1),
  q("Which word is missing?", V(2, 201, 12, 13), ["أَبْوَابَ", "أَهْلَ", "حَرَّ"], "It means punishment.", s, ar=V(2, 201, 11, 12) + " ــــ " + V(2, 201, 13, 14)),
  q("What does this word ask for?", "Good", ["Wealth", "Forgiveness", "Long life"], "One word for every kind of good, in this life and in the next.", s, ar=V(2, 201, 7, 8))], [
  order("Put it in order", A(p), "This world, the next, and safety from the Fire.", s),
  match("Match each part with its meaning", p, "You can say it in the last sitting of the Prayer, after the Salawat.", s)])

# 16 ---- the master of seeking forgiveness
p = [["اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ", "O Allah, You are my Lord. There is no god but You"], ["خَلَقْتَنِي وَأَنَا عَبْدُكَ", "You created me and I am Your servant"], ["وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ", "I keep Your covenant and promise as well as I can"], ["أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ", "I admit Your favour on me"], ["وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي", "and I admit my sin, so forgive me"], ["فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", "for nobody forgives sins but You"], ["أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ", "I seek refuge in You from the evil of what I have done"]]; s, r = "Sahih al-Bukhari (6306)", R("adhkar", 47, 3)
lesson("du_forgive", "The Master of Seeking Forgiveness", "The best words for saying sorry to Allah.", [
  kid("Morning and evening", "Amaya reads it slowly after Fajr and again after 'Asr. Whoever says it believing in it and dies that day or that night is one of the people of Paradise.", "amy", "read", s, r),
  dua("Sayyid al-Istighfar", "اللَّهُمَّ أَنْتَ رَبِّي، لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ", "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant, and I keep Your covenant and promise as well as I can. I admit Your favour on me and I admit my sin, so forgive me, for nobody forgives sins but You. I seek refuge in You from the evil of what I have done.", s, r),
  parts(p[:4], s, r, "The first four parts"), parts(p[4:], s, r, "The last three parts")], [
  q("When is it said?", "In the morning and in the evening", ["Before each Prayer", "On Friday only", "After every sin"], "Morning and evening, with belief in what it says.", s, r),
  q("What does أَبُوءُ لَكَ بِذَنْبِي mean?", "I admit my sin to You", ["I hide my sin from people", "I ask You to forgive my sin", "I will not return to my sin"], "أَبُوءُ means ‘I admit’. Admitting comes first, and then فَاغْفِرْ لِي: so forgive me.", s, r),
  q("Which reason does the Du'a give for asking Allah?", "Nobody forgives sins but Him", ["He knows what is hidden", "He created the heavens", "He is quick to punish"], "فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", s, r)], [
  order("Put the first four parts in order", A(p[:4]), "Who He is, who we are, our promise, and His favours.", s, r),
  order("Put the last three parts in order", A(p[4:]), "Admitting, the reason, and seeking refuge.", s, r)])

# 17 ---- hard times
p = [[V(21, 87, 14, 18), "There is no god but You"], [V(21, 87, 18, 19), "Glory be to You"], [V(21, 87, 19, 23), "Truly I was one of the wrongdoers"]]; s, r = "al-Tirmidhi (3505)", R("adhkar", 80, 13); s1, r1 = "Sahih al-Bukhari (4563)", R("bukhari", 450, 4)
lesson("du_hard", "When Things Are Hard", "The words of the Prophets عليهم السلام in their hardest moments.", [
  kid("From inside the whale", "Yunus عليه السلام called on Allah in the darkness, inside the whale, and Allah saved him. No Muslim makes this Du'a for anything without Allah answering him.", "abu", "dua", s, r),
  aya("The Du'a of Yunus عليه السلام", V(21, 87, 14, 23), "There is no god but You. Glory be to You. Truly I was one of the wrongdoers.", "Qur'an, al-Anbiya' 21:87", [21, 87, 87]),
  parts(p, s, r, say=0, listen=[21, 87, 87]),
  aya("When you feel afraid", V(3, 173, 13, 17), "Allah is enough for us, and He is the best to rely on. Ibrahim عليه السلام said it when he was thrown into the fire, and our Prophet ﷺ said it too.", s1, [3, 173, 173], ref=r1)], [
  q("Who said حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ when he was thrown into the fire?", "Ibrahim عليه السلام", ["Yunus عليه السلام", "Musa عليه السلام", "Yusuf عليه السلام"], "And Allah made the fire cool and safe for him.", s1, r1),
  q("What does this word mean?", "Glory be to You", ["Thanks be to You", "I turn to You", "I trust in You"], "It says that Allah is far above anything that does not befit Him.", s, r, ar=p[1][0]),
  q("What do we call the One we rely on for everything?", "الْوَكِيلُ", ["الرَّزَّاقُ", "السَّمِيعُ", "الْغَفُورُ"], "الْوَكِيل is the One who is relied on. The others are the Provider, the All-Hearing and the Forgiving.", s1, r1)], [
  order("Put the Du'a of Yunus عليه السلام in order", A(p), "His oneness, His perfection, and then admitting our own mistake.", s, r),
  match("Match each Prophet with the moment he called on Allah", [["Yunus عليه السلام", "Inside the whale"], ["Ibrahim عليه السلام", "Thrown into the fire"], ["Muhammad ﷺ", "When told that an army had gathered"]], "Allah answered every one of them.", s1, r1)])

# 18 ---- illness
p = [["اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ", "O Allah, Lord of mankind, take away the harm"], ["اشْفِ أَنْتَ الشَّافِي", "Heal, for You are the Healer"], ["لَا شِفَاءَ إِلَّا شِفَاؤُكَ", "There is no healing but Your healing"], ["شِفَاءً لَا يُغَادِرُ سَقَمًا", "a healing that leaves no illness behind"]]; s, r = "al-Bukhari (5743) and Muslim (2191)", R("adhkar", 86, 9); s1, r1 = "Sahih Muslim (2202)", R("adhkar", 86, 12)
lesson("du_sick", "When Someone Is Ill", "What Muhammad ﷺ said for the sick, and for pain.", [
  kid("By their side", "Amaya visits her grandmother, who isn't well. When someone in his family was ill, Muhammad ﷺ would wipe over them with his right hand and make this Du'a.", "amy", "chest", s, r),
  dua("For someone who is ill", "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا", "O Allah, Lord of mankind, take away the harm and heal, for You are the Healer. There is no healing but Your healing, a healing that leaves no illness behind.", s, r),
  parts(p, s, r),
  dua("When you have a pain yourself", "أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ", "I seek refuge in the might and power of Allah from the evil of what I feel and what I fear. Put your hand on the place, say Bismillah three times, and then say this seven times.", s1, r1)], [
  q("Abu Bakr's knee hurts. How many times does he say the Du'a for pain, after Bismillah?", "Seven", ["Three", "Ten", "Once"], "Bismillah three times, then the Du'a seven times, with a hand on the place.", s1, r1),
  q("Who is الشَّافِي?", "The One who heals", ["The one who is ill", "The doctor", "The visitor"], "We take medicine too, and the healing comes from Allah.", s, r),
  q("What does ‘a healing that leaves no سَقَمًا’ mean?", "One that leaves no illness", ["One that leaves no scar", "One that leaves no doubt", "One that leaves no pain for others"], "سَقَم is illness, so we ask for a complete recovery.", s, r)], [
  order("Put the Du'a for the sick in order", A(p), "Take away the harm, heal, no healing but Yours, and a complete one.", s, r),
  match("Match each part with its meaning", p, "Learn it, and use it the next time you visit someone.", s, r)])

U = json.load(open(P, encoding="utf-8")); U = [u for u in U if u["id"] != "duas"]
unit = {"id": "duas", "title": "Daily Du'as", "ar": "أَدْعِيَةُ الْيَوْمِ وَاللَّيْلَةِ", "sub": "Waking, eating, travelling, the Masjid, sleeping and more, with Abu Bakr and Amaya", "book": "al-Adhkar by Imam al-Nawawi", "color": "#A8632A", "lessons": L}
i = next(k for k, u in enumerate(U) if u["id"] == "adab"); U.insert(i, unit); json.dump(U, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
# the verse of the Kursi must be letter for letter the verse in the Qur'an pages
def bare(t):
    t = re.sub(r"[\u064B-\u065F\u06D6-\u06ED\u0670\u0640\u0610-\u061A\u08D0-\u08FF\s]", "", t); t = re.sub(r"[\u0622\u0623\u0625\u0671]", "ا", t).replace("ی", "ي").replace("ى", "ي").replace("ک", "ك").replace("ہ", "ه"); return t
Q = json.load(open("data/quran/ar.json", encoding="utf-8")); a, b = bare(" ".join(x[0] for x in K)), bare(Q[1][254]); d = lambda t: t.replace("ا", "").replace("ئ", "").replace("ء", "").replace("ـ", "")
print("lessons", len(L), "cards", sum(len(x["cards"]) for x in L), "questions", sum(len(x["checks"]) + len(x["more"]) for x in L), "| Kursi matches the Mushaf:", d(a) == d(b))
if d(a) != d(b): print(d(a)); print(d(b))
