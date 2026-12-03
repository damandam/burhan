/* Slavery card: adds the primary sources from Noel's PDF "Die Behandlung von Sklavinnen im islamischen Recht"
   (Bukhārī 6949 with scan, Qurʾān 4:36, the forced-prostitution clause of 24:33, mukātaba as a duty, al-Mughnī 12/347–348)
   and corrects the attribution of al-Minhāj fī Shuʿab al-Īmān (al-Ḥalīmī, not al-Bayhaqī). — 2026-12-03 */
(()=>{
const SHOT={src:'shots/slavery-bukhari-6949-umar-flogs-rapist.webp',cap:'Ṣaḥīḥ al-Bukhārī 6949: ʿUmar flogs and exiles the state slave who raped a slave girl from the khumus, and does not punish her “because he forced her”; al-Zuhrī on the fine and the ḥadd.'};
const PDF='Noel, “Die Behandlung von Sklavinnen im islamischen Recht” (PDF, translated from German)';

(window.AFTER=window.AFTER||[]).push(D=>{
  let art=null;
  const isIt=a=>a&&a.tree&&(a.tree.next||[]).some(b=>(b.they||'').startsWith('Islam allowed sex slavery'));
  (function w(n){ for(const c of Object.values(n.children||{})){ if(!art&&isIt(c.article)) art=c.article; w(c); } })({children:D});
  if(!art){ console.warn('slavery-coercion: Slavery card not found'); return; }
  const kids=art.tree.next||[], find=s=>kids.find(b=>(b.they||'').startsWith(s));
  const add=(node,{p,src,shots})=>{ if(!node) return console.warn('slavery-coercion: branch not found'); const m=node.more=node.more||{};
    if(p) m.p=[].concat(m.p||[],p); if(src) m.src=[].concat(m.src||[],src); if(shots) m.shots=[].concat(m.shots||[],shots);
    m.credit=(m.credit?m.credit+' · ':'')+PDF; };
  const fixHalimi=node=>{ const m=node&&node.more; if(!m) return;
    m.p=(m.p||[]).map(t=>t.replace('Al-Bayhaqī (al-Minhāj fī Shuʿab al-Īmān','Al-Ḥalīmī (al-Minhāj fī Shuʿab al-Īmān'));
    m.src=(m.src||[]).map(t=>t.replace('al-Bayhaqī, al-Minhāj fī Shuʿab al-Īmān','al-Ḥalīmī, al-Minhāj fī Shuʿab al-Īmān')); };

  const conc=find('Islam allowed sex slavery');
  fixHalimi(conc);
  add(conc,{
    p:["Bukhārī 6949 (Ṣafiyya bint Abī ʿUbayd): a male slave of the state forced himself on a slave girl from the khumus until he deflowered her. ʿUmar had him flogged with the ḥadd and exiled him, and did not flog her, “because he had forced her”. The case was judged by the caliph himself: the rape of a slave woman was a crime, and the victim was not punished.",
       "In the same chapter al-Zuhrī rules that a free man who rapes a virgin slave woman pays a fine equal to her value (the loss of her virginity) and is flogged; if she was not a virgin, there is no fine, but he still receives the ḥadd.",
       "Ibn Qudāma (al-Mughnī 12/347–348): there is no ḥadd on a woman who is forced, by the ḥadīth “My ummah is pardoned for mistakes, forgetfulness and what they are coerced into.” In ʿUmar's time slave women were coerced by young men of the ruling class; ʿUmar punished the men and not the women.",
       "Qurʾān 24:33: “Do not force your slave girls into prostitution when they wish to stay chaste, seeking the goods of this world.” Muslim 3029: the verse came down about ʿAbdullāh ibn Ubayy, who wanted to make his slave girls Musayka and Umayma earn money this way. The Qurʾān forbade the very trade critics accuse it of."],
    src:["Bukhārī 6949","Ibn Qudāma, al-Mughnī 12/347–348","Qurʾān 24:33","Muslim 3029"],
    shots:[SHOT]});

  add(find('Slaves were just property'),{
    p:["Qurʾān 4:36 puts slaves in the same command as parents and neighbours: “Worship Allah and associate nothing with Him, and do good to parents, relatives, orphans, the poor, the near and the far neighbour, the companion at your side, the traveller, and those your right hands possess. Allah does not love the arrogant and boastful.”"],
    src:["Qurʾān 4:36"]});

  add(find('So why didn'),{
    p:["Is granting the mukātaba only a recommendation? Ibn Kathīr on 24:33 records both views: most scholars held it recommended, while ʿAṭāʾ, ʿAmr ibn Dīnār and others held that the owner must agree when the slave asks and he sees good in him. Bukhārī reports (in the chapter on the mukātab) that Sīrīn asked Anas for a freedom contract, Anas refused, and ʿUmar struck Anas with his whip and recited the verse."],
    src:["Tafsīr Ibn Kathīr on 24:33","Bukhārī, Kitāb al-Mukātab"]});
});
})();
