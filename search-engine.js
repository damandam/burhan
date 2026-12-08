/* Burhān Offline Search Engine (search-engine.js)
   Zero-dependency, high-precision client-side search built for users WITHOUT AI:
   - Deep full-text indexing across all 940+ cards (titles, claims, answers, branches, quotes, sources, vocab, flashcards)
   - Diacritic & Arabic tashkīl/hamza normalization (ʿĀʾisha → aisha, Qurʾān → quran, Bukhārī → bukhari)
   - German ↔ English ↔ Arabic synonym & concept expansion (160+ mappings)
   - Exact Bible/Qurʾān verse & ḥadīth reference extraction & mega-boost (5:73, Mk 13:32, Jesaja 53, Ahmad 5115)
   - Typo-tolerant Damerau-Levenshtein fuzzy matching (trintiy → trinity, dillema → dilemma, jesjsa → isaiah)
   - Natural-language stop-word stripping (EN + DE)
   - Field-weighted ranking, card deduplication, highlighted match snippets, door filters & keyboard UX */
(function (root) {
  'use strict';

  const STOP = new Set([
    'a','an','the','and','or','but','if','in','on','at','to','for','of','by','with','from','as','is','are','was','were','be','been','being',
    'do','does','did','have','has','had','can','could','will','would','should','may','might','must','not','no','nor','so','that','this','these','those',
    'it','its','he','his','him','she','her','they','them','their','we','our','us','you','your','i','me','my','who','what','which','where','when','why','how','about','into','than','then','there','here','all','any','some',
    'der','die','das','den','dem','des','ein','eine','einen','einem','einer','eines','und','oder','aber','doch','wenn','als','wie','was','wer','wo','wann','warum','wieso','weshalb',
    'ist','sind','war','waren','sein','hat','haben','hatte','kann','kannst','konnte','wird','werden','wurde','muss','soll','darf','will','nicht','kein','keine','keinen',
    'in','im','an','am','auf','aus','bei','mit','nach','von','vom','vor','zu','zum','zur','fur','fuer','ueber','uber','unter','gegen','durch','um','es','er','sie','wir','ihr','ich','mich','mir','du','dich','dir','man','sich','auch','noch','nur','schon','sehr','mal','bitte','sag','erklare','erklaere','erklaren','gib','zeig','zeige'
  ]);

  /* German ↔ English ↔ Arabic domain synonyms (normalized ASCII keys → extra search tokens) */
  const SYN = {
    // Core Islam / Qur'an / Hadith
    koran:['quran'], quran:['koran'], quranic:['quran'], koranisch:['quran'],
    hadith:['hadis','sunnah','narration'], hadithe:['hadith'], sunna:['sunnah'],
    prophet:['muhammad','mohammad','mohammed','messenger'], mohammed:['muhammad','prophet'], mohammad:['muhammad','prophet'],
    erhaltung:['preservation','preserved','compilation','manuscript'], bewahrung:['preservation','preserved'], unverfalscht:['preservation','preserved'],
    verfalschung:['corruption','tahrif','altered','preservation'], verfalscht:['corruption','tahrif','altered'], gefalscht:['corruption','forged','fabricated'],
    widerspruch:['contradiction','contradictions'], widerspruche:['contradiction','contradictions'], widersprueche:['contradiction','contradictions'],
    wissenschaft:['science','scientific'], wissenschaftlich:['science','scientific'],
    flache:['flat','earth'], erde:['earth','flat'], sonne:['sun','muddy','spring'], mond:['moon','split'],
    abrogation:['naskh','abrogated'], aufhebung:['naskh','abrogation'],
    satanische:['satanic','verses'], verse:['verses'],
    // Morality / War / Marriage / Women / Slavery / Apostasy
    aisha:['aischa','aysha','ayesha','child','marriage','nine','six'], aischa:['aisha','child','marriage'], aysha:['aisha'], ayesha:['aisha'],
    kinderehe:['aisha','marriage','puberty','nine'], ehe:['marriage','wife','wives','polygyny'], heirat:['marriage','aisha','zaynab','safiyya'],
    vielweiberei:['polygyny','polygamy','wives'], mehrfrauenehe:['polygyny','polygamy'],
    zwangsehe:['forced','marriage'], frau:['women','woman','wife'], frauen:['women','woman','4:34','testimony','hell'],
    schlagen:['4:34','beat','strike','women'], kopftuch:['hijab','veil','women'], hidschab:['hijab','veil'],
    zeuge:['testimony','witness','women'], zeugnis:['testimony','witness','women'], erbe:['inheritance','awl'], erbschaft:['inheritance','awl'],
    sklaverei:['slavery','slave','slaves','concubine'], sklavin:['slavery','slave','concubine'], sklavinnen:['slavery','slave','concubine'], sklav:['slavery','slave'],
    krieg:['war','jihad','sword','fighting','9:5','2:191'], dschihad:['jihad','war'], jihad:['war','fighting','sword'],
    schwert:['sword','war','5115','5114','spear','2585'], speer:['spear','5115','provision','booty','plunder'], kriegsbeute:['booty','spoils','spear','plunder'], beute:['spoils','booty','spear'],
    qurayza:['qurayza','banu','jews'], quraiza:['qurayza','banu'],
    apostasie:['apostasy','ridda','murtadd','leaving'], abfall:['apostasy','leaving','islam'], glaubensabfall:['apostasy'], todesstrafe:['apostasy','punishment','stoning'],
    steinigung:['stoning','rajm','adultery'], dschizya:['jizyah','jizya','9:29','tax'], jizya:['jizyah','9:29'],
    // Christianity / Trinity / Christology / Bible
    trinitat:['trinity','triune','three','hypostasis','5:73','4:171'], dreieinigkeit:['trinity','triune','three','5:73'], dreifaltigkeit:['trinity','triune','three'],
    trinity:['dreieinigkeit','triune','three','5:73'],
    dilemma:['dilemma','5:47','5:43','5:48','2:85','injil'], islamisches:['islamic','dilemma'],
    stunde:['hour','13:32','24:36','43:61'], kennt:['know','knows','hour'], weiss:['know','knows','hour'], weisst:['know','knows','hour'], wusste:['know','knew','hour'],
    hochzeit:['wedding','galilean','ketubot','13:32','24:36'], braut:['wedding','bride'],
    kreuzigung:['crucifixion','cross','crucified','4:157'], kreuz:['cross','crucifixion'], gekreuzigt:['crucified','crucifixion','4:157'],
    auferstehung:['resurrection','risen','tomb'], suhne:['atonement','blood','sacrifice'], erbsunde:['original','sin'], sunde:['sin','atonement'],
    bibel:['bible','scripture','gospel','torah','new testament','old testament'], evangelium:['gospel','injil','mark','matthew','luke','john'], evangelien:['gospels','gospel','authorship'],
    thora:['torah','tawrat','law','moses'], torah:['thora','tawrat','law'], indschil:['injil','gospel'],
    paulus:['paul','epistles'], paul:['paulus'], konzil:['council','nicaea','chalcedon'], nizaa:['nicaea','council','325'], nicaa:['nicaea','council'], chalkedon:['chalcedon','451','two natures'],
    kirchenvater:['church fathers','patristic','irenaeus','tertullian','basil','origen','athanasius'],
    jesaja:['isaiah','53','42','9:6'], isaiah:['jesaja'], markus:['mark'], matthaus:['matthew'], lukas:['luke'], johannes:['john'],
    mose:['genesis','exodus','leviticus','numbers','deuteronomy'], psalmen:['psalm','psalms'], psalm:['psalms'], offenbarung:['revelation'],
    engel:['angel','yhwh','exodus','23:20'], herrn:['lord','yhwh','angel'],
    naturen:['natures','two natures','hypostatic','qua','chalcedon'], natur:['nature','natures','qua'],
    voll:['fully','god','man','qua'], mensch:['man','human','fully','qua'], gott:['god','allah','divinity','deity'],
    hypostatisch:['hypostatic','union','qua','two natures'], hypostatic:['hypostatic','union','qua','fully'],
    schlief:['slept','sleep'], schlafen:['slept','sleep'],
    maria:['mary','5:116','19:28','collyridians','aaron'], mutter:['mother','mary','5:116'],
    gottessohn:['son of god','son','divinity'], sohn:['son','jesus','divinity'],
    dritte:['third','5:73','thalithu'], drittel:['third','5:73'],
    paraklet:['paraclete','paraklete','john 14','john 16','muhammad'], troster:['paraclete','paraklete'],
    // Atheism / Philosophy / Hijab PhD
    atheismus:['atheism','atheist','contingency','dependency'], gottesbeweis:['contingency','dependency','necessary','kalam','avicenna','siddiqin','truthful','first'],
    kontingenz:['contingency','contingent','dependency','necessary','mumkin'], abhangigkeit:['dependency','dependent','grounding','iftiqar','necessary'],
    unendlichkeit:['infinity','infinite','regress','hilbert','ghazali'], unendlich:['infinity','infinite','regress'],
    kausalitat:['causation','cause','hume','first cause'], ursache:['cause','first cause','causation'],
    zureichender:['sufficient','reason','leibniz','psr'], grund:['grounding','sufficient','reason','psr'],
    einfachheit:['simplicity','divine simplicity','attributes','parts'], ubel:['evil','theodicy','qadar','iblees'], leid:['evil','suffering','theodicy'],
    moral:['morality','objective','ethics'], objektiv:['objective','morality'],
    // Aqeedah 2 / Creed / Noel's Studies
    aqida:['aqeedah','creed','iaqd','102'], aqeedah:['aqida','creed','iaqd','102'], akida:['aqeedah','creed'],
    eigenschaften:['attributes','sifat','asma','names'], namen:['names','asma','sifat','attributes'],
    schicksal:['qadar','qadaa','destiny','predestination','free will'], vorbestimmung:['qadar','predestination','destiny'],
    freier:['free will','qadar','qadariyyah','jabriyyah'], wille:['will','iradah','kawniyyah','shariyyah'],
    thron:['throne','istiwa','arsh','malik'], erhebung:['istiwa','throne'],
    sprache:['speech','kalam','uncreated','quran'], rede:['speech','kalam','uncreated'],
    sehen:['seeing','ruyatullah','vision','paradise','moon'], erblicken:['seeing','ruyatullah','vision'],
    glaube:['iman','faith','murjiah'], iman:['faith','murjiah','belief'],
    grab:['grave','punishment','munkar','nakir'], auferstehungstag:['resurrection','hereafter','judgment'],
    dajjal:['dajjal','antichrist','signs'], daddschal:['dajjal','antichrist'],
    gefahrten:['companions','sahaba','muawiyah'], sahaba:['companions','sahabah'],
    vokabeln:['vocab','glossary','terms'], vokabeltest:['vocab','test','write'], klausur:['midterm','exam','quiz','final'], prufung:['midterm','exam','quiz','final'],
    quiz:['quiz','test','exam','midterm'], karteikarten:['flashcards','questions','midterm'],
    // Common Arabic / Transliteration variants
    bukhari:['bukhaaree','buchari'], buchari:['bukhari'], muslim:['sahih muslim'], ahmad:['ahmed','musnad'], ahmed:['ahmad','musnad'],
    tawhid:['tawheed','monotheism','oneness'], tawheed:['tawhid','monotheism','oneness'],
    shirk:['polytheism','idolatry','partners'], kufr:['disbelief','unbelief'], bidah:['bida','innovation'],
    tafsir:['tafseer','exegesis','commentary'], tafseer:['tafsir','commentary'],
    ibn:['ibn'], taymiyya:['taymiyyah'], taymiyyah:['taymiyya'], sina:['seena','avicenna'], avicenna:['sina'],
    ghazali:['ghazaalee'], rushd:['averroes'], averroes:['rushd'], razi:['raazee'],
    qudamah:['qudaamah'], qudaamah:['qudamah'], uthaymin:['uthaymeen'], uthaymeen:['uthaymin'],
    albani:['albaanee'], albaanee:['albani'], arnaut:['arnaoot','shuayb'],
    qada:['qadaa','qadar','destiny'], qadaa:['qada','qadar','destiny'], qadr:['qadar','destiny']
  };

  /* Bible / Qur'an book aliases for exact reference matching */
  const BOOK_ALIAS = {
    gen:'genesis', genesis:'genesis', '1mose':'genesis',
    ex:'exodus', exo:'exodus', exod:'exodus', exodus:'exodus', '2mose':'exodus',
    lev:'leviticus', leviticus:'leviticus', '3mose':'leviticus',
    num:'numbers', numbers:'numbers', '4mose':'numbers',
    deut:'deuteronomy', dt:'deuteronomy', deuteronomy:'deuteronomy', '5mose':'deuteronomy',
    sam:'samuel', '1sam':'1samuel', '2sam':'2samuel',
    ps:'psalm', psa:'psalm', psalm:'psalm', psalms:'psalm', psalmen:'psalm',
    isa:'isaiah', isaiah:'isaiah', jes:'isaiah', jesaja:'isaiah',
    dan:'daniel', daniel:'daniel', zech:'zechariah', zach:'zechariah', sacharja:'zechariah', mal:'malachi', maleachi:'malachi',
    mt:'matthew', matt:'matthew', matthew:'matthew', matthaus:'matthew', matthaeus:'matthew',
    mk:'mark', mrk:'mark', mark:'mark', markus:'mark',
    lk:'luke', luk:'luke', luke:'luke', lukas:'luke',
    jn:'john', joh:'john', john:'john', johannes:'john',
    acts:'acts', apg:'acts', rom:'romans', cor:'corinthians', gal:'galatians', eph:'ephesians', phil:'philippians', col:'colossians', heb:'hebrews', rev:'revelation', offb:'revelation',
    q:'quran', quran:'quran', koran:'quran', surah:'quran', sura:'quran', sure:'quran',
    bukhari:'bukhari', buchari:'bukhari', muslim:'muslim', ahmad:'ahmad', musnad:'ahmad', dawud:'abudawud', tirmidhi:'tirmidhi', majah:'ibnmajah', nasai:'nasai'
  };

  function norm(s) {
    return String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[ʾʿʼʻ’‘`´'"“”„«»]/g, '')
      .replace(/ß/g, 'ss')
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06ff:.\-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(s) {
    const n = norm(s).replace(/[:.\-]/g, ' ');
    return n ? n.split(' ').filter(w => w.length >= 2 || /^\d+$/.test(w)) : [];
  }

  function extractRefs(raw) {
    const out = new Set();
    const s = norm(raw);
    // Chapter:verse or Chapter.verse (e.g. 5:73, 13:32, 24:36, 2:256, 65:4)
    let m;
    const cvRe = /\b(\d{1,3})[:.](\d{1,3})\b/g;
    while ((m = cvRe.exec(s))) out.add('cv:' + m[1] + ':' + m[2]);
    // Book + chapter(:verse) (e.g. isaiah 53, jesaja 53, mark 13:32, matt 24 36, ahmad 5115, bukhari 5133)
    const bkRe = /\b([1-5]?\s*[a-z]{2,12})\s+(\d{1,5})(?:[:.\s]+(\d{1,3}))?\b/g;
    while ((m = bkRe.exec(s))) {
      const bkRaw = m[1].replace(/\s+/g, '');
      const bk = BOOK_ALIAS[bkRaw];
      if (!bk) continue;
      out.add('bk:' + bk + ':' + m[2]);
      if (m[3]) {
        out.add('bk:' + bk + ':' + m[2] + ':' + m[3]);
        out.add('cv:' + m[2] + ':' + m[3]);
      }
    }
    // Standalone 3–5 digit hadith / tradition numbers (e.g., 5115, 5133, 2916, 2585, 4031)
    const numRe = /\b(\d{3,5})\b/g;
    while ((m = numRe.exec(s))) {
      const n = +m[1];
      if (n < 1900 || n > 2035) out.add('num:' + m[1]); // avoid modern years
    }
    return [...out];
  }

  /* Fast Damerau-Levenshtein distance with early exit at maxD */
  function editDist(a, b, maxD) {
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > maxD) return maxD + 1;
    if (a === b) return 0;
    const dp = new Array(la + 1);
    for (let i = 0; i <= la; i++) dp[i] = new Array(lb + 1);
    for (let i = 0; i <= la; i++) dp[i][0] = i;
    for (let j = 0; j <= lb; j++) dp[0][j] = j;
    for (let i = 1; i <= la; i++) {
      let rowMin = maxD + 1;
      for (let j = 1; j <= lb; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          v = Math.min(v, dp[i - 2][j - 2] + 1);
        }
        dp[i][j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > maxD) return maxD + 1;
    }
    return dp[la][lb];
  }

  function buildIndex(DATA) {
    const docs = [];
    const vocab = new Set();

    function nodeAt(p) {
      let n = { children: DATA };
      for (const k of p) {
        if (!n.children || !n.children[k]) return null;
        n = n.children[k];
      }
      return n;
    }

    function collectVisualText(visList, arr, rawSnips) {
      for (const v of visList) {
        if (!v) continue;
        if (v.title) arr.push(v.title);
        if (v.roof) arr.push(v.roof);
        if (v.cap) arr.push(v.cap);
        if (v.picture) arr.push(v.picture.h || '', v.picture.p || '');
        if (v.logic) arr.push(v.logic.h || '', v.logic.p || '');
        if (v.aha) arr.push(v.aha.h || '', v.aha.p || '');
        for (const pr of (v.premises || [])) arr.push(pr.h || '', pr.sub || '', pr.deny || '');
        for (const r of (v.rows || [])) arr.push(r.join(' '));
        for (const mv of (v.moves || [])) arr.push(mv.h || '', mv.p || '');
        for (const col of [v.left, v.right]) {
          if (!col) continue;
          arr.push(col.title || '');
          for (const it of (col.items || [])) {
            if (typeof it === 'string') arr.push(it);
            else if (Array.isArray(it)) arr.push(it.join(' '));
            else arr.push(it.h || '', it.sub || '', [].concat(it.p || []).join(' '));
          }
        }
        for (const it of (v.items || [])) {
          if (typeof it === 'string') arr.push(it);
          else if (Array.isArray(it)) arr.push(it.join(' '));
          else {
            const s = [it.h, it.sub, it.p, it.ex, it.q, it.a, it.tr, it.ar, it.en, it.note, it.prompt, it.display].filter(Boolean).join(' ');
            arr.push(s);
            if (it.tr && it.en) rawSnips.push(it.tr + ' — ' + it.en);
            else if (it.q) rawSnips.push(it.q);
          }
        }
        for (const q of (v.questions || [])) {
          arr.push(q.q || '', q.exp || '', q.rubric || '', q.ref || '');
          if (q.q) rawSnips.push(q.q);
        }
      }
    }

    function walk(n, p) {
      for (const [k, c] of Object.entries(n.children || {})) {
        if (!c || c.hidden) continue;
        const q = [...p, k];
        const door = q[0];
        const crumbs = q.map((_, i) => (nodeAt(q.slice(0, i + 1)) || {}).title || q[i]);
        const where = crumbs.join(' › ');
        const isCard = !!c.article;
        const isFolder = !isCard && c.children && Object.keys(c.children).some(ck => c.children[ck] && !c.children[ck].hidden);

        if (isCard || (isFolder && q.length >= 2)) {
          const titleRaw = c.title || k;
          const kRaw = c.k || '';
          const blurbRaw = c.blurb || '';
          let claimRaw = '', sumRaw = '';
          const nodeParts = [];
          const bodyParts = [];
          const rawSnips = [];
          let nodeCount = 1;

          if (blurbRaw) rawSnips.push(blurbRaw);
          if (c.article) {
            const a = c.article;
            claimRaw = a.claim || '';
            sumRaw = a.sum || '';
            if (claimRaw) rawSnips.push(claimRaw);
            if (sumRaw) rawSnips.push(sumRaw);
            if (a.intro) { nodeParts.push(a.intro); rawSnips.push(a.intro); }
            if (a.type === 'explainer') {
              collectVisualText([].concat(a.visual ? [a.visual] : [], a.visuals || []), bodyParts, rawSnips);
              for (const cd of (a.cards || [])) {
                nodeCount++;
                const h = cd.h || (Array.isArray(cd) ? cd[0] : '');
                const sh = cd.short || (Array.isArray(cd) ? cd[1] : '');
                const ps = [].concat(cd.p || []).join(' ');
                nodeParts.push(h, sh);
                bodyParts.push(ps);
                if (h && sh) rawSnips.push(h + ': ' + sh);
              }
              for (const ev of (a.evidence || [])) {
                bodyParts.push(ev.en || '', ev.ar || '', ev.ref || '');
              }
            }
            if (a.mode === 'scrolly' && Array.isArray(a.steps)) {
              for (const st of a.steps) {
                nodeCount++;
                const strip = s => String(s || '').replace(/<[^>]+>/g, ' ');
                if (st.title) { nodeParts.push(st.title); rawSnips.push(st.title); }
                if (st.source) bodyParts.push(st.source);
                for (const pp of [].concat(st.p || [])) bodyParts.push(strip(pp));
                for (const rb of (st.rebuttals || [])) {
                  nodeParts.push(rb.q || '');
                  for (const ap of [].concat(rb.ans || [])) bodyParts.push(strip(ap));
                  if (rb.sub) bodyParts.push(strip(rb.sub.html || rb.sub.text || ''));
                }
                const sv = st.visual || {};
                for (const bc of (sv.cards || [])) bodyParts.push(bc.ref || '', strip(bc.html || bc.text || ''));
                for (const br of (sv.branches || [])) bodyParts.push(br.title || '', strip(br.detailHtml || br.detail || ''));
              }
            }
            const tRoot = a.tree || null;
            if (tRoot) {
              nodeCount = 0;
              (function wt(t) {
                if (!t) return;
                nodeCount++;
                if (t.they) { nodeParts.push(t.they); rawSnips.push(t.they); }
                if (t.optLabel) { nodeParts.push(t.optLabel); rawSnips.push(t.optLabel); }
                if (t.we) { nodeParts.push(t.we); rawSnips.push(t.we); }
                const m = t.more || {};
                if (m.h) nodeParts.push(m.h);
                for (const f of (m.facts || [])) {
                  nodeParts.push(Array.isArray(f) ? f.join(' ') : (f.k + ' ' + f.v));
                }
                for (const pp of [].concat(m.p || [])) {
                  bodyParts.push(pp);
                  if (pp && rawSnips.length < 18) rawSnips.push(pp);
                }
                for (const qt of (m.quotes || [])) {
                  bodyParts.push(qt.by || '', qt.ar || '', qt.en || '', qt.ref || '');
                }
                if (m.quote) bodyParts.push(m.quote.ar || '', m.quote.en || '');
                if (m.doc) bodyParts.push(m.doc.ref || '', m.doc.ar || '', m.doc.en || '');
                for (const sr of (m.src || [])) bodyParts.push(sr);
                collectVisualText([].concat(m.visual ? [m.visual] : [], m.visuals || []), bodyParts, rawSnips);
                for (const nx of (t.next || [])) wt(nx);
              })(tRoot);
            }
          }

          const titleN = norm(titleRaw);
          const metaN = norm(kRaw + ' ' + where);
          const summaryN = norm(blurbRaw + ' ' + claimRaw + ' ' + sumRaw);
          const nodesN = norm(nodeParts.join(' '));
          const bodyN = norm(bodyParts.join(' '));

          const titleSet = new Set(tokenize(titleRaw));
          const metaSet = new Set(tokenize(kRaw + ' ' + where));
          const summarySet = new Set(tokenize(blurbRaw + ' ' + claimRaw + ' ' + sumRaw));
          const nodesSet = new Set(tokenize(nodeParts.join(' ')));
          const bodySet = new Set(tokenize(bodyParts.join(' ')));
          const allTokens = new Set([...titleSet, ...metaSet, ...summarySet, ...nodesSet, ...bodySet]);
          for (const tk of allTokens) {
            if (tk.length >= 3 && !/^\d+$/.test(tk)) vocab.add(tk);
          }

          const primaryRefSet = new Set(extractRefs([titleRaw, kRaw, blurbRaw, claimRaw].join(' ')));
          const refSet = new Set(extractRefs([titleRaw, kRaw, blurbRaw, claimRaw, sumRaw, nodeParts.join(' '), bodyParts.join(' ')].join(' ')));

          docs.push({
            id: docs.length,
            path: q,
            door,
            isFolder: !isCard,
            title: titleRaw,
            k: kRaw,
            sub: where,
            blurb: blurbRaw,
            nodeCount,
            titleN, metaN, summaryN, nodesN, bodyN,
            titleSet, metaSet, summarySet, nodesSet, bodySet, allTokens,
            primaryRefSet, refSet,
            rawSnips
          });
        }
        if (c.children) walk(c, q);
      }
    }

    walk({ children: DATA }, []);
    const vocabArr = [...vocab];

    function expandTerm(w) {
      const out = new Set([w]);
      // Umlaut / ae-oe-ue variants
      const deAlt = w.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
      if (deAlt !== w) out.add(deAlt);
      const addSyn = key => {
        if (!SYN[key]) return;
        for (const s of SYN[key]) {
          for (const tk of tokenize(s)) out.add(tk);
        }
      };
      addSyn(w);
      addSyn(deAlt);
      // Singularize basic English/German plurals
      if (w.length > 4 && w.endsWith('s')) addSyn(w.slice(0, -1));
      if (w.length > 5 && w.endsWith('en')) addSyn(w.slice(0, -2));
      if (w.length > 5 && w.endsWith('es')) addSyn(w.slice(0, -2));
      return [...out];
    }

    function fuzzyResolve(w) {
      if (w.length < 4 || /^\d+$/.test(w)) return [];
      const maxD = w.length >= 7 ? 2 : 1;
      const matches = [];
      // First check SYN keys for typo'd German/English query words (e.g. "trintiy" -> "trinity", "jesjsa" -> "jesaja")
      for (const sk of Object.keys(SYN)) {
        if (Math.abs(sk.length - w.length) <= maxD) {
          const d = editDist(w, sk, maxD);
          if (d <= maxD) {
            for (const tk of expandTerm(sk)) matches.push({ tk, pen: d === 1 ? 0.85 : 0.65 });
          }
        }
      }
      // Also check indexed vocabulary tokens
      for (let i = 0; i < vocabArr.length; i++) {
        const vt = vocabArr[i];
        if (Math.abs(vt.length - w.length) > maxD) continue;
        if (vt[0] !== w[0] && vt[1] !== w[0] && w[1] !== vt[0]) continue; // fast first-char filter (allows swap)
        const d = editDist(w, vt, maxD);
        if (d <= maxD) matches.push({ tk: vt, pen: d === 1 ? 0.8 : 0.6 });
      }
      return matches;
    }

    function makeSnippet(doc, queryWords) {
      if (!doc.rawSnips.length) return doc.blurb || '';
      let best = doc.rawSnips[0], bestScore = -1;
      for (const sn of doc.rawSnips) {
        const snN = norm(sn);
        let sc = 0;
        for (const w of queryWords) {
          if (w.length >= 2 && snN.includes(w)) sc += 2;
        }
        if (sc > bestScore) { bestScore = sc; best = sn; }
      }
      let out = best.replace(/\s+/g, ' ').trim();
      if (out.length > 155) out = out.slice(0, 152).replace(/\s+\S*$/, '') + '…';
      return out;
    }

    function search(rawQuery, opts) {
      opts = opts || {};
      const doorFilter = opts.door || 'all';
      const limit = opts.limit || 25;
      const qRaw = String(rawQuery || '').trim();
      if (qRaw.length < 2) return [];

      const qNorm = norm(qRaw);
      const qRefs = extractRefs(qRaw);
      const rawTokens = tokenize(qRaw);
      const filtered = rawTokens.filter(w => !STOP.has(w) || /^\d+$/.test(w));
      const coreTokens = filtered.length ? filtered : rawTokens;
      if (!coreTokens.length && !qRefs.length) return [];

      // Precompute expanded & fuzzy token groups per core token
      const groups = coreTokens.map(w => {
        const direct = expandTerm(w);
        const exactSet = new Set(direct);
        const hasAnyExact = direct.some(t => vocab.has(t) || /^\d+$/.test(t));
        const fuzz = hasAnyExact ? [] : fuzzyResolve(w);
        return { orig: w, direct, exactSet, fuzz };
      });

      const allMatchWords = new Set();
      for (const g of groups) {
        for (const t of g.direct) allMatchWords.add(t);
        for (const f of g.fuzz) allMatchWords.add(f.tk);
      }

      const scored = [];
      for (let i = 0; i < docs.length; i++) {
        const d = docs[i];
        if (doorFilter !== 'all' && d.door !== doorFilter) continue;

        let score = 0;
        let matchedGroups = 0;

        // 1. Exact phrase boost in title or summary
        if (qNorm.length >= 4) {
          if (d.titleN.includes(qNorm)) score += 32;
          else if (d.summaryN.includes(qNorm)) score += 16;
          else if (d.nodesN.includes(qNorm)) score += 9;
        }

        // 2. Exact verse / hadith / book-chapter reference mega-boost (primary title/kicker/claim >> passing body mention)
        let refHits = 0;
        for (const r of qRefs) {
          if (d.primaryRefSet.has(r)) {
            refHits++;
            score += r.startsWith('bk:') ? 65 : (r.startsWith('cv:') ? 52 : 42);
          } else if (d.refSet.has(r)) {
            refHits++;
            score += r.startsWith('bk:') ? 22 : (r.startsWith('cv:') ? 16 : 12);
          }
        }

        // 3. Per-token group matching across weighted fields
        for (const g of groups) {
          let gBest = 0;
          for (const t of g.direct) {
            const isOrig = t === g.orig;
            const mult = isOrig ? 1.0 : 0.85;
            if (d.titleSet.has(t)) gBest = Math.max(gBest, 16 * mult);
            else if (t.length >= 3 && d.titleN.includes(t)) gBest = Math.max(gBest, 12 * mult);
            if (d.summarySet.has(t)) gBest = Math.max(gBest, 9 * mult);
            else if (t.length >= 3 && d.summaryN.includes(t)) gBest = Math.max(gBest, 6.5 * mult);
            if (d.metaSet.has(t)) gBest = Math.max(gBest, 7 * mult);
            if (d.nodesSet.has(t)) gBest = Math.max(gBest, 5 * mult);
            else if (t.length >= 4 && d.nodesN.includes(t)) gBest = Math.max(gBest, 3.5 * mult);
            if (d.bodySet.has(t)) gBest = Math.max(gBest, 2.5 * mult);
            else if (t.length >= 4 && d.bodyN.includes(t)) gBest = Math.max(gBest, 1.5 * mult);
          }
          if (gBest === 0 && g.fuzz.length) {
            for (const f of g.fuzz) {
              if (d.titleSet.has(f.tk)) gBest = Math.max(gBest, 13 * f.pen);
              else if (d.summarySet.has(f.tk)) gBest = Math.max(gBest, 7.5 * f.pen);
              else if (d.metaSet.has(f.tk)) gBest = Math.max(gBest, 6 * f.pen);
              else if (d.nodesSet.has(f.tk)) gBest = Math.max(gBest, 4 * f.pen);
              else if (d.bodySet.has(f.tk)) gBest = Math.max(gBest, 2 * f.pen);
            }
          }
          if (gBest > 0) {
            matchedGroups++;
            score += gBest;
          }
        }

        if (score <= 0) continue;

        // Coverage multiplier: strongly reward matching ALL query terms
        const coverage = groups.length ? (matchedGroups / groups.length) : 1;
        if (groups.length >= 2 && matchedGroups === 0 && refHits === 0) continue;
        if (groups.length >= 2 && coverage < 0.45 && refHits === 0) continue;
        score *= (0.45 + 0.55 * coverage);
        if (matchedGroups === groups.length && groups.length >= 2) score += 8;

        // Prefer real articles over folder containers, and slightly reward rich playbooks
        if (d.isFolder) score *= 0.72;
        else score += Math.min(3.5, Math.log2(d.nodeCount + 1));

        scored.push({ doc: d, score });
      }

      scored.sort((a, b) => b.score - a.score);
      // Deduplicate cross-mounted cards by normalized title (keep the highest-scoring mount)
      const seenTitle = new Set();
      const deduped = [];
      for (const item of scored) {
        const key = item.doc.titleN + '|' + (item.doc.isFolder ? 'F' : 'C');
        if (seenTitle.has(key)) continue;
        seenTitle.add(key);
        deduped.push(item);
        if (deduped.length >= limit) break;
      }
      const qWordsArr = [...allMatchWords];
      return deduped.map(({ doc, score }) => ({
        path: doc.path,
        door: doc.door,
        title: doc.title,
        k: doc.k,
        sub: doc.sub,
        isFolder: doc.isFolder,
        snippet: makeSnippet(doc, qWordsArr),
        score: Math.round(score * 10) / 10,
        hlWords: qWordsArr.filter(w => w.length >= 2).slice(0, 12)
      }));
    }

    return { search, count: docs.length, norm };
  }

  root.BurhanSearch = { buildIndex, norm, tokenize, extractRefs };
})(typeof window !== 'undefined' ? window : globalThis);
