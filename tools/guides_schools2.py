"""Hajj, 'Umrah, the funeral and missed Prayers for the Shafi'i, Maliki and Hanbali schools. Every step names the place in the book it was taken from.
Run from the top folder: python3 tools/guides_schools2.py"""
import json,copy
S=json.load(open('data/schools.json')); G={g['id']:g for g in json.load(open('data/guides.json'))}
def say(g,l):
    for s in G[g]['steps']:
        for x in s.get('says',[]):
            if x['label'].startswith(l): x=copy.deepcopy(x); x['label']=x['label'].replace(', raising the hands',''); return x
    raise KeyError((g,l))
BK={'us':("'Umdat al-Salik",'t_umdat_salik'),'mn':("Minhaj al-Talibin",'t_minhaj'),'ri':("al-Risalah of Ibn Abi Zayd",'t_risala_m'),'qw':("al-Qawanin al-Fiqhiyyah",'t_qawanin'),'ak':("Mukhtasar al-Akhdari",'t_akhdari'),'um':("'Umdat al-Fiqh",'t_umda'),'ax':("Akhsar al-Mukhtasarat",'t_akhsar')}
def st(t,do,ref,rule=None,note=None,says=(),more=None,also=None):
    b,i,j=ref.split('|'); o={'t':t,'do':do,'src':BK[b][0]+(f"; {BK[also][0]}" if also else ''),'ref':f'{BK[b][1]}|{i}|{j}'}
    if rule: o['rule']=rule
    if note: o['note']=note
    if more: o['more']=more
    if says: o['says']=[say(*x) if isinstance(x,tuple) else x for x in says]
    return o
TAL=('umrah','The Talbiyah'); INT=('umrah',"Intention for 'Umrah"); STONE=('umrah','At the Black Stone'); CORN=('umrah','Between the Yemeni'); SAFA=('umrah','Climbing al-Safa'); SAF2=('umrah','On al-Safa and al-Marwah'); ENT=('umrah','Entering the masjid'); MAQ=('umrah','Walking to the Station'); PEB=('hajj','With each pebble'); ARF=('hajj',"The best Du'a"); MZD=('hajj','Remembering Allah'); HINT=('hajj','Intention for Hajj')
SEE={'label':"On seeing the Ka'bah, with raised hands",'ar':'اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَمَهَابَةً، وَزِدْ مِنْ شَرَفِهِ وَعِظَمِهِ مِمَّنْ حَجَّهُ وَاعْتَمَرَهُ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَبِرًّا، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ فَحَيِّنَا رَبَّنَا بِالسَّلَامِ','tr':"Allahumma zid hadha al-bayta tashrifan wa takriman wa ta'ziman wa mahabah, wa zid min sharafihi wa 'izamihi mimman hajjahu wa'tamarahu tashrifan wa takriman wa ta'ziman wa birra. Allahumma anta al-Salamu wa minka al-salam, fa hayyina Rabbana bi al-salam.",'en':"O Allah, give this House more honour, nobility, greatness and awe. And give those who honour it, of the people who come to it for Hajj and 'Umrah, more honour, nobility, greatness and goodness. O Allah, You are Peace and from You is peace, so greet us, our Lord, with peace."}
CND={'label':'The intention, with a condition','ar':'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ، فَإِنْ حَبَسَنِي حَابِسٌ فَمَحِلِّي حَيْثُ حَبَسْتَنِي','tr':"Allahumma inni uridu al-'umrah, fa in habasani habisun fa mahilli haythu habastani.",'en':"O Allah, I intend 'Umrah. If anything holds me back, then I leave Ihram where You hold me."}
R={k:{} for k in 'smb'}; N={'s':"The Shafi'i way",'m':'The Maliki way','b':'The Hanbali way'}
def add(m,k,title,src,steps): R[m][k]={'title':title,'sub':N[m],'src':src,'steps':steps}
U="How to perform 'Umrah"; H='How to perform Hajj'; Q='Making up missed Prayers'; W='Washing them (Ghusl)'; K='Shrouding them (Kafan)'; L='The last moments'; B='The burial'; A='After the burial'
# ---------------------------------------------------------------- Shafi'i
add('s','umrah',U,"'Umdat al-Salik",[
 st('Before the Miqat',["Bathe with the intention of the Ghusl for Ihram. If you have little water, make Wudu.","Trim your nails and moustache and remove unwanted hair.","Men take off sewn clothes and put on two clean white cloths, one round the waist and one over the shoulders. Women keep their clothes.","Put perfume on your body, not on the cloths.","Pray two Rak'ahs for Ihram, if it isn't a disliked time."],'us|50|0','Sunnah',"The Miqat is the boundary you may not pass without Ihram. Passing it means a sacrifice, unless you go back."),
 st('Intention and Talbiyah',["Intend 'Umrah in your heart. That intention is what puts you in Ihram.","It is recommended to say it too, and then to say the Talbiyah.","Say the Talbiyah often: going up, going down, meeting people and after Prayers. Don't say it during Tawaf or Sa'y."],'us|50|3',"Pillar: the intention","Men raise their voices. Women say it quietly.",[INT,TAL]),
 st('While in Ihram',["Men wear nothing sewn and don't cover the head.","Women leave the face uncovered. They may hang a cloth in front of it that doesn't touch it.","Everyone: no perfume, no oil on the hair or beard, no cutting hair or nails, no hunting, no marriage contract, and nothing between husband and wife."],'us|50|6','Fard to avoid',"For perfume, clothes, or three hairs or nails, choose one: a sheep, three Sa's of food for six people in need, or three days of fasting."),
 st("Entering, and seeing the Ka'bah",["Bathe before you enter Makkah if you can.","When you see the Ka'bah, raise your hands and make this Du'a. Then ask for what you want.","Go to the Black Stone without pushing anyone."],'us|51|1','Sunnah',None,[ENT,SEE]),
 st("Tawaf: seven rounds of the Ka'bah",["You need Wudu, clean clothes and a covered 'Awrah for the whole Tawaf.","Men uncover the right shoulder.","Start at the Black Stone with your whole body passing it. Kiss it if you can. If not, touch it and kiss your hand. If not, point to it.","Keep the Ka'bah on your left and walk outside the Hijr, seven full rounds.","Men walk fast with short steps in the first three rounds.","Touch the Yemeni corner with your hand each time. Don't kiss it."],'us|51|3','Pillar',"If you aren't sure how many rounds you have done, take the lower number.",[STONE,CORN]),
 st("Two Rak'ahs after Tawaf",["Cover your shoulder again.","Pray two Rak'ahs behind the Station of Ibrahim عليه السلام: al-Kafirun in the first and al-Ikhlas in the second.","Make Du'a, then touch the Black Stone again if you can."],'us|51|21','Sunnah',None,[MAQ]),
 st("Sa'y between al-Safa and al-Marwah",["Start at al-Safa. Face the Ka'bah, say the words below three times and make Du'a in between.","Walk to al-Marwah. Men run between the green markers.","Do the same on al-Marwah. That is one. Going back is two. The seventh ends at al-Marwah.","Cover the whole distance each time."],'us|51|23','Pillar',"Wudu is recommended for Sa'y, but it isn't a condition.",[SAFA,SAF2]),
 st('Shave or trim',["Men: shaving the whole head is best. The least is three hairs, shaved or cut.","Women trim a fingertip's length from all the hair.","Your 'Umrah is complete and you leave Ihram."],'us|52|14','Pillar',"In this school 'Umrah has four pillars: Ihram, Tawaf, Sa'y and shaving or trimming.")])
add('s','hajj',H,"'Umdat al-Salik and Minhaj al-Talibin",[
 st('Know the three ways',["Ifrad: Hajj first, then 'Umrah. This is the best in the Shafi'i school.","Tamattu': 'Umrah in the months of Hajj, then Hajj from Makkah. Most people from far away do this.","Qiran: both in one Ihram.","Tamattu' and Qiran need a sacrifice."],'mn|36|7',None,"Hajj has five pillars: Ihram, standing at 'Arafah, Tawaf, Sa'y and shaving or trimming. Hajj isn't complete without them."),
 st("Your 'Umrah",["For Tamattu', perform 'Umrah as in the 'Umrah guide. Then stay in Makkah out of Ihram.","For Ifrad, make the Tawaf of arrival, and stay in Ihram. You may do the Sa'y of Hajj straight after it."],'us|48|14',None),
 st("8th Dhu al-Hijjah: Ihram, then Mina",["Enter Ihram for Hajj in Makkah: bathe, intend it and say the Talbiyah.","Go to Mina. Pray Zuhr, 'Asr, Maghrib, 'Isha' and Fajr there."],'us|52|0','Ihram is a pillar. The night at Mina is Sunnah.',None,[HINT,TAL]),
 st("9th: the day of 'Arafah",["Leave after sunrise. After midday pray Zuhr and 'Asr together.","Be inside 'Arafah at any time from midday until dawn on the 10th, even for a moment.","Face the Qiblah and make Du'a with your whole heart until sunset."],'us|52|3','Pillar',"The best place is by the large rocks at the foot of the mountain. Climbing the mountain has no extra reward.",[ARF,TAL]),
 st("Night of the 10th: Muzdalifah",["Leave calmly after sunset. Delay Maghrib and pray it with 'Isha' at Muzdalifah.","Spend the night there. Pick up seven pebbles, about the size of a bean.","Pray Fajr early. Stand at al-Mash'ar al-Haram in Du'a until it is bright, then leave before sunrise."],'us|52|8','Wajib: the night',None,[MZD,TAL]),
 st('10th: stoning, sacrifice, shaving',["Throw seven pebbles at Jamrat al-'Aqabah, one at a time, with a Takbir each time. Stop the Talbiyah when you begin.","Slaughter your sacrifice.","Shave or trim."],'us|52|12','Stoning is Wajib. Shaving is a pillar.',"This order is Sunnah. If you change it, there is nothing to pay.",[PEB]),
 st("Tawaf al-Ifadah and Sa'y",["Go to Makkah and make seven rounds, then two Rak'ahs.","Then do Sa'y, unless you did it after the Tawaf of arrival."],'us|52|18','Pillars',"After two of these three (stoning, shaving, Tawaf), everything is allowed again except what is between husband and wife. After the third, that is too."),
 st("11th, 12th and 13th: the three Jamarat",["Spend the nights at Mina.","Each day after midday throw seven pebbles at each Jamrah: the first, the middle, then al-'Aqabah. The order is a must.","After the first and the second, move aside, face the Qiblah and make a long Du'a. Don't stop after the last.","You may leave on the 12th before sunset. If the sun sets while you are at Mina, stay and stone on the 13th."],'us|52|24','Wajib',None,[PEB]),
 st('The farewell Tawaf',["Make a last Tawaf and its two Rak'ahs just before you leave Makkah.","A woman in Hayd is excused."],'us|53|0','Wajib',"Afterwards it is recommended to visit the Prophet ﷺ in Madinah. ('Umdat al-Salik)")])
add('s','jlast',L,"'Umdat al-Salik",[
 st('Turn them gently to the Qiblah',["Lay them on the right side. If that is hard, the left side, and if not, on the back.","Speak to them of the mercy of Allah."],'us|35|2','Recommended'),
 st('Say the Shahadah near them',["Say it softly so that they hear it. Don't press them, and don't tell them to say it.","When they have said it, leave them, unless they speak of something else."],'us|35|2','Recommended',None,[('jlast','Say it softly')]),
 st('When they have passed away',["The gentlest close relative closes the eyes, ties the jaw and softens the joints.","Cover them with a light cloth and put something heavy on the stomach."],'us|35|2','Recommended',None,[('jlast','While closing'),('jlast','When you hear')]),
 st("Don't delay",["Pay their debts, or ask for them to be forgiven, and carry out the will.","Then begin the washing and the burial.","If they died suddenly, wait until you are sure."],'us|35|3','Recommended')])
add('s','jwash',W,"'Umdat al-Salik",[
 st('Who washes',["Men wash a man, and his father, grandfather or son comes first. Women of the family wash a woman.","A husband may wash his wife, and a wife her husband.","Choose someone trustworthy. Only the washer and a helper stay."],'us|36|0','Fard on the community'),
 st('Cover them',["Keep them covered the whole time, and burn incense from beginning to end.","Nobody looks at the 'Awrah or touches it without a cloth."],'us|36|1','Fard: covering',"Cold water is better, unless warm water is needed."),
 st('Clean them',["Press the stomach gently.","With a cloth round your hand, wash the private parts."],'us|36|3','Sunnah'),
 st('Give them Wudu',["Give them Wudu, and then intend the Ghusl."],'us|36|3','Sunnah'),
 st('Wash them three times',["Wash the head, the beard and then the body with water and lote leaves, three times.","Pass your hand over the stomach each time.","If they aren't clean yet, go on to five or seven.","Put a little camphor in the water, above all in the last wash."],'us|36|3','Fard: once over the whole body'),
 st('Dry them',["Dry them with a cloth.","If anything comes out afterwards, wash only that place."],'us|36|4','Sunnah')])
add('s','jkafan',K,"'Umdat al-Salik",[
 st('What you need',["A man has three white sheets, each covering the whole body, with no shirt or turban. Adding them is allowed.","A woman has five: a waist wrap, a head covering, a shirt and two sheets.","No silk for a man."],'us|37|0','Sunnah',"The least is what covers the 'Awrah."),
 st('Scent the cloths',["Pass incense over them and sprinkle perfume and camphor."],'us|37|1','Sunnah'),
 st('Perfume the body',["Put cotton with perfume on the places of Sujud and the openings of the body."],'us|37|1','Sunnah',"Someone who died in Ihram has no perfume and no sewn cloth. A man's head and a woman's face stay uncovered."),
 st('Wrap them',["Lay them on the sheets and fold each one over the body."],'us|37|0')])
add('s','jbury',B,"'Umdat al-Salik",[
 st('The grave',["Make it wide, and as deep as a man standing with his arm raised.","A niche on the Qiblah side (Lahd) is better. In soft ground a trench is dug instead."],'us|39|2','Fard on the community'),
 st('Lowering them',["Men lower them, an odd number, with a cloth held over the grave.","Bring them in head first from the foot end of the grave."],'us|39|3','Sunnah',None,[('jbury','The one placing')]),
 st('Laying them down',["Lay them on the right side with the cheek on the earth. They must face the Qiblah.","Close the niche with unbaked bricks."],'us|39|3','Fard: facing the Qiblah'),
 st('Putting soil on the grave',["Everyone near puts in three handfuls, then the rest is filled in.","Raise it about a hand span. Flat is better than a hump. Sprinkle water over it."],'us|39|3','Sunnah',"Building on it and plastering it are disliked.",[('jbury','With the first'),('jbury','With the second'),('jbury','With the third')]),
 st('Stay a while',["Stay for a time. Remind them of the Shahadah (Talqin), make Du'a and ask Allah to forgive them."],'us|39|3','Sunnah',None,[('jbury','The Prophet ﷺ would stand')])])
add('s','jafter',A,"'Umdat al-Salik",[
 st('Comfort the family',["Comfort them within about three days of the burial. If you were away, do it when you come back."],'us|40|0','Recommended',None,[('jafter','To the family')]),
 st('Bring them food',["Neighbours and distant relatives cook enough for a day and a night, and encourage them to eat.","The family themselves shouldn't have to cook for guests."],'us|40|2','Recommended'),
 st('Settle what they owed',["Pay their debts and carry out the will as soon as you can."],'us|35|3','Fard: debts'),
 st('Visit the grave',["It is recommended for men and disliked for women.","Stand as near as you would in life. Greet them, read some Qur'an and ask Allah to forgive them."],'us|39|3','Recommended for men',"Visiting the Prophet ﷺ is recommended after Hajj for everybody.",[('jafter','On reaching')])])
add('s','qada',Q,"'Umdat al-Salik",[
 st('What must be made up',["Every missed Fard Prayer.","Witr is Sunnah in this school, so you don't owe it."],'us|15|13','Fard'),
 st('When you can pray them',["At any time of day or night. The disliked times don't apply to missed Prayers."],'us|28|6','Allowed'),
 st('The order',["Praying them in order, and before the Prayer of the time, is recommended.","If the time of the present Prayer is running out, pray that one first."],'us|15|13','Recommended'),
 st("If you don't know which one you missed",["Pray all five, and intend the missed Prayer in each one."],'us|15|16','Fard'),
 st('Aloud or quietly',["Go by the time when you make it up: aloud at night, quietly in the day. Fajr is always aloud."],'us|20|34','Sunnah'),
 st('Make a plan you can keep',["Pray one missed Prayer with each Prayer of the day.","Count them on the Missed Prayers page."],'us|15|13',None)])
# ---------------------------------------------------------------- Maliki
add('m','umrah',U,"al-Risalah and al-Qawanin al-Fiqhiyyah",[
 st('Before the Miqat',["Bathe, even if you are in Hayd or Nifas.","Men take off sewn clothes and wear a waist cloth, a shoulder cloth and sandals. Women keep their clothes.","Don't put on perfume whose scent stays, before or after the bath.","Pray two Rak'ahs or more. Entering Ihram after a Fard Prayer is fine too."],'qw|87|0','Sunnah',"In this school 'Umrah is a strong Sunnah once in a lifetime."),
 st('Intention and Talbiyah',["Intend 'Umrah and say the Talbiyah as you set off.","Say it after Prayers, on high places and when you meet people. There is no need to say it without stopping.","Stop saying it when you enter the Haram."],'qw|87|0',"Pillar: Ihram with its intention","Men raise their voices without shouting. Women say it quietly.",[INT,TAL]),
 st('While in Ihram',["Men wear nothing sewn and cover neither the head nor the face.","Women leave the face and hands uncovered. They may wear Khuffs.","Everyone: no perfume, no cutting hair or nails, no hunting, and nothing between husband and wife."],'ri|28|2','Fard to avoid',"If you must shave or cover your head, choose one: three days of fasting, two Mudds each for six people in need, or a sheep."),
 st("Entering al-Masjid al-Haram",["Go in through the gate of Bani Shaybah if you can.","Raise your hands when you first see the Ka'bah.","Go straight to the Black Stone."],'qw|87|2','Recommended',None,[ENT]),
 st("Tawaf: seven rounds of the Ka'bah",["You need Wudu and a covered 'Awrah.","Kiss the Black Stone if you can. If not, touch it with your hand and put your hand on your mouth without kissing it. Say the Takbir each time you pass.","Keep the Ka'bah on your left and stay outside the Hijr. Do seven full rounds without a break.","Men walk fast in the first three.","Touch the Yemeni corner with your hand."],'ri|28|1','Pillar',None,[STONE,CORN]),
 st("Two Rak'ahs after Tawaf",["Pray two Rak'ahs at the Station of Ibrahim عليه السلام.","Then touch the Black Stone again if you can."],'ri|28|1','Strong Sunnah',"Leaving them out needs a sacrifice, al-Qawanin says.",[MAQ]),
 st("Sa'y between al-Safa and al-Marwah",["Stand on al-Safa and make Du'a. Walk to al-Marwah and make Du'a there too.","Men go fast in the bottom of the valley, between the green markers.","Seven in all: you stand four times on al-Safa and four times on al-Marwah, and end at al-Marwah."],'ri|28|1','Pillar',None,[SAFA,SAF2]),
 st('Shave or trim',["Men: shaving is better. If you trim, cut from all the hair, close to the roots.","Women trim. They don't shave.","Your 'Umrah is complete and you leave Ihram."],'ri|28|2','Wajib')])
add('m','hajj',H,"al-Risalah and al-Qawanin al-Fiqhiyyah",[
 st('Know the three ways',["Ifrad: Hajj on its own. This is the best in the Maliki school.","Tamattu': 'Umrah in the months of Hajj, leave Ihram, then Hajj in the same year.","Qiran: both in one Ihram.","Tamattu' and Qiran need a sacrifice, for anyone who doesn't live in Makkah."],'ri|28|3',None,"Hajj has four pillars: Ihram with its intention, standing at 'Arafah, Tawaf al-Ifadah and Sa'y. Hajj isn't complete without them."),
 st('Arriving in Makkah',["For Ifrad, make the Tawaf of arrival and the Sa'y, and stay in Ihram.","For Tamattu', perform 'Umrah as in the 'Umrah guide, then wait out of Ihram."],'ri|28|1','The Tawaf of arrival is Wajib'),
 st("8th Dhu al-Hijjah: Mina",["If you did Tamattu', enter Ihram for Hajj in Makkah.","Go to Mina and pray Zuhr, 'Asr, Maghrib, 'Isha' and Fajr there."],'ri|28|1','Recommended',None,[HINT,TAL]),
 st("9th: the day of 'Arafah",["Leave after sunrise. Stop the Talbiyah at midday, when you go to the Prayer.","Pray Zuhr and 'Asr together with the imam.","Stand in Du'a and Dhikr until the sun has set.","Don't leave before sunset."],'ri|28|1','Pillar',"In this school part of the night must be spent at 'Arafah. Whoever leaves before sunset must come back that night, or the Hajj is lost. (al-Qawanin al-Fiqhiyyah)",[ARF]),
 st("Night of the 10th: Muzdalifah",["Leave after sunset. Pray Maghrib and 'Isha' together at Muzdalifah.","Spend the night there and pray Fajr early.","Stand at al-Mash'ar al-Haram in Du'a until it is bright. Leave before sunrise."],'qw|87|3','Wajib',None,[MZD]),
 st('10th: stoning, sacrifice, shaving',["Throw seven small pebbles at Jamrat al-'Aqabah, with a Takbir for each.","Slaughter your sacrifice if you have one.","Then shave or trim."],'ri|28|1','Wajib',"Slaughtering first, or shaving before the sacrifice, needs nothing. Shaving before the stoning needs a Fidyah. (al-Qawanin al-Fiqhiyyah)",[PEB]),
 st('Tawaf al-Ifadah',["Go to the Ka'bah, make seven rounds and pray two Rak'ahs.","If you haven't done the Sa'y of Hajj yet, do it now."],'ri|28|2','Pillar'),
 st("The days of Mina",["Stay at Mina for three days.","Each day after midday throw seven pebbles at each Jamrah: first the one nearest Mina, then the other two, with a Takbir for each pebble.","Stand in Du'a after the first and the second, not after the last.","You may leave after two days."],'ri|28|2','Wajib',None,[PEB]),
 st('The farewell Tawaf',["Make a last Tawaf and two Rak'ahs when you leave Makkah.","A woman in Hayd who has done Tawaf al-Ifadah leaves without it."],'qw|87|4','Recommended')])
add('m','jlast',L,"al-Risalah",[
 st('Turn them gently to the Qiblah',["Turn them to face the Qiblah.","It is good if they, and what is on them, are clean."],'ri|20|0','Recommended'),
 st('Say the Shahadah near them',["Say 'La ilaha illa Allah' softly near them."],'ri|20|0','Recommended',"Some scholars allowed reading Ya-Sin near them. It was not the practice Imam Malik رحمه الله knew.",[('jlast','Say it softly')]),
 st('When they have passed away',["Close the eyes.","Tears are fine. Patience is more beautiful, for whoever is able. Wailing is forbidden."],'ri|20|0','Recommended',None,[('jlast','While closing'),('jlast','When you hear')])])
add('m','jwash',W,"al-Risalah",[
 st('Who washes',["Men wash a man, and women wash a woman.","A husband may wash his wife, and a wife her husband, even when others are there."],'ri|20|0','Fard on the community'),
 st('Cover them',["Keep the 'Awrah covered.","Don't cut the nails and don't shave any hair."],'ri|20|0','Fard: covering'),
 st('Clean them',["Press the stomach gently."],'ri|20|0','Recommended'),
 st('Give them Wudu',["Giving them the Wudu of Prayer is good. It isn't a must."],'ri|20|0','Recommended'),
 st('Wash them',["There is no fixed number. Wash until they are clean, an odd number of times, with water and lote leaves.","Turning them from side to side is better than sitting them up.","Put camphor in the last wash."],'ri|20|0','Recommended: an odd number')])
add('m','jkafan',K,"al-Risalah",[
 st('What you need',["An odd number of cloths: three, five or seven.","A waist wrap, a shirt and a turban count towards the number, and using them is fine."],'ri|20|1','Recommended',"The Prophet ﷺ was wrapped in three white cloths."),
 st('Perfume them',["Put perfume between the cloths, on the body and on the places of Sujud."],'ri|20|1','Recommended'),
 st('Wrap them',["Lay them on the cloths and wrap each one round the body."],'ri|20|1')])
add('m','jbury',B,"al-Risalah and al-Qawanin al-Fiqhiyyah",[
 st('Carrying them',["Walk with them. In this school walking in front is better.","No incense burner follows them."],'ri|20|1','Recommended'),
 st('The grave',["A niche on the Qiblah side (Lahd) is better than a trench, if the ground allows it.","It is recommended not to dig it very deep."],'qw|63|0','Recommended'),
 st('Laying them down',["Lay them on the right side, facing the Qiblah.","Close the niche with unbaked bricks and make Du'a that Allah keeps them firm."],'ri|20|1','Recommended',None,[('jbury','The one placing')]),
 st('Shaping it',["Raise it no more than a hand span.","Building over it and plastering it are disliked."],'qw|63|0','Sunnah')])
add('m','jafter',A,"al-Qawanin al-Fiqhiyyah",[
 st('Comfort the family',["Comfort them, make Du'a for them and for the one who has died, and encourage them to be patient."],'qw|63|0','Recommended',None,[('jafter','To the family')]),
 st('Bring them food',["Cook for the family."],'qw|63|0','Recommended'),
 st('Respect the graves',["Don't walk on a grave that can be seen."],'qw|63|0','Know this',None,[('jafter','On reaching')])])
add('m','qada',Q,"Mukhtasar al-Akhdari",[
 st('What must be made up',["Every missed Fard Prayer. It isn't allowed to put them off carelessly.","Witr is Sunnah in this school, so you don't owe it."],'ak|13|0','Fard'),
 st('How many each day',["Whoever prays five days' worth every day is not careless."],'ak|13|0','Know this'),
 st('When you can pray them',["At any time of day or night."],'ak|13|3','Allowed'),
 st('The order',["If you owe four Prayers or fewer, pray them before the Prayer of the time, even if its time goes out.","If you owe more, the order with the present Prayer isn't a must."],'ak|13|2','Wajib when you remember'),
 st('Travel Prayers',["Make each one up as you missed it: shortened if you missed it on a journey, in full if you missed it at home."],'ak|13|1','Fard'),
 st('Leave extra Prayers for now',["While you owe Prayers, leave Nafl, Duha and Tarawih.","Keep Shaf' and Witr, the two Rak'ahs of Fajr, the two Eids, and the Prayers for an eclipse and for rain."],'ak|13|3','Fard'),
 st("If you don't know how many",["Pray until you have no doubt left."],'ak|13|4','Fard',"People who missed the same Prayer may make it up together in Jama'ah.")])
# ---------------------------------------------------------------- Hanbali
add('b','umrah',U,"'Umdat al-Fiqh and Akhsar al-Mukhtasarat",[
 st('Before the Miqat',["Bathe, clean yourself and put perfume on your body.","Men take off sewn clothes and put on two clean white cloths. Women keep their clothes.","Pray two Rak'ahs."],'um|45|0','Recommended',"In this school 'Umrah is Fard once in a lifetime."),
 st('Intention and Talbiyah',["Intend Ihram after the two Rak'ahs. Saying it is recommended.","Add the condition below. If illness or anything else stops you, you may leave Ihram with nothing to pay.","Then say the Talbiyah often: going up or down, after Prayers and when you meet people."],'um|45|0',"Pillar: Ihram","Men raise their voices. Women say it quietly.",[CND,TAL]),
 st('While in Ihram',["Men wear nothing sewn and don't cover the head. The ears are part of the head.","Women leave the face uncovered.","Everyone: no perfume, no cutting hair or nails, no hunting, no marriage contract, and nothing between husband and wife."],'um|46|0','Fard to avoid',"For hair, nails, clothes or perfume, choose one: three days of fasting, food for six people in need, or a sheep. If you forgot, there is nothing for clothes and perfume."),
 st("Entering, and seeing the Ka'bah",["Go in through the gate of Bani Shaybah if you can.","When you see the Ka'bah, raise your hands, say the Takbir, praise Allah and make Du'a."],'um|48|0','Recommended',None,[ENT]),
 st("Tawaf: seven rounds of the Ka'bah",["Men uncover the right shoulder.","Start at the Black Stone. Touch it and kiss it if you can.","Keep the Ka'bah on your left for seven rounds. Men walk fast in the first three.","Each time you pass the Yemeni corner and the Black Stone, touch them and say the Takbir."],'um|48|0','Pillar',None,[STONE,CORN]),
 st("Two Rak'ahs after Tawaf",["Pray two Rak'ahs behind the Station of Ibrahim عليه السلام.","Go back and touch the Black Stone."],'um|48|0','Sunnah',None,[MAQ]),
 st("Sa'y between al-Safa and al-Marwah",["Climb al-Safa, say the Takbir and 'La ilaha illa Allah', and make Du'a.","Walk to the first green marker, run to the second, then walk to al-Marwah.","Going is one and coming back is two. Begin at al-Safa and end the seventh at al-Marwah.","A woman doesn't run, in Tawaf or in Sa'y."],'um|48|0','Pillar',None,[SAFA,SAF2]),
 st('Shave or trim',["Men trim from all the hair, or shave.","Women trim a fingertip's length.","Your 'Umrah is complete and you leave Ihram."],'ax|41|5','Wajib')])
add('b','hajj',H,"'Umdat al-Fiqh and Akhsar al-Mukhtasarat",[
 st('Know the three ways',["Tamattu': 'Umrah in the months of Hajj, then Hajj. This is the best in the Hanbali school, and this guide follows it.","Ifrad: Hajj on its own.","Qiran: both in one Ihram.","Tamattu' and Qiran need a sacrifice."],'um|45|1',None,"Hajj has four pillars: Ihram, standing at 'Arafah, Tawaf and Sa'y. Hajj isn't complete without them. (Akhsar al-Mukhtasarat)"),
 st("Your 'Umrah",["Perform 'Umrah as in the 'Umrah guide.","Then stay in Makkah out of Ihram."],'um|48|0'),
 st("8th Dhu al-Hijjah: Ihram, then Mina",["Enter Ihram for Hajj in Makkah.","Spend the night at Mina, and leave for 'Arafah after sunrise."],'ax|41|0','Ihram is a pillar. The night at Mina is Sunnah.',None,[HINT,TAL]),
 st("9th: the day of 'Arafah",["Pray Zuhr and 'Asr together in the time of Zuhr.","All of 'Arafah is a place to stand, except the valley of 'Uranah.","Make Du'a until sunset. If you came in the day, staying until sunset is Wajib."],'um|49|0','Pillar',"In this school the time begins at dawn on the 9th and ends at dawn on the 10th. (Akhsar al-Mukhtasarat)",[ARF,TAL]),
 st("Night of the 10th: Muzdalifah",["Leave calmly after sunset. Pray Maghrib and 'Isha' together at Muzdalifah.","Stay there until after the middle of the night at least.","Pray Fajr early and stand at al-Mash'ar al-Haram in Du'a until it is bright. Leave before sunrise.","Pick up 70 pebbles, a little bigger than a chickpea."],'ax|41|1','Wajib',None,[MZD,TAL]),
 st('10th: stoning, sacrifice, shaving',["Throw seven pebbles at Jamrat al-'Aqabah, with a Takbir for each and your hand raised. Stop the Talbiyah when you begin.","Slaughter your sacrifice.","Shave, or trim from all the hair. Women trim a fingertip's length."],'um|49|0','Wajib',"Now everything is allowed again except what is between husband and wife.",[PEB]),
 st("Tawaf al-Ziyarah and Sa'y",["Go to Makkah and make seven rounds.","Then do Sa'y for your Hajj.","Drink Zamzam and make Du'a.","After this everything is allowed again."],'ax|41|1','Pillars'),
 st("11th, 12th and 13th: the three Jamarat",["Spend the nights at Mina.","Each day after midday throw seven pebbles at each Jamrah in order: the first, the middle, then al-'Aqabah.","Stop for Du'a after the first and the second, not after the last.","You may leave on the 12th before sunset. If the sun sets while you are at Mina, stay and stone the next day."],'um|50|0','Wajib',None,[PEB]),
 st('The farewell Tawaf',["Make a last Tawaf when everything else is done, so that the Ka'bah is the last thing you visit.","Stand between the Black Stone and the door and make Du'a.","A woman in Hayd or Nifas is excused. She makes Du'a at the door of the Masjid."],'um|50|2','Wajib',"Visiting the grave of the Prophet ﷺ and those of his two Companions رضي الله عنهما is recommended after Hajj. ('Umdat al-Fiqh)")])
add('b','jlast',L,"Akhsar al-Mukhtasarat and 'Umdat al-Fiqh",[
 st('Look after them',["Wet the throat with a little water, and the lips.","Turn them to face the Qiblah."],'ax|26|0','Sunnah'),
 st('Say the Shahadah near them',["Say it once, and no more than three times. Say it again gently only if they speak of something else."],'ax|26|0','Sunnah',None,[('jlast','Say it softly')]),
 st("Read Qur'an near them",["Read al-Fatihah and Ya-Sin."],'ax|26|0','Sunnah'),
 st('When they have passed away',["Close the eyes, tie the jaw and soften the joints.","Take off the clothes, cover them with a cloth and put a weight on the stomach.","Hurry with the funeral. Pay the debts and carry out the will."],'ax|26|0','Sunnah',None,[('jlast','While closing'),('jlast','When you hear')])])
add('b','jwash',W,"'Umdat al-Fiqh",[
 st('Who washes',["The person they chose in their will comes first. Then for a man, his father, grandfather and nearest relatives. For a woman, her mother, grandmother and nearest women.","A husband may wash his wife, and a wife her husband."],'um|26|1','Fard on the community'),
 st('Cover and clean them',["Cover the 'Awrah.","Press the stomach gently. With a cloth round your hand, wash the private parts."],'um|26|0','Fard: covering'),
 st('Give them Wudu',["Give them Wudu, then wash the head and beard with water and lote leaves."],'um|26|0','Sunnah'),
 st('Wash them three times',["Wash the right side, then the left. Do it three times, passing your hand over the stomach each time.","If they aren't clean yet, go on to five or seven."],'um|26|0','Fard: once over the whole body',"If something comes out, wash it away and give them Wudu again."),
 st('Dry and perfume them',["Dry them with a cloth.","Put perfume on the places of Sujud and the folds of the body.","A long moustache or long nails may be trimmed. Don't comb the hair.","A woman's hair is made into three plaits and laid behind her."],'um|26|0','Sunnah')])
add('b','jkafan',K,"'Umdat al-Fiqh",[
 st('What you need',["A man has three white cloths, with no shirt or turban. A shirt, a waist wrap and one sheet are fine too.","A woman has five: a dress, a head covering, a waist wrap and two sheets."],'um|26|0','Sunnah'),
 st('Scent the cloths',["Pass incense over them."],'um|26|0','Sunnah'),
 st('Wrap them',["Lay them on the cloths and wrap each one round the body."],'um|26|0',None,"Someone who died in Ihram has no perfume and no sewn cloth, and the head stays uncovered.")])
add('b','jbury',B,"Akhsar al-Mukhtasarat and 'Umdat al-Fiqh",[
 st('Carrying them',["Carry the bier by its four corners and walk briskly. Those on foot walk in front.","Sitting down before it has been lowered is disliked if there is no need."],'ax|28|2','Sunnah'),
 st('The grave',["A niche on the Qiblah side (Lahd) is Sunnah.","Don't put baked bricks, wood or anything touched by fire in the grave."],'um|26|9','Sunnah'),
 st('Laying them down',["Lay them on the right side. They must face the Qiblah.","Stand unbaked bricks against the niche, as was done for the Prophet ﷺ."],'ax|28|2','Wajib: facing the Qiblah',None,[('jbury','The one placing')]),
 st('Respect the grave',["Building on it, plastering it, writing on it, walking on it and sitting on it are disliked."],'ax|28|2','Know this'),
 st("Make Du'a for them",["Any good deed you do and give to a Muslim who has died will help them."],'um|26|12','Recommended',None,[('jbury','The Prophet ﷺ would stand')])])
add('b','jafter',A,"'Umdat al-Fiqh and Akhsar al-Mukhtasarat",[
 st('Comfort the family',["Comfort them. Crying is fine, as long as there is no wailing."],'um|26|10','Recommended',None,[('jafter','To the family')]),
 st('Send them reward',["Do something good and give its reward to them. It helps them."],'um|26|12','Know this'),
 st('Visit the grave',["It is Sunnah for men. Greet them, read some Qur'an and make Du'a."],'ax|28|3','Sunnah for men',None,[('jafter','On reaching')])])
add('b','qada',Q,"Akhsar al-Mukhtasarat",[
 st('What must be made up',["Every missed Fard Prayer, without delay.","Witr is Sunnah in this school, so you don't owe it."],'ax|15|1','Fard'),
 st('The order',["Make them up in the order you missed them, however many there are.","The order drops if you forget, or if the time of the present Prayer is running out."],'ax|15|1','Wajib'),
 st('How much each day',["Keep going without a break, as long as it doesn't harm you or the work you live from."],'ax|15|1','Wajib'),
 st('Adhan and Iqamah',["If you make up several together, give the Adhan for the first and an Iqamah for each."],'ax|14|2','Sunnah'),
 st('Make a plan you can keep',["Pray some with every Prayer of the day, and count them on the Missed Prayers page."],'ax|15|1')])
for k in R['s']: S[k]={m:R[m][k] for m in 'smb'}
json.dump(S,open('data/schools.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
# every place named must exist
import re,sys
F={'t_umdat_salik':'umdat_salik','t_minhaj':'minhaj','t_risala_m':'risala_maliki','t_qawanin':'qawanin','t_akhdari':'akhdari','t_umda':'umda','t_akhsar':'akhsar'}
def T(f):
    d=json.load(open(f'data/texts/{f}.json')); q=d['sections']
    if d.get('split') and 'p' not in q[0]:
        o=[]
        for i in range(0,len(q),d['split']): o+=json.load(open(f'data/texts/{f}/{i//d["split"]}.json'))
        q=o
    return q
C={}; n=0
for m in 'smb':
    for k,g in R[m].items():
        for s in g['steps']:
            b,i,j=s['ref'].split('|'); C.setdefault(b,T(F[b])); assert int(j)<len(C[b][int(i)]['p']),(m,k,s['ref']); n+=1
print('steps',n,'places all found')
