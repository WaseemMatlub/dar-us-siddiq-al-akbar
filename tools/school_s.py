"""The Fiqh lessons of the Fard al-'Ayn in the Shafi'i school. Every card and question points to a line in one of the school's own books.
Books: s Safinat al-Najah, a Matn Abi Shuja', n al-Minhaj, u 'Umdat al-Salik, w al-Waraqat. Built by tools/school_lessons.py."""
UNIT = {"sub": "Purification, Prayer, Fasting, Zakat and Hajj, in the Shafi'i school", "book": "Safinat al-Najah and Matn Abi Shuja'"}
L = [
("s_school", "Our school and its words", "Imam al-Shafi'i رحمه الله, and what each ruling means.", "study,scroll,day,1", [
  ("Our school", "You follow the school of Imam Muhammad ibn Idris al-Shafi'i رحمه الله. He was born in Gaza in 150 AH, grew up in Makkah, studied with Imam Malik رحمه الله in Madinah, and passed away in Egypt in 204 AH.", "a0.2", "bookcase"),
  ("Wajib, or Fard", "What you are rewarded for doing and punished for leaving. In this school Fard and Wajib are two names for the same thing, except in Hajj.", "w2.1", "tablets"),
  ("Sunnah, or Mandub", "What you are rewarded for doing, with no punishment for leaving it.", "w2.2", "signpost"),
  ("Haram, Makruh and Mubah", "Haram: leaving it is rewarded and doing it is punished. Makruh: leaving it is rewarded and doing it isn't punished. Mubah: neither.", "w2.0", "scale"),
  ("Condition or pillar?", "A condition must be there before the act and all through it, like Wudu for the Prayer. A pillar is part of the act itself, like Ruku'. Without either one, the act isn't valid.", "s23.0", "houseModel")], [
  ("In the Shafi'i school, how is Wajib different from Fard?", "Only in Hajj; elsewhere they are the same", ["Wajib rests on a weaker proof than Fard", "Fard is for Prayer, and Wajib is for fasting", "Fard is done daily, and Wajib once a year"], "The Hanafi school separates the two by the strength of the proof. The Shafi'i school does not.", "w2.1"),
  ("You leave a Makruh act for the sake of Allah. What do you get?", "A reward", ["Nothing, as it was allowed", "The reward of a Fard act", "Only freedom from its sin"], "Leaving Makruh is rewarded, but doing it isn't punished.", "w2.0"),
  ("Covering yourself for Prayer: is it a pillar or a condition?", "A condition, as it lasts all through the Prayer", ["A pillar, as it is an act done in the Prayer", "Neither, as it is only good manners", "A pillar for women and a Sunnah for men"], "Conditions are there before the Prayer begins and stay until it ends.", "s23.0")],
  ("match", "Match each ruling with what it means", [["Wajib", "Leaving it is punished"], ["Mandub", "Rewarded, and no blame if you leave it"], ["Makruh", "Leaving it is rewarded"], ["Mubah", "No reward and no blame"]], "These words tell you how to treat every act of the day.", "w2.0")),
("s_water", "Water you can use", "Which water purifies, and when it becomes impure.", "desert,well,dawn,1", [
  ("Seven waters", "You may purify yourself with rain, sea water, river water, well water, spring water, melted snow and melted hail.", "a1.0", "river"),
  ("Changed or used", "Water changed by something pure mixed into it, like juice, is pure but doesn't purify. The same goes for a little water that was already used for a Fard washing.", "a1.0", "jug"),
  ("Little or much", "Two qullahs, about 216 litres, is the line. Less than that is little water. That much or more is much water.", "s8.0", "bucket"),
  ("When it becomes impure", "A little water becomes impure as soon as an impurity falls in, even if nothing changes. Much water becomes impure only if its taste, colour or smell changes.", "s8.1", "drops"),
  ("Amaya's basin", "A drop of blood from a cut falls into Amaya's basin. The water still looks clear, but a basin is little water, so she pours it away and fills it again.", "s8.1", "-", {"kid": ["amy", "think"]})], [
  ("Urine falls into a bucket of water, and nothing about the water changes. Can you make Wudu with it?", "No, a little water becomes impure at once", ["Yes, because nothing about it has changed", "Yes, once the drop has been scooped out", "Only if the drop was smaller than a dirham"], "Less than two qullahs is little water. It becomes impure by contact.", "s8.1"),
  ("How much water counts as much water?", "Two qullahs, about 216 litres", ["A full bucket, about ten litres", "A pool ten arm's lengths by ten", "Any water that is flowing"], "The Prophet ﷺ gave two qullahs as the measure. Ten by ten is how many Hanafis measure it.", "s8.0"),
  ("A large tank has begun to smell of an impurity. What is its ruling?", "Impure, because its smell has changed", ["Pure, because it is more than two qullahs", "Pure, as long as its colour is clear", "Pure, but only for washing clothes"], "Much water becomes impure if any one of the three changes: taste, colour or smell.", "s8.1"),
  ("Why can't you make Wudu with cold tea?", "Something pure has mixed in and changed it", ["It has been boiled, so it isn't pure", "It is less than two qullahs", "It is a drink, and drinks are not poured"], "It is pure to drink, but it is no longer plain water.", "a1.0")],
  ("sort", "Does it purify you, or not?", ["It purifies", "It doesn't"], [["Sea water", 0], ["Melted snow", 0], ["Rose water", 1], ["A jug with a drop of wine in it", 1], ["Water from a well", 0]], "Plain water purifies. Changed or impure water doesn't.", "a1.0")),
("s_istinja", "Using the toilet and Istinja'", "Cleaning yourself, and the manners of the toilet.", "masjid,ewer,gold", [
  ("A duty", "Cleaning yourself after urine or stool is Wajib. The best is to wipe first and then wash with water.", "a6.0", "ewer"),
  ("Water or three wipes", "Water alone is enough, and it is better. Three stones, or three wipes with tissue, are enough too if they leave the place clean.", "a6.0", "pebbles"),
  ("When wiping is enough", "Wiping is only enough if the impurity hasn't dried, hasn't spread past the usual place, and no water has touched it. If any of these happened, wash.", "s5.0", "towel"),
  ("Manners", "In the open, don't face the Qiblah or turn your back to it. Don't relieve yourself in still water, on a path, in the shade people use or under a fruit tree. Don't talk.", "a6.0", "compass")], [
  ("You wipe three times, but the place isn't clean yet. What now?", "Keep wiping until it is clean, or wash", ["Stop, since three wipes are always enough", "Make Tayammum in place of the washing", "Leave it, since a little is excused"], "Three wipes are the least. The place must also be clean.", "a6.0"),
  ("Urine has spread down your leg. Will tissue do?", "No, that part must be washed", ["Yes, with three separate wipes", "Yes, if you wipe it seven times", "No, you need Ghusl for it"], "Wiping does only for the usual place.", "s5.0"),
  ("If you use only one, which is better?", "Water", ["Three stones", "Tissue", "They are equal"], "Abu Shuja': if you use only one, water is better.", "a6.0")],
  ("multi", "Where should you never relieve yourself? Choose all", ["On a path people walk", "In still water", "In shade people sit in"], ["In a private toilet", "In an empty, open field"], "These places harm people, and the Prophet ﷺ warned against them.", "a6.0")),
("s_wudu", "The six obligations of Wudu", "Without these six, Wudu isn't valid.", "masjid,wuduArea,dusk", [
  ("The intention", "Intend Wudu in your heart as you wash the first part of your face. Saying it aloud is a Sunnah.", "s7.0", "candle"),
  ("The face", "Wash the whole face: from where the hair usually grows to the chin, and from ear to ear.", "s6.0", "drops"),
  ("The arms", "Wash both arms with the elbows.", "s6.0", "ewer"),
  ("The head", "Wipe some of the head. Even a little is enough for the Fard.", "s6.0", "towel"),
  ("The feet", "Wash both feet with the ankles.", "s6.0", "stoneBasin"),
  ("The order", "Do them in this order. No limb may be washed before its turn.", "s7.1", "tally")], [
  ("When is the intention for Wudu made?", "As you wash the first part of the face", ["When you sit down and open the tap", "After you finish washing the feet", "Any time before the next Prayer"], "Its time is the first washing of the face, and its place is the heart.", "s7.0"),
  ("How much of the head must you wipe?", "Any part of it, even a little", ["A quarter of the head at least", "The whole head from front to back", "The front, back to the ears"], "A quarter is the Hanafi ruling, and the whole head is the Maliki and Hanbali one.", "s6.0"),
  ("Abu Bakr washed his feet first and then his face. What is missing?", "The order, so he washes his feet again", ["Nothing, because every limb was washed", "Only a Sunnah, so his Wudu is valid", "The intention, so he begins all over"], "Order is one of the six obligations. His face counts, so he goes on from there.", "s7.1"),
  ("Which of these is a Fard of Wudu?", "The intention", ["Rinsing the mouth", "Wiping the ears", "Saying Bismillah"], "The other three are Sunnahs.", "s6.0")],
  ("order", "Put the obligations of Wudu in order", ["Intention with the face", "The arms with the elbows", "Wiping some of the head", "The feet with the ankles"], "The order itself is the sixth obligation.", "s6.0")),
("s_wudu2", "The Sunnahs of Wudu", "What makes your Wudu complete.", "garden,drops,night,1", [
  ("At the start", "Say Bismillah, wash the hands to the wrists, use the Miswak, rinse the mouth and draw water into the nose.", "a5.1", "miswak"),
  ("While you wash", "Do each washing three times, begin with the right, run water between the fingers and toes, and go on without a gap.", "a5.1", "drops"),
  ("The ears", "Wipe the ears inside and out with fresh water.", "a5.1", "stoneBasin"),
  ("The Miswak", "It is a Sunnah at any time, except after midday for someone fasting. It is most important when the mouth has changed, on waking, and for the Prayer.", "a4.0", "miswak")], [
  ("You forgot to rinse your mouth in Wudu. Is it valid?", "Yes, because rinsing is a Sunnah", ["No, because the mouth is part of the face", "No, unless you rinse it before you pray", "Yes, but only for a Sunnah Prayer"], "Rinsing the mouth is one of the ten Sunnahs Abu Shuja' lists.", "a5.1"),
  ("How are the ears wiped?", "With fresh water, inside and out", ["With what is left from the head", "With the water of the face", "Only the outside, with dry fingers"], "The Sunnah is new water for the ears.", "a5.1"),
  ("When is the Miswak disliked in this school?", "After midday, for someone fasting", ["In the morning, for someone fasting", "At night, before you go to sleep", "In Wudu, after rinsing the mouth"], "Abu Shuja': it is loved at all times except after midday for one who fasts.", "a4.0")],
  ("sort", "Fard or Sunnah in Wudu?", ["Fard", "Sunnah"], [["Washing the face", 0], ["Saying Bismillah", 1], ["Keeping the order", 0], ["Washing three times", 1], ["Wiping the ears", 1]], "Six acts are Fard. The rest are Sunnahs.", "a5.1")),
("s_breaks", "What breaks Wudu", "Four things, and what doesn't.", "courtyard,stoneBasin,day", [
  ("What comes out", "Anything that leaves the front or back passage breaks Wudu, wind included. Mani is the exception, as it calls for Ghusl.", "s12.0", "drops"),
  ("Sleep", "Losing your senses breaks it: sleep, fainting or the like. Sleeping while you sit firmly on the ground does not.", "s12.1", "bed"),
  ("Touching", "The skin of a grown man and a grown woman who aren't Mahram touching, with nothing between, breaks the Wudu of both.", "s12.2", "silk"),
  ("The private parts", "Touching a person's private parts with the palm or the inside of the fingers breaks it.", "s12.3", "robe"),
  ("What doesn't", "Bleeding from a cut or vomiting doesn't break Wudu in this school. Wash the blood off and carry on.", "a7.0", "ewer")], [
  ("Abu Bakr dozes off cross-legged on the masjid floor, sitting firmly. What about his Wudu?", "It isn't broken", ["It breaks, because sleep always breaks it", "It breaks if he dreamt of something", "It breaks if he slept a few minutes"], "Sleep doesn't break it while you sit firmly on the ground.", "s12.1"),
  ("Your finger bleeds after you make Wudu. What do you do?", "Wash off the blood; the Wudu stays", ["Make Wudu again, as blood breaks it", "Make Ghusl if the blood was flowing", "Make Tayammum over the cut"], "Only what leaves the two passages breaks it. Flowing blood breaks it in the Hanafi school.", "a7.0"),
  ("A mother's hand touches her small son's hand. Does it break her Wudu?", "No, because he is her Mahram", ["Yes, because he is a boy", "Yes, if it was skin on skin", "No, but only if she forgot"], "It is the skin of a grown man and woman who are not Mahram.", "s12.2"),
  ("What needs Ghusl, not just Wudu?", "The emission of mani", ["Passing wind", "Deep sleep", "Urine"], "Mani makes Ghusl obligatory.", "s12.0")],
  ("sort", "Does it break Wudu?", ["It breaks it", "It doesn't"], [["Passing wind", 0], ["Vomiting", 1], ["Fainting", 0], ["Laughing", 1], ["Bleeding from a knee", 1]], "Laughing in Prayer breaks the Prayer, but not the Wudu.", "a7.0")),
("s_ghusl", "Ghusl: the full bath", "When it is needed and how it is done.", "oasis,bucket,gold,1", [
  ("What makes it Wajib", "For everyone: marital relations, the emission of mani, and death. For women also: Hayd, Nifas and giving birth.", "a8.0", "calendar"),
  ("Two obligations", "Intend it, and let water reach every part of the skin and all the hair, down to the roots.", "s10.0", "bucket"),
  ("Its Sunnahs", "Say Bismillah, make Wudu first, rub the body, go on without a gap and begin with the right side.", "a9.0", "drops"),
  ("Until you make it", "Without Ghusl you may not pray, make Tawaf, touch or carry the Mushaf, stay in the masjid or recite the Qur'an.", "s13.1", "mushafShelf"),
  ("Days to bathe", "Ghusl is a Sunnah for Jumu'ah, the two Eids, entering Ihram, and after washing someone who has died.", "a10.0", "towel")], [
  ("What must be done for a Ghusl to count?", "The intention, and water on the whole body", ["Wudu first, then water on the whole body", "Rinsing the mouth and nose, then the body", "Three full washes, starting on the right"], "Rinsing the mouth and nose is Fard in the Hanafi and Hanbali schools. Here it is a Sunnah.", "s10.0"),
  ("Amaya's plaits are tight and water can't reach inside. What must she do in Ghusl?", "Loosen them so that water reaches it all", ["Nothing, wetting the outside is enough", "Wipe over them three times", "Pour water only on her scalp"], "Water must reach all the hair and the skin.", "a9.0"),
  ("Someone who needs Ghusl wants to recite the Qur'an from memory. May he?", "No, not until he has made Ghusl", ["Yes, because he isn't holding a Mushaf", "Yes, after he has made Wudu", "Yes, as long as it is less than a page"], "Reciting is one of the six things forbidden until Ghusl.", "s13.1")],
  ("multi", "What makes Ghusl Wajib? Choose all", ["The end of Hayd", "Giving birth", "Emission of mani"], ["Washing someone who has died", "The day of Jumu'ah"], "After washing the dead and for Jumu'ah it is a Sunnah.", "a8.0")),
("s_najasa", "Impurities and how to wash them", "Heavy, light and medium.", "courtyard,clothesline,dusk,1", [
  ("Three kinds", "Heavy: anything from a dog or a pig. Light: the urine of a baby boy under two who has fed only on milk. Medium: all the rest, like urine, blood and wine.", "s19.1", "scale"),
  ("Medium", "Remove it with water until its colour, smell and taste are gone. If you can't see or smell anything, let water run over it once.", "s20.1", "jug"),
  ("Heavy", "Wash it seven times once it has been removed, one of them with earth mixed in the water.", "s20.0", "bucket"),
  ("Light", "Sprinkle enough water to cover it.", "s20.0", "drops"),
  ("Excused", "Nothing impure is excused in Prayer except a little blood or pus, and small creatures with no flowing blood that die in water.", "a13.0", "robe")], [
  ("A dog licked Abu Bakr's bowl. How does he wash it?", "Seven times, one of them with earth", ["Three times with plain water", "Once, until the smell is gone", "It can't be made clean at all"], "Whatever touches a dog's wet mouth is heavy impurity in this school.", "s20.0"),
  ("There is a coin-sized spot of urine on your shirt. Can you pray in it?", "No, it must be washed off first", ["Yes, less than a dirham is excused", "Yes, if it has already dried", "Yes, if you wipe it with a tissue"], "Only a little blood or pus is excused here. The dirham is a Hanafi measure.", "a13.0"),
  ("A baby boy who only drinks milk wets your sleeve. What is enough?", "Sprinkling water over it", ["Washing it seven times", "Wringing it out three times", "Waiting until it is dry"], "It is the light kind: sprinkle until the water covers it.", "s20.0")],
  ("sort", "Which kind of impurity?", ["Heavy", "Medium"], [["A dog's saliva", 0], ["Wine", 1], ["A person's urine", 1], ["Anything from a pig", 0], ["Flowing blood", 1]], "Heavy is only the dog, the pig and what is born of them.", "s19.1")),
("s_tayammum", "Tayammum: when you can't use water", "Purifying yourself with earth.", "oasis,river,night", [
  ("Three reasons", "There is no water, you are ill and water would harm you, or you need the water for drinking.", "s14.0", "well"),
  ("Its conditions", "Use pure earth with dust that hasn't been used before, after the Prayer time has come in and after you have looked for water.", "s15.0", "stone"),
  ("How", "Strike the earth, intend it, and wipe the whole face. Strike again and wipe both arms to the elbows. Face first, then arms.", "s16.0", "rolledrug"),
  ("One Fard each", "One Tayammum is good for one Fard Prayer and as many Sunnah Prayers as you like. Make a new one for the next Fard.", "a12.1", "timetable"),
  ("What ends it", "Whatever breaks Wudu, leaving Islam, and finding water when that was your reason.", "s17.0", "drops")], [
  ("You made Tayammum for Zuhr. 'Asr comes and there is still no water. What now?", "Make a new Tayammum for 'Asr", ["Pray 'Asr with the same Tayammum", "Pray 'Asr without purifying yourself", "Wait until you find some water"], "Each Fard Prayer needs its own.", "a12.1"),
  ("Can you make Tayammum by touching a smooth stone with no dust on it?", "No, it needs earth with dust", ["Yes, any kind of stone will do", "Yes, if the stone is from the desert", "Yes, but only when you are ill"], "Shafi'is and Hanbalis ask for dusty earth. Hanafis and Malikis allow stone.", "a12.0"),
  ("How far are the arms wiped?", "To the elbows", ["To the wrists", "To the shoulders", "Only the palms"], "Face, then arms with the elbows, in two strikes.", "s16.0")],
  ("order", "Put Tayammum in order", ["Look for water", "Strike the earth and intend", "Wipe the whole face", "Strike again and wipe the arms"], "The face is always wiped before the arms.", "s16.0")),
("s_khuff", "Wiping over Khuffs", "Leather socks in place of washing the feet.", "nightsky,galaxy,night,1", [
  ("When you may", "Put them on after a complete Wudu. They must cover the feet with the ankles and be strong enough to walk in.", "a11.0", "khuff"),
  ("How long", "One day and night at home. Three days and nights on a journey.", "a11.0", "pocketwatch"),
  ("When it begins", "The time starts when your Wudu first breaks after you put them on.", "a11.0", "hourglass"),
  ("What ends it", "Taking them off, the end of the time, or anything that calls for Ghusl.", "a11.0", "calendar")], [
  ("You put on Khuffs at 7 a.m., and your Wudu breaks at noon. At home, how long may you wipe?", "Until noon the next day", ["Until 7 a.m. the next day", "Until you go to sleep", "Until noon three days later"], "The day and night are counted from the first break of Wudu.", "a11.0"),
  ("Abu Bakr washed only one foot, put its Khuff on, then washed the other. Is that right?", "No, both feet must be washed before either goes on", ["Yes, because each foot was washed first", "Yes, if he did it all without a gap", "No, he must have made Ghusl first"], "They are put on after the purification is complete.", "a11.0"),
  ("Which of these ends the wiping?", "Needing Ghusl", ["Passing wind", "Sleeping at night", "Walking in the rain"], "Ghusl needs the feet washed.", "a11.0")],
  None),
("s_hayd", "Hayd and Nifas: A Sister's Purity", "How long they last, and what to do.", "home,calendar,gold", [
  ("Hayd", "The shortest is a day and a night. Usually it lasts six or seven days, and at most fifteen.", "s21.0", "calendar"),
  ("The days between", "There are at least fifteen days of purity between two Hayds, with no upper limit.", "s21.1", "moonPhases"),
  ("Nifas", "The bleeding after a birth. Usually it lasts forty days, and at most sixty.", "s21.2", "cradle"),
  ("What waits", "During these days a sister doesn't pray, fast, make Tawaf, touch or carry the Mushaf, recite the Qur'an or stay in the masjid. Du'a, Dhikr and Salawat are always open to her.", "s13.2", "beads"),
  ("Afterwards", "She makes Ghusl and prays again. She makes up the fasts she missed, but not the Prayers.", "u12.6", "mushafShelf")], [
  ("A sister's bleeding has gone on for sixteen days. What is the sixteenth day?", "Not Hayd; she prays and fasts", ["Still Hayd, until it stops", "Nifas, until forty days", "Hayd, if it is heavy"], "Hayd is at most fifteen days in this school. A teacher can help her work out her own days.", "s21.0"),
  ("What does she make up later?", "The fasts, but not the Prayers", ["The Prayers, but not the fasts", "Both the fasts and the Prayers", "Neither of the two"], "It is a mercy from Allah that the Prayers aren't made up.", "u12.6"),
  ("How long can Nifas last at most?", "Sixty days", ["Forty days", "Fifteen days", "Ninety days"], "Forty is the usual, and it is the most in the Hanafi and Hanbali schools.", "s21.2")],
  None),
("s_times", "The five Prayer times", "When each one begins and ends.", "masjid,timetable,dusk", [
  ("Fajr", "From true dawn until sunrise.", "s33.4", "fajr"),
  ("Zuhr", "From when the sun passes its highest point until a thing's shadow is as long as the thing itself, not counting its midday shadow.", "s33.0", "sundial"),
  ("'Asr", "From then until sunset. It is best before the shadow is twice as long.", "s33.1", "shadowstick"),
  ("Maghrib", "From sunset until the red twilight has gone.", "s33.2", "sunset"),
  ("'Isha'", "From when the red has gone until dawn. It is best in the first third of the night.", "s33.3", "crescentBig"),
  ("When not to pray", "At sunrise until the sun is up, at midday except on Friday, at sunset, after praying Fajr and after praying 'Asr. A Prayer with a reason, like greeting the masjid, may be prayed.", "s34.0", "pocketwatch")], [
  ("A one-metre stick had no shadow at midday. Now its shadow is just over one metre. Which Prayer is it?", "'Asr has begun", ["Zuhr is still in", "Zuhr has just begun", "Maghrib has begun"], "'Asr begins at one length. In the Hanafi school it begins at two.", "s33.1"),
  ("Until when can 'Isha' be prayed on time?", "Until dawn", ["Until midnight", "Until sunrise", "Until a third of the night"], "The first third is the best time, but it lasts until dawn.", "s33.3"),
  ("You enter the masjid after praying 'Asr. May you pray two Rak'ahs to greet it?", "Yes, because that Prayer has a reason", ["No, no Prayer is allowed until sunset", "Yes, any voluntary Prayer is allowed", "No, unless you missed Zuhr"], "Only a Prayer with no reason is forbidden at these times.", "s34.0")],
  ("order", "Put them in order, from dawn", ["Fajr", "Zuhr", "'Asr", "Maghrib", "'Isha'"], "The day of a Muslim is built around these five.", "s33.0")),
("s_adhan", "The Adhan and Iqamah", "The call to the Prayer.", "desert,fajr,night,1", [
  ("Its ruling", "The Adhan and the Iqamah are Sunnahs for the five Prayers, before you begin.", "a18.0", "minaret"),
  ("Say it softly first", "In this school the two testimonies are said quietly first, and then aloud. This is called Tarji'.", "n9.2", "scroll"),
  ("In Fajr", "Add ‘al-salatu khayrun min al-nawm’ twice: Prayer is better than sleep.", "n9.2", "fajr"),
  ("The Iqamah", "It is said once each, except ‘qad qamati al-salah’, which is said twice.", "n9.2", "dome")], [
  ("What is Tarji' in the Adhan?", "Saying the testimonies quietly, then aloud", ["Saying the whole Adhan twice over", "Turning the head right and left", "Adding a line in the Adhan of Fajr"], "It is a Sunnah in the Shafi'i and Maliki schools.", "n9.2"),
  ("In the Iqamah, which words are said twice?", "Qad qamati al-salah", ["Hayya 'ala al-falah", "Ashhadu an la ilaha illa Allah", "Hayya 'ala al-salah"], "The rest of the testimonies and calls are said once.", "n9.2"),
  ("Someone prays without Adhan or Iqamah. Is the Prayer valid?", "Yes, because both are Sunnahs", ["No, both are pillars", "No, unless he prays it again", "Only if he is travelling"], "He has missed a great Sunnah, but the Prayer stands.", "a18.0")],
  None),
("s_before", "Before you pray", "The conditions, and covering yourself.", "home,turban,day", [
  ("Be pure", "You need Wudu, or Ghusl if it is due. Your body, clothes and place must be free of impurity.", "s23.0", "ewer"),
  ("Be ready", "The time has come in, you face the Qiblah, and you know that this Prayer is Fard.", "s23.0", "compass"),
  ("What a man covers", "At least from the navel to the knee.", "s23.2", "robe"),
  ("What a woman covers", "Her whole body except the face and hands. That includes the tops of the feet.", "s23.2", "silk"),
  ("Facing elsewhere", "You may leave the Qiblah only in two cases: in great danger, and in a voluntary Prayer while riding on a journey.", "a17.0", "camel")], [
  ("Amaya's sleeve slips and her forearm shows. What should she do?", "Cover it at once and carry on", ["Nothing, as the arm need not be covered", "Stop and make Wudu again", "Finish, then pray it all again"], "If it is covered at once the Prayer isn't broken.", "s39.0"),
  ("Which part may a woman leave uncovered in Prayer?", "Her face and hands", ["Her face, hands and feet", "Her face only", "Her forearms and face"], "In this school the feet are covered too.", "s23.2"),
  ("You pray and later find you had prayed before the time. What now?", "Pray it again", ["It counts, as you meant well", "It counts if you were close", "Make the Sujud of forgetting"], "The time coming in is a condition.", "s23.0")],
  ("multi", "What must be in place before the Prayer? Choose all", ["The time has come in", "Wudu", "Clean clothes", "Facing the Qiblah"], ["Saying the intention aloud", "Hearing the Adhan"], "The last two are Sunnahs.", "s23.0")),
("s_pillars", "The pillars of the Prayer", "Leave one out and the Prayer isn't valid.", "masjid,rug,gold,1", [
  ("To begin", "The intention, the opening Takbir, and standing if you can, in a Fard Prayer.", "s24.0", "mihrab"),
  ("Al-Fatihah", "Recite it in every Rak'ah, alone, leading or behind an imam. The Basmalah is one of its verses.", "n10.1", "rahl"),
  ("In every Rak'ah", "Ruku', standing up from it, two Sujuds, and sitting between them. Be still in each one, for as long as ‘Subhan Allah’.", "s36.0", "rug"),
  ("At the end", "The final Tashahhud, sitting for it, blessings on the Prophet ﷺ in it, and the first Salam.", "s24.3", "rugHang"),
  ("In order", "Do them all in order. That is the seventeenth pillar.", "s24.3", "tally")], [
  ("Behind the imam in Maghrib, what do you do about al-Fatihah?", "Recite it quietly yourself", ["Leave it, as the imam recites for you", "Recite it only in the last Rak'ah", "Say Amin in place of it"], "It is a pillar for everyone, except a latecomer who only catches the Ruku'.", "n10.1"),
  ("Is the Basmalah part of al-Fatihah?", "Yes, leaving it out spoils the Fatihah", ["No, it is a Sunnah before it", "No, it isn't said in a Fard Prayer", "Yes, but only in the first Rak'ah"], "Abu Shuja': Bismillah al-Rahman al-Rahim is a verse of it.", "a18.0"),
  ("Abu Bakr drops into Sujud before he has stood up straight from Ruku'. What is missing?", "A pillar, so that Rak'ah doesn't count yet", ["A Sunnah, so nothing is needed", "Good manners, so he asks forgiveness", "A condition, so his Wudu is broken"], "Standing up straight and being still in it are two pillars.", "s36.0")],
  ("sort", "Pillar or Sunnah?", ["Pillar", "Sunnah"], [["Al-Fatihah", 0], ["A Surah after it", 1], ["Stillness in Ruku'", 0], ["The first Tashahhud", 1], ["The second Salam", 1]], "A missing pillar must be done. A missing Sunnah need not be.", "a18.0")),
("s_sunan", "The Sunnahs of the Prayer", "Which ones need a Sujud if you forget them.", "study,bookStack,dawn,1", [
  ("The main Sunnahs", "The first Tashahhud and sitting for it, blessings on the Prophet ﷺ in it, and the Qunut. If you leave one out, make the Sujud of forgetting.", "s38.0", "kufi"),
  ("The Qunut", "A Du'a said standing after the last Ruku' of Fajr, and in Witr in the second half of Ramadan.", "a18.0", "raincloud"),
  ("Raising the hands", "At the opening Takbir, going into Ruku', rising from it, and standing up from the first Tashahhud.", "s29.0", "birds"),
  ("The smaller Sunnahs", "The opening Du'a, seeking refuge, a Surah, Amin, the Takbirs and the Tasbih of Ruku' and Sujud. If you forget one, nothing is needed.", "a18.0", "beads")], [
  ("You forget the Qunut in Fajr. What do you do?", "Make two Sujuds before the Salam", ["Nothing, as it is a small Sunnah", "Go back and say it after the Sujud", "Pray the whole Prayer again"], "The Qunut is one of the main Sunnahs.", "s38.0"),
  ("You forget to say Tasbih in Ruku'. What do you do?", "Nothing is needed", ["Make two Sujuds before the Salam", "Go back into Ruku'", "Say it twice in Sujud"], "It is one of the smaller Sunnahs, with no Sujud for it.", "a22.0"),
  ("Where are the hands placed while standing?", "Below the chest and above the navel", ["Below the navel", "By the sides", "On the throat"], "The right hand holds the left wrist.", "u20.15")],
  ("sort", "If you forget it, is there a Sujud?", ["Yes", "No"], [["The first Tashahhud", 0], ["The opening Du'a", 1], ["Qunut in Fajr", 0], ["Amin", 1], ["Raising the hands", 1]], "Only the main Sunnahs are made up with a Sujud.", "s38.0")),
("s_how1", "How to pray (1): from Takbir to Ruku'", "The Prayer step by step in the Shafi'i school.", "masjid,beads,dusk,1", [
  ("Stand and intend", "Face the Qiblah. Intend in your heart, for example, the Fard of Zuhr.", "s25.0", "mihrab"),
  ("The opening Takbir", "Raise your hands level with your shoulders and say ‘Allahu akbar’, so that you hear every letter.", "s26.2", "rug"),
  ("Before you recite", "Say the opening Du'a, ‘Wajjahtu wajhiya…’, and seek refuge with Allah, both quietly.", "n10.1", "scroll"),
  ("Recite", "Recite al-Fatihah with the Basmalah, say Amin, then a Surah. Aloud in Fajr and the first two of Maghrib and 'Isha', quietly in the rest.", "a18.0", "rahl"),
  ("Ruku'", "Raise the hands, say ‘Allahu akbar’, bow with a straight back and hold your knees. Be still, and say ‘Subhana rabbiya al-'azim’ three times.", "a18.0", "rugHang")], [
  ("How is the Basmalah recited in Fajr?", "Aloud, with al-Fatihah", ["Quietly, before al-Fatihah", "It is left out in Fajr", "Only if you pray alone"], "It is a verse of al-Fatihah, so it is recited like the rest of it.", "a18.0"),
  ("What do you do with your hands when you go into Ruku'?", "Raise them, then hold the knees", ["Leave them folded until you bow", "Lower them to your sides, then bow", "Raise them only in the first Rak'ah"], "Raising them here is a Sunnah.", "s29.0"),
  ("What is enough of an intention for a Fard Prayer?", "Which Prayer it is, and that it is Fard", ["That you want to please Allah", "How many Rak'ahs you will pray", "Which imam you are praying behind"], "Intend to pray, which Prayer, and that it is Fard.", "s25.0")],
  ("order", "Put the start of the Prayer in order", ["Opening Takbir", "Opening Du'a", "Al-Fatihah", "A Surah", "Ruku'"], "Learn it slowly, and your heart will have time to be present.", "a18.0")),
("s_how2", "How to pray (2): from rising to Salam", "The rest of the Prayer.", "masjid,rug,night", [
  ("Rise", "Raise your hands and say ‘Sami'a Allahu liman hamidah’, then ‘Rabbana laka al-hamd’, standing still. In the last Rak'ah of Fajr, make the Qunut here.", "a18.0", "birds"),
  ("Sujud", "Go down on seven parts: the forehead, the palms, the knees and the toes. The forehead must be bare. Say ‘Subhana rabbiya al-a'la’ three times.", "s30.1", "rugOutdoor"),
  ("Sit", "Between the two Sujuds sit on your left foot with the right foot upright.", "a18.0", "cushion"),
  ("The Tashahhud", "Rest your hands on your thighs. Close the right hand and raise the index finger at ‘illa Allah’.", "a18.0", "beads"),
  ("The last sitting", "Slide the left foot out under the right and sit on the ground. After the Tashahhud, send blessings on the Prophet ﷺ.", "a18.0", "rug"),
  ("Salam", "Turn right and say the Salam. That one is a pillar. The second, to the left, is a Sunnah.", "a18.0", "doorOpen")], [
  ("How is the last sitting different?", "You sit on the ground, left foot under the right", ["You sit cross-legged until the Salam", "You sit on both of your heels", "You kneel with both feet upright"], "This is called Tawarruk.", "a18.0"),
  ("When is the index finger raised?", "At ‘illa Allah’ in the Tashahhud", ["From the start of the sitting", "At the Salam to the right", "In the sitting between Sujuds"], "It points to the oneness of Allah.", "a18.0"),
  ("Your turban covers your whole forehead in Sujud. Is it valid?", "No, some of the forehead must be bare", ["Yes, because it is a Sunnah to wear it", "Yes, if the nose touches the ground", "Yes, as long as the cloth is thin"], "The forehead must be uncovered.", "s30.0")],
  ("order", "Put the end of the Prayer in order", ["Second Sujud", "Final Tashahhud", "Blessings on the Prophet ﷺ", "Salam to the right", "Salam to the left"], "The first Salam ends the Prayer.", "a18.0")),
("s_sahw", "The Sujud of forgetting", "What to do when you slip or doubt.", "courtyard,rows,dusk", [
  ("What it is", "Two Sujuds before the Salam. In this school it is a Sunnah.", "a22.0", "rugHang"),
  ("If you forgot a pillar", "The Sujud doesn't replace it. Go back and do it, and then make the Sujud.", "a22.0", "scale"),
  ("If you forgot a main Sunnah", "Once you have moved on to a pillar, don't go back for it. Make the Sujud.", "a22.0", "signpost"),
  ("If you doubt", "Go by what you are sure of, which is the lower number, and make the Sujud.", "a22.0", "tally"),
  ("Abu Bakr's third Rak'ah", "In Zuhr, Abu Bakr isn't sure if this is his third or fourth. He takes it as the third, prays one more, and makes two Sujuds before the Salam.", "a22.0", "-", {"kid": ["abu", "think"]})], [
  ("You stood up for the third Rak'ah and forgot the first Tashahhud. What now?", "Carry on, and make the Sujud at the end", ["Sit back down and say it", "Stop and begin the Prayer again", "Say it standing, then go on"], "Standing is a pillar, so you don't go back for a Sunnah.", "a22.0"),
  ("When is the Sujud of forgetting made?", "Before the Salam", ["After one Salam", "After both Salams", "At the next Prayer"], "Its place is before the Salam. Hanafis make it after the first Salam.", "a22.0"),
  ("You can't tell if you prayed two Rak'ahs or three. Which do you take?", "Two", ["Three", "Whichever feels more likely", "Neither, start again"], "The lower number is the one you are sure of.", "a22.0")],
  None),
("s_spoil", "What breaks the Prayer", "Keep your Prayer safe.", "courtyard,sufrah,gold,1", [
  ("Speaking", "Saying two letters, or one that has a meaning, on purpose.", "s39.0", "phone"),
  ("Eating and moving", "Eating or drinking, or three big movements in a row, even if you forgot.", "s39.1", "fruit"),
  ("Losing a condition", "Losing your Wudu, turning from the Qiblah, an impurity that isn't thrown off at once, or your covering slipping without being put right at once.", "s39.0", "compass"),
  ("Laughing aloud", "It breaks the Prayer. A smile doesn't.", "a20.0", "door"),
  ("Deciding to stop", "Intending to leave the Prayer, or being unsure whether to, ends it.", "s39.2", "signpost")], [
  ("Your phone rings in Prayer. You take it out, look, press the button and put it back. What is the ruling?", "Broken, by three movements in a row", ["Valid, because you didn't speak", "Valid, if it was done in a hurry", "Broken only if you looked at it"], "Three movements one after another break it. One light press through the pocket doesn't.", "s39.1"),
  ("Amaya forgets she is praying and says ‘yes’ to her mother. Then she remembers. What now?", "A word or two by mistake is excused; she carries on", ["Her Prayer is broken and she starts again", "She must finish and then repeat it", "She makes Wudu and prays again"], "It is speaking on purpose that breaks it.", "s39.0"),
  ("Which of these doesn't break the Prayer?", "Smiling", ["Laughing aloud", "Drinking a sip", "Turning your back to the Qiblah"], "A smile makes no sound.", "a20.0")],
  None),
("s_witr", "Witr and the Sunnah Prayers", "Prayers that fill the gaps.", "masjid,mishkat,dawn", [
  ("With the five", "Two before Fajr; two or four before Zuhr and two after it; four before 'Asr; two after Maghrib; and after 'Isha' two and the Witr.", "a16.0", "timetable"),
  ("Witr", "A strong Sunnah, prayed between 'Isha' and dawn. The least is one Rak'ah, three is better, and eleven is the most.", "u23.5", "lampsRow"),
  ("Three more", "The night Prayer, Duha in the morning, and Tarawih in Ramadan.", "a16.0", "crescentBig"),
  ("On your own or together", "The two Eids, the eclipse Prayers and the Prayer for rain are Sunnahs prayed together.", "a16.0", "rows")], [
  ("What is the ruling of Witr in this school?", "A strong Sunnah", ["Wajib", "Fard for men only", "Allowed, with no special reward"], "It is Wajib in the Hanafi school.", "a16.0"),
  ("What is the least you can pray for Witr?", "One Rak'ah", ["Two Rak'ahs", "Three Rak'ahs", "Five Rak'ahs"], "One is the least, and three is better.", "u23.5"),
  ("Until when can Witr be prayed?", "Until dawn", ["Until midnight", "Until sunrise", "Until Zuhr"], "Its time is between 'Isha' and dawn.", "u23.5")],
  None),
("s_jamaah", "Praying in congregation", "Following an imam, and joining late.", "masjid,rolledrug,night", [
  ("Its reward", "It is twenty-seven times better than praying alone. Abu Shuja' calls it a strong Sunnah, and Imam al-Nawawi says a town must keep it alive.", "a24.0", "rows"),
  ("How to follow", "Intend to follow, stay behind him or level with him, know when he moves, and follow what he does.", "s41.1", "mihrab"),
  ("Who may lead", "A man or a child who understands may lead anyone. A woman may lead women. Someone who can't recite al-Fatihah properly doesn't lead someone who can.", "a24.0", "rugHang"),
  ("Joining late", "Say the Takbir standing and join him where he is. Catch the Ruku' and be still in it with him, and you have caught the Rak'ah.", "n15.7", "doorOpen"),
  ("Finish what you missed", "What you prayed with the imam is the start of your Prayer. After his second Salam, stand and pray the rest as its end.", "n15.7", "tally")], [
  ("You join in the last Rak'ah of 'Isha'. After the imam's Salam, how do you go on?", "Pray your second Rak'ah, then sit", ["Pray three Rak'ahs without sitting", "Pray your first two again aloud", "Sit first, then pray three"], "The one with the imam was your first, so the next is your second.", "n15.7"),
  ("The imam rises from Ruku' just as you bow. Have you caught the Rak'ah?", "No, you must be still in it with him", ["Yes, because you reached the Ruku'", "Yes, if you had said the Takbir", "Yes, if you say Tasbih once"], "Being still together in the Ruku' is the condition.", "n15.7"),
  ("Where must you never stand?", "Ahead of the imam", ["In the second row", "To his right", "At the back of the masjid"], "Being ahead of him spoils your Prayer.", "s41.0")],
  None),
("s_travel", "The traveller's Prayer", "Shortening and joining.", "desert,camel,day,1", [
  ("How far", "A journey of two days by camel, about 81 km one way, for a lawful reason.", "s44.0", "map"),
  ("Shortening", "Pray Zuhr, 'Asr and 'Isha' as two Rak'ahs. Intend it with the opening Takbir, and don't follow someone who is praying in full.", "s44.0", "milestone"),
  ("Joining", "You may pray Zuhr with 'Asr, and Maghrib with 'Isha', at the time of either one.", "a25.0", "calendar"),
  ("Joining early", "Pray the first one first, intend to join, and go straight from one to the other.", "s43.0", "pocketwatch"),
  ("When it ends", "When you reach home, or a place where you mean to stay four full days.", "n16.0", "houseModel")], [
  ("You are travelling and pray behind a local imam. How do you pray Zuhr?", "Four, like him", ["Two, and leave when you finish", "Two, then sit until his Salam", "Two or four, as you wish"], "Following someone who prays in full means you pray in full.", "s44.0"),
  ("Which Prayers can never be shortened?", "Fajr and Maghrib", ["Fajr and 'Asr", "Maghrib and 'Isha'", "Zuhr and 'Isha'"], "Only Prayers of four Rak'ahs are shortened.", "s44.0"),
  ("Your flight leaves at Zuhr and lands after sunset. What can you do?", "Join 'Asr with Zuhr before you leave", ["Pray both after you land, at Maghrib", "Pray 'Asr first and then Zuhr", "Leave both, as travel excuses you"], "Once your journey has begun, joining early is allowed. The first Prayer comes first.", "s43.0")],
  None),
("s_jumuah", "The Jumu'ah Prayer", "Two Khutbahs and two Rak'ahs.", "home,incense,dawn,1", [
  ("Who must go", "Every Muslim man who is an adult, healthy and lives in the town. Women may go, and it counts for them.", "a26.0", "rows"),
  ("Forty", "At least forty men who live there must be present.", "s45.0", "tally"),
  ("Two Khutbahs", "The imam stands for both and sits between them. In each he praises Allah, sends blessings on the Prophet ﷺ and calls people to Taqwa.", "s46.0", "minbar"),
  ("Get ready", "Bathe, wear white, trim your nails and use perfume. Come early.", "a26.0", "attar"),
  ("If you come late", "Pray two short Rak'ahs to greet the masjid even while the imam is speaking. Then sit and listen.", "a26.0", "doorOpen")], [
  ("Abu Bakr's father comes in during the Khutbah. What should he do?", "Pray two short Rak'ahs, then sit", ["Sit down at once and listen", "Stand at the back until it ends", "Pray four Rak'ahs before he sits"], "In this school the greeting Prayer is still prayed, but kept short.", "a26.0"),
  ("Only thirty men live in a village. What do they pray on Friday?", "Zuhr", ["Jumu'ah with two Khutbahs", "Jumu'ah without a Khutbah", "Nothing until 'Asr"], "The school asks for forty.", "a26.0"),
  ("Which of these must be in both Khutbahs?", "A call to Taqwa", ["A verse of the Qur'an", "A Du'a for the believers", "A story of the Prophets"], "The verse is needed in one of them, and the Du'a in the second.", "s46.0")],
  None),
("s_eid", "The two Eids and the eclipse", "Prayers prayed together.", "courtyard,garland,day", [
  ("The Eid Prayer", "A strong Sunnah of two Rak'ahs. Say seven more Takbirs in the first Rak'ah after the opening one, and five more in the second.", "a27.0", "rows"),
  ("The Khutbah", "It comes after the Prayer.", "a27.0", "minbar"),
  ("The Takbir of Eid", "From sunset on the night of Eid until the imam begins the Prayer. For Eid al-Adha, also after the Fard Prayers, from Fajr on the day of 'Arafah to 'Asr on the last day of Tashriq.", "a27.0", "chandelier"),
  ("An eclipse", "Two Rak'ahs, each with two standings and two Ruku's, then two Khutbahs. It is quiet for the sun and aloud for the moon.", "a28.0", "eclipse")], [
  ("How many extra Takbirs are in the first Rak'ah of Eid?", "Seven", ["Three", "Five", "Nine"], "Seven, then five. The Hanafi school has three and three.", "a27.0"),
  ("What is special about the eclipse Prayer?", "Two Ruku's in every Rak'ah", ["Three Sujuds in every Rak'ah", "It has no Fatihah", "It is prayed sitting"], "Each Rak'ah has two standings and two Ruku's.", "a28.0"),
  ("When is the Khutbah of Eid?", "After the Prayer", ["Before the Prayer", "Between the two Rak'ahs", "The night before"], "It is the opposite of Jumu'ah.", "a27.0")],
  None),
("s_janazah", "Caring for the dead", "What we owe a Muslim who dies.", "garden,graves,dusk", [
  ("Four duties", "To wash, to shroud, to pray over and to bury. If some people do it, the rest are free of the duty.", "s48.0", "jug"),
  ("Washing and shrouding", "Wash an odd number of times, with sidr at first and a little camphor at the end. A man is wrapped in three white cloths and a woman in five.", "a32.0", "towel"),
  ("The Janazah Prayer", "Four Takbirs, standing. Al-Fatihah after the first, blessings on the Prophet ﷺ after the second, Du'a for the person after the third, then the Salam.", "s49.0", "bier"),
  ("The burial", "The grave is as deep as a man with his arm raised. The person lies on the right side facing the Qiblah.", "s49.1", "graves"),
  ("The family", "Visit and comfort them for three days. Weeping is fine. Wailing and tearing clothes are not.", "a32.0", "bread")], [
  ("What is recited after the first Takbir of the Janazah Prayer?", "Al-Fatihah", ["The Tashahhud", "Du'a for the dead", "Blessings on the Prophet ﷺ"], "It is a pillar here. Hanafis say the opening praise.", "s49.0"),
  ("Everyone in a town leaves a Muslim unburied. Who has sinned?", "Everyone who knew and could help", ["Only the family", "Only the imam", "Nobody, as it is a Sunnah"], "It is a duty on the whole community.", "s48.0"),
  ("Which of these is allowed when someone dies?", "Weeping quietly", ["Wailing aloud", "Tearing your clothes", "Building over the grave"], "The Prophet ﷺ wept for those he loved.", "a32.0")],
  ("order", "Put the Janazah Prayer in order", ["Al-Fatihah", "Blessings on the Prophet ﷺ", "Du'a for the person", "Salam"], "A Takbir comes before each of them.", "s49.0")),
("s_sawm1", "Ramadan: who fasts and how it begins", "The conditions and the intention.", "home,dates,gold,1", [
  ("When it begins", "When the new moon is seen, or when Sha'ban has had thirty days.", "s52.0", "crescentBig"),
  ("Who must fast", "Every Muslim who is an adult, of sound mind and able. The sick and the traveller may leave it and make it up.", "s53.1", "calendar"),
  ("The intention", "Intend it at night, before dawn, for every single day of Ramadan.", "s53.2", "lantern"),
  ("What you keep from", "Food, drink, marital relations and making yourself vomit, from true dawn until sunset.", "a43.0", "sunset"),
  ("Its Sunnahs", "Break the fast as soon as the sun sets, eat Suhur late, and leave bad speech.", "a43.0", "dates")], [
  ("Amaya's cousin wakes after dawn and remembers she made no intention last night. Is today's fast of Ramadan valid?", "No; she keeps from food today and makes it up", ["Yes, if she intends it before midday", "Yes, as one intention covers the month", "Yes, because she ate nothing at all"], "A Fard fast needs its intention at night. Hanafis allow it until midday.", "s53.2"),
  ("When is the best time for Suhur?", "Close to dawn", ["Straight after 'Isha'", "At midnight", "Just before you sleep"], "Eating it late is a Sunnah.", "a43.0"),
  ("Which days may never be fasted?", "The two Eids and the three days of Tashriq", ["Every Friday", "The first six days of Shawwal", "The day of 'Arafah"], "They are days of eating, drinking and remembering Allah.", "a43.0")],
  None),
("s_sawm2", "What breaks the fast, and what doesn't", "Know it well before Ramadan.", "nightsky,crescentBig,dawn", [
  ("It breaks", "Anything that goes inside the body through an open passage, on purpose: food, drink, medicine, smoke, nose drops that reach the throat.", "a43.0", "medicine"),
  ("It also breaks", "Vomiting on purpose, marital relations, mani through touch, Hayd, Nifas, and losing your mind.", "a43.0", "bed"),
  ("It doesn't break", "Eating or drinking because you forgot, being forced, or not knowing with a good excuse.", "s57.0", "dates"),
  ("Nor do these", "Swallowing your saliva, the dust of the road, flour in the air, or a fly.", "s57.1", "sacks"),
  ("Vomiting", "If it comes by itself, your fast is fine.", "a43.0", "drops")], [
  ("Abu Bakr forgets he is fasting and drinks a whole glass of water. What about his fast?", "It is still valid; Allah fed him", ["It is broken, because it was a lot", "It is broken, but he has no sin", "It is valid only if he had one sip"], "What is taken forgetfully doesn't break it.", "s57.0"),
  ("Water slips down your throat while you gargle hard. What is the ruling?", "Broken, since you went too far", ["Valid, because you were making Wudu", "Valid, because you didn't mean to", "Broken, and you owe sixty days"], "A fasting person rinses gently. If it slips in without overdoing it, the fast is safe.", "s54.2"),
  ("Which of these leaves your fast whole?", "Vomiting without wanting to", ["Making yourself vomit", "Swallowing a tablet", "Smoking"], "Only vomiting on purpose breaks it.", "a43.0")],
  ("sort", "Does it break the fast?", ["It breaks it", "It doesn't"], [["Eating by mistake", 1], ["Taking a tablet", 0], ["Dust on the road", 1], ["Making yourself vomit", 0], ["Swallowing saliva", 1]], "Think: did it go inside, on purpose?", "s57.0")),
("s_sawm3", "Making up fasts, Fidyah and Kaffarah", "What you owe, and when.", "desert,milestone,night", [
  ("Make it up", "The sick, the traveller, and a sister after Hayd or Nifas make up each day before the next Ramadan.", "s56.0", "calendar"),
  ("Fidyah", "Someone too old to fast gives a mudd of food, about 600 g, for each day. So does anyone who puts making up off until another Ramadan comes, as well as fasting the day.", "a43.0", "sacks"),
  ("Expecting or nursing", "If she fears for herself, she makes the days up. If she fears only for the baby, she makes them up and gives a mudd for each day.", "a43.0", "cradle"),
  ("The great Kaffarah", "It is due for marital relations in the daytime of Ramadan: free a slave, or fast two months in a row, or feed sixty people in need.", "a43.0", "scale"),
  ("Eating on purpose", "It is a great sin. Repent, keep from food for the rest of the day, and make the day up.", "s54.1", "hourglass")], [
  ("Someone eats on purpose in Ramadan with no excuse. What does he owe in this school?", "Repentance and one day made up", ["Two months of fasting in a row", "Feeding sixty people", "Nothing, if he repents"], "The Kaffarah is only for marital relations. In the Hanafi and Maliki schools eating on purpose calls for it too.", "s54.1"),
  ("A very old man can't fast any more. What does he do?", "Give a mudd of food for each day", ["Ask his son to fast for him", "Make it up in winter", "Nothing at all"], "He has no days to make up, only the Fidyah.", "a43.0"),
  ("A healthy sister left three days from last Ramadan, and now it's Ramadan again. What does she owe?", "Three days, and a mudd for each", ["Three days only", "Three mudds only", "Six days"], "The delay without excuse adds the Fidyah.", "s56.1")],
  None),
("s_itikaf", "I'tikaf: staying in the masjid", "A guest in the house of Allah.", "masjid,rolledrug,night", [
  ("What it is", "Staying in a masjid with the intention of worship. It is a Sunnah at any time, and most of all in the last ten nights of Ramadan.", "a44.0", "mihrab"),
  ("Two conditions", "The intention, and staying in the masjid. You need not be fasting.", "a44.0", "lampsRow"),
  ("Every time you enter", "Intend it whenever you go in, even for a short while. ‘Nawaytu al-i'tikaf’: I intend I'tikaf.", "u47.0", "doorOpen"),
  ("If you vowed it", "Don't leave except for a need, like the toilet, or because of illness or Hayd.", "a44.0", "rahl")], [
  ("You sit in the masjid for ten minutes after Zuhr with the intention of I'tikaf. Does it count?", "Yes, there is no least length", ["No, it must be a full day", "No, unless you are fasting", "Only in Ramadan"], "Intention and staying are enough. Hanafis and Malikis tie a vowed I'tikaf to fasting.", "a44.0"),
  ("What spoils I'tikaf?", "Marital relations", ["Eating in the masjid", "Sleeping in the masjid", "Speaking to a friend"], "You may eat, sleep and speak.", "a44.0")],
  None),
("s_zakat1", "Zakat: who pays, and how much", "Cleaning your wealth.", "market,pouch,day,1", [
  ("What it is due on", "Livestock, gold and silver, crops, fruit and trade goods. Money today is counted like gold and silver.", "a33.0", "coins"),
  ("When", "You own the Nisab in full, and a lunar year has passed over it.", "a33.0", "calendar"),
  ("The Nisab", "Gold: 20 mithqals, about 85 g. Silver: 200 dirhams, about 595 g.", "a38.0", "scale"),
  ("How much", "A quarter of a tenth: 2.5%, or £25 in every £1,000.", "a38.0", "banknotes"),
  ("Jewellery", "There is no Zakat on allowed jewellery that a woman wears.", "a38.0", "jewelbox"),
  ("Children too", "Being an adult isn't one of the conditions. A guardian pays from the wealth of an orphan or a child.", "a33.0", "pouch")], [
  ("Amaya's aunt owns 120 g of gold bangles that she wears. Is Zakat due on them in this school?", "No, not on jewellery she wears", ["Yes, since it is over 85 g", "Yes, but only on 35 g of it", "Yes, once in her life"], "In the Hanafi school Zakat is due on it.", "a38.0"),
  ("A shop's stock is worth £8,000 at the end of the year. How much is its Zakat?", "£200", ["£80", "£400", "£800"], "2.5% of £8,000 is £200.", "a40.0"),
  ("An orphan of eight has inherited £30,000. What about Zakat?", "His guardian pays it from his wealth", ["It isn't due until he grows up", "His guardian pays it from his own money", "It is due only on half of it"], "Adulthood is a condition in the Hanafi school, not in this one.", "a33.0")],
  None),
("s_zakat2", "Who may receive Zakat", "Eight groups named in the Qur'an.", "market,sacks,dawn,1", [
  ("Eight groups", "The poor, the needy, those who collect it, those whose hearts are being won, slaves buying their freedom, people in debt, those in the path of Allah, and the stranded traveller.", "a42.0", "bread"),
  ("Poor or needy?", "In this school the poor person has less than half of what he needs. The needy has more than half, but not enough.", "n72.0", "charitybox"),
  ("Who may not", "The rich, those who can earn enough, the family of the Prophet ﷺ, and a disbeliever.", "a42.0", "scale"),
  ("Not your own duty", "Don't give it to those you must already support, like your parents or children.", "a42.0", "houseModel")], [
  ("Can you give your Zakat to your mother because she is poor?", "No, supporting her is already your duty", ["Yes, she is the best person to give to", "Yes, if she lives in another house", "No, because she is a woman"], "Help her from the rest of your money.", "a42.0"),
  ("Which of these may receive Zakat?", "A man who can't pay his debts", ["A healthy man who refuses to work", "Your own daughter", "A wealthy traveller at home"], "People in debt are one of the eight groups.", "a42.0")],
  ("multi", "Who may receive Zakat? Choose all", ["The poor", "A stranded traveller", "Someone in debt"], ["Your father", "A rich neighbour"], "Allah named them Himself in al-Tawbah 60.", "a42.0")),
("s_fitr", "Zakat al-Fitr", "Food for the poor at the end of Ramadan.", "field,wheat,dusk", [
  ("Who gives it", "Every Muslim who has more than the food his family needs for Eid. He gives it for himself and for each Muslim he supports.", "a41.0", "pouch"),
  ("When it is due", "At sunset on the last day of Ramadan. It is best before the Eid Prayer.", "a41.0", "sunset"),
  ("How much", "A Sa' of the main food of your town for each person, like rice or flour: about 2.2 to 2.5 kg.", "a41.0", "sacks"),
  ("Food, not money", "The school asks for food itself.", "a41.0", "wheat")], [
  ("A family of five lives where people mostly eat rice. How much do they give?", "Five Sa's of rice", ["One Sa' for the house", "Five Sa's of dates", "The price of one meal each"], "A Sa' for each person, from the main food of the town.", "a41.0"),
  ("A baby is born two hours after sunset on the night of Eid. Is it due for him?", "No, he was born after it fell due", ["Yes, as he was born before the Prayer", "Yes, but only half a Sa'", "Yes, if he is healthy"], "It falls due at the sunset that ends Ramadan.", "a41.0")],
  None),
("s_hajj1", "Hajj and 'Umrah: who and what", "The pillars and the Wajib acts.", "hijaz,ihram,day", [
  ("Who must go", "A Muslim who is an adult, of sound mind and free, with provision, transport and a safe road. Once in a lifetime.", "a45.0", "camel"),
  ("'Umrah too", "In this school 'Umrah is Fard once in a lifetime as well.", "n33.0", "kaabaArches"),
  ("The pillars of Hajj", "Ihram with its intention, standing at 'Arafah, Tawaf, and Sa'y. Imam al-Nawawi counts cutting the hair too.", "n36.7", "kaabaNight"),
  ("The Wajib acts", "Ihram from the Miqat, stoning the Jamarat, and what the later scholars add, like the nights at Muzdalifah and Mina and the farewell Tawaf.", "a45.0", "jamarat"),
  ("If you miss one", "A missed pillar must be done: the Hajj isn't over without it. A missed Wajib is made up by a sacrifice. A missed Sunnah needs nothing.", "a46.0", "sheep")], [
  ("A pilgrim passed the Miqat without Ihram and went on. What does he owe?", "A sacrifice", ["Nothing, if he forgot", "Another Hajj next year", "Sixty days of fasting"], "It is a Wajib act, so a sacrifice makes up for it.", "a46.0"),
  ("Which of these can't be made up by a sacrifice?", "Standing at 'Arafah", ["Stoning the Jamarat", "Staying the night at Mina", "The farewell Tawaf"], "It is a pillar. If you miss it, you have missed the Hajj.", "a46.0"),
  ("What is the ruling of 'Umrah in this school?", "Fard once in a lifetime", ["Sunnah every year", "Fard only with Hajj", "Allowed in Ramadan only"], "It is a strong Sunnah in the Hanafi and Maliki schools.", "n33.0")],
  None),
("s_hajj2", "In Ihram", "What a pilgrim keeps away from.", "market,silk,dawn", [
  ("Clothes", "A man wears no sewn clothes and leaves his head uncovered. He wears two white cloths. A woman wears her clothes but leaves her face uncovered.", "a46.0", "ihram"),
  ("The body", "No perfume, no cutting hair or nails, and no oil on the hair.", "a46.0", "attar"),
  ("Hunting and marriage", "No hunting, no marriage contract, and nothing between husband and wife.", "a46.0", "bucket"),
  ("If you slip", "For hair, nails, perfume or clothes, choose one: a sheep, three days of fasting, or three Sa's of food for six people in need.", "a47.0", "scale")], [
  ("A man in Ihram puts on a shirt because he is cold. What does he owe?", "A sheep, or three fasts, or food for six", ["A sheep only, with no other choice", "Nothing, as cold is an excuse", "His Hajj again next year"], "He may do it from need, but he still gives the Fidyah.", "a47.0"),
  ("Two pilgrims in Ihram want to get married. What is the ruling?", "The contract isn't valid", ["It is valid with a Fidyah", "It is valid but disliked", "It is valid at Mina only"], "Hanafis allow the contract. This school does not.", "a46.0")],
  ("multi", "What is forbidden in Ihram? Choose all", ["Perfume", "Cutting nails", "Hunting"], ["Bathing", "Wearing sandals"], "You may bathe with unscented soap.", "a46.0")),
("s_hajj3", "'Umrah and Hajj, step by step", "The journey in order.", "hijaz,kaabaArches,night", [
  ("'Umrah", "Ihram, Tawaf, Sa'y, then shave or cut the hair.", "a45.0", "kaabaNight"),
  ("Day 8", "Go to Mina in Ihram and spend the night there.", "u52.0", "tents"),
  ("Day 9: 'Arafah", "Stand there after midday until sunset in Du'a. Then go to Muzdalifah for the night.", "u52.4", "mountainArafah"),
  ("Day 10: Eid", "Stone the large Jamrah, sacrifice, shave, then make the Tawaf of Hajj and Sa'y.", "u52.19", "jamarat"),
  ("Days 11 to 13", "Stay at Mina and stone all three Jamarat after midday, seven pebbles each.", "u52.27", "pebbles"),
  ("Farewell", "Make a last Tawaf before you leave Makkah.", "u53.0", "doorOpen")], [
  ("What comes straight after Tawaf and its two Rak'ahs in 'Umrah?", "Sa'y between Safa and Marwah", ["Cutting the hair", "Standing at 'Arafah", "Stoning the Jamarat"], "Then you shave or cut, and the 'Umrah is done.", "a45.0"),
  ("On which day do pilgrims stand at 'Arafah?", "The 9th of Dhu'l-Hijjah", ["The 8th of Dhu'l-Hijjah", "The 10th of Dhu'l-Hijjah", "The 12th of Dhu'l-Hijjah"], "The 10th is the day of Eid.", "u52.4")],
  ("order", "Put the days of Hajj in order", ["Night at Mina", "Standing at 'Arafah", "Night at Muzdalifah", "Stoning and sacrifice", "Farewell Tawaf"], "Millions make this same journey together.", "u52.0")),
("s_udhiyah", "The Udhiyah and the 'Aqiqah", "Sacrifice for the sake of Allah.", "market,attar,night,1", [
  ("The Udhiyah", "A strong Sunnah for whoever is able, not a Wajib.", "a113.0", "sheep"),
  ("Which animal", "A sheep or goat for one person. A camel or a cow for seven. Not one that is clearly blind in an eye, lame, sick or very thin.", "a113.0", "magnifier"),
  ("When", "From after the Eid Prayer until sunset on the 13th.", "a113.0", "calendar"),
  ("The meat", "Eat some and feed the poor. Don't sell any part of it.", "a113.0", "pot"),
  ("The 'Aqiqah", "On the seventh day after a birth: two sheep for a boy and one for a girl.", "a114.0", "cradle")], [
  ("How many days are there for the Udhiyah in this school?", "Four", ["One", "Two", "Three"], "Eid day and the three days of Tashriq. Other schools say three.", "a113.0"),
  ("How many people can share a cow?", "Seven", ["One", "Four", "Ten"], "A sheep is for one person, and a cow or camel for seven.", "a113.0"),
  ("Can you pay the butcher with the skin?", "No, nothing from it is sold or given as pay", ["Yes, as it can't be eaten", "Yes, if he is poor", "Yes, after the third day"], "It has all been given for Allah.", "a113.0")],
  None),
]
# what differs in the other subjects: these take the place of the same lesson there
SWAP = [
("hh3", "Food and slaughter", "What is Halal to eat.", "field,sheep,dawn,1", [
  ("From the sea", "Everything that lives only in the sea is Halal in this school, prawns and squid included.", "n109.0", "dhow"),
  ("On land", "Sheep, cows, camels, goats, chickens, rabbits and horses are Halal.", "n109.0", "sheep"),
  ("Not allowed", "Pigs, dogs, donkeys, animals that hunt with fangs, and birds that hunt with claws.", "n109.0", "signpost"),
  ("Slaughter", "Cut the windpipe and the food pipe with something sharp. A Muslim, a Jew or a Christian may do it.", "a111.0", "scale"),
  ("Bismillah", "Saying Allah's name is a strong Sunnah here. Never leave it out on purpose.", "a113.0", "pot")], [
  ("Are prawns Halal in the Shafi'i school?", "Yes, like all creatures of the sea", ["No, only fish are Halal from the sea", "Only if they are caught alive", "Only if there is no other food"], "Hanafis eat only fish from the sea, and many of them count prawns as fish.", "n109.0"),
  ("A Muslim butcher forgot to say Bismillah. Is the meat Halal?", "Yes", ["No, it must be thrown away", "Only for someone in need", "Only if he says it while cooking"], "Forgetting does no harm in any of the four schools.", "a113.0")],
  ("sort", "Halal or Haram?", ["Halal", "Haram"], [["Rabbit", 0], ["Eagle", 1], ["Squid", 0], ["Lion", 1], ["Horse", 0]], "Fangs and claws for hunting are the sign to look for.", "n109.0")),
("f_nikah", "The marriage contract", "What makes a marriage valid.", "home,lantern,gold", [
  ("Five pillars", "A husband, a wife, her guardian (Wali), two witnesses, and the words of offer and acceptance.", "n73.2", "scroll"),
  ("The Wali", "A woman doesn't contract her own marriage. Her father does it for her, or the closest man after him.", "n73.3", "houseModel"),
  ("Her say", "She should always be asked. A woman who was married before must agree in words.", "n73.3", "beads"),
  ("The Mahr", "A gift the husband owes her. Anything that has a price will do. It belongs to her alone.", "n76.0", "jewelbox")], [
  ("A couple contract a marriage with two witnesses but no Wali. Is it valid here?", "No, the Wali is a pillar", ["Yes, because she is an adult", "Yes, if the Mahr is paid", "Yes, if it is announced"], "The Hanafi school allows an adult woman to contract it herself. The other three don't.", "n73.3"),
  ("Whose is the Mahr?", "The bride's", ["Her father's", "The couple's together", "The witnesses'"], "No one may take it from her without her heart being happy with it.", "n76.0")],
  None),
]
# the general cards of the usual lesson that stay after ours: (cards, checks)
KEEP = {"hh3": ([1, 6], [3]), "f_nikah": ([1, 4, 5, 6], [2, 3])}
# other lessons: only these cards (C) and questions (Q, M) change; None takes one out
PATCH = {
"hh5": [("C0", {"x": "A man may not look at a woman who is not his Mahram, even at her face, except for a need."}, "n73.0"), ("C2", {"x": "Looking as far as the need goes is allowed for treatment, a witness, trade, teaching, and someone who wants to propose."}, "n73.0"), ("C3", {}, "n73.0"),
  ("Q0", {"why": "Al-Minhaj: he doesn't look at her face, except for a need."}, "n73.0"), ("Q1", {}, "n73.0"), ("Q2", {"why": "Treatment, a witness, trade and teaching are needs."}, "n73.0"), ("M0", {}, "n73.0")],
"hh_cover": [("C0", {"x": "A man covers from the navel to the knee in front of everyone except his wife: in public, at the gym and at sport. What he wears must hide the colour of the skin."}, "n11.0"),
  ("C3", {"x": "A woman covers her body and hair with loose clothes that aren't see-through. As for her face and hands, Imam al-Nawawi says the sound view is that a man may not look at them without a need, so many scholars of the school say she covers them too. Follow a qualified teacher on this."}, "n73.0"),
  ("C4", None), ("C5", {"x": "In front of her Mahram men (father, brother, son, uncle and so on) a woman may show what is not between the navel and the knee, if there is no fear of desire. Modesty asks for more than the least."}, "n73.0"), ("C6", {}, "n73.0"),
  ("C7", {"x": "Where looking isn't allowed, touching isn't either. Both are allowed for treatment, as far as the need goes. So shaking hands with a non-Mahram of the opposite sex is not allowed."}, "n73.0"),
  ("Q0", {"a": "The navel to the knee", "why": "In front of others, and in the Prayer."}, "n11.0"), ("Q1", {"w": ["Nothing at all", "Only her face", "Everything"], "why": "A Mahram may see what isn't between the navel and the knee."}, "n73.0"), ("Q3", {"why": "Al-Minhaj: whenever looking is forbidden, touching is too."}, "n73.0"),
  ("Q4", {"q": "Clothes so thin that the colour of the skin shows…", "why": "Covering means hiding the colour of the skin."}, "n11.0"), ("M0", {}, "n73.0")],
"hh_music": [("C0", {"t": "The Shafi'i position", "x": "Playing instruments like the lute, the harp, the cymbals and the pipe, and choosing to listen to them, is Haram, as Imam al-Nawawi رحمه الله writes in al-Minhaj. The daff is allowed."}, "n116.0"),
  ("C5", {"x": "Poetry, nasheeds and praise of the Messenger of Allah ﷺ are allowed, as long as there are no instruments, no indecent words and nothing said about a woman people know. Al-Minhaj calls plain singing without instruments disliked."}, "n116.0"), ("C6", {}, "n116.0"), ("C7", {}, "n116.0"),
  ("Q0", {"q": "In the Shafi'i school, listening to music with instruments by choice is…"}, "n116.0"), ("Q2", {}, "n116.0"), ("Q3", {"why": "Poetry with good words is allowed."}, "n116.0"), ("M0", {"q": "Allowed or not, in the Shafi'i school?"})],
"hh6": [("C3", {"x": "Riba is in gold, silver and food. When you sell one for the same kind, the amounts must be equal and both sides must hand over at once."}, "a49.0"), ("C4", {}, "a49.0"), ("Q1", {"why": "Dates are food, and the same kind must be equal."}, "a49.0"), ("Q2", {"why": "Equal, and hand to hand."}, "a49.0"), ("M0", {}, "a49.0")],
"f_money": [("C2", {}, "a49.0"), ("M0", {}, "a49.0")],
"hh_oaths": [("C0", {"rows": [["An oath", "By Allah, one of His names or one of His attributes: ‘Wallahi’, ‘Billahi’, ‘By the might of Allah’"], ["Also an oath", "Swearing by the Qur'an, since it is Allah's speech"], ["Not an oath, and forbidden", "Swearing by the Prophet ﷺ, the Ka'bah, your parents or your life"]]}),
  ("C3", {"t": "Which oaths count", "x": "An oath about the past counts in this school, as well as one about the future.", "rows": [["A false oath about the past (ghamus)", "A major sin. It needs sincere repentance, and the expiation too"], ["A slip of the tongue (laghw)", "‘No, by Allah’, ‘yes, by Allah’, said without meaning an oath. Nothing is due"], ["An oath about the future", "Breaking it requires the expiation"]]}, "n111.0"),
  ("C4", {"x": "Do one of the first three. It may be paid before you break the oath or after it, but fasting only after:", "rows": [["Food", "Give ten people in need a mudd each, about 600 g, of the food of your town"], ["Clothing", "Give each of the ten a garment"], ["Freedom", "Free a slave"], ["Only if you can do none of these", "Fast three days. They need not be in a row"]]}, "a116.0"),
  ("C6", {"x": "'Wallahi I'll come tomorrow' is a binding oath if you meant it. If it only slipped off your tongue, nothing is due. Saying 'If I do this, I'm not a Muslim' isn't an oath, but it is a sin to repent from. Don't make Allah's name a casual habit."}, "n111.0"),
  ("C7", {"x": "Abu Bakr's big brother said, 'Wallahi, I'll visit on Saturday', and he meant it. Then he didn't go. He owes the expiation: food or clothing for ten people in need."}, "a116.0"),
  ("C8", {"x": "A vow to Allah to do an act of worship, such as fasting, praying or giving charity, is binding: 'If I recover, I will give £100 in charity', once you recover. A vow to do a sin is not carried out."}, "a117.0"), ("C10", None),
  ("Q0", {}, "a116.0"), ("Q1", {"a": "A major sin that needs repentance and the expiation", "w": ["A slip of the tongue, so nothing is due from him", "Disliked, as the matter is already in the past", "A sin, but one that has no expiation at all"], "why": "The other three schools ask only for repentance, as they say it is too grave for an expiation."}, "n111.0"),
  ("Q2", {"why": "Fasting comes only when the other three are impossible."}, "a116.0"), ("Q4", {}, "a117.0"),
  ("M0", {"why": "An oath is what the heart meant.", "pairs": [["Lying about the past", "Repentance and the expiation"], ["‘No, by Allah’, said without thinking", "Nothing is due"], ["Breaking a promise by Allah", "The expiation"], ["Swearing by the Ka'bah", "Not an oath, and forbidden"]]}, "n111.0")],
"fm_mahram": [("C2", {}, "a79.0"), ("C3", {"x": "Whatever blood makes forbidden, nursing makes forbidden. In the Shafi'i school this needs five separate feeds before the child is two. Then the woman who nursed you is like your mother, and her children like your siblings."}, "a92.0"), ("C4", {}, "a79.0"),
  ("Q1", {"q": "A woman nursed a baby boy on five separate occasions before he was two. Her daughter is to him…", "why": "Five feeds within the first two years make her his foster-mother, and her daughter his foster-sister, whom he may never marry."}, "a92.0"), ("M0", {}, "a79.0")],
"fm_wife": [("C2", {}, "n76.0"), ("C3", {}, "n90.0"), ("C4", {"x": "He must house her in a place that suits someone like her. It need not be his own. Living with his parents is a kindness she may choose."}, "n90.1"),
  ("C6", {"x": "Al-Minhaj puts the food on him ready to eat, with its grinding and baking, so cooking isn't a debt she owes. But serving the home is from good companionship, and the women of the Companions, Fatimah رضي الله عنها among them, did so."}, "n90.0"),
  ("Q0", {}, "n90.0"), ("Q1", {"q": "What kind of home must a husband give his wife in the Shafi'i school?", "a": "One that suits someone like her", "w": ["One that he owns outright", "One next door to his parents", "The cheapest that he can find"], "why": "It may be rented."}, "n90.1"), ("Q2", {}, "n90.0"), ("M0", {}, "n90.0")],
"fm_husband": [("C2", {"x": "She does not let into his home anyone he dislikes, and does not leave the home without his permission except for need. A good husband doesn't keep her from her parents."}, "n90.2"),
  ("Q2", {"q": "How much of his money may she spend without asking him?", "a": "What is customary", "w": ["As much as she likes", "Nothing at all", "Half of what he earns"], "why": "She guards his wealth, and beyond what is customary she asks.", "src": "Ihya' 'Ulum al-Din, Book of the Etiquette of Marriage"})],
"hh_parents": [("C4", {"rows": [["Obey them in all that is not sin"], ["Speak gently, and never say even ‘uff’"], ["Serve them"], ["Ask their permission before long travel"], ["Spend on them if they are in need: this is Wajib on a child who can"]]}, "a93.0"), ("C5", {}, "a93.0"), ("Q2", {}, "a93.0"), ("M0", {}, "a93.0")],
"fm_children": [("C2", {"x": "Say the Adhan in the baby's right ear, give a good name, shave the head and give charity. The 'Aqiqah on the seventh day is a Sunnah: two sheep for a boy and one for a girl."}, "a114.0"), ("C3", {}, "a93.0"), ("Q0", {}, "a93.0"),
  ("C6", {"x": "The mother has the first right to raise a young child. In the Shafi'i school the child stays with her until about seven, and then chooses between the two. The father still pays the maintenance."}, "a94.0"), ("Q2", {"why": "The mother first, until the child can choose."}, "a94.0")],
"sr_worship": [("C3", {"x": "No. 'A'ishah رضي الله عنها was describing his ﷺ night Prayer through the whole year. Tarawih is twenty Rak'ahs, as the Companions رضي الله عنهم prayed in the time of 'Umar رضي الله عنه, and the Shafi'i school holds to that."}, "u23.10")],
"qr5": [("C4", {"x": "In the Shafi'i school, a person without Wudu may not touch the Qur'an or carry it, even by its strap or in its case. You may carry a bag that has a Mushaf among other things. Someone in Janabah may not recite it either."}, "u6.12"),
  ("C5", {"x": "Abu Bakr's Wudu has broken and his mother asks him to pass the Mushaf. He makes Wudu first, then picks it up. If he couldn't, he would ask his father to pass it."}, "s13.0"),
  ("Q1", {"q": "Without Wudu, may you carry the Qur'an by its strap in the Shafi'i school?", "a": "No, not by its strap or in its case", "w": ["Yes, as you aren't touching its pages", "Yes, if it is only for a few steps", "Yes, as only Janabah prevents it"], "why": "What belongs to the Mushaf takes its ruling."}, "u6.12"),
  ("M0", {"q": "No Wudu: may you do it? (Shafi'i)", "items": [["Recite from memory", 0], ["Touch the Mushaf with your hand", 1], ["Carry a suitcase with a Mushaf among your clothes", 0], ["Lift the Mushaf by its strap", 1]], "why": "Reciting from memory doesn't need Wudu, but touching and carrying do."}, "u6.12")],
}
