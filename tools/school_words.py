"""Whole questions in plain words for the lessons of the Shafi'i, Maliki and Hanbali schools (data/learn_s.json, learn_m.json, learn_b.json).
Run after tools/school_lessons.py. Safe to repeat.  python3 tools/school_words.py"""
import json, re, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
NAME = {"s": "Shafi'i", "m": "Maliki", "b": "Hanbali"}
R = {   # beginning of the old question: new question, answer, three wrong ones, why (or a dict by school)
"Gelatine in sweets": ("Where does the gelatine in sweets usually come from?", "From pork, or animals not slaughtered as Halal", ["From seaweed or other plants of the sea", "From cows that were slaughtered as Halal", "From the skin and the bones of fish"], "So look at the packet, or ask, before you eat them."),
"A man's 'Awrah is from": ("What must a man cover in front of other people?", "From the navel to the knee", ["From the waist to the middle of the thigh", "From the chest to the ankles", "Only his private parts"], "This is his 'Awrah, in the Prayer too."),
"In front of her brother": {"s": ("What may a woman show in front of her brother, in the Shafi'i school?", "Her hair, arms and shins", ["Nothing at all", "Only her face", "Everything"], "A mahram may see what isn't between the navel and the knee."),
  "m": ("What may a woman show in front of her brother, in the Maliki school?", "Her hair, arms and feet", ["Her back and stomach", "Her thighs", "Everything"], "In front of a mahram she covers all but the face, head, arms and feet."),
  "b": ("What may a woman show in front of her brother, in the Hanbali school?", "Her hair, neck and hands", ["Her back and stomach", "Her thighs", "Everything"], "A mahram may see what usually shows at home.")},
"A colleague of the opposite": ("A man offers a woman from work a lift home, just the two of them. May she go?", "No, they would be alone together", ["Yes, if the journey is short", "Yes, if they don't talk on the way", "Yes, if both are known to be religious"], "A man and a woman who aren't married or mahrams may not be alone together."),
"Shaking hands with a non": ("May a man shake hands with a woman who isn't his mahram?", "No, he greets her with words", ["Yes, if there is no desire", "Yes, if they wear gloves", "Yes, it is Sunnah"], "Touching isn't allowed, except for a real need, such as a doctor's."),
"Clothes so thin": ("A shirt is so thin that the skin shows through it. Does it cover the 'Awrah?", "No, it doesn't", ["Yes, if it is long", "Yes, for a man", "Yes, except in the Prayer"], "To cover means that the skin can't be seen."),
"listening to music with": ("What does the {S} school say about choosing to listen to musical instruments?", "It is Haram to play and to listen", ["It is disliked, but not a sin", "It is allowed if the words are good", "Playing is Haram, but listening isn't"], "If you hear it without choosing to, that isn't a sin."),
"Music is playing in a": ("Music is playing in the shop while you buy your food. Is that a sin for you?", "No, but don't stay to enjoy it", ["Yes, and you must repent", "Yes, unless you leave at once", "No, you may stay and enjoy it"], "Hearing it without choosing to isn't a sin. Listening to enjoy it is."),
"A nasheed with the voice": ("A group sings a nasheed in praise of the Prophet ﷺ, with their voices only. What about it?", "It is allowed", ["It is disliked, as it is singing", "It is allowed only at a wedding", "It is Haram, like music"], "Poems with good words are allowed."),
"Selling a kilo of dates": ("Somebody swaps one kilo of dates for two kilos of other dates. What is that?", "Riba, because both are dates", ["Allowed, as both hand over at once", "Riba only if one of them pays later", "Allowed, as one kind is better"], "When food of the same kind is swapped, it must be equal."),
"Selling gold for the same": ("You swap a gold ring for another gold ring of the same weight, hand to hand. Is that allowed?", "Yes, it is allowed", ["No, it is Riba", "No, it is disliked", "Only for women"], "The weight is equal, and nobody pays later."),
"Buying a lottery ticket": ("A lottery gives its profit to hospitals. May you buy a ticket?", "No, it is still gambling", ["Yes, because it is for charity", "Yes, if the prize is small", "Yes, but it is disliked"], "The Qur'an forbids gambling, whatever the money is for."),
"He swore 'Wallahi": ("Somebody says \"Wallahi, I won't buy a phone this year\", and then buys one. What does he owe?", "The Kaffarah for a broken oath", ["Nothing, they were only words", "Only to ask Allah to forgive him", "To slaughter a sheep"], "He swore by Allah about something to come, and then broke his oath."),
"Swearing by Allah about the past": {"s": ("Somebody swears by Allah that he didn't break the window, but he knows that he did. What must he do in the Shafi'i school?", "Repent, and give the Kaffarah", ["Nothing, it was a slip of the tongue", "Pay for the window, and no more", "Give the Kaffarah, and no more"], "It is a major sin. The other three schools say that it is too serious for a Kaffarah: he must truly repent."),
  "m": ("Somebody swears by Allah that he didn't break the window, but he knows that he did. How does he put that right?", "He truly repents. A Kaffarah isn't enough", ["He gives the Kaffarah for an oath", "He needn't do anything, it is over", "He swears again, and tells the truth"], "A false oath about the past is a major sin, too serious for a Kaffarah."),
  "b": ("Somebody swears by Allah that he didn't break the window, but he knows that he did. How does he put that right?", "He truly repents. A Kaffarah isn't enough", ["He gives the Kaffarah for an oath", "He needn't do anything, it is over", "He swears again, and tells the truth"], "A false oath about the past is a major sin, too serious for a Kaffarah.")},
"'I swear by my mother": ("\"I swear by my mother's life.\" What about these words?", "They are forbidden, and no oath", ["They must be kept, like any oath", "They are a good way to swear", "They count only if he breaks them"], "Swear by Allah, or say nothing."),
"She vowed:": ("A girl vowed: \"If I pass my exam, I'll fast three days.\" She passed. What now?", "She must fast the three days", ["She may choose whether to fast", "She gives a Kaffarah instead", "She owes nothing"], "When the thing happens, the vow must be kept."),
"A woman nursed a baby boy": {"s": ("A woman breastfed a baby boy five times before he was two. What is her daughter to him?", "Like a sister", ["Like a cousin", "Nothing at all", "Like a niece"], "She is his sister through milk, and he may never marry her."),
  "m": ("A woman breastfed a baby boy before he was two. What is her daughter to him?", "Like a sister", ["Like a cousin", "Nothing at all", "Like a niece"], "She is his sister through milk, and he may never marry her."),
  "b": ("A woman breastfed a baby boy five times before he was two. What is her daughter to him?", "Like a sister", ["Like a cousin", "Nothing at all", "Like a niece"], "She is his sister through milk, and he may never marry her.")},
"The Prophet ﷺ said: 'The best of you": ("Whom did the Prophet ﷺ call the best of men?", "Those who are best to their wives", ["Those who are best to their guests", "Those who are the strongest", "Those who give the most"], "Al-Tirmidhi reports it."),
"A husband tells his wife to do something sinful": ("A husband tells his wife to do something that is a sin. What does she do?", "She refuses, gently", ["She must obey him", "She obeys if he insists", "She must leave their home"], "Nobody is obeyed in what Allah forbids."),
"Your parents are poor and you can": ("Your parents are poor, and you have enough. Do you have to help them?", "Yes, it is Wajib for you", ["No, but it is a good deed", "Only if you are the eldest son", "Only if they ask you to"], "A child who is able looks after parents in need."),
"Giving one child a big gift": ("A father gives one child a big present, and the others nothing. What about that?", "It is wrong, he must be fair", ["It is allowed for the eldest", "It is allowed for sons", "It is allowed if the others don't know"], "The Prophet ﷺ told us to be fair between our children."),
"Asked why he prayed until": ("The Prophet ﷺ prayed at night until his ﷺ feet were swollen. What did he ﷺ say when people asked why?", "\"Should I not be a thankful servant?\"", ["\"My Lord has ordered me to stand.\"", "\"The Prophets before me did this.\"", "\"I hope that my Lord will forgive me.\""], "He ﷺ prayed to thank Allah."),
"Using very little water for Wudu": ("What does the Maliki school say about using only a little water in Wudu?", "It is good", ["It is disliked", "It isn't allowed", "It is Fard"], "Wasting water is disliked, even at a river."),
}
W = [(r"\ban expiation\b", "a Kaffarah"), (r"\bexpiations\b", "Kaffarahs"), (r"\bexpiation\b", "Kaffarah"), (r"\bExpiation\b", "Kaffarah"), (r"(?<!\w)'Id\b", "Eid"), (r"\bthe oath Kaffarah\b", "the Kaffarah for an oath")]
def walk(o, f):
    if isinstance(o, str): return f(o)
    if isinstance(o, list): return [walk(x, f) for x in o]
    if isinstance(o, dict): return {k: v if k in ("ref", "src", "id", "ar", "img", "art") else walk(v, f) for k, v in o.items()}
    return o
def lessons(o):
    if isinstance(o, dict):
        if "checks" in o: yield o
        else:
            for v in o.values(): yield from lessons(v)
    elif isinstance(o, list):
        for v in o: yield from lessons(v)
tot = 0
for k, name in NAME.items():
    p = f"data/learn_{k}.json"; D = json.load(open(p, encoding="utf-8")); before = json.dumps(D, ensure_ascii=False)
    for l in lessons(D):
        for c in l["checks"]:
            for a, v in R.items():
                if a in c["q"]:
                    v = v[k] if isinstance(v, dict) else v; c["q"], c["a"], c["w"], c["why"] = v[0].replace("{S}", name), v[1], list(v[2]), v[3]; tot += 1; break
            q = c["q"]; q = re.sub(r"\bin this school\b", f"in the {name} school", q); q = re.sub(r"\bIn this school\b", f"In the {name} school", q); q = re.sub(r"\b(?:does|do) (?:this|the) school (say|ask)\b", lambda m: f"does the {name} school {m[1]}", q); q = re.sub(r" here\?$", f" in the {name} school?", q); c["q"] = q
    def word(t):
        for a, b in W: t = re.sub(a, b, t)
        return t
    D = walk(D, word); after = json.dumps(D, ensure_ascii=False)
    if after != before: json.dump(D, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":") if '":"' in open(p, encoding="utf-8").read(400) else (", ", ": "))
    bad = [c["q"] for l in lessons(D) for c in l["checks"] if not c["q"].rstrip().endswith("?")]; print(k, "changed" if after != before else "as before", "| not a full question:", bad)
print(tot, "questions")
