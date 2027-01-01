/* Abu Bakr and Amaya are brother and sister. When they meet, they talk: one begins, the other chooses what to say. o: how it begins; r: [reply, answer]. {me}: brother or sister. l: the land, or nothing for anywhere; go: a place to walk to together */
const PB = "peace and blessings be upon him";
export const TALK = [
{ id:"cat", o:"There's a cat asleep in the shade. I didn't want to wake it.", r:[["That was kind. Allah rewards it.", "Even for a cat? Al-hamdu lillah!"], ["Let's bring it some water.", "Good idea. There's a well close by."]] },
{ id:"love", o:"Do you know what I love most about this place?", r:[["Tell me!", "That the Prophet walked here, *."], ["Is it the animals?", "I love them too! But most of all, that he walked here, *."]] },
{ id:"sorry", o:"I was upset with you this morning. I'm sorry.", r:[["I forgive you. Salam!", "Salam! The better of two people is the one who gives Salam first."], ["I'm sorry too.", "Then let's both forget about it."]] },
{ id:"salawat", o:"Shall we say Salawat together while we walk?", r:[["Yes! Ten times.", "Then Allah will send a hundred blessings on each of us."], ["You start, and I'll join in.", "Allahumma salli 'ala Sayyidina Muhammad."]] },
{ id:"thirsty", o:"I'm thirsty. Are you?", r:[["Let's sit down and drink.", "With the right hand, and in three breaths."], ["You drink first.", "No, you first. You're my {me}!"]] },
{ id:"care", o:"Mum says we should look after each other here.", r:[["I'll always look after you.", "And I'll look after you. In sha' Allah we'll come here for real one day."], ["Then stay close to me.", "I will. We're brother and sister!"]] },
{ id:"wells", l:"madinah", o:"Guess how many wells I've found!", r:[["All of them?", "Not yet. Let's look for the rest together."], ["Show me one.", "Come on, it isn't far."]] },
{ id:"palms", l:"madinah", o:"Salman's trees all lived. Not one of them died!", r:[["Because the Prophet planted them, *.", "Yes! And all the Companions helped him."], ["Let's plant something too.", "There's a farm near the market. Let's go!"]] },
{ id:"uhud", l:"madinah", o:"I read the Hadiths on Mount Uhud. Did you?", r:[["Yes. It loves us, and we love it.", "It's my favourite mountain now."], ["Not yet. Will you come with me?", "Of course. Walk slowly, it's steep."]] },
{ id:"few", l:"badr", o:"They were so few, and the army was so big.", r:[["But Allah was with them.", "And He is with us when we are patient."], ["Were they afraid?", "Maybe a little. But they trusted Allah."]] },
{ id:"turns", l:"badr", o:"The Prophet took his turn to walk, *. Will you take turns with me?", r:[["Yes. You ride first.", "And then it's your turn. That's only fair."], ["Let's both walk!", "Then we'll both have the reward."]] },
{ id:"forgive", l:"makkah", o:"He forgave everybody. Even the people who had hurt him.", r:[["I want to forgive like that.", "Me too. Let's start with each other!"], ["That must have been hard.", "It was. That's why the reward is so big."]] },
{ id:"tawaf", l:"makkah", o:"Will you make Tawaf with me?", r:[["Yes! Keep the Ka'bah on our left.", "Seven times, and we make Du'a as we go."], ["Where do we begin?", "At the corner with the Black Stone."]] },
{ id:"hajar", l:"makkah", o:"Hajar ran here all alone, looking for water.", r:[["And Allah gave her Zamzam.", "We still drink from it today!"], ["She must have been so tired.", "She was. But she knew that Allah would not leave her."]] } ];
/* Longer talks. q: each step is what the other child says, and two things to choose from. Where the answer depends on what was chosen, there are two. src: the book it comes from. go: a place to walk to together afterwards */
export const LONG = [
{ id:"ummi", t:"Mum", src:"Bukhari 5971", q:[
 ["What could we do for Mum today?", ["Tidy up before she asks.", "Just sit with her."]],
 ["She'd love that! A man asked the Prophet who he should be kindest to, *.", ["What did he say?", "Let me guess. His mother?"]],
 ["Your mother. Then your mother again. Then your mother again!", ["Three times!", "And then?"]],
 ["Then your father.", ["Let's do something for both of them.", "I'll make the tea."]],
 ["Yes. And let's not tell them why!"] ] },
{ id:"sparrow", t:"The Little Bird", src:"Bukhari 6203", q:[
 ["I heard a story about a boy and his bird.", ["Tell me!", "Is it a sad story?"]],
 ["A little. His name was Abu 'Umayr, and his bird died.", ["I'd be sad too.", "It was only a bird."]],
 ["It wasn't small to him. So the Prophet, *, came and asked: Abu 'Umayr, what did the little bird do?", ["It rhymes in Arabic!", "Did he smile?"]],
 ["Yes! He made him smile with it.", ["I want to be like that.", "You're good at cheering me up."]],
 ["Then let's ask somebody today what made them sad."] ] },
{ id:"angry", t:"When You're Angry", src:"Bukhari 6116; Abu Dawud 4782", q:[
 ["You were cross when I won the race.", ["I wasn't!", "A little bit."]],
 ["I saw your face! A man asked the Prophet for advice, *. He said: don't get angry.", ["That's all?", "It's hard to stop."]],
 ["He asked again and again, and the answer was always the same.", ["But how do I do it?", "I'll try to remember."]],
 ["If you're standing, sit down. If it's still there, lie down.", ["Right here on the sand?", "And I can make Wudu."]],
 [["Ha! Maybe find some shade first.", "Yes! Water puts out a fire."]] ] },
{ id:"jannah", t:"One Wish", src:"Muslim 489", q:[
 ["If you could ask for one thing, what would it be?", ["A horse!", "To see the Prophet, *."]],
 [["You already have seven here! I'd ask for what Rabi'ah asked for.", "Me too. A man called Rabi'ah asked for that."], ["Who was he?", "And did he get it?"]],
 ["He used to bring water for the Prophet at night, *. One night he was told: ask.", ["What did he ask for?", "I'd love to do that."]],
 ["To be with him in Paradise. And he was told: help me with that, by making a lot of Sajdah.", ["So every Sajdah brings us closer.", "I rush my Sajdah sometimes."]],
 ["Then let's make the next one a long one."] ] },
{ id:"night", t:"Before We Sleep", src:"Bukhari 5017", q:[
 ["Do you ever feel scared at night?", ["Sometimes.", "No. Well, maybe."]],
 ["I do too. So I put my hands together and read three short Surahs.", ["Which ones?", "I know! Al-Ikhlas is one."]],
 ["Al-Ikhlas, al-Falaq and al-Nas. Then I blow into my hands, and wipe them over myself.", ["Who taught you that?", "Just once?"]],
 ["Three times. The Prophet did it every night, *.", ["I'll do it tonight.", "I know them all!"]],
 ["Then we'll both sleep well."] ] },
{ id:"anas", t:"Ten Years", src:"Bukhari 6038", q:[
 ["Somebody left the gate open. Was it you?", ["It was me. Sorry.", "It wasn't me!"]],
 [["It's all right. Thank you for telling the truth.", "Oh. Then it was me!"], ["You aren't cross?", "You're funny."]],
 ["I was going to be. Then I thought of Anas. He helped the Prophet in his house for ten years, *.", ["Did he ever make mistakes?", "Ten years is a long time."]],
 ["He was a boy, so of course he did. But he was never told off. He never even heard: why did you do that?", ["Not once?", "I want to speak like that."]],
 ["Let's both try, for one whole day."] ] },
{ id:"arrived", l:"madinah", t:"The Day He ﷺ Came", src:"Tirmidhi 3618; Bukhari 3911", go:["ayyub", "Go to the House of Abu Ayyub"], q:[
 ["Imagine you lived here on the day the Prophet arrived, *.", ["I'd run to the road.", "I'd climb a palm tree!"]],
 ["People did! They went out every morning to wait, until a man on a tower shouted that he was coming.", ["What was it like?", "I can almost hear it."]],
 ["Anas said that everything in Madinah lit up that day.", ["Where did he stay?", "I wish I had been there."]],
 ["Everybody wanted him in their house. So his camel chose the place.", ["Near the house of Abu Ayyub!", "Show me where."]],
 ["Come on, I know the way."] ] },
{ id:"neighbour", l:"madinah", t:"The People Next Door", src:"Muslim 2625", go:["market", "Go to the Market"], q:[
 ["Something smells good. Do you know what to do when we cook?", ["Eat it while it's hot!", "Share it?"]],
 [["Ha! And put in more water first.", "Yes! And put in more water first."], ["Why more water?", "That makes it soup."]],
 ["So that there's enough for the neighbours. The Prophet told Abu Dharr that, *.", ["Even if they aren't nice to us?", "I don't know our neighbours' names."]],
 [["Even then.", "Then that's the first thing to do."], ["Let's take them something.", "What would they like?"]],
 ["Dates! Everybody likes dates. The market is this way."] ] },
{ id:"boys", l:"badr", t:"Two Boys at Badr", src:"Bukhari 3141", q:[
 ["Did you know there were two boys at Badr?", ["How old were they?", "Were they fighting?"]],
 ["They were young. They stood on each side of 'Abd al-Rahman ibn 'Awf, and each of them whispered to him.", ["What did they say?", "Why did they whisper?"]],
 ["So that the other one wouldn't hear! They asked him: Uncle, which one is Abu Jahl?", ["They must have loved the Prophet so much, *.", "I'd have been afraid."]],
 ["He pointed, and they were gone, like two falcons.", ["I'm not a soldier.", "What can we do today?"]],
 ["We can love him, and learn, and stand up for what's right."] ] },
{ id:"dua", l:"badr", t:"The Night Before", src:"Muslim 1763; Qur'an 8:11", q:[
 ["Imagine sleeping here, the night before the battle.", ["I couldn't sleep.", "The sand looks soft."]],
 ["Allah sent them sleep. And He sent rain, so that the sand was firm.", ["Everybody slept?", "Rain in the desert!"]],
 ["But the Prophet prayed, *. He lifted his hands so high that his cloak fell off.", ["What did he ask for?", "Who picked it up?"]],
 ["He asked Allah to keep His promise. And Abu Bakr put the cloak back on his shoulders.", ["I want a friend like that.", "And Allah did keep His promise."]],
 [["Then be that friend for me!", "He did. So we ask Him too, and we don't give up."]] ] },
{ id:"cave", l:"makkah", t:"The First Night", src:"Bukhari 3", go:["khadijah", "Go to the House of Khadijah"], q:[
 ["See that mountain? That's where it all began.", ["The cave of Hira'!", "It's so high."]],
 ["He used to climb it to be alone with Allah, *. Then one night Jibril came, and said: Read!", ["Was he afraid?", "What did he do?"]],
 ["His heart was shaking. He went home to Khadijah, and said: cover me, cover me.", ["What did she say to him?", "She was so kind."]],
 ["She said that Allah would never let him down, because he was good to his family and helped the poor.", ["She believed in him first.", "I'll remember that when somebody is scared."]],
 ["Shall we walk to her house?"] ] },
{ id:"bilal", l:"makkah", t:"The Voice on the Roof", src:"Ibn Hisham, al-Sirah", go:["bilal", "See Where Bilal Was Tested"], q:[
 ["Look up at the Ka'bah. Who do you think stood up there?", ["On the roof?", "Was it a king?"]],
 ["It was Bilal! They used to lay him on the hot sand, with a rock on his chest.", ["And he kept saying: Ahad, Ahad!", "Why did they do that?"]],
 ["Because he said that Allah is One. Years later he came back with the Prophet, *.", ["Did he take revenge?", "And then?"]],
 ["He climbed up, and he gave the Adhan. Everybody in Makkah could hear him.", ["Allahu Akbar!", "I've got goosebumps."]],
 ["Think of him next time you hear the Adhan."] ] } ];
/* what is shown on the screen, and what is spoken */ export const show = (t, me) => t.replace(", *", " ﷺ").replace("{me}", me), said = (t, me) => t.replace("*", PB).replace("{me}", me);
