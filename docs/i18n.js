/* Posteria's French: the page in English (default) or in French, a switch in the top bar, remembered in this
 * browser. Adapted from Phasma's gui/common/i18n.js (Filliformes): the code keeps writing English, a
 * MutationObserver swaps every word the page shows for its French while the page is in French, and puts the
 * English back when it is switched. Dictionary: src/fr.js (I18N.add, I18N.rule). Never translated: what sits
 * under translate="no" (Palinopsia's shader names and settings, file names), form fields, the poster itself.
 * I18N.missing() in the console lists what the page showed in French with no entry. */
(() => {
  const FR = new Map(), LOW = new Map(), BACK = new Map(), RULES = [], miss = new Set(), subs = [];
  let lang = 'en';
  try { const s = localStorage.getItem('posteria.lang'); if (s === 'fr' || s === 'en') lang = s; } catch (_) { /* private storage: English */ }

  function add(dict) {
    for (const k of Object.keys(dict)) {
      const f = dict[k];
      FR.set(k, f); LOW.set(k.toLowerCase(), f);
      if (!BACK.has(f)) BACK.set(f, k);
      if (!BACK.has(f.toLowerCase())) BACK.set(f.toLowerCase(), k.toLowerCase());
    }
    later();
  }
  const rule = (re, fn) => { RULES.push([re, fn]); later(); };
  /* a dictionary added after the page was walked (common/fr.js, gui/fr.js load after this file): walk it again */
  let started = false, queued = false;
  function later() {
    if (!started || queued) return;
    queued = true;
    queueMicrotask(() => { queued = false; miss.clear(); walk(document.documentElement, true); obs.takeRecords(); });
  }

  /* the French takes the English's case: all capitals, a capital first, or none */
  const caseOf = (src, f) => {
    if (/[A-Z]/.test(src) && src === src.toUpperCase() && /[a-z]/i.test(src)) return f.toUpperCase();
    if (/^[a-z]/.test(src)) return f.charAt(0).toLowerCase() + f.slice(1);
    if (/^[A-Z]/.test(src)) return f.charAt(0).toUpperCase() + f.slice(1);
    return f;
  };
  const SEPS = [' · ', ' — ', ' – ', ' → ', ' ↔ ', ' | ', ': ', ' / ', ' + ', ', '];
  const PLAIN = /^[\s\d.,:;%+\-−–—·/×x#°'"()[\]<>=~≈↔→←▸▾◀▶●■□✓✗…*&!?|_$€@^{}]*$/;
  /* one string (already trimmed): its French, or null */
  function tr(s, depth = 0) {
    if (!s) return null;
    let f = FR.get(s); if (f != null) return f;
    f = LOW.get(s.toLowerCase()); if (f != null) return caseOf(s, f);
    if (depth > 3) return null;
    for (const [re, fn] of RULES) { const m = re.exec(s); if (m) { const r = fn(m, x => tr(x, depth + 1) ?? x); if (r != null) return r; } }
    let m = /^\(([^()]*)\)$/.exec(s);                                // "(the Out vol fader)"
    if (m) { const a = tr(m[1], depth + 1); if (a != null) return `(${a})`; }
    m = /^([—–·→←]\s+)(.+)$/.exec(s);                                // "— a sub-patch: …"
    if (m) { const a = tr(m[2], depth + 1); if (a != null) return m[1] + a; }
    m = /^(.*\S)\s*(\([^()]*\))$/.exec(s);                          // "Low shelf (dB)"
    if (m) { const a = tr(m[1], depth + 1), b = /[a-z]{3}/i.test(m[2]) ? tr(m[2].slice(1, -1), depth + 1) : null;
      if (a != null || b != null) return `${a ?? m[1]} ${b != null ? '(' + b + ')' : m[2]}`; }
    m = /^(.*[^\s\d−-])\s+([-−+]?[\d.]+\S*)$/.exec(s);              // "Cutoff 2", "Kit 5", "ducking −12%"
    if (m) { const a = tr(m[1], depth + 1); if (a != null) return `${a} ${m[2]}`; }
    m = /^([\d.]+\S*)\s+(.*[^\s\d].*)$/.exec(s);                    // "8 beats", "5 voices"
    if (m) { const a = tr(m[2], depth + 1); if (a != null) return `${m[1]} ${a}`; }
    m = /^(.*?)([\s.:;!?…]+)$/.exec(s);                            // "Save:" "Loading…"
    if (m && m[1]) { const a = tr(m[1], depth + 1); if (a != null) return a + m[2]; }
    for (const sep of SEPS) {
      if (!s.includes(sep)) continue;
      const parts = s.split(sep);
      let any = false;
      const out = parts.map(p => { const q = p.trim(); if (!q || PLAIN.test(q)) return p; const t = tr(q, depth + 1); if (t != null) { any = true; return p.replace(q, t); } if (wanted(q) && miss.size < 4000) miss.add(q); return p; });
      if (any) return out.join(sep);
    }
    return null;
  }
  /* words, not a value with its unit ("-10dB", "2000 Hz", "0 BPM"), an id (kc_left, btn.regen), a box ([ctl …]) or an
     OSC address */
  const UNIT = /^[-+−■]?\s*[\d.]+\s*(%|‰|°|[kmµ]?(Hz|s)|dB(FS)?(\/oct)?|st|BPM|bpm|oct|cents?|ct|ppm|mm|max|x|×|LSB|g|Q|K\d)$/;
  const wanted = s => s && /[A-Za-z]{2}/.test(s) && !PLAIN.test(s) && !/^[·→←\s]*\/[\w.]+\//.test(s)
    && !UNIT.test(s) && !/^\d+[a-zµ]{1,4}$/.test(s) && !/^[a-z0-9]+([._][a-z0-9]+)+$/.test(s) && !/^\[[^\]]*\]$/.test(s);
  /* a whole value, its spaces kept: the French when the page is in French */
  function frOf(v) {
    const s = v.trim(); if (!wanted(s)) return v;
    const f = tr(s);
    if (f == null) { if (miss.size < 4000) miss.add(s); return v; }
    return v.replace(s, f);
  }
  /* a script read a French word back and wrote it again: that is its English (an English word stays itself) */
  function enOf(v) {
    const s = v.trim(); if (!s || FR.has(s) || LOW.has(s.toLowerCase())) return v;
    const e = BACK.get(s) ?? BACK.get(s.toLowerCase());
    return e != null ? v.replace(s, caseOf(s, e)) : v;
  }
  const t = en => (lang === 'fr' ? (wanted(String(en).trim()) ? frOf(String(en)) : String(en)) : String(en));

  /* ---------- the page: every text node and these attributes ---------- */
  const ATTRS = ['title', 'placeholder', 'aria-label', 'label'];
  const orig = new WeakMap(), mine = new WeakMap();                 // node -> its English / what we last wrote in it
  const origA = new WeakMap(), mineA = new WeakMap();               // element -> { attr: English } / { attr: ours }
  const origH = new WeakMap(), mineH = new WeakMap();               // a data-i18n="html" block -> its English / ours
  /* never translated: code, addresses, names (the shared views' own; an instrument adds translate="no") */
  const NOPE = 'script,style,textarea,input,canvas,code,kbd';
  // translate="no" holds down to an element that says translate="yes" again (the HTML rule)
  const noTr = el => { const t = el && el.closest && el.closest('[translate]'); return !!t && t.getAttribute('translate') === 'no'; };
  const blockOf = el => el && el.closest && el.closest('[data-i18n="html"]');
  const norm = h => h.replace(/\s+/g, ' ').trim();

  /* force: the language switched, so what we wrote is redone from the English we kept */
  function doText(n, force) {
    const p = n.parentElement;
    if (!p || p.closest(NOPE) || noTr(p) || blockOf(p)) return;
    const v = n.nodeValue;
    let en;
    if (mine.get(n) === v) { if (!force) return; en = orig.has(n) ? orig.get(n) : v; }
    else { en = enOf(v); orig.set(n, en); }
    const want = lang === 'fr' ? frOf(en) : en;
    if (want !== v) n.nodeValue = want;
    mine.set(n, want);
  }
  function doAttr(el, a, force) {
    if (!el.hasAttribute(a) || el.closest(NOPE) || noTr(el)) return;
    const v = el.getAttribute(a), m = mineA.get(el) || {}, o = origA.get(el) || {};
    let en;
    if (m[a] === v) { if (!force) return; en = a in o ? o[a] : v; }
    else { en = enOf(v); o[a] = en; origA.set(el, o); }
    const want = lang === 'fr' ? frOf(en) : en;
    if (want !== v) el.setAttribute(a, want);
    m[a] = want; mineA.set(el, m);
  }
  function doBlock(el, force) {
    if (el.closest(NOPE) || noTr(el)) return;
    const h = el.innerHTML;
    let en;
    if (mineH.get(el) === h) { if (!force) return; en = origH.has(el) ? origH.get(el) : h; }
    else { en = h; origH.set(el, h); }
    const n = norm(en);
    let f = FR.get(n);
    if (f == null) for (const [re, fn] of RULES) { const m = re.exec(n); if (m) { f = fn(m, x => tr(x) ?? x); if (f != null) break; } }
    if (lang === 'fr' && f == null && miss.size < 4000) miss.add(n);
    const want = lang === 'fr' && f != null ? f : en;
    if (want !== h) el.innerHTML = want;
    mineH.set(el, el.innerHTML);
  }
  function walk(root, force) {
    if (!root) return;
    if (root.nodeType === 3) return doText(root, force);
    if (root.nodeType !== 1) return;
    if (root.matches(NOPE)) return;
    if (root.matches('[data-i18n="html"]')) { doBlock(root, force); ATTRS.forEach(a => doAttr(root, a, force)); return; }
    const b = blockOf(root); if (b) return doBlock(b, force);
    ATTRS.forEach(a => doAttr(root, a, force));
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: x => x.nodeType !== 1 ? NodeFilter.FILTER_ACCEPT : x.matches(NOPE) ? NodeFilter.FILTER_REJECT
        : x.matches('[data-i18n="html"]') ? (doBlock(x, force), ATTRS.forEach(a => doAttr(x, a, force)), NodeFilter.FILTER_REJECT) : NodeFilter.FILTER_ACCEPT });
    let x;
    while ((x = w.nextNode())) {
      if (x.nodeType === 3) doText(x, force);
      else if (x.matches('[data-i18n="html"]')) { doBlock(x, force); ATTRS.forEach(a => doAttr(x, a, force)); }
      else ATTRS.forEach(a => doAttr(x, a, force));
    }
  }
  const obs = new MutationObserver(recs => {
    for (const r of recs) {
      if (r.type === 'characterData') { const b = blockOf(r.target.parentElement); if (b) doBlock(b); else doText(r.target); }
      else if (r.type === 'attributes') doAttr(r.target, r.attributeName);
      else { const b = blockOf(r.target); if (b) doBlock(b); else r.addedNodes.forEach(walk); }
    }
    obs.takeRecords();                                              // what we just wrote
  });
  function start() {
    started = true;
    walk(document.documentElement);
    obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  /* ---------- the switch ---------- */
  function set(l) {
    if (l !== 'fr' && l !== 'en') return;
    lang = l;
    try { localStorage.setItem('posteria.lang', l); } catch (_) { /* for this visit */ }
    document.documentElement.lang = l;
    walk(document.documentElement, true); obs.takeRecords();
    for (const fn of subs) { try { fn(l); } catch (e) { console.error('i18n', e); } }
  }
  document.documentElement.lang = lang;

  window.I18N = {
    add, rule, t, tr, set,
    lang: () => lang,
    onChange: fn => subs.push(fn),
    missing: () => [...miss].sort(),
    start,
  };
  /* the static page is parsed by now (scripts sit at the end of body); every later script's writes are followed */
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
