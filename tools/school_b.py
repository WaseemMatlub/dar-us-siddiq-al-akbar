"""The Fiqh lessons of the Fard al-'Ayn in the Hanbali school. Every card and question points to a line in one of the school's own books.
Books: h Akhsar al-Mukhtasarat, e 'Umdat al-Fiqh of Ibn Qudamah, z Zad al-Mustaqni', y Rawdat al-Nazir. Built by tools/school_lessons.py."""
UNIT = {"sub": "Purification, Prayer, Fasting, Zakat and Hajj, in the Hanbali school", "book": "Akhsar al-Mukhtasarat and 'Umdat al-Fiqh"}
L = [
("b_school", "Our school and its words", "Imam Ahmad رحمه الله, and what each ruling means.", "study,scroll,day,1", [
  ("Our school", "You follow the school of Imam Ahmad ibn Hanbal رحمه الله. He was born in Baghdad in 164 AH, was a student of Imam al-Shafi'i رحمه الله, and passed away in Baghdad in 241 AH.", "h0.0", "bookcase"),
  ("A man of Hadith", "He travelled the Muslim world to gather Hadith and left us the Musnad. When rulers tried to force him to say that the Qur'an is created, he bore prison and the whip and did not give in.", "h0.0", "books"),
  ("Fard, or Wajib", "What is punished for being left. In this school the two words mean the same.", "y19.1", "tablets"),
  ("Three parts of an act", "A pillar (Rukn): without it the act isn't valid. A Wajib: if you forget it in Prayer, a Sujud makes up for it. A Sunnah: rewarded, with no blame for leaving it.", "h16.1", "houseModel"),
  ("Haram and Makruh", "Haram is what is punished for being done. Makruh is what is better left, with no punishment.", "y19.1", "scale")], [
  ("You forget a Wajib of the Prayer, like the first Tashahhud. What makes up for it?", "The Sujud of forgetting", ["Praying the whole Prayer again", "Nothing, as it isn't a pillar", "A charity to the poor"], "A forgotten pillar must be done. A forgotten Wajib is made up by a Sujud.", "h17.0"),
  ("What did Imam Ahmad رحمه الله refuse to say?", "That the Qur'an is created", ["That Prayer has five times", "That Allah has names", "That Hadith can be written"], "The Qur'an is the speech of Allah, and it isn't created.", "h0.0"),
  ("You leave a Makruh act for the sake of Allah. What do you get?", "A reward", ["Nothing, as it was allowed", "The reward of a Fard act", "Only freedom from its sin"], "Leaving Makruh is rewarded, but doing it isn't punished.", "y19.1")],
  ("match", "Match each word with what it means", [["Pillar", "Without it the act isn't valid"], ["Wajib", "Forgetting it needs a Sujud"], ["Sunnah", "Rewarded, no blame if left"], ["Makruh", "Better left"]], "These words tell you how to treat every part of your Prayer.", "h16.1")),
("b_water", "Water you can use", "Three kinds of water.", "desert,well,dawn,1", [
  ("Purifying water", "Water as Allah made it: rain, rivers, wells, sea and snow. It is the only water that purifies you.", "h2.0", "river"),
  ("Pure, but it doesn't purify", "Water changed by something pure mixed into it, like tea. Also a little water already used to lift Hadath.", "h2.0", "jug"),
  ("Impure", "Water changed by an impurity. A little water becomes impure as soon as an impurity touches it, changed or not.", "h2.1", "drops"),
  ("Little or much", "Two qullahs, about 216 litres, is much water. Less than that is little.", "h2.1", "bucket"),
  ("Vessels", "Any pure vessel may be used except gold and silver. In this school tanning doesn't purify the skin of an animal that died without slaughter.", "h3.0", "ewer")], [
  ("Blood drips into a small bowl of water, and nothing about it changes. Can you make Wudu with it?", "No, a little water becomes impure at once", ["Yes, because nothing about it has changed", "Yes, once the drop has been scooped out", "Only if the drop was smaller than a coin"], "Less than two qullahs is little water. It becomes impure by contact.", "h2.1"),
  ("A tank of a thousand litres has a trace of an impurity, with no change in taste, colour or smell. What is it?", "Purifying, since it is much water", ["Impure, as an impurity fell in it", "Pure, but it doesn't purify", "Purifying, but only for clothes"], "Much water becomes impure only when it changes.", "h2.1"),
  ("Why can't you make Wudu with cold tea?", "Something pure has mixed in and changed it", ["It has been boiled, so it isn't pure", "It is less than two qullahs", "It is a drink, and drinks are not poured"], "It is pure to drink, but it is no longer plain water.", "h2.0")],
  ("sort", "Does it purify you, or not?", ["It purifies", "It doesn't"], [["Sea water", 0], ["Melted snow", 0], ["Rose water", 1], ["A jug with a drop of wine in it", 1], ["Water from a well", 0]], "Plain water purifies. Changed or impure water doesn't.", "h2.0")),
("b_istinja", "Using the toilet and Istinja'", "Cleaning yourself, and the manners of the toilet.", "masjid,ewer,gold", [
  ("A duty", "Istinja' is Wajib after anything that comes out and leaves a trace, but not after wind.", "h4.0", "ewer"),
  ("Tissue and water", "The best is to wipe first and then wash. If you use only one, water is better.", "h4.2", "towel"),
  ("If you only wipe", "Wipe three times or more, until it is clean, with something pure and dry. Not with dung, bone, food or anything we must respect.", "h4.2", "pebbles"),
  ("Going in", "Left foot first. ‘Bismillah. Allahumma inni a'udhu bika mina al-khubthi wa al-khaba'ith.’", "h4.0", "doorOpen"),
  ("Coming out", "Right foot first. ‘Ghufranak. Al-hamdu lillahi alladhi adhhaba 'anni al-adha wa 'afani.’", "h4.0", "door"),
  ("Not allowed", "In the open, facing the Qiblah or turning your back to it, and relieving yourself on a path or under a fruit tree.", "h4.1", "compass")], [
  ("You passed wind. Do you need Istinja' before you pray?", "No, only Wudu", ["Yes, then Wudu", "Yes, with tissue only", "No, and no Wudu"], "Wind leaves nothing behind to clean.", "h4.0"),
  ("Which of these can't be used for wiping?", "Bread", ["Tissue", "A clean stone", "A dry cloth"], "Food is respected.", "h4.2"),
  ("Which words are said on leaving the toilet?", "Ghufranak", ["Bismillah", "Subhan Allah", "Assalamu alaykum"], "It means: I ask for Your forgiveness.", "h4.0")],
  ("multi", "Which can you use to clean yourself? Choose all", ["Water", "Tissue", "A clean, dry stone"], ["A bone", "A piece of bread"], "It must be pure, dry, able to clean, and nothing that we respect.", "h4.2")),
("b_wudu", "The six obligations of Wudu", "Without these six, Wudu isn't valid.", "masjid,wuduArea,dusk", [
  ("Before you begin", "The intention is a condition for every purification. Saying Bismillah is Wajib, and it is excused if you forget it.", "h6.3", "candle"),
  ("The face", "Wash all of it. Rinsing the mouth and drawing water into the nose are part of washing the face.", "h6.1", "drops"),
  ("The arms", "Wash both arms with the elbows.", "h6.1", "ewer"),
  ("The head", "Wipe all of it, with the ears.", "h6.1", "towel"),
  ("The feet", "Wash both feet with the ankles.", "h6.1", "stoneBasin"),
  ("In order, without a gap", "Keep to this order, and don't let one limb dry before you wash the next.", "h6.1", "tally")], [
  ("Abu Bakr washed his face but didn't rinse his mouth. Is his Wudu valid here?", "No, because rinsing is part of the face", ["Yes, because rinsing is a Sunnah", "Yes, as long as his lips were wet", "No, unless he had just eaten"], "The mouth and nose are part of the face in this school. The other three make it a Sunnah.", "h6.1"),
  ("What about the ears?", "They are wiped along with the head", ["They are washed along with the face", "They are left, as they aren't mentioned", "They are wiped only in Ghusl"], "The ears are part of the head.", "h6.1"),
  ("You remember after Wudu that you never said Bismillah. What now?", "Your Wudu is valid", ["Start the Wudu again", "Say it now and wash again", "Make Tayammum too"], "It is Wajib if you remember, and excused if you forget.", "h6.3")],
  ("order", "Put the obligations of Wudu in order", ["The face, mouth and nose", "The arms with the elbows", "The head with the ears", "The feet with the ankles"], "Order is itself one of the six.", "h6.1")),
("b_wudu2", "The Sunnahs of Wudu", "What makes your Wudu complete.", "garden,drops,night,1", [
  ("At the start", "Face the Qiblah, use the Miswak, and wash the hands three times. If you slept in the night, washing them three times is Wajib.", "h6.4", "miswak"),
  ("While you wash", "Begin with the mouth and nose, run water between the fingers and through a thick beard, and wash two or three times. More than three is disliked.", "h6.4", "drops"),
  ("Afterwards", "Look up to the sky and say the two testimonies.", "h6.4", "starBright"),
  ("The Miswak", "It is a Sunnah at any time, and disliked after midday for someone fasting. It matters most at Prayer and when the mouth has changed.", "h5.0", "miswak"),
  ("Don't waste", "Wudu with a mudd of water, a little more than half a litre, is a Sunnah.", "h9.4", "jug")], [
  ("You wake up for Fajr. What must you do before you put your hands in the water?", "Wash them three times", ["Wipe them on a towel", "Say the Adhan", "Rub them with earth"], "You don't know where your hand has been in the night.", "h6.4"),
  ("How many times may you wash your arms in Wudu?", "Up to three", ["Up to five", "Up to seven", "As many as you like"], "More than three is disliked.", "h6.4"),
  ("When is the Miswak disliked here?", "After midday, for someone fasting", ["In the morning, for someone fasting", "At night, before you go to sleep", "In Wudu, after rinsing the mouth"], "It is loved at every other time.", "h5.0")],
  None),
("b_breaks", "What breaks Wudu", "Eight things, and what doesn't.", "courtyard,stoneBasin,day", [
  ("What comes out", "Anything from the front or back passage. From the rest of the body, a lot of something impure, like blood or vomit.", "h8.0", "drops"),
  ("Losing awareness", "Sleep or fainting. A short nap while you sit or stand doesn't break it.", "h8.0", "bed"),
  ("Touching", "Touching the private part with the hand, with nothing between. Also a man and a woman touching with desire.", "h8.0", "silk"),
  ("Camel meat", "Eating it breaks Wudu in this school, because of a Hadith in Sahih Muslim.", "h8.0", "camel"),
  ("Also", "Washing someone who has died, and leaving Islam.", "h8.0", "towel"),
  ("If you doubt", "Stay with what you are sure of. If you are sure you made Wudu, you have it.", "h8.1", "scale")], [
  ("You had Wudu and ate camel meat at your uncle's. What now?", "Make Wudu again", ["Only rinse your mouth", "Nothing at all", "Make Ghusl"], "The other three schools don't count it, and say the Hadith means washing the mouth and hands.", "h8.0"),
  ("A small scratch on your finger bleeds a little. What about your Wudu?", "It stays, since it is a little", ["It breaks, as all blood breaks it", "It breaks if you wipe the blood", "It stays, even if a lot flows"], "A lot of blood breaks it, and a little doesn't.", "h8.0"),
  ("You aren't sure whether you passed wind. What do you do?", "Carry on, as you are sure of your Wudu", ["Make Wudu again to be on the safe side", "Ask the person sitting next to you", "Pray now and make Wudu afterwards"], "Certainty isn't removed by doubt.", "h8.1")],
  ("sort", "Does it break Wudu in this school?", ["It breaks it", "It doesn't"], [["Eating camel meat", 0], ["Eating beef", 1], ["Deep sleep in bed", 0], ["Laughing", 1], ["Washing the dead", 0]], "Camel meat is special to this school.", "h8.0")),
("b_ghusl", "Ghusl: the full bath", "When it is needed and how it is done.", "oasis,bucket,gold,1", [
  ("What makes it Wajib", "The emission of mani, marital relations, Hayd, Nifas, someone entering Islam, and death.", "h9.1", "calendar"),
  ("What must be done", "Intend it, say Bismillah, and wash the whole body with the mouth and nose.", "z7.6", "bucket"),
  ("A sister's hair", "She undoes her plaits for the Ghusl of Hayd and Nifas. For Janabah she need not, as long as the roots get wet.", "h9.3", "comb"),
  ("One washing", "If you intend it for both, one Ghusl counts for Wudu too.", "h9.4", "drops"),
  ("Until you make it", "You may not pray, make Tawaf, touch the Mushaf, recite a verse, or stay in the masjid without Wudu.", "h8.2", "mushafShelf"),
  ("Days to bathe", "It is a Sunnah for Jumu'ah, Eid, Ihram, entering Makkah and standing at 'Arafah.", "h9.2", "towel")], [
  ("A woman has just become a Muslim. What does this school ask her to do?", "Make Ghusl", ["Make Tayammum", "Fast for three days", "Nothing at all"], "Entering Islam is one of the causes of Ghusl here.", "h9.1"),
  ("Amaya's mother has finished her Hayd. What does she do with her plaits in Ghusl?", "Undoes them", ["Wipes over them", "Leaves them dry", "Covers them"], "For Hayd and Nifas she undoes them.", "h9.3"),
  ("You washed your whole body in Ghusl but not your mouth. Is it complete?", "No, the mouth and nose must be washed", ["Yes, because the mouth is inside", "Yes, but it is a little disliked", "No, you must also wash the eyes"], "They count as the outside of the body.", "h6.1")],
  ("multi", "What makes Ghusl Wajib? Choose all", ["The end of Hayd", "Entering Islam", "Emission of mani"], ["The day of Jumu'ah", "Touching a dog"], "For Jumu'ah it is a strong Sunnah.", "h9.1")),
("b_najasa", "Impurities and how to wash them", "Seven washes in this school.", "courtyard,clothesline,dusk,1", [
  ("On the ground", "Pour water until the impurity and its trace are gone.", "h11.0", "jug"),
  ("On clothes and dishes", "Wash them seven times until it is gone. A colour or smell that won't come out does no harm.", "h11.0", "bucket"),
  ("A dog or a pig", "Seven washes, and one of them with earth or soap.", "h11.0", "stone"),
  ("A baby boy's urine", "If he doesn't eat food yet, pour water to cover it. No scrubbing is needed.", "h11.0", "drops"),
  ("Excused", "A little blood from a pure animal or person, on your body or clothes, but not in water or food.", "h11.0", "robe")], [
  ("A dog licked your plate. How do you wash it?", "Seven times, one of them with earth", ["Three times with plain water", "Once, until the smell is gone", "It can't be made clean at all"], "Soap can take the place of earth in this school.", "h11.0"),
  ("There is a tiny spot of blood from a scratch on your sleeve. Can you pray?", "Yes, a little blood is excused", ["No, any blood spoils the Prayer", "Yes, after seven washes", "No, unless it is dry"], "A little is excused on clothes and the body.", "h11.0"),
  ("Wine is spilt on the kitchen floor. What makes the floor pure?", "Water, until nothing of it is left", ["Seven separate washes, one with earth", "Leaving it to dry on its own", "Wiping it with a dry cloth"], "The ground is purified by covering it with water.", "h11.0")],
  None),
("b_tayammum", "Tayammum: when you can't use water", "Purifying yourself with earth.", "oasis,river,night", [
  ("When", "There is no water, or using it or looking for it would harm you.", "h10.0", "well"),
  ("With what", "Pure earth that has dust.", "h10.0", "stone"),
  ("Its obligations", "Wipe the face, then the hands to the wrists, in order and without a gap. Intend what you are making it for, and say Bismillah.", "h10.3", "rolledrug"),
  ("When it ends", "When the Prayer time goes out, when Wudu would break, or when you find water.", "h10.5", "timetable"),
  ("If you have neither", "Pray the Fard as you are. You don't repeat it.", "h10.6", "rug")], [
  ("You made Tayammum for Zuhr. 'Asr comes in and there is still no water. What now?", "Make a new Tayammum, as the time has gone", ["Pray 'Asr with the same Tayammum", "Pray 'Asr without purifying yourself", "Wait until you find some water"], "It ends with the time of the Prayer.", "h10.5"),
  ("How far are the hands wiped?", "To the wrists", ["To the elbows", "To the shoulders", "Only the palms"], "One strike is enough for the face and the hands.", "h10.3"),
  ("A prisoner has no water and no earth. How does he pray?", "As he is, without repeating it", ["He waits until he is set free", "As he is, and repeats it later", "He is free from praying"], "Prayer is never left while the mind is present.", "h10.6")],
  ("order", "Put Tayammum in order", ["Intend it", "Say Bismillah and strike the earth", "Wipe the face", "Wipe the hands to the wrists"], "Short and simple: a mercy from Allah.", "h10.3")),
("b_khuff", "Wiping over Khuffs", "And over a turban and a cast.", "nightsky,galaxy,night,1", [
  ("When you may", "Put them on after a complete purification. They must be pure, cover the ankles, stay up by themselves and be fit to walk in. Thick socks that meet this will do.", "h7.1", "khuff"),
  ("How long", "One day and night at home, three on a journey, counted from when your Wudu first breaks.", "h7.1", "pocketwatch"),
  ("How", "Wipe most of the top of the foot.", "h7.2", "ewer"),
  ("A turban", "A man may wipe over a turban that is wrapped under the chin or has a tail hanging down. Wipe most of it.", "h7.0", "turban"),
  ("A cast", "Wipe all over it, for as long as you need it.", "h7.2", "medicine")], [
  ("Can you wipe over thick wool socks in this school?", "Yes, if they cover, stay up and can be walked in", ["No, only leather is ever allowed", "Yes, any pair of socks will do", "No, unless you are travelling"], "What is like a Khuff takes its ruling.", "h7.0"),
  ("Abu Bakr's father wears an Imamah with its tail down his back. What may he do in Wudu?", "Wipe over most of it", ["Wipe only his forehead", "Wipe nothing at all", "Wash the Imamah"], "The other three schools ask for some of the head itself to be wiped.", "h7.0"),
  ("How long is a cast wiped over?", "As long as it is needed", ["A day and a night", "Three days", "Seven days"], "It has no time limit.", "h7.0")],
  None),
("b_hayd", "Hayd and Nifas: A Sister's Purity", "How long they last, and what to do.", "home,calendar,gold", [
  ("Hayd", "The shortest is a day and a night. Usually it lasts six or seven days, and at most fifteen.", "h12.2", "calendar"),
  ("The days between", "There are at least thirteen days of purity between two Hayds.", "h12.2", "moonPhases"),
  ("Nifas", "The bleeding after a birth lasts at most forty days. If it stops before, she makes Ghusl and prays.", "h12.5", "cradle"),
  ("What waits", "She doesn't pray, fast, make Tawaf, touch the Mushaf, recite a verse or stay in the masjid. Du'a, Dhikr and Salawat are always open to her.", "h8.2", "beads"),
  ("Afterwards", "She makes up the fasts she missed, but not the Prayers.", "h12.2", "mushafShelf")], [
  ("A sister's bleeding has gone on for sixteen days. What is the sixteenth day?", "Not Hayd; she prays and fasts", ["Still Hayd, until it stops", "Nifas, until forty days", "Hayd, if it is heavy"], "Hayd is at most fifteen days. A teacher can help her work out her own days.", "h12.3"),
  ("How long can Nifas last at most?", "Forty days", ["Fifteen days", "Sixty days", "Ninety days"], "It is sixty in the Shafi'i and Maliki schools.", "h12.5"),
  ("What does she make up later?", "The fasts, but not the Prayers", ["The Prayers, but not the fasts", "Both the fasts and the Prayers", "Neither of the two"], "It is a mercy from Allah that the Prayers aren't made up.", "h12.2")],
  None),
("b_times", "The five Prayer times", "When each one begins and ends.", "masjid,timetable,dusk", [
  ("Zuhr", "From when the sun passes its highest point until a shadow is as long as the thing, not counting its midday shadow.", "h15.0", "sundial"),
  ("'Asr", "From then until a shadow is twice as long. After that is the time of need, until sunset.", "h15.0", "shadowstick"),
  ("Maghrib", "From sunset until the red twilight has gone.", "h15.0", "sunset"),
  ("'Isha'", "From then until a third of the night. After that is the time of need, until dawn.", "h15.0", "crescentBig"),
  ("Fajr", "From true dawn until sunrise.", "h15.0", "fajr"),
  ("When not to pray extra", "From dawn to sunrise, after 'Asr until sunset, and at sunrise, midday and sunset itself. You may always make up a Fard.", "h18.3", "pocketwatch")], [
  ("Someone delays 'Asr with no excuse until just before sunset. What is the ruling?", "Haram, though the Prayer counts", ["Allowed, as the time is still in", "Not valid, so he makes it up", "Disliked, and that is all"], "The time of need is for people with an excuse.", "h13.0"),
  ("You remember after 'Asr that you missed Zuhr. When do you pray it?", "At once", ["After sunset", "The next day at Zuhr", "After sunrise"], "The forbidden times don't stop you making up a Fard.", "h18.3"),
  ("When does the best time of 'Isha' end?", "At a third of the night", ["At midnight", "At dawn", "At sunrise"], "After that is the time of need.", "h15.0")],
  ("order", "Put them in order, from dawn", ["Fajr", "Zuhr", "'Asr", "Maghrib", "'Isha'"], "The day of a Muslim is built around these five.", "h15.0")),
("b_adhan", "The Adhan and Iqamah", "The call to the Prayer.", "desert,fajr,night,1", [
  ("Its ruling", "The Adhan and the Iqamah are a duty on the men of a town for the five Prayers. If some do it, it is enough for all.", "h14.0", "minaret"),
  ("Its words", "Fifteen lines, with no Tarji'. In Fajr, ‘al-salatu khayrun min al-nawm’ is added twice.", "e12.1", "scroll"),
  ("The Iqamah", "Eleven lines.", "e12.1", "rows"),
  ("Answer it", "Say the same words quietly. At the two ‘Hayya 'ala’, say ‘La hawla wa la quwwata illa billah’. Then send blessings on the Prophet ﷺ and make Du'a.", "h14.3", "dome"),
  ("Stay", "Once the Adhan is called, it is Haram to leave the masjid without an excuse or meaning to come back.", "h14.4", "doorOpen")], [
  ("Nobody in a town calls the Adhan. What is the ruling?", "The men who could have done it have sinned", ["Nothing is wrong, as it is only a Sunnah", "Only the imam of the masjid has sinned", "Their Prayers that day don't count"], "It is a duty on the community, called Fard Kifayah.", "h14.0"),
  ("The Mu'adhin says ‘Hayya 'ala al-falah’. What do you say?", "La hawla wa la quwwata illa billah", ["Hayya 'ala al-falah, twice", "Allahu akbar, Allahu akbar", "Subhan Allah wa bi hamdih"], "We can't come to success except with the help of Allah.", "h14.3"),
  ("How many lines does the Adhan have in this school?", "Fifteen", ["Eleven", "Seventeen", "Nineteen"], "This is the Adhan of Bilal رضي الله عنه.", "e12.1")],
  None),
("b_before", "Before you pray", "The conditions, and covering yourself.", "home,turban,day", [
  ("Six conditions", "Wudu, the time having come in, covering yourself, being free of impurity, facing the Qiblah, and the intention.", "h15.0", "tally"),
  ("What a man covers", "From the navel to the knee. In a Fard Prayer he covers a shoulder too.", "e13.7", "robe"),
  ("What a woman covers", "Everything except her face.", "h15.3", "silk"),
  ("Where not to pray", "A graveyard, a bathroom, a rubbish tip or the middle of a road, unless you have an excuse.", "h15.6", "signpost"),
  ("The intention", "Intend which Prayer it is. It may come a little before the Takbir.", "h15.8", "candle")], [
  ("In this school, does a woman cover her hands in Prayer?", "Yes, all but her face is covered", ["No, only her arms are covered", "No, as they are used in Sujud", "Only when men can see her"], "The other three schools leave the hands uncovered.", "h15.3"),
  ("You are on a journey, don't know the Qiblah, and pray without trying to find it. What now?", "Pray it again", ["It counts, as you are travelling", "It counts if you guessed right", "Pray two Rak'ahs more"], "You must try, or follow someone who knows.", "h15.7"),
  ("Which is the odd one out?", "Raising the hands", ["Facing the Qiblah", "Covering yourself", "The time having come in"], "The other three are conditions.", "h15.0")],
  ("multi", "What must be in place before the Prayer? Choose all", ["The time has come in", "Wudu", "Facing the Qiblah", "The intention"], ["Standing on a mat", "Hearing the Adhan"], "Pray on any clean ground.", "h15.0")),
("b_pillars", "The pillars of the Prayer", "Leave one out and the Prayer isn't valid.", "masjid,rug,gold,1", [
  ("Fourteen", "Akhsar al-Mukhtasarat counts fourteen pillars.", "h16.1", "tablets"),
  ("To begin", "Standing, the opening Takbir, and al-Fatihah.", "h16.1", "mihrab"),
  ("In every Rak'ah", "Ruku', rising from it, Sujud, rising from it, sitting between the two, and being still in them all.", "h16.1", "rug"),
  ("At the end", "The final Tashahhud, sitting for it, blessings on the Prophet ﷺ, and both Salams.", "h16.1", "rugHang"),
  ("Behind an imam", "The imam carries al-Fatihah for you. It is a Sunnah to recite it when he is silent or reciting quietly.", "h19.1", "rows")], [
  ("You turn right for the first Salam, then get up. What have you missed?", "A pillar, as both Salams are pillars", ["A Sunnah, so nothing is needed", "A Wajib, so make the Sujud", "Nothing, as one Salam ends it"], "In the other three schools one Salam is enough.", "h16.1"),
  ("Behind the imam in Maghrib you don't recite al-Fatihah. What is the ruling?", "Your Prayer is valid", ["Your Prayer isn't valid", "Make the Sujud of forgetting", "Repeat that Rak'ah"], "The imam carries it for those behind him.", "h19.1"),
  ("Abu Bakr goes from Ruku' into Sujud without standing up straight. What is missing?", "Pillars: rising, and being still in it", ["A Sunnah, so nothing is needed", "A Wajib, so make the Sujud", "Only the beauty of the Prayer"], "Both are among the fourteen.", "h16.1")],
  ("sort", "Pillar or not?", ["Pillar", "Not a pillar"], [["Al-Fatihah", 0], ["The first Tashahhud", 1], ["Stillness", 0], ["The Tasbih of Ruku'", 1], ["The second Salam", 0]], "The first Tashahhud and the Tasbih are Wajib, one step below.", "h16.1")),
("b_sunan", "The Wajibs and Sunnahs of the Prayer", "Eight that need a Sujud if you forget them.", "study,bookStack,dawn,1", [
  ("Every other Takbir", "All the Takbirs after the opening one are Wajib.", "h16.1", "scroll"),
  ("Rising from Ruku'", "‘Sami'a Allahu liman hamidah’, and ‘Rabbana wa laka al-hamd’.", "h16.1", "birds"),
  ("Tasbih and Du'a", "Tasbih once in Ruku' and once in Sujud, and ‘Rabbi ighfir li’ once between the two Sujuds.", "h16.1", "beads"),
  ("The first Tashahhud", "Saying it, and sitting for it.", "h16.1", "cushion"),
  ("Everything else is a Sunnah", "The opening Du'a, Amin, a Surah after al-Fatihah, saying Tasbih three times, and raising the hands.", "h15.10", "kufi")], [
  ("You leave out the Tasbih of Ruku' on purpose. What happens?", "The Prayer is broken", ["Nothing, as it is a Sunnah", "You make the Sujud for it", "Only that Rak'ah is lost"], "A Wajib left on purpose breaks the Prayer. The other three schools make it a Sunnah.", "h17.0"),
  ("You forget ‘Rabbi ighfir li’ between the Sujuds. What do you do?", "Make the Sujud of forgetting", ["Nothing, as it is a Sunnah", "Go back and sit again", "Pray the Prayer again"], "It is one of the eight Wajibs.", "h16.1"),
  ("Where are the hands placed while standing?", "Below the navel, right over left", ["On the chest, left over right", "By the sides", "On the shoulders"], "The right hand holds the left wrist.", "h15.10")],
  ("sort", "If you forget it, is there a Sujud?", ["Yes", "No need"], [["The first Tashahhud", 0], ["The opening Du'a", 1], ["The Takbir into Ruku'", 0], ["Raising the hands", 1], ["Tasbih in Sujud", 0]], "The eight Wajibs need it. The Sunnahs don't.", "h17.0")),
("b_how1", "How to pray (1): from Takbir to Ruku'", "The Prayer step by step in the Hanbali school.", "masjid,beads,dusk,1", [
  ("The opening Takbir", "Stand, raise your hands level with your shoulders and say ‘Allahu akbar’.", "h15.10", "rug"),
  ("Fold your hands", "Right hand on the left wrist, below the navel. Look at the place of your Sujud.", "h15.10", "mihrab"),
  ("Before you recite", "Say ‘Subhanaka Allahumma wa bi hamdik…’, seek refuge with Allah, and say the Basmalah, all quietly.", "h15.10", "scroll"),
  ("Recite", "Al-Fatihah, then Amin, aloud when the recitation is aloud. Then a Surah: long in Fajr, short in Maghrib, medium in the rest.", "h15.10", "rahl"),
  ("Ruku'", "Raise the hands, say the Takbir, hold your knees with the fingers spread, and keep your back level. Say ‘Subhana rabbiya al-'azim’ three times.", "h15.10", "rugHang")], [
  ("How is the Basmalah said in Fajr?", "Quietly", ["Aloud", "It is left out", "Aloud, then quietly"], "It is a Sunnah in every Prayer, always quiet.", "h15.10"),
  ("In 'Isha', how do you say Amin behind the imam?", "Aloud, together with him", ["Quietly, after him", "You leave it to him", "Aloud, before him"], "The masjid of the Prophet ﷺ used to echo with it.", "h15.10"),
  ("Which Du'a opens the Prayer in this school?", "Subhanaka Allahumma wa bi hamdik", ["Wajjahtu wajhiya", "Rabbana atina fi al-dunya", "Allahumma ba'id bayni"], "Hanafis open with it too. The others are also from the Sunnah.", "h15.10")],
  ("order", "Put the start of the Prayer in order", ["Opening Takbir", "Subhanaka Allahumma", "Al-Fatihah", "Amin and a Surah", "Ruku'"], "Learn it slowly, and your heart will have time to be present.", "h15.10")),
("b_how2", "How to pray (2): from rising to Salam", "The rest of the Prayer.", "masjid,rug,night", [
  ("Rise", "Raise your hands and say ‘Sami'a Allahu liman hamidah’, then ‘Rabbana wa laka al-hamd’. Behind an imam, say only the second.", "h15.10", "birds"),
  ("Sujud", "Go down on seven parts: knees first, then hands, then the forehead and nose. Say ‘Subhana rabbiya al-a'la’ three times.", "h15.11", "rugOutdoor"),
  ("Sit between them", "Sit on your left foot and say ‘Rabbi ighfir li’ three times.", "h15.11", "cushion"),
  ("The Tashahhud", "Close the little and ring fingers, make a ring with the thumb and middle finger, and point with the index finger whenever you say ‘Allah’.", "h15.11", "beads"),
  ("The last sitting", "In a Prayer of three or four Rak'ahs, sit on the ground with the left foot out to the right. Send blessings on the Prophet ﷺ and seek refuge from four things.", "h15.11", "rug"),
  ("Salam", "‘Al-salamu 'alaykum wa rahmatullah’ to the right and to the left.", "h15.11", "doorOpen")], [
  ("What touches the ground first when you go into Sujud?", "The knees", ["The hands", "The forehead", "The elbows"], "Knees, hands, then the forehead with the nose.", "h15.10"),
  ("How do you sit at the end of Fajr?", "On your left foot", ["On the ground", "On both heels", "Cross-legged"], "Sitting on the ground is for the last sitting of a Prayer with two Tashahhuds.", "h15.11"),
  ("In your Prayer you ask Allah for a new car. What does the book say?", "It breaks the Prayer", ["It is loved in Sujud", "It is only disliked", "It is fine if said quietly"], "Akhsar: asking for something of this world breaks it. Ask for the Hereafter, and in the words of the Sunnah.", "h15.11")],
  ("order", "Put the end of the Prayer in order", ["Second Sujud", "Final Tashahhud", "Blessings on the Prophet ﷺ", "Seeking refuge from four things", "Two Salams"], "Both Salams are pillars.", "h15.11")),
("b_sahw", "The Sujud of forgetting", "What to do when you slip or doubt.", "courtyard,rows,dusk", [
  ("When", "For something added, something left out, or doubt. Never for something done on purpose.", "h17.0", "rugHang"),
  ("Its ruling", "It is Wajib when you forget something that would break the Prayer if you did it on purpose.", "h17.0", "scale"),
  ("Before the Salam", "Make it before the Salam. If you ended a Prayer too early, finish it and make the Sujud after the Salam.", "h17.1", "signpost"),
  ("If you doubt", "Go by the lower number.", "h17.3", "tally"),
  ("If you forgot a pillar", "Go back to it, unless you have begun reciting in the next Rak'ah. Then the new Rak'ah takes the place of the old one.", "h17.3", "houseModel"),
  ("Amaya's forgotten Tashahhud", "Amaya stood up without the first Tashahhud. She had begun to recite, so she carried on, and made two Sujuds before the Salam.", "h17.3", "-", {"kid": ["amy", "think"]})], [
  ("You are halfway up to the third Rak'ah and remember the first Tashahhud. What do you do?", "Sit back down for it", ["Carry on, and make the Sujud", "Start the Prayer again", "Say it while you stand"], "Until you stand up fully, you go back.", "e17.3"),
  ("You gave Salam after three Rak'ahs of Zuhr, and remember at once. What now?", "Pray the fourth, then Sujud after the Salam", ["Pray all four again from the beginning", "Make the Sujud only, with no Rak'ah", "Pray the fourth, with no Sujud"], "This is the case where the Sujud comes after.", "h17.1"),
  ("You can't tell if you prayed two Rak'ahs or three. Which do you take?", "Two", ["Three", "Whichever feels more likely", "Neither, start again"], "The lower number is the one you are sure of.", "h17.3")],
  None),
("b_spoil", "What breaks the Prayer", "Keep your Prayer safe.", "courtyard,sufrah,gold,1", [
  ("Laughing and speaking", "Laughing aloud, or speaking.", "h17.2", "phone"),
  ("Leaving out", "A pillar left out, or a Wajib left out on purpose.", "h17.0", "tally"),
  ("A lot of movement", "A lot of movement that isn't part of the Prayer, one after another. A little, like opening a door, does no harm.", "e17.2", "door"),
  ("Losing a condition", "Losing your Wudu, or turning away from the Qiblah.", "h15.0", "compass"),
  ("If something comes up", "A man says ‘Subhan Allah’. A woman claps the palm of one hand on the back of the other.", "h15.13", "beads")], [
  ("The imam forgets a Sujud. How does Amaya's mother tell him?", "She claps softly", ["She says ‘Subhan Allah’", "She coughs", "She calls his name"], "Men say Tasbih, and women clap.", "h15.13"),
  ("Abu Bakr opens the door for his grandmother while praying, with one step. What is the ruling?", "Valid, as it is a little movement", ["Broken, as he moved from his place", "Valid, but he makes the Sujud", "Broken, as he touched something"], "The Prophet ﷺ opened the door for ʿA'ishah رضي الله عنها as he prayed.", "e17.2"),
  ("Which of these doesn't break the Prayer?", "Weeping from fear of Allah", ["Laughing aloud", "Speaking to a friend", "Losing your Wudu"], "Tears for Allah are part of the Prayer's beauty.", "h17.2")],
  None),
("b_witr", "Witr and the Sunnah Prayers", "Prayers that fill the gaps.", "masjid,mishkat,dawn", [
  ("With the five", "Ten Rak'ahs: two before Zuhr and two after, two after Maghrib, two after 'Isha', and two before Fajr. Those of Fajr matter most.", "h18.1", "timetable"),
  ("Witr", "A strong Sunnah between 'Isha' and dawn. The least is one Rak'ah and the most eleven. Three with two Salams is good.", "h18.0", "lampsRow"),
  ("The Qunut", "In Witr, after the last Ruku': ‘Allahumma ihdini fiman hadayt…’", "h18.0", "raincloud"),
  ("Tarawih", "Twenty Rak'ahs in Ramadan, prayed together with the Witr.", "h18.1", "crescentBig"),
  ("The strongest", "The eclipse Prayer, then the Prayer for rain, then Tarawih, then Witr.", "h18.0", "eclipse")], [
  ("How is Witr of three prayed in this school at its best?", "Two and a Salam, then one", ["Three with one Salam", "Three with a sitting in the middle", "One, then two"], "One Rak'ah on its own ends the night's Prayers.", "h18.0"),
  ("Where is the Qunut said through the year?", "In Witr, after the last Ruku'", ["In Fajr, after the last Ruku'", "In Maghrib, before the Ruku'", "In every Prayer"], "Shafi'is and Malikis say it in Fajr.", "h18.0"),
  ("Which regular Sunnah matters most?", "The two before Fajr", ["The two before Zuhr", "The two after Maghrib", "The two after 'Isha'"], "The Prophet ﷺ never left them, at home or travelling.", "h18.1")],
  None),
("b_jamaah", "Praying in congregation", "Following an imam, and joining late.", "masjid,rolledrug,night", [
  ("A duty", "Praying the five in congregation is Wajib on men who are able.", "h19.0", "rows"),
  ("Who leads", "The one who recites best and knows the Fiqh of his Prayer. A child doesn't lead adults in a Fard. A woman may lead women.", "h20.0", "rugHang"),
  ("Where to stand", "One person stands to the right of the imam. Praying a whole Rak'ah alone behind the row, or on his left with the right empty, isn't valid.", "h20.1", "mihrab"),
  ("Joining late", "Say the Takbir standing and catch him in Ruku', and you have caught the Rak'ah.", "h19.1", "doorOpen"),
  ("Finish what you missed", "What you pray with him is the end of your Prayer. What you make up is its beginning, so recite a Surah in it.", "h19.1", "tally")], [
  ("The row is full and you pray the whole Prayer alone behind it. What does the school say?", "It isn't valid, so pray it again", ["It is valid, but it is disliked", "It is valid if the row was full", "It is valid if you came late"], "Find a gap, or stand to the right of the imam. The other three schools say it is valid but disliked.", "h20.1"),
  ("You catch the last two Rak'ahs of Zuhr. What do you recite in the two you make up?", "Al-Fatihah and a Surah in each", ["Al-Fatihah alone in each", "Nothing, as the imam recited", "A Surah without al-Fatihah"], "You are making up the first two Rak'ahs.", "h19.1"),
  ("You say the Takbir just before the imam's first Salam. Have you caught the congregation?", "Yes", ["No, you needed a Rak'ah", "No, you needed the Tashahhud", "Only for Jumu'ah"], "You have its reward. For Jumu'ah you need a whole Rak'ah.", "h19.1")],
  None),
("b_travel", "The traveller's Prayer", "Shortening and joining.", "desert,camel,day,1", [
  ("Shortening", "On a long, lawful journey, about 80 km, pray Zuhr, 'Asr and 'Isha' as two. It is a Sunnah.", "h22.0", "milestone"),
  ("Pray in full", "If you mean to stay more than four days, or if you follow someone who prays in full.", "h22.1", "houseModel"),
  ("Joining", "Zuhr with 'Asr, or Maghrib with 'Isha', at the time of either: on a journey, or in an illness that makes it hard.", "h22.1", "calendar"),
  ("Joining for the weather", "Maghrib with 'Isha' for rain that soaks your clothes, mud, or a strong cold wind.", "h22.1", "raincloud"),
  ("A missed Prayer", "A Prayer you missed on a journey is made up in full at home.", "h22.0", "tally")], [
  ("Abu Bakr's father has a fever, and praying each Prayer on time is very hard. What may he do?", "Join Zuhr with 'Asr, and Maghrib with 'Isha'", ["Shorten each Prayer to two Rak'ahs", "Leave the Prayers until he is well", "Join all five at night"], "This school allows joining for illness, but not shortening.", "h22.1"),
  ("You mean to stay in a city for three days. How do you pray there?", "Shortened", ["In full from the first day", "In full after one day", "Only Fajr in full"], "It is more than four days that ends the journey.", "h22.1"),
  ("At home you remember an 'Isha' you missed while travelling. How many Rak'ahs?", "Four", ["Two", "Three", "Six"], "Hanafis and Malikis say two, as it was missed on a journey.", "h22.0")],
  None),
("b_jumuah", "The Jumu'ah Prayer", "Two Khutbahs and two Rak'ahs.", "home,incense,dawn,1", [
  ("Who must go", "Every adult Muslim man who lives in the town.", "h23.0", "rows"),
  ("Forty", "Forty men who must attend, counting the imam.", "h23.2", "tally"),
  ("The time", "It begins at the time of the Eid Prayer in the morning and ends with Zuhr. After midday is best.", "h23.2", "sundial"),
  ("Two Khutbahs", "In each: praise of Allah, blessings on the Prophet ﷺ, a verse, and a call to Taqwa.", "h23.3", "minbar"),
  ("Get ready", "Bathe, use perfume, wear white, come early on foot, read Surat al-Kahf, and send many blessings on the Prophet ﷺ.", "h23.6", "attar"),
  ("Listen", "Speaking during the Khutbah is Haram. If you come in late, pray two short Rak'ahs and sit.", "h23.8", "doorOpen")], [
  ("Your friend whispers to you during the Khutbah. What do you do?", "Stay silent", ["Tell him to be quiet", "Answer in one word", "Move to another place"], "Even telling him to be quiet is speaking.", "h23.8"),
  ("You catch the imam in the second Rak'ah of Jumu'ah, in Ruku'. How do you finish?", "Add one Rak'ah", ["Pray four as Zuhr", "Pray two more", "Nothing more"], "Catch one Rak'ah and you have caught Jumu'ah.", "h23.2"),
  ("Which Surah is a Sunnah to read on Friday?", "Al-Kahf", ["Yasin", "Al-Mulk", "Al-Waqi'ah"], "By day or in the night before it.", "h23.6")],
  None),
("b_eid", "The two Eids and the eclipse", "Prayers prayed together.", "courtyard,garland,day", [
  ("The Eid Prayer", "A duty on the community. Two Rak'ahs before the Khutbah, best prayed in the open.", "h24.0", "rows"),
  ("Its Takbirs", "Six more in the first Rak'ah after the opening one, and five in the second. Raise your hands with each.", "h24.2", "tally"),
  ("Food", "Eat before the Prayer of Eid al-Fitr. At Eid al-Adha wait until after it, if you have an Udhiyah.", "h24.2", "dates"),
  ("The Takbir", "On both nights of Eid, and from the first of Dhu'l-Hijjah. After each Fard in congregation, from Fajr on the day of 'Arafah to 'Asr on the last day of Tashriq.", "h24.3", "chandelier"),
  ("An eclipse", "Two Rak'ahs, each with two standings and two Ruku's. There is no Khutbah.", "h25.0", "eclipse")], [
  ("What is the ruling of the Eid Prayer in this school?", "A duty on the community", ["Fard on every person", "A strong Sunnah", "Allowed"], "It is Wajib on each man in the Hanafi school, and a strong Sunnah in the other two.", "h24.0"),
  ("How many extra Takbirs are in the first Rak'ah after the opening one?", "Six", ["Three", "Five", "Seven"], "Six, then five.", "h24.2"),
  ("When do you eat on Eid al-Fitr?", "Before the Prayer", ["After the Khutbah", "After Zuhr", "Not until sunset"], "The Prophet ﷺ ate an odd number of dates before he went out.", "h24.2")],
  None),
("b_janazah", "Caring for the dead", "What we owe a Muslim who dies.", "garden,graves,dusk", [
  ("At the end", "Wet the lips, help the person say ‘La ilaha illa Allah’ gently, recite al-Fatihah and Yasin near them, and turn them to the Qiblah.", "h26.0", "candle"),
  ("Washing", "Cover the body, make Wudu for it, and wash it three times with sidr, with camphor in the last.", "h27.2", "jug"),
  ("The shroud", "Three white cloths for a man, and five for a woman.", "h27.4", "towel"),
  ("The Janazah Prayer", "Four Takbirs. Al-Fatihah after the first, blessings on the Prophet ﷺ after the second, Du'a after the third, then one Salam.", "h28.0", "bier"),
  ("The burial", "On the right side, facing the Qiblah, saying ‘Bismillah wa 'ala millati rasulillah’. Building on a grave and sitting on it are disliked.", "h28.2", "graves"),
  ("Your gift to them", "Whatever good act you do and give its reward to a Muslim, living or dead, benefits them.", "h28.2", "pouch")], [
  ("You recite the Qur'an and give its reward to your grandfather who has died. What does the book say?", "It benefits him", ["It can't reach him", "Only charity reaches him", "It is an innovation"], "Akhsar: any good act whose reward is given to a Muslim benefits him.", "h28.2"),
  ("What is said when lowering someone into the grave?", "Bismillah wa 'ala millati rasulillah", ["Allahu akbar", "Inna lillahi", "Assalamu alaykum"], "In the name of Allah, and on the way of the Messenger of Allah ﷺ.", "h28.2"),
  ("Which of these is Haram when someone dies?", "Tearing clothes and wailing", ["Weeping quietly", "Visiting the family", "Reciting near them"], "Tears are a mercy.", "h28.4")],
  ("order", "Put the Janazah Prayer in order", ["Al-Fatihah", "Blessings on the Prophet ﷺ", "Du'a for the person", "Salam"], "A Takbir comes before each of them.", "h28.0")),
("b_sawm1", "Ramadan: who fasts and how it begins", "The moon and the intention.", "home,dates,gold,1", [
  ("When it begins", "When one upright person sees the new moon, or when Sha'ban has had thirty days. If clouds hide it on the thirtieth night, this school fasts to be careful.", "h34.0", "crescentBig"),
  ("Who must fast", "Every Muslim who is an adult, of sound mind and able.", "h34.0", "calendar"),
  ("The intention", "Intend each day's fast during its night.", "h34.1", "lantern"),
  ("Who may leave it", "Someone ill for whom it is hard, and a traveller. Leaving it is better for them.", "h34.0", "camel"),
  ("Its Sunnahs", "Break the fast early, eat Suhur late, and make Du'a when you break it.", "h35.3", "dates")], [
  ("You travel 200 km in Ramadan. What is better in this school?", "Not to fast, and make it up", ["To fast, as it is Ramadan", "To fast until midday", "To cancel the journey"], "It is a Sunnah for him to take the ease Allah gave.", "h34.0"),
  ("You sleep before Maghrib and wake after dawn, with no intention made. Is today's fast valid?", "No, a Fard needs its intention at night", ["Yes, if you intend it before midday", "Yes, as one intention covers the month", "Yes, because you ate nothing"], "For a voluntary fast you may intend it in the day.", "h34.1"),
  ("How many upright people must see the moon of Ramadan?", "One", ["Two", "Four", "Forty"], "For the moon of Eid there must be two.", "h34.0")],
  None),
("b_sawm2", "What breaks the fast, and what doesn't", "Know it well before Ramadan.", "nightsky,crescentBig,dawn", [
  ("It breaks", "Anything put into the body on purpose while you remember: food, drink, medicine, smoke, drops that reach the throat.", "h35.0", "medicine"),
  ("Cupping", "Hijamah breaks the fast here, both for the one who does it and the one it is done to.", "h35.0", "drops"),
  ("Vomiting", "Making yourself vomit breaks it. If it comes by itself it doesn't.", "h35.0", "sacks"),
  ("It doesn't break", "Eating or drinking because you forgot or were forced, and water that slips down in Wudu, even if you overdid it.", "h35.0", "dates"),
  ("What spoils its reward", "Lying, backbiting, carrying tales and insults.", "h35.2", "lock")], [
  ("Abu Bakr's uncle has Hijamah on a fasting day. What does this school say?", "His fast is broken, and he makes it up", ["His fast is fine, but he should rest", "His fast is fine if he drinks nothing", "His fast is broken, with a Kaffarah"], "The other three schools say it doesn't break the fast.", "h35.0"),
  ("Water slips down your throat while you rinse for Wudu. What is the ruling?", "Your fast is fine", ["It is broken, so make it up", "It is broken if you overdid it", "It is broken, with a Kaffarah"], "You didn't mean it.", "h35.0"),
  ("Which of these breaks the fast?", "Swallowing a tablet", ["Eating by mistake", "Being sick by itself", "Tasting salt with the tongue tip"], "It went in on purpose.", "h35.0")],
  ("sort", "Does it break the fast in this school?", ["It breaks it", "It doesn't"], [["Hijamah", 0], ["Eating by mistake", 1], ["Taking a tablet", 0], ["Water slipping down in Wudu", 1], ["Making yourself vomit", 0]], "Hijamah is special to this school.", "h35.0")),
("b_sawm3", "Making up fasts, Fidyah and Kaffarah", "What you owe, and when.", "desert,milestone,night", [
  ("Make it up", "The sick, the traveller, and a sister after Hayd or Nifas make up their days, one after another if they can, before the next Ramadan.", "h35.3", "calendar"),
  ("If you put it off", "If you delay past the next Ramadan without an excuse, make up each day and feed one person in need for it.", "h35.3", "sacks"),
  ("Too old or too ill", "Feed one person in need for each day.", "h34.0", "bread"),
  ("Expecting or nursing", "If she fears for herself, she makes the days up. If she fears only for the baby, she makes them up, and one person is fed for each day.", "h34.0", "cradle"),
  ("The great Kaffarah", "Only for marital relations in the daytime of Ramadan: free a slave. If you can't, fast two months in a row. If you can't, feed sixty people.", "h35.1", "scale")], [
  ("Someone eats on purpose in Ramadan with no excuse. What does he owe in this school?", "Repentance and one day made up", ["Two months of fasting in a row", "Feeding sixty people", "Nothing, if he repents"], "The Kaffarah is only for relations. In the Hanafi and Maliki schools eating on purpose calls for it too.", "e38.5"),
  ("May he choose any of the three kinds of Kaffarah?", "No, they go in order", ["Yes, whichever he likes", "Yes, but fasting is best", "No, only feeding counts"], "He moves to the next only if he can't do the one before it.", "h35.1"),
  ("Amaya's grandmother is too old to fast. What does she do?", "Feeds one person for each day", ["Makes it up in winter", "Nothing at all", "Asks Amaya to fast for her"], "She has no days to make up.", "h34.0")],
  None),
("b_itikaf", "I'tikaf: staying in the masjid", "A guest in the house of Allah.", "masjid,rolledrug,night", [
  ("What it is", "Staying in a masjid to obey Allah. It is a Sunnah, and Wajib if you vowed it.", "e42.0", "mihrab"),
  ("Where", "A man makes it in a masjid where the congregation is held. A woman may make it in any masjid.", "e42.1", "lampsRow"),
  ("Without fasting", "It is valid without a fast, and by night.", "z59.0", "crescentBig"),
  ("Stay in", "If you vowed days in a row, leave only for what you must. Keep to worship and leave what doesn't concern you.", "h37.2", "rahl")], [
  ("Can you make I'tikaf for one night without fasting?", "Yes", ["No, it needs a fast", "No, ten days is the least", "Only in Ramadan"], "'Umar رضي الله عنه vowed one night in the Sacred Masjid, and the Prophet ﷺ told him to keep his vow.", "z59.0"),
  ("What spoils I'tikaf?", "Marital relations", ["Eating in the masjid", "Sleeping in the masjid", "Asking about someone ill"], "You may eat, sleep and speak.", "h37.3")],
  None),
("b_zakat1", "Zakat: who pays, and how much", "Cleaning your wealth.", "market,pouch,day,1", [
  ("Five kinds", "Livestock, money, trade goods, crops and fruit.", "h29.1", "coins"),
  ("Its conditions", "You are a Muslim, you own the Nisab in full, no debt brings you below it, and a lunar year has passed.", "h29.1", "calendar"),
  ("The Nisab", "Gold: 20 mithqals, about 85 g. Silver: 200 dirhams, about 595 g. The two are added together.", "h31.0", "scale"),
  ("How much", "A quarter of a tenth: 2.5%.", "h31.0", "banknotes"),
  ("Jewellery", "There is no Zakat on allowed jewellery kept for wearing or lending.", "h31.1", "jewelbox"),
  ("Children too", "A guardian pays it from the wealth of a child.", "h33.0", "pouch"),
  ("Honey", "In this school a tenth is due on honey, once it reaches about 62 kg.", "h30.2", "pot")], [
  ("Someone has £6,000 saved and owes £5,900 that must be paid. Is Zakat due?", "No, his debt takes him below the Nisab", ["Yes, on all of the £6,000", "Yes, on half of the £6,000", "No, as debts cancel Zakat for life"], "The wealth must be free of a debt that cuts into the Nisab.", "h29.1"),
  ("Amaya's aunt owns gold bangles that she wears. Is Zakat due on them?", "No, not on jewellery for wearing", ["Yes, if they weigh over 85 g", "Yes, but only half of it", "Yes, once in her life"], "In the Hanafi school Zakat is due on it.", "h31.1"),
  ("How much is the Zakat on savings of £12,000?", "£300", ["£120", "£600", "£1,200"], "2.5% of £12,000 is £300.", "h31.0")],
  None),
("b_zakat2", "Who may receive Zakat", "Eight groups named in the Qur'an.", "market,sacks,dawn,1", [
  ("Eight groups", "The poor, the needy, those who collect it, those whose hearts are being won, slaves buying their freedom, people in debt, those in the path of Allah, and the stranded traveller.", "h33.2", "bread"),
  ("Even one is enough", "You may give it all to one person. Sharing it among the groups is better.", "h33.3", "charitybox"),
  ("Who may not", "The rich, your parents, grandparents, children and grandchildren, the family of the Prophet ﷺ, and a disbeliever.", "h33.4", "scale"),
  ("Pay at once", "Pay it as soon as it is due, in your own area.", "h33.0", "map")], [
  ("Can you give your Zakat to your poor cousin?", "Yes, and it is a Sunnah", ["No, no relative may have it", "Only half of it", "Only in Ramadan"], "It is good to give it to relatives you don't have to support.", "h33.4"),
  ("Can you give it to your grandson who has no money?", "No", ["Yes, as he is a child", "Yes, if he lives far away", "Yes, if you tell him"], "Those above and below you in the family aren't given it.", "h33.4")],
  ("multi", "Who may receive Zakat? Choose all", ["The poor", "A stranded traveller", "Someone in debt"], ["Your mother", "A rich neighbour"], "Allah named them Himself in al-Tawbah 60.", "h33.2")),
("b_fitr", "Zakat al-Fitr", "Food for the poor at the end of Ramadan.", "field,wheat,dusk", [
  ("Who gives it", "Every Muslim who has more than he needs for the day and night of Eid. He gives it for himself and those he supports. For a baby not yet born it is a Sunnah.", "h32.0", "pouch"),
  ("When", "It is due at sunset on the last day of Ramadan. You may give it one or two days early. Before the Eid Prayer is best.", "h32.1", "sunset"),
  ("Too late", "Leaving it until after the day of Eid is Haram, and it must still be given.", "h32.1", "calendar"),
  ("How much", "A Sa', about 2.2 to 2.5 kg, of dates, raisins, wheat, barley or dried yoghurt. Dates are best. If you can't find them, any grain people live on.", "h32.1", "wheat")], [
  ("How early may you give it in this school?", "Two days before Eid", ["From the first of Ramadan", "A week before Eid", "Only on the day of Eid"], "The Companions رضي الله عنهم used to give it a day or two early.", "h32.1"),
  ("Which food is best for it?", "Dates", ["Rice", "Meat", "Barley"], "Then raisins, then wheat.", "h32.1")],
  None),
("b_hajj1", "Hajj and 'Umrah: who and what", "The pillars and the Wajib acts.", "hijaz,ihram,day", [
  ("Who must go", "A free Muslim adult of sound mind who is able, once in a lifetime, without delay. 'Umrah is Fard once too.", "h38.0", "camel"),
  ("A woman's Mahram", "She must have a Mahram with her for it to be due on her.", "h38.2", "houseModel"),
  ("If you can't", "If you are too old or too ill to travel, send someone to do it for you.", "h38.1", "bed"),
  ("Four pillars", "Ihram, standing at 'Arafah, Tawaf and Sa'y.", "h42.1", "kaabaNight"),
  ("Seven Wajibs", "Ihram from the Miqat, staying at 'Arafah until night, Muzdalifah past midnight, the nights at Mina, stoning in order, shaving or cutting, and the farewell Tawaf.", "h42.3", "jamarat"),
  ("The best kind", "Tamattu': 'Umrah in the months of Hajj, and then Hajj.", "h38.5", "signpost")], [
  ("Someone has the money and health for Hajj, but keeps saying ‘next year’. What does the school say?", "He must go without delay", ["He may go whenever he likes", "He pays a sacrifice each year", "He may send his son"], "It is due at once.", "h38.0"),
  ("Which of these is a pillar of Hajj?", "Sa'y", ["The farewell Tawaf", "Stoning the Jamarat", "The nights at Mina"], "The other three are Wajib, and a sacrifice makes up for them.", "h42.1"),
  ("Which kind of Hajj is best in this school?", "Tamattu'", ["Ifrad", "Qiran", "They are equal"], "It is what the Prophet ﷺ told his Companions رضي الله عنهم to do.", "h38.5")],
  None),
("b_hajj2", "In Ihram", "Nine things a pilgrim keeps away from.", "market,silk,dawn", [
  ("Hair and nails", "Removing hair and cutting nails.", "h39.3", "comb"),
  ("Clothes", "For a man, covering the head and wearing sewn clothes. A woman wears her clothes, but no gloves and no face cover that is fitted to the face.", "h39.7", "ihram"),
  ("Perfume and hunting", "Perfume on the body or clothes, and hunting land animals.", "h39.3", "attar"),
  ("Marriage", "A marriage contract, relations, and touching with desire.", "h39.3", "bucket"),
  ("If you slip", "For hair, nails, a covered head or perfume, choose: three days of fasting, food for six people in need, or a sheep. If you forgot, there is nothing for clothes and perfume.", "h40.2", "scale")], [
  ("A man in Ihram puts his cap on without thinking, remembers, and takes it off. What does he owe?", "Nothing, because he forgot", ["A sheep, with no other choice", "Three days of fasting", "His Hajj again next year"], "Forgetting is excused for clothes, perfume and covering the head.", "h40.2"),
  ("Is a marriage contract in Ihram valid here?", "No", ["Yes, without a feast", "Yes, with a Fidyah", "Yes, for a woman"], "It is one of the nine things forbidden. Hanafis allow the contract.", "h39.3")],
  ("multi", "What is forbidden in Ihram? Choose all", ["Perfume", "Cutting nails", "Hunting"], ["Bathing", "Wearing sandals"], "You may bathe with unscented soap.", "h39.3")),
("b_hajj3", "'Umrah and Hajj, step by step", "The journey in order.", "hijaz,kaabaArches,night", [
  ("Ihram", "Bathe, perfume your body, put on two white cloths, pray, and intend it.", "h38.3", "ihram"),
  ("'Umrah", "Tawaf, two Rak'ahs behind the Maqam, Sa'y between Safa and Marwah, then cut or shave.", "h41.5", "kaabaNight"),
  ("Day 8", "Enter Ihram for Hajj and spend the night at Mina.", "h41.0", "tents"),
  ("Day 9: 'Arafah", "Join Zuhr and 'Asr, and make Du'a until sunset. Then Muzdalifah for the night.", "h41.1", "mountainArafah"),
  ("Day 10: Eid", "Stone the large Jamrah, sacrifice, shave or cut, then Tawaf and Sa'y.", "h41.1", "jamarat"),
  ("The days of Tashriq", "Drink Zamzam, stay at Mina, and stone all three each day after midday. Then the farewell Tawaf.", "h41.2", "pebbles"),
  ("Madinah", "Visiting the grave of the Prophet ﷺ and those of his two Companions رضي الله عنهما is a Sunnah.", "h41.4", "palmMasjid")], [
  ("After stoning and shaving on the day of Eid, what is still not allowed?", "What is between husband and wife", ["Sewn clothes and perfume", "Cutting the nails", "Covering the head"], "Everything else is Halal again. After the Tawaf of Hajj, that is too.", "h41.1"),
  ("What does the book say about visiting the grave of the Prophet ﷺ?", "It is a Sunnah", ["It is disliked", "It is part of Hajj", "It is only for the people of Madinah"], "Akhsar: visiting his grave ﷺ and those of his two Companions is a Sunnah.", "h41.4")],
  ("order", "Put the days of Hajj in order", ["Night at Mina", "Standing at 'Arafah", "Night at Muzdalifah", "Stoning and sacrifice", "Farewell Tawaf"], "Millions make this same journey together.", "h41.1")),
("b_udhiyah", "The Udhiyah and the 'Aqiqah", "Sacrifice for the sake of Allah.", "market,attar,night,1", [
  ("The Udhiyah", "A strong Sunnah. Leaving it when you are able is disliked.", "h43.0", "sheep"),
  ("Which animal", "A sheep for one person. A camel or cow for seven. Camels are best, then cows, then sheep.", "h43.2", "magnifier"),
  ("When", "After the Eid Prayer, until the end of the second day of Tashriq.", "h43.0", "calendar"),
  ("Before it", "If you mean to sacrifice, don't cut your hair or nails in the first ten days of Dhu'l-Hijjah.", "h43.3", "scissors"),
  ("The meat", "A third to eat, a third to give, a third for charity. The butcher isn't paid from it.", "h43.3", "pot"),
  ("The 'Aqiqah", "Two sheep for a boy and one for a girl, on the seventh day, or the fourteenth, or the twenty-first.", "h43.4", "cradle")], [
  ("Abu Bakr's father will sacrifice this Eid. It is the third of Dhu'l-Hijjah, and he wants a haircut. What does the school say?", "He waits until after the sacrifice", ["He may, as only pilgrims wait", "He may cut it but not shave it", "He may, if he pays a Fidyah"], "It is Haram here for one who intends to sacrifice. The other schools don't make it Haram.", "h43.3"),
  ("How many days are there for the Udhiyah in this school?", "Three", ["One", "Two", "Four"], "The day of Eid and two days after it.", "h43.0"),
  ("Can you pay the butcher with some of the meat?", "No, pay him from your own money", ["Yes, as he worked for it", "Yes, but only with the skin", "Yes, if he is poor"], "You may give him some as a gift, but not as his wage.", "h43.0")],
  None),
]
SWAP = [
("hh3", "Food and slaughter", "What is Halal to eat.", "field,sheep,dawn,1", [
  ("From the sea", "Everything from the sea is Halal except frogs, crocodiles and snakes.", "h114.1", "dhow"),
  ("On land", "Sheep, cows, camels, chickens, rabbits and horses are Halal.", "e151.0", "sheep"),
  ("Not allowed", "Pigs, donkeys, mules, animals that hunt with fangs, birds that hunt with claws, and birds that eat dead things.", "h114.0", "signpost"),
  ("Slaughter", "Cut the windpipe and the food pipe with something sharp. A Muslim, a Jew or a Christian may do it.", "h115.0", "scale"),
  ("Bismillah", "It is a condition. If it is forgotten the meat is Halal. If it is left out on purpose it isn't.", "h115.0", "pot")], [
  ("Are prawns and squid Halal in the Hanbali school?", "Yes, like nearly all from the sea", ["No, only fish are Halal from the sea", "Only if they are caught alive", "Only if there is no other food"], "Only the frog, the crocodile and the snake are left out.", "h114.1"),
  ("A Muslim butcher forgot to say Bismillah. Is the meat Halal?", "Yes", ["No, it must be thrown away", "Only for someone in need", "Only if he says it while cooking"], "Forgetting is excused.", "e152.4")],
  ("sort", "Halal or Haram?", ["Halal", "Haram"], [["Rabbit", 0], ["Eagle", 1], ["Squid", 0], ["Lion", 1], ["Horse", 0]], "Fangs and claws for hunting are the sign to look for.", "h114.0")),
("f_nikah", "The marriage contract", "What makes a marriage valid.", "home,lantern,gold", [
  ("Its pillars", "A husband and wife with nothing to prevent it, and the words of offer and acceptance.", "h87.1", "scroll"),
  ("Its conditions", "Naming the two, both being happy with it, a Wali for the bride, and two upright witnesses.", "h87.5", "houseModel"),
  ("Her say", "She is asked. A woman who was married before answers in words, and silence is enough from one who wasn't.", "e112.1", "beads"),
  ("The Mahr", "Naming it and keeping it light are Sunnahs. Anything that has a price will do. It belongs to her from the contract.", "h90.4", "jewelbox"),
  ("The Walimah", "A wedding feast is a Sunnah, even with one sheep or less. So is letting people know, with the duff.", "h91.0", "sufrah")], [
  ("A couple contract a marriage without a Wali. Is it valid here?", "No", ["Yes, if she is an adult", "Yes, if there are witnesses", "Yes, if the Mahr is paid"], "'Umdat al-Fiqh: no marriage without a Wali and two witnesses.", "e111.0"),
  ("What does the book say about a small Mahr?", "Keeping it light is a Sunnah", ["It must be at least ten dirhams", "It is disliked", "It isn't valid"], "The Prophet ﷺ told a man to look for even an iron ring.", "h90.4")],
  None),
]
KEEP = {"hh3": ([1, 2, 6], [3]), "f_nikah": ([1, 4, 5], [2, 3])}
PATCH = {
"hh5": [("C0", {"x": "A man may not look at a woman who is not his Mahram, except for a need."}, "h86.0"), ("C2", {"x": "A judge, a witness and a doctor may look as their work requires, and so may someone who wants to propose."}, "h86.0"), ("C3", {}, "k307.28"),
  ("Q0", {"why": "He may look only as far as a real need goes."}, "h86.0"), ("Q1", {}, "k307.28"), ("Q2", {}, "h86.0"), ("M0", {}, "h86.0")],
"hh_cover": [("C0", {"x": "A man covers from the navel to the knee in front of everyone except his wife: in public, at the gym and at sport. What he wears must hide the colour of the skin."}, "h15.3"),
  ("C3", {"x": "A woman covers her whole body before men who are not her Mahram, with loose clothes that aren't see-through. In this school only her face is left uncovered in Prayer, and before men many of its scholars say she covers that too. Follow a qualified teacher on this."}, "h15.3"),
  ("C4", None), ("C5", {"x": "In front of her Mahram men (father, brother, son, uncle and so on) a woman may show what usually shows at home, like her face, hair, neck, hands, feet and shins, but not her chest, back or stomach."}, "k307.16"), ("C6", {}, "k307.28"),
  ("C7", {"x": "A man looks at a non-Mahram woman only for a need, like a doctor, a witness or someone proposing marriage. Touching a non-Mahram of the opposite sex, including shaking hands, is not allowed except for a real need such as medical treatment."}, "h86.0"),
  ("Q0", {"a": "The navel to the knee", "why": "In front of others, and in the Prayer."}, "h15.3"), ("Q1", {"a": "Hair, neck and hands", "why": "Mahrams may see what usually shows at home."}, "k307.16"), ("Q3", {}, "h86.0"), ("Q4", {"q": "Clothes so thin that the colour of the skin shows…", "why": "Covering means hiding the colour of the skin."}, "h15.2"), ("M0", {}, "h86.0")],
"hh_music": [("C0", {"t": "The Hanbali position", "x": "Playing instruments like the pipe, the flute and the lute, and choosing to listen to them, is Haram. Ibn Qudamah رحمه الله says they turn people away from remembering Allah and from the Prayer. The daff is allowed at a wedding and other happy events."}, "k497.19"),
  ("C5", {"x": "Poetry, nasheeds and praise of the Messenger of Allah ﷺ with good words are allowed without instruments."}, "k497.22"), ("C6", {}, "k497.19"), ("C7", {}, "k497.19"),
  ("Q0", {"q": "In the Hanbali school, listening to music with instruments by choice is…"}, "k497.19"), ("Q2", {}, "k497.19"), ("Q3", {}, "k497.22"), ("M0", {"q": "Allowed or not, in the Hanbali school?"})],
"hh6": [("C3", {"x": "Riba is in anything sold by volume or weight for the same kind, like gold, silver, wheat and dates. The amounts must be equal, and both sides must hand over at once."}, "e56.1"), ("C4", {}, "e56.0"), ("Q1", {}, "e56.1"), ("Q2", {"why": "Equal, and hand to hand."}, "e56.0"), ("M0", {}, "e56.0")],
"f_money": [("C2", {}, "e56.0"), ("M0", {}, "e56.0")],
"hh_oaths": [("C0", {"rows": [["An oath", "By Allah, one of His names or one of His attributes: ‘Wallahi’, ‘Billahi’, ‘By the might of Allah’"], ["Also an oath", "Swearing by the Qur'an"], ["Not an oath, and forbidden", "Swearing by the Prophet ﷺ, the Ka'bah, your parents or your life"]]}),
  ("C3", {"rows": [["The false oath (ghamus)", "Swearing about the past while knowing it is a lie. A major sin, with no expiation except sincere repentance"], ["The oath not meant (laghw)", "‘No, by Allah’ that slips off the tongue, or swearing about the past and being honestly wrong. Nothing is due"], ["The binding oath", "Swearing to do or not do something in the future. Breaking it requires the expiation"]]}, "h116.5"),
  ("C4", {"x": "It may be paid before or after you break the oath. Do one of the first three:", "rows": [["Food", "Feed ten people in need with what you feed your own family"], ["Clothing", "Give each of the ten enough to pray in"], ["Freedom", "Free a slave"], ["Only if you can do none of these", "Fast three days in a row"]]}, "e159.0"),
  ("C6", {"x": "'Wallahi I'll come tomorrow' is a binding oath if you meant it. If it only slipped off your tongue, nothing is due. If you break it because you forgot, nothing is due either. Don't make Allah's name a casual habit."}, "e157.3"),
  ("C7", {"x": "Abu Bakr's big brother said, 'Wallahi, I'll visit on Saturday', and he meant it. Then he chose not to go. He owes the expiation: food or clothing for ten people in need."}, "e157.2"), ("C8", {}, "e156.0"), ("C10", None),
  ("Q0", {}, "e157.2"), ("Q1", {}, "h116.5"), ("Q2", {}, "z265.0"), ("Q4", {}, "e156.0"), ("M0", {}, "h116.5")],
"fm_mahram": [("C2", {}, "e114.0"), ("C3", {"x": "Whatever blood makes forbidden, nursing makes forbidden. In the Hanbali school this needs five feeds before the child is two. Then the woman who nursed you is like your mother, and her children like your siblings."}, "h99.0"), ("C4", {}, "e114.0"),
  ("Q1", {"q": "A woman nursed a baby boy on five separate occasions before he was two. Her daughter is to him…", "why": "Five feeds within the first two years make her his foster-mother, and her daughter his foster-sister, whom he may never marry."}, "h99.0"), ("M0", {}, "e114.0")],
"fm_wife": [("C2", {}, "h90.4"), ("C3", {}, "h99.6"), ("C4", {"x": "He must house her in kindness, as people like the two of them live. Two wives may not be put in one home unless both agree. Living with his parents is a kindness she may choose."}, "h99.6"),
  ("C6", {"x": "Maintenance is on him: her food, drink, clothing and housing. Serving the home is from good companionship, and the women of the Companions, Fatimah رضي الله عنها among them, did so."}, "h92.0"),
  ("Q0", {}, "h99.6"), ("Q1", {"q": "In the Hanbali school, may a man put two wives in one home?", "a": "No, unless both of them agree", "w": ["Yes, if the home is big enough", "Yes, whenever he wants to", "No, not even if they agree"], "why": "Each has the right to a home of her own."}, "h92.5"), ("Q2", {}, "h99.6"), ("M0", {}, "h99.6")],
"fm_husband": [("C2", {"x": "She does not let into his home anyone he dislikes, and does not leave the home without his permission except for need. A good husband doesn't keep her from her parents."}, "h92.6"),
  ("Q2", {"q": "How much of his money may she spend without asking him?", "a": "What is customary", "w": ["As much as she likes", "Nothing at all", "Half of what he earns"], "why": "She guards his wealth, and beyond what is customary she asks.", "src": "Ihya' 'Ulum al-Din, Book of the Etiquette of Marriage"})],
"hh_parents": [("C4", {"rows": [["Obey them in all that is not sin"], ["Speak gently, and never say even ‘uff’"], ["Serve them"], ["Ask their permission before long travel"], ["Spend on them if they are in need: this is Wajib on a child who can"]]}, "h100.0"), ("C5", {}, "h100.0"), ("Q2", {}, "h100.0"), ("M0", {}, "h100.0")],
"fm_children": [("C2", {"x": "Say the Adhan in the baby's right ear, give a good name, shave the head and give charity. The 'Aqiqah on the seventh day is a Sunnah: two sheep for a boy and one for a girl."}, "h43.4"), ("C3", {}, "h100.0"), ("Q0", {}, "h100.2"),
  ("C6", {"x": "The mother has the first right to raise a young child, then her mother. In the Hanbali school a boy chooses between his parents at seven, and a girl goes to her father at seven. The father still pays the maintenance."}, "e147.0"), ("Q2", {}, "e147.0")],
"sr_worship": [("C3", {"x": "No. 'A'ishah رضي الله عنها was describing his ﷺ night Prayer through the whole year. Tarawih is twenty Rak'ahs, as the Companions رضي الله عنهم prayed in the time of 'Umar رضي الله عنه, and the Hanbali school holds to that."}, "h18.1")],
"qr5": [("C4", {"x": "In the Hanbali school, a person without Wudu may not touch the Qur'an. You may carry it in your sleeve or by its strap, and turn its pages with a stick, as that isn't touching it. Someone in Janabah may not recite a verse."}, "k22.22"),
  ("C5", {}, "k22.22"),
  ("Q1", {"q": "Without Wudu, may you touch the Qur'an in the Hanbali school?", "why": "With a cloth, a strap or a stick you aren't touching it."}, "k22.22"),
  ("M0", {"q": "No Wudu: may you do it? (Hanbali)", "items": [["Recite from memory", 0], ["Touch the Mushaf with your hand", 1], ["Carry the Mushaf by its strap", 0], ["Hold a page by its corner", 1]], "why": "Reciting from memory doesn't need Wudu, but touching does."}, "k22.22")],
}
