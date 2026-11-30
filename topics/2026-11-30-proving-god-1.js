/* Proving God: the argument from dependency — part 1 of 2 (start here, the argument, the Muslim thinkers).
   Source: Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute, YouTube playlist PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG),
   21 sessions, ~28 h. The playlist runs backwards: its last video is session 1. Notes: ~/Downloads/burhan-media/hijab-phd/notes.md.
   Sorted for a beginner, with the Atharī position marked wherever the course touches creed (2026-11-30). */
(()=>{
const {cr,N,card,folder,mount}=window.B;
const PL='https://www.youtube.com/playlist?list=PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG';
const VID={1:'p8jNEplGItQ',2:'Ap6pmWkszyE',3:'z5S5HMpOkO8',4:'WmId0nHbUnM',5:'5J2lBr_W1wE',6:'qm8mg2Fj0sM',7:'PQdLm-R5Wbg',8:'YGlTj8Zws3s',9:'rftVpKcOgaI',10:'Esb5yprsaJ4',11:'mQGZ1Wf9Ceo',12:'jlMziAOI_58',13:'j6bQ9HNgYwM',14:'O6e2iJcL-us',15:'OiooC6RCE98',16:'k_UXLiIHq9s',17:'AmPgnYKhccQ',18:'NGy_19H7cGE',19:'sRZNdE8OQjY',20:'cIm7UsVQM04',21:'DcqjMzMTNCI'};
const S=n=>cr({name:'Mohammed Hijab, “Inside My PhD Thesis”, session '+n+' (Sapience Institute, YouTube)',url:'https://www.youtube.com/watch?v='+VID[n]});
const Q=(ref,ar,en)=>({by:'Qurʾān '+ref,ar,en,ref:'Qurʾān '+ref});
const G='atheism/proving-god';

folder(G,{title:"Proving God: the argument from dependency",k:"21-session course · sorted",blurb:"Mohammed Hijab's PhD course made simple: the argument, the Muslim thinkers, modern metaphysics, every objection, and where the Atharī creed stands."});
folder(G+'/1-start',{title:"1 · Start here",k:"Map · words · method",blurb:"What the course proves, the words you need, and how Atharīs approach rational proofs."});
folder(G+'/2-argument',{title:"2 · The argument",k:"Ibn Sīnā's proof",blurb:"The proof of the Truthful step by step, and why it avoids the usual battlegrounds."});
folder(G+'/3-thinkers',{title:"3 · The Muslim thinkers",k:"1037 → 1328",blurb:"Ibn Sīnā, al-Ghazālī, Ibn Rushd, al-Rāzī, Ibn Taymiyya: who said what, and the Atharī verdict."});

/* ================= 1 · START HERE ================= */
cur.ex(G+'/1-start/course-map',{title:"The whole course on one page",k:"Map",blurb:"What the 21 sessions prove, in the order to learn them.",
 intro:"Mohammed Hijab's PhD (Birmingham; earlier research at Oxford and SOAS) tries to prove three things: that God exists, that He is one, and that a God with many real attributes is coherent. His main tool is an argument from dependency, rebuilt from Ibn Sīnā's “Proof of the Truthful” (Burhān al-Ṣiddīqīn) and tested against every major thinker and objection. Note: on YouTube the playlist runs backwards; its last video is session 1.",
 visual:{kind:'steps',items:[
  ["1 · The argument","Ibn Sīnā's proof: there is existence; things are contingent or necessary; contingents need a Necessary (S1–2)"],
  ["2 · Infinity","al-Ghazālī vs Ibn Sīnā vs Ibn Rushd: can an infinite exist? (S2–3)"],
  ["3 · Muslim thinkers","al-Rāzī, Ibn Taymiyya, Salafī history (S4–7)"],
  ["4 · Modern metaphysics","dependency, grounding, Leibniz's PSR, oneness & the Trinity (S8–13)"],
  ["5 · Objections","Russell, Hume, Kant, Oppy, brute facts, modal collapse, self-causing universe (S14–19)"],
  ["6 · Ontological arguments","Anselm, Gödel, Plantinga (S20)"],
  ["7 · Limits of reason","attributes, change in God, what reason can and can't reach (S21)"]]},
 cards:[
  {h:"Aim 1 · God exists",short:"Something exists; whatever exists is either dependent or self-sufficient; dependent things can't explain themselves, even infinitely many; so a self-sufficient, necessary being exists.",p:["The argument is built to dodge the three fights atheists usually pick: causation (Hume), the nature of time (A- vs B-theory), and infinite regress."],more:S(1)},
  {h:"Aim 2 · God is one",short:"Two necessary beings would have to differ by something; whatever they differ by could be otherwise, so it's contingent. So there is only one.",more:S(11)},
  {h:"Aim 3 · A God with real attributes",short:"Against “divine simplicity” (Ibn Sīnā, Aquinas, the Muʿtazila): distinct attributes don't make God dependent, because nothing in Him can be taken apart.",more:S(21)},
  {h:"How to read this section",short:"Learn the words (Glossary), then the argument (Part 2), then the people (Part 3), then the objections (Part 4). The Atharī lens (Part 5) tells you which parts are creed-safe."}
 ],
 sum:"Exists → contingent or necessary → contingents need a Necessary → only one Necessary → with real attributes.",
 credit:'Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute, 21 sessions)',link:PL});

cur.ex(G+'/1-start/glossary',{title:"Glossary: the words you need",k:"12 terms",blurb:"Contingent, necessary, dependency, grounding, PSR, brute fact… in plain words.",
 intro:"Every debate about God's existence turns on a few technical words. Here they are in plain language, with an everyday example each.",
 visual:{kind:'compare',left:{title:"Contingent (mumkin)",items:[["Can't exist by itself","needs something else: a table needs wood and a maker"],["Could have been otherwise","black pen, could have been white"],["Can come and go","generated or destroyed"]]},right:{title:"Necessary (wājib)",items:[["Exists by itself","needs nothing outside itself"],["Can't not exist","removing it would be impossible"],["Gives existence","to everything else"]]}},
 cards:[
  ["Contingent (mumkin)","Something that cannot exist by itself and needs something else: a table, a human (parents), the sun.",["Ibn Sīnā lists several marks: it has a beginning, a cause, can be destroyed, could be otherwise, and removing it from existence implies nothing impossible. Not every mark is needed; one is enough."]],
  ["Necessary (wājib al-wujūd)","Something that exists by itself and cannot not exist. The goal of the argument is to show there is such a being."],
  ["Impossible (mumtaniʿ)","Something that cannot exist, like a square circle. Necessary and impossible are exact opposites: one must exist, the other must not."],
  ["Contingent in itself, necessary through another","mumkin li-dhātihi, wājib li-ghayrihi: a thing that is contingent in itself but certain to exist because something else made it so.",["This answers the determinist: “the pen couldn't be otherwise” only because of an outside chain. Being fixed by something else is exactly what dependent means."]],
  ["Dependency (iftiqār)","Ontological neediness: lacking self-sufficient existence; being a receiver of existence.",["The Qurʾān's words: Allah is al-Ghanī (the Self-Sufficient) and people are al-fuqarāʾ (the needy) (35:15)."]],
  ["Grounding","A non-causal “in virtue of” relation: a triangle is a triangle in virtue of having three sides.",["Four pillars: asymmetry (A depends on B, not B on A), irreflexivity (nothing grounds itself), transitivity, well-foundedness (no endless regress)."]],
  ["Cause vs dependence","A cause brings something about (often in time); dependence can be simultaneous: a cup held up by the table, a ring moving with the finger.",["“All caused things are contingent, but not every contingent thing is caused.”"]],
  ["PSR (principle of sufficient reason)","Leibniz: every (contingent) fact has an explanation. Strong form: everything; weak form: every contingent fact possibly has one."],
  ["Brute fact","A fact with no explanation at all. Russell: “the universe is just there, and that's all.”"],
  ["Infinite regress","An endless chain going back: A depends on B, B on C… forever. The course's point: even an endless chain of dependents explains nothing."],
  ["Fallacy of composition","Wrongly assuming the whole has a property because each part has it (every brick is small, so the wall is small)."],
  ["Essence (dhāt / māhiyya) & existence (wujūd)","What a thing is vs that it is. Knowing what a unicorn is doesn't make it exist; so a thing's existence must come from somewhere unless existence belongs to it by itself."],
  ["Kalām","Hijab: “apologetics”, defending creed with rational argument (al-Fārābī, Ibn Khaldūn). For the Salaf the word meant the innovated method of the Jahmiyya and Muʿtazila. See the Atharī card."],
  ["Fiṭra","The natural disposition Allah created people upon, which recognises Him (30:30; Bukhārī 1385). For Atharīs this comes before any argument."]
 ],
 sum:"Contingent = needs another; necessary = needs nothing; dependents, however many, never add up to a necessary being.",
 credit:'Mohammed Hijab, “Inside My PhD Thesis” (sessions 1, 2, 12, 13)',link:PL});

cur.ex(G+'/1-start/athari-method',{title:"How Atharīs use rational proofs for God",k:"Atharī lens",blurb:"Fiṭra first, the Qurʾān's own arguments, and what the Salaf rejected.",
 intro:"The course is philosophy; the creed is Atharī. These are the principles to read everything else by. Where Hijab's view differs from the Atharī position, the card on that topic says so.",
 visual:{kind:'steps',items:[["Fiṭra","knowledge of Allah is innate (30:30; 14:10)"],["The Qurʾān's signs","rational arguments Allah Himself gives (52:35–36; 35:15)"],["Sound reason agrees","no real conflict between sound reason and authentic text (Ibn Taymiyya, Darʾ Taʿāruḍ)"],["Reject the innovated method","the kalām proof from bodies and accidents"],["Affirm the attributes","as they came, without likeness and without asking how"]]},
 cards:[
  {h:"Fiṭra comes first",short:"Every child is born upon the fiṭra (Bukhārī 1385). Messengers asked: “Is there doubt about Allah, Creator of the heavens and the earth?” (14:10). Rational proofs remind and remove doubts; they aren't the foundation of faith.",p:["Hijab notes that the detailed fiṭra doctrine was articulated by Ibn Taymiyya; Atharīs see it as stating what the Qurʾān and Sunna already teach."],more:{src:["Qurʾān 30:30; 14:10","Bukhārī 1385"]}},
  {h:"The Qurʾān argues rationally",short:"“Were they created from nothing, or were they the creators? Or did they create the heavens and the earth?” (52:35–36). The dependency argument is a long version of this: the needy can't be the source.",more:{src:["Qurʾān 52:35–36; 35:15; 19:9"]}},
  {h:"What the Salaf condemned",short:"Al-Shāfiʿī, Aḥmad and al-Harawī (Dhamm al-Kalām) condemned kalām: the Jahmī and Muʿtazilī method of proving God from “bodies and accidents”, which led them to deny Allah's attributes and acts.",p:["Hijab reads that censure as tied to a specific early group; the Atharī reading is that it targets the method in creed as such, while sound reasoning from the Qurʾān's own signs was never condemned (Ibn Taymiyya used it extensively)."],more:{src:["al-Harawī, Dhamm al-Kalām","Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql"]}},
  {h:"Proving God must not undo God",short:"Hijab's own rule fits the Atharī creed: an argument that proves a Creator but strips Him of attributes (as Ibn Sīnā's “necessary existent” does) proves the wrong god. Ibn Taymiyya: a God without attributes is closer to nothing.",more:S(21)},
  {h:"Words not in the Qurʾān and Sunna",short:"With innovated terms (jism, ḥayyiz, ḥulūl al-ḥawādith) Atharīs neither affirm nor deny the word outright: they ask what is meant, affirm the true meaning in the Qurʾān's wording and reject the false one (Ibn Taymiyya, al-Tadmuriyya).",more:{src:["Ibn Taymiyya, al-Tadmuriyya"]}}
 ],
 sum:"Fiṭra and the Qurʾān's signs first; sound reason agrees with revelation; no kalām from bodies and accidents; attributes affirmed.",
 credit:'Burhān · Atharī notes on Mohammed Hijab, “Inside My PhD Thesis”'});

/* ================= 2 · THE ARGUMENT ================= */
card(G+'/2-argument/proof-of-the-truthful',{title:"Ibn Sīnā's “Proof of the Truthful”, step by step",k:"Burhān al-Ṣiddīqīn · session 1",blurb:"Five steps from “something exists” to “a Necessary Being exists”.",
 claim:"There is no proof that God exists; at most there's an endless chain of causes or an unexplained universe.",
 tree:N(S(1),
  "There's no way to prove a God. Everything has natural explanations, and the chain can go on forever.",
  "Ibn Sīnā's proof starts from the least you can doubt and uses no causation in time, no theory of time and no ban on infinity. (1) There is existence. (2) Whatever exists is contingent or necessary, with no third option. (3) If necessary, the goal is reached. (4) If contingent, the whole collection of contingents, finite or infinite, is itself contingent, because a whole depends on its parts. (5) So it needs something outside it that is not contingent: a Necessary Being.",
  "The proof in five steps",
  ["Step 1 · “There is no doubt that there is existence.” It doesn't even assume an “I”, so it is stronger than Descartes' “I think, therefore I am” (which Nietzsche attacked for assuming the I). Doubt is itself something.",
   "Step 2 · Exhaustive split: either a thing needs something else to exist or it doesn't.",
   "Step 3 · If the opponent says the thing is necessary, he has conceded a necessary existent. (Alex O'Connor in the Oxford debate: “Do you believe in necessary existence?” “Yes.”) A second argument then shows it can't be the universe, which is made of parts.",
   "Step 4 · Put all contingent things in one set. The set depends on its members (“if the part is gone, the whole is gone”). A set of dependents is dependent, however large.",
   "Step 5 · What supplies the set's existence can't be a member (it would need explaining too) and can't be another contingent thing outside (the set has them all). So it is outside the set and necessary.",
   "Qurʾānic standard of truth: “It is the truth, just as you speak” (51:23): a fact you can't deny about yourself is the yardstick."],
  ["Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt","Qurʾān 51:23"],
  [
   N(S(1),"The chain is infinite, so it never needs a first member.","Infinity doesn't help. Rasmussen put it to Graham Oppy, the leading atheist philosopher of religion: an infinite past needs a self-sufficient foundation even more, or everything would have fallen out of existence. Oppy answered: “I accept that's right.” An infinite train of carriages without an engine still doesn't move.","Infinity doesn't matter",["Rasmussen vs Oppy debate","Hijab: dependency arguments “circumnavigate” infinity, time and causation"],["Joshua Rasmussen, How Reason Can Lead to God"]),
   N(S(2),"I'm a determinist: nothing could have been otherwise, so nothing is contingent.","Then each thing is fixed only by something outside it: “contingent in itself, necessary through another” (mumkin li-dhātihi, wājib li-ghayrihi). Being fixed from outside is exactly what dependent means.","Determinism concedes dependency",["All the Muslim thinkers (Ibn Sīnā, al-Ghazālī, Ibn Rushd, Ibn Taymiyya) made this distinction; many modern debaters don't."],[]),
   N(S(1),"Fine: the necessary being is the universe itself.","The universe is made of parts that can be taken apart and rearranged, and whatever is made of parts depends on its parts. So it can't be the self-sufficient being. (Ibn Sīnā had a second argument just for this.)","The universe isn't the Necessary",["Anything composed and decomposable is needy (Ibn Taymiyya)."],[]),
   N(cr('Burhān · Atharī note'),"So Ibn Sīnā proved our God?","He proved that a necessary existent exists, and then described it wrongly: no will, no real attributes, a world emanating eternally like rays from the sun, no knowledge of particulars. Al-Ghazālī declared him a disbeliever on several of these points, and the Atharī, Ashʿarī and Māturīdī schools all reject his creed. Ibn Taymiyya: even Pharaoh and the materialists accept “something necessary exists”; the Qurʾān's proof goes further, to a Creator who brought things into being by His will.","Useful step, wrong God",["Take the logical skeleton; reject his theology.","Allah was, and there was nothing other than Him (Bukhārī 3191): no eternal world beside Him."],["al-Ghazālī, Tahāfut al-Falāsifa (conclusion)","Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql","Bukhārī 3191"])
  ],
  {visual:{kind:'steps',items:[["There is existence","undeniable: even doubt exists"],["Contingent or necessary","no third option"],["If necessary","a Necessary Being exists"],["If contingent","the whole set is contingent too"],["So","a Necessary Being outside the set"]]},
   quotes:[Q('51:23','فَوَرَبِّ السَّمَاءِ وَالْأَرْضِ إِنَّهُ لَحَقٌّ مِّثْلَ مَا أَنَّكُمْ تَنطِقُونَ','By the Lord of the heaven and the earth, it is the truth, just as you speak.'),Q('52:35','أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ','Or were they created from nothing, or were they the creators [of themselves]?')]}),
 sum:"Something exists; dependents, even infinitely many, never explain themselves; so a Necessary Being exists. Take the logic, not Ibn Sīnā's theology."});

card(G+'/2-argument/dependency-vs-kalam',{title:"Why argue from dependency, not from a beginning?",k:"Ibn Sīnā vs al-Ghazālī/Craig · sessions 1–2",blurb:"The kalām argument needs three extra fights; the dependency argument needs none.",
 claim:"The best argument for God is the kalām: whatever begins to exist has a cause; the universe began; so it has a cause.",
 tree:N(S(2),
  "Use al-Ghazālī's kalām argument (made famous by William Lane Craig in 1979): whatever begins to exist has a cause, the universe began to exist, so it has a cause.",
  "It can work, but it rests on three things an informed atheist will attack for an hour each: that causation is real (Hume denies it), that time really flows (the A-theory; Craig needed 265 pages in Time and Eternity), and that an actual infinite is impossible. The dependency argument needs none of them, because dependence can be simultaneous and holds even for an infinite chain.",
  "Three fights you can skip",
  ["Causation: Hume says we only see one event follow another. Dependency: the cup is held up by the table right now; the ring moves with the finger (Ibn Sīnā's example).","Time: on Einstein's relativity some argue “before” and “after” are relative (B-theory, block universe). The dependency argument doesn't care which theory of time is true.","Infinity: the kalām must show an infinite past is impossible (Hilbert's hotel, al-Ghazālī's planets). Dependency: even an infinite set of dependents is dependent.","Hijab's debate rule: minimise disagreement; “don't fire a missile when a drone will do”.","There isn't just one kalām argument: Hijab counts dozens; Western writers like Quentin Smith and Graham Oppy treat “the kalām” as a single argument."],
  ["al-Ghazālī, al-Iqtiṣād fī al-Iʿtiqād","W. L. Craig, The Kalām Cosmological Argument (1979); Time and Eternity","Ibn Sīnā, al-Ishārāt"],
  [N(cr('Burhān · Atharī note'),"Isn't the kalām argument the Islamic one?","Two different things share the name. The Qurʾān's argument from things coming into being (we see things that were not, then were: 19:9; 52:35) is sound, and Ibn Taymiyya preferred it. What the Salaf rejected was the Muʿtazilī and Jahmī proof from “bodies and accidents”, which forced its users to deny Allah's attributes and acts. See “The proof from bodies and accidents”.","Origination yes, bodies-and-accidents no",[],["Ibn Taymiyya, Darʾ Taʿāruḍ"])],
  {visual:{kind:'compare',left:{title:"Kalām (al-Ghazālī, Craig)",items:[["Needs real causation","Hume attacks"],["Needs flowing time","A- vs B-theory"],["Needs no actual infinite","Hilbert's hotel"]]},right:{title:"Dependency (Ibn Sīnā rebuilt)",items:[["Needs only “X relies on Y”","simultaneous"],["Indifferent to time","works on any theory"],["Works even if infinite","dependents never add up"]]}}}),
 sum:"Kalām makes you prove causation, flowing time and no actual infinite; the dependency argument skips all three."});

/* ================= 3 · THE THINKERS ================= */
cur.ex(G+'/3-thinkers/timeline',{title:"Timeline: who answered whom",k:"1037 → 1328",blurb:"Everyone after Ibn Sīnā had to respond to him.",
 intro:"The course follows the chain of Muslim thinkers who argued about Ibn Sīnā's proof. Knowing who came after whom makes the debates easy to follow.",
 visual:{kind:'steps',items:[["Ibn Sīnā · d. 1037","Persia: the proof; emanation; no attributes"],["al-Ghazālī · d. 1111","Persia: refutes him; kalām; infinity impossible"],["Ibn Rushd · d. 1198","Andalus: defends Aristotle; corrects al-Ghazālī"],["Fakhr al-Dīn al-Rāzī · d. 1209/10","Rayy: Ashʿarī; matter & form; oneness argument"],["Naṣīr al-Dīn al-Ṭūsī · d. 1274","Shīʿī follower of Ibn Sīnā"],["Ibn Taymiyya · d. 1328","Damascus: refutes falāsifa and mutakallimūn alike"]]},
 cards:[
  ["Ibn Sīnā (Avicenna)","Polymath (the Canon of Medicine), architect of the Proof of the Truthful. Creed: considered a disbeliever by the three Sunni schools (eternal world, no bodily resurrection, no knowledge of particulars, no will).",["Aquinas' Third Way (from contingency) is generally traced to him."]],
  ["al-Ghazālī","Ashʿarī. In Tahāfut al-Falāsifa he refutes Ibn Sīnā, proves God's will by “particularisation” (why this rather than that?) and argues an actual infinite is impossible.",["The source of the modern kalām argument (via Craig)."]],
  ["Ibn Rushd (Averroes)","Andalusian judge and Aristotelian. In Tahāfut al-Tahāfut he defends the philosophers and shows some of al-Ghazālī's infinity arguments miss. Ibn Taymiyya was influenced by him on some points (J. Hoover)."],
  ["Fakhr al-Dīn al-Rāzī","Ashʿarī philosopher-exegete (Mafātīḥ al-Ghayb). Defended matter-and-form (hylomorphism) and the kalām proof from bodies; his anti-polytheism argument is used in the course against the Trinity. Gave reason priority over text when they seem to clash, which Ibn Taymiyya refuted in Darʾ Taʿāruḍ."],
  ["Ibn Taymiyya","Ḥanbalī, Atharī. Hadith master, fought against the Mongols, wrote much of his work in prison. Refuted both the philosophers and the mutakallimūn; prefers the Qurʾān's proofs; affirms the attributes and Allah's acts by His will."]
 ],
 sum:"Ibn Sīnā set the proof; al-Ghazālī, Ibn Rushd, al-Rāzī and Ibn Taymiyya each corrected it from their side.",
 credit:'Mohammed Hijab, “Inside My PhD Thesis” (sessions 3–5)',link:PL});

card(G+'/3-thinkers/can-infinity-exist',{title:"Can an actual infinite exist? al-Ghazālī vs Ibn Sīnā vs Ibn Rushd",k:"Infinity · session 3",blurb:"Hilbert's hotel, odd-and-even planets, and the “mapping” argument.",
 claim:"An infinite past (or an infinite multiverse) is possible, so there's no need for a first being.",
 tree:N(S(3),
  "Mathematicians use infinity all the time. Why can't there be infinitely many past events, or infinitely many universes?",
  "The three Muslim thinkers answer differently. Al-Ghazālī: you can't add to an infinite, so an infinite past is impossible (planets would have turned both an odd and an even number of times; Hilbert's hotel). Ibn Sīnā: the real problem is taking away: remove one member and the part would equal the whole. Only an infinite whose members are ordered and exist at the same time is impossible. Ibn Rushd: past revolutions no longer exist, so nothing is actually being added to an actual infinite.",
  "Three ways to deal with infinity",
  ["Al-Ghazālī: adding to an infinite (time moving forward) is “exhausting the inexhaustible”. Hilbert's hotel: is the infinite hotel full or not?","Ibn Sīnā's “mapping argument” (as explained by Mohammad Zarepour): two sets, one with a finite part removed; if both are “infinite” the part equals the whole.","Ibn Sīnā's two conditions: the members are ordered (first, second, third…) and coexist. An infinite multiverse of universes existing now meets both, so it is impossible.","Ibn Rushd (Tahāfut al-Tahāfut): al-Ghazālī's odd/even argument applies only to things that coexist.","Hijab: al-Ghazālī's approach isn't wrong but can't stand alone against a well-read atheist."],
  ["al-Ghazālī, Tahāfut al-Falāsifa","Ibn Rushd, Tahāfut al-Tahāfut","M. Zarepour on Avicenna's mapping argument"],
  [
   N(S(3),"You say God's knowledge is infinite. So you accept an actual infinite!","Ibn Sīnā's two conditions are about created things that are ordered and coexist; God's knowledge isn't a collection of created, countable parts. (Hijab: this objection came up in his South Africa debate, and al-Ghazālī's own answer to it wasn't satisfying, which is another reason to use the dependency route.)","God's knowledge is not a set of parts",[],[]),
   N(cr('Burhān · Atharī note'),"Then maybe the universe is eternal, as Ibn Sīnā and Ibn Rushd said.","No. “Allah was, and there was nothing other than Him” (Bukhārī 3191). Every created thing came to be after not being. Ibn Taymiyya held that Allah has always been able to act and create, while every created thing is preceded by non-existence; that is very different from Ibn Sīnā's world eternally emanating beside God.","No eternal world beside Allah",["In the course, students raised exactly this hadith; Hijab agreed the best arguments here are scriptural."],["Bukhārī 3191"])
  ],
  {visual:{kind:'compare',left:{title:"al-Ghazālī",items:[["Can't ADD to infinity","so no infinite past"],["Hilbert's hotel","odd/even planets"]]},right:{title:"Ibn Sīnā & Ibn Rushd",items:[["Can't REMOVE from an ordered, coexisting infinite","mapping argument"],["Past events don't coexist","so no contradiction there"]]}}}),
 sum:"An infinite of ordered, coexisting things (like an actual infinite multiverse) is impossible; an infinite past isn't refuted the same way, which is why the course argues from dependency."});

card(G+'/3-thinkers/bodies-and-accidents',{title:"The proof from “bodies and accidents”, and why the Salaf rejected it",k:"Kalām · al-Rāzī · session 4",blurb:"The most famous medieval kalām proof, its weak spot, and the Atharī verdict.",
 claim:"The Muʿtazilī and Ashʿarī proof from atoms, bodies and accidents is the classical Islamic proof of God.",
 tree:N(S(4),
  "Everything is made of indivisible atoms (jawhar fard) that are never free of accidents (aʿrāḍ) such as motion and rest. Accidents come and go, so they're originated; what is never free of originated things is originated; so all bodies, the whole world, began, and need a Creator. (The Muʿtazilī ʿAbd al-Jabbār's favourite argument; used by later Ashʿarīs.)",
  "Hijab: it's hardly used in modern debates because its premises (atomism, the accident theory) are disputed, and ʿAbd al-Jabbār's version commits the fallacy of composition. The Atharī verdict is stronger: the Salaf condemned this method because its own logic forced its users to deny Allah's attributes and acts. If “whatever has qualities and acts is a body, and bodies are originated”, then Allah's hearing, seeing, speech and istiwāʾ had to be explained away.",
  "Why the method fails",
  ["Key terms: jism = body; ʿaraḍ = accident (a quality that comes and goes); jawhar fard = indivisible atom.","Fakhr al-Dīn al-Rāzī defended matter-and-form (hylomorphism) and loosened Ashʿarī occasionalism to allow secondary causes.","Ibn Taymiyya affirmed real secondary causes (Allah creates through causes) against strict occasionalism (Majmūʿ al-Fatāwā vol. 8; Ibn al-Qayyim, Shifāʾ al-ʿAlīl).","Ibn Taymiyya's Darʾ Taʿāruḍ al-ʿAql wa al-Naql answers al-Rāzī's rule of putting reason before revealed text: sound reason never truly contradicts authentic text."],
  ["al-Rāzī, Nihāyat al-ʿUqūl","Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql","Ibn al-Qayyim, Shifāʾ al-ʿAlīl"],
  [N(cr('Burhān · Atharī note'),"Then the Salaf had no rational proof at all.","They had the Qurʾān's: “Were they created from nothing, or were they the creators?” (52:35), and the Bedouin's “the camel's droppings point to a camel”. Arguing from things we see come into being, and from their neediness, is the Qurʾānic method, and it leaves the attributes intact.","The Qurʾānic alternative",[],["Qurʾān 52:35; 35:15"])],
  {facts:[['jism','body'],['ʿaraḍ','accident (changing quality)'],['jawhar fard','indivisible atom'],['Verdict','Salaf: innovated method']]}),
 sum:"The bodies-and-accidents proof depends on disputed atomism and, by its own logic, denies Allah's attributes; the Qurʾān's argument from origination and neediness does not."});

card(G+'/3-thinkers/ibn-taymiyya-on-proving-god',{title:"Ibn Taymiyya on proving God",k:"Session 5",blurb:"The Qurʾān's proofs first, and why Ibn Sīnā's proof proves too little.",
 claim:"Ibn Taymiyya was against reason and philosophy.",
 tree:N(S(5),
  "Ibn Taymiyya just quoted texts. He was anti-rational, and Salafīs can't argue with atheists.",
  "Hijab calls him the thinker who made Salafism intellectually satisfying. He wrote al-Radd ʿalā al-Manṭiqiyyīn against Aristotelian logic, agreeing and disagreeing point by point, and Darʾ Taʿāruḍ al-ʿAql wa al-Naql to show sound reason agrees with revelation. His view: the best arguments for God are those in the Qurʾān, starting from things we see come into existence after not existing.",
  "His method",
  ["Against Ibn Sīnā: the Proof of the Truthful only shows “a necessary existent exists”, which even Pharaoh, the materialists (dahriyya) and the kalām people concede. First show something contingent, something that came to be, then argue to the One who brought it into being.","Adding dependent things to dependent things never yields something independent (no sum of the needy is self-sufficient).","Perfection argument (qiyās al-awlā): every perfection found in creation is more deserving of the Creator, “and to Allah belongs the highest description” (16:60).","Composition that negates self-sufficiency is only the kind that can be assembled and taken apart; real attributes aren't that.","Allah speaks when He wills: the attribute of speech is eternal while individual acts of speech occur when He wills; against those who denied letters and sound, and against the Muʿtazila's “created Qurʾān”."],
  ["Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql","al-Radd ʿalā al-Manṭiqiyyīn","Sharḥ al-ʿAqīda al-Iṣfahāniyya","Majmūʿ al-Fatāwā vol. 8 (causes, compatibilism)","Qurʾān 16:60"],
  [],
  {quotes:[Q('16:60','وَلِلَّهِ الْمَثَلُ الْأَعْلَىٰ','And to Allah belongs the highest description.')]}),
 sum:"Ibn Taymiyya argued rationally, but from the Qurʾān's signs: from what came to be, to its Creator, with all His attributes."});

cur.ex(G+'/3-thinkers/ibn-taymiyya-and-ibn-abd-al-wahhab',{title:"Sessions 6–7: Ibn Taymiyya and Ibn ʿAbd al-Wahhāb (side topic)",k:"Intra-Salafī history",blurb:"Two short sessions not about proving God: Hijab's historical claims, and the main reply.",
 intro:"Two sessions leave the argument to discuss Salafī history. Summarised here for completeness, as Hijab's claims, with the main counter-view.",
 cards:[
  {h:"Hijab's claims",short:"He argues that Muḥammad ibn ʿAbd al-Wahhāb (d. 1792) was stricter on takfīr than Ibn Taymiyya, who more readily excused people for ignorance, and that some modern groups mix incompatible ideas. Session 7 is a clarification after the controversy; he invites counter-evidence.",more:{credit:S(6).credit,link:S(6).link}},
  {h:"The main counter-view",short:"Many Salafī scholars hold that Ibn ʿAbd al-Wahhāb followed Ibn Taymiyya on excusing ignorance. In a letter he wrote: “We do not make takfīr of whoever worships the idol at the grave of ʿAbd al-Qādir… because of their ignorance and the absence of anyone to warn them.”",more:{src:["al-Durar al-Saniyya fī al-Ajwiba al-Najdiyya (letters of Ibn ʿAbd al-Wahhāb)"]}},
  {h:"Why it's here",short:"It's part of the playlist, but not part of the proof. The proof doesn't depend on any position in this debate."}
 ],
 sum:"A historical side debate; the proof of God doesn't hang on it.",
 credit:'Mohammed Hijab, “Inside My PhD Thesis” (sessions 6–7)',link:PL});

/* existing related cards */
mount('atheism/cause',G+'/2-argument','first-cause-classic');
mount('atheism/d-ia-arguments-for-god/t-argument-from-the-default',G+'/1-start','argument-from-the-default');
})();
