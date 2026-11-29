/* Christianity gap-fill from the Discord exports — audit of 2026-11-29.
   Every Christianity channel and thread in the IA / Deenresponds / Averroes exports already has a card; these are the
   pieces of source text that were still missing:
   - Deenresponds #deuteronomy-33-2 (the export holds Deen's patristic quotes on the Song of Songs) → Song 5:16 card
   - Islamic Apologetics #muhammad-ﷺ-in-the-bible › Isaiah 42 (Isa 42:19, Edom vs Kedar, Ataie video) → Isaiah 42 card
   - Islamic Apologetics #trinity-refutation (two resources not yet listed) → LPT card */
(()=>{
const {cr,N,enhance}=window.B;
const SONG=cr({server:'DR',channel:'deuteronomy-33-2',id:'1368285659336282142'});
const IS42=cr({server:'IA',channel:'muhammad-ﷺ-in-the-bible › Isaiah 42',id:''},{name:'Dr. Ali Ataie, “Isaiah 42: Jesus or Prophet Muhammad ﷺ?” (YouTube)',url:'https://youtu.be/y-WI8cPkyEg'});
const LPT=cr({server:'IA',channel:'trinity-refutation',id:''});

/* Song of Songs 5: the Church Fathers themselves read the chapter as a prophecy of a person */
const songBranch=N(SONG,
 "Song of Songs 5 is just a love poem about a human lover. Reading a prophet into it is Muslim wishful thinking.",
 "Then the Church Fathers were wishful thinkers too. Ambrose, Cyril of Alexandria, Cyril of Jerusalem, Gregory of Nyssa, John Cassian and Aponius all read Song 5 as prophecy of a coming person (for them, Christ). Their verse-by-verse readings of 5:2, 5:5–6, 5:10 and 5:12 show that the Christian tradition never treated the chapter as “just a love poem”. The question is only whom it describes, and 5:16 names him.",
 "The Fathers read Song 5 prophetically",
 ["Ambrose, On Virginity 1.46: “My Beloved is white and ruddy” (Song 5:10) is Christ, “white” as the brightness of the Father and “ruddy” as born of the Virgin. He applies verses from nearly every chapter of the Song to Christ, the Church and Mary (1.40–56; 2.42–43; 3.21).",
  "Ambrose, Isaac, or the Soul 6.50–52: “I sleep, and my heart keeps watch” (5:2) and “Open to me, my sister” are the Word knocking at the soul (Fathers of the Church tr. McHugh, 2003, pp. 40–42).",
  "Aponius, Exposition of the Song of Songs 7.59 and 8.34: the “heart that is awake” (5:2) is the divine Word never sleeping in the flesh; “white and ruddy” (5:10) is the light of the world clothed in flesh.",
  "Cyril of Alexandria, fragment on Song 5:2: “I sleep” on the cross, “my heart is awake” as God harrowing Hades. Cyril of Jerusalem, Catechetical Lecture 17.9: “Your eyes are as doves” (5:12) foretells the Spirit as a dove. John Cassian, Conference 13.12: Song 5:6 and 3:1 as the Lord seeking and being sought.",
  "Gregory of Nyssa, Homilies on the Song of Songs (tr. R. A. Norris, 2013, pp. 327–455): practically the whole of chapter 5, including v. 16, is read of Christ and his bride the Church.",
  "Turn the tables: if Song 5:10–16 can prophesy a person, the description and the word maḥămaddîm in 5:16 are fair game. See the dossier and Shamāʾil comparison on this card.",
  "Honest note: the Fathers read it of Christ, not of Muḥammad ﷺ. They are cited only against the claim that the chapter can’t be prophetic. Interesting aside for the “Jesus slept” debate: Aponius and Cyril use 5:2 to say the Word stays awake while the man sleeps, the very two-subject picture answered on that card."],
 ["Ambrose, De virginitate 1.46; 3.2","Ambrose, De Isaac vel anima 6.50–52","Aponius, In Canticum Canticorum 7.59; 8.34","Cyril of Alexandria, Fragments on the Song of Songs 5:2","Cyril of Jerusalem, Catechetical Lectures 17.9","John Cassian, Conferences 13.12","Gregory of Nyssa, Homilies on the Song of Songs"],
 [],
 {quotes:[{by:'Ambrose of Milan, On Virginity 1.46',en:'He is white fittingly, for He is the brightness of the Father; and ruddy, for He was born of a Virgin.',ref:'Ambrose, De virginitate 1.46 (on Song 5:10)'}]});
enhance("Song of Songs 5:16: “Muḥammadīm”",[songBranch]);

/* Isaiah 42: the points from the IA thread not yet on the card */
enhance("Isaiah 42: the servant",[
 N(IS42,
  "The servant of Isaiah 42:1 is simply Israel, as Isaiah says elsewhere (“Israel my servant”, 41:8).",
  "Read on to 42:19: “Who is blind, but my servant? or deaf, as my messenger that I sent?” Israel is the blind and deaf servant who doesn’t listen; the servant of 42:1–4 is the opposite: he succeeds, “shall not fail nor be discouraged, till he have set judgment in the earth”. So the chapter itself distinguishes the faithful servant from failing Israel.",
  "Two servants in one chapter",
  ["Isaiah 42:19–20: Israel, the blind and deaf servant who “seest many things, but observest not”.","The servant of 42:1 brings justice (mishpat, law) to the nations, the Gentiles, beyond Israel.","Genesis 17:20: God heard Abraham’s prayer for Ishmael and promised to make him “a great nation”: a covenant promise outside the Israelite line.","The Torah description of the Prophet ﷺ as “My servant and My messenger” (ʿabdī wa rasūlī) is reported by ʿAbdullāh ibn ʿAmr from the Torah (Bukhārī 2125), matching Isaiah’s ʿebed."],
  ["Isaiah 42:1–4, 19–20","Genesis 17:20","Bukhārī 2125"]),
 N(IS42,
  "Kedar and Sela in 42:11 are just poetic place names for the desert regions around Israel. Sela is Petra in Edom.",
  "Kedar is Ishmael’s son (Genesis 25:13), the Arab tribes. Edom was Esau’s land and never belonged to Kedar, so reading Sela as Edom’s Petra breaks the pairing. Pairing Kedar with a mountain called Sela points to Ishmaelite territory, and there is a Jabal Salʿ (Sela) in Madinah, where the Prophet ﷺ established the faith.",
  "Kedar is Ishmael",
  ["Genesis 25:13: Kedar, second son of Ishmael.","Sela (salʿ) means “rock, crag”; Jabal Salʿ stands in Madinah.","The poster’s own advice in the channel: learn the argument before copying it. See also Dr. Ali Ataie’s lecture on Isaiah 42."],
  ["Isaiah 42:11","Genesis 25:13","Ali Ataie, “Isaiah 42: Jesus or Prophet Muhammad ﷺ?”"])
]);

/* LPT: resources listed in the channel */
enhance("The Logical Problem of the Trinity (LPT)",[],{p:["More resources posted in the channel: the video “Did the Early Church Fathers Believe in the Trinity?” (YouTube), and the paper “Can God Become Incarnate?” (academia.edu/37170167). Related cards: “You can't apply numbers to God”, “Who says ‘I am YHWH’?”, “Fully God and fully man?”."],src:["https://youtu.be/B0gWe46eEFY","https://www.academia.edu/37170167/Can_God_Become_Incarnate"]});
})();
