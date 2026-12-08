/* Burhān Scrollytelling Explainer Engine (scrolly.js)
   Renders any topic with article.mode === 'scrolly' into a Pudding-style interactive
   scrollytelling walkthrough with annotated screenshots, marked Bible comparisons,
   clickable branching forks, and nested objection->rebuttal drawers. */
(function (root) {
  'use strict';

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  let activeIO = null;
  let activeScrollEl = null;
  let activeScrollFn = null;

  function renderScene(step, idx) {
    const v = step.visual || {};
    let inner = '';

    if (v.kind === 'shot') {
      const svg = v.svg ? `<svg class="sc-anno-svg" viewBox="0 0 1000 562">${v.svg}</svg>` : '';
      inner = `
        <div class="sc-shot-wrap shot-btn" data-src="${esc(v.src)}" data-cap="${esc(v.cap || step.title || '')}">
          <img src="${esc(v.src)}" alt="${esc(v.cap || step.title || '')}" loading="lazy">
          ${svg}
          <span class="sc-zoom">Click to zoom</span>
        </div>`;
    } else if (v.kind === 'bible-compare') {
      const cols = (v.cards || []).length || 2;
      const cardsH = (v.cards || []).map(c => `
        <div class="sc-bc-card ${esc(c.style || 'orig')}">
          <div class="sc-bc-ref">
            <span>${esc(c.ref || '')}</span>
            ${c.tag ? `<span class="sc-bc-tag">${esc(c.tag)}</span>` : ''}
          </div>
          <div class="sc-bc-text">${c.html || esc(c.text || '')}</div>
          ${c.note ? `<div class="sc-bc-note">${c.note}</div>` : ''}
        </div>`).join('');
      inner = `
        <div class="sc-bc-wrap">
          ${v.banner ? `<div class="sc-bc-banner"><b>${esc(v.banner)}</b>${v.badge ? `<span>${esc(v.badge)}</span>` : ''}</div>` : ''}
          <div class="sc-bc-grid" style="--cols:${cols}">${cardsH}</div>
        </div>`;
    } else if (v.kind === 'fork') {
      const def = v.defaultBranch || (v.branches && v.branches[0] && v.branches[0].id) || '';
      const btnsH = (v.branches || []).map(b => `
        <button type="button" class="sc-b-btn ${esc(b.status || '')}${b.id === def ? ' active' : ''}" data-sc-branch="${esc(b.id)}">
          <small>${esc(b.tag || '')}</small>
          <h4>${esc(b.title || '')}</h4>
          <p>${esc(b.sub || '')}</p>
        </button>`).join('');
      const firstB = (v.branches || []).find(b => b.id === def) || (v.branches || [])[0] || {};
      inner = `
        <div class="sc-fork-stage" data-fork-idx="${idx}">
          <div class="sc-fork-q">
            <small>${esc(v.eyebrow || 'Interactive Decision Fork · Click a Path')}</small>
            <h3>${esc(v.question || '')}</h3>
          </div>
          <div class="sc-fork-btns">${btnsH}</div>
          <div class="sc-b-detail ${firstB.img ? 'has-img ' : ''}${firstB.status === 'dead' ? 'is-dead' : (firstB.status === 'win' ? 'is-win' : '')}">
            <div>
              <h5>${esc(firstB.detailTitle || '')}</h5>
              <p>${firstB.detailHtml || esc(firstB.detail || '')}</p>
            </div>
            ${firstB.img ? `<img class="shot-btn" data-src="${esc(firstB.img)}" data-cap="${esc(firstB.imgCap || '')}" src="${esc(firstB.img)}" alt="${esc(firstB.imgCap || '')}">` : ''}
          </div>
        </div>`;
    } else if (v.kind === 'flow') {
      const nodesH = (v.nodes || []).map(n => {
        if (n.arrow) return `<div class="sc-varrow">${esc(n.arrow)}</div>`;
        if (n.row) {
          return `<div class="sc-vrow">${n.row.map(rn => `<div class="sc-vnode${rn.hi ? ' hi' : ''}"><b>${esc(rn.title)}</b><span>${esc(rn.sub || '')}</span></div>`).join('')}</div>`;
        }
        return `<div class="sc-vnode${n.hi ? ' hi' : ''}"><b>${esc(n.title)}</b><span>${esc(n.sub || '')}</span></div>`;
      }).join('');
      inner = `<div class="sc-vflow">${nodesH}</div>`;
    }

    const chipsH = (v.chips || []).map(ch => `<span class="sc-chip ${esc(ch.style || '')}">${esc(ch.text || ch)}</span>`).join('');
    const capH = v.caption ? `
      <div class="sc-caption">
        <span>${v.caption}</span>
        ${chipsH ? `<div class="sc-chips">${chipsH}</div>` : ''}
      </div>` : '';

    return `<div class="sc-scene${idx === 0 ? ' active' : ''}" data-sc-scene="${idx}">${inner}${capH}</div>`;
  }

  function renderRebuttal(r) {
    const subH = r.sub ? `
      <div class="sc-sub-wrap">
        <button type="button" class="sc-sub-btn">${esc(r.sub.btn || '↳ Follow-up')}</button>
        <div class="sc-sub-panel">${r.sub.html || esc(r.sub.text || '')}</div>
      </div>` : '';
    const ansPs = [].concat(r.ans || []).map(p => `<p>${p}</p>`).join('');
    return `
      <div class="sc-reb">
        <button type="button" class="sc-reb-trig">
          <div class="left">
            <span class="tag">${esc(r.tag || '⚡ Common Objection · Click to inspect')}</span>
            <span class="q">${esc(r.q || '')}</span>
          </div>
          <span class="plus">+</span>
        </button>
        <div class="sc-reb-body">
          <div class="sc-reb-ans">
            <span class="ak">${esc(r.ansLabel || 'Burhān Rebuttal')}</span>
            ${ansPs}
            ${subH}
          </div>
        </div>
      </div>`;
  }

  function renderHTML(node, backTitle) {
    const a = node.article || {};
    const steps = a.steps || [];
    const pillsH = (a.heroPills || []).map(p => `<div class="sc-hero-pill"><b>${esc(p.val)}</b> ${esc(p.label)}</div>`).join('');
    const scenesH = steps.map((st, i) => renderScene(st, i)).join('');
    const cardsH = steps.map((st, i) => {
      const ps = [].concat(st.p || []).map(p => `<p>${p}</p>`).join('');
      const rebs = [].concat(st.rebuttals || []).map(renderRebuttal).join('');
      let inlineFork = '';
      if (st.visual && st.visual.kind === 'fork') {
        const def = st.visual.defaultBranch || (st.visual.branches[0] && st.visual.branches[0].id);
        inlineFork = `<div class="sc-inline-paths">${(st.visual.branches || []).map(b =>
          `<button type="button" class="sc-ppill${b.id === def ? ' active' : ''}" data-sc-branch="${esc(b.id)}">${esc(b.pill || b.title)}</button>`
        ).join('')}</div>`;
      }
      return `
        <article class="sc-card${i === 0 ? ' active' : ''}" data-sc-step="${i}" data-kicker="${esc(st.kicker || '')}" data-source="${esc(st.source || '')}">
          <div class="sc-meta">
            <span class="sc-num">${esc(st.num || String(i + 1).padStart(2, '0'))}</span>
            ${st.badge ? `<span class="sc-badge">${esc(st.badge)}</span>` : ''}
          </div>
          <h2>${esc(st.title || '')}</h2>
          ${ps}
          ${inlineFork}
          ${rebs}
        </article>`;
    }).join('');

    const tlH = steps.map((st, i) =>
      `<button type="button" class="sc-tl-btn${i === 0 ? ' active' : ''}" data-sc-jump="${i}">${esc(st.nav || String(i + 1).padStart(2, '0'))}</button>`
    ).join('');

    const first = steps[0] || {};
    return `
      <div class="art scrolly-art" data-sc-id="${esc(node.title || 'explainer')}">
        <div class="sc-progress"><div class="sc-progress-fill"></div></div>
        <section class="sc-hero">
          <div class="eyebrow">${esc(node.k || 'Explainer')} · Interactive Visual Walkthrough</div>
          <h2 class="sc-h1">${a.heroTitleHtml || esc(node.title || '')}</h2>
          ${a.intro ? `<p class="sc-hero-sub">${a.intro}</p>` : ''}
          ${pillsH ? `<div class="sc-hero-pills">${pillsH}</div>` : ''}
          <button type="button" class="sc-cue" data-sc-jump="0">
            <span>Scroll to begin walkthrough</span>
            <div class="mouse"></div>
          </button>
        </section>

        <div class="sc-grid">
          <aside class="sc-stage-col">
            <div class="sc-stage-frame">
              <div class="sc-stage-head">
                <div class="sc-kicker"><span class="dot"></span><span class="sc-kicker-txt">${esc(first.kicker || '')}</span></div>
                <div class="sc-source">${esc(first.source || '')}</div>
              </div>
              <div class="sc-stage-body">${scenesH}</div>
            </div>
          </aside>
          <section class="sc-story-col">${cardsH}</section>
        </div>

        <nav class="sc-timeline" aria-label="Explainer chapters">${tlH}</nav>

        <div class="sc-footer">
          ${a.sum ? `<div class="sum" style="text-align:left"><small>The Verdict</small>${esc(a.sum)}</div>` : ''}
          ${a.credit ? `<div class="credit">Source: ${esc(a.credit)}${a.link ? ` · <a href="${esc(a.link)}" target="_blank" rel="noopener">Watch original video ↗</a>` : ''}</div>` : ''}
          <button class="back">← Back to ${esc(backTitle || 'Library')}</button>
        </div>
      </div>`;
  }

  function cleanup() {
    if (activeIO) { activeIO.disconnect(); activeIO = null; }
    if (activeScrollEl && activeScrollFn) {
      activeScrollEl.removeEventListener('scroll', activeScrollFn);
      activeScrollEl = null; activeScrollFn = null;
    }
  }

  function mount(viewEl, artEl, node, openLightFn) {
    cleanup();
    const steps = (node.article && node.article.steps) || [];
    const cards = Array.from(artEl.querySelectorAll('.sc-card'));
    const scenes = Array.from(artEl.querySelectorAll('.sc-scene'));
    const tlBtns = Array.from(artEl.querySelectorAll('.sc-tl-btn'));
    const kickerEl = artEl.querySelector('.sc-kicker-txt');
    const sourceEl = artEl.querySelector('.sc-source');
    const progFill = artEl.querySelector('.sc-progress-fill');

    let cur = 0;
    function activate(idx) {
      cur = idx;
      cards.forEach((c, i) => c.classList.toggle('active', i === idx));
      scenes.forEach((s, i) => s.classList.toggle('active', i === idx));
      tlBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      const c = cards[idx];
      if (c && kickerEl) kickerEl.textContent = c.dataset.kicker || '';
      if (c && sourceEl) sourceEl.textContent = c.dataset.source || '';
    }

    activeIO = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) activate(+en.target.dataset.scStep);
      });
    }, { root: viewEl, rootMargin: '-34% 0px -44% 0px', threshold: 0.02 });
    cards.forEach(c => activeIO.observe(c));

    activeScrollEl = viewEl;
    activeScrollFn = () => {
      const max = viewEl.scrollHeight - viewEl.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (viewEl.scrollTop / max) * 100)) : 0;
      if (progFill) progFill.style.width = pct + '%';
    };
    viewEl.addEventListener('scroll', activeScrollFn, { passive: true });
    activeScrollFn();

    // Jump buttons (hero cue + bottom timeline)
    artEl.querySelectorAll('[data-sc-jump]').forEach(btn => {
      btn.onclick = () => {
        const idx = +btn.dataset.scJump;
        const target = cards[idx];
        if (target) {
          const top = viewEl.scrollTop + target.getBoundingClientRect().top - viewEl.clientHeight * 0.28;
          viewEl.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
        activate(idx);
      };
    });

    // Rebuttal & Sub-rebuttal toggles
    artEl.querySelectorAll('.sc-reb-trig').forEach(btn => {
      btn.onclick = () => btn.closest('.sc-reb').classList.toggle('open');
    });
    artEl.querySelectorAll('.sc-sub-btn').forEach(btn => {
      btn.onclick = () => btn.nextElementSibling.classList.toggle('open');
    });

    // Interactive Fork branch pickers
    artEl.querySelectorAll('[data-sc-branch]').forEach(btn => {
      btn.onclick = () => {
        const bid = btn.dataset.scBranch;
        // Find which step has this fork
        const fIdx = steps.findIndex(st => st.visual && st.visual.kind === 'fork' && (st.visual.branches || []).some(b => b.id === bid));
        if (fIdx < 0) return;
        const branch = steps[fIdx].visual.branches.find(b => b.id === bid);
        if (!branch) return;
        artEl.querySelectorAll('[data-sc-branch]').forEach(x => x.classList.toggle('active', x.dataset.scBranch === bid));
        const box = artEl.querySelector(`.sc-fork-stage[data-fork-idx="${fIdx}"] .sc-b-detail`);
        if (box) {
          box.className = 'sc-b-detail ' + (branch.img ? 'has-img ' : '') + (branch.status === 'dead' ? 'is-dead' : (branch.status === 'win' ? 'is-win' : ''));
          box.innerHTML = `
            <div>
              <h5>${esc(branch.detailTitle || '')}</h5>
              <p>${branch.detailHtml || esc(branch.detail || '')}</p>
            </div>
            ${branch.img ? `<img class="shot-btn" data-src="${esc(branch.img)}" data-cap="${esc(branch.imgCap || '')}" src="${esc(branch.img)}" alt="${esc(branch.imgCap || '')}">` : ''}`;
          box.querySelectorAll('.shot-btn[data-src]').forEach(b => b.onclick = e => { e.stopPropagation(); openLightFn && openLightFn(b); });
        }
      };
    });

    // Lightbox zoom for screenshots
    artEl.querySelectorAll('.shot-btn[data-src]').forEach(b => {
      b.onclick = e => { e.stopPropagation(); openLightFn && openLightFn(b); };
    });
  }

  root.BurhanScrolly = { renderHTML, mount, cleanup };
})(window);
