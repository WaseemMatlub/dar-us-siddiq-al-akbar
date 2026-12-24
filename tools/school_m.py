"""The Fiqh lessons of the Fard al-'Ayn in the Maliki school. Every card and question points to a line in one of the school's own books.
Books: k Mukhtasar al-Akhdari, r al-Risalah of Ibn Abi Zayd al-Qayrawani, x Mukhtasar Khalil, q al-Qawanin al-Fiqhiyyah of Ibn Juzayy, t al-Muwatta', w al-Waraqat.
Built by tools/school_lessons.py."""
UNIT = {"sub": "Purification, Prayer, Fasting, Zakat and Hajj, in the Maliki school", "book": "Mukhtasar al-Akhdari and the Risalah"}
L = [
("m_school", "Our school and its words", "Imam Malik رحمه الله, and what each ruling means.", "study,scroll,day,1", [
  ("Our school", "You follow the school of Imam Malik ibn Anas رحمه الله, the Imam of Madinah. He was born there in 93 AH, taught there all his life, and passed away there in 179 AH.", "r0.2", "bookcase"),
  ("The people of Madinah", "He gave great weight to what the people of Madinah did together, since they had it from the Companions رضي الله عنهم. In al-Muwatta' he writes, ‘what is agreed on among us’.", "t156.12", "palmMasjid"),
  ("Fard, or Wajib", "What must be done. Leaving it is a sin. In this school the two words mean the same thing.", "w2.1", "tablets"),
  ("Sunnah and Fadilah", "Both are rewarded. A Sunnah is the stronger of the two. A Fadilah is a virtue that makes the act more beautiful.", "q31.2", "signpost"),
  ("Haram, Makruh and Mubah", "Haram: leaving it is rewarded and doing it is punished. Makruh: leaving it is rewarded and doing it isn't punished. Mubah: neither.", "w2.0", "scale")], [
  ("Why did Imam Malik رحمه الله give weight to the practice of Madinah?", "They had it from the Companions", ["It was the largest city of its time", "It was the easiest practice to follow", "They had no Hadith to go by"], "Whole families there had learnt it from those who prayed behind the Prophet ﷺ.", "t156.12"),
  ("You leave out a Fadilah of the Prayer. What has happened?", "You missed a reward, with no sin", ["You must make the Sujud of forgetting", "You must pray the Prayer again", "You have a sin to repent from"], "A Fadilah is a virtue. There is no Sujud for it.", "k14.2"),
  ("You leave a Makruh act for the sake of Allah. What do you get?", "A reward", ["Nothing, as it was allowed", "The reward of a Fard act", "Only freedom from its sin"], "Leaving Makruh is rewarded, but doing it isn't punished.", "w2.0")],
  ("match", "Match each ruling with what it means", [["Fard", "Leaving it is a sin"], ["Fadilah", "A virtue that adds beauty"], ["Makruh", "Leaving it is rewarded"], ["Mubah", "No reward and no blame"]], "These words tell you how to treat every act of the day.", "w2.0")),
("m_water", "Water you can use", "Which water purifies, and which doesn't.", "desert,well,dawn,1", [
  ("Plain water", "You can only purify yourself with water that is pure and still plain: its colour, taste and smell haven't changed.", "k2.0", "river"),
  ("Changed by something else", "If oil, fat, soap or dirt changes it, it no longer purifies.", "k2.1", "jug"),
  ("Changed by the ground", "Earth, black mud and salt ground don't harm it. They are part of where water lives.", "k2.1", "bucket"),
  ("A little impurity", "If a little impurity falls in and nothing changes, the water is still pure. It is disliked to use a small amount like that when you have other water.", "x2.2", "drops"),
  ("Animals", "Every living animal is pure in this school, with its sweat and saliva. If a dog drinks from your water bowl, it is recommended to pour the water away and wash the bowl seven times.", "x4.2", "stoneBasin")], [
  ("A tiny drop of urine falls in a basin, and nothing about the water changes. What is its ruling?", "Pure, but disliked if you have other water", ["Impure, because it is less than two qullahs", "Impure, because any drop spoils a basin", "Pure, and nothing about it is disliked"], "It becomes impure only when something changes.", "x2.2"),
  ("Soap has clouded the water in a bucket. Can you make Wudu with it?", "No, as it is no longer plain water", ["Yes, because soap is clean", "No, because it is now impure", "Yes, if it still smells nice"], "It is pure, so you can wash the floor with it. It just doesn't purify you.", "k2.1"),
  ("After heavy rain the river is brown with mud. Can you make Wudu in it?", "Yes, earth doesn't harm water", ["No, as its colour has changed", "Yes, once you have boiled it", "No, unless you have no other"], "What water rests on doesn't take away its power to purify.", "k2.1"),
  ("How is a bowl washed after a dog drinks from it?", "Seven times with water", ["Seven times, one with earth", "Three times with soap", "Once is always enough"], "The school doesn't add earth. The washing is an act of worship, as a living dog is pure.", "x4.2")],
  ("sort", "Does it purify you, or not?", ["It purifies", "It doesn't"], [["Muddy river water", 0], ["Soapy water", 1], ["Sea water", 0], ["Water with oil on it that has changed", 1], ["Rain water", 0]], "Ask what changed it, and whether it comes from the ground.", "k2.1")),
("m_istinja", "Using the toilet and Istinja'", "Cleaning yourself, and the manners of the toilet.", "masjid,ewer,gold", [
  ("A duty", "Remove the impurity so that you don't pray with it on your body. It needs no intention.", "r4.0", "ewer"),
  ("Water or stones", "Three stones, or tissue, are enough if the last one comes out clean. Water is purer, and the scholars like it more. Using both is best.", "r4.0", "pebbles"),
  ("After passing wind", "Don't make Istinja' for it. Only make Wudu.", "r4.0", "towel"),
  ("Manners", "Go in with the left foot and out with the right. Stay hidden and quiet. Keep away from paths, shade people use and still water. In the open, don't face the Qiblah or turn your back to it.", "x8.2", "compass")], [
  ("You passed wind and want to pray. What do you need?", "Wudu only", ["Istinja', then Wudu", "Istinja' only", "Nothing at all"], "The Risalah: no Istinja' is made for wind.", "r4.0"),
  ("Which is the best way to clean yourself?", "Tissue first and then water", ["Water first and then tissue", "Three tissues and no water", "Any one of them, all equal"], "Both together is best, then water alone, then stones or tissue alone.", "q23.0"),
  ("Which foot do you leave the toilet with?", "The right", ["The left", "Either one", "Both together"], "Left in and right out. The masjid is the other way round.", "x8.2")],
  ("multi", "Where should you never relieve yourself? Choose all", ["On a path people walk", "In still water", "In shade people sit in"], ["In a private toilet", "In an empty, open field"], "These are places that bring people's curses.", "q23.0")),
("m_wudu", "The seven obligations of Wudu", "Without these seven, Wudu isn't valid.", "masjid,wuduArea,dusk", [
  ("The intention", "Intend Wudu in your heart as you begin.", "k3.0", "candle"),
  ("The face and arms", "Wash the whole face, then both arms with the elbows. Run your fingers between each other.", "k3.5", "ewer"),
  ("The head", "Wipe all of it, from the front hairline to the nape of the neck.", "k3.0", "towel"),
  ("The feet", "Wash both feet with the ankles.", "k3.0", "stoneBasin"),
  ("Rubbing", "Pass your hand over each limb as you wash it. Letting water run isn't enough.", "k3.0", "drops"),
  ("Without a gap", "Go from one limb to the next without a long break.", "k3.0", "tally")], [
  ("Abu Bakr holds his arm under the tap but doesn't rub it. What is missing?", "An obligation, since rubbing is Fard", ["A virtue, since water has reached it", "Nothing, as long as the arm is wet", "A Sunnah, so he may leave it out"], "Rubbing is one of the seven in this school.", "k3.0"),
  ("How much of the head must be wiped?", "All of it", ["A quarter of it", "Any part of it", "Only the front half"], "The whole head is Fard here, and the wipe back to the front is a Sunnah.", "k3.0"),
  ("You washed your face and arms, then talked on the phone for twenty minutes. What about your Wudu?", "Begin again, as the gap was long", ["Go on from the head, as nothing broke it", "It is valid if your arms are still damp", "Go on, but say Bismillah again"], "Doing Wudu in one go is Fard.", "k3.0"),
  ("Which of these is a Sunnah and not a Fard?", "Washing in order", ["Rubbing the limbs", "The intention", "Wiping the whole head"], "Order is a Sunnah in this school. The Shafi'is and Hanbalis make it Fard.", "k3.1")],
  ("multi", "Which of these are Fard in Wudu? Choose all", ["Rubbing", "The intention", "Wiping the whole head"], ["Rinsing the mouth", "Washing three times", "Saying Bismillah"], "Seven are Fard: intention, face, arms, head, feet, rubbing and no gaps.", "k3.0")),
("m_wudu2", "The Sunnahs and virtues of Wudu", "What makes your Wudu complete.", "garden,drops,night,1", [
  ("At the start", "Wash the hands to the wrists, rinse the mouth, draw water into the nose and blow it out.", "k3.1", "ewer"),
  ("The head and ears", "Bring the wipe back to the front, and wipe the ears with fresh water.", "k3.1", "stoneBasin"),
  ("In order", "Keep the obligations in their order.", "k3.1", "tally"),
  ("The virtues", "Say Bismillah, use the Miswak, wash two or three times, begin with the right, and use little water.", "k3.4", "miswak"),
  ("If you forget one", "If you forget a Sunnah, do it when you remember. You don't pray again.", "k3.2", "pocketwatch")], [
  ("You remember at the end of Wudu that you didn't rinse your mouth. What do you do?", "Rinse it now; your Wudu is valid", ["Start the Wudu again from the hands", "Leave it, and never mention it", "Make Wudu again before you pray"], "It is a Sunnah, so do it when you remember.", "k3.2"),
  ("Using very little water for Wudu is…", "A virtue", ["Disliked", "Not allowed", "A Fard"], "Wasting water is disliked, even by a river.", "k3.4"),
  ("You remember a dry patch on your arm after you have prayed. What now?", "Wash the patch and pray again", ["Nothing, the Prayer is finished", "Make the Sujud of forgetting", "Wash the patch, but don't pray again"], "A missed patch is a missed obligation.", "k3.3")],
  ("sort", "Fard or not in Wudu?", ["Fard", "Sunnah or virtue"], [["Rubbing the limbs", 0], ["Saying Bismillah", 1], ["Wiping the ears", 1], ["The intention", 0], ["Using the Miswak", 1]], "The Sunnahs are eight, and the virtues come after them.", "k3.4")),
("m_breaks", "What breaks Wudu", "Things that come out, and things that lead to it.", "courtyard,stoneBasin,day", [
  ("What comes out", "Urine, stool, wind and what flows with them in the normal way.", "k4.0", "drops"),
  ("Losing awareness", "Heavy sleep, fainting, being drunk or losing your mind. A light sleep doesn't break it.", "k4.1", "bed"),
  ("Touching", "Touching a person you could be attracted to breaks it only if you wanted pleasure or felt it.", "k4.1", "silk"),
  ("The private parts", "A man touching his own private part with the palm or the inside of the fingers.", "k4.1", "robe"),
  ("Doubt", "If you know you had Wudu but aren't sure whether it broke, make it again. Someone who doubts all the time ignores it.", "k4.2", "scale")], [
  ("You are sure you made Wudu, but not whether you lost it. What does the school say?", "Make Wudu again", ["You still have Wudu", "Pray, then make Wudu", "Ask someone who saw you"], "Prayer is a debt you must be sure to pay. The other three schools stay with the Wudu.", "k4.2"),
  ("Amaya's father shakes his wife's hand to say Salam, with no other thought. What about his Wudu?", "It isn't broken", ["It is broken, as skin touched skin", "It is broken, but hers isn't", "It is broken if he held it long"], "Touch breaks it only with pleasure, wanted or felt.", "k4.1"),
  ("You nod off on the bus and still hear every stop being called. Is your Wudu broken?", "No, that is light sleep", ["Yes, because any sleep breaks it", "Yes, because you were sitting", "No, unless you were leaning"], "Heavy sleep is when you no longer notice what goes on around you.", "k4.1"),
  ("Your nose bleeds after Wudu. What do you do?", "Wash it off; the Wudu stays", ["Make Wudu again, as blood breaks it", "Make Ghusl if a lot came out", "Wait an hour, then make Wudu"], "Blood isn't one of the things that break it here.", "k4.0")],
  ("sort", "Does it break Wudu?", ["It breaks it", "It doesn't"], [["Heavy sleep", 0], ["Vomiting", 1], ["Passing wind", 0], ["Bleeding from a knee", 1], ["Fainting", 0]], "Think of what comes out, and of losing awareness.", "k4.1")),
("m_ghusl", "Ghusl: the full bath", "When it is needed and how it is done.", "oasis,bucket,gold,1", [
  ("What makes it Wajib", "Janabah, Hayd and Nifas. Janabah means marital relations, or the emission of mani with pleasure, asleep or awake.", "k5.0", "calendar"),
  ("Four obligations", "The intention at the start, going on without a gap, rubbing, and covering the whole body.", "k5.3", "bucket"),
  ("Its Sunnahs", "Wash the hands first, rinse the mouth, draw water into the nose and blow it out, and wipe the inside of the ears.", "k5.4", "drops"),
  ("The best way", "Wash off any impurity, make Wudu, pour water on the head three times, then the right side and the left.", "k5.5", "towel"),
  ("Until you make it", "Someone in Janabah doesn't enter the masjid or recite the Qur'an, except a verse or so for protection.", "k5.7", "mushafShelf")], [
  ("You stand in the shower and water covers you, but you rub nothing. Is it a valid Ghusl here?", "No, because rubbing is Fard", ["Yes, because water has covered it all", "Yes, if you stay in for ten minutes", "No, because you must use a jug"], "Use a cloth for the places your hand can't reach.", "k5.3"),
  ("Someone dreams but finds nothing on his clothes. Does he need Ghusl?", "No", ["Yes, because he remembers it", "Yes, but only before Fajr", "Only Wudu and clean clothes"], "Ghusl follows the emission, not the dream.", "k5.2"),
  ("You find you missed a patch in Ghusl. A week has passed. What now?", "Wash it at once, and repeat the Prayers", ["Do the whole Ghusl again, and nothing else", "Wash it, but the Prayers were fine", "Nothing, because too long has passed"], "Don't delay once you remember, or the whole Ghusl is lost.", "k5.6")],
  ("order", "Put the best way of Ghusl in order", ["Wash off any impurity", "Make Wudu", "Pour water on the head", "Wash the right side", "Wash the left side"], "Rub as you go.", "k5.5")),
("m_najasa", "Impurities and how to wash them", "What is impure, and what isn't.", "courtyard,clothesline,dusk,1", [
  ("Impure", "Human urine and stool, flowing blood, pus, wine, and the meat of an animal that died without slaughter.", "x3.0", "scale"),
  ("Not impure", "The urine and droppings of animals whose meat is Halal, like sheep, cows and doves.", "x3.0", "sheep"),
  ("Washing it off", "Wash the place until the water runs clean. If you know it's there but not where, wash the whole garment.", "k2.2", "bucket"),
  ("If you aren't sure", "If you doubt whether an impurity touched your clothes, sprinkle them with water.", "k2.2", "drops"),
  ("If you prayed with it", "If you forgot it and remember after the Salam, pray again while the time is still in.", "k2.3", "robe")], [
  ("A pigeon's droppings land on your sleeve. Can you pray?", "Yes, it isn't impure", ["No, you must wash it off", "Yes, if it is a small spot", "No, unless it has dried"], "It is an animal whose meat is Halal.", "x3.0"),
  ("You see after Zuhr that there was urine on your trousers. It's still Zuhr time. What do you do?", "Change and pray Zuhr again", ["Nothing, as you didn't know", "Make the Sujud of forgetting", "Make it up with 'Asr"], "Repeating it within its time is the ruling for someone who forgot.", "k2.3"),
  ("You think a puddle may have splashed your robe, but you can't tell. What is enough?", "Sprinkling it with water", ["Washing the whole robe", "Washing it seven times", "Wiping it with a dry cloth"], "Doubt is answered with sprinkling.", "k2.2")],
  ("sort", "Impure or not in this school?", ["Impure", "Not impure"], [["Human urine", 0], ["Sheep droppings", 1], ["Flowing blood", 0], ["Cow's urine", 1], ["Wine", 0]], "For animals, look at whether their meat is Halal.", "x3.0")),
("m_tayammum", "Tayammum: when you can't use water", "Purifying yourself with the earth.", "oasis,river,night", [
  ("Who may", "A traveller or someone ill, for any Prayer. Someone at home and healthy, for a Fard Prayer when there isn't time to get water.", "k6.0", "well"),
  ("With what", "The surface of the earth: soil, stone, sand, even snow. Not wood, mats or grass.", "k6.3", "stone"),
  ("Its obligations", "The intention, a pure surface, the first strike, the face, the hands to the wrists, no gaps, and the time having come in.", "k6.2", "rolledrug"),
  ("Its Sunnahs", "A second strike for the hands, wiping on to the elbows, and the face before the hands.", "k6.4", "drops"),
  ("One Fard each", "Two Fard Prayers aren't prayed with one Tayammum. Sunnah Prayers may follow the Fard.", "k6.5", "timetable")], [
  ("Can a traveller make Tayammum on a smooth rock with no dust?", "Yes, stone is part of the earth", ["No, there must be dust on it", "No, only soil may be used", "Yes, but only if he is ill"], "Shafi'is and Hanbalis ask for dust. Malikis and Hanafis don't.", "k6.3"),
  ("How far must the hands be wiped?", "To the wrists", ["To the elbows", "To the shoulders", "Only the palms"], "To the wrists is Fard, and on to the elbows is a Sunnah.", "k6.2"),
  ("You prayed Maghrib with Tayammum. 'Isha' comes and there is still no water. What now?", "Make a new Tayammum", ["Pray 'Isha' with the same one", "Pray 'Isha' without either", "Wait for water until dawn"], "One Tayammum doesn't cover two Fard Prayers.", "k6.5")],
  ("sort", "Can you make Tayammum with it?", ["Yes", "No"], [["Sand", 0], ["A wooden door", 1], ["A stone", 0], ["Grass", 1], ["Soil", 0]], "It must be from the earth itself.", "k6.3")),
("m_khuff", "Wiping over Khuffs", "Leather socks in place of washing the feet.", "nightsky,galaxy,night,1", [
  ("When you may", "Put them on after washing the feet in a complete Wudu. They must be leather, sewn, and cover the ankles.", "x11.0", "khuff"),
  ("How", "Right hand on top of the foot and left hand underneath, from the toes to the ankles. Then do the left foot.", "r7.0", "ewer"),
  ("How long", "There is no time limit in this school. It is recommended to take them off every Friday.", "x11.0", "pocketwatch"),
  ("What ends it", "Taking them off, a large tear, or anything that calls for Ghusl.", "x11.0", "calendar")], [
  ("Abu Bakr has worn his Khuffs for three days at home. May he still wipe over them?", "Yes, as there is no time limit", ["No, a day and a night is the limit", "No, three days is only for travel", "Yes, but only if he is ill"], "The other three schools set one day at home and three on a journey.", "x11.0"),
  ("Can he wipe over cotton socks?", "No, they must be leather", ["Yes, if they are thick", "Yes, if they are clean", "No, unless it is winter"], "Leather is a condition in this school.", "x11.0"),
  ("Which part of the Khuff is wiped?", "The top and the bottom", ["Only the bottom", "Only the heel", "Only the toes"], "If the top is left out the wipe isn't valid.", "x11.0")],
  None),
("m_hayd", "Hayd and Nifas: A Sister's Purity", "How long they last, and what to do.", "home,calendar,gold", [
  ("Hayd", "There is no shortest length for worship: even a little counts. The longest is fifteen days.", "k7.0", "calendar"),
  ("Her usual days", "A sister goes by her habit. If it goes on, she adds three days, as long as she doesn't pass fifteen.", "k7.1", "moonPhases"),
  ("Nifas", "The bleeding after a birth lasts at most sixty days. If it stops on the first day, she makes Ghusl and prays.", "k7.5", "cradle"),
  ("What waits", "She doesn't pray, fast, make Tawaf, touch the Mushaf or enter the masjid. She may recite the Qur'an from memory, and Du'a, Dhikr and Salawat are always open to her.", "k7.3", "beads"),
  ("Afterwards", "She makes up the fasts she missed, but not the Prayers.", "k7.3", "mushafShelf")], [
  ("May a sister recite the Qur'an by heart during her Hayd in this school?", "Yes, it is allowed", ["No, not a single verse", "Only al-Fatihah", "Only in Ramadan"], "Al-Akhdari says it plainly. The other three schools don't allow it.", "k7.3"),
  ("Her habit is six days, and this month it carries on. When does she stop waiting?", "After nine days", ["After six days", "After ten days", "After fifteen days"], "Her habit and three days more.", "k7.1"),
  ("What does she make up later?", "The fasts, but not the Prayers", ["The Prayers, but not the fasts", "Both the fasts and the Prayers", "Neither of the two"], "It is a mercy from Allah that the Prayers aren't made up.", "k7.3")],
  None),
("m_times", "The five Prayer times", "The chosen time and the time of need.", "masjid,timetable,dusk", [
  ("Two times", "Each Prayer has a chosen time, and after it a time of need for people with an excuse. Waiting until then without an excuse is a sin.", "k8.3", "pocketwatch"),
  ("Zuhr and 'Asr", "Zuhr: from midday until a shadow is as long as the thing. 'Asr: from then until the sun turns yellow. Need: until sunset.", "k8.0", "sundial"),
  ("Maghrib and 'Isha'", "Maghrib: just after sunset, as long as it takes to get ready and pray. 'Isha': from when the red has gone until a third of the night. Need: until dawn.", "k8.1", "sunset"),
  ("Fajr", "From dawn until it is bright. Need: until sunrise.", "k8.2", "fajr"),
  ("When not to pray extra", "After Fajr until the sun is up, after 'Asr until Maghrib, and once the imam sits on the minbar on Friday.", "k8.4", "minbar")], [
  ("Someone with no excuse prays 'Asr just before sunset, when the sun has turned yellow. What is the ruling?", "Valid, but he has sinned by the delay", ["Valid, and he has done nothing wrong", "Not valid, so he makes it up", "Valid, but it counts as a Sunnah"], "That is the time of need, for people with an excuse.", "k8.0"),
  ("What is the chosen time of 'Isha'?", "Until a third of the night", ["Until midnight", "Until dawn", "Until sunrise"], "After that is the time of need, until dawn.", "k8.1"),
  ("Which of these is an excuse for being late?", "Being asleep", ["Being busy at work", "Watching a match", "Being tired"], "Someone who slept or forgot has no sin, and prays when he remembers.", "k8.3")],
  ("order", "Put them in order, from dawn", ["Fajr", "Zuhr", "'Asr", "Maghrib", "'Isha'"], "The day of a Muslim is built around these five.", "k8.0")),
("m_adhan", "The Adhan and Iqamah", "The call to the Prayer.", "desert,fajr,night,1", [
  ("Its ruling", "The Adhan is Wajib in masjids and for groups that always pray together. For a man on his own it is good. The Iqamah is a Sunnah for every Fard.", "r9.0", "minaret"),
  ("Two Takbirs", "The Adhan opens with two Takbirs, not four.", "r9.0", "scroll"),
  ("Tarji'", "Say the two testimonies, then say them again in a louder voice.", "r9.0", "dome"),
  ("In Fajr", "Add ‘al-salatu khayrun min al-nawm’ twice. Fajr is the only Prayer whose Adhan may be called before its time, in the last sixth of the night.", "r9.0", "fajr"),
  ("The Iqamah", "Each line once, even ‘qad qamati al-salah’. Only the Takbirs are said twice.", "r9.0", "rows")], [
  ("How many Takbirs open the Adhan in this school?", "Two", ["One", "Three", "Four"], "The other three schools open with four.", "r9.0"),
  ("In the Iqamah, how many times is ‘qad qamati al-salah’ said?", "Once", ["Twice", "Three times", "Not at all"], "The Risalah: the Iqamah is single.", "r9.0"),
  ("The Adhan of Zuhr was called ten minutes early. What should happen?", "It is called again when the time comes", ["Nothing, because ten minutes is close", "The Iqamah takes its place", "Zuhr may be prayed straight away"], "Only the Adhan of Fajr may be called early.", "r9.0")],
  None),
("m_before", "Before you pray", "The conditions, and covering yourself.", "home,turban,day", [
  ("Be pure", "Wudu, or Ghusl if it is due, and a body, clothes and place free of impurity.", "k9.0", "ewer"),
  ("Be ready", "Cover yourself, face the Qiblah, don't speak, and don't move about much.", "k9.0", "compass"),
  ("What a man covers", "From the navel to the knee.", "k9.1", "robe"),
  ("What a woman covers", "Everything except the face and hands.", "k9.1", "silk"),
  ("If you got the Qiblah wrong", "Pray again if the time is still in.", "k9.4", "map")], [
  ("After Zuhr you find you faced the wrong way by mistake. It's still Zuhr time. What now?", "Pray it again within the time", ["Nothing, because you did your best", "Make it up the next day", "Make the Sujud of forgetting"], "The repeat within the time is recommended for an honest mistake.", "k9.4"),
  ("Which part may a woman leave uncovered in Prayer?", "Her face and hands", ["Her face, hands and feet", "Her face only", "Her forearms and face"], "Her feet are covered too.", "k9.1"),
  ("Which of these is a condition of the Prayer?", "Facing the Qiblah", ["Praying in a masjid", "The Iqamah", "A prayer mat"], "Conditions must be there from beginning to end.", "k9.0")],
  ("multi", "What must be in place before the Prayer? Choose all", ["Wudu", "Clean clothes", "Facing the Qiblah", "Being covered"], ["Saying the intention aloud", "Raising the hands"], "The last one is a virtue at the opening Takbir.", "k9.0")),
("m_pillars", "The obligations of the Prayer", "Leave one out and the Prayer isn't valid.", "masjid,rug,gold,1", [
  ("To begin", "Intend the Prayer you are praying, and say the opening Takbir standing. The intention goes with the Takbir.", "k10.1", "mihrab"),
  ("Al-Fatihah", "Recite it standing. When the imam recites aloud, you listen. When he recites quietly, reciting behind him is recommended.", "k10.0", "rahl"),
  ("Ruku' and Sujud", "Bow and rise from it, then put your forehead on the ground and rise from it.", "k10.0", "rug"),
  ("Still and straight", "Stand and sit up straight, and be still in each one.", "k10.0", "rugHang"),
  ("To end", "The Salam, and sitting for it. All of these in order.", "k10.0", "doorOpen")], [
  ("The imam is reciting aloud in Fajr. What do you do?", "Listen quietly", ["Recite al-Fatihah under your breath", "Recite with him, word by word", "Recite a different Surah"], "The Risalah: recite with the imam when he is quiet, not when he is aloud.", "r11.0"),
  ("What is the ruling of the final Tashahhud here?", "A Sunnah", ["A pillar", "A condition", "Disliked"], "What is Fard at the end is the Salam and sitting for it.", "k10.3"),
  ("Abu Bakr rushes his Ruku' and comes up before he is still. What is missing?", "An obligation of the Prayer", ["A virtue of the Prayer", "Only good manners", "A Sunnah of the Ruku'"], "Being still is one of the obligations.", "k10.0")],
  ("sort", "Fard or Sunnah?", ["Fard", "Sunnah"], [["The opening Takbir", 0], ["The Tashahhud", 1], ["Rising from Ruku'", 0], ["A Surah after al-Fatihah", 1], ["The Salam", 0]], "Fard must be done. Forgetting two Sunnahs or more needs the Sujud.", "k10.2")),
("m_sunan", "The Sunnahs and virtues of the Prayer", "Know which is which.", "study,bookStack,dawn,1", [
  ("The Sunnahs", "The Iqamah, a Surah, being quiet or aloud where you should, ‘Sami'a Allahu liman hamidah’, every Takbir after the first, both Tashahhuds and sitting for them.", "k10.3", "kufi"),
  ("A Sutrah", "Put something in front of you: about a forearm high and as thick as a spear.", "k10.4", "shadowstick"),
  ("The virtues", "Raising the hands at the opening Takbir only, Amin said quietly, Tasbih in Ruku', Du'a in Sujud, and moving the index finger in the Tashahhud.", "k10.5", "beads"),
  ("The Qunut", "A quiet Du'a in the second Rak'ah of Fajr, before the Ruku'.", "k10.7", "raincloud"),
  ("Disliked", "In a Fard Prayer, saying the Basmalah or seeking refuge aloud or quietly, looking around, closing the eyes, and thinking of worldly things.", "k10.9", "phone")], [
  ("Do you say ‘Bismillah al-Rahman al-Rahim’ before al-Fatihah in Zuhr?", "No, it is disliked in a Fard Prayer", ["Yes, or the Fatihah isn't complete", "Yes, but quietly to yourself", "Only in the first Rak'ah"], "You may say it in a voluntary Prayer. Each school has its proof for this.", "k10.9"),
  ("When are the hands raised in this school?", "At the opening Takbir", ["At every Takbir", "Going into every Ruku'", "Rising from every Sujud"], "It is a virtue of the Prayer.", "k10.5"),
  ("Where are the hands kept while you stand?", "By the sides, as Khalil says", ["On the knees", "Behind the back", "On the shoulders"], "Khalil prefers it in a Fard Prayer. Ibn Juzayy counts folding the hands as a virtue, so you will see both.", "x22.0")],
  ("sort", "Sunnah or virtue?", ["Sunnah", "Virtue"], [["The Tashahhud", 0], ["The Qunut of Fajr", 1], ["Saying Amin", 1], ["A Surah after al-Fatihah", 0], ["Raising the hands", 1]], "This matters: only a Sunnah can call for a Sujud.", "k10.5")),
("m_how1", "How to pray (1): from Takbir to Ruku'", "The Prayer step by step in the Maliki school.", "masjid,beads,dusk,1", [
  ("The opening Takbir", "Say ‘Allahu akbar’ with your hands raised to your shoulders or a little lower. No other words will do.", "r10.0", "rug"),
  ("Recite", "Go straight to ‘al-hamdu lillahi rabb al-'alamin’. Say Amin quietly after ‘wa la al-dallin’, then recite a Surah.", "r10.0", "rahl"),
  ("Which Surah", "Longest in Fajr, then Zuhr, short in 'Asr and Maghrib, medium in 'Isha'.", "k10.6", "mushafOpen"),
  ("Ruku'", "Say the Takbir as you go down. Hold your knees, keep your back level, and hold your arms away from your sides.", "r10.0", "rugHang"),
  ("Praise Him", "Say ‘Subhana rabbiya al-'azimi wa bi hamdih’. There is no set number. Don't make Du'a in Ruku'.", "r10.0", "beads")], [
  ("What comes straight after the opening Takbir in a Fard Prayer?", "Al-Fatihah", ["The opening Du'a", "Seeking refuge with Allah", "The Basmalah"], "You begin with ‘al-hamdu lillah’.", "r10.0"),
  ("How many times must you say Tasbih in Ruku'?", "There is no set number", ["Three times", "Five times", "Seven times"], "The Risalah sets no fixed words and no limit for staying in it.", "r10.0"),
  ("Which Prayer has the longest recitation?", "Fajr", ["Zuhr", "'Asr", "Maghrib"], "Fajr first, then Zuhr.", "k10.6")],
  ("order", "Put the start of the Prayer in order", ["Opening Takbir", "Al-Fatihah", "Amin", "A Surah", "Ruku'"], "Learn it slowly, and your heart will have time to be present.", "r10.0")),
("m_how2", "How to pray (2): from rising to Salam", "The rest of the Prayer.", "masjid,rug,night", [
  ("Rise", "Say ‘Sami'a Allahu liman hamidah’, then ‘Allahumma rabbana wa laka al-hamd’. Stand still. Behind an imam, say only the second.", "r10.0", "birds"),
  ("Sujud", "Go down with the forehead and nose on the ground, your hands level with your ears or a little lower. Make as much Du'a as you like.", "r10.1", "rugOutdoor"),
  ("Stand up", "After the second Sujud stand straight up, leaning on your hands. Don't sit first.", "r10.1", "shadowstick"),
  ("Sit", "In every sitting, sit on the ground with the left leg folded and the right foot upright.", "r10.2", "cushion"),
  ("The Tashahhud", "‘Al-tahiyyatu lillah, al-zakiyatu lillah, al-tayyibatu al-salawatu lillah…’ Point with the right index finger.", "r10.2", "beads"),
  ("Salam", "Say ‘al-salamu 'alaykum’ once, facing forward and turning a little to the right.", "r10.3", "doorOpen")], [
  ("You are praying alone. How many Salams do you say?", "One", ["Two", "Three", "Four"], "Behind an imam you add one to answer him, and one to the left if someone is there.", "r10.3"),
  ("How do you sit in the middle Tashahhud?", "On the ground, right foot upright", ["On your left foot", "On both of your heels", "Cross-legged"], "The Risalah: don't sit on the left foot.", "r10.2"),
  ("How do you get up from the second Sujud?", "Straight up, leaning on the hands", ["Sit for a moment, then stand", "Rise without using the hands", "Rise on one knee, then sit"], "There is no short sitting before standing in this school.", "r10.1")],
  ("order", "Put the end of the Prayer in order", ["Second Sujud", "Final Tashahhud", "Blessings on the Prophet ﷺ", "Du'a", "Salam"], "The Salam ends the Prayer.", "r10.2")),
("m_sahw", "The Sujud of forgetting", "Before the Salam, or after it?", "courtyard,rows,dusk", [
  ("What it is", "Two Sujuds, and they are a Sunnah.", "k14.0", "rugHang"),
  ("If you left something out", "Make them before the Salam, after the Tashahhud. Then say the Tashahhud again and the Salam.", "k14.0", "signpost"),
  ("If you added something", "Make them after the Salam, then say the Tashahhud and another Salam.", "k14.0", "scale"),
  ("If you did both", "Make them before the Salam.", "k14.0", "tally"),
  ("What it can't replace", "It doesn't make up for a missed Fard, and it isn't made for a missed virtue.", "k14.2", "houseModel"),
  ("Abu Bakr's fifth Rak'ah", "Abu Bakr stood up for a fifth Rak'ah in Zuhr, then remembered. He sat down, finished, and made two Sujuds after the Salam, because he had added something.", "k14.4", "-", {"kid": ["abu", "think"]})], [
  ("You forgot the first Tashahhud and stood up. When do you make the Sujud?", "Before the Salam", ["After the Salam", "As soon as you remember", "In the next Prayer"], "You left something out, so it is before.", "k15.7"),
  ("You spoke by mistake in Prayer. When do you make the Sujud?", "After the Salam", ["Before the Salam", "Not at all", "Straight away"], "A few words were added, so it is after.", "k14.4"),
  ("You can't tell if you prayed three or four. What do you do?", "Pray one more, and Sujud after the Salam", ["Stop there, and Sujud before the Salam", "Go with whichever feels more likely", "Start the Prayer again from the Takbir"], "Go by what you are sure of. The extra Rak'ah may be an addition.", "k14.5"),
  ("You forgot the Qunut of Fajr. What now?", "Nothing, as it is a virtue", ["Sujud before the Salam", "Sujud after the Salam", "Pray Fajr again"], "There is no Sujud for a virtue.", "k14.2")],
  ("sort", "Before the Salam or after it?", ["Before", "After"], [["You added a Rak'ah", 1], ["You left out the Tashahhud", 0], ["You spoke by mistake", 1], ["You left out one thing and added another", 0]], "Left out: before. Added: after. Both: before.", "k14.0")),
("m_spoil", "What breaks the Prayer", "Keep your Prayer safe.", "courtyard,sufrah,gold,1", [
  ("Laughing", "It breaks the Prayer, on purpose or not. A smile does no harm, and neither does weeping from awe.", "k15.4", "door"),
  ("Speaking on purpose", "Speaking or blowing on purpose breaks it. If you forgot, make the Sujud after the Salam.", "k15.8", "phone"),
  ("Turning away", "Turning your back to the Qiblah.", "k15.10", "compass"),
  ("Leaving out a Fard", "Leaving out any obligation on purpose, or forgetting it until it is too late to fix.", "q31.2", "tally"),
  ("What does no harm", "Pushing back someone who walks in front of you, killing a scorpion, or a sign with the hand.", "k15.16", "stone")], [
  ("Amaya's baby brother pulls a funny face, and she laughs aloud in Prayer. What does she do?", "Prays again, with the same Wudu", ["Prays again, with a new Wudu", "Carries on, and makes the Sujud", "Carries on, as she didn't mean to"], "The Risalah: she repeats the Prayer but not the Wudu.", "r12.1"),
  ("Someone calls you while you pray and you wave a hand. Is your Prayer valid?", "Yes, a sign does no harm", ["No, because you answered someone", "No, unless you were forced to", "Yes, but make the Sujud"], "Al-Akhdari: there is nothing against you for a sign with the hand or head.", "k15.1"),
  ("You start daydreaming about football, then come back to your Prayer. What is the ruling?", "Valid, with less reward", ["Broken, as your heart left it", "Valid, with nothing lost", "Broken if it took a minute"], "Your thoughts take from the reward, not from the validity.", "k15.16")],
  None),
("m_witr", "Witr and the Sunnah Prayers", "Prayers that fill the gaps.", "masjid,mishkat,dawn", [
  ("Before Fajr", "Two short, quiet Rak'ahs once dawn has come. They have a rank of their own, called Raghibah: more than a virtue.", "r40.0", "fajr"),
  ("Shaf' and Witr", "Two Rak'ahs and a Salam, called Shaf'. Then one Rak'ah on its own, called Witr. It is the strongest of the Sunnah Prayers.", "q27.0", "lampsRow"),
  ("What to recite in them", "Al-A'la and al-Kafirun in the Shaf'. Al-Ikhlas, al-Falaq and al-Nas in the Witr. Aloud.", "r10.5", "mushafOpen"),
  ("When", "After 'Isha' until dawn. The end of the night is best, unless you fear you won't wake.", "r10.6", "crescentBig"),
  ("More", "Duha in the morning, the night Prayer, Tarawih in Ramadan, and two Rak'ahs to greet the masjid.", "q27.0", "timetable")], [
  ("How is Witr prayed in this school?", "Two Rak'ahs, a Salam, then one", ["Three Rak'ahs with one Salam", "One Rak'ah with nothing before it", "Three with one sitting in the middle"], "Hanafis pray three together, and Shafi'is allow one alone.", "q55.0"),
  ("You remember the Witr after you have prayed Fajr. What now?", "It has passed, and isn't made up", ["Pray it as soon as you remember", "Pray it after the sun is up", "Pray it twice the next night"], "The Risalah: no one makes up the Witr after praying Fajr.", "r10.6"),
  ("What is the ruling of Witr here?", "A strong Sunnah", ["Wajib", "Fard on men", "A virtue only"], "Ibn Juzayy calls it the strongest of the Sunnahs.", "q27.0")],
  None),
("m_jamaah", "Praying in congregation", "Following an imam, and joining late.", "masjid,rolledrug,night", [
  ("Who leads", "The best of them and the most learned in Fiqh. A woman doesn't lead the Prayer in this school, and a child doesn't lead adults in a Fard.", "q43.0", "rows"),
  ("Where to stand", "One man stands to the right of the imam. Two or more stand behind him. Women stand behind the men.", "r11.0", "mihrab"),
  ("Follow him", "Never go before him. Move after he moves. Begin after his Takbir and end after his Salam.", "r11.0", "rugHang"),
  ("Joining late", "Catch the Ruku' with him and you have caught the Rak'ah.", "r11.0", "doorOpen"),
  ("Finish what you missed", "Recite what you missed the way the imam recited it, aloud with a Surah if he did. Sit where you would sit if you were praying alone.", "r11.0", "tally")], [
  ("You catch one Rak'ah of 'Isha' with the imam. What do you recite in the first one you make up?", "Al-Fatihah and a Surah, aloud", ["Al-Fatihah alone, quietly", "Al-Fatihah and a Surah, quietly", "Nothing, as you listened to him"], "For recitation, you make up the ones you missed: the first two, which were aloud.", "r11.0"),
  ("In that same Prayer, when do you sit for the first Tashahhud?", "After the first Rak'ah you make up", ["After the second Rak'ah you make up", "Only at the very end", "Before you stand up at all"], "For sitting, you build on what you prayed: that makes two Rak'ahs.", "r11.0"),
  ("You prayed Zuhr alone, then a congregation begins. What may you do?", "Pray it again with them for the reward", ["Leave the masjid so as not to repeat it", "Lead them, as you have already prayed", "Join them and pray 'Asr instead"], "It is allowed for every Prayer but Maghrib.", "r11.0")],
  None),
("m_travel", "The traveller's Prayer", "Shortening and joining.", "desert,camel,day,1", [
  ("How far", "Forty-eight miles, about 80 km, one way.", "r14.0", "map"),
  ("Shortening", "Pray Zuhr, 'Asr and 'Isha' as two Rak'ahs, once the houses of your town are behind you. It is a strong Sunnah.", "r14.0", "milestone"),
  ("When it ends", "When you are back near your town, or if you mean to stay four full days, which is twenty Prayers.", "r14.0", "houseModel"),
  ("Joining on a journey", "You may join Zuhr with 'Asr, and Maghrib with 'Isha'.", "q49.0", "calendar"),
  ("Joining for rain", "In the masjid, on a night of rain, or of mud and darkness, Maghrib and 'Isha' may be prayed together.", "r12.2", "raincloud")], [
  ("You are going to stay with your uncle for a week, 200 km away. How do you pray there?", "In full, once you arrive", ["Shortened for the whole week", "Shortened for the first four days", "In full only if he lives alone"], "You mean to stay four days or more, so the journey has ended.", "r14.0"),
  ("When do you begin to shorten?", "Once the houses are behind you", ["As soon as you pack your bag", "When you have gone 80 km", "When you close your front door"], "The Risalah: nothing of the town is in front of you or beside you.", "r14.0"),
  ("Heavy rain falls at Maghrib. What may the people in the masjid do?", "Pray 'Isha' with Maghrib", ["Pray Maghrib as two Rak'ahs", "Leave 'Isha' for that night", "Join Zuhr with 'Asr"], "The joining for rain is for Maghrib and 'Isha' only.", "q49.0")],
  None),
("m_jumuah", "The Jumu'ah Prayer", "The Khutbah and two Rak'ahs.", "home,incense,dawn,1", [
  ("Who must go", "Men who live in the town, or within three miles of it. Not a traveller, a woman or a child, but it counts for them if they come.", "r15.0", "rows"),
  ("Stop trading", "When the imam sits on the minbar and the Adhan is called, buying and selling become Haram.", "r15.0", "coins"),
  ("The Khutbah", "It is Wajib, before the Prayer. The imam sits at the start and in the middle.", "r15.0", "minbar"),
  ("Get ready", "Ghusl is strongly asked for. Use perfume, wear your best clothes and come early.", "r15.0", "attar"),
  ("Listen", "Be silent and face the imam. Someone who comes in while he is on the minbar sits down without praying.", "k8.4", "doorOpen")], [
  ("You arrive while the imam is giving the Khutbah. What do you do?", "Sit down and listen", ["Pray two short Rak'ahs first", "Pray four Rak'ahs at the back", "Give Salam to those near you"], "No voluntary Prayer is prayed once he sits on the minbar.", "k8.4"),
  ("A shopkeeper sells something during the Adhan before the Khutbah. What is the ruling?", "Haram", ["Disliked", "Allowed if it is quick", "Allowed for food"], "Allah says in Surat al-Jumu'ah to leave off trade.", "r15.0"),
  ("Amaya's mother goes to Jumu'ah. Does she still pray Zuhr?", "No, Jumu'ah counts for her", ["Yes, she prays both of them", "Yes, as it isn't Fard on her", "Only if she came late"], "It isn't Fard on her, but it takes the place of Zuhr.", "r15.0")],
  None),
("m_eid", "The two Eids and the eclipse", "Prayers prayed together.", "courtyard,garland,day", [
  ("The Eid Prayer", "A strong Sunnah in the morning, with no Adhan or Iqamah. Say seven Takbirs in the first Rak'ah, counting the opening one, and five in the second.", "r17.0", "rows"),
  ("The Khutbah", "It comes after the Prayer.", "r17.0", "minbar"),
  ("Go and come back", "Say the Takbir aloud on your way. Go home by a different road.", "r17.0", "signpost"),
  ("The days after Eid al-Adha", "Say the Takbir after each Fard, from Zuhr on the day of Eid to Fajr on the fourth day.", "r17.0", "chandelier"),
  ("An eclipse of the sun", "Two long Rak'ahs, quietly, with two Ruku's in each. For the moon, people pray on their own, aloud.", "r18.0", "eclipse")], [
  ("How many Takbirs are said in the first Rak'ah of Eid after the opening one?", "Six", ["Five", "Seven", "Eight"], "It is seven with the opening Takbir.", "r17.0"),
  ("When does the Takbir after the Prayers begin at Eid al-Adha?", "At Zuhr on the day of Eid", ["At Fajr on the day of 'Arafah", "At Maghrib the night before", "At Fajr on the day of Eid"], "It ends after Fajr on the fourth day.", "r17.0"),
  ("The moon goes dark one night. How is its Prayer prayed here?", "Each person on his own", ["In congregation with a Khutbah", "In congregation without a Khutbah", "It isn't prayed at all"], "Only the Prayer for the sun is prayed in congregation in this school.", "r18.0")],
  None),
("m_janazah", "Caring for the dead", "What we owe a Muslim who dies.", "garden,graves,dusk", [
  ("At the end", "Turn the person to the Qiblah, help them say ‘La ilaha illa Allah’, and close their eyes.", "r20.0", "candle"),
  ("Washing", "Wash an odd number of times with water and sidr, with camphor in the last. Keep the body covered.", "r20.0", "jug"),
  ("The shroud", "An odd number of cloths is best: three, five or seven.", "r20.1", "towel"),
  ("The Janazah Prayer", "Four Takbirs with the hands raised at the first. Make Du'a for the person after each one, then one quiet Salam.", "r21.0", "bier"),
  ("The burial", "On the right side, facing the Qiblah. Building over the grave is disliked.", "r20.1", "graves")], [
  ("What is said after the first Takbir in this school?", "Praise, blessings on the Prophet ﷺ and Du'a", ["Al-Fatihah and then a short Surah", "The Tashahhud and then the Salam", "Nothing until the fourth Takbir"], "Du'a after every Takbir. Shafi'is and Hanbalis recite al-Fatihah.", "r21.0"),
  ("How does the Janazah Prayer end?", "One quiet Salam", ["Two loud Salams", "A Sujud", "A Ruku'"], "It has no Ruku' and no Sujud.", "r21.0"),
  ("Which is better when you follow a Janazah on foot?", "Walking in front of it", ["Walking behind it", "Walking far away from it", "Running beside it"], "The Risalah: walking in front is better.", "r20.1")],
  ("order", "Put caring for the dead in order", ["Close the eyes", "Wash", "Shroud", "The Janazah Prayer", "Burial"], "Hurry with kindness.", "r20.0")),
("m_sawm1", "Ramadan: who fasts and how it begins", "The moon and the intention.", "home,dates,gold,1", [
  ("When it begins", "Fast when the new moon is seen and stop when it is seen. If clouds hide it, count thirty days.", "r23.0", "crescentBig"),
  ("The intention", "Intend it at night, at the start of the month. One intention covers all of Ramadan, as long as nothing breaks the row of days.", "r23.0", "lantern"),
  ("If the row is broken", "After illness, travel or Hayd, make a new intention.", "x50.1", "calendar"),
  ("Its Sunnahs", "Break the fast early and eat Suhur late. You may use the Miswak all day.", "r23.0", "dates"),
  ("Guard yourself", "Guard your tongue and your limbs, and honour the month as Allah has honoured it.", "r23.2", "lock")], [
  ("Abu Bakr's uncle intended the whole month on the first night, and has been well since. On night ten he forgets to intend. Is his fast valid?", "Yes, his first intention covers it", ["No, each night needs its own", "Yes, if he intends before midday", "No, he makes up that day"], "A row of days that must follow one another needs one intention.", "x50.1"),
  ("He travels for three days without fasting, then comes home. What does he need?", "A new intention", ["Nothing, as he intended the month", "To fast sixty days", "To begin Ramadan again"], "The row was broken, so he intends again.", "x50.1"),
  ("When may a fasting person use the Miswak?", "At any time of the day", ["Only before midday", "Only after Maghrib", "Only without water"], "Shafi'is dislike it after midday. This school doesn't.", "r23.0")],
  None),
("m_sawm2", "What breaks the fast, and what doesn't", "Know it well before Ramadan.", "nightsky,crescentBig,dawn", [
  ("It breaks", "Anything that reaches the throat or stomach by the mouth, nose or ear: food, drink, medicine, drops.", "q79.0", "medicine"),
  ("Even if you forgot", "In Ramadan, if you eat because you forgot, stop, keep from food for the rest of the day, and make up one day. There is no sin.", "r23.1", "dates"),
  ("In a voluntary fast", "If you ate because you forgot, your fast is fine and there is nothing to make up.", "r23.0", "sunset"),
  ("It doesn't break", "Vomiting that comes by itself, a fly, the dust of the road.", "q79.0", "sacks"),
  ("Vomiting on purpose", "It breaks the fast, and the day is made up.", "r23.0", "drops")], [
  ("In Ramadan Amaya's sister forgets and eats a biscuit. What does the school say?", "Keep fasting today, and make up a day", ["Her fast is whole, and nothing is due", "Her fast is lost, so she may eat", "She must fast sixty days in a row"], "The other three schools say the fast is whole. Imam Malik رحمه الله asked for the day to be made up.", "r23.1"),
  ("Water slips down your throat as you rinse your mouth. What is the ruling?", "Broken, so make up the day", ["Valid, because it was Wudu", "Valid, because it was little", "Broken, with a Kaffarah too"], "Rinse gently when you fast.", "q79.0"),
  ("Which of these leaves your fast whole?", "Dust from the road", ["Nose drops", "A sip of water", "A tablet"], "You can't protect yourself from dust or a fly.", "q79.0")],
  ("sort", "Does it break the fast?", ["It breaks it", "It doesn't"], [["Taking a tablet", 0], ["Dust on the road", 1], ["Vomiting by itself", 1], ["Making yourself vomit", 0], ["Nose drops that reach the throat", 0]], "Ask if it could be avoided.", "q79.0")),
("m_sawm3", "Making up fasts, Fidyah and Kaffarah", "What you owe, and when.", "desert,milestone,night", [
  ("Make it up", "The sick, the traveller, and a sister after Hayd or Nifas make up their days before the next Ramadan.", "r23.1", "calendar"),
  ("If you put it off", "Give a mudd of food, about 600 g, for each day that you make up after another Ramadan has come.", "r23.1", "sacks"),
  ("Nursing and pregnancy", "A nursing mother who fears for her baby makes the day up and gives a mudd. A pregnant mother only makes it up.", "r23.1", "cradle"),
  ("Too old to fast", "It is recommended to give a mudd for each day.", "r23.1", "bread"),
  ("The great Kaffarah", "It is due for breaking a day of Ramadan on purpose by eating, drinking or marital relations: feed sixty people, or fast two months in a row, or free a slave. Feeding is best in this school.", "r23.2", "scale")], [
  ("Someone eats on purpose in Ramadan with no excuse. What does he owe here?", "The day made up, and a Kaffarah", ["The day made up, and nothing more", "A Kaffarah, but not the day itself", "A mudd of food for that one day"], "Hanafis agree. Shafi'is and Hanbalis ask for the Kaffarah only for relations.", "r23.2"),
  ("Of the three kinds of Kaffarah, which does the Risalah like most?", "Feeding sixty people", ["Fasting two months", "Freeing a slave", "They are all equal"], "It helps the most people.", "r23.2"),
  ("A traveller goes 100 km in Ramadan and is not tired. What is better for him?", "To fast", ["To break his fast", "To fast half the day", "Not to travel"], "He may leave it, but the Risalah says fasting is dearer to us.", "r23.1")],
  None),
("m_itikaf", "I'tikaf: staying in the masjid", "A guest in the house of Allah.", "masjid,rolledrug,night", [
  ("What it is", "Staying in the masjid for worship. It is loved, most of all in the last ten nights of Ramadan.", "q82.0", "mihrab"),
  ("With fasting", "There is no I'tikaf without a fast.", "r24.0", "dates"),
  ("How long", "The least is a day and a night. Ten days is best.", "q82.0", "calendar"),
  ("Go in before sunset", "Enter before the sun sets on the night you begin. Leave only for a real need, not to visit the sick or follow a Janazah.", "r24.0", "doorOpen"),
  ("What spoils it", "Breaking the fast on purpose, or marital relations by night or day. Then you begin again.", "r24.0", "rahl")], [
  ("Someone wants to make I'tikaf in Rajab without fasting. What does the school say?", "It needs a fast with it", ["It is only for Ramadan", "It is fine without a fast", "It is only for scholars"], "The Risalah: no I'tikaf except with fasting.", "r24.0"),
  ("You enter the masjid for an hour to pray and make Dhikr. Is that I'tikaf here?", "No, but you are rewarded for your stay", ["Yes, if you intended it at the door", "Yes, if it was in Ramadan", "No, and there is no reward in it"], "The least is a day and a night. In the Shafi'i school and in a Hanafi voluntary I'tikaf, a short stay counts.", "q82.0")],
  None),
("m_zakat1", "Zakat: who pays, and how much", "Cleaning your wealth.", "market,pouch,day,1", [
  ("What it is due on", "Gold, silver and money, crops, livestock and trade goods.", "r25.0", "coins"),
  ("The Nisab", "Gold: 20 dinars, about 85 g. Silver: 200 dirhams, about 595 g. The two are added together.", "r25.0", "scale"),
  ("How much", "A quarter of a tenth: 2.5%, once in each lunar year.", "r25.0", "banknotes"),
  ("Debts", "Take away what you owe first, if you have nothing else to pay it with.", "r25.1", "tally"),
  ("Children too", "Zakat is due on the wealth of children.", "r25.1", "pouch"),
  ("Jewellery and homes", "None on jewellery kept for wearing, nor on your house, car or furniture.", "r25.1", "jewelbox")], [
  ("Someone has half the Nisab of gold and half the Nisab of silver for a year. Does he pay?", "Yes, as they are added together", ["No, as neither reaches its Nisab", "Only on the gold", "Only on the silver"], "The Risalah: gold and silver are joined in Zakat.", "r25.0"),
  ("Amaya's aunt owns gold bangles that she wears. Is Zakat due on them in this school?", "No, not on jewellery for wearing", ["Yes, if they weigh over 85 g", "Yes, but only half of it", "Yes, once in her life"], "In the Hanafi school Zakat is due on it.", "r25.1"),
  ("How much is the Zakat on savings of £4,000?", "£100", ["£40", "£200", "£400"], "2.5% of £4,000 is £100.", "r25.0")],
  None),
("m_zakat2", "Who may receive Zakat", "Eight groups named in the Qur'an.", "market,sacks,dawn,1", [
  ("Eight groups", "The poor, the needy, those who collect it, those whose hearts are being won, slaves buying their freedom, people in debt, those in the path of Allah, and the stranded traveller.", "q72.0", "bread"),
  ("Poor or needy?", "In this school the poor person doesn't have enough. The needy person is in greater need than him.", "q72.0", "charitybox"),
  ("Who may not", "Someone with enough, your wife, and those you must already support.", "q72.0", "houseModel"),
  ("To one or to all", "You may give it all to one of the eight groups. Give it in your own area first.", "q72.1", "map")], [
  ("Can you give all your Zakat to one poor family?", "Yes, one group is enough", ["No, it must reach all eight", "No, only half may go to one", "Yes, if there are eight people"], "Shafi'is share it among all the groups they can find.", "q72.1"),
  ("A man wants to give his Zakat to his wife. Is that right?", "No, he must support her anyway", ["Yes, she comes first", "Yes, if she has no job", "Yes, but only in Ramadan"], "Her food and home are already his duty.", "q72.0")],
  ("multi", "Who may receive Zakat? Choose all", ["The poor", "A stranded traveller", "Someone in debt"], ["Your wife", "A rich neighbour"], "Allah named them Himself in al-Tawbah 60.", "q72.0")),
("m_fitr", "Zakat al-Fitr", "Food for the poor at the end of Ramadan.", "field,wheat,dusk", [
  ("Who gives it", "It is due for every Muslim, young and old. A father gives it for his children who have no money, and for all those he supports.", "r27.0", "pouch"),
  ("How much", "A Sa' for each person, about 2.2 to 2.5 kg.", "r27.0", "sacks"),
  ("Of what", "What most people in your town eat: wheat, barley, dates, raisins, rice and the like.", "r27.0", "wheat"),
  ("When", "It is best after dawn on the day of Eid, before you go to the Prayer.", "r27.0", "fajr")], [
  ("A father, mother and three children with no money of their own. How many Sa's does he give?", "Five", ["Two", "Three", "One"], "One for himself and one for each person he supports.", "r27.0"),
  ("When is the best time to give it?", "After dawn on Eid, before the Prayer", ["After the Prayer, with your Eid meal", "On the first night of Ramadan", "The day after Eid"], "So that the poor have food on the morning of Eid.", "r27.0")],
  None),
("m_hajj1", "Hajj and 'Umrah: who and what", "The pillars and the Wajib acts.", "hijaz,ihram,day", [
  ("Who must go", "A free Muslim adult who is able, once in a lifetime. Able means a safe road, enough to get there, and the strength to go, riding or walking.", "r28.0", "camel"),
  ("'Umrah", "A strong Sunnah once in a lifetime.", "r28.3", "kaabaArches"),
  ("The pillars of Hajj", "Ihram with its intention, standing at 'Arafah, the Tawaf of Ifadah, and Sa'y.", "q85.0", "kaabaNight"),
  ("What a sacrifice makes up for", "Ihram from the Miqat, the Talbiyah, the Tawaf of arrival, the night at Muzdalifah, stoning, shaving or cutting, and the nights at Mina.", "q85.0", "jamarat"),
  ("The best kind", "Ifrad: Hajj on its own.", "r28.2", "signpost")], [
  ("What is the ruling of 'Umrah in this school?", "A strong Sunnah", ["Fard once in a lifetime", "Wajib every year", "Allowed in Ramadan only"], "Shafi'is and Hanbalis make it Fard once.", "r28.3"),
  ("Which of these can't be made up by a sacrifice?", "Sa'y between Safa and Marwah", ["The nights at Mina", "Stoning the Jamarat", "The Tawaf of arrival"], "It is one of the pillars.", "q85.0"),
  ("Which kind of Hajj does the Risalah prefer?", "Ifrad: Hajj on its own", ["Tamattu': 'Umrah, then Hajj", "Qiran: both together", "They are all the same"], "‘Ifrad is better in our view than Tamattu'.’ Hanafis prefer Qiran, and Hanbalis prefer Tamattu'.", "r28.2")],
  None),
("m_hajj2", "In Ihram", "What a pilgrim keeps away from.", "market,silk,dawn", [
  ("Clothes", "A man wears no sewn clothes and covers neither his head nor his face. A woman wears her clothes and Khuffs, and leaves her face and hands uncovered.", "r28.2", "ihram"),
  ("The body", "No perfume, no removing hair or nails, and nothing between husband and wife.", "r28.2", "attar"),
  ("Animals", "No hunting. Harmful creatures like a snake or scorpion may be killed.", "r28.2", "bucket"),
  ("If you need to", "If you must shave or cover your head, give a Fidyah: three days of fasting, or two mudds each for six people in need, or a sheep.", "r28.2", "scale")], [
  ("A man in Ihram pulls a blanket over his head while he sleeps in the cold. What does he owe?", "A Fidyah of his choice", ["Nothing, as he was cold", "A camel", "His Hajj again"], "He chooses: three fasts, food for six, or a sheep.", "r28.2"),
  ("May a man in Ihram cover his face?", "No, his Ihram is in his face and head", ["Yes, only the head matters", "Yes, if the wind is strong", "No, unless he is asleep"], "The Risalah: a man's Ihram is in his face and head.", "r28.2")],
  ("multi", "What is forbidden in Ihram? Choose all", ["Perfume", "Cutting nails", "Hunting"], ["Killing a scorpion", "Wearing sandals"], "Harmful creatures may be killed even in the Haram.", "r28.2")),
("m_hajj3", "'Umrah and Hajj, step by step", "The journey in order.", "hijaz,kaabaArches,night", [
  ("Ihram", "Bathe, put on your two cloths, pray, intend it and say the Talbiyah.", "r28.0", "ihram"),
  ("Tawaf and Sa'y", "Seven rounds with the Ka'bah on your left, two Rak'ahs at the Maqam, then seven walks between Safa and Marwah. For 'Umrah, shave or cut, and it is done.", "r28.1", "kaabaNight"),
  ("Days 8 and 9", "Mina for the night. Then 'Arafah, where you pray Zuhr with 'Asr and stand until sunset.", "r28.1", "mountainArafah"),
  ("Muzdalifah", "Pray Maghrib and 'Isha' there, then Fajr, and go to Mina before sunrise.", "r28.1", "lantern"),
  ("Day 10: Eid", "Stone the large Jamrah, sacrifice, shave, then make the Tawaf of Ifadah.", "r28.2", "jamarat"),
  ("The days of Mina", "Stone all three after midday, seven pebbles each. Then the farewell Tawaf.", "r28.2", "pebbles")], [
  ("Until when do you stand at 'Arafah?", "Until sunset", ["Until 'Asr", "Until midday", "Until midnight"], "Staying into the night is what makes the standing valid in this school.", "r28.1"),
  ("What do you do first when you reach Mina on the day of Eid?", "Stone the large Jamrah", ["Shave your head", "Stone all three Jamarat", "Make Tawaf"], "Then sacrifice, then shave, then the Tawaf.", "r28.1")],
  ("order", "Put the days of Hajj in order", ["Night at Mina", "Standing at 'Arafah", "Night at Muzdalifah", "Stoning and sacrifice", "Farewell Tawaf"], "Millions make this same journey together.", "r28.1")),
("m_udhiyah", "The Udhiyah and the 'Aqiqah", "Sacrifice for the sake of Allah.", "market,attar,night,1", [
  ("The Udhiyah", "A strong Sunnah for whoever is able.", "r29.0", "sheep"),
  ("Which animal", "A ram is best, then a ewe, then goats, cows and camels. In this school people don't share the price of one animal.", "x57.0", "magnifier"),
  ("When", "After the imam has made his own sacrifice, by day, on Eid or the two days after it.", "r29.0", "calendar"),
  ("The meat", "Eat some and give some. Don't sell any part of it.", "r29.1", "pot"),
  ("The 'Aqiqah", "One sheep on the seventh day, for a boy or a girl.", "r29.3", "cradle")], [
  ("Someone slaughters before the imam on the day of Eid. What must he do?", "Slaughter another one", ["Nothing, as it was after Fajr", "Give its price to the poor", "Ask the imam to forgive him"], "The Risalah: he repeats his Udhiyah.", "r29.0"),
  ("How many sheep are there for a girl's 'Aqiqah and for a boy's?", "One for each", ["One and two", "Two and one", "Two for each"], "Shafi'is and Hanbalis give two for a boy.", "r29.3"),
  ("What is the best animal for the Udhiyah in this school?", "A ram", ["A camel", "A cow", "A goat"], "It is what the Prophet ﷺ chose for himself.", "r29.0")],
  None),
]
SWAP = [
("hh3", "Food and slaughter", "What is Halal to eat.", "field,sheep,dawn,1", [
  ("From the sea", "Everything from the sea is Halal, even if it was found dead.", "x56.0", "dhow"),
  ("On land", "Sheep, cows, camels, chickens, rabbits and every bird are Halal.", "x56.0", "sheep"),
  ("Not allowed", "Pigs, donkeys, mules and horses.", "x56.0", "signpost"),
  ("Makruh", "Animals that hunt, like lions, foxes and wolves.", "x56.0", "scale"),
  ("Slaughter", "Cut the windpipe and the two veins of the neck, from the front, in one go. Say ‘Bismillah, Allahu akbar’. If you forget it the meat is Halal. If you leave it on purpose it isn't.", "r29.1", "pot")], [
  ("Are prawns and squid Halal in the Maliki school?", "Yes, as all that is from the sea is", ["No, only fish from the sea are Halal", "Only if they are caught alive", "Only if there is no other food"], "Khalil: what is from the sea, even if it is dead.", "x56.0"),
  ("Someone leaves out Bismillah on purpose at the slaughter. Is the meat Halal?", "No", ["Yes, because he is a Muslim", "Yes, if he says it at the meal", "Yes, but it is disliked"], "Forgetting is excused. Leaving it on purpose is not.", "r29.1"),
  ("How is horse meat judged here?", "It isn't allowed", ["It is Halal", "It is a Sunnah", "It is Halal if slaughtered"], "Shafi'is and Hanbalis allow it.", "x56.0")],
  None),
("f_nikah", "The marriage contract", "What makes a marriage valid.", "home,lantern,gold", [
  ("What it needs", "A guardian (Wali) for the bride, a Mahr, and two upright witnesses.", "r32.0", "scroll"),
  ("The witnesses", "If they weren't there at the contract, they must be there before the couple live together.", "r32.0", "houseModel"),
  ("Her say", "A woman who was married before must agree in words. It is good to ask a daughter who hasn't been married too, and never right to harm her.", "r32.0", "beads"),
  ("The Mahr", "It has a least amount in this school: a quarter of a dinar, about 1 g of gold. It belongs to her.", "r32.0", "jewelbox")], [
  ("A couple contract a marriage without a Wali. Is it valid here?", "No", ["Yes, if she is an adult", "Yes, if there are witnesses", "Yes, if the Mahr is paid"], "The Risalah: no marriage without a Wali, a Mahr and two upright witnesses.", "r32.0"),
  ("What is the least Mahr in this school?", "A quarter of a dinar", ["Ten dirhams", "Whatever they like", "One dinar"], "Ten dirhams is the least in the Hanafi school. Shafi'is and Hanbalis set no least.", "r32.0")],
  None),
]
KEEP = {"hh3": ([1, 2, 6], [3]), "f_nikah": ([1, 4, 5, 6], [2, 3])}
PATCH = {
"hh5": [("C0", {}, "x18.0"), ("C2", {"x": "He may look for a need, such as a witness's work, treatment, or when he wants to propose."}, "r41.1"), ("C3", {}, "x18.0"),
  ("Q0", {"why": "Her face isn't looked at with desire, except for a need."}, "r41.1"), ("Q1", {}, "x18.0"), ("Q2", {"why": "Treatment and a witness's work are needs."}, "r41.1"), ("M0", {}, "r41.1")],
"hh_cover": [("C0", {"x": "A man covers from the navel to the knee in front of everyone except his wife: in public, at the gym and at sport. What he wears must be thick enough to hide the skin."}, "x18.0"),
  ("C3", {"x": "A woman covers her whole body before men who are not her Mahram, except her face and hands. Her clothes are loose and not see-through, and her head covering covers the hair, neck and chest."}, "x18.0"),
  ("C4", {"x": "Where there is fear that men will look at her with desire, scholars of the school ask her to cover her face too, and ask men to look away. Follow a qualified teacher on this."}, "r41.1"),
  ("C5", {"x": "In front of her Mahram men (father, brother, son, uncle and so on) a woman may show her face, head, neck, arms and feet, but not her chest, back or stomach."}, "x18.0"), ("C6", {}, "x18.0"),
  ("C7", {"x": "A man may look at a non-Mahram woman's face and hands only without desire, or for a need, like a witness or someone proposing. Touching a non-Mahram of the opposite sex, including shaking hands, is not allowed except for a real need such as medical treatment."}, "r41.1"),
  ("Q0", {"a": "The navel to the knee", "why": "In front of others, and in the Prayer."}, "x18.0"), ("Q1", {"a": "Hair, arms and feet", "why": "Khalil: before a Mahram she covers all but the face and the limbs."}, "x18.0"), ("Q3", {}, "r41.1"), ("Q4", {"q": "Clothes so thin that the skin shows…", "why": "Covering means hiding the skin."}, "x18.0"), ("M0", {}, "r41.1")],
"hh_music": [("C0", {"t": "The Maliki position", "x": "The Risalah says you may not choose to listen to instruments of amusement, like the pipe and the lute, or to singing with them. Only the daff at a wedding is allowed."}, "r41.1"),
  ("C5", {"x": "Poetry and nasheeds with good words are allowed without instruments. Ibn Juzayy says the best of poetry is what holds seriousness and wisdom."}, "q237.1"), ("C6", {}, "r40.5"), ("C7", {}, "r40.5"),
  ("Q0", {"q": "In the Maliki school, listening to music with instruments by choice is…"}, "r40.5"), ("Q2", {}, "r40.5"), ("Q3", {"why": "Poetry with good words is allowed."}, "q237.1"), ("M0", {"q": "Allowed or not, in the Maliki school?"})],
"hh6": [("C3", {"x": "Riba is in gold, silver, and staple foods that can be stored. When you sell one for the same kind, the amounts must be equal and both sides must hand over at once."}, "r34.0"), ("C4", {}, "r34.0"), ("Q1", {"why": "Dates are a stored food, and the same kind must be equal."}, "r34.0"), ("Q2", {"why": "Equal, and hand to hand."}, "r34.0"), ("M0", {}, "r34.0")],
"f_money": [("C2", {}, "r34.0"), ("M0", {}, "r34.0")],
"hh_oaths": [("C0", {"rows": [["An oath", "By Allah, one of His names or one of His attributes: ‘Wallahi’, ‘Billahi’, ‘By the might of Allah’"], ["No longer binding", "If you say ‘in sha Allah’ straight after it, and mean it"], ["Not an oath, and forbidden", "Swearing by the Prophet ﷺ, the Ka'bah, your parents or your life"]]}),
  ("C3", {}, "r31.0"),
  ("C4", {"x": "Do one of the first three. It may be paid before you break the oath, but after is better:", "rows": [["Food", "Give ten Muslims in need a mudd each, about 600 g, and a little more is better"], ["Clothing", "A shirt for each man, and a shirt and head covering for each woman"], ["Freedom", "Free a slave"], ["Only if you can do none of these", "Fast three days, best in a row"]]}, "r31.0"),
  ("C6", {"x": "'Wallahi I'll come tomorrow' is a binding oath, and if you break it you owe the expiation. Saying 'If I do this, I'm not a Muslim' isn't an oath, but ask Allah's forgiveness for it. Don't make Allah's name a casual habit."}, "r31.1"),
  ("C7", {}, "r31.0"), ("C8", {"x": "A vow to Allah to do an act of worship, such as fasting, praying or giving charity, is binding. A vow to do a sin is not carried out. Ask Allah's forgiveness for it."}, "r31.1"), ("C10", None),
  ("Q0", {}, "r31.0"), ("Q1", {}, "r31.0"), ("Q2", {"why": "Fasting comes only when the other three are impossible."}, "r31.0"), ("Q4", {}, "r31.1"), ("M0", {}, "r31.0")],
"fm_mahram": [("C2", {}, "r32.0"), ("C3", {"x": "Whatever blood makes forbidden, nursing makes forbidden. In the Maliki school even one suck counts, within the first two years or a month or two after. So the woman who nursed you is like your mother, and her children like your siblings."}, "r32.6"), ("C4", {}, "r32.1"), ("Q1", {}, "r32.6"), ("M0", {}, "r32.1")],
"fm_wife": [("C2", {}, "r32.0"), ("C3", {}, "x85.1"), ("C4", {"x": "She may refuse to live with his relatives. Living with his parents is a kindness she may choose, not a duty."}, "x85.2"),
  ("C6", {"x": "In the Maliki school a wife does the work inside the home that is usual for women like her, such as making bread, sweeping and making the bed. If women like her have help at home, he pays for the help. Weaving or spinning to earn money isn't on her."}, "x85.1"),
  ("Q0", {}, "x85.1"), ("Q1", {"q": "In the Maliki school, may a wife refuse to live with her in-laws?", "why": "Khalil: she may refuse to live with his relatives."}, "x85.2"), ("Q2", {}, "x85.1"), ("M0", {}, "x85.2")],
"fm_husband": [("C2", {"x": "She does not let into his home anyone he dislikes, and does not leave the home without his permission except for need. He may not keep her parents from visiting her. Khalil gives them once a week."}, "x85.2"),
  ("Q2", {"q": "How often may her parents visit her, whatever he says, in Khalil's book?", "why": "He may not keep her parents or her children from her."}, "x85.2")],
"hh_parents": [("C4", {"rows": [["Obey them in all that is not sin"], ["Speak gently, and never say even ‘uff’"], ["Serve them"], ["Ask their permission before long travel"], ["Spend on them if they are in need: this is Wajib on a child who can"]]}, "r33.1"), ("C5", {}, "r40.4"), ("Q2", {}, "r33.1"), ("M0", {}, "r40.4")],
"fm_children": [("C2", {"x": "Say the Adhan in the baby's right ear, give a good name, shave the head and give its weight in silver to charity. The 'Aqiqah on the seventh day is a loved Sunnah: one sheep, for a boy or a girl."}, "r29.3"), ("C3", {}, "r33.1"), ("Q0", {}, "r33.1"),
  ("C6", {"x": "The mother has the first right to raise the children, then her mother, then her sister. In the Maliki school a boy stays until he reaches puberty, and a girl until she marries. The father still pays the maintenance."}, "r33.1"), ("Q2", {"why": "The mother first, then her mother, then her sister."}, "r33.1")],
"sr_worship": [("C3", {"x": "No. 'A'ishah رضي الله عنها was describing his ﷺ night Prayer through the whole year. The Risalah says the early Muslims prayed twenty Rak'ahs for Tarawih in the masjids, then the Shaf' and Witr. Later the people of Madinah prayed thirty-six. ‘All of that is open.’"}, "r23.2")],
"qr5": [("C4", {"x": "In the Maliki school, a person without Wudu may not touch the Qur'an or its cover, by hand or with a stick. A student may touch the part he is learning from, and so may his teacher. Someone in Janabah doesn't recite it, except a verse or so for protection."}, "k4.4"),
  ("C5", {"x": "Abu Bakr's Wudu has broken and his mother asks him to pass the Mushaf. He makes Wudu first, then picks it up. If he couldn't, he would ask his father to pass it."}, "k4.4"),
  ("Q1", {"q": "Who may touch the Qur'an without Wudu in the Maliki school?", "a": "A student, for the part he is learning", "w": ["Anyone, if it is only a few verses", "Nobody, whatever the reason may be", "Anyone who uses a stick or a pen"], "why": "Al-Akhdari makes this allowance for those who learn and teach."}, "k4.4"),
  ("M0", {"q": "No Wudu: may you do it? (Maliki)", "items": [["Recite from memory", 0], ["Turn a page of the Mushaf with a stick", 1], ["Learn from the part you are studying", 0], ["Pick up the Mushaf to dust the shelf", 1]], "why": "Reciting from memory doesn't need Wudu, but touching does."}, "k4.4")],
}
