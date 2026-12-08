/* Muhammad's descent from Ishmael: the Jurhum / Yemen attack, "Ishmael learned Arabic",
   Gen 21:21's Egyptian wife, gaps beyond ʿAdnān, "Ishmaelite = trader", and the pre-Islamic
   Jewish & Christian witnesses that the Arabs are Ishmaelites (Jubilees 20:13, Josephus,
   Origen, Sozomen). Sources: Deen Responds, Islamic Apologetics and Averroes 1/2 Discord
   servers; primary texts checked 2026-12-08 (sunnah.com, pseudepigrapha.com / Charles 1913,
   Project Gutenberg Whiston, newadvent.org NPNF). */
(()=>{
const {cr,N,card}=window.B;
const DR =cr('Deen Responds Discord (IsaiW, Seb, Azhaanali, Minnie)',{name:'Discord · Deen Responds'});
const AV =cr('Averroes 1 Discord, #arabien-allgemein & Kirchenväter quotes (serhatfornever03)',{name:'Discord · Averroes'});
const IA =cr('Islamic Apologetics Discord, #muhammad-ﷺ-in-the-bible',{name:'Discord · Islamic Apologetics'});
const BUK=cr('Ṣaḥīḥ al-Bukhārī 3364 (Ibn ʿAbbās)',{name:'sunnah.com',url:'https://sunnah.com/bukhari:3364'});
const MUS=cr('Ṣaḥīḥ Muslim 2276 (Wāthila b. al-Asqaʿ)',{name:'sunnah.com',url:'https://sunnah.com/muslim:2276'});
const JUB=cr('Book of Jubilees 20:11–13, tr. R.H. Charles (1913)',{name:'pseudepigrapha.com',url:'http://www.pseudepigrapha.com/jubilees/20.htm'});
const JOS=cr('Josephus, Antiquities of the Jews 1.12.2 & 1.12.4 (Whiston tr.)',{name:'Project Gutenberg #2848',url:'https://www.gutenberg.org/ebooks/2848'});
const SOZ=cr('Sozomen, Ecclesiastical History 6.38 (NPNF II/2)',{name:'newadvent.org',url:'https://www.newadvent.org/fathers/26026.htm'});
const ORI=cr('Origen, Contra Celsum 5.48 (ANF 4)',{name:'newadvent.org',url:'https://www.newadvent.org/fathers/04165.htm'});

const SH={
  buk:{src:'shots/ishmael-bukhari-3364-jurhum.webp',cap:'Ṣaḥīḥ al-Bukhārī 3364: Jurhum settle beside Hagar; Ishmael “learnt Arabic from them” and they marry him to one of their women. They are his in-laws, not his fathers.'},
  mus:{src:'shots/ishmael-muslim-2276.webp',cap:'Ṣaḥīḥ Muslim 2276: “Allah granted eminence to Kinana from amongst the descendants of Ismaʿil … Quraish … Banu Hashim … me.”'},
  jub:{src:'shots/ishmael-jubilees-20-13.webp',cap:'Jubilees 20:12–13 (2nd c. BCE, Charles tr.): Ishmael and his sons dwelt from Paran towards Babylon, “and their name was called Arabs, and Ishmaelites.”'},
  jos:{src:'shots/ishmael-josephus-ant-1-12.webp',cap:'Josephus, Antiquities 1.12.2 & 1.12.4 (c. 93 CE): Arabians circumcise at 13 because Ishmael, “the founder of their nation”, did; his twelve sons held the land from the Euphrates to the Red Sea, “an Arabian nation”.'},
  soz:{src:'shots/ishmael-sozomen-6-38.webp',cap:'Sozomen, Ecclesiastical History 6.38 (c. 440s): the Saracens “took its origin and had its name from Ishmael”, were called Ishmaelites, circumcise and avoid pork.'}
};

card('christianity/islam-vs/prophecies/ishmael-jurhum-arab-descent',{
  title:"Is Muhammad really from Ishmael? Jurhum, Yemen & the pre-Islamic witnesses",
  k:"Genesis 25:13–18 · Jubilees 20:13 · Josephus · Bukhārī 3364",
  blurb:"The claim that Quraysh are Yemeni Jurhum, not Ishmaelites, fails on Islam's own sources. Jews and Christians called the Arabs Ishmaelites centuries before Islam.",
  claim:"Muhammad's line runs through Jurhum, a Yemeni tribe. Ishmael even had to learn Arabic from them, so the Ishmael link is a later Muslim invention.",
  tree:N(DR,
    "Ishmael's descendants lived in the north, between Havilah and Shur near Egypt (Genesis 25:18), and Genesis 21:21 gives him an Egyptian wife. Your own Bukhārī says Ishmael grew up among Jurhum, a Yemeni tribe, and learned Arabic from them. So Quraysh are south Arabians with an Ishmaelite pedigree pasted on after Islam.",
    "The Jurhum in that ḥadīth are Ishmael's in-laws. Descent in the Bible and among the Arabs runs through the father, and the Arab genealogists themselves count Jurhum as Qaḥṭānī (southern), never as the ancestors of Quraysh. Calling the Arabs “Ishmaelites” was also not a Muslim idea: Jubilees, Josephus, Origen and Sozomen said it centuries before Muhammad.",
    "The case in four steps",
    [
      "Steelman · Genesis 25:18 puts Ishmael's sons “from Havilah unto Shur, that is before Egypt”. Bukhārī 3364 says Jurhum taught Ishmael Arabic. Ibn Isḥāq's genealogy stops being certain at ʿAdnān.",
      "Answer · Jurhum gave Ishmael wives and a language. A father gives a lineage, and Islam has always traced Quraysh to Ishmael through the father (Muslim 2276).",
      "Answer · The Arabs' own scheme has two groups. The al-ʿArab al-ʿĀriba (“original Arabs”) are Qaḥṭān/Yemen, and Jurhum is counted among them. The al-ʿArab al-Mustaʿriba (“Arabized Arabs”) are ʿAdnān's line from Ishmael. The word “Arabized” already admits Ishmael learned Arabic, so Bukhārī 3364 gives nothing away.",
      "Turn the tables · Jews called the Arabs Ishmaelites in the 2nd century BCE (Jubilees 20:13) and in the 1st century CE (Josephus). Christians said the same in the 3rd century (Origen) and the 5th (Sozomen). The link is older than Islam by 200 to 800 years."
    ],
    ["Genesis 21:21","Genesis 25:13–18","Ṣaḥīḥ al-Bukhārī 3364","Ṣaḥīḥ Muslim 2276","Jubilees 20:13","Josephus, Ant. 1.12.2–4","Sozomen, HE 6.38"],
    [

      /* 1 · Jurhum = in-laws */
      N(BUK,
        "But Bukhārī 3364 itself says Ishmael grew up among Jurhum and married into them. That makes Muhammad's ancestors Yemeni Jurhum.",
        "Read the ḥadīth again. Jurhum arrive later, settle beside Hagar with her permission, and marry Ishmael to one of their women. After the first divorce he marries a second Jurhumī wife. Children take their father's line, so his sons are Ishmaelites with Jurhumī mothers.",
        "Mothers don't change the line",
        [
          "Bukhārī 3364: Jurhum came “through the way of Kadāʾ” and asked Hagar's leave to settle. The text says the child “learnt Arabic from them”, and when he came of age “they made him marry a woman from amongst them.”",
          "The Bible counts descent the same way, “by their families, by the house of their fathers” (Numbers 1:18). Joseph's sons by the Egyptian Asenath became two tribes of Israel (Genesis 41:50–52). Judah's sons by a Canaanite woman stayed Judahites (Genesis 38:2–5). Moses married a Midianite (Exodus 2:21).",
          "By the critic's logic Ephraim and Manasseh are Egyptians and Judah's line is Canaanite. No Christian argues that."
        ],
        ["Ṣaḥīḥ al-Bukhārī 3364","Numbers 1:18","Genesis 41:50–52","Genesis 38:2–5","Exodus 2:21"],
        [],
        {shots:[SH.buk]}),

      /* 2 · Yemen vs north: the classes */
      N(DR,
        "But Arab tradition itself puts Jurhum in Yemen. A Yemeni ancestry means Qaḥṭān, not Ishmael.",
        "Exactly, and that is why the tradition never made Quraysh Jurhumī. It files Jurhum under Qaḥṭān (Yemen) and files ʿAdnān, Muḍar, Kināna and Quraysh under Ishmael. The genealogists kept the two lines apart deliberately. Jurhum migrated north into the Ḥijāz to a well, which assumes Hagar and Ishmael were already there.",
        "ʿĀriba vs Mustaʿriba",
        [
          "al-ʿArab al-ʿĀriba: Qaḥṭān and his descendants Saba, Ḥimyar, Ḥaḍramawt and Jurhum. Arab genealogists link Qaḥṭān to the biblical Joktan, whose sons include Sheba and Hazarmaveth (≈ Ḥaḍramawt) (Genesis 10:25–30).",
          "al-ʿArab al-Mustaʿriba: Ishmael's line through ʿAdnān, which becomes the northern and Ḥijāzī tribes, Quraysh among them.",
          "So the “Yemen” attack does not find a contradiction. It repeats the tradition's own distinction and then ignores which side Quraysh are on.",
          "The Qurʾān sets Ishmael with Abraham at the House in Mecca (Qurʾān 2:127–129) and has Abraham settle “some of my offspring” in an uncultivated valley there (Qurʾān 14:37)."
        ],
        ["Genesis 10:25–30","Qurʾān 2:127–129","Qurʾān 14:37","Deen Responds discussion (IsaiW)"],
        [],
        {visual:{kind:'compare',
          left:{title:'al-ʿArab al-ʿĀriba (Qaḥṭān · south)',items:['Qaḥṭān ≈ Joktan (Gen 10:25–30)','Saba, Ḥimyar, Ḥaḍramawt','Jurhum → Ishmael\'s in-laws','Yemen']},
          right:{title:'al-ʿArab al-Mustaʿriba (Ishmael · north)',items:['Ishmael ← Abraham','ʿAdnān → Muḍar → Kināna','Quraysh → Banū Hāshim','Ḥijāz (Mecca)']}}}),

      /* 3 · learned Arabic */
      N(BUK,
        "But if Ishmael had to learn Arabic from outsiders, he wasn't an Arab. So the Arabs aren't his people.",
        "No one claims Ishmael was born an Arab. His father came from Mesopotamia and Canaan and his mother was Egyptian (Genesis 16:1). His children became Arabs by living in Arabia and speaking Arabic, which is exactly what “Mustaʿriba” (Arabized) means. The Israelites likewise came to speak Hebrew in Canaan; no one concludes they are not Abraham's sons.",
        "An invented pedigree would hide this",
        [
          "Criterion of embarrassment · A forger who wanted to make Quraysh Ishmaelite would not volunteer that Ishmael learned the language from Yemenis. The tradition keeps the detail because it was handed down, not because it helps.",
          "Abraham himself came “from Ur of the Chaldees” (Genesis 11:31) and lived as a stranger in Canaan. Peoples change languages; lines of descent stay the same."
        ],
        ["Genesis 16:1","Genesis 11:31","Ṣaḥīḥ al-Bukhārī 3364"]),

      /* 4 · Gen 21:21 Egyptian wife */
      N(IA,
        "But Genesis 21:21 says Hagar took Ishmael a wife from Egypt, and he lived in the wilderness of Paran. Bukhārī gives him Jurhumī wives instead, so it contradicts the Bible.",
        "Polygamy was normal for patriarchs, so the two reports can sit side by side. Genesis does not say the Egyptian was his only wife; Josephus repeats Genesis, and Bukhārī names two Jurhumī wives. Either way, every one of these sources makes Ishmael the father of the Arabian tribes. Muslims also don't treat Genesis as an inerrant record.",
        "Different wives, same father",
        [
          "Genesis 21:21: “he dwelt in the wilderness of Paran: and his mother took him a wife out of the land of Egypt.” Ishmaelites also trade between Gilead and Egypt in Genesis 37:25.",
          "Josephus (Ant. 1.12.4) keeps the Egyptian wife and still says her twelve sons became “an Arabian nation”. Even the Egyptian-wife version ends in Arabia.",
          "Esau married Mahalath, “the daughter of Ishmael” (Genesis 28:9), as a third wife on top of his first two (Genesis 26:34). In the same book, Abraham's sons and grandsons have several wives."
        ],
        ["Genesis 21:21","Genesis 37:25","Genesis 28:9","Genesis 26:34","Josephus, Ant. 1.12.4"]),

      /* 5 · Pre-Islamic Jewish witnesses */
      N(JUB,
        "But “the Arabs are Ishmaelites” is Muslim propaganda from the 7th century onwards.",
        "Jews said it first. The Book of Jubilees (2nd century BCE) says Ishmael's sons and Keturah's sons settled from Paran to the edge of Babylon, “and their name was called Arabs, and Ishmaelites.” Josephus (c. 93 CE) calls Ishmael “the founder of their nation” and the Arabs' reason for circumcising at thirteen.",
        "Jubilees 20:13 & Josephus",
        [
          "Jubilees 20:12–13 (Charles tr.): Ishmael and his sons “dwelt from Paran to the entering in of Babylon … And these mingled with each other, and their name was called Arabs, and Ishmaelites.”",
          "Josephus, Ant. 1.12.2: the Arabians circumcise after the thirteenth year “because Ismael, the founder of their nation … was circumcised at that age” (compare Genesis 17:25).",
          "Josephus, Ant. 1.12.4: Ishmael's twelve sons (Nabaioth, Kedar …) “inhabited all the country from Euphrates to the Red Sea … They are an Arabian nation.”",
          "Josephus, Ant. 2.3.3 calls the traders who bought Joseph “Arabians, of the posterity of Ismael” (Genesis 37:25–28)."
        ],
        ["Jubilees 20:11–13","Josephus, Ant. 1.12.2; 1.12.4; 2.3.3","Genesis 17:25","Genesis 37:25–28"],
        [],
        {shots:[SH.jub,SH.jos],
         visual:{kind:'steps',items:[
          ['c. 150 BCE · Jubilees 20:13','“called Arabs, and Ishmaelites”'],
          ['c. 93 CE · Josephus','Ishmael “the founder of their nation”'],
          ['c. 248 CE · Origen, Contra Celsum 5.48','“the Arabian Ishmaelites” circumcise like Abraham'],
          ['c. 440s CE · Sozomen 6.38','Saracens named from Ishmael, called Ishmaelites'],
          ['c. 610 CE · Muhammad ﷺ','first revelation, after all of the above']]}}),

      /* 6 · Christian witnesses */
      N(SOZ,
        "But those are Jewish legends. Christians never accepted that.",
        "The Church Fathers did. Origen (3rd century) speaks of “the Arabian Ishmaelites” whose circumcision comes from Abraham through Ishmael. Sozomen (5th century) says the Saracens “took its origin and had its name from Ishmael” and were once called Ishmaelites. He adds that they circumcise, avoid pork, and keep laws from “their forefather Ishmael”.",
        "Origen & Sozomen",
        [
          "Origen, Contra Celsum 5.48: the Jews separate their circumcision from “that of the Arabian Ishmaelites; and yet the latter was derived from their ancestor Abraham, the father of Ishmael”.",
          "Sozomen, HE 6.38: “the ancients called them Ishmaelites after their progenitor”. To hide Hagar's slave status they called themselves Saracens, as if from Sarah. They “practice circumcision like the Jews, refrain from the use of pork.”",
          "Sozomen even says the ancient Hebrews lived like this before the Mosaic law. He describes an Abrahamic way of life in Arabia before Islam (see the Ḥanīfiyya card).",
          "The Averroes server also collects Jerome, who places Ishmael in the desert of Pharan, “hence the Ishmaelites, who are now Saracens”, and identifies Kedar with the Saracens' land (on Isaiah 60). We have not yet checked these against an edition, so treat them as leads."
        ],
        ["Origen, Contra Celsum 5.48","Sozomen, Ecclesiastical History 6.38","Jerome, De situ et nominibus locorum Hebraicorum (Pharan)"],
        [],
        {shots:[SH.soz]}),

      /* 7 · Geography */
      N(DR,
        "But Ishmaelites lived “from Havilah to Shur”, in Sinai and the Negev. Mecca is far away.",
        "Look at Ishmael's sons' names in Genesis 25:13–15: Kedar, Nebaioth, Dumah and Tema. Tema is Taymāʾ and Dumah is Dūmat al-Jandal, both oases in north-west Arabia on the incense road that runs down the Ḥijāz. Isaiah places Tema and Kedar in “the burden upon Arabia” (Isaiah 21:13–17). Josephus says the land runs from the Euphrates to the Red Sea.",
        "Tema, Dumah, Kedar: an Arabian map",
        [
          "Genesis 25:13–16 lists the twelve princes; Genesis 25:18 sets their range “from Havilah unto Shur”. Havilah is usually placed in Arabia (compare Genesis 10:29, a son of Joktan).",
          "Isaiah 21:13–17: “the burden upon Arabia … O ye travelling companies of Dedanim … The inhabitants of the land of Tema … all the glory of Kedar shall fail.”",
          "Isaiah 60:7 and Isaiah 42:11 put Kedar and Nebaioth with Arabia's flocks and villages (see the Kedar and Isaiah 42 cards).",
          "7th-century BCE Assyrian inscriptions of Ashurbanipal fight “Qedarite” and “Nabayati” Arab tribes in north Arabia, which keeps Kedar and Nebaioth on the Arabian side long before Islam (Minnie, Deen Responds)."
        ],
        ["Genesis 25:13–18","Genesis 10:29","Isaiah 21:13–17","Isaiah 60:7","Isaiah 42:11"]),

      /* 8 · Midianites = Ishmaelites */
      N(DR,
        "But the Bible uses “Ishmaelite” loosely: the Midianites of Judges 8 are called Ishmaelites, and Joseph's buyers are called both. So it's just a word for “caravan trader”, not a bloodline.",
        "That works against the critic. Judges 8:24 explains the Midianite kings' gold earrings “because they were Ishmaelites”, which treats it as a known people with a known custom. Calling desert peoples “Ishmaelites” shows that, in Israel's eyes, Arabia's nomads were Ishmael's family. That is the very point in dispute.",
        "Judges 8 & Genesis 37",
        [
          "Genesis 37:25–28 & 37:36: the caravan is called Ishmaelite and Midianite in the same story, and 39:1 calls them Ishmaelites again.",
          "Judges 8:22–24: Gideon asks for the earrings of the spoil, “for they had golden earrings, because they were Ishmaelites.”",
          "Whether the label is ethnic or broad, it places the Arabian peoples under Ishmael. Neither reading helps the claim that the Arabs have no Ishmaelite link."
        ],
        ["Genesis 37:25–28","Genesis 37:36","Genesis 39:1","Judges 8:22–24"]),

      /* 9 · gaps beyond Adnan */
      N(AV,
        "But even Muslim genealogists admit they don't know the generations between ʿAdnān and Ishmael. An unknown chain is no chain.",
        "Muslims say openly that the names above ʿAdnān are uncertain. That is honest, not fatal. Ibn Kathīr notes the disagreement over how many generations lie between ʿAdnān and Ishmael, and that no one disputes that the line reaches Ishmael. The Gospels have the same problem: Matthew's and Luke's genealogies of Jesus disagree, and Matthew skips kings.",
        "Gaps admitted vs gaps hidden",
        [
          "Firm part · ʿAdnān → … → Kināna → Quraysh → Hāshim → Muhammad ﷺ (Muslim 2276, Ibn Isḥāq).",
          "Admitted part · the steps between ʿAdnān and Kedar/Ishmael differ between lists (Ibn Kathīr, al-Sīra al-Nabawiyya, opening chapter; cited in Deen Responds). The Averroes server's ʿAdnān chart sets several of these lists side by side.",
          "Turn the tables · Matthew 1:8 goes from Joram to Ozias (Uzziah) and leaves out Ahaziah, Joash and Amaziah (1 Chronicles 3:11–12). Luke 3:23–31 runs through Nathan, Matthew 1:6–16 through Solomon. And Jesus' royal line goes through Joseph, who was not his biological father.",
          "If a genealogy with admitted gaps rules out Ishmael, Matthew's gaps rule out the Messiah first."
        ],
        ["Ṣaḥīḥ Muslim 2276","Matthew 1:8","1 Chronicles 3:11–12","Luke 3:23–31","Matthew 1:6–16"],
        [],
        {shots:[SH.mus]})
    ],
    {facts:[['Earliest “Arabs = Ishmaelites”','Jubilees 20:13 (2nd c. BCE)'],['Jurhum in Bukhārī 3364','in-laws (2 wives), not fathers'],['Quraysh line','Ishmael → ʿAdnān → Kināna (Muslim 2276)'],['Ishmael\'s sons in Arabia','Tema = Taymāʾ, Dumah = Dūmat al-Jandal']]}
  ),
  sum:"Jurhum gave Ishmael wives and Arabic, not ancestry. Jews and Christians called the Arabs Ishmaelites centuries before Islam."
});
})();
