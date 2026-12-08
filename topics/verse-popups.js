/* Verse popups: every Bible or Qurʾān reference on the page (“John 10:30–33”, “Deut 13:6”, “1. Mose 3:5”, “Q 4:157”)
   becomes tappable. Tapping shows the full verse(s), the section heading and the verses around it.
   Text comes from verses.json, built by `node tools/build-verses.js` (KJV, BSB headings, Pickthall; all public domain),
   which is fetched only on the first tap. A card may also push its own text and context summaries:
     (window.VERSE_DATA=window.VERSE_DATA||[]).push({ verses:{'John 10:30':'…'}, ctx:[{b:'John',c:10,f:22,t:39,s:'…'}] });
   Card data wins over verses.json. Bare references (“8:58–59”) link only when they continue a list right after a
   full one (“John 5:18; 8:58–59”). Hebrew-numbered notes written “Heb. 13:9” are deliberately not linked. */
(()=>{
/* canonical name, USFM code, aliases (English + German). Order = canonical Bible order. */
const LIST=[
['Genesis','GEN','Gen','Gn','1 Mose','1 Mos','1 Mo'],['Exodus','EXO','Exod','Ex','2 Mose','2 Mos','2 Mo'],['Leviticus','LEV','Lev','Lv','3 Mose','3 Mos','3 Mo'],
['Numbers','NUM','Num','Nm','4 Mose','4 Mos','4 Mo'],['Deuteronomy','DEU','Deut','Dt','5 Mose','5 Mos','5 Mo'],['Joshua','JOS','Josh','Josua','Jos'],
['Judges','JDG','Judg','Richter','Ri'],['Ruth','RUT','Rut'],['1 Samuel','1SA','1 Sam','1 Sm'],['2 Samuel','2SA','2 Sam','2 Sm'],
['1 Kings','1KI','1 Kgs','1 Kings','1 Kön','1 Könige','1 Koenige'],['2 Kings','2KI','2 Kgs','2 Kön','2 Könige','2 Koenige'],
['1 Chronicles','1CH','1 Chr','1 Chron','1 Chronik','1 Chr'],['2 Chronicles','2CH','2 Chr','2 Chron','2 Chronik'],['Ezra','EZR','Esra','Esr'],
['Nehemiah','NEH','Neh','Nehemia'],['Esther','EST','Esth','Est'],['Job','JOB','Hiob','Ijob'],['Psalm','PSA','Psalms','Ps','Psa','Pss','Psalmen'],
['Proverbs','PRO','Prov','Prv','Sprüche','Spr'],['Ecclesiastes','ECC','Eccl','Eccles','Qoh','Prediger','Pred','Kohelet','Koh'],
['Song of Solomon','SNG','Song','Songs','Hoheslied','Hld'],['Isaiah','ISA','Isa','Jesaja','Jes'],['Jeremiah','JER','Jer','Jeremia'],
['Lamentations','LAM','Lam','Klagelieder','Klgl'],['Ezekiel','EZK','Ezek','Ezk','Hesekiel','Hes','Ezechiel','Ez'],['Daniel','DAN','Dan','Dn'],
['Hosea','HOS','Hos'],['Joel','JOL'],['Amos','AMO'],['Obadiah','OBA','Obad','Obadja','Obd'],['Jonah','JON','Jona','Jonas'],['Micah','MIC','Mic','Micha'],
['Nahum','NAM','Nah'],['Habakkuk','HAB','Hab','Habakuk'],['Zephaniah','ZEP','Zeph','Zefanja','Zef'],['Haggai','HAG','Hag'],
['Zechariah','ZEC','Zech','Sacharja','Sach'],['Malachi','MAL','Mal','Maleachi'],
['Matthew','MAT','Matt','Mt','Mat','Matthäus','Matthaeus'],['Mark','MRK','Mk','Mrk','Markus'],['Luke','LUK','Lk','Luk','Lukas'],
['John','JHN','Jn','Jhn','Joh','Johannes'],['Acts','ACT','Act','Apg','Apostelgeschichte'],['Romans','ROM','Rom','Römer','Roemer','Röm'],
['1 Corinthians','1CO','1 Cor','1 Co','1 Kor','1 Korinther'],['2 Corinthians','2CO','2 Cor','2 Co','2 Kor','2 Korinther'],['Galatians','GAL','Gal','Galater'],
['Ephesians','EPH','Eph','Epheser'],['Philippians','PHP','Phil','Php','Philipper'],['Colossians','COL','Col','Kol','Kolosser'],
['1 Thessalonians','1TH','1 Thess','1 Thes','1 Th','1 Thessalonicher'],['2 Thessalonians','2TH','2 Thess','2 Thes','2 Th','2 Thessalonicher'],
['1 Timothy','1TI','1 Tim','1 Ti','1 Timotheus'],['2 Timothy','2TI','2 Tim','2 Ti','2 Timotheus'],['Titus','TIT','Tit'],['Philemon','PHM','Phlm','Philem','Phm'],
['Hebrews','HEB','Heb','Hebr','Hebräer','Hebraeer'],['James','JAS','Jas','Jak','Jakobus','Jm'],['1 Peter','1PE','1 Pet','1 Pt','1 Petr','1 Petrus'],
['2 Peter','2PE','2 Pet','2 Pt','2 Petr','2 Petrus'],['1 John','1JN','1 Jn','1 Joh','1 Johannes'],['2 John','2JN','2 Jn','2 Joh','2 Johannes'],
['3 John','3JN','3 Jn','3 Joh','3 Johannes'],['Jude','JUD','Jud','Judas'],['Revelation','REV','Rev','Rv','Offenbarung','Offb','Apk']
];
const QURAN=['Qurʾān','Quran','Qurʾan','Qur’an','Qur’ān',"Qur'an","Qur'ān",'Qurʼan','Koran','Q','Surah','Sura','Sūra','Sūrah','Sure'];
const NCH=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const CH={'Qurʾān':114}; LIST.forEach((a,i)=>CH[a[0]]=NCH[i]);
const BOOKS={};
LIST.forEach(a=>[a[0],...a.slice(2)].forEach(x=>{BOOKS[x]=a[0];BOOKS[x+'.']=a[0];}));
QURAN.forEach(x=>{BOOKS[x]='Qurʾān';BOOKS[x+'.']='Qurʾān';});
delete BOOKS['Heb.']; delete BOOKS['Hebr.'];   /* “Heb. 13:9” = Hebrew numbering, not Hebrews */
const norm=k=>k.replace(/^([1-5])\.?\s?/,'$1 ');

/* card-provided data */
const V={}, CTX=[];
const absorb=d=>{ if(!d) return; Object.assign(V,d.verses||{}); (d.ctx||[]).forEach(c=>CTX.push(c)); };
const QD=window.VERSE_DATA=window.VERSE_DATA||[];
QD.forEach(absorb);
QD.push=function(...a){ a.forEach(absorb); return Array.prototype.push.apply(this,a); };

/* parser */
const W='A-Za-zäöüßÄÖÜʾʼ’\'āūīḥṣ';
const R='(?:\\s?[–-]\\s?(\\d{1,3})(?::(\\d{1,3}))?)?';   /* “–33” or, across chapters, “–53:12” */
const RX=new RegExp(`((?:[1-5]\\.? ?)?[A-ZÄÖÜ][${W}]+\\.?|Q\\.?) (\\d{1,3})(?::(\\d{1,3})${R})?|(\\d{1,3}):(\\d{1,3})${R}`,'g');
const GAP=/^[\s;,()]*(?:and|und|&)?[\s;,()]*$/i;
/* the book a token names, for chapter c; a stray number in front (“2 John 20:28”) is dropped
   when the numbered book has no such chapter but the plain one does */
function book(tok,c){
  const b=BOOKS[norm(tok)];
  if(b&&(!c||c<=CH[b])) return {b,skip:0};
  const m=tok.match(/^([1-5]\.? ?)(.+)$/), b2=m&&b&&BOOKS[m[2]];
  if(b2&&c&&c<=CH[b2]) return {b:b2,skip:m[1].length};
  return b&&!c?{b,skip:0}:null;
}
/* {i,j: span in text, b,c,f,t: book chapter from to, c2,t2: end chapter/verse of a range across chapters} */
const mk=(i,j,b,c,f,x,y)=>y?{i,j,b,c:+c,f:+f,t:999,c2:+x,t2:+y}:{i,j,b,c:+c,f:+f,t:x?+x:+f};
function parse(text){
  const out=[]; let last=null, lastEnd=-1, m; RX.lastIndex=0;
  while((m=RX.exec(text))){
    if(m[1]){
      const k=book(m[1],m[3]?+m[2]:0);
      if(!k){ if(m[3]) last=null; continue; }
      last=k.b; lastEnd=m.index+m[0].length;
      if(m[3]) out.push(mk(m.index+k.skip,lastEnd,k.b,m[2],m[3],m[4],m[5]));
    } else {
      if(last && +m[6]<=CH[last] && GAP.test(text.slice(lastEnd,m.index))){ lastEnd=m.index+m[0].length; out.push(mk(m.index,lastEnd,last,m[6],m[7],m[8],m[9])); }
      else last=null;
    }
  }
  return out.filter(r=>r.c>0&&r.f>0&&(r.c2?(r.c2>r.c&&r.c2-r.c<=2&&r.t2>0):(r.t>=r.f&&r.t-r.f<60)));
}
window.VersePop={parse,LIST,BOOKS,CH,V,CTX};
if(typeof document==='undefined'||!document.createTreeWalker) return;   /* build script stops here */

/* linking */
function wrap(node){
  const t=node.nodeValue; const refs=parse(t); if(!refs.length) return;
  const frag=document.createDocumentFragment(); let k=0;
  refs.forEach(r=>{
    if(r.i>k) frag.appendChild(document.createTextNode(t.slice(k,r.i)));
    const s=document.createElement('v-ref'); s.className='vp-ref'; s.tabIndex=0; s.setAttribute('role','button');
    s.dataset.b=r.b; s.dataset.c=r.c; s.dataset.f=r.f; s.dataset.t=r.t; if(r.c2){ s.dataset.c2=r.c2; s.dataset.t2=r.t2; } s.textContent=t.slice(r.i,r.j);
    frag.appendChild(s); k=r.j;
  });
  if(k<t.length) frag.appendChild(document.createTextNode(t.slice(k)));
  node.parentNode.replaceChild(frag,node);
}
const SKIP='a,script,style,textarea,input,select,v-ref,.vp-pop,#results,.bar,#gate,button.card,.door,.opt,.pillar,nav,.lb-nav';
function scan(root){
  if(!root) return;
  if(root.nodeType===3){ if(root.parentElement&&!root.parentElement.closest(SKIP)&&/\d:\d/.test(root.nodeValue)) wrap(root); return; }
  if(root.nodeType!==1||root.closest(SKIP)) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\d:\d/.test(n.nodeValue)&&!n.parentElement.closest(SKIP)?1:3});
  const L=[]; while(w.nextNode()) L.push(w.currentNode); L.forEach(wrap);
}
const pending=new Set(); let raf=0;
function schedule(n){ pending.add(n); if(!raf) raf=requestAnimationFrame(()=>{ raf=0; const a=[...pending]; pending.clear(); a.forEach(x=>{ if(x.isConnected) scan(x); }); }); }

/* verses.json, fetched on first tap */
let DB=null, dbP=null;
const loadDB=()=>dbP||(dbP=fetch('verses.json').then(r=>r.ok?r.json():null).catch(()=>null).then(d=>DB=d));

/* styles */
const css=document.createElement('style');
css.textContent=`.vp-ref{display:inline;font:inherit;background:none;padding:0;margin:0;border-radius:0;cursor:pointer;border-bottom:1px dotted var(--gold,#d4a84b);color:inherit;transition:color .15s}
.vp-ref:hover,.vp-ref:focus-visible{color:var(--gold,#d4a84b);outline:none}
.vp-pop{position:fixed;z-index:2147483000;width:min(460px,calc(100vw - 24px));max-height:min(72vh,600px);overflow:auto;background:linear-gradient(180deg,#17171c,#101014);
 border:1px solid rgba(212,168,75,.35);border-radius:12px;box-shadow:0 30px 80px -20px rgba(0,0,0,.9);color:var(--paper,#ece2c8);font-family:var(--sans,system-ui);
 padding:16px 18px 14px;opacity:0;transform:translateY(6px);transition:opacity .18s,transform .18s;text-align:left}
.vp-pop.on{opacity:1;transform:none}
.vp-pop .vp-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:8px;padding-right:30px}
.vp-pop .vp-h b{font-family:var(--serif,Georgia);font-size:21px;font-weight:600;color:var(--gold,#d4a84b)}
.vp-pop .vp-h small{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mute,rgba(236,226,200,.58))}
.vp-pop .vp-x{position:absolute;top:8px;right:10px;background:none;border:0;color:var(--mute,#aaa);font-size:18px;cursor:pointer;padding:4px 6px}
.vp-pop .vp-sec{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold,#d4a84b);margin-bottom:8px}
.vp-pop .vp-t{font-family:var(--serif,Georgia);font-size:17px;line-height:1.5}
.vp-pop .vp-t .dim{color:rgba(236,226,200,.5);font-size:15px}
.vp-pop .vp-t sup{font-family:var(--sans,system-ui);font-size:10px;color:var(--gold,#d4a84b);margin-right:3px}
.vp-pop .vp-c{margin-top:12px;padding-top:10px;border-top:1px solid var(--line,rgba(236,226,200,.12));font-size:13.5px;line-height:1.55;color:rgba(236,226,200,.82)}
.vp-pop .vp-c i{display:block;font-style:normal;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold,#d4a84b);margin-bottom:4px}
.vp-pop .vp-miss{color:var(--mute,#aaa);font-size:14px}
@media (max-width:600px){.vp-pop{left:8px!important;right:8px;top:auto!important;bottom:8px;width:auto;max-height:64vh}}`;
document.head.appendChild(css);

/* popup */
let pop=null, openedAt=0, cur=null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function close(){ if(pop){ pop.remove(); pop=null; cur=null; } }
function render(el){
  const b=el.dataset.b, c=+el.dataset.c, f=+el.dataset.f, t=+el.dataset.t, c2=+el.dataset.c2||0, t2=+el.dataset.t2||0, Q=b==='Qurʾān';
  const own=(cc,v)=>V[b+' '+cc+':'+v];
  const useOwn=own(c,f)!=null;
  const get=(cc,v)=>{ const ch=DB&&DB.v&&DB.v[b+' '+cc]||{}; return useOwn?(own(cc,v)??ch[v]):(ch[v]??own(cc,v)); };
  const tr=useOwn&&Q?'Saheeh International':(Q?(DB&&DB.tr&&DB.tr.quran||'Pickthall'):'KJV');
  const line=(cc,v,cls,mark)=>{ const x=get(cc,v); return x!=null?`<span class="${cls||''}"><sup>${mark?cc+':':''}${v}</sup>${esc(x)}</span>`:''; };
  const main=[];
  if(c2){ for(let v=f;get(c,v)!=null;v++) main.push(line(c,v)); for(let v=1;v<=t2;v++){ const x=line(c2,v,'',v===1); if(x) main.push(x); } }
  else for(let v=f;v<=t;v++){ const x=line(c,v); if(x) main.push(x); }
  const before=[f-2,f-1].filter(v=>v>0).map(v=>line(c,v,'dim')).join(' ');
  const after=(c2?[t2+1,t2+2].map(v=>line(c2,v,'dim')):[t+1,t+2].map(v=>line(c,v,'dim'))).join(' ');
  let sec='';
  if(Q){ const s=DB&&DB.s&&DB.s[c]; if(s) sec=`Sūra ${c} · ${esc(s[0])} (${esc(s[1])}) · ${esc(s[2])}`; }
  else { const hs=DB&&DB.h&&DB.h[b+' '+c]; if(hs){ let h=null; hs.forEach(x=>{ if(x[0]<=f) h=x[1]; }); if(h) sec=esc(h); } }
  const cx=CTX.filter(x=>x.b===b&&x.c===c&&x.f<=f&&x.t>=f).sort((p,q)=>(p.t-p.f)-(q.t-q.f))[0];
  const body=main.length
    ? `${sec?`<div class="vp-sec">${sec}</div>`:''}<div class="vp-t">${before?before+' ':''}${main.join(' ')}${after?' '+after:''}</div>${cx?`<div class="vp-c"><i>Context · ${esc(b)} ${cx.c}:${cx.f}–${cx.t}</i>${esc(cx.s)}</div>`:''}`
    : `<div class="vp-miss">${!(DB||useOwn)?'Loading…':(DB&&DB.v&&DB.v[b+' '+c]?'There is no such verse in the English (KJV) numbering. Hebrew Bibles number some chapters differently, so this may be a Hebrew verse number.':'This verse is not in the verse file yet (run node tools/build-verses.js).')}</div>`;
  pop.innerHTML=`<button class="vp-x" aria-label="Close">✕</button><div class="vp-h"><b>${esc(b)} ${c}:${f}${c2?'–'+c2+':'+t2:(t>f?'–'+t:'')}</b><small>${tr}</small></div>${body}`;
}
function place(el){
  const r=el.getBoundingClientRect(), pw=pop.offsetWidth, ph=pop.offsetHeight;
  let x=Math.min(Math.max(12,r.left), innerWidth-pw-12), y=r.bottom+8;
  if(y+ph>innerHeight-12) y=Math.max(12,r.top-ph-8);
  pop.style.left=x+'px'; pop.style.top=y+'px';
}
function open(el){
  close(); cur=el;
  pop=document.createElement('div'); pop.className='vp-pop'; pop.setAttribute('role','dialog');
  render(el); document.body.appendChild(pop); openedAt=Date.now(); place(el);
  requestAnimationFrame(()=>pop&&pop.classList.add('on'));
  if(!DB) loadDB().then(()=>{ if(pop&&cur===el){ render(el); place(el); } });
}
const hit=e=>{ const el=e.target.closest&&e.target.closest('.vp-ref'); if(!el) return null; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); return el; };
addEventListener('click',e=>{
  if(pop&&e.target.closest('.vp-x')){ e.stopPropagation(); close(); return; }
  const el=hit(e); if(el){ open(el); return; }
  if(pop&&!e.target.closest('.vp-pop')) close();
},true);
['pointerdown','mousedown','touchstart'].forEach(ev=>addEventListener(ev,e=>{ if(e.target.closest&&(e.target.closest('.vp-ref')||e.target.closest('.vp-pop'))) e.stopPropagation(); },true));
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&pop){ e.stopImmediatePropagation(); e.preventDefault(); close(); }
  else if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains('vp-ref')){ e.preventDefault(); e.stopImmediatePropagation(); open(document.activeElement); }
},true);
addEventListener('scroll',e=>{ if(pop&&innerWidth>600&&Date.now()-openedAt>500&&!(e.target&&e.target.closest&&e.target.closest('.vp-pop'))) close(); },true);

const start=()=>{ scan(document.body); new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(schedule))).observe(document.body,{childList:true,subtree:true}); };
if(document.body) start(); else addEventListener('DOMContentLoaded',start);
})();
