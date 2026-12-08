#!/usr/bin/env node
/* Builds verses.json for the verse popups (topics/verse-popups.js). No AI involved.
   1. Downloads three public-domain sources once into tools/.verse-cache/ :
        KJV text (thiagobodruk/bible, en_kjv.json) · BSB section headings (bereanbible.com, USFM; CC0 since 2023)
        · Qurʾān, Pickthall translation (api.alquran.cloud, en.pickthall)
   2. Scans every topics/*.js with the same parser the popups use and collects every cited verse,
      plus two verses before and after (the “around it” context).
   3. Writes verses.json: {tr, v:{'John 10':{'30':'…'}}, h:{'John 10':[[22,'heading'],…]}, s:{'19':[name,meaning,type]}}
   Usage: node tools/build-verses.js            (re-run after adding cards)
          node tools/build-verses.js --report   (also list references it could not resolve) */
const fs=require('fs'), path=require('path'), https=require('https'), {execFileSync}=require('child_process');
const ROOT=path.join(__dirname,'..'), CACHE=path.join(__dirname,'.verse-cache');
const SRC={
  kjv:{url:'https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_kjv.json',file:'en_kjv.json'},
  bsb:{url:'https://bereanbible.com/bsb_usfm.zip',file:'bsb_usfm.zip'},
  quran:{url:'https://api.alquran.cloud/v1/quran/en.pickthall',file:'pickthall.json'},
  surahs:{url:'https://api.alquran.cloud/v1/surah',file:'surahs.json'}
};
const NEIGH=2;

function get(url,dest){ return new Promise((ok,bad)=>{
  https.get(url,{headers:{'User-Agent':'burhan-verse-builder'}},r=>{
    if(r.statusCode>=300&&r.statusCode<400&&r.headers.location) return get(new URL(r.headers.location,url).href,dest).then(ok,bad);
    if(r.statusCode!==200) return bad(new Error(url+' → HTTP '+r.statusCode));
    const f=fs.createWriteStream(dest); r.pipe(f); f.on('finish',()=>f.close(ok));
  }).on('error',bad); }); }

async function ensure(){
  fs.mkdirSync(CACHE,{recursive:true});
  for(const k of Object.keys(SRC)){ const p=path.join(CACHE,SRC[k].file); if(!fs.existsSync(p)){ process.stdout.write('downloading '+k+'… '); await get(SRC[k].url,p); console.log('ok'); } }
  const dir=path.join(CACHE,'bsb');
  if(!fs.existsSync(dir)){ fs.mkdirSync(dir); execFileSync('unzip',['-q','-o',path.join(CACHE,SRC.bsb.file),'-d',dir]); }
}

/* the popups' own parser and book table */
function loadParser(){
  const sandbox={window:{}}; sandbox.window.VERSE_DATA=[];
  new Function('window','document',fs.readFileSync(path.join(ROOT,'topics','verse-popups.js'),'utf8'))(sandbox.window,undefined);
  return sandbox.window.VersePop;
}

function headings(file){
  const out={}; let ch=0, pend=null;
  for(const line of fs.readFileSync(file,'utf8').split(/\r?\n/)){
    let m;
    if((m=line.match(/^\\c (\d+)/))){ ch=+m[1]; continue; }
    if((m=line.match(/^\\s1 (.+)/))){ pend=m[1].replace(/\\[a-z0-9+*]+\*?/g,'').trim(); continue; }
    if(pend&&(m=line.match(/\\v (\d+)/))){ (out[ch]=out[ch]||[]).push([+m[1],pend]); pend=null; }
  }
  return out;
}

(async()=>{
  await ensure();
  const VP=loadParser();
  const kjv=JSON.parse(fs.readFileSync(path.join(CACHE,SRC.kjv.file),'utf8').replace(/^﻿/,''));
  const quran=JSON.parse(fs.readFileSync(path.join(CACHE,SRC.quran.file),'utf8')).data.surahs;
  const surahs=JSON.parse(fs.readFileSync(path.join(CACHE,SRC.surahs.file),'utf8')).data;
  const idx={}; VP.LIST.forEach((a,i)=>idx[a[0]]=i);
  const text=(b,c,v)=>{
    if(b==='Qurʾān'){ const s=quran[c-1]; return s&&s.ayahs[v-1]?s.ayahs[v-1].text:null; }
    const B=kjv[idx[b]]; const C=B&&B.chapters[c-1]; return C&&C[v-1]!=null?C[v-1]:null;
  };

  const files=fs.readdirSync(path.join(ROOT,'topics')).filter(f=>f.endsWith('.js')&&f!=='verse-popups.js');
  const want=new Map(); let total=0, bad=[];
  for(const f of files){
    const src=fs.readFileSync(path.join(ROOT,'topics',f),'utf8');
    for(const r of VP.parse(src)){
      total++;
      if(text(r.b,r.c,r.f)==null){ bad.push(`${r.b} ${r.c}:${r.f}  (${f})`); continue; }
      const add=(c,from,to)=>{ const key=r.b+' '+c; if(!want.has(key)) want.set(key,new Set());
        for(let v=Math.max(1,from); v<=to; v++){ if(text(r.b,c,v)==null) break; want.get(key).add(v); } };
      if(r.c2){ add(r.c,r.f-NEIGH,999); for(let c=r.c+1;c<r.c2;c++) add(c,1,999); add(r.c2,1,r.t2+NEIGH); }
      else add(r.c,r.f-NEIGH,r.t+NEIGH);
    }
  }
  const out={tr:{bible:'KJV',quran:'Pickthall'},v:{},h:{},s:{}};
  const hcache={};
  for(const [key,set] of [...want].sort()){
    const sp=key.lastIndexOf(' '), b=key.slice(0,sp), c=+key.slice(sp+1);
    out.v[key]={}; [...set].sort((x,y)=>x-y).forEach(v=>out.v[key][v]=text(b,c,v).replace(/\s+/g,' ').trim());
    if(b==='Qurʾān'){ const s=surahs[c-1]; if(s) out.s[c]=[s.englishName,s.englishNameTranslation,s.revelationType]; }
    else { const code=VP.LIST[idx[b]][1]; const fp=path.join(CACHE,'bsb',code+'.usfm');
      if(!hcache[code]&&fs.existsSync(fp)) hcache[code]=headings(fp);
      const hs=hcache[code]&&hcache[code][c]; if(hs) out.h[key]=hs; }
  }
  const dest=path.join(ROOT,'verses.json'); fs.writeFileSync(dest,JSON.stringify(out));
  const nV=Object.values(out.v).reduce((n,o)=>n+Object.keys(o).length,0);
  console.log(`references found: ${total} · resolved: ${total-bad.length} · unresolved: ${bad.length}`);
  console.log(`chapters: ${want.size} · verses stored (incl. ±${NEIGH} around): ${nV} · verses.json ${(fs.statSync(dest).size/1024).toFixed(0)} KB`);
  if(process.argv.includes('--report')&&bad.length) console.log('\nUnresolved (verse does not exist; usually Hebrew numbering, a typo, or not a scripture reference):\n'+[...new Set(bad)].join('\n'));
})().catch(e=>{ console.error(e.message); process.exit(1); });
