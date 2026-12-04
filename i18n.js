/* Burhān EN | DE Language Toggle & Article Translator (i18n.js)
   - Instant (0ms) native German UI chrome, hero, doors, search bar, quiz controls & major categories
   - Automatic, cached German translation of open articles/drawers when DE mode is active
     (works 100% on GitHub Pages without AI or server.py; preserves Arabic/Greek/Hebrew blocks untouched) */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'burhan-lang';
  const CACHE_KEY = 'burhan-tr-de-v1';

  const UI_DE = {
    eyebrow: 'Shubuhāt · beantwortet',
    heroHtml: '<span class="line"><span class="w">Jeder</span> <span class="w">Zweifel</span></span><span class="line"><span class="w">hat</span> <span class="w">eine</span> <span class="w"><i>Antwort.</i></span></span>',
    lede: 'Eine mehrstufige Bibliothek aus Einwänden und Widerlegungen. Wähle eine Tür, geh in ein Thema und lies den Einwand direkt neben seiner Widerlegung – mit Primärquellen.',
    searchPh: 'Einwand, Vers (5:73, Mk 13:32) oder Thema suchen…',
    doorAll: 'Alle',
    quickTitle: 'Schnellsuche (auch auf Deutsch & mit Tippfehlern)',
    noHits: 'Keine Treffer – probiere einen Vers (z. B. 5:73, Mk 13:32, 5115) oder ein Stichwort.',
    back: '← Zurück zu ',
    verdict: 'Das Fazit',
    inShort: 'Kurz zusammengefasst',
    fullProof: 'Vollständiger Beweis & Quellen',
    endLine: 'Ende dieses Pfads',
    translating: 'Übersetze Karte ins Deutsche…',
    translated: 'Deutsch (automatisch übersetzt · Arabisch/Griechisch im Original)',
    trErr: 'Offline – Originaltext (Englisch) wird angezeigt.'
  };

  const UI_EN = {
    eyebrow: 'Shubuhāt · answered',
    heroHtml: '<span class="line"><span class="w">Every</span> <span class="w">doubt</span></span><span class="line"><span class="w">has</span> <span class="w">an</span> <span class="w"><i>answer.</i></span></span>',
    lede: 'A layered library of objections and responses. Pick a door, drill into a topic, and read the claim next to its refutation, with sources.',
    searchPh: 'Search any objection, verse (5:73, Mk 13:32) or topic…',
    doorAll: 'All',
    quickTitle: 'Popular & quick searches (EN, DE & typos supported)',
    noHits: 'No matches yet — try a verse (5:73, Mk 13:32, 5115) or a keyword.',
    back: '← Back to ',
    verdict: 'The verdict',
    inShort: 'In short',
    fullProof: 'Full proof & sources',
    endLine: 'End of this line',
    translating: '',
    translated: '',
    trErr: ''
  };

  const DOOR_DE = {
    islam: { title: 'Islam verteidigen', blurb: 'Einwände gegen den Islam, den Propheten ﷺ und den Qurʾān.' },
    christianity: { title: 'Christentum widerlegen', blurb: 'Trinität, Bibelbewahrung, Christologie, Kreuzigung & Paulus.' },
    atheism: { title: 'Atheismus beantworten', blurb: 'Gottesbeweis (Kontingenz/Abhängigkeit), objektive Moral & Übel.' },
    other: { title: 'Andere Weltanschauungen', blurb: 'Hinduismus und moderne Ideologien.' },
    noel: { title: 'Noels Studium', blurb: 'IOU-Kurse (Aqeedah 2), Midterm-Quizzes, Vokabeltests & Lernkarten.' }
  };

  const PHRASE_DE = {
    'The Qurʾān': 'Der Qurʾān',
    'The Prophet ﷺ': 'Der Prophet ﷺ',
    'Hadith shubuhāt': 'Hadith-Einwände',
    'Law & morality': 'Recht & Moral',
    'Morality': 'Moral & Recht',
    'Creed & theology': 'Glaubenslehre (ʿAqīdah)',
    'Proofs of Islam': 'Beweise des Islams',
    'Shia & Ahmadiyya': 'Schia & Ahmadiyya',
    'Mixed objections': 'Gemischte Einwände',
    'The Bible': 'Die Bibel',
    'The Trinity': 'Die Trinität',
    'Crucifixion': 'Kreuzigung',
    'Jesus': 'Jesus (ʿĪsā)',
    'Paul, councils & Church Fathers': 'Paulus, Konzile & Kirchenväter',
    'Christian law & practice': 'Christliches Recht & Praxis',
    'Islam corrects Christianity': 'Islam korrigiert das Christentum',
    'Marriage': 'Ehe',
    'War': 'Krieg & Jihād',
    'Slavery': 'Sklaverei',
    'Women': 'Frauen',
    'Apostasy': 'Apostasie',
    'First cause': 'Erste Ursache',
    'Objective morality': 'Objektive Moral',
    'Problem of evil': 'Problem des Übels',
    'Proving God: the argument from dependency': 'Gottesbeweis: Das Abhängigkeitsargument (Hijab PhD)',
    'Full proof & sources': 'Vollständiger Beweis & Quellen',
    'The verdict': 'Das Fazit',
    'In short': 'Kurz zusammengefasst',
    'End of this line': 'Ende dieses Pfads',
    'Key points': 'Kernpunkte',
    'Evidence': 'Belege',
    'Missed only': 'Nur falsche',
    'Reset': 'Zurücksetzen',
    'Show answer': 'Antwort zeigen',
    'Hide answer': 'Antwort verbergen',
    'Reveal all': 'Alle zeigen',
    'Hide all': 'Alle verbergen',
    'Needs review': 'Wiederholen',
    'Got it ✓': 'Verstanden ✓',
    'Review ↻': 'Wiederholen ↻',
    'Check': 'Prüfen',
    'Hint': 'Tipp',
    'Reveal': 'Auflösen',
    'Grade with AI ✦': 'Mit KI bewerten ✦',
    'Show Model Rubric': 'Musterlösung zeigen',
    'Hide Model Rubric': 'Musterlösung verbergen',
    'If they say': 'Wenn sie sagen',
    'Watch out · if they say': 'Achtung · wenn sie sagen',
    'Turn the tables · if a Christian quotes this': 'Spieß umdrehen · Bibel-Vergleich'
  };

  let lang = 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en') lang = saved;
  } catch (e) {}

  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); } catch (e) { cache = {}; }
  function saveCache() {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 900) {
        const trimmed = {};
        for (const k of keys.slice(-700)) trimmed[k] = cache[k];
        cache = trimmed;
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }

  function isMostlyNonLatin(s) {
    const ar = (s.match(/[\u0600-\u06ff\u0370-\u03ff\u0590-\u05ff]/g) || []).length;
    return ar > s.length * 0.35;
  }

  async function translateBatchDE(texts) {
    const results = new Array(texts.length);
    const missingIdx = [];
    for (let i = 0; i < texts.length; i++) {
      const t = texts[i];
      if (!t || t.length < 3 || isMostlyNonLatin(t)) { results[i] = t; continue; }
      if (PHRASE_DE[t]) { results[i] = PHRASE_DE[t]; continue; }
      const hk = hashStr(t);
      if (cache[hk]) { results[i] = cache[hk]; continue; }
      missingIdx.push(i);
    }
    if (!missingIdx.length) return results;

    // Group missing texts into chunks <= 1400 chars separated by a rare delimiter
    const SEP = '\n[[[BSEP]]]\n';
    let chunk = [], chunkIdx = [], chunkLen = 0;
    const batches = [];
    for (const idx of missingIdx) {
      const t = texts[idx];
      if (chunk.length && (chunkLen + t.length > 1300 || chunk.length >= 14)) {
        batches.push({ chunk, chunkIdx });
        chunk = []; chunkIdx = []; chunkLen = 0;
      }
      chunk.push(t); chunkIdx.push(idx); chunkLen += t.length + SEP.length;
    }
    if (chunk.length) batches.push({ chunk, chunkIdx });

    for (const b of batches) {
      const joined = b.chunk.join(SEP);
      try {
        const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=de&dt=t&q=' + encodeURIComponent(joined);
        const r = await fetch(url);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const data = await r.json();
        const full = (data && data[0] ? data[0].map(seg => seg[0] || '').join('') : '');
        const parts = full.split(/\s*\[\[\[\s*BSEP\s*\]\]\]\s*/i);
        if (parts.length === b.chunk.length) {
          for (let j = 0; j < b.chunk.length; j++) {
            const tr = parts[j].trim() || b.chunk[j];
            results[b.chunkIdx[j]] = tr;
            cache[hashStr(b.chunk[j])] = tr;
          }
        } else {
          // Fallback: translate individually if delimiter shifted
          for (let j = 0; j < b.chunk.length; j++) {
            const u2 = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=de&dt=t&q=' + encodeURIComponent(b.chunk[j]);
            const r2 = await fetch(u2);
            const d2 = await r2.json();
            const tr = (d2 && d2[0] ? d2[0].map(seg => seg[0] || '').join('') : b.chunk[j]).trim();
            results[b.chunkIdx[j]] = tr;
            cache[hashStr(b.chunk[j])] = tr;
          }
        }
      } catch (e) {
        for (let j = 0; j < b.chunk.length; j++) results[b.chunkIdx[j]] = b.chunk[j];
      }
    }
    saveCache();
    return results;
  }

  let trJobId = 0;
  function applyStaticChrome() {
    const dict = lang === 'de' ? UI_DE : UI_EN;
    document.documentElement.lang = lang;
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.querySelectorAll('span').forEach(sp => sp.classList.toggle('on', sp.dataset.l === lang));
    }
    const qEl = document.getElementById('q');
    if (qEl) qEl.placeholder = dict.searchPh;

    const home = document.getElementById('home');
    if (home) {
      const eb = home.querySelector('.eyebrow'); if (eb) eb.textContent = dict.eyebrow;
      const h1 = home.querySelector('.h1'); if (h1) h1.innerHTML = dict.heroHtml;
      const ld = home.querySelector('.lede'); if (ld) ld.textContent = dict.lede;
    }

    // Update doors on home screen
    document.querySelectorAll('#doors .door').forEach(d => {
      const k = d.dataset.k;
      const h3 = d.querySelector('h3'), p = d.querySelector('p');
      if (!d.dataset.enTitle && h3) d.dataset.enTitle = h3.textContent;
      if (!d.dataset.enBlurb && p) d.dataset.enBlurb = p.textContent;
      if (lang === 'de' && DOOR_DE[k]) {
        if (h3) h3.textContent = DOOR_DE[k].title;
        if (p) p.textContent = DOOR_DE[k].blurb;
      } else {
        if (h3 && d.dataset.enTitle) h3.textContent = d.dataset.enTitle;
        if (p && d.dataset.enBlurb) p.textContent = d.dataset.enBlurb;
      }
    });
  }

  function restoreOriginals(container) {
    if (!container) return;
    container.querySelectorAll('[data-orig-text]').forEach(el => {
      el.textContent = el.dataset.origText;
    });
    const banner = container.querySelector('.tr-banner');
    if (banner) banner.remove();
  }

  async function translateContainer(container) {
    if (!container) return;
    if (lang !== 'de') { restoreOriginals(container); return; }

    const job = ++trJobId;
    const sels = [
      '.art .h1', '.art .hint', '.art .ex-intro', '.art .eyebrow', '.art .sum',
      '.bub .t', '.bub .w', '.opt q', '.opt .who', '.fork-k span', '.fork-k',
      '.d-eyebrow', '.dossier h3', '.dr-body h3', '.pcard .ph', '.pcard p',
      '.fact small', '.fact b', '.qcard blockquote', '.cbox h4', '.cbox li',
      '.dr-steps b', '.dr-steps span', '.vis-intuition h4', '.vis-intuition p',
      '.vis-syl .ptxt b', '.vis-syl .ptxt span', '.vis-syl .deny',
      '.vis-tax h4', '.vis-tax p', '.vis-tax .tex', '.vis-chess b', '.vis-chess p',
      '.vis-matrix th', '.vis-matrix td', '.kc b', '.kc span', '.stp b', '.stp small',
      '.ci b', '.ci small', '.pillar b', '.pillar small', '.ex-k',
      '.vq-stem', '.vq-opt span:last-child', '.vq-exp', '.vfc-q', '.vfc-ans',
      '.vv-en', '.vv-note', '.card h3', '.card p', '.head h2', '.head p', '.back', '.end span',
      '.vq-btn', '.vfc-btn'
    ];
    const nodes = [];
    const seen = new Set();
    container.querySelectorAll(sels.join(',')).forEach(el => {
      if (seen.has(el)) return;
      if (el.closest('.ar,.doc-ar,.vv-ar,script,style,code')) return;
      // Only translate leaf-ish text elements (no nested block children) to preserve HTML markup
      if (el.children.length > 0 && ![...el.childNodes].every(n => n.nodeType === 3 || (n.nodeType === 1 && /^(SMALL|B|STRONG|EM|I|SPAN|A)$/.test(n.tagName) && !n.classList.contains('ar')))) return;
      if (el.querySelector('button,input,textarea,table,ul,ol,div')) return;
      const orig = el.dataset.origText !== undefined ? el.dataset.origText : el.textContent.trim();
      if (!orig || orig.length < 2 || isMostlyNonLatin(orig)) return;
      seen.add(el);
      if (el.dataset.origText === undefined) el.dataset.origText = orig;
      nodes.push({ el, orig });
    });

    if (!nodes.length) return;

    // Show subtle status banner inside article view
    let banner = container.querySelector('.tr-banner');
    if (container.id === 'article') {
      const art = container.querySelector('.art');
      if (art && !banner) {
        banner = document.createElement('div');
        banner.className = 'tr-banner';
        art.insertBefore(banner, art.firstChild);
      }
    }
    if (banner) banner.textContent = UI_DE.translating;

    const translated = await translateBatchDE(nodes.map(x => x.orig));
    if (job !== trJobId || lang !== 'de') return;

    let changed = 0;
    for (let i = 0; i < nodes.length; i++) {
      if (translated[i] && translated[i] !== nodes[i].orig) {
        nodes[i].el.textContent = translated[i];
        changed++;
      }
    }
    if (banner) banner.textContent = changed ? UI_DE.translated : UI_DE.trErr;
  }

  function setLang(next) {
    lang = next === 'de' ? 'de' : 'en';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyStaticChrome();
    const listV = document.getElementById('list');
    const artV = document.getElementById('article');
    const drV = document.getElementById('drawer');
    if (listV && listV.classList.contains('on')) translateContainer(listV);
    if (artV && artV.classList.contains('on')) translateContainer(artV);
    if (drV && drV.classList.contains('on')) translateContainer(drV);
    root.dispatchEvent(new CustomEvent('burhan:lang', { detail: { lang } }));
  }

  function t(key) { return (lang === 'de' ? UI_DE : UI_EN)[key] || UI_EN[key] || key; }
  function getLang() { return lang; }

  root.BurhanI18n = { getLang, setLang, applyStaticChrome, translateContainer, restoreOriginals, t, DOOR_DE };
})(typeof window !== 'undefined' ? window : globalThis);
