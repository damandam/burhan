/* Proving God — 8 hand-drawn diagrams (SVG, shots/pg-*.svg) attached to the course cards (2026-11-30).
   Generator: /private/tmp/claude-501/svg/make.py (kept in PROGRESS notes). */
(()=>{
const {cr,N,enhance}=window.B;
const D=(f,cap)=>({src:'shots/'+f,cap});
const ME=cr('Burhān · diagram based on Mohammed Hijab, “Inside My PhD Thesis”');
const FLOW=D('pg-proof-flow.svg','Flowchart: Ibn Sīnā’s Proof of the Truthful, from “there is existence” to “a Necessary Being exists”.');
const SET=D('pg-set-of-dependents.svg','Model: every member of the collection “needs”; the whole collection needs a Giver outside it (35:15).');
const TRAIN=D('pg-train.svg','Infinity doesn’t help: endless carriages without an engine never move.');
const INF=D('pg-infinity.svg','Infinity: al-Ghazālī (adding) vs Ibn Sīnā (removing), and Ibn Rushd’s point.');
const KINDS=D('pg-dependence-kinds.svg','Which “depends on” proves God: external neediness vs a mere distinction.');
const TREE=D('pg-objection-tree.svg','If the atheist says … answer …: the main objections at a glance.');
const TIME=D('pg-timeline.svg','Timeline: who answered whom, 1037 → 1328.');
const ONE=D('pg-oneness.svg','Why there can’t be two necessary beings (the “moustache” argument).');

/* debate cards: diagrams show as thumbnails right under the first answer */
enhance("Ibn Sīnā's “Proof of the Truthful”, step by step",[],{shots:[FLOW,SET,TRAIN]});
enhance("Can an actual infinite exist? al-Ghazālī vs Ibn Sīnā vs Ibn Rushd",[],{shots:[INF,TRAIN]});
enhance("Russell: “fallacy of composition” and “the universe just is”",[],{shots:[TRAIN,SET]});
enhance("Can there be more than one God? Oneness and the Trinity",[],{shots:[ONE]});
enhance("Why argue from dependency, not from a beginning?",[],{shots:[FLOW,INF]});
enhance("“Your argument backfires on God”: special pleading, parts, change",[],{shots:[KINDS,TREE]});
enhance("Leibniz and the principle of sufficient reason",[],{shots:[SET]});
enhance("Hume: “we never see causation”",[],{shots:[KINDS,TRAIN]});

/* explainer cards: put a "Diagram" point FIRST, so the picture is the first thing to tap */
const first=(title,h,shot)=>(window.AFTER=window.AFTER||[]).push(D0=>{ (function w(n){ for(const c of Object.values(n.children||{})){
  if(c.article&&c.title===title&&c.article.type==='explainer'&&!(c.article.cards||[]).some(k=>k.h==='Diagram · '+h))
    (c.article.cards=c.article.cards||[]).unshift({h:'Diagram · '+h,short:shot.cap+' Tap to open.',p:[shot.cap],more:Object.assign({shots:[shot]},ME)});
  w(c);} })({children:D0}); });
first("The whole course on one page","The proof as a flowchart",FLOW);
first("What does “depends on” really mean?","Two kinds of dependence",KINDS);
first("The objections at a glance","Objection → answer",TREE);
first("Timeline: who answered whom","Who answered whom",TIME);
first("Glossary: the words you need","The whole collection needs a giver",SET);
})();
