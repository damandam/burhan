/* Card links: any text on a card written as
     → Open card: “Exact card title”
   becomes a tappable chip that jumps straight to that card (found by its title anywhere in the library).
   Works like verse-popups.js: it scans rendered text, so card files only need the plain marker.
   For the German auto-translation, a card file can register the translated title:
     (window.CARD_LINK_ALIASES=window.CARD_LINK_ALIASES||{})['Ganz Gott und ganz Mensch?']='Fully God and fully man?'; */
(()=>{
if(typeof document==='undefined'||!document.createTreeWalker) return;
const AL=window.CARD_LINK_ALIASES=window.CARD_LINK_ALIASES||{};
const RX=/→\s*(?:Open card|Karte öffnen|Öffne (?:die )?Karte|Zur Karte)\s*:?\s*[“"„«‚‘]([^”"“»’‘]+)[”"“»’‘]/g;
const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();

function pathFor(title){
  if(typeof DATA==='undefined') return null;
  const want=[norm(title),norm(AL[title]||'')].filter(Boolean);
  let best=null;
  (function w(n,p){ for(const [k,c] of Object.entries(n.children||{})){
    if(best) return;
    const q=[...p,k];
    if(c.article&&want.includes(norm(c.title))){ best=q; return; }
    w(c,q);
  } })({children:DATA},[]);
  return best;
}

const css=document.createElement('style');
css.textContent=`c-link{display:inline-flex;align-items:center;gap:.4em;margin:.15em 0;padding:.28em .7em;border:1px solid var(--accent,#d4a84b);
border-radius:999px;color:var(--accent,#d4a84b);cursor:pointer;font-weight:600;line-height:1.3;text-decoration:none;background:transparent}
c-link:hover,c-link:focus-visible{background:var(--accent-soft,#d4a84b24);outline:none}
c-link::after{content:'↗';font-size:.9em}`;
document.head.appendChild(css);

const SKIP='a,script,style,textarea,input,select,c-link,#results,#gate,nav,button.card,.door';
function wrap(node){
  const t=node.nodeValue; RX.lastIndex=0; let m, k=0; const frag=document.createDocumentFragment(); let hit=false;
  while((m=RX.exec(t))){
    hit=true;
    if(m.index>k) frag.appendChild(document.createTextNode(t.slice(k,m.index)));
    const a=document.createElement('c-link'); a.tabIndex=0; a.setAttribute('role','link');
    a.dataset.title=m[1].trim(); a.textContent=(/Karte/.test(m[0])?'Zur Karte: ':'Open card: ')+m[1].trim();
    frag.appendChild(a); k=m.index+m[0].length;
  }
  if(!hit) return;
  if(k<t.length) frag.appendChild(document.createTextNode(t.slice(k)));
  node.parentNode.replaceChild(frag,node);
}
/* a proof point "→ Open card: “Title”" is rendered as <span class="ph">→ Open card</span><p>“Title”</p> */
const HEAD=/^\s*→\s*(?:Open card|Karte öffnen|Öffne (?:die )?Karte|Zur Karte)\s*:?\s*$/;
const TITLE=/^\s*[“"„«‚‘]([^”"“»’‘]+)[”"“»’‘]\s*$/;
function fixSplit(root){
  const hs=root.nodeType===1?[...(root.matches&&root.matches('.ph')?[root]:[]),...root.querySelectorAll('.ph')]:[];
  hs.forEach(h=>{
    if(!HEAD.test(h.textContent)) return;
    const p=h.nextElementSibling, m=p&&p.textContent.match(TITLE); if(!m) return;
    const a=document.createElement('c-link'); a.tabIndex=0; a.setAttribute('role','link');
    a.dataset.title=m[1].trim(); a.textContent=(/Karte/.test(h.textContent)?'Zur Karte: ':'Open card: ')+m[1].trim();
    p.textContent=''; p.appendChild(a); h.remove();
  });
}
function scan(root){
  if(!root) return;
  if(root.nodeType===1) fixSplit(root);
  if(root.nodeType===3){ if(root.parentElement&&!root.parentElement.closest(SKIP)&&/→/.test(root.nodeValue)) wrap(root); return; }
  if(root.nodeType!==1||root.closest(SKIP)) return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/→/.test(n.nodeValue)&&!n.parentElement.closest(SKIP)?1:3});
  const list=[]; while(w.nextNode()) list.push(w.currentNode); list.forEach(wrap);
}
function open(el){
  const p=pathFor(el.dataset.title);
  if(!p){ console.warn('card-links: no card titled',el.dataset.title); el.classList.add('missing'); return; }
  if(typeof go==='function') go(p);
}
addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('c-link'); if(!a) return; e.preventDefault(); e.stopPropagation(); open(a); },true);
addEventListener('keydown',e=>{ const a=document.activeElement; if((e.key==='Enter'||e.key===' ')&&a&&a.tagName==='C-LINK'){ e.preventDefault(); e.stopPropagation(); open(a); } },true);
let q=[], t=0;
const schedule=n=>{ q.push(n); clearTimeout(t); t=setTimeout(()=>{ const l=q; q=[]; l.forEach(scan); },60); };
const start=()=>{ scan(document.body); new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(schedule))).observe(document.body,{childList:true,subtree:true}); };
if(document.body) start(); else addEventListener('DOMContentLoaded',start);
window.CARD_LINKS={pathFor};
})();
