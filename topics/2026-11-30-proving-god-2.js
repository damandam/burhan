/* Proving God: the argument from dependency — part 2 of 2 (modern metaphysics, objections answered, oneness, ontological arguments,
   the Atharī lens on Hijab's own views). Source: Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute), sessions 8–21 (2026-11-30). */
(()=>{
const {cr,N,card,folder}=window.B;
const PL='https://www.youtube.com/playlist?list=PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG';
const VID={1:'p8jNEplGItQ',2:'Ap6pmWkszyE',4:'WmId0nHbUnM',8:'YGlTj8Zws3s',9:'rftVpKcOgaI',10:'Esb5yprsaJ4',11:'mQGZ1Wf9Ceo',12:'jlMziAOI_58',13:'j6bQ9HNgYwM',14:'O6e2iJcL-us',15:'OiooC6RCE98',16:'k_UXLiIHq9s',17:'AmPgnYKhccQ',18:'NGy_19H7cGE',19:'sRZNdE8OQjY',20:'cIm7UsVQM04',21:'DcqjMzMTNCI'};
const S=n=>cr({name:'Mohammed Hijab, “Inside My PhD Thesis”, session '+n+' (Sapience Institute, YouTube)',url:'https://www.youtube.com/watch?v='+VID[n]});
const AT=cr('Burhān · Atharī note');
const Q=(ref,ar,en)=>({by:'Qurʾān '+ref,ar,en,ref:'Qurʾān '+ref});
const G='atheism/proving-god';

folder(G+'/4-metaphysics',{title:"4 · Modern metaphysics",k:"Dependency · grounding · PSR · oneness",blurb:"What “depends on” really means, Leibniz's principle, and why there can't be two Gods."});
folder(G+'/5-objections',{title:"5 · Objections answered",k:"Russell · Hume · Kant · Oppy",blurb:"Every major objection to the argument, at its strongest, with the reply."});
folder(G+'/6-athari-lens',{title:"6 · The Atharī lens",k:"Creed check",blurb:"Where Hijab's course agrees with the Atharī creed, where he criticises Ibn Taymiyya, and the Atharī answer."});

/* ================= 4 · METAPHYSICS ================= */
cur.ex(G+'/4-metaphysics/what-dependency-means',{title:"What does “depends on” really mean?",k:"Grounding · sessions 9, 12, 13",blurb:"Only one kind of dependence proves God, and it never applies to Him.",
 intro:"If “dependent” is defined loosely, the argument backfires: an atheist will say God's attributes “depend” on His essence, so God is dependent too. The course fixes this by separating kinds of dependence.",
 visual:{kind:'compare',left:{title:"Conceptual dependence (doesn't prove God)",items:[["A set and its members","a set “depends” on what's in it"],["A smile and a face","can't have one without the other"],["Knife and sharpness","distinguished in the mind"]]},right:{title:"External neediness, iftiqār (proves God)",items:[["Phone and charger","one propped up by a separable other"],["House and builder; child and parents","received existence from outside"],["Everything in the universe","can be taken apart and rearranged"]]}},
 cards:[
  ["Grounding's four pillars","Asymmetry (the most important: a shadow depends on the person, not the person on the shadow); irreflexivity (nothing grounds itself, you can't be your own father); transitivity; well-foundedness (no endless regress).",["Consensus among grounding theorists (Kit Fine, Gideon Rosen, Kathrin Koslicki, Paul Audi)."]],
  ["Schaffer's attack on transitivity","Jonathan Schaffer: “c is a member of S” grounds “S has three members”, which grounds “S is finite”, yet c doesn't ground S's finitude. Hijab: this mixes partial and full grounding (Kit Fine's distinction), so transitivity survives."],
  ["Essence (dhāt)","What makes a thing what it is: three-sidedness makes a triangle a triangle, not the reverse (E. J. Lowe: general vs individual essence)."],
  ["No exotic metaphysics needed","The argument doesn't need numbers or abstract objects to be real. It only needs ordinary asymmetric dependence in the world, plus no endless regress, to reach something self-sufficient."],
  ["The Qurʾān's wording","“O people, you are the ones in need of Allah, and Allah is the Self-Sufficient, the Praiseworthy” (35:15): faqr (need) and ghinā (self-sufficiency) are exactly the course's categories."],
  ["God's attributes","His attributes are distinct but no attribute props up another and none can be removed or added; that is not “neediness”. (Created analogy: a knife's sharpness can be lost; Allah's attributes can't. “There is nothing like Him”, 42:11.)"]
 ],
 evidence:[["“O people, you are the ones in need of Allah, and Allah is the Self-Sufficient, the Praiseworthy.”","Fāṭir 35:15","يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ"]],
 sum:"The proof uses external neediness (being propped up by something separable); that never applies to Allah's essence and attributes.",
 credit:'Mohammed Hijab, “Inside My PhD Thesis” (sessions 9, 12, 13)',link:PL});

card(G+'/4-metaphysics/leibniz-psr',{title:"Leibniz and the principle of sufficient reason",k:"PSR · BCCF · modal collapse · session 10",blurb:"Does everything need a reason? And if God explains everything, is everything necessary?",
 claim:"The principle of sufficient reason is false, or it proves too much: if God explains everything, everything becomes necessary.",
 tree:N(S(10),
  "Leibniz said every fact has a reason. But quantum events seem to have none, and if God is the reason for everything, the world is as necessary as God (modal collapse).",
  "The course doesn't need the strong PSR; dependency is a narrower principle (only what is externally needy needs a ground). Quantum indeterminacy can't refute a metaphysical principle, because observations underdetermine theories. And modal collapse fails because the world comes from God's will, not from His nature by necessity: it is contingent in itself and necessary only through another.",
  "Leibniz, Pruss and the objections",
  ["Leibniz (d. 1716): calculus with Newton; why is the world here rather than there? Strong PSR: every true (contingent) proposition has an explanation.","Alexander Pruss: weak PSR (every contingent fact possibly has an explanation) + auxiliary assumptions → strong PSR.","Graham Oppy (Arguments Against Gods) turns this round: if brute facts are allowed, the strong PSR yields “explained unexplained” facts. Hijab: the argument assumes brute facts from the start.","Ontological arguments mentioned here are covered in their own card."],
  ["G. W. Leibniz, Monadology §32; Leibniz–Clarke correspondence","A. Pruss, The Principle of Sufficient Reason","G. Oppy, Arguments Against Gods"],
  [
   N(S(10),"BCCF: take the Big Conjunctive Contingent Fact, all contingent facts together. A contingent explanation would be part of it; a necessary one makes everything necessary.","Peter van Inwagen's objection is the strongest in the literature (Craig had to answer it). The answer: the explanation is a necessary being who acts by will. A free choice explains without necessitating; what He wills stays contingent in itself.","The BCCF objection",[],["P. van Inwagen, An Essay on Free Will"]),
   N(S(14),"So you began with “everything is contingent” and ended with “nothing is contingent”.","From one perspective everything is “necessary”, because it is connected to the Necessary Being; in itself each thing remains contingent. Existence was split into contingent and necessary from the first step, and nothing crosses over.","Modal collapse",[],[])
  ]),
 sum:"Dependency is narrower than the strong PSR; quantum events can't refute it; and a world willed by God stays contingent, so there is no modal collapse."});

card(G+'/4-metaphysics/oneness-and-the-trinity',{title:"Can there be more than one God? Oneness and the Trinity",k:"Session 11",blurb:"Two necessary beings would have to differ, and whatever they differ by is contingent.",
 claim:"Even if a necessary being exists, there could be two or more, or three persons who each are God.",
 tree:N(S(11),
  "Grant a necessary being. Why only one? Why not two gods, or a Trinity of persons?",
  "Ibn Sīnā's oneness argument (in Peter Adamson's example): if Necessary Being 2 were like Necessary Being 1 except with a moustache, the moustache could have been otherwise, so it's contingent, and NB2 isn't purely necessary. Two necessary beings can't differ by anything, and if nothing distinguishes them there aren't two.",
  "Why only one",
  ["The Qurʾān's version: “Had there been gods in them other than Allah, both would have been ruined” (21:22).","Ibn Taymiyya's perfection angle: the one with fuller perfection is more complete; two absolutely perfect gods can't each be the more complete.","Al-Rāzī's anti-polytheism argument: Hijab used it against William Lane Craig's “three selves” view."],
  ["Ibn Sīnā, al-Ishārāt","P. Adamson on Avicenna","al-Rāzī","Qurʾān 21:22; 112:1–4"],
  [
   N(S(11),"Latin Trinitarian: the three persons share one will and one essence.","Then you face the identity problem: Father, Son and Spirit are each identical with the one God yet not identical with each other. See “The Logical Problem of the Trinity”.","Latin Trinity",[],[]),
   N(S(11),"Social Trinitarian (like Craig): three centres of consciousness, three wills.","Three wills that could in principle differ are three agents, and three necessary beings fall to the moustache argument: whatever distinguishes them is contingent.","Social Trinity",[],[]),
   N(S(8),"You Muslims believe in 99 names and many attributes. That's no different from three persons.","An attribute isn't a person: Allah's knowledge doesn't have its own will or say “I”. Attributes of one Self are not separate selves, and none of them is dependent on the others in the needy sense.","Attributes ≠ persons",[],[])
  ],
  {quotes:[Q('21:22','لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا','Had there been within them gods besides Allah, they both would have been ruined.')]}),
 sum:"Two necessary beings could only differ by something contingent, so there is one; Latin and social Trinities each break on identity or on three wills."});

/* ================= 5 · OBJECTIONS ================= */
cur.ex(G+'/5-objections/objection-map',{title:"The objections at a glance",k:"Overview",blurb:"Two families: attacks on the argument, and “your argument backfires on your God”.",
 intro:"Hijab: “These are the objections; I've checked for years.” They come in two families. Each has its own card with the full reply.",
 visual:{kind:'compare',left:{title:"Against the argument",items:[["Hume","we never see causation"],["Russell","fallacy of composition; “the universe just is”"],["Infinite regress","no first member needed"],["BCCF & modal collapse","van Inwagen"],["Self-causing universe","parts cause parts"],["Kant","from concepts to reality"]]},right:{title:"“It backfires on God”",items:[["Special pleading","why doesn't God need a cause?"],["Attributes = parts","so God is composite"],["Changing will","so God is contingent"],["Infinite knowledge","so infinity exists"]]}},
 cards:[["The quickest replies","Hume: we argue from dependence, not from watching causes. Composition: we add up lacks, not positive properties. Regress: infinitely many receivers still receive. Special pleading: the principle only applies to what is externally needy."]],
 sum:"Most objections target causation, time or infinity, which the dependency argument doesn't use; the rest are answered by defining dependence precisely.",
 credit:'Mohammed Hijab, “Inside My PhD Thesis” (sessions 8, 14–19)',link:PL});

card(G+'/5-objections/russell-composition-brute-fact',{title:"Russell: “fallacy of composition” and “the universe just is”",k:"Sessions 14, 16, 18",blurb:"Every human has a mother, but the human race doesn't.",
 claim:"Inferring that the universe needs an explanation because its parts do is the fallacy of composition; the universe is simply a brute fact.",
 tree:N(S(18),
  "Bertrand Russell (Why I Am Not a Christian, 1927; BBC debate with Copleston, 1948): every man has a mother, but the human race doesn't. The universe is just there, and that's all.",
  "Composition is a fallacy only for positive properties added up (bricks are small, so the wall is small). The argument adds up lacks: each thing lacks self-existence, and putting together things that lack something never produces it. Zeros added forever never make one; infinitely many people without £5 never produce £5.",
  "Adding lacks gives a lack",
  ["Brute fact: Richard Swinburne calls it discrimination: you demand an explanation for everything in the universe, then exempt the universe.","The universe is made of parts that can be rearranged, so it's needy whatever its size.","Train analogy: an infinite number of carriages without an engine doesn't move."],
  ["B. Russell, Why I Am Not a Christian (1927)","Russell–Copleston BBC debate (1948)","R. Swinburne"],
  [N(S(19),"But the parts of the universe could hold each other up, like husband and wife depend on each other.","Mutual dependence of that kind is about relations (being married), not existence. Neither gives the other existence, and a circle of receivers still has no giver. “Were they created from nothing, or were they the creators?” (52:35).","Co-dependence",["Mutual causation (“each the cause of the other”) collapses into an empty tautology, as a classical text read in the session shows."],["Qurʾān 52:35–36"])]),
 sum:"Composition is only a fallacy for positive properties; adding up things that lack self-existence never yields it, and a brute-fact universe is special pleading."});

card(G+'/5-objections/hume-causation',{title:"Hume: “we never see causation”",k:"Sessions 15–17",blurb:"And his Dialogues' attack on the necessary being.",
 claim:"We only ever observe one event following another; causation and “necessary existence” are empty words.",
 tree:N(S(16),
  "David Hume: when a match strikes and flames, we see sequence, not a power. In the Dialogues (Part IX): whatever we can conceive as existing we can conceive as not existing, so no being exists necessarily; and why couldn't the material world itself be the necessary being?",
  "The argument doesn't rely on watching causes in time. It relies on dependence, which can be simultaneous: a cup held up by a table, a ring moving with a finger. And Hume's “why not the world?” has the answer Hume himself mentions: the contingency of matter and form. The world's parts can be taken apart and rearranged; a necessary being can't.",
  "Dependence isn't Humean causation",
  ["Even Hume never denied that things depend on other things to exist.","We infer unseen causes from visible effects all the time (court cases, science); Hume's scepticism would end both.","Logical positivism (A. J. Ayer), the movement that radicalised this empiricism, was later abandoned even by Ayer.","“Conceivable non-existence” is exactly what contingent means, and it applies to the world."],
  ["D. Hume, Dialogues Concerning Natural Religion, Part IX","D. Hume, Enquiry, §7"],
  [N(S(17),"An eternal succession needs no cause: explain each member and you've explained the whole (Hume's twenty particles).","Explaining each member by another member explains why each is there given the others, not why there are receivers of existence at all. A chain of borrowers explains nothing unless someone owns the money.","Explaining each ≠ explaining all",[],[])]),
 sum:"The proof is about dependence, not observed causation; and the world's decomposable parts are exactly the contingency Hume himself names."});

card(G+'/5-objections/kant-and-ontological-arguments',{title:"Kant, Anselm, Gödel, Plantinga: arguing from the mind",k:"Ontological arguments · sessions 18, 20",blurb:"Why the course prefers arguments that start in the world.",
 claim:"Every cosmological argument secretly relies on the ontological argument, and the ontological argument fails because existence isn't a predicate.",
 tree:N(S(18),
  "Kant: you can't reason from a concept (“the most perfect being”) to reality, and the cosmological argument sneaks the ontological one in when it calls the first cause a “necessary being”.",
  "Hijab partly agrees with Kant on pure ontological arguments, and so does Ibn Taymiyya. That's why the dependency argument starts with real dependent things in the world and ends with a real ground, instead of deriving God from a definition.",
  "From the world, not from a definition",
  ["Anselm (d. 1109): “that than which nothing greater can be conceived”; most open to parody (the greatest island or pizza).","Gödel: if a being with all positive properties is possible, it necessarily exists (S5 modal logic).","Plantinga: possible maximal greatness implies actual (S5). Reverse parody: “possibly no maximally great being”, so none. Plantinga himself only claims it shows theism isn't irrational.","Design arguments: Hijab says they shouldn't be framed as probabilities, because a “chance” can't establish a necessary being.","Great-making properties still help in theology: seeing is more perfect than blindness (Ibn Taymiyya's “the more complete is better”)."],
  ["I. Kant, Critique of Pure Reason","Anselm, Proslogion 2","K. Gödel, ontological proof","A. Plantinga, The Nature of Necessity (1974)"],
  [N(S(18),"Kant: your categories only apply to phenomena, not to things in themselves.","Then Kant's own claims about the limits of reason are claims about reality too. And the dependency argument's step is modest: what lacks self-existence receives existence; that holds for anything that exists.","Phenomena and noumena",[],[])]),
 sum:"Pure ontological arguments struggle (Kant, Ibn Taymiyya); the dependency argument starts and ends with the real world."});

card(G+'/5-objections/backfire-special-pleading',{title:"“Your argument backfires on God”: special pleading, parts, change",k:"Theological objections · sessions 8, 18, 21",blurb:"Who made God? Aren't attributes parts? Doesn't God's will change?",
 claim:"Whatever principle you use to prove God applies to God too, so either He is also dependent or you are special pleading.",
 tree:N(S(8),
  "If everything needs a cause or ground, so does God. Exempting Him is special pleading.",
  "The principle was never “everything needs a ground”; it is “whatever is externally needy needs a ground”. That isn't special pleading but the definition of the two categories the argument began with. A self-sufficient being is by definition not needy; asking what grounds it is asking what grounds the ungrounded.",
  "Stating the principle precisely",
  ["Hijab's rule: an argument must prove God without compromising the God it proves.","Bad example: the argument from change (Edward Feser's version of Aquinas' way): if every changing thing needs an outside actualiser, Ibn Rushd's reply to al-Ghazālī applies: God's will acts, so God would need an actualiser. Ibn Taymiyya called this a weak argument; avoid it."],
  [],
  [
   N(S(18),"Your God has knowledge, power, will, hearing… so He is composed of parts, and composed things depend on their parts.","The parts that make something needy are parts that can be assembled, separated and rearranged (a knife can lose its sharpness, a phone its charger). Allah's attributes can't be removed, added or separated. Atharīs, Ashʿarīs and Māturīdīs all affirm real attributes; only the philosophers and the Muʿtazila denied them (divine simplicity).","Attributes aren't removable parts",["Al-Rāzī turned the objection on Ibn Sīnā: “necessary” plus “existence” would also be a composite.","Ibn Taymiyya: distinguishing essence and attribute is done in the mind; in reality they're one Self with real attributes."],["Qurʾān 42:11"]),
   N(S(2),"God knows infinitely many things, so you accept an actual infinite after all.","God's knowledge is not a coexisting, ordered set of created parts, which is the infinite that leads to contradiction (see “Can an actual infinite exist?”).","Infinite knowledge",[],[]),
   N(AT,"If Allah acts and speaks when He wills, doesn't He change, and so become contingent?","Allah acting by His will is a perfection, not neediness: He is never in need of what He creates, and His acts aren't parts propped up by something outside Him. The Atharī position, with the Qurʾān's own wording (“Allah has heard”, 58:1; “He spoke to Moses”, 7:143), is set out in “Does Allah change when He acts in time?”.","Acts by will are a perfection",[],["Qurʾān 58:1; 7:143"])
  ]),
 sum:"The principle targets what is externally needy, which by definition excludes the Self-Sufficient; real attributes are not removable parts."});

/* ================= 6 · ATHARĪ LENS ================= */
card(G+'/6-athari-lens/hijab-vs-ibn-taymiyya',{title:"Where Hijab criticises Ibn Taymiyya, and the Atharī answer",k:"Session 21",blurb:"Allah's acts in time, the word jism, and “the Salaf stopped earlier”.",
 claim:"Hijab: Ibn Taymiyya went too far into the “how” of Allah's acts in time, and shouldn't have used terms like jism.",
 tree:N(S(21),
  "Hijab: Ibn Taymiyya's long arguments from Qurʾānic tenses (“qad samiʿa”, Allah has heard, 58:1) assume our own frame of time; with relativity, two universes could have opposite time orders, so “before” and “after” depend on the observer. That goes into the kayfiyya (the how), and the Salaf stopped earlier, as Mālik said: “istiwāʾ is known, the how is unknown, asking about it is bidʿa.” And why use the word jism at all, when the Qurʾān never does?",
  "Atharī answer: Ibn Taymiyya didn't describe how Allah acts; he affirmed what the texts state: that Allah hears, speaks, comes and does what He wills, at the times the texts mention, with the how unknown. That is Mālik's rule applied, not broken. Hijab himself affirms that Allah acts and wills continuously; the difference is about the wording, not about likening Allah to creation.",
  "Affirm the meaning, leave the how",
  ["Imām Aḥmad: Allah “has never ceased to speak when He wills” (al-Radd ʿalā al-Jahmiyya): the Salaf did speak about acts in time when the Jahmiyya forced the question.","“Ḥulūl al-ḥawādith” is the opponents' term. Ibn Taymiyya's method with such innovated terms: ask what is meant, affirm the true meaning in Qurʾānic wording (Allah does what He wills, speaks when He wills), reject the false one (that something created indwells Him or that He is in need).","On jism: Ibn Taymiyya did not affirm a body like ours; he refused both to affirm and to deny the innovated word without asking what it means. Hijab himself concedes he “negates that quite dramatically” and that reading him as anthropomorphist is unfair.","Ibn Taymiyya said he discussed these details only because he was asked, not for laypeople. Hijab agrees, and warns against TikTok polemics over them.","Where Hijab is right (Atharī view too): defend the Qurʾān's and Sunna's own words first; scholars aren't infallible; don't label Muslims Jahmī lightly."],
  ["Mālik on istiwāʾ (al-Lālakāʾī, Sharḥ Uṣūl Iʿtiqād Ahl al-Sunna)","Aḥmad, al-Radd ʿalā al-Jahmiyya","Ibn Taymiyya, al-Tadmuriyya; Darʾ Taʿāruḍ","Qurʾān 58:1; 7:143; 42:11"],
  [N(AT,"Isn't time relative, so Allah can't act “after” anything?","Relativity concerns created clocks and observers within creation. The texts tell us what Allah did in relation to His creatures (He heard the woman when she argued, 58:1), and that's how they're affirmed. They don't make Allah subject to created time. Holding back on the how is exactly what the Atharī creed requires.","Created time, the Creator's acts",[],["Qurʾān 58:1"])],
  {quotes:[Q('58:1','قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا','Allah has heard the speech of the one who argues with you concerning her husband.'),Q('42:11','لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ','There is nothing like unto Him, and He is the Hearing, the Seeing.')]}),
 sum:"Ibn Taymiyya affirmed what the texts say about Allah's acts and left the how to Allah, which is Mālik's rule; innovated terms get asked about, not adopted."});

cur.ex(G+'/6-athari-lens/what-to-take-what-to-leave',{title:"What to take from the course, and what to leave",k:"Summary",blurb:"A one-page creed check of the whole series.",
 intro:"The course is a strong toolkit for debates with atheists. Read through the Atharī creed, this is what holds and what to set aside.",
 visual:{kind:'compare',left:{title:"Take",items:[["The dependency argument","matches 35:15 and 52:35"],["Infinity doesn't save the atheist","receivers never become a giver"],["Answers to Hume, Russell, Kant, Oppy","as set out in Part 5"],["Against divine simplicity","Allah's attributes are real"],["Oneness argument","no two necessary beings"]]},right:{title:"Leave or correct",items:[["Ibn Sīnā's theology","no will, no attributes, eternal world"],["Bodies-and-accidents kalām","the Salaf's warning"],["“The Salaf's dhamm al-kalām was only contextual”","Hijab's reading; the method itself was condemned"],["Criticism of Ibn Taymiyya on acts in time","see the card on it"],["Pure ontological arguments","the course itself is sceptical"]]}},
 cards:[["Order of priority","Fiṭra and the Qurʾān's signs first; rational arguments like this one as support and as answers to doubts; the attributes affirmed as Allah described Himself.",["“Every child is born upon the fiṭra” (Bukhārī 1385). “Is there any doubt about Allah, Creator of the heavens and the earth?” (14:10)."]]],
 sum:"Use the argument and the answers; keep the creed Atharī: fiṭra, the Qurʾān's signs, real attributes, no kalām of bodies and accidents.",
 credit:'Burhān · Atharī notes on Mohammed Hijab, “Inside My PhD Thesis”',link:PL});
})();
