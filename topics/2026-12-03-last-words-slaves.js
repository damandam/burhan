/* The Prophet's ﷺ last words: "The prayer, and those your right hands possess" — from Noel's isnād-map screenshots
   (Anas, Umm Salama/Safīna, ʿAlī; al-Arnaʾūṭ ṣaḥīḥ li-ghayrihi) and a note on mā malakat aymānukum. 2026-12-03.
   New card in islam/prophet, also shown in islam/morality/slavery; adds one point + the isnād map to the Slavery card. */
(()=>{
const {cr,N,card,mount}=window.B;
const S=f=>'shots/last-words-'+f+'.webp';
const SRC=cr('Noel, isnād-map screenshots (Anas, Umm Salama, Safīna, ʿAlī) and al-Arnaʾūṭ’s grading');
const SH={
  map:{src:S('isnad-map-companions'),cap:'Isnād map of the report: the Companions it comes through (Umm Salama, ʿAlī, Safīna, ʿĀʾisha, Abū Saʿīd al-Khudrī, Anas, ʿĀmir ibn Wāthila). Dashed lines are weaker chains.'},
  grade:{src:S('arnaut-sahih-li-ghayrihi'),cap:'Shuʿayb al-Arnaʾūṭ (Musnad Aḥmad, Risāla ed., 44/315): «حديث صحيح لغيره», authentic through its supporting chains.'},
  anas:{src:S('anas-ibn-majah-2697'),cap:'Anas ibn Mālik: “The prayer, and those your right hands possess”, until the words rattled in his chest (Ibn Mājah 2697; Aḥmad 11945).'},
  umm:{src:S('umm-salama-safina-ibn-majah-1625'),cap:'Umm Salama (via Safīna): he kept saying “The prayer, and those your right hands possess” in his last illness until his tongue could no longer utter it (Ibn Mājah 1625; Aḥmad 25888; al-Ṭabarānī, al-Kabīr).'},
  ali:{src:S('ali-abu-dawud-5156'),cap:'ʿAlī ibn Abī Ṭālib: the last words he spoke were “The prayer, the prayer! Fear Allah regarding those your right hands possess” (Abū Dāwūd 5156; Aḥmad 572).'}
};

card('islam/prophet/last-words-prayer-and-slaves',{
  title:"His last words: “The prayer, and those your right hands possess”",
  k:"Ibn Mājah 1625, 2697 · Abū Dāwūd 5156",
  blurb:"On his deathbed the Prophet ﷺ kept repeating two things: the prayer, and care for slaves.",
  claim:"Islam saw slaves as mere property, and the Prophet ﷺ did not care about them.",
  tree:N(SRC,
    "Islam treated slaves as property. Nothing in the Prophet's ﷺ own priorities shows real concern for them.",
    "His very last instruction, repeated until he could no longer speak, was “The prayer, the prayer, and those your right hands possess”, and in ʿAlī's wording, “fear Allah regarding those your right hands possess.” Several Companions report it, and al-Arnaʾūṭ grades it authentic. The last thing he put next to the prayer was the duty to the weakest people in the household.",
    "The deathbed instruction",
    [
      "Anas ibn Mālik: “What the Messenger of Allah ﷺ most enjoined when he was dying and breathing his last was: the prayer, and those your right hands possess” (Ibn Mājah 2697; Aḥmad 11945).",
      "Umm Salama: he used to say in his final illness “The prayer, and those your right hands possess”, and kept saying it until his tongue could no longer utter it (Ibn Mājah 1625; Aḥmad 25888, 26050; al-Ṭabarānī, al-Kabīr).",
      "ʿAlī ibn Abī Ṭālib: “The last words the Messenger of Allah ﷺ spoke were: The prayer, the prayer! Fear Allah regarding those your right hands possess” (Abū Dāwūd 5156; Aḥmad 572; al-Adab al-Mufrad 158).",
      "It matches the rest of his teaching on slaves: “They are your brothers… feed them from what you eat and clothe them from what you wear” (Bukhārī 30), and whoever slaps his slave must free him (Muslim 1657)."
    ],
    ["Ibn Mājah 1625, 2697","Abū Dāwūd 5156","Musnad Aḥmad 572, 11945, 25888, 26050","al-Adab al-Mufrad 158","al-Ṭabarānī, al-Muʿjam al-Kabīr","Bukhārī 30","Muslim 1657"],
    [
      N(SRC,
        "That is a single weak report.",
        "It is not a single report. It comes through several Companions (Anas, Umm Salama, ʿAlī, and further chains through Safīna, ʿĀʾisha, Abū Saʿīd al-Khudrī and ʿĀmir ibn Wāthila), in Ibn Mājah, Abū Dāwūd, Aḥmad and al-Ṭabarānī. Some chains are weak on their own, but together they support each other: Shuʿayb al-Arnaʾūṭ grades it ṣaḥīḥ li-ghayrihi, authentic through its supporting chains.",
        "Chains and grade",
        [
          "Ṣaḥīḥ li-ghayrihi means a report whose own chain falls a little short, raised to authentic by other independent chains of the same meaning.",
          "The wording varies (“the prayer and those your right hands possess”; “the prayer, the prayer”; “fear Allah regarding…”), but every version has the same two things, which is what independent transmission looks like.",
          "Three different Companions describe the same scene: he kept repeating it until it rattled in his chest and he could not get the words out."
        ],
        ["Musnad Aḥmad, ed. al-Arnaʾūṭ, 44/315","Ibn Mājah 1625, 2697","Abū Dāwūd 5156"],
        [],
        {shots:[SH.grade,SH.map,SH.anas,SH.umm,SH.ali]}),
      N(SRC,
        "“Those your right hands possess” means his sex slaves. So even on his deathbed he was thinking about his concubines.",
        "No. Mā malakat aymānukum means everyone a person owns: men, women and children. The relative pronoun mā is not feminine, and the Qurʾān uses the phrase for male slaves and for women's slaves, who could never be concubines. And he says “aymānukum”, your right hands, addressing the whole community, not his own household. In ʿAlī's wording the point is explicit: “fear Allah regarding” them, a duty toward them.",
        "What mā malakat aymānukum means",
        [
          "Grammar · mā (“what, whom”) carries no gender. Used of people in this idiom it covers all who are owned.",
          "Qurʾān 24:31 · a woman may appear uncovered before “what their right hands possess” (mā malakat aymānuhunna). A woman's slave can never be her sexual partner in Islamic law, so the phrase cannot mean “sex slaves”.",
          "Qurʾān 24:58 · “Let those your right hands possess… ask your permission at three times” before entering: household servants, male and female.",
          "Qurʾān 4:36 · “Do good to… those your right hands possess”, in the same list as parents, orphans and neighbours.",
          "Context · the instruction is “fear Allah regarding them” (ʿAlī), which is about their rights, not their use."
        ],
        ["Qurʾān 4:36, 24:31, 24:58","Abū Dāwūd 5156"],
        [])
    ],
    {shots:[SH.anas,SH.umm,SH.ali]}
  ),
  sum:"Several Companions report that the Prophet's ﷺ last words were “the prayer, and those your right hands possess” (ṣaḥīḥ li-ghayrihi, al-Arnaʾūṭ). The phrase covers all slaves, men and women, and the instruction is to fear Allah regarding them."
});

mount('islam/prophet/last-words-prayer-and-slaves','islam/morality/slavery','last-words-prayer-and-slaves');

/* Slavery card, "Slaves were just property" branch: add the corroboration and the isnād map */
(window.AFTER=window.AFTER||[]).push(D=>{
  let art=null; const isIt=a=>a&&a.tree&&(a.tree.next||[]).some(b=>(b.they||'').startsWith('Islam allowed sex slavery'));
  (function w(n){ for(const c of Object.values(n.children||{})){ if(!art&&isIt(c.article)) art=c.article; w(c); } })({children:D});
  const b=art&&(art.tree.next||[]).find(x=>(x.they||'').startsWith('Slaves were just property'));
  if(!b){ console.warn('last-words: Slavery branch not found'); return; }
  const m=b.more=b.more||{};
  m.p=[].concat(m.p||[],["The last-words report is not a single narration: Anas (Ibn Mājah 2697), Umm Salama (Ibn Mājah 1625) and ʿAlī (Abū Dāwūd 5156) all report it, and al-Arnaʾūṭ grades it ṣaḥīḥ li-ghayrihi. See the card “His last words: ‘The prayer, and those your right hands possess’”."]);
  m.src=[].concat(m.src||[],["Ibn Mājah 1625, 2697","Abū Dāwūd 5156","Musnad Aḥmad, ed. al-Arnaʾūṭ, 44/315"]);
  m.shots=[].concat(m.shots||[],[SH.map,SH.grade]);
});
})();
