/* Mark 13:32 → two natures: when the Christian answers "he didn't know as man, he knew as God",
   the hour card now hands the conversation to the full two-natures cards ("Fully God and fully man?",
   the 5-premise yes-ladder, and "Does the two-natures doctrine make sense?") with tappable card links
   (topics/card-links.js). Added 2026-12-08 at Noel's request. */
(()=>{
const {cr,N}=window.B;
const C=cr('Burhān · “Fully God and fully man?” (5-premise yes-ladder) & “Does the two-natures doctrine make sense?”');
(window.CARD_LINK_ALIASES=window.CARD_LINK_ALIASES||{})['Ganz Gott und ganz Mensch?']='Fully God and fully man?';

const node=()=>Object.assign(N(C,
  "Fine: Jesus is one person with two natures (the Hypostatic Union, Chalcedon 451). As God he knew the Hour; as man he didn't. No contradiction.",
  "Now the debate is no longer about Mark 13:32, it is about the two natures. Don't argue it inside this verse. Switch to the 5-premise yes-ladder: get a “yes” to all five premises first (P5 is this very verse), and only then let them say “Hypostatic Union”. Every way out of it forces them to drop one of their own premises.",
  "They took the two-natures route → go to the full two-natures cards",
  [
    "→ Open card: “Fully God and fully man?”",
    "→ Open card: “Does the two-natures doctrine make sense?”",
    "P1 · No contradictions: nothing can both know and not know the same thing at the same time.",
    "P2 · Jesus is ONE person, one “I”, not two (Chalcedon, against Nestorius).",
    "P3 · Persons know and speak, not abstract natures. It is the “I” in Mark 13:32 that says “nor the Son”.",
    "P4 · “Fully God” means omniscient and unchanging (Malachi 3:6; Psalm 147:5).",
    "P5 · In the Gospels Jesus did not know the Hour (Mark 13:32) and grew in wisdom (Luke 2:52).",
    "Their 6 escape routes are answered on the ladder card: the “qua” move, the body–soul analogy, Pawl's redefinition of “immutable”, two minds (Morris and Craig), kenosis, and “it's a mystery”. Each breaks P1, P2, P3 or P4.",
    "Short version for a live debate: “Who said ‘I don't know’? If it was the one person, then the one person didn't know. If it was only the human nature, then a nature is speaking as a person and you have two persons.”"
  ],
  ["Mark 13:32","Luke 2:52","Malachi 3:6","Psalm 147:5","Council of Chalcedon (451)"],
  [],
  {visual:{kind:'steps',items:[
    ['P1 · No contradictions','yes?'],['P2 · One person, one “I”','yes?'],['P3 · Persons know, not natures','yes?'],
    ['P4 · Fully God = omniscient','yes?'],['P5 · Jesus didn\'t know the Hour','yes?'],['Now: “Hypostatic Union”','which premise do you give up?']]}}),
  {optWho:'If they take this route', optLabel:'“As God he knew, as man he didn\'t: two natures, one person!”'});

const isHour=c=>c&&c.article&&/^Mark 13:32: the Son doesn't know the hour$/i.test(c.title||'');
const MARK=/human nature|two natures|hypostatic|as man|qua man|according to his human/i;

(window.AFTER=window.AFTER||[]).push(D=>{
  const seen=new Set();
  (function w(n){ for(const c of Object.values(n.children||{})){
    if(isHour(c)&&!seen.has(c.article)&&c.article.tree){
      seen.add(c.article);
      const root=c.article.tree; let added=0;
      /* hang it under every branch where they already said "as man / human nature" */
      (function walk(t,depth){
        if(depth>0&&MARK.test((t.they||'')+' '+(t.optLabel||''))){ t.next=(t.next||[]).concat(node()); added++; return; }
        (t.next||[]).forEach(x=>walk(x,depth+1));
      })(root,0);
      /* the card has no such branch (or the root itself is that claim): add it at the top level */
      if(!added) root.next=(root.next||[]).concat(node());
      /* and point to it from the card's first drawer */
      root.more=root.more||{};
      root.more.p=[].concat(root.more.p||[],["If they answer “he didn't know as man, only as God”, the debate has moved to the two natures. → Open card: “Fully God and fully man?”"]);
    }
    w(c); } })({children:D});
});
})();
