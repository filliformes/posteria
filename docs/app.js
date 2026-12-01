{
const FONTDATA = window.POSTERIA_FONTS || {};
const FONTNAMES = {anton:'Anton', archivo:'Archivo Black', grotesk:'Space Grotesk Bold', serif:'DM Serif Display', mono:'Major Mono Display'};
const fonts = {};
const $ = id => document.getElementById(id);
const TAU = Math.PI * 2;

/* ---------- formats ---------- */
const FORMATS = [
 ['Instagram', [['ig-post','Post 4:5',1080,1350],['ig-sq','Square 1:1',1080,1080],['ig-grid','Grid 3:4',1080,1440],['ig-story','Story / Reel 9:16',1080,1920]]],
 ['Facebook', [['fb-event','Event cover',1920,1005],['fb-feed','Feed landscape',1200,630],['fb-cover','Page cover',1640,624]]],
 ['X', [['x-post','Post 16:9',1600,900],['x-head','Header 3:1',1500,500]]],
 ['YouTube', [['yt-thumb','Thumbnail',1280,720],['yt-banner','Channel banner',2560,1440]]],
 ['LinkedIn', [['li-post','Post 1:1',1200,1200],['li-link','Link / landscape',1200,627]]],
 ['Music', [['album','Album cover',3000,3000],['sp-canvas','Spotify Canvas 9:16',1080,1920]]],
 ['Print', [['poster23','Poster 2:3',2400,3600],['a4','A4, 300 dpi',2480,3508],['a3','A3, 300 dpi',3508,4961],['letter','Letter, 300 dpi',2550,3300],['tabloid','Tabloid 11×17, 300 dpi',3300,5100]]],
 ['Other', [['custom','Custom size',0,0]]]];
const FMT = {}; FORMATS.forEach(([g, l]) => l.forEach(f => FMT[f[0]] = {g, l: f[1], w: f[2], h: f[3]}));

/* ---------- palettes: bg, ink, accent 1, accent 2 ---------- */
const PALETTES = {
 jfo:['#f94a20','#000000','#f6f2e8','#1a3cff'], signal:['#ff4b1f','#0d0d0d','#f6f2e8','#1a3cff'], night:['#0e1a2b','#f4efe6','#ffcf3f','#ff5a87'],
 riso:['#f4f0e6','#1d3fbb','#ff48b0','#ffe800'], acid:['#d7ff3a','#111111','#6b2bff','#ff3d3d'],
 concrete:['#c9c6bf','#111111','#ff4f00','#ffffff'], phosphor:['#050505','#2bff88','#ff2bd6','#2bd9ff'],
 ember:['#2a0a0a','#ff6a3d','#ffd2b8','#a3172b'], ice:['#e8f1ff','#0a1d3a','#00a3ff','#ff3366'],
 moss:['#24331f','#e9f0c9','#b6d94c','#f28f3b'], mono:['#ffffff','#000000','#000000','#9a9a9a']};

// The example poster: the next Jeu Formes•Ondes jam (Laboratoire Formes•Ondes, January 2027).
const DEF = {
 text:'JEU FORMES•ONDES', upper:true, split:'letters', perLine:0,
 format:'poster23', cw:1080, ch:1350,
 style:'shards', seed:135, blanks:.6, jitter:.55, gap:0, order:'read', stretch:1, pad:.04, margin:.07, cellLines:true,
 font:'archivo', tracking:0, letter:'solid', strokeW:1.5, colorMode:'ink',
 palette:'jfo', bg:'#f94a20', ink:'#000000', a1:'#f6f2e8', a2:'#1a3cff',
 blankFill:'empty',
 bgSrc:'drift-field', bgVals:{}, bgFx:[], bgArea:'off', bgAlpha:1, bgBlend:'source-over', bandSize:.3, bgTone:'palette', bgSteps:0,
 midPic:'none', showText:true, midSrc:'organic', midVals:{}, midFx:[], midTone:'own', midSteps:0,
 fillLetters:'none', fillCells:'bg', fillShapes:'none', shSpeed:1,
 spKind:'none', spCount:4, spSize:.5, spColor:'a2', spAlpha:1, spBlend:'source-over', spLayer:'behind', spArea:'zone',
 comp:null, qrUrl:'', qrCaption:'', qrSize:1, qrSpot:'auto', qrX:.9, qrY:.92,
 frame:'bands', frameFont:'same', frameSize:1.4, leading:1.05, infoColor:'ink', cropMarks:true,
 brand:'JEU FORMES•ONDES', sub:'PAR LE LABORATOIRE FORMES•ONDES', date:'27 JANVIER 2027', time:'19H - 23H', place:'LA CALE (6838 ST-HUBERT)',
 blockA:'SOIRÉE DE JAMS\nÉLECTRONIQUES\nEXPÉRIMENTAUX\nABSTRAITS\n\nAPPORTEZ UN INSTRUMENT/MACHINE', blockB:'SON | VIDEO | PLAISIR', blockC:'ENTRÉE GRATUITE / FREE\nOUVERT À TOUS•TES\nBIENVENUE AU PUBLIC',
 imgLayout:'whole', imgPieces:9, imgShift:.3, imgArea:'zone', imgFit:'cover', imgZoom:1, imgPanX:0, imgPanY:0, imgBlend:'source-over', imgAlpha:1,
 animate:true, loop:6, cycles:1, still:.3, wobble:.15, motion:.35, drift:.4,
 grain:0, misreg:0,
 exportScale:1, imgType:'png', jpgQ:.92, vidRepeat:1};
let S = Object.assign({}, DEF);
try { const s = JSON.parse(localStorage.getItem('posteria.v2') || 'null'); if (s) S = Object.assign({}, DEF, s); } catch (e) {}
if (!FONTNAMES[S.font] && S.font !== 'upload') S.font = 'anton';
function migrate(o) {
  if (o.content) { o.midPic = o.content === 'text' ? 'none' : 'image'; o.showText = o.content !== 'image'; delete o.content; }
  if ('glBg' in o) { o.bgArea = o.glBg ? 'full' : o.glBand ? 'band' : 'off'; o.fillLetters = o.glLetters ? 'bg' : 'none'; o.fillShapes = o.glShapes ? 'bg' : 'none'; }
  Object.keys(o).filter(k => /^(gl|fx)[A-Z]/.test(k) || /^g[123]$/.test(k)).forEach(k => delete o[k]);
  for (const k of ['bgVals','midVals']) if (!o[k] || typeof o[k] !== 'object') o[k] = {};
  for (const k of ['bgFx','midFx']) if (!Array.isArray(o[k])) o[k] = [];
  return o;
}
migrate(S);

/* ---------- random ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- glyph geometry ---------- */
const geomCache = new Map();
function geom(fontKey, str) {
  const key = fontKey + '|' + S.tracking + '|' + str;
  if (geomCache.has(key)) return geomCache.get(key);
  const font = fonts[fontKey]; const size = 100; const cs = []; let x = 0;
  const gl = font.stringToGlyphs(str).filter(g => g.index !== 0);
  for (let i = 0; i < gl.length; i++) {
    const g = gl[i]; const cmds = g.getPath(x, 0, size).commands; let cur = null, px = 0, py = 0;
    for (const c of cmds) {
      if (c.type === 'M') { cur = [[c.x, c.y]]; cs.push(cur); px = c.x; py = c.y; }
      else if (!cur) continue;
      else if (c.type === 'L') { cur.push([c.x, c.y]); px = c.x; py = c.y; }
      else if (c.type === 'Q') { for (let s = 1; s <= 6; s++) { const t = s / 6, m = 1 - t; cur.push([m*m*px + 2*m*t*c.x1 + t*t*c.x, m*m*py + 2*m*t*c.y1 + t*t*c.y]); } px = c.x; py = c.y; }
      else if (c.type === 'C') { for (let s = 1; s <= 8; s++) { const t = s / 8, m = 1 - t; cur.push([m*m*m*px + 3*m*m*t*c.x1 + 3*m*t*t*c.x2 + t*t*t*c.x, m*m*m*py + 3*m*m*t*c.y1 + 3*m*t*t*c.y2 + t*t*t*c.y]); } px = c.x; py = c.y; }
    }
    let k = 0; if (i < gl.length - 1) k = font.getKerningValue(g, gl[i + 1]) * size / font.unitsPerEm;
    x += g.advanceWidth * size / font.unitsPerEm + k + S.tracking * size;
  }
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const c of cs) for (const p of c) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const w = Math.max(1, x1 - x0), h = Math.max(1, y1 - y0);
  const out = {cs: cs.map(c => c.map(p => [(p[0] - x0) / w, (p[1] - y0) / h])), aspect: cs.length ? w / h : 1, str};
  if (geomCache.size > 3000) geomCache.clear();
  geomCache.set(key, out); return out;
}
function fillGeom(ctx, g, map) {
  ctx.beginPath();
  for (const c of g.cs) { let p = map(c[0][0], c[0][1]); ctx.moveTo(p[0], p[1]); for (let i = 1; i < c.length; i++) { p = map(c[i][0], c[i][1]); ctx.lineTo(p[0], p[1]); } ctx.closePath(); }
}
function textPath(ctx, font, str, x, y, size) {
  const gl = font.stringToGlyphs(str).filter(g => g.index !== 0); let cx = x; const sc = size / font.unitsPerEm;
  for (let i = 0; i < gl.length; i++) {
    for (const c of gl[i].getPath(cx, y, size).commands) {
      if (c.type === 'M') ctx.moveTo(c.x, c.y); else if (c.type === 'L') ctx.lineTo(c.x, c.y);
      else if (c.type === 'Q') ctx.quadraticCurveTo(c.x1, c.y1, c.x, c.y); else if (c.type === 'C') ctx.bezierCurveTo(c.x1, c.y1, c.x2, c.y2, c.x, c.y); else if (c.type === 'Z') ctx.closePath();
    }
    cx += gl[i].advanceWidth * sc + (i < gl.length - 1 ? font.getKerningValue(gl[i], gl[i + 1]) * sc : 0);
  }
}
const textW = (font, str, size) => { const gl = font.stringToGlyphs(str).filter(g => g.index !== 0); let w = 0; const sc = size / font.unitsPerEm;
  for (let i = 0; i < gl.length; i++) w += gl[i].advanceWidth * sc + (i < gl.length - 1 ? font.getKerningValue(gl[i], gl[i + 1]) * sc : 0); return w; };
const capH = (font, size) => ((font.tables.os2 && font.tables.os2.sCapHeight) || font.ascender * .7) / font.unitsPerEm * size;

/* ---------- text splitting ---------- */
function prep(t) { return (S.upper ? t.toUpperCase() : t).trim(); }
function chunks(r) {
  const t = prep(S.text).replace(/\//g, ' '); const words = t.split(/\s+/).filter(Boolean);
  if (S.split === 'words') return words;
  if (S.split === 'letters') return words.join('').split('');
  if (S.split === 'pairs') { const o = []; for (let i = 0; i < words.length; i += 2) o.push(words.slice(i, i + 2).join(' ')); return o; }
  const o = [];
  for (const w of words) {
    if (w.length >= 6 && r() < .4) { const m = Math.round(w.length * (.35 + r() * .3)); o.push(w.slice(0, m), w.slice(m)); }
    else if (w.length >= 3 && r() < .14) o.push(...w.split(''));
    else o.push(w);
  }
  return o;
}
function lines() {
  const t = prep(S.text);
  if (/[\/\n]/.test(t)) return t.split(/[\/\n]/).map(s => s.trim()).filter(Boolean);
  const words = t.split(/\s+/).filter(Boolean); const per = S.perLine || Math.max(1, Math.round(words.length / Math.max(1, Math.round(Math.sqrt(words.length * 1.6)))));
  const o = []; for (let i = 0; i < words.length; i += per) o.push(words.slice(i, i + per).join(' ')); return o;
}

/* ---------- geometry helpers ---------- */
const bil = (q, u, v) => { const ax = lerp(q[0][0], q[1][0], u), ay = lerp(q[0][1], q[1][1], u), bx = lerp(q[3][0], q[2][0], u), by = lerp(q[3][1], q[2][1], u); return [lerp(ax, bx, v), lerp(ay, by, v)]; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const area = q => { let s = 0; for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; };
const cen = q => [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4];
const qAspect = q => ((dist(q[0], q[1]) + dist(q[3], q[2])) / 2) / Math.max(1e-3, (dist(q[0], q[3]) + dist(q[1], q[2])) / 2);
function inset(q, d) { const c = cen(q); return q.map(p => { const l = dist(p, c) || 1; const k = Math.min(d * 1.3, l * .45); return [p[0] + (c[0] - p[0]) / l * k, p[1] + (c[1] - p[1]) / l * k]; }); }
function fitMap(q, ga) {
  const ca = qAspect(q); const ta = Math.exp(lerp(Math.log(ga), Math.log(ca), S.stretch));
  let su = 1, sv = 1; if (ta < ca) su = ta / ca; else sv = ca / ta;
  su *= 1 - S.pad; sv *= 1 - S.pad;
  return (u, v) => bil(q, .5 + (u - .5) * su, .5 + (v - .5) * sv);
}

/* ---------- frame text and the zone it leaves ---------- */
function frameGeom(W, H) {
  if (S.frame === 'composed') { if (!S.comp) S.comp = {...COMP_DEF}; return compGeom(W, H); }
  const mn = Math.min(W, H), m = mn * S.margin, avail = W - 2 * m; const ff = fonts[S.frameFont === 'same' ? S.font : S.frameFont] || fonts.grotesk;
  // Blank lines inside a block are kept (a gap), blank lines at its ends are not.
  const lines = b => { const l = (b || '').split('\n').map(prep); while (l.length && !l[0]) l.shift(); while (l.length && !l[l.length - 1]) l.pop(); return l; };
  const blocks = [S.blockA, S.blockB, S.blockC].map(lines).filter(b => b.length);
  const brand = prep(S.brand), sub = prep(S.sub), date = prep(S.date), time = prep(S.time), place = prep(S.place);
  const wOf = (arr, size) => Math.max(0, ...arr.map(t => t ? textW(ff, t, size) : 0));
  let fs = mn * .024 * S.frameSize, items, topH, botH, rail;
  for (let it = 0; it < 10; it++) {
    const B = fs * 2.1, lead = fs * 1.22 * S.leading, cf = capH(ff, fs); items = []; rail = 0; topH = 0; botH = 0;
    const put = (t, x, y, size, al, rot) => { if (t) items.push({t, x, y, size, al, rot}); };
    if (blocks.length) {
      const gap = fs * 2, ws = blocks.map(b => wOf(b, fs)); let cols;
      if (blocks.length < 3 || (ws[0] + gap + ws[1] / 2 <= avail / 2 && ws[2] + gap + ws[1] / 2 <= avail / 2)) cols = blocks.length === 1 ? [[blocks[0], 'l']] : blocks.length === 2 ? [[blocks[0], 'l'], [blocks[1], 'r']] : [[blocks[0], 'l'], [blocks[1], 'c'], [blocks[2], 'r']];
      else cols = [[blocks[0], 'l'], [[...blocks[1], '', ...blocks[2]], 'r']];
      const n = Math.max(...cols.map(c => c[0].length)); const by = H - m - (n - 1) * lead;
      cols.forEach(([b, al]) => b.forEach((t, k) => put(t, al === 'l' ? m : al === 'r' ? W - m : W / 2, by + (n - b.length + k) * lead, fs, al)));
      botH = cf + (n - 1) * lead;
      const wide = cols.length === 2 ? wOf(cols[0][0], fs) + wOf(cols[1][0], fs) + gap : 0;
      if (wide > avail) { fs *= .88; continue; }
    }
    if (S.frame === 'side') {
      // rails run from the top margin down to just above the bottom blocks, their type shrunk to fit
      const len = H - 2 * m - (botH ? botH + fs * 1.2 : 0), yb = m + len;
      const Bs = brand ? Math.min(B, B * len / textW(ff, brand, B)) : B, ss = sub ? Math.min(fs, fs * len / textW(ff, sub, fs)) : fs;
      rail = (brand ? capH(ff, Bs) : 0) + (sub ? lead : 0) + fs * .2;
      put(brand, m + capH(ff, Bs), yb, Bs, 'l', -1); if (sub) put(sub, m + capH(ff, Bs) + lead, yb, ss, 'l', -1);
      const rt = [date, time, place].filter(Boolean).join('   '); const rs = rt ? Math.min(fs, fs * len / textW(ff, rt, fs)) : fs;
      put(rt, W - m - capH(ff, rs), m, rs, 'l', 1);
    } else {
      const right = [date, time, place].filter(Boolean); const bw = brand ? textW(ff, brand, B) : 0, rw = wOf(right, fs);
      if (!brand || bw + fs * 2 + rw <= avail) {
        // title on the left, the facts in a column on the right
        const y = m + capH(ff, B); put(brand, m, brand ? y : m + cf, brand ? B : fs, 'l'); if (sub) put(sub, m, (brand ? y : m) + lead, fs, 'l');
        right.forEach((t, n) => put(t, W - m, m + cf + n * lead, fs, 'r'));
        topH = Math.max((brand ? capH(ff, B) : 0) + (sub ? lead : 0), right.length ? cf + (right.length - 1) * lead : 0);
      } else {
        // title across the top, centred, then the date on the left and place and time on the right
        const Bt = Math.min(B, B * avail / bw); let y = m + capH(ff, Bt); put(brand, W / 2, y, Bt, 'c');
        if (sub) { y += lead * 1.15; put(sub, W / 2, y, fs * .8, 'c'); }
        const rr = [place, time].filter(Boolean); y += lead * 2.2; const rowTop = y;
        if (date) put(date, m, y + (rr.length > 1 ? lead : 0), fs * 1.35, 'l');
        rr.forEach((t, n) => put(t, W - m, y + n * lead * 1.15, n === rr.length - 1 ? fs * 1.35 : fs, 'r'));
        topH = rowTop - m + Math.max(0, rr.length - 1) * lead * 1.15 + capH(ff, fs) * .4;
      }
    }
    const zh = H - 2 * m - (S.frame === 'bands' ? topH + botH + fs * 2.4 : S.frame === 'side' ? botH + fs * 1.2 : 0);
    if (zh > H * .42 || S.frame === 'off' || S.frame === 'overlay') break; fs *= .88;
  }
  const zone = {x0: m, y0: m, x1: W - m, y1: H - m};
  if (S.frame === 'bands') { zone.y0 = m + topH + (topH ? fs * 1.6 : 0); zone.y1 = H - m - botH - (botH ? fs * 1.6 : 0); }
  if (S.frame === 'side') { zone.x0 = m + rail + fs; zone.x1 = W - m - rail - fs; zone.y1 = H - m - botH - (botH ? fs * 1.2 : 0); }
  return {zone, m, fs, ff, items};
}
function drawFrame(ctx, F, W, H) {
  if (S.frame === 'off') return;
  ctx.fillStyle = S.infoColor === 'a1' ? S.a1 : S.infoColor === 'a2' ? S.a2 : S.ink;
  for (const it of F.items) {
    const w = textW(F.ff, it.t, it.size); const x0 = it.al === 'r' ? -w : it.al === 'c' ? -w / 2 : 0;
    ctx.save(); ctx.translate(it.x, it.y); if (it.rot) ctx.rotate(it.rot * Math.PI / 2); ctx.beginPath(); textPath(ctx, F.ff, it.t, x0, 0, it.size); ctx.fill(); ctx.restore();
  }
}

/* ---------- composition: the Variation button ---------- */
// A composed layout places the title, the facts (date, time, place) and the blocks, and gives the
// main text its area, from a few rules of the trade:
//   - a column grid inside the margins (4, 6 or 12 columns, one gutter), every group on its columns;
//   - a modular type scale (major third, fourth, fifth or golden ratio): body, facts, title are steps of it;
//   - one dominant alignment (flush left, flush right, or centred), mirrored as a whole;
//   - proximity: what belongs together is stacked on one leading, groups are kept apart by more space;
//   - balance: the heavy title against the light groups, often on a diagonal;
//   - type is fitted to its box (lines broken by words, sizes reduced), never overflowing it.
// Seven templates; the seed picks among the ways each one can be played.
const COMP_DEF = {t: 0, seed: 1, ratio: 1.333, cols: 6, flip: false, center: false, dateBig: false};
const COMP_NAMES = ['Masthead', 'Title at the foot', 'Sidebar', 'Vertical title', 'Diagonal', 'Centred', 'Split'];
function compPool(W, H) { const a = W / H; return a > 2.5 ? [6, 0, 4] : a > 1.3 ? [0, 1, 2, 4, 5, 6] : [0, 1, 2, 3, 4, 5]; }
function variation() {
  const r = Math.random; const [W, H] = dims(); const pool = compPool(W, H); let t;
  do t = pick(r, pool); while (S.comp && S.frame === 'composed' && t === S.comp.t && pool.length > 1);
  S.comp = {t, seed: Math.floor(r() * 1e9), ratio: pick(r, [1.25, 1.333, 1.5, 1.618]), cols: pick(r, [4, 6, 12]), flip: r() < .5, center: r() < .3, dateBig: r() < .4};
  S.frame = 'composed'; LAY = null; dirty = true; commit(); syncUI();
  toast('Composition: ' + COMP_NAMES[t] + ', ' + S.comp.cols + ' columns');
}
function compGeom(W, H) {
  const c = S.comp; const mn = Math.min(W, H), m = mn * S.margin; const ff = fonts[S.frameFont === 'same' ? S.font : S.frameFont] || fonts.grotesk;
  const lines = b => { const l = (b || '').split('\n').map(prep); while (l.length && !l[0]) l.shift(); while (l.length && !l[l.length - 1]) l.pop(); return l; };
  const blocks = [S.blockA, S.blockB, S.blockC].map(lines).filter(b => b.length);
  const brand = prep(S.brand), sub = prep(S.sub), facts = [S.date, S.time, S.place].map(prep).filter(Boolean);
  const N = c.cols, ratio = c.ratio, A = c.flip ? 'r' : 'l', O = A === 'l' ? 'r' : 'l';
  const tw = (t, s) => t ? textW(ff, t, s) : 0, ch = s => capH(ff, s);
  let s0 = mn * .02 * S.frameSize, items, zone;
  for (let it = 0; it < 9; it++, s0 *= .88) {
    items = []; const lead = s => s * 1.22 * S.leading, gut = Math.max(s0 * 1.2, mn * .015);
    const colW = (W - 2 * m - gut * (N - 1)) / N, cx = i => m + i * (colW + gut), cr = i => cx(i) + colW;
    const span = (a, b) => A === 'l' ? [cx(a), cr(b)] : [W - cr(b), W - cx(a)]; // columns a..b counted from the dominant side
    const put = (t, x, y, s, al, rot) => { if (t) items.push({t, x, y, size: s, al, rot}); };
    const xAt = (x0, x1, al) => al === 'l' ? x0 : al === 'r' ? x1 : (x0 + x1) / 2;
    // a stack of lines [{t, s}] in [x0, x1], from its top (down) or its bottom (up); returns its height
    const stackH = ls => ls.length ? ch(ls[0].s) + ls.slice(1).reduce((h, l) => h + lead(l.s), 0) : 0;
    const down = (ls, x0, x1, y, al) => { let b = y; ls.forEach((l, i) => { b += i ? lead(l.s) : ch(l.s); put(l.t, xAt(x0, x1, al), b, l.s, al); }); return stackH(ls); };
    const up = (ls, x0, x1, y, al) => { const h = stackH(ls); down(ls, x0, x1, y - h, al); return h; };
    const fit = (t, s, w) => Math.min(s, w / Math.max(1, tw(t, 1)));
    // the title broken into 1..n balanced lines, as large as fits the width and the height budget
    function title(w, maxS, maxN, maxH) {
      const words = brand.split(/\s+/).filter(Boolean); let best = null;
      for (let n = 1; n <= Math.min(maxN, Math.max(1, words.length)); n++) {
        const per = Math.ceil(words.length / n); const ls = []; for (let i = 0; i < words.length; i += per) ls.push(words.slice(i, i + per).join(' '));
        let s = Math.min(maxS, ...ls.map(l => fit(l, maxS, w))); const hh = s2 => stackH(ls.map(t => ({t, s: s2})));
        if (hh(s) > maxH) s *= maxH / hh(s);
        if (!best || s > best.s * 1.08) best = {ls, s};
      }
      return best ? best.ls.map(t => ({t, s: best.s})) : [];
    }
    const tDesc = T => T.length ? T[0].s * .24 : 0; // how far a large title reaches below its last baseline
    const subL = sub ? [{t: sub, s: s0}] : [];
    const dateS = s0 * (c.dateBig ? ratio * ratio : ratio);
    const factsL = facts.map((t, i) => ({t, s: i === 0 ? dateS : s0 * (c.dateBig ? 1 : ratio)}));
    const fitLines = (ls, w) => { const k = Math.min(1, ...ls.map(l => w / Math.max(1, tw(l.t, l.s)))); return ls.map(l => ({t: l.t, s: l.s * k})); };
    const blockL = b => b.map(t => ({t, s: s0}));
    const blocksH = () => Math.max(0, ...blocks.map(b => stackH(blockL(b))), blocks.length === 3 ? stackH(blockL([...blocks[1], '', ...blocks[2]])) : 0);
    // blocks side by side on the columns of [x0, x1]
    const blockRow = (x0, x1, yBottom, al) => { let bl = blocks; const k0 = bl.length; if (!k0) return 0;
      const shrink = (cols, w) => Math.min(...cols.map(b => Math.min(1, w / Math.max(1, ...b.map(t => tw(t, s0))))));
      if (k0 === 3 && shrink(bl, (x1 - x0 - gut * 2) / 3) < .8) bl = [bl[0], [...bl[1], '', ...bl[2]]];
      const k = bl.length; const w = (x1 - x0 - gut * (k - 1)) / k; let h = 0; const f = shrink(bl, w); // one size for every block
      bl.forEach((b, i) => { const order = al === 'r' ? k - 1 - i : i; const bx = x0 + order * (w + gut); h = Math.max(h, up(b.map(t => ({t, s: s0 * f})), bx, bx + w, yBottom, al)); }); return h; };
    const blockStack = (x0, x1, yBottom, al) => { const f = Math.min(1, ...blocks.flat().map(t => (x1 - x0) / Math.max(1, tw(t, s0)))); let y = yBottom, h = 0;
      [...blocks].reverse().forEach((b, i) => { const hh = up(b.map(t => ({t, s: s0 * f})), x0, x1, y, al) + (i < blocks.length - 1 ? lead(s0 * f) * 1.2 : 0); y -= hh; h += hh; }); return h; };
    const t = c.t;
    if (t === 0) { // masthead: the title across the top, facts under it, blocks at the foot
      const al = c.center ? 'c' : A; const T = title(W - 2 * m, s0 * ratio ** 7, 2, H * .2);
      let y = m + down(T, m, W - m, m, al) + tDesc(T); if (subL.length) y += lead(s0) * .3 + down(subL, m, W - m, y + lead(s0) * .3, al);
      y += lead(s0) * 1.4; const [fx0, fx1] = c.center ? [m, W - m] : span(0, N - 1);
      y += down(fitLines(factsL, (fx1 - fx0)), fx0, fx1, y, c.center ? 'c' : O);
      const bh = blockRow(m, W - m, H - m, c.center ? 'c' : A); zone = {x0: m, y0: y + gut * 1.4, x1: W - m, y1: H - m - bh - (bh ? gut * 1.4 : 0)};
    } else if (t === 1) { // the title at the foot, blocks along the top
      const bh = blockRow(m, W - m, m + blocksH(), A);
      const T = title(W - 2 * m, s0 * ratio ** 7, 3, H * .26); let y = H - m; y -= up(T, m, W - m, y, A);
      if (subL.length) { y -= lead(s0) * .4; y -= up(subL, m, W - m, y, A); }
      y -= lead(s0) * 1.2; const [fx0, fx1] = span(Math.floor(N / 2), N - 1); y -= up(fitLines(factsL, fx1 - fx0), fx0, fx1, y, O);
      zone = {x0: m, y0: m + bh + (bh ? gut * 1.4 : 0), x1: W - m, y1: y - gut * 1.4};
    } else if (t === 2) { // a sidebar on the dominant side holds everything; the main text takes the rest
      const k = N === 4 ? 1 : N === 6 ? 2 : 4; const [sx0, sx1] = span(0, k - 1);
      const T = title(sx1 - sx0, s0 * ratio ** 6, 4, H * .32); let y = m + down(T, sx0, sx1, m, A) + tDesc(T);
      if (subL.length) y += lead(s0) * .3 + down(fitLines(subL, sx1 - sx0), sx0, sx1, y + lead(s0) * .3, A);
      y += lead(s0) * 1.4; down(fitLines(factsL, sx1 - sx0), sx0, sx1, y, A);
      blockStack(sx0, sx1, H - m, A);
      const [zx0, zx1] = span(k, N - 1); zone = {x0: zx0, y0: m, x1: zx1, y1: H - m};
    } else if (t === 3) { // the title runs up the dominant edge, the rest sits at the foot
      const bh = Math.max(blocksH(), stackH(factsL)); const len = H - 2 * m - bh - gut * 1.4;
      const Ts = Math.min(fit(brand, s0 * ratio ** 5, len), (colW + gut) * 1.3 / .72); const sS = sub ? Math.min(s0, fit(sub, s0, len)) : 0, gT = Math.max(s0 * .5, Ts * .25);
      const band = ch(Ts) + (sub ? gT + ch(sS) : 0);
      // rotated a quarter turn: reading upward on the left edge, downward on the right one; caps toward the edge
      if (A === 'l') { put(brand, m + ch(Ts), m + len, Ts, 'l', -1); if (sub) put(sub, m + ch(Ts) + gT + ch(sS), m + len, sS, 'l', -1); }
      else { put(brand, W - m - ch(Ts), m, Ts, 'l', 1); if (sub) put(sub, W - m - ch(Ts) - gT - ch(sS), m, sS, 'l', 1); }
      const zx0 = A === 'l' ? m + band + gut : m, zx1 = A === 'l' ? W - m : W - m - band - gut;
      const half = (zx1 - zx0) / 2; up(fitLines(factsL, half - gut), O === 'r' ? zx1 - half : zx0, O === 'r' ? zx1 : zx0 + half, H - m, O);
      const k = blocks.length; if (k) { const bw = (half - gut * k) / k; blocks.forEach((b, i) => { const bx = (A === 'l' ? zx0 : zx1 - half) + i * (bw + gut); up(fitLines(blockL(b), bw), bx, bx + bw, H - m, 'l'); }); }
      zone = {x0: zx0, y0: m, x1: zx1, y1: H - m - bh - gut * 1.4};
    } else if (t === 4) { // diagonal: the title high on one side, the facts low on the other
      const [tx0, tx1] = span(0, Math.max(0, Math.ceil(N * .67) - 1)); const T = title(tx1 - tx0, s0 * ratio ** 7, 3, H * .26);
      let y = m + down(T, tx0, tx1, m, A) + tDesc(T); if (subL.length) y += lead(s0) * .3 + down(fitLines(subL, tx1 - tx0), tx0, tx1, y + lead(s0) * .3, A);
      const [fx0, fx1] = span(Math.floor(N / 2), N - 1); const fh = up(fitLines(factsL.map((l, i) => i === 0 ? {t: l.t, s: s0 * ratio * ratio} : l), fx1 - fx0), fx0, fx1, H - m, O);
      const [bx0, bx1] = span(0, Math.floor(N / 2) - 1); const bh = blockStack(bx0, bx1, H - m, A);
      const [zx0, zx1] = span(N > 4 ? 1 : 0, N - 1); zone = {x0: zx0, y0: y + gut * 1.4, x1: zx1, y1: H - m - Math.max(fh, bh) - gut * 1.4};
    } else if (t === 5) { // centred: one axis down the middle
      const T = title(W - 2 * m, s0 * ratio ** 6, 2, H * .18); let y = m + down(T, m, W - m, m, 'c') + tDesc(T);
      if (subL.length) y += lead(s0) * .3 + down(subL, m, W - m, y + lead(s0) * .3, 'c');
      if (facts.length) { y += lead(s0) * 1.2; y += down(fitLines([{t: facts.join('   /   '), s: s0 * ratio}], W - 2 * m), m, W - m, y, 'c'); }
      const bh = blockRow(m, W - m, H - m, 'c'); zone = {x0: m, y0: y + gut * 1.4, x1: W - m, y1: H - m - bh - (bh ? gut * 1.4 : 0)};
    } else { // split: the main text on one side, all the words on the other
      const k = Math.max(1, Math.round(N * .38)); const [ix0, ix1] = span(N - k, N - 1); const iw = ix1 - ix0;
      const T = title(iw, s0 * ratio ** 6, 4, H * .38); let y = m + down(T, ix0, ix1, m, A) + tDesc(T);
      if (subL.length) y += lead(s0) * .3 + down(fitLines(subL, iw), ix0, ix1, y + lead(s0) * .3, A);
      y += lead(s0) * 1.2; down(fitLines(factsL, iw), ix0, ix1, y, A);
      blockStack(ix0, ix1, H - m, A);
      const [zx0, zx1] = span(0, N - k - 1); zone = {x0: zx0, y0: m, x1: zx1, y1: H - m};
    }
    // enough room for the main text, and nothing in the frame text overlapping itself
    const boxes = items.map(i => itemBox(i, ff)); let clash = false;
    for (let a = 0; a < boxes.length && !clash; a++) for (let b = a + 1; b < boxes.length; b++) if (overlap(boxes[a], boxes[b]) > 1) { clash = true; break; }
    if (!clash && zone.y1 - zone.y0 > H * .3 && zone.x1 - zone.x0 > W * .35) break;
  }
  return {zone, m, fs: s0, ff, items};
}
// The rectangle a frame text item covers (its cap height above the baseline, a little below it).
function itemBox(it, ff) {
  const w = textW(ff, it.t, it.size), h = capH(ff, it.size), d = it.size * .22;
  const x0 = it.al === 'r' ? -w : it.al === 'c' ? -w / 2 : 0; let b = [x0, -h, x0 + w, d];
  if (it.rot) { const s = it.rot; const pts = [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].map(([x, y]) => s > 0 ? [-y, x] : [y, -x]); b = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))]; }
  return [it.x + b[0], it.y + b[1], it.x + b[2], it.y + b[3]];
}
const overlap = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));

/* ---------- QR code ---------- */
// The code (qrcode-generator, MIT, Kazuhiko Arase, in qr.js), dark modules on the lighter of ink and
// ground, with its four-module quiet zone; placed where it covers no words, near the facts.
const qrCache = {url: null, m: null};
function qrMatrix(url) {
  if (qrCache.url === url) return qrCache.m;
  let m = null;
  try { const Q = window.PQR; Q.stringToBytes = Q.stringToBytesFuncs['UTF-8']; const q = Q(0, 'M'); q.addData(url, 'Byte'); q.make(); const n = q.getModuleCount(); m = {n, dark: (r, c) => q.isDark(r, c)}; }
  catch (e) { m = null; if (url) toast('This link is too long for a QR code.'); }
  qrCache.url = url; qrCache.m = m; return m;
}
const lum = h => { const [r, g, b] = hex3(h).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
function qrColours() {
  let dark = S.ink, light = S.bg; if (lum(dark) > lum(light)) [dark, light] = [light, dark];
  const contrast = (lum(light) + .05) / (lum(dark) + .05); return contrast < 4 ? ['#000000', '#ffffff'] : [dark, light];
}
// Placement: the code's visible square stays inside the margins; with its quiet zone and caption it must
// not touch any frame text. Auto prefers the lower right, then the other corners, close to the margins;
// if only the main text's area is free there, that area gives up the room.
function qrPlace(F, W, H, cells) {
  const url = (S.qrUrl || '').trim(); if (!url || !window.PQR) return null; const M = qrMatrix(url); if (!M) return null;
  const mn = Math.min(W, H), m = F.m; let vs = mn * .12 * S.qrSize; const cap = prep(S.qrCaption || ''), capS = F.fs * .9;
  const ff = F.ff; const capH0 = cap ? capH(ff, capS) * 1.9 : 0;
  const obstacles = F.items.map(i => itemBox(i, ff));
  const capW = cap ? textW(ff, cap, capS) : 0;
  const foot = (x, y, v) => { const q = v / M.n * 4, right = x + v / 2 > W / 2, cw = Math.max(v + q, capW);
    return right ? [Math.min(x - q, x + v - cw), y - q, x + v + q, y + v + q + (cap ? capH0 : 0)] : [x - q, y - q, Math.max(x + v + q, x + cw), y + v + q + (cap ? capH0 : 0)]; };
  const make = (x, y, v) => ({x, y, v, n: M.n, cap, capS, capRight: x + v / 2 > W / 2});
  if (S.qrSpot === 'custom') { const x = m + S.qrX * (W - 2 * m - vs), y = m + S.qrY * (H - 2 * m - vs - capH0); return make(x, y, vs); }
  const corners = {br: [W - m, H - m, 0], bl: [m, H - m, .18], tr: [W - m, m, .3], tl: [m, m, .42]};
  const want = S.qrSpot === 'auto' ? Object.keys(corners) : [S.qrSpot];
  const Z = F.zone, zr = [Z.x0, Z.y0, Z.x1, Z.y1];
  for (let tries = 0; tries < 4; tries++, vs *= .85) {
    let best = null; const step = vs / 5;
    const xs = [], ys = []; for (let x = m; x <= W - m - vs + .1; x += step) xs.push(x); xs.push(W - m - vs);
    for (let y = m; y <= H - m - vs - capH0 + .1; y += step) ys.push(y); ys.push(H - m - vs - capH0);
    for (const x of xs) for (const y of ys) {
      const f = foot(x, y, vs); if (obstacles.some(o => overlap(o, f) > 0)) continue;
      const zo = overlap(zr, f) / (vs * vs);
      for (const k of want) { const [ax, ay, pen] = corners[k]; const dx = (ax > W / 2 ? ax - (x + vs) : x - ax) / W, dy = (ay > H / 2 ? ay - (y + vs + capH0) : y - ay) / H;
        const sc = zo * 4 + Math.hypot(dx, dy) * 3 + pen; if (!best || sc < best.sc) best = {sc, x, y, zo}; }
    }
    if (best && (best.zo === 0 || tries === 3)) {
      if (best.zo > 0) { // the main text's area gives way: from below or from above, whichever keeps more of it
        const f = foot(best.x, best.y, vs), g = F.fs;
        if (f[1] > (Z.y0 + Z.y1) / 2) Z.y1 = Math.min(Z.y1, f[1] - g); else if (f[3] < (Z.y0 + Z.y1) / 2) Z.y0 = Math.max(Z.y0, f[3] + g);
        else if (f[0] > (Z.x0 + Z.x1) / 2) Z.x1 = Math.min(Z.x1, f[0] - g); else Z.x0 = Math.max(Z.x0, f[2] + g);
      }
      return make(best.x, best.y, vs);
    }
  }
  return null;
}
function drawQR(ctx, Q) {
  if (!Q) return; const M = qrMatrix((S.qrUrl || '').trim()); if (!M) return; const [dark, light] = qrColours(); const u = Q.v / M.n, q = u * 4;
  ctx.fillStyle = light; ctx.fillRect(Q.x - q, Q.y - q, Q.v + 2 * q, Q.v + 2 * q);
  ctx.fillStyle = dark; ctx.beginPath();
  for (let r = 0; r < M.n; r++) for (let c = 0; c < M.n; c++) if (M.dark(r, c)) ctx.rect(Q.x + c * u - .01, Q.y + r * u - .01, u + .02, u + .02);
  ctx.fill();
  if (Q.cap) { const ff = LAY.F.ff; ctx.fillStyle = S.infoColor === 'a1' ? S.a1 : S.infoColor === 'a2' ? S.a2 : S.ink; const w = textW(ff, Q.cap, Q.capS);
    ctx.beginPath(); textPath(ctx, ff, Q.cap, Q.capRight ? Q.x + Q.v - w : Q.x, Q.y + Q.v + q + capH(ff, Q.capS) * 1.3, Q.capS); ctx.fill(); }
}

/* ---------- layouts ---------- */
function cutQuads(r, Z, n, style, target = 2.2) {
  if (!(Z.x1 - Z.x0 > 1)) Z = Object.assign({}, Z, {x1: Z.x0 + 1}); if (!(Z.y1 - Z.y0 > 1)) Z = Object.assign({}, Z, {y1: Z.y0 + 1});
  const zw = Z.x1 - Z.x0, zh = Z.y1 - Z.y0; const zq = [[Z.x0, Z.y0], [Z.x1, Z.y0], [Z.x1, Z.y1], [Z.x0, Z.y1]];
  let quads = [];
    if (style === 'shards') {
      const j = S.jitter * .32; quads = [zq.map(p => [p[0] + (r() - .5) * j * zw * .2, p[1] + (r() - .5) * j * zh * .1])];
      while (quads.length < n) {
        let bi = 0, ba = -1; quads.forEach((q, i) => { const a = area(q) * (.6 + r() * .8); if (a > ba) { ba = a; bi = i; } });
        const q = quads[bi]; const asp = qAspect(q); const vert = r() < .15 ? asp < target : asp > target;
        const t1 = .5 + (r() - .5) * j * 2.2, t2 = .5 + (r() - .5) * j * 2.2; let A, Bq;
        if (vert) { const a = [lerp(q[0][0], q[1][0], t1), lerp(q[0][1], q[1][1], t1)], b = [lerp(q[3][0], q[2][0], t2), lerp(q[3][1], q[2][1], t2)]; A = [q[0], a, b, q[3]]; Bq = [a, q[1], q[2], b]; }
        else { const a = [lerp(q[0][0], q[3][0], t1), lerp(q[0][1], q[3][1], t1)], b = [lerp(q[1][0], q[2][0], t2), lerp(q[1][1], q[2][1], t2)]; A = [q[0], q[1], b, a]; Bq = [a, b, q[2], q[3]]; }
        quads.splice(bi, 1, A, Bq);
      }
    } else {
      const rows = clamp(Math.round(Math.sqrt(n * Math.max(zh, 1) / Math.max(zw, 1))) || 1, 1, n); const rh = Array.from({length: rows}, () => .6 + r()); const rs = rh.reduce((a, b) => a + b);
      let y = Z.y0, left = n;
      for (let i = 0; i < rows; i++) {
        const c = i === rows - 1 ? left : clamp(Math.round(left / (rows - i) + (r() - .5) * 1.5), 1, left - (rows - i - 1)); left -= c;
        const h = rh[i] / rs * zh; const cw = Array.from({length: c}, () => .5 + r() * 1.3); const cs = cw.reduce((a, b) => a + b); let x = Z.x0;
        for (let k = 0; k < c; k++) { const w = cw[k] / cs * zw; quads.push([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); x += w; }
        y += h;
      }
    }
  return quads;
}
let LAY = null;
function layout(W, H) {
  const r = rng(S.seed); const F = frameGeom(W, H); const QR = qrPlace(F, W, H); const Z = F.zone; const zw = Z.x1 - Z.x0, zh = Z.y1 - Z.y0; const mn = Math.min(W, H);
  const gap = S.gap * mn * .012; const cells = []; const colr = () => S.colorMode === 'ink' ? 'ink' : S.colorMode === 'two' ? (r() < .25 ? 'a1' : 'ink') : pick(r, ['ink', 'ink', 'a1', 'a2']);
  const zq = [[Z.x0, Z.y0], [Z.x1, Z.y0], [Z.x1, Z.y1], [Z.x0, Z.y1]];
  const style = S.style;
  if (!S.showText) {}
  else if (style === 'shards' || style === 'grid') {
    const ch = chunks(r); const nb = Math.round(ch.length * S.blanks * 1.4); const n = Math.max(1, ch.length + nb);
    const asp = ch.map(t => geom(S.font, t).aspect).sort((a, b) => a - b); const target = clamp(asp[Math.floor(asp.length / 2)] || 2.2, .7, 4);
    let quads = cutQuads(r, Z, n, style, target);
    quads = quads.map(q => inset(q, gap));
    const yr = q => [Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[1]))];
    const byY = quads.map((q, i) => i).sort((a, b) => cen(quads[a])[1] - cen(quads[b])[1]); const rowsR = [];
    for (const i of byY) { const cy = cen(quads[i])[1]; const row = rowsR.find(rw => cy >= rw.t && cy <= rw.b); if (row) row.ids.push(i); else { const [t, b] = yr(quads[i]); rowsR.push({t, b, ids: [i]}); } }
    const order = rowsR.flatMap(rw => rw.ids.sort((a, b) => cen(quads[a])[0] - cen(quads[b])[0]));
    const blankSet = new Set(); const pool = order.slice(); while (blankSet.size < Math.min(nb, quads.length - ch.length)) blankSet.add(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    const textCells = order.filter(i => !blankSet.has(i)); const gs = ch.map(s => geom(S.font, s));
    let pairs;
    if (S.order === 'fit') { const tc = textCells.slice().sort((a, b) => qAspect(quads[b]) - qAspect(quads[a])); const go = gs.map((g, i) => i).sort((a, b) => gs[b].aspect - gs[a].aspect); pairs = tc.map((c, i) => [c, gs[go[i]]]); }
    else pairs = textCells.map((c, i) => [c, gs[i]]);
    for (const [c, g] of pairs) cells.push({q: quads[c], g, col: colr()});
    for (const c of blankSet) cells.push({q: quads[c], fill: S.blankFill === 'mixed' ? pick(r, ['ink', 'accent', 'hatch', 'outline', 'dots', 'module', 'shader', 'ink']) : S.blankFill, col: pick(r, ['a1', 'a2', 'ink']), mod: Math.floor(r() * 6), rot: Math.floor(r() * 4)});
  } else if (style === 'stack' || style === 'wave') {
    const L = lines(); const n = L.length; const wts = L.map(() => .7 + r() * .8); const ws = wts.reduce((a, b) => a + b, 0) || 1;
    let yl = Z.y0, yr = Z.y0; const sk = style === 'stack' ? S.jitter * .5 : 0;
    L.forEach((s, i) => {
      const h = wts[i] / ws * zh; let nl = yl + h, nr = yr + h;
      if (i < n - 1) { const d = (r() - .5) * h * sk; nl += d; nr -= d; } else { nl = Z.y1; nr = Z.y1; }
      cells.push({q: inset([[Z.x0, yl], [Z.x1, yr], [Z.x1, nr], [Z.x0, nl]], gap * .5), g: geom(S.font, s), col: colr(), row: i, wave: style === 'wave', amp: (.15 + r() * .25) * S.jitter, f: .5 + r() * 1.2});
      yl = nl; yr = nr;
    });
  } else if (style === 'orbit') {
    const L = lines(); const R = Math.min(zw, zh) / 2; const c = [(Z.x0 + Z.x1) / 2, (Z.y0 + Z.y1) / 2];
    const wts = L.map(() => .7 + r() * .6); const ws = wts.reduce((a, b) => a + b, 0) || 1; let ro = R;
    L.forEach((s, i) => { const t = wts[i] / ws * R * .92; cells.push({orbit: true, c, ro, t: t - gap, g: geom(S.font, s), col: colr(), a0: r() * TAU, dir: i % 2 ? -1 : 1}); ro -= t; });
  } else {
    const ch = chunks(r);
    ch.forEach((s, i) => { const g = geom(S.font, s); let h = mn * (.07 + r() * r() * .32); let w = h * Math.min(g.aspect, 6); const rot = (r() - .5) * S.jitter * 2.4;
      // the rotated box's extent, shrunk until it fits the area, then placed inside it
      const ext = (w, h) => [Math.abs(w * Math.cos(rot)) + Math.abs(h * Math.sin(rot)), Math.abs(w * Math.sin(rot)) + Math.abs(h * Math.cos(rot))];
      let [ex, ey] = ext(w, h); const f = Math.min(1, zw * .96 / ex, zh * .96 / ey); w *= f; h *= f; [ex, ey] = ext(w, h);
      cells.push({scatter: true, g, col: colr(), cx: Z.x0 + ex / 2 + r() * (zw - ex), cy: Z.y0 + ey / 2 + r() * (zh - ey), h, w, rot, i}); });
  }
  let img = null;
  if (S.midPic !== 'none') {
    const A = S.imgArea === 'full' ? {x0: 0, y0: 0, x1: W, y1: H} : Z; img = {A, cells: []};
    if (S.imgLayout === 'cut') { const ir = rng(S.seed * 13 + 5);
      cutQuads(ir, A, Math.max(2, S.imgPieces), style === 'grid' ? 'grid' : 'shards').map(q => inset(q, gap)).forEach(q => {
        if (ir() < S.blanks * .3) cells.push({q, fill: S.blankFill === 'mixed' ? pick(ir, ['ink', 'accent', 'hatch', 'dots', 'module']) : S.blankFill, col: pick(ir, ['a1', 'a2', 'ink']), mod: Math.floor(ir() * 6), rot: Math.floor(ir() * 4)});
        else img.cells.push({q, dx: ir() - .5, dy: ir() - .5, p: ir() * TAU}); }); }
  }
  // generative shapes
  const shapes = []; const sr = rng(S.seed * 7 + 3); const A = S.spArea === 'zone' ? Z : {x0: 0, y0: 0, x1: W, y1: H};
  for (let i = 0; i < S.spCount; i++) shapes.push({x: lerp(A.x0, A.x1, sr()), y: lerp(A.y0, A.y1, sr()), s: mn * (.05 + sr() * sr() * .5) * S.spSize * 2, rot: sr() * TAU, p: sr() * TAU, k: sr(), col: S.spColor === 'mixed' ? pick(sr, ['a1', 'a2', 'ink']) : S.spColor});
  LAY = {W, H, F, Z, cells, shapes, area: A, img, qr: QR};
}

/* ---------- motion ---------- */
let PH = 0;
function disp(p, mn) { const a = S.motion * mn * .012; if (!a) return p; return [p[0] + a * Math.sin(PH + p[1] * 3.1 / mn + 1.3), p[1] + a * Math.cos(PH + p[0] * 2.7 / mn)]; }
function wob(map, mn) { const a = S.wobble * mn * .006; if (!a) return map; return (u, v) => { const p = map(u, v); return [p[0] + a * Math.sin(PH * 2 + p[1] * 9 / mn), p[1] + a * Math.cos(PH * 2 + p[0] * 8 / mn)]; }; }
function cellMap(c, mn) {
  if (c.q) {
    const q = c.q.map(p => disp(p, mn));
    if (c.wave) { const base = fitMap(q, c.g.aspect); const rh = (dist(q[0], q[3]) + dist(q[1], q[2])) / 2; return {q, map: (u, v) => { const p = base(u, v); return [p[0], p[1] + c.amp * rh * Math.sin(TAU * c.f * u + c.row * .9 + S.motion * 2 * Math.sin(PH + c.row))]; }}; }
    return {q, map: fitMap(q, c.g ? c.g.aspect : 1)};
  }
  if (c.orbit) {
    const rm = c.ro - c.t / 2; const prop = c.g.aspect * c.t / rm; const span = Math.min(TAU * .985, Math.exp(lerp(Math.log(Math.max(.05, prop)), Math.log(TAU * .985), S.stretch)));
    const a0 = -Math.PI / 2 - span / 2 + c.dir * S.motion * .5 * Math.sin(PH + c.ro);
    return {map: (u, v) => { const a = a0 + u * span, rr = c.ro - (S.pad / 2 + v * (1 - S.pad)) * c.t; return [c.c[0] + Math.cos(a) * rr, c.c[1] + Math.sin(a) * rr]; }};
  }
  const rot = c.rot + S.motion * .15 * Math.sin(PH + c.i), cs = Math.cos(rot), sn = Math.sin(rot); const dx = S.motion * mn * .02 * Math.sin(PH + c.i * 1.7);
  return {map: (u, v) => { const x = (u - .5) * c.w, y = (v - .5) * c.h; return [c.cx + dx + x * cs - y * sn, c.cy + x * sn + y * cs]; }};
}
const C = k => k === 'a1' ? S.a1 : k === 'a2' ? S.a2 : k === 'ink' ? S.ink : k;

/* ---------- pictures: Palinopsia's ISF sources and effects, Posteria's own (isf.js) ---------- */
const DATA = window.PAL_SHADERS || {gen: [], fx: [], own: [], tone: null};
const ENGINE = window.PISF ? PISF.createEngine() : null;
const SH = {};
const head = s => { if (!s.head) s.head = PISF.parseHeader(s.source); return s.head; };
[...DATA.own, ...DATA.gen, ...DATA.fx, ...(DATA.tone ? [DATA.tone] : [])].forEach(s => SH[s.id] = s);
const GEN_IDS = [...DATA.own, ...DATA.gen].map(s => s.id), FX_IDS = DATA.fx.map(s => s.id);
const genGroup = s => s.origin === 'posteria' ? 'Posteria' : s.native ? 'Palinopsia: engines' : 'Palinopsia: ' + ((head(s).CATEGORIES || [])[1] || 'Generators');
const fxGroup = s => 'Palinopsia: ' + ((head(s).CATEGORIES || []).find(c => c !== 'FX' && c !== 'Effect') || 'Effects');
const knobs = id => (head(SH[id]).INPUTS || []).filter(i => i.TYPE !== 'image');
function defaults(id) { const o = {}; for (const i of knobs(id)) o[i.NAME] = i.DEFAULT !== undefined ? i.DEFAULT : i.TYPE === 'color' ? [1, 1, 1, 1] : i.TYPE === 'bool' || i.TYPE === 'event' ? false : i.TYPE === 'point2D' ? [.5, .5] : i.TYPE === 'long' ? (i.VALUES || [0])[0] : i.MIN !== undefined ? i.MIN : 0; return o; }
function vals(store, id) { return Object.assign(defaults(id), store[id] || {}); }
function dice(id, r) {
  r = r || Math.random; const cur = SH[id].curated || {}; const o = {};
  for (const i of knobs(id)) {
    if (i.TYPE === 'float') { const [a, b] = cur[i.NAME] || [i.MIN, i.MAX]; if (a === undefined || b === undefined) continue; o[i.NAME] = +(a + (b - a) * r()).toFixed(4); }
    else if (i.TYPE === 'long' && i.VALUES && cur[i.NAME]) { const [a, b] = cur[i.NAME]; const ok = i.VALUES.filter(v => v >= a && v <= b && !((HIDE[id] && HIDE[id][i.NAME]) || []).includes(v)); if (ok.length) o[i.NAME] = pick(r, ok); }
    else if (i.TYPE === 'bool' && cur[i.NAME]) o[i.NAME] = r() < .5;
  }
  return o;
}
const pulses = new Set();
function uniforms(slot, id, v) {
  const o = {};
  for (const i of knobs(id)) { const x = v[i.NAME];
    if (i.TYPE === 'event') o[i.NAME] = pulses.has(slot + ':' + i.NAME);
    else if (i.TYPE === 'color') o[i.NAME] = Array.isArray(x) ? x : [1, 1, 1, 1];
    else if (i.TYPE === 'long') o[i.NAME] = +x;
    else o[i.NAME] = x; }
  return o;
}
const hexA = h => [...hex3(h), 1];
const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const IMG = {has: false, name: '', bmp: null, key: ''};
function toneStep(slot) {
  const mode = S[slot + 'Tone']; if (mode === 'own' || !DATA.tone) return [];
  // The background's darks go to the ground, so ink type stays readable on it; the middle's go to ink.
  const c = slot === 'bg' ? {c1: hexA(S.bg), c2: hexA(S.a2), c3: hexA(S.a1), ground: hexA(S.a1)} : {c1: hexA(S.ink), c2: hexA(S.a2), c3: hexA(S.a1), ground: hexA(S.bg)};
  return [{key: slot + ':tone', source: DATA.tone.source, values: Object.assign({mode: mode === 'duotone' ? 1 : 0, steps: +S[slot + 'Steps']}, c)}];
}
function fxSteps(slot) {
  return S[slot + 'Fx'].filter(f => SH[f.id]).map((f, n) => ({key: slot + ':fx' + n, source: SH[f.id].source, values: uniforms(slot + ':fx' + n, f.id, Object.assign(defaults(f.id), f.v || {}))}));
}
const imgCache = new Map(); // one upload per size (the middle, the background's reader, an engine's side)
function imageHandle(w, h) {
  const key = [IMG.name, IMG.n, S.imgFit, S.imgZoom, S.imgPanX, S.imgPanY].join('|'), sz = w + 'x' + h;
  const hit = imgCache.get(sz); if (hit && hit.key === key) return hit.h;
  const [c, x] = layer('imgUp', w, h); const ia = IMG.bmp.width / IMG.bmp.height, oa = w / h;
  let dw, dh; if ((S.imgFit === 'cover') === (ia > oa)) { dh = h; dw = h * ia; } else { dw = w; dh = w / ia; }
  dw *= S.imgZoom; dh *= S.imgZoom; x.drawImage(IMG.bmp, (w - dw) / 2 + S.imgPanX * w * .5, (h - dh) / 2 + S.imgPanY * h * .5, dw, dh);
  const hd = ENGINE.upload('img:' + sz, c); imgCache.delete(sz); imgCache.set(sz, {key, h: hd});
  while (imgCache.size > 3) { const old = imgCache.keys().next().value; imgCache.delete(old); ENGINE.freeUpload('img:' + old); }
  return hd;
}
const shTime = () => S.animate ? (performance.now() - t0) / 1000 * S.shSpeed : S.still * S.loop * S.shSpeed;
let exporting = false, VTIME = null;
const usesPic = p => S.fillLetters === p || S.fillShapes === p || (S.fillCells === p && LAY && LAY.cells.some(c => c.fill === 'shader' || (c.fill === 'mixed')));
// A source as the first step of a chain: an ISF shader, or one of Palinopsia's native engines
// (drawn at a fixed working size, so its state survives export), whose output feeds the effects.
function sourceInput(slot, id, w, h, time) {
  const v = uniforms(slot + ':src', id, vals(S[slot + 'Vals'], id));
  if (!SH[id].native) return {steps: [{key: slot + ':src', source: SH[id].source, values: v, images: srcImages(id, w, h)}], input: null};
  const nv = {}; for (const n in v) nv[n] = typeof v[n] === 'boolean' ? (v[n] ? 1 : 0) : v[n];
  const nw = w, nh = h; // the chain's working size, the same in preview and export
  const dk = slot + ':' + id; if (pulses.has(slot + ':src:clear') && DRAW[dk] && DRAW[dk].length) { DRAW[dk] = []; keepSoon(); }
  return {steps: [], input: ENGINE.native(slot + ':src', id, nv, time, nw, nh, IMG.has && readsImage(id, ['side']) ? imageHandle(nw, nh) : null, DRAW[dk])};
}
function renderPictures(k, W, H) {
  const out = {bg: null, mid: null}; if (!ENGINE) return out;
  // Pictures render at one working size from the format (at most 1200 px on the sheet's long side), the same in
  // preview and export: feedback shaders and engines keep their state, and the export shows what the preview showed.
  const ws = Math.min(1, 1200 / Math.max(W, H)); const time = VTIME !== null ? VTIME * S.shSpeed : shTime();
  if (S.bgSrc !== 'none' && SH[S.bgSrc] && (S.bgArea !== 'off' || usesPic('bg'))) {
    const w = Math.max(8, Math.round(W * ws)), h = Math.max(8, Math.round(H * ws));
    const src = sourceInput('bg', S.bgSrc, w, h, time);
    const r = ENGINE.chain([...src.steps, ...fxSteps('bg'), ...toneStep('bg')], time, w, h, src.input); if (r) { const [c, x] = layer('bgPic', w, h); const P = ENGINE.present(r); x.drawImage(P.canvas, P.sx, P.sy, P.w, P.h, 0, 0, w, h); out.bg = {c, x: 0, y: 0, w: W, h: H}; }
  }
  if (S.midPic !== 'none' && LAY && LAY.img) {
    const A = LAY.img.A, aw = A.x1 - A.x0, ah = A.y1 - A.y0; const w = Math.max(8, Math.round(aw * ws)), h = Math.max(8, Math.round(ah * ws));
    let r = null;
    if (S.midPic === 'image' && IMG.has) r = ENGINE.chain([...fxSteps('mid'), ...toneStep('mid')], time, w, h, imageHandle(w, h));
    else if (S.midPic === 'source' && SH[S.midSrc]) { const src = sourceInput('mid', S.midSrc, w, h, time); r = ENGINE.chain([...src.steps, ...fxSteps('mid'), ...toneStep('mid')], time, w, h, src.input); }
    if (r) { const [c, x] = layer('midPic', w, h); const P = ENGINE.present(r); x.drawImage(P.canvas, P.sx, P.sy, P.w, P.h, 0, 0, w, h); out.mid = {c, x: A.x0, y: A.y0, w: aw, h: ah}; }
  }
  ENGINE.sweep(); // renderers, engines and buffers no longer drawn are freed
  pulses.clear(); reportErrors(); return out;
}
// Sources that read a picture (Scan's material, Lowercase's sidechain) get the loaded image.
const readsImage = (id, names) => (head(SH[id]).INPUTS || []).some(i => names.includes(i.NAME));
function srcImages(id, w, h) { if (!IMG.has || !readsImage(id, ['scanColor', 'sideTex'])) return null; const hd = imageHandle(w, h); return {scanColor: hd, sideTex: hd}; }
const told = new Set();
function reportErrors() { for (const [k, e] of ENGINE.errors) if (!told.has(k + e)) { told.add(k + e); toast('A shader could not run here (' + k + ').'); console.warn('Posteria shader', k, e); } }

/* ---------- a poster from my image ---------- */
// The loaded image is read once (cached per image): its palette (k-means in OKLab), the character of its
// contours (straight, diagonal, round, textured, from a Sobel orientation histogram) and, if it has some, the
// look of its lettering (glyph-like shapes on a line: weight, width, stroke contrast, regularity). Each press of
// the button turns that reading into a poster: which colour is the ground, the ink, the accents (contrast kept
// for reading), the layout style, shapes, blank fills and a background shader in those colours, and the closest
// of the five typefaces. The words, the image and the composition stay.
const okl = (() => {
  const lin = c => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  const enc = v => { v = v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055; return Math.round(clamp(v, 0, 1) * 255); };
  return {
    from(r, g, b) { r = lin(r); g = lin(g); b = lin(b);
      const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
      return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; },
    hex([L, a, b]) { const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
      return '#' + [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(enc).map(v => v.toString(16).padStart(2, '0')).join(''); }
  };
})();
const contrastOf = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
let imgRead = {n: -1};
function readImage() {
  if (imgRead.n === IMG.n) return imgRead;
  const bmp = IMG.bmp, sc = Math.min(1, 480 / Math.max(bmp.width, bmp.height)), w = Math.max(8, Math.round(bmp.width * sc)), h = Math.max(8, Math.round(bmp.height * sc));
  const [c, x] = layer('imgRead', w, h); x.drawImage(bmp, 0, 0, w, h); const px = x.getImageData(0, 0, w, h).data;
  imgRead = {n: IMG.n, colours: palette(px, w, h), shape: contours(px, w, h), type: lettering(px, w, h)}; return imgRead;
}
// The palette: k-means (k 8, k-means++ seeding) on up to 9000 pixels in OKLab; near clusters merged.
function palette(px, w, h) {
  const r = rng(1234 + IMG.n), N = w * h, step = Math.max(1, Math.floor(N / 9000)), P = [];
  for (let i = 0; i < N; i += step) { const k = i * 4; if (px[k + 3] < 128) continue; P.push(okl.from(px[k], px[k + 1], px[k + 2])); }
  const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
  const C = [P[Math.floor(r() * P.length)]];
  while (C.length < 8) { const ds = P.map(p => Math.min(...C.map(c => d2(p, c)))); let t = r() * ds.reduce((a, b) => a + b, 0), i = 0; while ((t -= ds[i]) > 0 && i < ds.length - 1) i++; C.push(P[i]); }
  let as = new Array(P.length).fill(0);
  for (let it = 0; it < 12; it++) {
    as = P.map(p => { let bi = 0, bd = 1e9; C.forEach((c, j) => { const d = d2(p, c); if (d < bd) { bd = d; bi = j; } }); return bi; });
    C.forEach((c, j) => { let n = 0; const s = [0, 0, 0]; P.forEach((p, i) => { if (as[i] === j) { n++; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; } }); if (n) C[j] = s.map(v => v / n); });
  }
  let cl = C.map((c, j) => ({lab: c, w: as.filter(a => a === j).length / P.length})).filter(c => c.w > .004);
  cl.sort((a, b) => b.w - a.w);
  const out = []; for (const c of cl) { const near = out.find(o => d2(o.lab, c.lab) < .045 ** 2); if (near) near.w += c.w; else out.push(c); }
  return out.map(c => ({lab: c.lab, w: c.w, hex: okl.hex(c.lab), chroma: Math.hypot(c.lab[1], c.lab[2]), L: c.lab[0]}));
}
// The contours: gradient energy by orientation (36 bins over 180°); share near 0/90° (straight), near 45/135°
// (diagonal), how evenly it spreads (round or organic) and how much there is (texture).
function contours(px, w, h) {
  const g = new Float32Array(w * h); for (let i = 0; i < w * h; i++) g[i] = (px[i * 4] * .299 + px[i * 4 + 1] * .587 + px[i * 4 + 2] * .114) / 255;
  const bins = new Float64Array(36); let tot = 0, n = 0;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const a = (dx, dy) => g[(y + dy) * w + x + dx];
    const gx = a(1, -1) + 2 * a(1, 0) + a(1, 1) - a(-1, -1) - 2 * a(-1, 0) - a(-1, 1), gy = a(-1, 1) + 2 * a(0, 1) + a(1, 1) - a(-1, -1) - 2 * a(0, -1) - a(1, -1);
    const m = Math.hypot(gx, gy); n++; if (m < .08) continue; tot += m;
    let t = Math.atan2(gy, gx); if (t < 0) t += Math.PI; bins[Math.min(35, Math.floor(t / Math.PI * 36))] += m;
  }
  if (!tot) return {straight: 0, diagonal: 0, round: .5, texture: 0};
  const share = c => [-1, 0, 1].reduce((s, k) => s + bins[(c + k + 36) % 36], 0) / tot; // 3 bins = 15° around a direction
  const st = share(0) + share(18), dg = share(9) + share(27);  // each pair covers 30° of 180: 1/6 when evenly spread
  // round: the share of contours away from the four main directions (2/3 when evenly spread, a pixel circle reads
  // about .55, ruled shapes under .1); all 0..1
  return {straight: clamp((st * 6 - 1) / 3, 0, 1), diagonal: clamp((dg * 6 - 1) / 3, 0, 1), round: clamp((1 - st - dg - .35) / .3, 0, 1), texture: clamp(tot / n * 4, 0, 1)};
}
// Lettering: in either polarity (dark on light, light on dark), shapes sized like glyphs sitting in a row with
// similar heights. Their ink density gives the weight, width over height the width, horizontal against vertical
// stroke thickness the contrast (serifs), even widths and spacing a monospace.
function lettering(px, w, h) {
  const g = new Uint8Array(w * h); const hist = new Array(256).fill(0);
  for (let i = 0; i < w * h; i++) { const v = Math.round(px[i * 4] * .299 + px[i * 4 + 1] * .587 + px[i * 4 + 2] * .114); g[i] = v; hist[v]++; }
  let sum = 0, sB = 0, wB = 0, best = 0, th = 128; for (let i = 0; i < 256; i++) sum += i * hist[i];
  for (let i = 0; i < 256; i++) { wB += hist[i]; if (!wB) continue; const wF = w * h - wB; if (!wF) break; sB += i * hist[i]; const v = wB * wF * (sB / wB - (sum - sB) / wF) ** 2; if (v > best) { best = v; th = i; } }
  let found = null;
  for (const dark of [true, false]) {
    const ink = i => dark ? g[i] < th : g[i] >= th; const lab = new Int32Array(w * h).fill(-1); const comps = [];
    for (let i = 0; i < w * h; i++) {
      if (lab[i] >= 0 || !ink(i)) continue; const id = comps.length; const st = [i]; lab[i] = id; let x0 = w, y0 = h, x1 = 0, y1 = 0, area = 0;
      while (st.length) { const j = st.pop(), x = j % w, y = (j - x) / w; area++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; const k = yy * w + xx; if (lab[k] < 0 && ink(k)) { lab[k] = id; st.push(k); } } }
      comps.push({id, x0, y0, x1, y1, area, bw: x1 - x0 + 1, bh: y1 - y0 + 1});
    }
    const glyphs = comps.filter(c => c.bh >= 7 && c.bh <= h * .2 && c.area >= 14 && c.bw / c.bh > .12 && c.bw / c.bh < 2.2 && c.area / (c.bw * c.bh) > .12 && c.area / (c.bw * c.bh) < .92);
    glyphs.sort((a, b) => a.x0 - b.x0); const rows = [];
    for (const c of glyphs) { const cy = (c.y0 + c.y1) / 2; const row = rows.find(r => Math.abs(r.cy - cy) < r.h * .3 && Math.abs(r.h - c.bh) < r.h * .35 && c.x0 - r.last < r.h * 1.6);
      if (row) { row.cs.push(c); row.last = c.x1; } else rows.push({cy, h: c.bh, last: c.x1, cs: [c]}); }
    const lines = rows.filter(r => r.cs.length >= 3); const cs = lines.flatMap(r => r.cs);
    if (cs.length >= 6 && (!found || cs.length > found.cs.length)) found = {cs, lines, lab, dark};
  }
  if (!found) return null;
  const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }, cv = a => { const m = a.reduce((x, y) => x + y, 0) / a.length; return m ? Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length) / m : 0; };
  const weight = med(found.cs.map(c => c.area / (c.bw * c.bh))), width = med(found.cs.map(c => c.bw / c.bh));
  // stroke thickness: horizontal runs across vertical stems against vertical runs across horizontal bars
  const runsH = [], runsV = [];
  for (const c of found.cs) {
    for (let y = c.y0; y <= c.y1; y += Math.max(1, Math.floor(c.bh / 6))) { let run = 0; for (let x = c.x0; x <= c.x1 + 1; x++) { if (x <= c.x1 && found.lab[y * w + x] === c.id) run++; else if (run) { runsH.push(run); run = 0; } } }
    for (let x = c.x0; x <= c.x1; x += Math.max(1, Math.floor(c.bw / 4))) { let run = 0; for (let y = c.y0; y <= c.y1 + 1; y++) { if (y <= c.y1 && found.lab[y * w + x] === c.id) run++; else if (run) { runsV.push(run); run = 0; } } }
  }
  const strokeContrast = runsH.length && runsV.length ? med(runsH) / Math.max(1, med(runsV)) : 1;
  const mono = Math.max(...found.lines.map(l => l.cs.length >= 4 ? 1 - Math.min(1, cv(l.cs.slice(1).map((c, i) => c.x0 - l.cs[i].x0)) * 4) : 0));
  // measured on the five faces set in a picture: serif contrast 1.6 (sans 1.0-1.1), Major Mono ink .18, Anton width .5,
  // Archivo Black ink .67, Space Grotesk Bold ink .55
  const font = strokeContrast > 1.35 ? 'serif' : weight < .3 || mono > .6 ? 'mono' : width < .62 && weight > .45 ? 'anton' : weight > .6 ? 'archivo' : 'grotesk';
  return {n: found.cs.length, weight, width, strokeContrast, mono, font};
}
function posterFromImage() {
  if (!IMG.has) return; const R = readImage(), r = Math.random, cols = R.colours, sh = R.shape;
  if (!cols.length) { toast('No colours could be read from this image.'); return; }
  // colours: a ground among the largest areas (sometimes the darkest), the ink as far from it as can be read,
  // two accents among the most saturated that still show on the ground
  const bigs = cols.slice(0, Math.min(3, cols.length)); let ground = r() < .3 ? [...cols].sort((a, b) => a.L - b.L)[0] : pick(r, bigs.flatMap(c => c.w > .15 ? [c, c] : [c]));
  let ink = [...cols].sort((a, b) => contrastOf(b.hex, ground.hex) - contrastOf(a.hex, ground.hex))[0], inkHex = ink.hex;
  if (contrastOf(inkHex, ground.hex) < 4.5) { const L = ground.L > .6 ? .16 : .96; inkHex = okl.hex([L, ink.lab[1] * .4, ink.lab[2] * .4]); if (contrastOf(inkHex, ground.hex) < 4.5) inkHex = ground.L > .6 ? '#000000' : '#ffffff'; }
  const rest = cols.filter(c => c !== ground && c.hex !== inkHex && contrastOf(c.hex, ground.hex) > 1.6).sort((a, b) => b.chroma * Math.sqrt(b.w) - a.chroma * Math.sqrt(a.w));
  const take = () => { if (!rest.length) return null; const i = Math.min(rest.length - 1, Math.floor(r() * Math.min(3, rest.length))); return rest.splice(i, 1)[0].hex; };
  const shade = d => okl.hex([clamp(ground.L + d, .05, .97), ground.lab[1] * 1.2, ground.lab[2] * 1.2]);
  const a1 = take() || shade(ground.L > .5 ? -.25 : .25), a2 = take() || shade(ground.L > .5 ? -.45 : .45);
  Object.assign(S, {bg: ground.hex, ink: inkHex, a1, a2, palette: ''});
  // shapes and style, weighted by the contours
  const wpick = o => { const ks = Object.keys(o), t = ks.reduce((s, k) => s + Math.max(0, o[k]), 0) * r(); let a = 0; for (const k of ks) { a += Math.max(0, o[k]); if (a >= t) return k; } return ks[0]; };
  const st = sh.straight, dg = sh.diagonal, rd = sh.round, tx = sh.texture;
  S.style = wpick({grid: st * 2.5, shards: dg * 2.5 + st * .6 + .2, stack: st + .1, wave: rd * 2, orbit: rd * 1.8, scatter: tx * (1 - Math.max(st, dg, rd)) * 2 + .1});
  S.spKind = wpick({bars: st + dg, stripes: st * .8, crosses: st * .4, discs: rd + .1, rings: rd * .8, arcs: rd * .6, blobs: rd * .7 + tx * .3, halftone: tx, none: .4});
  S.spCount = 2 + Math.floor(r() * (S.spKind === 'halftone' || S.spKind === 'stripes' ? 10 : 7)); S.spSize = +(.25 + r() * .7).toFixed(2); S.spColor = pick(r, ['a1', 'a2', 'mixed']);
  S.blankFill = wpick({module: st, hatch: dg, dots: tx, mixed: .6, accent: .3, shader: .3});
  // a background shader of the same character, in the image's colours
  const fam = wpick({round: rd + .1, straight: st, busy: dg + tx});
  const ids = {round: ['organic', 'membrane', 'dye-field', 'oil-cloud', 'swell', 'congeal', 'drift-field'], straight: ['slabs', 'grid-drift', 'ten-print', 'column-scan', 'ramps'], busy: ['interference', 'op-art', 'noise', 'particle-drift', 'filaments', 'erosion']}[fam].filter(i => SH[i]);
  if (ids.length) { S.bgSrc = pick(r, ids); S.bgVals = Object.assign({}, S.bgVals, {[S.bgSrc]: dice(S.bgSrc, r)}); }
  S.bgArea = pick(r, ['off', 'off', 'band', 'full']); S.bgTone = 'palette'; S.bgSteps = pick(r, [0, 3, 4]); S.bgFx = r() < .35 ? randomFx(r).slice(0, 1) : [];
  S.fillCells = r() < .5 ? 'mid' : 'bg'; S.fillShapes = r() < .4 ? pick(r, ['bg', 'mid']) : 'none';
  if (st + dg > .4 && r() < .4) { S.imgLayout = 'cut'; S.imgPieces = 3 + Math.floor(r() * 8); S.imgShift = +(r() * .5).toFixed(2); }
  // the typeface: from the lettering when the image has some, else from the shapes' character
  const T = R.type; S.font = T ? T.font : wpick({anton: st + .2, archivo: dg + st * .5 + .2, serif: rd * .8, grotesk: rd * .5 + .3, mono: tx * .4});
  // with the words over the image, the image steps back so they stay readable
  if (S.showText && S.midPic === 'image') { S.imgAlpha = pick(r, [.35, .5, .65]); S.imgBlend = pick(r, ['multiply', 'luminosity', 'source-over', 'multiply']); } else S.imgAlpha = 1;
  S.seed = Math.floor(r() * 1e9); LAY = null; dirty = true; commit(); syncUI();
  const top = Math.max(st, dg, rd); const shapeWord = top < .15 ? (tx > .5 ? 'textured' : 'mixed') : top === rd ? 'round' : top === st ? 'straight' : 'diagonal';
  toast('From your image: ' + cols.length + ' colours, ' + shapeWord + ' shapes, ' + (T ? 'lettering found (' + FONTNAMES[T.font] + ')' : 'no lettering found (' + FONTNAMES[S.font] + ')') + '.');
}

/* ---------- drawing ---------- */
const layers = {};
function layer(n, w, h) { let c = layers[n]; if (!c) { c = layers[n] = document.createElement('canvas'); } if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, w, h); return [c, x]; }
let grainPat = null;
function grainCanvas() { if (grainPat) return grainPat; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const d = x.createImageData(256, 256); const r = rng(9);
  for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - .5) * 255 * .9; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return grainPat = c; }
function quadPath(ctx, q) { ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) ctx.lineTo(q[i][0], q[i][1]); ctx.closePath(); }
function drawBlank(ctx, c, q, mn, shImg, W, H) {
  const col = C(c.col); const kind = c.fill === 'shader' && !shImg ? 'accent' : c.fill;
  if (kind === 'empty') return;
  if (kind === 'ink') { quadPath(ctx, q); ctx.fillStyle = S.ink; ctx.fill(); return; }
  if (kind === 'accent') { quadPath(ctx, q); ctx.fillStyle = c.col === 'ink' ? S.a1 : col; ctx.fill(); return; }
  if (kind === 'outline') { quadPath(ctx, q); ctx.strokeStyle = S.ink; ctx.lineWidth = mn * .004; ctx.stroke(); return; }
  ctx.save(); quadPath(ctx, q); ctx.clip();
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; q.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  if (kind === 'shader') ctx.drawImage(shImg.c, shImg.x, shImg.y, shImg.w, shImg.h);
  else if (kind === 'hatch') { ctx.strokeStyle = S.ink; ctx.lineWidth = mn * .0035; const s = mn * .014; ctx.beginPath(); for (let x = x0 - (y1 - y0); x < x1; x += s) { ctx.moveTo(x, y1); ctx.lineTo(x + (y1 - y0), y0); } ctx.stroke(); }
  else if (kind === 'dots') { ctx.fillStyle = S.ink; const s = mn * .02; ctx.beginPath(); for (let y = y0 + s / 2; y < y1; y += s) for (let x = x0 + s / 2; x < x1; x += s) { ctx.moveTo(x + s * .28, y); ctx.arc(x, y, s * .28, 0, TAU); } ctx.fill(); }
  else if (kind === 'module') {
    ctx.fillStyle = c.col === 'ink' ? S.ink : col; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0, R = Math.min(w, h) / 2;
    ctx.beginPath(); const rot = c.rot * Math.PI / 2;
    if (c.mod === 0) ctx.arc(cx, cy, R * .9, 0, TAU);
    else if (c.mod === 1) { ctx.arc(cx, cy, R * 1.6, rot, rot + Math.PI); }
    else if (c.mod === 2) { const px = c.rot & 1 ? x1 : x0, py = c.rot & 2 ? y1 : y0; ctx.moveTo(px, py); ctx.arc(px, py, Math.max(w, h), 0, TAU); }
    else if (c.mod === 3) { ctx.moveTo(x0, y1); ctx.lineTo(c.rot & 1 ? x0 : x1, y0); ctx.lineTo(x1, y1); }
    else if (c.mod === 4) { ctx.arc(cx, cy, R * .9, 0, TAU); ctx.arc(cx, cy, R * .5, 0, TAU, true); }
    else { const n = 5, s = h / (n * 2 - 1); for (let i = 0; i < n; i++) ctx.rect(x0, y0 + i * 2 * s, w, s); }
    ctx.fill('evenodd');
  }
  ctx.restore();
}
function drawShapes(ctx, mn, W, H) {
  const k = S.spKind; if (k === 'none' || !S.spCount) return; const A = LAY.area;
  if (k === 'stripes') { const r = rng(S.seed + 11); const ang = (r() - .5) * 1.2; ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(ang); const L = Math.hypot(W, H); const s = L / (S.spCount * 2 + 1);
    const off = S.drift * s * Math.sin(PH); for (let i = 0; i < S.spCount; i++) { ctx.fillStyle = C(S.spColor === 'mixed' ? pick(r, ['a1', 'a2', 'ink']) : S.spColor); ctx.fillRect(-L / 2, -L / 2 + (i * 2 + 1) * s + off, L, s * (.3 + S.spSize)); } ctx.restore(); return; }
  if (k === 'halftone') { const g = mn / (6 + S.spCount * 1.5); ctx.fillStyle = C(S.spColor === 'mixed' ? 'a2' : S.spColor); ctx.beginPath();
    for (let y = A.y0 + g / 2; y < A.y1; y += g) for (let x = A.x0 + g / 2; x < A.x1; x += g) { const v = .5 + .5 * Math.sin(x / W * 5 + S.seed % 7 + Math.cos(y / H * 4 + PH) * 1.5 * (S.drift + .2)); const r = g * .5 * Math.pow(v, 1.4) * S.spSize * 1.6; if (r > .3) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } } ctx.fill(); return; }
  for (const s of LAY.shapes) {
    const dx = S.drift * s.s * .5 * Math.cos(PH + s.p), dy = S.drift * s.s * .5 * Math.sin(PH + s.p * 1.3); const x = s.x + dx, y = s.y + dy, rot = s.rot + S.drift * .4 * Math.sin(PH + s.p);
    ctx.fillStyle = ctx.strokeStyle = C(s.col); ctx.beginPath();
    if (k === 'discs') { ctx.arc(x, y, s.s, 0, TAU); ctx.fill(); }
    else if (k === 'rings') { ctx.lineWidth = s.s * .22; ctx.arc(x, y, s.s, 0, TAU); ctx.stroke(); }
    else if (k === 'bars') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillRect(-s.s * 1.6, -s.s * .18, s.s * 3.2, s.s * .36); ctx.restore(); }
    else if (k === 'arcs') { ctx.lineWidth = s.s * .3; ctx.lineCap = 'butt'; ctx.arc(x, y, s.s, rot, rot + Math.PI * (.5 + s.k)); ctx.stroke(); }
    else if (k === 'crosses') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * .25); const a = s.s * .7, b = s.s * .16; ctx.fillRect(-a, -b, a * 2, b * 2); ctx.fillRect(-b, -a, b * 2, a * 2); ctx.restore(); }
    else if (k === 'blobs') { const n = 64; for (let i = 0; i <= n; i++) { const a = i / n * TAU; const rr = s.s * (1 + .22 * Math.sin(a * 3 + s.p + Math.sin(PH) * S.drift * 2) + .12 * Math.sin(a * 5 - s.p * 2 + Math.cos(PH) * S.drift * 2)); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.fill(); }
  }
}
function render(ctx, k, W, H) {
  const pw = Math.round(W * k), phh = Math.round(H * k), mn = Math.min(W, H);
  const P = renderPictures(k, W, H); const pic = n => n === 'bg' ? P.bg : n === 'mid' ? P.mid : null;
  const drawPic = (x, p) => x.drawImage(p.c, p.x, p.y, p.w, p.h);
  ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = S.bg; ctx.fillRect(0, 0, W, H);
  if (P.bg && S.bgArea !== 'off') { ctx.save(); ctx.globalAlpha = S.bgAlpha; ctx.globalCompositeOperation = S.bgBlend;
    if (S.bgArea === 'band') { const Z = LAY.Z; ctx.beginPath(); if (W >= H) { const bw = W * S.bandSize; ctx.rect(W / 2 - bw / 2, 0, bw, H); } else { const bh = H * S.bandSize; const cy = (Z.y0 + Z.y1) / 2; ctx.rect(0, cy - bh / 2, W, bh); } ctx.clip(); }
    drawPic(ctx, P.bg); ctx.restore(); }
  let shp = null;
  if (S.spKind !== 'none' && S.spCount) { const [c, x] = layer('shapes', pw, phh); x.setTransform(k, 0, 0, k, 0, 0); drawShapes(x, mn, W, H); const fp = pic(S.fillShapes); if (fp) { x.globalCompositeOperation = 'source-in'; drawPic(x, fp); } shp = c; }
  const putShapes = () => { if (!shp) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = S.spAlpha; ctx.globalCompositeOperation = S.spBlend; ctx.drawImage(shp, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.setTransform(k, 0, 0, k, 0, 0); };
  if (S.spLayer === 'behind') putShapes();
  if (P.mid) { const A = LAY.img.A, aw = A.x1 - A.x0, ah = A.y1 - A.y0; const ic = P.mid.c;
    ctx.save(); ctx.globalAlpha = S.imgAlpha; ctx.globalCompositeOperation = S.imgBlend;
    if (S.imgLayout !== 'cut') ctx.drawImage(ic, A.x0, A.y0, aw, ah);
    else for (const c of LAY.img.cells) { const q = c.q.map(p => disp(p, mn)); ctx.save(); quadPath(ctx, q); ctx.clip(); ctx.drawImage(ic, A.x0 + (c.dx * S.imgShift * .5 + S.motion * .02 * Math.sin(PH + c.p)) * aw, A.y0 + c.dy * S.imgShift * .5 * ah, aw, ah); ctx.restore(); }
    ctx.restore(); }
  const maps = LAY.cells.map(c => ({c, m: cellMap(c, mn)}));
  for (const {c, m} of maps) if (c.fill) drawBlank(ctx, c, m.q, mn, pic(S.fillCells), W, H);
  const [tc, tx] = layer('text', pw, phh); tx.setTransform(k, 0, 0, k, 0, 0); const sw = S.strokeW * mn * .0018;
  for (const {c, m} of maps) { if (!c.g || !c.g.cs.length) continue; const map = wob(m.map, mn); fillGeom(tx, c.g, map);
    if (S.letter === 'outline') { tx.lineJoin = 'round'; tx.lineWidth = sw; tx.strokeStyle = C(c.col); tx.stroke(); }
    else if (S.letter === 'shadow') { const o = mn * .007; tx.save(); tx.translate(o, o); tx.fillStyle = C(c.col === 'ink' ? 'a1' : 'ink'); tx.fill(); tx.restore(); fillGeom(tx, c.g, map); tx.fillStyle = C(c.col); tx.fill(); }
    else { tx.fillStyle = C(c.col); tx.fill(); } }
  const lp = pic(S.fillLetters); if (lp) { tx.globalCompositeOperation = 'source-in'; drawPic(tx, lp); tx.globalCompositeOperation = 'source-over'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (S.misreg > 0) { const [mc, mx] = layer('mis', pw, phh); mx.drawImage(tc, 0, 0); mx.globalCompositeOperation = 'source-in'; mx.fillStyle = S.a2; mx.fillRect(0, 0, pw, phh); const o = S.misreg * mn * .008 * k;
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .85; ctx.drawImage(mc, o, -o * .6); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  ctx.drawImage(tc, 0, 0); ctx.setTransform(k, 0, 0, k, 0, 0);
  if (S.cellLines) { ctx.strokeStyle = S.ink; ctx.lineWidth = mn * .0028; ctx.lineJoin = 'miter'; for (const {c, m} of maps) if (m.q) { quadPath(ctx, m.q); ctx.stroke(); } }
  if (S.spLayer === 'over') putShapes();
  drawFrame(ctx, LAY.F, W, H);
  if (S.cropMarks) { const o = mn * .028, l = mn * .022; ctx.strokeStyle = S.ink; ctx.lineWidth = mn * .0028; ctx.beginPath();
    for (const [x, y, sx, sy] of [[o, o, 1, 1], [W - o, o, -1, 1], [o, H - o, 1, -1], [W - o, H - o, -1, -1]]) { ctx.moveTo(x, y + sy * l); ctx.lineTo(x, y); ctx.lineTo(x + sx * l, y); } ctx.stroke(); }
  if (S.grain > 0) { const p = ctx.createPattern(grainCanvas(), 'repeat'); const s = Math.max(.5, mn / 1400); p.setTransform(new DOMMatrix().scale(s).translate(S.animate ? (PH * 37) % 256 : 0, 0)); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = S.grain * .7; ctx.fillStyle = p; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  drawQR(ctx, LAY.qr); // after the grain: the code stays crisp for the phone
}

/* ---------- view ---------- */
const view = $('view'), vctx = view.getContext('2d');
function dims() { const f = FMT[S.format]; return f.w ? [f.w, f.h] : [clamp(+S.cw || 1080, 64, 8000), clamp(+S.ch || 1080, 64, 8000)]; }
let K = 1, dirty = true, settle = 0;
function fit() { const st = $('stage'); const [W, H] = dims(); const bw = st.clientWidth - 32, bh = st.clientHeight - 48; const sc = Math.min(bw / W, bh / H); const cw = Math.max(40, Math.floor(W * sc)), chh = Math.max(40, Math.floor(H * sc));
  view.style.width = cw + 'px'; view.style.height = chh + 'px'; const dpr = Math.min(2, window.devicePixelRatio || 1); K = Math.min(cw * dpr / W, 1600 / Math.max(W, H)); view.width = Math.round(W * K); view.height = Math.round(H * K);
  $('badge').textContent = (FMT[S.format].w ? FMT[S.format].g + ' ' + FMT[S.format].l + ', ' : '') + W + ' × ' + H + ' px'; dirty = true; }
const ro = new ResizeObserver(fit); ro.observe($('stage'));
// The pointer on the poster draws in a native engine that takes it (Marbling's drops, Relief's
// strokes, Fur's brushing, Diffusion's curves): the middle where it shows, else the background.
function pointerTarget(e) {
  if (!LAY) return null; const r = view.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * LAY.W, y = (e.clientY - r.top) / r.height * LAY.H;
  const mid = S.midPic === 'source' && SH[S.midSrc] && SH[S.midSrc].native && ENGINE && ENGINE.nativeOf('mid:src');
  if (mid && mid.pointer && LAY.img) { const A = LAY.img.A; if (x >= A.x0 && x <= A.x1 && y >= A.y0 && y <= A.y1) return {slot: 'mid', id: S.midSrc, src: mid, u: (x - A.x0) / (A.x1 - A.x0), v: 1 - (y - A.y0) / (A.y1 - A.y0)}; }
  const bg = S.bgSrc !== 'none' && SH[S.bgSrc] && SH[S.bgSrc].native && ENGINE && ENGINE.nativeOf('bg:src');
  if (bg && bg.pointer) return {slot: 'bg', id: S.bgSrc, src: bg, u: x / LAY.W, v: 1 - y / LAY.H};
  return null;
}
let drawing = null;
// A gesture's log entry (handed over by the engine when it ends) joins the drawing's log, kept with the session.
const sendPtr = (t, phase, e) => { const ev = {phase, pid: 0, u: clamp(t.u, 0, 1), v: clamp(t.v, 0, 1), shift: e.shiftKey, alt: e.altKey};
  if (phase === 'down' && t.slot) { const dk = t.slot + ':' + t.id; ev.commit = entry => { DRAW[dk] = [...(DRAW[dk] || []), entry]; keepSoon(); }; }
  try { t.src.pointer(ev); } catch (err) {} dirty = true; };
view.addEventListener('pointerdown', e => { const t = pointerTarget(e); if (!t) return; e.preventDefault(); drawing = t.src; try { view.setPointerCapture(e.pointerId); } catch (err) {} sendPtr(t, 'down', e); });
view.addEventListener('pointermove', e => { if (!drawing) { view.style.cursor = pointerTarget(e) ? 'crosshair' : ''; return; } const t = pointerTarget(e); if (t && t.src === drawing) sendPtr(t, 'move', e); });
const ptrEnd = phase => e => { if (!drawing) return; const t = pointerTarget(e) || {src: drawing, u: 0, v: 0}; t.src = drawing; t.slot = null; sendPtr(t, phase, e); drawing = null; };
view.addEventListener('pointerup', ptrEnd('up')); view.addEventListener('pointercancel', ptrEnd('cancel'));
view.style.touchAction = 'none';
let t0 = performance.now(), paused = false, recording = null;
function phaseAt(sec) { return TAU * S.cycles * ((sec / S.loop) % 1); }
let frameErr = '';
function frame(now) {
  // One failing frame must not stop the loop: report it once, keep scheduling.
  try { if (!recording) {
    const [W, H] = dims();
    if (!LAY || LAY.W !== W || LAY.H !== H) layout(W, H);
    if (dirty) settle = now + 3000;
    if (S.animate) { PH = phaseAt((now - t0) / 1000); render(vctx, K, W, H); }
    else if (now < settle) { PH = TAU * S.cycles * S.still; render(vctx, K, W, H); }
    dirty = false;
  } } catch (e) { dirty = false; const m = String(e && e.message || e); if (m !== frameErr) { frameErr = m; console.error('Posteria frame', e); toast('Something failed while drawing: ' + m); } }
  requestAnimationFrame(frame);
}

/* ---------- controls ---------- */
const fontOpts = () => [...Object.entries(FONTNAMES), ...(fonts.upload ? [['upload', fonts.upload.names.fullName ? fonts.upload.names.fullName.en : 'Uploaded']] : [])];
const BLENDS = [['source-over','Normal'],['multiply','Multiply'],['screen','Screen'],['overlay','Overlay'],['difference','Difference'],['luminosity','Luminosity'],['hard-light','Hard light']];
const TONES = [['own','Its own colours'],['palette','Poster palette'],['duotone','Two colours']];
const STEPS = [[0,'Smooth'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[8,'8']];
const FILLS = [['none','Their own colour'],['bg','Background picture'],['mid','Middle picture']];
const MIDON = () => S.midPic === 'source' || (S.midPic === 'image' && IMG.has);
const SECTIONS = [
 ['Text', true, [
  {k:'showText', l:'Show text', t:'chk'},
  {k:'text', l:'Main text', t:'area', note:'Use / or a new line to choose the lines yourself.', show:()=>S.showText},
  {k:'split', l:'Split', t:'sel', o:[['mixed','Mixed'],['words','Words'],['pairs','Two words'],['letters','Letters']], show:()=>S.showText&&['shards','grid','scatter'].includes(S.style)},
  {k:'perLine', l:'Words a line', t:'sel', o:[[0,'Auto'],[1,'1'],[2,'2'],[3,'3'],[4,'4']], show:()=>S.showText&&['stack','wave','orbit'].includes(S.style)},
  {k:'upper', l:'Capitals', t:'chk'}]],
 ['Middle', false, [
  {k:'midPic', l:'Picture', t:'sel', o:[['none','None'],['image','Your image'],['source','Generated (shader)']]},
  {k:'_img', t:'imgload', show:()=>S.midPic==='image'},
  {k:'_midsrc', t:'srcpick', slot:'mid', show:()=>S.midPic==='source'},
  {k:'imgLayout', l:'Layout', t:'sel', o:[['whole','Whole'],['cut','Cut into pieces']], show:()=>MIDON()},
  {k:'imgPieces', l:'Pieces', t:'rng', min:2, max:40, step:1, show:()=>MIDON()&&S.imgLayout==='cut', note:'Pieces follow the Layout style: Grid gives rectangles, the others angled cuts.'},
  {k:'imgShift', l:'Piece shift', t:'rng', min:0, max:1, step:.01, show:()=>MIDON()&&S.imgLayout==='cut'},
  {k:'imgArea', l:'Area', t:'sel', o:[['zone','Middle area'],['full','Whole sheet']], show:()=>MIDON()},
  {k:'imgFit', l:'Fit', t:'sel', o:[['cover','Fill'],['contain','Fit inside']], show:()=>S.midPic==='image'},
  {k:'imgZoom', l:'Zoom', t:'rng', min:.3, max:4, step:.01, show:()=>S.midPic==='image'},
  {k:'imgPanX', l:'Move across', t:'rng', min:-1, max:1, step:.01, show:()=>S.midPic==='image'},
  {k:'imgPanY', l:'Move down', t:'rng', min:-1, max:1, step:.01, show:()=>S.midPic==='image'},
  {k:'imgBlend', l:'Blend', t:'sel', o:BLENDS, show:()=>MIDON()},
  {k:'imgAlpha', l:'Opacity', t:'rng', min:.1, max:1, step:.01, show:()=>MIDON()},
  {k:'midTone', l:'Colours', t:'sel', o:TONES, show:()=>MIDON()},
  {k:'midSteps', l:'Tones', t:'sel', o:STEPS, show:()=>MIDON()&&S.midTone!=='own'},
  {k:'_midfx', t:'fxchain', slot:'mid', show:()=>MIDON()}]],
 ['Background', false, [
  {k:'_bgsrc', t:'srcpick', slot:'bg'},
  {k:'bgArea', l:'Shows', t:'sel', o:[['off','Only where a fill uses it'],['full','Whole sheet'],['band','Centre band']], show:()=>S.bgSrc!=='none'},
  {k:'bandSize', l:'Band size', t:'rng', min:.05, max:.9, step:.01, show:()=>S.bgSrc!=='none'&&S.bgArea==='band'},
  {k:'bgBlend', l:'Blend', t:'sel', o:BLENDS, show:()=>S.bgSrc!=='none'&&S.bgArea!=='off'},
  {k:'bgAlpha', l:'Opacity', t:'rng', min:.1, max:1, step:.01, show:()=>S.bgSrc!=='none'&&S.bgArea!=='off'},
  {k:'bgTone', l:'Colours', t:'sel', o:TONES, show:()=>S.bgSrc!=='none'},
  {k:'bgSteps', l:'Tones', t:'sel', o:STEPS, show:()=>S.bgSrc!=='none'&&S.bgTone!=='own'},
  {k:'_bgfx', t:'fxchain', slot:'bg', show:()=>S.bgSrc!=='none'}]],
 ['Picture fills', false, [
  {k:'fillLetters', l:'Letters', t:'sel', o:FILLS},
  {k:'fillCells', l:'Blank cells', t:'sel', o:FILLS.slice(1), note:'Blank cells set to Shader (or Mixed) show this picture.'},
  {k:'fillShapes', l:'Shapes', t:'sel', o:FILLS}]],
 ['Format', true, [
  {k:'format', l:'Size', t:'fmt'},
  {k:'cw', l:'Width px', t:'num', show:()=>S.format==='custom'}, {k:'ch', l:'Height px', t:'num', show:()=>S.format==='custom'}]],
 ['Layout', false, [
  {k:'style', l:'Style', t:'sel', o:[['shards','Shards (cut cells)'],['grid','Grid (modules)'],['stack','Stack (slanted rows)'],['wave','Wave'],['orbit','Orbit (rings)'],['scatter','Scatter']]},
  {k:'blanks', l:'Blank cells', t:'rng', min:0, max:1, step:.01, show:()=>['shards','grid'].includes(S.style)},
  {k:'blankFill', l:'Blank fill', t:'sel', o:[['mixed','Mixed'],['ink','Ink'],['accent','Accent'],['hatch','Hatching'],['dots','Dots'],['outline','Outline'],['module','Geometric'],['shader','Shader'],['empty','Empty']], show:()=>['shards','grid'].includes(S.style)},
  {k:'jitter', l:'Disorder', t:'rng', min:0, max:1, step:.01},
  {k:'gap', l:'Gutter', t:'rng', min:0, max:2, step:.01},
  {k:'cellLines', l:'Cell outlines', t:'chk', show:()=>['shards','grid','stack','wave'].includes(S.style)},
  {k:'order', l:'Word order', t:'sel', o:[['read','Reading order'],['fit','Best fit']], show:()=>['shards','grid'].includes(S.style)},
  {k:'margin', l:'Margin', t:'rng', min:.01, max:.12, step:.005}]],
 ['Type', false, [
  {k:'font', l:'Typeface', t:'font'},
  {k:'stretch', l:'Distortion', t:'rng', min:0, max:1, step:.01, fmt:v=>Math.round(v*100)+'%'},
  {k:'pad', l:'Cell padding', t:'rng', min:0, max:.4, step:.01},
  {k:'tracking', l:'Tracking', t:'rng', min:-.05, max:.3, step:.005},
  {k:'letter', l:'Letters', t:'sel', o:[['solid','Solid'],['outline','Outline'],['shadow','Solid + shadow']]},
  {k:'strokeW', l:'Outline width', t:'rng', min:.3, max:5, step:.1, show:()=>S.letter==='outline'},
  {k:'colorMode', l:'Word colours', t:'sel', o:[['ink','Ink only'],['two','Ink + accent 1'],['all','Ink + both accents']]}]],
 ['Colour', false, [
  {k:'palette', l:'Palettes', t:'pal'}, {k:'_cols', l:'', t:'cols'}]],
 ['Shapes', false, [
  {k:'spKind', l:'Shapes', t:'sel', o:[['none','Off'],['discs','Discs'],['rings','Rings'],['bars','Bars'],['arcs','Arcs'],['crosses','Crosses'],['blobs','Blobs'],['stripes','Stripes'],['halftone','Halftone field']]},
  {k:'spCount', l:'Count', t:'rng', min:1, max:40, step:1, show:()=>S.spKind!=='none'},
  {k:'spSize', l:'Size', t:'rng', min:.1, max:1.5, step:.01, show:()=>S.spKind!=='none'},
  {k:'spColor', l:'Colour', t:'sel', o:[['a1','Accent 1'],['a2','Accent 2'],['ink','Ink'],['mixed','Mixed']], show:()=>S.spKind!=='none'},
  {k:'spBlend', l:'Blend', t:'sel', o:[['source-over','Normal'],['multiply','Multiply'],['screen','Screen'],['difference','Difference'],['overlay','Overlay']], show:()=>S.spKind!=='none'},
  {k:'spAlpha', l:'Opacity', t:'rng', min:.1, max:1, step:.01, show:()=>S.spKind!=='none'},
  {k:'spLayer', l:'Layer', t:'sel', o:[['behind','Behind text'],['over','Over text']], show:()=>S.spKind!=='none'},
  {k:'spArea', l:'Area', t:'sel', o:[['full','Whole sheet'],['zone','Text area']], show:()=>S.spKind!=='none'}]],
 ['Frame text', false, [
  {k:'frame', l:'Layout', t:'sel', o:[['composed','Composed (Variation)'],['bands','Top and bottom'],['overlay','Over the text'],['side','Side rails'],['off','None']]},
  {k:'_var', t:'varbtn', show:()=>S.frame!=='off'},
  {k:'frameFont', l:'Typeface', t:'font', same:true, show:()=>S.frame!=='off'},
  {k:'frameSize', l:'Size', t:'rng', min:.5, max:2.2, step:.01, show:()=>S.frame!=='off'},
  {k:'leading', l:'Leading', t:'rng', min:.8, max:1.8, step:.01, show:()=>S.frame!=='off'},
  {k:'cropMarks', l:'Crop marks', t:'chk'},
  {k:'infoColor', l:'Colour', t:'sel', o:[['ink','Ink'],['a1','Accent 1'],['a2','Accent 2']], show:()=>S.frame!=='off'},
  {k:'brand', l:'Title', t:'txt', show:()=>S.frame!=='off'}, {k:'sub', l:'Subtitle', t:'txt', show:()=>S.frame!=='off'},
  {k:'date', l:'Date', t:'txt', show:()=>S.frame!=='off'}, {k:'time', l:'Time', t:'txt', show:()=>S.frame!=='off'}, {k:'place', l:'Place', t:'txt', show:()=>S.frame!=='off'},
  {k:'blockA', l:'Block 1', t:'area', show:()=>S.frame!=='off'}, {k:'blockB', l:'Block 2', t:'area', show:()=>S.frame!=='off'}, {k:'blockC', l:'Block 3', t:'area', show:()=>S.frame!=='off'}]],
 ['QR code', false, [
  {k:'qrUrl', l:'Link', t:'txt', note:'Leave it empty for no code. Check it with your phone before printing.'},
  {k:'qrCaption', l:'Caption', t:'txt', show:()=>!!(S.qrUrl||'').trim()},
  {k:'qrSize', l:'Size', t:'rng', min:.5, max:2, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>!!(S.qrUrl||'').trim()},
  {k:'qrSpot', l:'Spot', t:'sel', o:[['auto','Best place'],['br','Lower right'],['bl','Lower left'],['tr','Upper right'],['tl','Upper left'],['custom','Where I put it']], show:()=>!!(S.qrUrl||'').trim()},
  {k:'qrX', l:'Across', t:'rng', min:0, max:1, step:.005, show:()=>!!(S.qrUrl||'').trim()&&S.qrSpot==='custom'},
  {k:'qrY', l:'Down', t:'rng', min:0, max:1, step:.005, show:()=>!!(S.qrUrl||'').trim()&&S.qrSpot==='custom'}]],
 ['Motion', false, [
  {k:'animate', l:'Animate', t:'chk'},
  {k:'loop', l:'Loop length', t:'rng', min:2, max:20, step:.5, fmt:v=>v+' s'},
  {k:'cycles', l:'Cycles a loop', t:'rng', min:1, max:4, step:1},
  {k:'shSpeed', l:'Shader speed', t:'rng', min:0, max:3, step:.01},
  {k:'motion', l:'Layout motion', t:'rng', min:0, max:1.5, step:.01},
  {k:'wobble', l:'Letter wobble', t:'rng', min:0, max:1.5, step:.01},
  {k:'drift', l:'Shape drift', t:'rng', min:0, max:1.5, step:.01},
  {k:'still', l:'Still frame', t:'rng', min:0, max:1, step:.01, show:()=>!S.animate, note:'The moment of the loop shown and exported as an image.'}]],
 ['Finish', false, [
  {k:'grain', l:'Grain', t:'rng', min:0, max:1, step:.01},
  {k:'misreg', l:'Misregistration', t:'rng', min:0, max:1.5, step:.01}]],
 ['Export', true, [{k:'_export', t:'export'}]],
 ['Settings', false, [{k:'_settings', t:'settings'}]]];

const fmtV = (c, v) => c.fmt ? c.fmt(v) : (Math.abs(v) < 10 && c.step < 1 ? (+v).toFixed(2) : String(v));
function el(tag, attrs, html) { const e = document.createElement(tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.textContent = html; return e; }
const rowsBy = {};
const folds = {}; // open state of each fold, by its title, kept across rebuilds
function buildUI() {
  const root = $('sections'); root.querySelectorAll('details[data-k]').forEach(d => folds[d.dataset.k] = d.open); const keepTop = document.querySelector('.panel').scrollTop; root.textContent = '';
  for (const [title, open, ctrls] of SECTIONS) {
    const d = el('details', {'data-k': title}); if (title in folds ? folds[title] : open) d.open = true; d.appendChild(el('summary', null, title)); const sec = el('div', {class: 'sec'}); d.appendChild(sec);
    for (const c of ctrls) { const row = makeCtrl(c); rowsBy[c.k] = {row, c}; sec.appendChild(row); }
    root.appendChild(d);
  }
  root.querySelectorAll('details[data-k]').forEach(d => { if (d.dataset.k in folds) d.open = folds[d.dataset.k]; });
  document.querySelector('.panel').scrollTop = keepTop;
  vis();
}
function makeCtrl(c) {
  const id = 'c_' + c.k; let row = el('div', {class: 'row'}); const lab = () => row.appendChild(el('label', {for: id}, c.l));
  if (c.t === 'rng') { lab(); const i = el('input', {type: 'range', id, min: c.min, max: c.max, step: c.step}); i.value = S[c.k]; const v = el('span', {class: 'val'}, fmtV(c, S[c.k]));
    i.oninput = () => { set(c.k, +i.value, true); v.textContent = fmtV(c, +i.value); }; i.onchange = commit; i.ondblclick = () => { i.value = DEF[c.k]; i.oninput(); commit(); }; row.append(i, v); }
  else if (c.t === 'sel' || c.t === 'font' || c.t === 'fmt') { row.className = 'row wide'; lab(); const s = el('select', {id});
    if (c.t === 'fmt') FORMATS.forEach(([g, l]) => { const og = el('optgroup', {label: g}); l.forEach(f => og.appendChild(el('option', {value: f[0]}, f[1] + (f[2] ? '  ' + f[2] + '×' + f[3] : '')))); s.appendChild(og); });
    else (c.t === 'font' ? [...(c.same ? [['same', 'Same as main text']] : []), ...fontOpts(), ['_up', 'Upload a font…']] : c.o).forEach(([v, t]) => s.appendChild(el('option', {value: v}, t)));
    s.value = S[c.k]; s.onchange = () => { if (s.value === '_up') { s.value = S[c.k]; upTarget = c.k; $('fontFile').click(); return; } set(c.k, typeof DEF[c.k] === 'number' ? +s.value : s.value); commit(); }; row.appendChild(s); }
  else if (c.t === 'chk') { row.className = 'row wide'; lab(); const w = el('div', {class: 'checks'}); const l = el('label'); const i = el('input', {type: 'checkbox', id}); i.checked = !!S[c.k]; i.onchange = () => { set(c.k, i.checked); commit(); }; l.append(i, document.createTextNode('On')); w.appendChild(l); row.appendChild(w); }
  else if (c.t === 'txt' || c.t === 'num') { row.className = 'row wide'; lab(); const i = el('input', {type: c.t === 'num' ? 'number' : 'text', id}); i.value = S[c.k]; i.oninput = () => set(c.k, c.t === 'num' ? +i.value : i.value); i.onchange = commit; row.appendChild(i); }
  else if (c.t === 'area') { row.className = 'row col'; lab(); const i = el('textarea', {id, rows: c.k === 'text' ? 3 : 2}); i.value = S[c.k]; i.oninput = () => set(c.k, i.value); i.onchange = commit; row.appendChild(i); if (c.note) row.appendChild(el('p', {class: 'note'}, c.note)); }
  else if (c.t === 'pal') { row.className = 'row col'; const w = el('div', {class: 'swatches'});
    Object.entries(PALETTES).forEach(([n, p]) => { const b = el('button', {class: 'sw' + (S.palette === n ? ' on' : ''), title: n, 'aria-label': 'Palette ' + n}); p.slice(0, 3).forEach(col => { const i = el('i'); i.style.background = col; b.appendChild(i); }); b.onclick = () => { applyPalette(n); commit(); syncUI(); }; w.appendChild(b); });
    row.appendChild(w); }
  else if (c.t === 'cols' || c.t === 'glcols') { row.className = 'row col'; const w = el('div', {class: 'colors'}); (c.t === 'cols' ? [['bg','Ground'],['ink','Ink'],['a1','Accent 1'],['a2','Accent 2']] : [['g1','Shader 1'],['g2','Shader 2'],['g3','Shader 3']]).forEach(([k, t]) => { const l = el('label', null, t); const i = el('input', {type: 'color', id: 'c_' + k}); i.value = S[k]; i.oninput = () => { set(k, i.value, true); S.palette = ''; }; i.onchange = commit; l.appendChild(i); w.appendChild(l); }); row.appendChild(w); }
  else if (c.t === 'export') row = exportUI();
  else if (c.t === 'note') { row.className = 'row col'; row.appendChild(el('p', {class: 'note'}, c.text)); }
  else if (c.t === 'varbtn') { row.className = 'row col'; const b = el('button', null, S.frame === 'composed' ? 'New variation' : 'Compose a variation'); b.onclick = variation; row.appendChild(b);
    if (S.frame === 'composed' && S.comp) row.appendChild(el('p', {class: 'note'}, COMP_NAMES[S.comp.t] + ', ' + S.comp.cols + ' columns, type scale ' + S.comp.ratio + (S.comp.flip ? ', mirrored' : '') + '. Or press V.')); }
  else if (c.t === 'srcpick') row = srcPicker(c.slot);
  else if (c.t === 'fxchain') row = fxChain(c.slot);
  else if (c.t === 'imgload') { row.className = 'row col'; const w = el('div', {class: 'two'}); const b = el('button', IMG.has ? null : {class: 'main'}, IMG.has ? 'Replace image…' : 'Load image…'); b.onclick = () => $('imgFile').click();
    const x = el('button', null, 'Remove'); x.disabled = !IMG.has; x.onclick = () => { IMG.has = false; IMG.blob = null; IMG.name = ''; IMG.key = ''; keepSoon(); LAY = null; dirty = true; syncUI(); }; w.append(b, x);
    row.append(w, el('p', {class: 'note'}, IMG.has ? IMG.name + '. Kept in this browser and in saved sessions.' : 'JPG, PNG, WebP or GIF (first frame). You can also drop it on the poster.'));
    if (IMG.has) { const pf = el('button', {class: 'main'}, 'Poster from my image'); pf.onclick = posterFromImage; row.append(pf, el('p', {class: 'note'}, 'Reads the colours, the shapes and any lettering in your image, and builds a new version of the poster from them. Each press gives another one; Undo goes back.')); } }
  else if (c.t === 'settings') { row.className = 'row col'; const w = el('div', {class: 'two'}); const a = el('button', {class: 'main'}, 'Save session'), b = el('button', null, 'Open session'); a.onclick = saveSession; b.onclick = () => $('setFile').click();
    const z = el('button', null, 'Reset everything'); z.onclick = () => { if (z.dataset.armed) { S = Object.assign({}, DEF); IMG.has = false; IMG.blob = null; IMG.name = ''; IMG.key = ''; DRAW = {}; ENGINE && (ENGINE.dropNative('bg:src'), ENGINE.dropNative('mid:src')); keepSoon(); LAY = null; commit(); fit(); syncUI(); z.textContent = 'Reset everything'; delete z.dataset.armed; } else { z.dataset.armed = 1; z.textContent = 'Tap again to reset'; setTimeout(() => { z.textContent = 'Reset everything'; delete z.dataset.armed; }, 3000); } };
    w.append(a, b); row.append(w, z, el('p', {class: 'note'}, 'A session file holds everything: the settings, your image, an uploaded font and what you drew in Marbling, Relief and Diffusion. Open it on any device to carry on. This browser also keeps all of it between visits.')); }
  if (c.note && c.t !== 'area') { const wrap = el('div', {class: 'row col'}); wrap.append(row, el('p', {class: 'note'}, c.note)); return wrap; }
  return row;
}
function shaderSelect(id, list, groupOf, extra) {
  const s = el('select', {id}); if (extra) extra.forEach(([v, t]) => s.appendChild(el('option', {value: v}, t)));
  const groups = {}; list.forEach(i => { const g = groupOf(SH[i]); (groups[g] = groups[g] || []).push(i); });
  Object.keys(groups).forEach(g => { const og = el('optgroup', {label: g}); groups[g].sort((a, b) => SH[a].name.localeCompare(SH[b].name)).forEach(i => og.appendChild(el('option', {value: i, translate: 'no'}, SH[i].name))); s.appendChild(og); });
  return s;
}
// Choices Posteria cannot serve.
const HIDE = {'gen-model': {shape: [15]}, 'gen-relief': {draw: [3]}, 'gen-diffuse': {curves: [2, 3]}}; // no model files, camera or moving layers here
function paramRows(box, slotKey, id, get, put) {
  for (const i of knobs(id)) {
    const lab = (i.LABEL || i.NAME).replace(/([a-z])([A-Z])/g, '$1 $2'); const cid = 'p_' + slotKey + '_' + i.NAME; const row = el('div', {class: 'row', translate: 'no'}); const v = get(i.NAME);
    if (i.TYPE === 'float') { row.appendChild(el('label', {for: cid}, lab)); const r = el('input', {type: 'range', id: cid, min: i.MIN, max: i.MAX, step: (i.MAX - i.MIN) / 500}); r.value = v; const o = el('span', {class: 'val'}, (+v).toFixed(2));
      r.oninput = () => { put(i.NAME, +r.value); o.textContent = (+r.value).toFixed(2); }; r.onchange = commit; r.ondblclick = () => { r.value = i.DEFAULT; r.oninput(); commit(); }; row.append(r, o); }
    else if (i.TYPE === 'long') { row.className = 'row wide'; row.appendChild(el('label', {for: cid}, lab)); const sl = el('select', {id: cid}); (i.VALUES || []).forEach((x, n) => { if ((HIDE[id] && HIDE[id][i.NAME] || []).includes(x)) return; sl.appendChild(el('option', {value: x}, (i.LABELS || [])[n] || String(x))); }); sl.value = v; sl.onchange = () => { put(i.NAME, +sl.value); commit(); }; row.appendChild(sl); }
    else if (i.TYPE === 'bool') { row.className = 'row wide'; row.appendChild(el('label', {for: cid}, lab)); const w = el('div', {class: 'checks'}); const l = el('label'); const cb = el('input', {type: 'checkbox', id: cid}); cb.checked = !!v; cb.onchange = () => { put(i.NAME, cb.checked); commit(); }; l.append(cb, document.createTextNode('On')); w.appendChild(l); row.appendChild(w); }
    else if (i.TYPE === 'color') { row.className = 'row wide'; row.appendChild(el('label', {for: cid}, lab)); const ci = el('input', {type: 'color', id: cid}); const a = Array.isArray(v) ? v : [1, 1, 1, 1]; ci.value = '#' + a.slice(0, 3).map(x => Math.round(clamp(x, 0, 1) * 255).toString(16).padStart(2, '0')).join(''); ci.oninput = () => put(i.NAME, [...hex3(ci.value), a[3] ?? 1]); ci.onchange = commit; row.appendChild(ci); }
    else if (i.TYPE === 'point2D') { row.className = 'row wide'; row.appendChild(el('label', null, lab)); const w = el('div', {class: 'two'}); const p = Array.isArray(v) ? v.slice() : [.5, .5]; const mn = i.MIN || [0, 0], mx = i.MAX || [1, 1];
      [0, 1].forEach(n => { const r = el('input', {type: 'range', min: mn[n], max: mx[n], step: (mx[n] - mn[n]) / 300, 'aria-label': lab + (n ? ' y' : ' x')}); r.value = p[n]; r.oninput = () => { p[n] = +r.value; put(i.NAME, p.slice()); }; r.onchange = commit; w.appendChild(r); }); row.appendChild(w); }
    else if (i.TYPE === 'event') { row.className = 'row wide'; row.appendChild(el('label', null, lab)); const b = el('button', {translate: 'yes'}, 'Fire'); b.onclick = () => { pulses.add(slotKey + ':' + i.NAME); dirty = true; }; row.appendChild(b); }
    else continue;
    box.appendChild(row);
  }
}
function srcPicker(slot) {
  const box = el('div', {class: 'sec', style: 'padding:0'}); const key = slot + 'Src', store = slot + 'Vals';
  const r1 = el('div', {class: 'row wide'}); r1.appendChild(el('label', {for: 'c_' + key}, 'Source'));
  const s = shaderSelect('c_' + key, GEN_IDS, genGroup, slot === 'bg' ? [['none', 'None']] : null); s.value = S[key]; s.onchange = () => { set(key, s.value); commit(); syncUI(); }; r1.appendChild(s); box.appendChild(r1);
  if (!SH[S[key]]) return box;
  const desc = (head(SH[S[key]]).DESCRIPTION || '').split(/\.\s/)[0]; if (desc) { const d0 = desc.replace(/^[^:]+:\s*/, ''); box.appendChild(el('p', {class: 'note', translate: 'no'}, d0.charAt(0).toUpperCase() + d0.slice(1) + (/[.!?]$/.test(d0) ? '' : '.'))); }
  if (SH[S[key]].native) { const n = ENGINE && ENGINE.nativeOf(slot + ':src'); const hint = n && n.pointerHint ? n.pointerHint() : '';
    box.appendChild(el('p', {class: 'note'}, hint ? 'On the poster: ' + hint : 'One of Palinopsia\'s engines. ' + (['gen-marble','gen-relief','gen-fur','gen-diffuse'].includes(S[key]) ? 'Click or drag on the poster to draw in it.' : 'It runs by itself.'))); }
  const acts = el('div', {class: 'two'}); const d = el('button', null, 'Dice its settings'), z = el('button', null, 'Its defaults');
  d.onclick = () => { S[store] = Object.assign({}, S[store], {[S[key]]: dice(S[key])}); commit(); syncUI(); }; z.onclick = () => { const o = Object.assign({}, S[store]); delete o[S[key]]; S[store] = o; commit(); syncUI(); };
  acts.append(d, z); box.appendChild(acts);
  const det = el('details', {'data-k': slot + ':src:' + S[key]}); det.appendChild(el('summary', null, 'Its settings')); const inner = el('div', {class: 'sec', style: 'padding:0 0 8px'}); det.appendChild(inner); box.appendChild(det);
  paramRows(inner, slot + ':src', S[key], n => vals(S[store], S[key])[n], (n, v) => { const o = Object.assign({}, S[store]); o[S[key]] = Object.assign({}, o[S[key]] || {}, {[n]: v}); S[store] = o; dirty = true; });
  return box;
}
function fxChain(slot) {
  const box = el('div', {class: 'sec', style: 'padding:0'}); const key = slot + 'Fx'; const list = S[key];
  box.appendChild(el('label', null, 'Effects, applied top to bottom'));
  list.forEach((f, n) => { if (!SH[f.id]) return;
    const card = el('div', {class: 'fxcard'}); const top = el('div', {class: 'fxtop'});
    const s = shaderSelect('c_' + key + n, FX_IDS, fxGroup); s.value = f.id; s.onchange = () => { const l = S[key].slice(); l[n] = {id: s.value, v: {}}; S[key] = l; dirty = true; commit(); syncUI(); };
    const mk = (t, title, fn) => { const b = el('button', {class: 'mini', title, 'aria-label': title}, t); b.onclick = fn; return b; };
    const mv = d => () => { const l = S[key].slice(); const m = n + d; if (m < 0 || m >= l.length) return; [l[n], l[m]] = [l[m], l[n]]; S[key] = l; dirty = true; commit(); syncUI(); };
    top.append(s, mk('↑', 'Move up', mv(-1)), mk('↓', 'Move down', mv(1)), mk('⚄', 'Dice its settings', () => { const l = S[key].slice(); l[n] = {id: f.id, v: dice(f.id)}; S[key] = l; dirty = true; commit(); syncUI(); }), mk('✕', 'Remove', () => { S[key] = S[key].filter((_, m) => m !== n); dirty = true; commit(); syncUI(); }));
    card.appendChild(top);
    const det = el('details', {'data-k': slot + ':fx' + n + ':' + f.id}); det.appendChild(el('summary', null, 'Its settings')); const inner = el('div', {class: 'sec', style: 'padding:0 0 8px'}); det.appendChild(inner); card.appendChild(det);
    paramRows(inner, slot + ':fx' + n, f.id, nm => Object.assign(defaults(f.id), f.v || {})[nm], (nm, v) => { const l = S[key].slice(); l[n] = {id: f.id, v: Object.assign({}, l[n].v || {}, {[nm]: v})}; S[key] = l; dirty = true; });
    box.appendChild(card);
  });
  const acts = el('div', {class: 'two'}); const a = el('button', null, '+ Add effect'), r = el('button', null, 'Random effects');
  a.disabled = list.length >= 6; a.onclick = () => { S[key] = [...S[key], {id: pick(Math.random, FX_IDS), v: {}}]; dirty = true; commit(); syncUI(); };
  r.onclick = () => { S[key] = randomFx(Math.random); dirty = true; commit(); syncUI(); };
  acts.append(a, r); box.appendChild(acts);
  return box;
}
function randomFx(r) { const n = 1 + Math.floor(r() * 3); const ids = FX_IDS.slice().sort(() => r() - .5).slice(0, n); return ids.map(id => ({id, v: dice(id, r)})); }
function vis() { for (const k in rowsBy) { const {row, c} = rowsBy[k]; row.hidden = c.show ? !c.show() : false; } $('drop').hidden = !(S.midPic === 'image' && !IMG.has); }
function syncUI() { buildUI(); dirty = true; }
function applyPalette(n) { const p = PALETTES[n]; S.palette = n; [S.bg, S.ink, S.a1, S.a2] = p; }

/* ---------- state, history ---------- */
const hist = [], fut = []; let last = JSON.stringify(S);
function set(k, v, live) { S[k] = v; const relay = !/^(bg|fill|sh)[A-Z]/.test(k) && !['midSrc','midTone','midSteps','bandSize','imgZoom','imgPanX','imgPanY','imgFit','imgBlend','imgAlpha','imgShift','bg','ink','a1','a2','g1','g2','g3','glAlpha','glScale','glDetail','glMotion','glSteps','grain','misreg','wobble','motion','drift','spAlpha','spBlend','loop','cycles','animate','still','letter','strokeW','imgType','jpgQ','exportScale','vidRepeat'].includes(k);
  if (relay) LAY = null; if (k === 'format' || k === 'cw' || k === 'ch') fit(); dirty = true; vis(); if (k === 'animate') $('bPlay').textContent = v ? 'Pause' : 'Play'; }
function commit() { const now = JSON.stringify(S); if (now === last) return; hist.push(last); if (hist.length > 100) hist.shift(); fut.length = 0; last = now; try { localStorage.setItem('posteria.v2', now); } catch (e) {} undoBtns(); }
// Values this build cannot serve (from an older or newer session) go back to their defaults.
function sanitize() {
  if (!FMT[S.format]) S.format = DEF.format;
  if (S.comp && !(S.comp.t >= 0 && S.comp.t < COMP_NAMES.length && S.comp.cols > 0 && S.comp.ratio > 1)) S.comp = {...COMP_DEF};
  if (!FONTNAMES[S.font] && !(S.font === 'upload' && fonts.upload)) S.font = DEF.font;
  if (!FONTNAMES[S.frameFont] && S.frameFont !== 'same' && !(S.frameFont === 'upload' && fonts.upload)) S.frameFont = DEF.frameFont;
  if (S.bgSrc !== 'none' && !SH[S.bgSrc]) S.bgSrc = DEF.bgSrc; if (!SH[S.midSrc]) S.midSrc = DEF.midSrc;
  S.bgFx = S.bgFx.filter(f => f && SH[f.id]); S.midFx = S.midFx.filter(f => f && SH[f.id]);
}
function restore(js) { S = migrate(Object.assign({}, DEF, JSON.parse(js))); sanitize(); if (!fonts.upload) { if (S.font === 'upload') S.font = 'anton'; if (S.frameFont === 'upload') S.frameFont = 'grotesk'; } last = js; LAY = null; fit(); syncUI(); try { localStorage.setItem('posteria.v2', js); } catch (e) {} undoBtns(); }
function undoBtns() { $('bUndo').disabled = !hist.length; $('bRedo').disabled = !fut.length; }
$('bUndo').onclick = () => { if (!hist.length) return; fut.push(last); restore(hist.pop()); };
$('bRedo').onclick = () => { if (!fut.length) return; hist.push(last); restore(fut.pop()); };
$('bSeed').onclick = () => { S.seed = Math.floor(Math.random() * 1e9); LAY = null; dirty = true; commit(); };
$('bPlay').onclick = () => { set('animate', !S.animate); syncUI(); commit(); };
$('bRand').onclick = randomize;
// English or French (src/i18n.js, src/fr.js); English unless this browser chose French.
function langMarks() { const l = window.I18N ? I18N.lang() : 'en'; document.querySelectorAll('#bLang span').forEach(s => s.classList.toggle('on', s.dataset.l === l)); }
if (window.I18N) { $('bLang').onclick = () => { I18N.set(I18N.lang() === 'en' ? 'fr' : 'en'); langMarks(); }; langMarks(); } else $('bLang').hidden = true;
$('bVar').onclick = () => variation();
function randomize() {
  const r = Math.random; const P = Object.keys(PALETTES);
  S.seed = Math.floor(r() * 1e9); S.style = pick(r, ['shards','shards','grid','stack','wave','orbit','scatter']); applyPalette(pick(r, P));
  S.split = pick(r, ['mixed','words','mixed','pairs']); S.blanks = +(r() * .8).toFixed(2); S.jitter = +(.2 + r() * .8).toFixed(2); S.gap = +(r() * 1.5).toFixed(2);
  S.stretch = +(.5 + r() * .5).toFixed(2); S.font = pick(r, Object.keys(FONTNAMES)); S.letter = pick(r, ['solid','solid','solid','outline','shadow']); S.colorMode = pick(r, ['ink','two','all']);
  S.blankFill = pick(r, ['mixed','mixed','ink','hatch','module','shader','dots']);
  S.bgSrc = r() < .1 ? 'none' : pick(r, GEN_IDS.filter(i => i !== 'solid-color')); if (SH[S.bgSrc]) S.bgVals = Object.assign({}, S.bgVals, {[S.bgSrc]: dice(S.bgSrc, r)});
  S.bgArea = pick(r, ['off','full','full','band']); S.bgTone = pick(r, ['palette','palette','duotone','own']); S.bgSteps = pick(r, [0, 0, 3, 4, 5]); S.bgFx = r() < .5 ? randomFx(r) : [];
  S.fillCells = r() < .7 ? 'bg' : 'mid'; S.fillLetters = r() < .2 ? pick(r, ['bg','mid']) : 'none'; S.fillShapes = r() < .5 ? pick(r, ['bg','mid']) : 'none';
  if (S.midPic === 'source') { S.midSrc = pick(r, GEN_IDS.filter(i => i !== 'solid-color')); S.midVals = Object.assign({}, S.midVals, {[S.midSrc]: dice(S.midSrc, r)}); }
  if (S.midPic !== 'none') { S.midFx = randomFx(r); S.midTone = pick(r, ['own','palette','duotone']); }
  S.spKind = pick(r, ['none','discs','rings','bars','arcs','crosses','blobs','stripes','halftone']); S.spCount = 2 + Math.floor(r() * 12); S.spSize = +(.2 + r() * .9).toFixed(2); S.spArea = r() < .6 ? 'zone' : 'full'; S.spColor = pick(r, ['a1','a2','mixed']); S.spBlend = pick(r, ['source-over','multiply','difference','screen']); S.spLayer = r() < .75 ? 'behind' : 'over';
  if (S.midPic !== 'none') { S.imgLayout = r() < .4 ? 'cut' : 'whole'; S.imgPieces = 3 + Math.floor(r() * 14); S.imgShift = +(r() * .6).toFixed(2); }
  S.misreg = r() < .3 ? +(r()).toFixed(2) : 0; S.grain = +(r() * .5).toFixed(2);
  LAY = null; commit(); syncUI();
}

/* ---------- fonts ---------- */
/* ---------- keeping work: this browser (IndexedDB) and session files ---------- */
let DRAW = {};     // hand-made logs of the native engines, by slot and source: {'mid:gen-marble': [...]}
let FONTUP = null; // the uploaded font's file: {name, buf}
const KDB = {db: null};
function kdb() { if (KDB.db) return Promise.resolve(KDB.db); return new Promise((res, rej) => { try { const q = indexedDB.open('posteria', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onsuccess = () => res(KDB.db = q.result); q.onerror = () => rej(q.error); } catch (e) { rej(e); } }); }
async function kget(k) { const db = await kdb(); return new Promise((res, rej) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function kput(k, v) { const db = await kdb(); return new Promise((res, rej) => { const t = db.transaction('kv', 'readwrite'); v === null ? t.objectStore('kv').delete(k) : t.objectStore('kv').put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }
let keepT = 0;
function keepSoon() { clearTimeout(keepT); keepT = setTimeout(async () => { try {
  await kput('image', IMG.has && IMG.blob ? {blob: IMG.blob, name: IMG.name} : null); await kput('font', FONTUP); await kput('draw', DRAW);
} catch (e) { console.warn('Posteria: this browser would not keep the image or drawings', e); } }, 700); }
async function useImageBlob(blob, name) { const bmp = await createImageBitmap(blob); IMG.bmp = bmp; IMG.blob = blob; IMG.has = true; IMG.name = name; IMG.n = (IMG.n || 0) + 1; IMG.key = ''; }
function useFont(buf, name) { fonts.upload = opentype.parse(buf.slice(0)); FONTUP = {name, buf}; geomCache.clear(); }
// What this browser kept, read once before the first frame (never more than 2 s).
async function loadKept() {
  const all = (async () => {
    const im = await kget('image'); if (im && im.blob) await useImageBlob(im.blob, im.name);
    const ft = await kget('font'); if (ft && ft.buf) useFont(ft.buf, ft.name);
    const dr = await kget('draw'); if (dr && typeof dr === 'object') DRAW = dr;
  })().catch(e => console.warn('Posteria: nothing kept could be read', e));
  await Promise.race([all, new Promise(r => setTimeout(r, 2000))]);
}
const toB64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
async function saveSession() {
  const o = {posteria: 1, saved: new Date().toISOString(), state: S, draw: DRAW, image: null, font: null};
  if (IMG.has && IMG.blob) o.image = {name: IMG.name, type: IMG.blob.type || 'image/png', data: toB64(await IMG.blob.arrayBuffer())};
  if (FONTUP) o.font = {name: FONTUP.name, data: toB64(FONTUP.buf)};
  const d = new Date(); const day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  saveFile(new Blob([JSON.stringify(o)], {type: 'application/json'}), 'posteria-session-' + day + '.json');
}
async function openSession(o) {
  if (o.font && o.font.data) useFont(b64(o.font.data), o.font.name); else { FONTUP = null; delete fonts.upload; }
  if (o.image && o.image.data) await useImageBlob(new Blob([b64(o.image.data)], {type: o.image.type || 'image/png'}), o.image.name); else { IMG.has = false; IMG.blob = null; IMG.name = ''; }
  DRAW = o.draw && typeof o.draw === 'object' ? o.draw : {};
  if (ENGINE) { ENGINE.dropNative('bg:src'); ENGINE.dropNative('mid:src'); } // new engines replay the drawings
  hist.push(last); fut.length = 0; restore(JSON.stringify(Object.assign({}, DEF, o.state || {}))); keepSoon();
}

let upTarget = 'font';
function b64(s) { const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }
$('fontFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const buf = await f.arrayBuffer(); const head = new Uint8Array(buf, 0, 4); if (String.fromCharCode(...head) === 'wOF2') throw new Error('WOFF2 is not supported: use TTF, OTF or WOFF.');
    useFont(buf, f.name); keepSoon(); S[upTarget] = 'upload'; LAY = null; commit(); syncUI(); toast('Font loaded: ' + f.name); }
  catch (err) { toast('Could not read that font. ' + (err.message || '')); } };
async function loadImageFile(f) { if (!f || !/^image\//.test(f.type)) { toast('That file is not an image.'); return; }
  try { await useImageBlob(f, f.name); keepSoon();
    if (S.midPic !== 'image') { if (S.midPic === 'none') S.showText = false; S.midPic = 'image'; } LAY = null; dirty = true; commit(); syncUI(); toast('Image loaded: ' + f.name); }
  catch (err) { toast('Could not read that image.'); } }
$('imgFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; loadImageFile(f); };
$('bImgStage').onclick = () => $('imgFile').click();
const stg = $('stage'); stg.addEventListener('dragover', e => { e.preventDefault(); $('drop').classList.add('over'); $('drop').hidden = false; });
stg.addEventListener('dragleave', () => { $('drop').classList.remove('over'); vis(); });
stg.addEventListener('drop', e => { e.preventDefault(); $('drop').classList.remove('over'); const f = e.dataTransfer.files[0]; loadImageFile(f); vis(); });
$('setFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (o && o.posteria) { await openSession(o); toast('Session opened'); } else { hist.push(last); fut.length = 0; restore(JSON.stringify(Object.assign({}, DEF, o))); toast('Settings loaded'); } } catch (err) { toast('That file is not a Posteria session.'); } };

/* ---------- export ---------- */
let dl = null; (async () => { try { if (window.claude && window.claude.use) dl = await window.claude.use('downloads'); } catch (e) { dl = null; } })();
async function saveFile(blob, name) {
  if (dl) { try { await dl.save({filename: name, data: blob}); toast('Saved ' + name); } catch (e) { toast(e && e.code === 'declined' ? 'Not saved' : 'Could not save: ' + (e && e.code || 'unavailable')); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const fileBase = () => 'posteria-' + S.format + '-' + S.seed;
function exportUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'});
  const r1 = el('div', {class: 'row wide'}); r1.appendChild(el('label', {for: 'c_imgType'}, 'Image'));
  const s = el('select', {id: 'c_imgType'}); [['png','PNG'],['jpeg','JPG'],['webp','WebP']].forEach(([v, t]) => s.appendChild(el('option', {value: v}, t))); s.value = S.imgType; s.onchange = () => { S.imgType = s.value; commit(); }; r1.appendChild(s);
  const r2 = el('div', {class: 'row wide'}); r2.appendChild(el('label', {for: 'c_exportScale'}, 'Scale')); const sc = el('select', {id: 'c_exportScale'}); [[.5,'½ ×'],[1,'1 ×'],[2,'2 ×']].forEach(([v, t]) => sc.appendChild(el('option', {value: v}, t))); sc.value = S.exportScale; sc.onchange = () => { S.exportScale = +sc.value; commit(); }; r2.appendChild(sc);
  const bi = el('button', {class: 'main'}, 'Export image'); bi.onclick = exportImage;
  const r3 = el('div', {class: 'row wide'}); r3.appendChild(el('label', {for: 'c_vidRepeat'}, 'Video length')); const vr = el('select', {id: 'c_vidRepeat'}); [1, 2, 3, 5, 10].forEach(n => vr.appendChild(el('option', {value: n}, n === 1 ? '1 loop' : n + ' loops'))); vr.value = S.vidRepeat; vr.onchange = () => { S.vidRepeat = +vr.value; commit(); }; r3.appendChild(vr);
  const bv = el('button', null, 'Record video'); bv.id = 'bVid'; bv.onclick = exportVideo;
  const pr = el('div', {class: 'prog'}); pr.hidden = true; pr.id = 'vprog'; pr.appendChild(el('i'));
  const n = el('p', {class: 'note', id: 'vnote'}); n.textContent = videoNote();
  box.append(r1, r2, bi, r3, bv, pr, n); return box;
}
function vidType() { if (!window.MediaRecorder) return null; for (const t of ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']) if (MediaRecorder.isTypeSupported(t)) return t; return null; }
function videoNote() { const t = vidType(); if (!t) return 'This browser cannot record video.'; return 'Records the loop (or several) in real time as ' + (t.includes('mp4') ? 'MP4' : 'WebM') + '. Type, shapes and grain loop seamlessly; most shaders run on their own clock and do not. Large print sizes are scaled to 1920 px on the long side.' + (t.includes('mp4') ? '' : ' Instagram wants MP4: Safari and recent Chrome record it.'); }
async function exportImage() {
  // At most 8000 px a side and about 16 megapixels (Safari's canvas limit).
  const [W, H] = dims(); let k = S.exportScale; k = Math.min(k, 8000 / Math.max(W, H), Math.sqrt(16.7e6 / (W * H))); const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const keep = PH; if (!S.animate) PH = TAU * S.cycles * S.still; exporting = true;
  try { layout(W, H); const cx = c.getContext('2d'); if (!cx) throw new Error('the browser refused a canvas this large'); render(cx, k, W, H); }
  catch (e) { toast('The export failed: ' + (e.message || e)); return; } finally { exporting = false; PH = keep; dirty = true; }
  const type = 'image/' + S.imgType; c.toBlob(b => { if (!b) { toast('The image was too large for this browser.'); return; } saveFile(b, fileBase() + '.' + (S.imgType === 'jpeg' ? 'jpg' : S.imgType)); }, type, S.jpgQ);
  if (k < S.exportScale) toast('Scaled down to ' + c.width + ' × ' + c.height + ' px, the most this browser takes.');
}
async function exportVideo() {
  const type = vidType(); if (!type) { toast('This browser cannot record video.'); return; } if (recording) return;
  const [W, H] = dims(); const k = Math.min(1, 1920 / Math.max(W, H)); const c = document.createElement('canvas'); c.width = Math.round(W * k / 2) * 2; c.height = Math.round(H * k / 2) * 2; const cx = c.getContext('2d');
  const stream = c.captureStream(30); const rec = new MediaRecorder(stream, {mimeType: type, videoBitsPerSecond: 14e6}); const parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data);
  const dur = S.loop * Math.min(S.vidRepeat, Math.max(1, Math.floor(60 / S.loop))); layout(W, H); recording = rec; $('rec').hidden = false; $('vprog').hidden = false; $('bVid').disabled = true;
  PH = 0; VTIME = 0; render(cx, k, W, H);
  const done = new Promise(res => rec.onstop = res); rec.start(500); const start = performance.now();
  let failed = null;
  await new Promise(res => { const step = () => { const s = (performance.now() - start) / 1000; if (s >= dur) { res(); return; } PH = phaseAt(s); VTIME = s; try { if (!LAY || LAY.W !== W || LAY.H !== H) layout(W, H); render(cx, k, W, H); } catch (e) { failed = e; res(); return; } view.width && vctx.drawImage(c, 0, 0, view.width, view.height); $('vprog').firstChild.style.width = (s / dur * 100) + '%'; requestAnimationFrame(step); }; requestAnimationFrame(step); });
  rec.stop(); await done; VTIME = null; recording = null; $('rec').hidden = true; $('vprog').hidden = true; $('bVid').disabled = false; dirty = true;
  if (failed) { toast('The recording stopped: ' + (failed.message || failed)); return; }
  saveFile(new Blob(parts, {type: type.split(';')[0]}), fileBase() + (type.includes('mp4') ? '.mp4' : '.webm'));
}
let tt; function toast(m) { let t = document.querySelector('.toast'); if (!t) { t = el('div', {class: 'toast', role: 'status'}); document.body.appendChild(t); } t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3200); }

/* ---------- keys ---------- */
document.addEventListener('keydown', e => { const tag = (e.target.tagName || '').toLowerCase(); if (['input','textarea','select'].includes(tag)) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); (e.shiftKey ? $('bRedo') : $('bUndo')).click(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'r' || e.key === 'R') randomize(); else if (e.key === 'n' || e.key === 'N') $('bSeed').click(); else if (e.key === 'v' || e.key === 'V') variation(); else if (e.key === ' ') { e.preventDefault(); $('bPlay').click(); } });
try { if (matchMedia('(prefers-reduced-motion: reduce)').matches && !localStorage.getItem('posteria.v2')) S.animate = false; } catch (e) {}

// For tests and the console: read-only views of the state and the shader engine.
window.__posteria = {read: () => { const R = readImage(); return {shape: R.shape, type: R.type, colours: R.colours.length}; }, lay: () => LAY, state: () => S, engine: () => ENGINE, ids: () => ({gen: GEN_IDS, fx: FX_IDS}), apply: o => { Object.assign(S, o); LAY = null; dirty = true; if ('format' in o || 'cw' in o || 'ch' in o) fit(); commit(); syncUI(); }, kept: () => ({img: IMG.has, name: IMG.name, draw: Object.keys(DRAW).map(k => k + ':' + DRAW[k].length), errors: ENGINE ? [...ENGINE.errors] : []}), renderNow: () => { const [W, H] = dims(); if (!LAY) layout(W, H); render(vctx, K, W, H); }};
/* ---------- boot ---------- */
async function boot() {
  try { for (const k in FONTDATA) fonts[k] = opentype.parse(b64(FONTDATA[k])); } catch (e) { document.body.textContent = 'The fonts could not be read.'; return; }
  await loadKept();
  sanitize();
  if (!ENGINE) toast('This browser has no WebGL2: shaders and images are off.'); buildUI(); undoBtns(); $('bPlay').textContent = S.animate ? 'Pause' : 'Play'; fit(); last = JSON.stringify(S); requestAnimationFrame(frame);
}
if (window.opentype) boot(); else window.addEventListener('load', () => window.opentype ? boot() : (document.body.textContent = 'opentype.js did not load.'));
}
