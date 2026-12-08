/* Verse popups: any Bible or Qurʾān reference on the page (e.g. “John 10:30–33”, “Deut 13:6”, “Qurʾān 19:36”)
   becomes tappable when its verse text is known; tapping shows the full verse(s) plus a short context summary.
   Data comes from card files:
     (window.VERSE_DATA=window.VERSE_DATA||[]).push({
       verses:{'John 10:30':'I and my Father are one.', …},            // canonical book names, see BOOKS below
       ctx:[{b:'John',c:10,f:22,t:39,s:'Short summary of the passage around these verses.'}]
     });
   A reference links only if at least its first verse is in the data. Bare references (“8:58–59”) link only
   when they continue a list right after a full one (“John 5:18; 8:58–59”). */
(()=>{
const BOOKS={};
[['Genesis','Gen','Gn'],['Exodus','Exod','Ex'],['Leviticus','Lev'],['Numbers','Num'],['Deuteronomy','Deut','Dt'],
 ['Joshua','Josh'],['Judges','Judg'],['1 Samuel','1 Sam'],['2 Samuel','2 Sam'],['1 Kings','1 Kgs'],['2 Kings','2 Kgs'],
 ['2 Chronicles','2 Chr'],['Job'],['Psalm','Psalms','Ps','Psa'],['Proverbs','Prov'],['Isaiah','Isa'],['Jeremiah','Jer'],
 ['Ezekiel','Ezek'],['Daniel','Dan'],['Hosea','Hos'],['Joel'],['Micah','Mic'],['Zechariah','Zech'],['Malachi','Mal'],
 ['Matthew','Matt','Mt'],['Mark','Mk'],['Luke','Lk'],['John','Jn'],['Acts'],['Romans','Rom'],['1 Corinthians','1 Cor'],
 ['2 Corinthians','2 Cor'],['Galatians','Gal'],['Philippians','Phil'],['Colossians','Col'],['Hebrews'],['1 John'],['Revelation','Rev'],
 ['Qurʾān','Quran','Qur’an',"Qur'an",'Qurʼan']
].forEach(a=>a.forEach(x=>{BOOKS[x]=a[0];BOOKS[x+'.']=a[0];}));
const TR=b=>b==='Qurʾān'?'Saheeh International':'KJV';

const V={}, CTX=[];
const absorb=d=>{ if(!d) return; Object.assign(V,d.verses||{}); (d.ctx||[]).forEach(c=>CTX.push(c)); };
const Q=window.VERSE_DATA=window.VERSE_DATA||[];
Q.forEach(absorb);
Q.push=function(...a){ a.forEach(absorb); const n=Array.prototype.push.apply(this,a); schedule(document.body); return n; };

const RX=/((?:[1-3] )?[A-Z][A-Za-zʾʼ’'āū]+\.?) (\d{1,3})(?::(\d{1,3})(?:\s?[–-]\s?(\d{1,3}))?)?|(\d{1,3}):(\d{1,3})(?:\s?[–-]\s?(\d{1,3}))?/g;
const GAP=/^[\s;,()]*(?:and|&)?[\s;,()]*$/i;
function parse(text,all){
  const out=[]; let last=null, lastEnd=-1, m; RX.lastIndex=0;
  while((m=RX.exec(text))){
    if(m[1]){
      const b=BOOKS[m[1]];
      if(!b){ if(m[3]) last=null; continue; }
      last=b; lastEnd=m.index+m[0].length;
      if(m[3]){ const s=m.index+m[0].indexOf(m[2]+':'); out.push({i:m.index,j:lastEnd,b,c:+m[2],f:+m[3],t:m[4]?+m[4]:+m[3]}); }
    } else {
      if(last && GAP.test(text.slice(lastEnd,m.index))){ lastEnd=m.index+m[0].length; out.push({i:m.index,j:lastEnd,b:last,c:+m[5],f:+m[6],t:m[7]?+m[7]:+m[6]}); }
      else last=null;
    }
  }
  return out.filter(r=>r.t>=r.f && r.t-r.f<60 && (all||V[r.b+' '+r.c+':'+r.f]));
}

function wrap(node){
  const t=node.nodeValue; if(!t||t.indexOf(':')<0) return;
  const refs=parse(t); if(!refs.length) return;
  const frag=document.createDocumentFragment(); let k=0;
  refs.forEach(r=>{
    if(r.i>k) frag.appendChild(document.createTextNode(t.slice(k,r.i)));
    const s=document.createElement('v-ref'); s.className='vp-ref'; s.tabIndex=0; s.setAttribute('role','button');
    s.dataset.b=r.b; s.dataset.c=r.c; s.dataset.f=r.f; s.dataset.t=r.t; s.textContent=t.slice(r.i,r.j);
    frag.appendChild(s); k=r.j;
  });
  if(k<t.length) frag.appendChild(document.createTextNode(t.slice(k)));
  node.parentNode.replaceChild(frag,node);
}
const SKIP='a,script,style,textarea,input,select,.vp-ref,.vp-pop,#results,.bar,#gate';
function scan(root){
  if(!root||!Object.keys(V).length) return;
  if(root.nodeType===3){ if(root.parentElement&&!root.parentElement.closest(SKIP)) wrap(root); return; }
  if(root.nodeType!==1||root.closest&&root.closest(SKIP)) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\d:\d/.test(n.nodeValue)&&!n.parentElement.closest(SKIP)?1:3});
  const L=[]; while(w.nextNode()) L.push(w.currentNode); L.forEach(wrap);
}
const pending=new Set(); let raf=0;
function schedule(n){ pending.add(n); if(!raf) raf=requestAnimationFrame(()=>{ raf=0; const a=[...pending]; pending.clear(); a.forEach(x=>{ if(x.isConnected) scan(x); }); }); }

/* styles */
const css=document.createElement('style');
css.textContent=`.vp-ref{display:inline;font:inherit;background:none;padding:0;margin:0;border-radius:0;cursor:pointer;border-bottom:1px dotted var(--gold,#d4a84b);color:inherit;transition:color .15s}
.vp-ref:hover,.vp-ref:focus-visible{color:var(--gold,#d4a84b);outline:none}
.vp-pop{position:fixed;z-index:2147483000;width:min(440px,calc(100vw - 24px));max-height:min(70vh,560px);overflow:auto;background:linear-gradient(180deg,#17171c,#101014);
 border:1px solid rgba(212,168,75,.35);border-radius:12px;box-shadow:0 30px 80px -20px rgba(0,0,0,.9);color:var(--paper,#ece2c8);font-family:var(--sans,system-ui);
 padding:16px 18px 14px;opacity:0;transform:translateY(6px);transition:opacity .18s,transform .18s;text-align:left}
.vp-pop.on{opacity:1;transform:none}
.vp-pop .vp-h{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:10px;padding-right:30px}
.vp-pop .vp-h b{font-family:var(--serif,Georgia);font-size:21px;font-weight:600;color:var(--gold,#d4a84b)}
.vp-pop .vp-h small{font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--mute,rgba(236,226,200,.58))}
.vp-pop .vp-x{position:absolute;top:8px;right:10px;background:none;border:0;color:var(--mute,#aaa);font-size:18px;cursor:pointer;padding:4px 6px}
.vp-pop .vp-t{font-family:var(--serif,Georgia);font-size:17px;line-height:1.5}
.vp-pop .vp-t sup{font-family:var(--sans,system-ui);font-size:10px;color:var(--gold,#d4a84b);margin-right:3px}
.vp-pop .vp-c{margin-top:12px;padding-top:10px;border-top:1px solid var(--line,rgba(236,226,200,.12));font-size:13.5px;line-height:1.55;color:rgba(236,226,200,.82)}
.vp-pop .vp-c i{display:block;font-style:normal;font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold,#d4a84b);margin-bottom:4px}
@media (max-width:600px){.vp-pop{left:8px!important;right:8px;top:auto!important;bottom:8px;width:auto;max-height:62vh}}`;
document.head.appendChild(css);

/* popup */
let pop=null, openedAt=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function close(){ if(pop){ pop.remove(); pop=null; } }
function open(el){
  close();
  const b=el.dataset.b, c=+el.dataset.c, f=+el.dataset.f, t=+el.dataset.t;
  const parts=[]; for(let v=f;v<=t;v++){ const x=V[b+' '+c+':'+v]; if(x) parts.push(`<sup>${v}</sup>${esc(x)}`); }
  const cx=CTX.filter(x=>x.b===b&&x.c===c&&x.f<=f&&x.t>=f).sort((p,q)=>(p.t-p.f)-(q.t-q.f))[0];
  pop=document.createElement('div'); pop.className='vp-pop'; pop.setAttribute('role','dialog');
  pop.innerHTML=`<button class="vp-x" aria-label="Close">✕</button><div class="vp-h"><b>${esc(b)} ${c}:${f}${t>f?'–'+t:''}</b><small>${TR(b)}</small></div>
    <div class="vp-t">${parts.join(' ')}</div>${cx?`<div class="vp-c"><i>Context · ${esc(b)} ${cx.c}:${cx.f}–${cx.t}</i>${esc(cx.s)}</div>`:''}`;
  document.body.appendChild(pop); openedAt=Date.now();
  const r=el.getBoundingClientRect(), pw=pop.offsetWidth, ph=pop.offsetHeight;
  let x=Math.min(Math.max(12,r.left), innerWidth-pw-12), y=r.bottom+8;
  if(y+ph>innerHeight-12) y=Math.max(12,r.top-ph-8);
  pop.style.left=x+'px'; pop.style.top=y+'px';
  requestAnimationFrame(()=>pop&&pop.classList.add('on'));
}
const hit=e=>{ const el=e.target.closest&&e.target.closest('.vp-ref'); if(!el) return null; e.preventDefault(); e.stopPropagation(); if(e.stopImmediatePropagation) e.stopImmediatePropagation(); return el; };
addEventListener('click',e=>{
  if(pop&&e.target.closest('.vp-x')){ e.stopPropagation(); close(); return; }
  const el=hit(e); if(el){ open(el); return; }
  if(pop&&!e.target.closest('.vp-pop')) close();
},true);
['pointerdown','mousedown','touchstart'].forEach(ev=>addEventListener(ev,e=>{ if(e.target.closest&&(e.target.closest('.vp-ref')||e.target.closest('.vp-pop'))) e.stopPropagation(); },true));
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&pop){ e.stopImmediatePropagation(); e.preventDefault(); close(); }
  else if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.classList.contains('vp-ref')){ e.preventDefault(); e.stopImmediatePropagation(); open(document.activeElement); }
},true);
addEventListener('scroll',e=>{ if(pop&&innerWidth>600&&Date.now()-openedAt>500&&!(e.target&&e.target.closest&&e.target.closest('.vp-pop'))) close(); },true);

const start=()=>{ scan(document.body); new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(schedule))).observe(document.body,{childList:true,subtree:true}); };
if(document.body) start(); else addEventListener('DOMContentLoaded',start);
window.VersePop={parse,V,CTX};
})();
