{
const FONTDATA = window.POSTERIA_FONTS || {};
// The typefaces, by family. The first five are in fonts.js (read at start); the others are files in fonts/, read
// the first time they are chosen. All under the SIL Open Font License 1.1 (licenses/fonts.txt, licenses/fonts/).
const FONT_FAMS = ['Sans', 'Serif', 'Display', 'Pixel and mono', 'Script', 'Experimental'];
const FONTMETA = {
 anton: ['Anton', 'Sans'], archivo: ['Archivo Black', 'Sans'], grotesk: ['Space Grotesk Bold', 'Sans'], sporting: ['Sporting Grotesque Bold', 'Sans', 'sporting.otf'],
 frick: ['Frick', 'Sans', 'frick.otf'], gapsans: ['Gap Sans Black', 'Sans', 'gapsans.ttf'],
 serif: ['DM Serif Display', 'Serif'], avara: ['Avara Black', 'Serif', 'avara.otf'], gloock: ['Gloock', 'Serif', 'gloock.ttf'], cantique: ['Cantique', 'Serif', 'cantique.otf'], solide: ['Solide Mirage Étroit', 'Serif', 'solide.otf'],
 murmure: ['Le Murmure', 'Display', 'murmure.ttf'], facade: ['Facade Est', 'Display', 'facade.ttf'], basteleur: ['Basteleur Bold', 'Display', 'basteleur.woff'], ouroboros: ['Ouroboros', 'Display', 'ouroboros.woff'],
 gulax: ['Gulax', 'Display', 'gulax.otf'], backout: ['BackOut', 'Display', 'backout.ttf'], basalte: ['Basalte Volume', 'Display', 'basalte.ttf'],
 mono: ['Major Mono Display', 'Pixel and mono'], vg5000: ['VG5000', 'Pixel and mono', 'vg5000.otf'], terminal: ['Terminal Grotesque', 'Pixel and mono', 'terminal.otf'], jgs7: ['jgs7', 'Pixel and mono', 'jgs7.ttf'], ft88: ['FT88 Gothique', 'Pixel and mono', 'ft88.ttf'],
 louise: ['Louise', 'Script', 'louise.ttf'], cirrus: ['CirrusCumulus', 'Script', 'cirrus.otf'],
 pilowlava: ['Pilowlava', 'Experimental', 'pilowlava.otf'], kaeru: ['Kaeru Kaeru', 'Experimental', 'kaeru.otf'], trickster: ['Trickster', 'Experimental', 'trickster.ttf'], flor: ['Flor de Ruina', 'Experimental', 'flor.woff'],
 mourier: ['Mourier', 'Experimental', 'mourier.otf'], mess: ['Mess', 'Experimental', 'mess.woff']};
const FONTNAMES = Object.fromEntries(Object.entries(FONTMETA).map(([k, m]) => [k, m[0]]));
const fonts = {};
const fontLoading = {};
// A typeface that is not read yet is fetched; meanwhile the poster is set in Archivo Black, then redrawn.
const fontFailed = {};
// again: a typeface that failed is asked once more (it was chosen again)
function loadFont(k, again) {
  if (again && fontFailed[k]) { delete fontFailed[k]; delete fontLoading[k]; }
  const m = FONTMETA[k]; if (fonts[k] || !m || !m[2] || !window.opentype) return Promise.resolve(fonts[k]);
  return fontLoading[k] || (fontLoading[k] = fetch('fonts/' + m[2]).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(b => { fonts[k] = opentype.parse(b); geomCache.clear(); LAY = null; dirty = true; return fonts[k]; })
    .catch(e => { fontFailed[k] = true; toast('Could not read the typeface ' + m[0] + '.'); console.warn('Posteria font', k, e); }));
}
function fontOf(k) { if (fonts[k]) return fonts[k]; if (k !== 'upload') loadFont(k); return fonts.archivo; }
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
 ['Bandcamp', [['bc-head','Custom header',975,180],['bc-art','Album art',3000,3000],['bc-bg','Background (sides)',2560,1440]]],
 ['Print', [['poster23','Poster 2:3',2400,3600],['a4','A4, 300 dpi',2480,3508],['a3','A3, 300 dpi',3508,4961],['letter','Letter, 300 dpi',2550,3300],['tabloid','Tabloid 11×17, 300 dpi',3300,5100]]],
 ['Other', [['custom','Custom size',0,0]]]];
const FMT = {}; FORMATS.forEach(([g, l]) => l.forEach(f => FMT[f[0]] = {g, l: f[1], w: f[2], h: f[3]}));
// what a site takes: its file types, its largest file, and whether the size must stay exact (no ½ × or 2 ×)
const LIMITS = {'bc-head': {max: 2e6, types: ['png', 'jpeg', 'gif'], exact: true}, 'bc-art': {max: 10e6, types: ['png', 'jpeg', 'gif']}, 'bc-bg': {max: 2e6, types: ['png', 'jpeg', 'gif']}};

/* ---------- palettes: bg, ink, accent 1, accent 2 ---------- */
const PALETTES = {
 jfo:['#f94a20','#000000','#f6f2e8','#1a3cff'], signal:['#ff4b1f','#0d0d0d','#f6f2e8','#1a3cff'], night:['#0e1a2b','#f4efe6','#ffcf3f','#ff5a87'],
 riso:['#f4f0e6','#1d3fbb','#ff48b0','#ffe800'], acid:['#d7ff3a','#111111','#6b2bff','#ff3d3d'],
 concrete:['#c9c6bf','#111111','#ff4f00','#ffffff'], phosphor:['#050505','#2bff88','#ff2bd6','#2bd9ff'],
 ember:['#2a0a0a','#ff6a3d','#ffd2b8','#a3172b'], ice:['#e8f1ff','#0a1d3a','#00a3ff','#ff3366'],
 moss:['#24331f','#e9f0c9','#b6d94c','#f28f3b'], dune:['#e9d8b8','#3b2314','#c2452d','#2f6f6a'], lagoon:['#0c3b3f','#f2ead3','#ff8a5c','#9ee0d0'],
 plum:['#f3d9e3','#3a0f3d','#ff5e3a','#7a4cff'], blueprint:['#1f4fa8','#ffffff','#ffd23f','#0b1a3a'], mono:['#ffffff','#000000','#000000','#9a9a9a']};

// The basic poster: an imaginary evening in an imaginary place, in lorem ipsum, only to show what goes where.
const DEF = {
 text:'LOREM IPSUM', upper:true, split:'letters', perLine:0,
 format:'poster23', cw:1080, ch:1350,
 style:'shards', seed:135, blanks:.6, jitter:.55, gap:0, order:'read', stretch:1, pad:.04, margin:.07, cellLines:true,
 font:'archivo', tracking:0, letter:'solid', strokeW:1.5, colorMode:'ink',
 palette:'riso', bg:'#f4f0e6', ink:'#1d3fbb', a1:'#ff48b0', a2:'#ffe800',
 blankFill:'empty',
 bgSrc:'drift-field', bgVals:{}, bgFx:[], bgArea:'off', bgAlpha:1, bgBlend:'normal', bandSize:.3, bgTone:'palette', bgSteps:0,
 midPic:'none', showText:true, midSrc:'organic', midVals:{}, midFx:[], midTone:'own', midSteps:0,
 fillLetters:'none', fillCells:'bg', fillShapes:'none', shSpeed:1,
 spKind:'none', spCount:4, spSize:.5, spColor:'a2', spAlpha:1, spBlend:'normal', spLayer:'behind', spArea:'zone',
 sessionName:'', lpFx:[], lpTitle:false, el:{}, spoOn:false, sponsors:[], spoSize:1, spoColor:'original', spoAlign:'spread',
 comp:null, qrUrl:'', qrCaption:'', qrSize:1, qrCapSize:1, qrCapPos:'auto', qrSpot:'auto', qrX:.9, qrY:.92,
 frame:'bands', frameFont:'same', frameSize:1.4, titleSize:1, subSize:1, frameTracking:0, leading:1.05, infoColor:'ink', cropMarks:true,
 brand:'LOREM IPSUM', sub:'DOLOR SIT AMET PRESENTS', date:'14 MARCH 2031', time:'8 PM - 1 AM', place:'THE VELLUM HALL', addr:'42 QUILL STREET, NOWHERESVILLE',
 blockA:'CONSECTETUR ADIPISCING\nSED DO EIUSMOD\nTEMPOR INCIDIDUNT\n\nUT LABORE ET DOLORE', blockB:'MAGNA | ALIQUA | VENIAM', blockC:'FREE ENTRY\nOPEN TO EVERYONE\nQUIS NOSTRUD EXERCITATION', blockD:'', blockE:'', blockF:'', blocksShown:3,
 imgLayout:'whole', imgPieces:9, imgShift:.3, imgArea:'zone', imgFit:'cover', imgZoom:1, imgPanX:0, imgPanY:0, imgBlend:'normal', imgAlpha:1,
 animate:true, loop:6, cycles:1, still:.3, wobble:.15, motion:.35, drift:.4,
 grain:0, grainType:'film', grainSize:1, grainRough:.5, grainMove:true, misreg:0,
 exportScale:1, imgType:'png', jpgQ:.92, vidRepeat:1, svgText:'edit',
 logoId:'', logoMark:false, logoSpot:'auto', logoSize:1, logoCol:'ink', logoCenter:'off', logoTex:'off', logoTexSize:1, logoTexAlpha:.12, logoTexCol:'ink', logoTexAngle:0,
 outline:'none', outW:1, outDist:.5, outCorner:'square', outSides:'all', outDiv:'none', outCol:'ink', outCol2:'a1',
 audioStart:0, audioEnd:0, audioVol:.8, audioListen:true,
 react:false, rRel:'follow', rLoose:.3, rAmt:1, rGate:.05, rGesture:.7, rTimbre:0, rHue:false, rTransform:0, rBands:0, rSilence:'rest', rBeat:false, rCut:false, rMap:[]};
let S = Object.assign({}, DEF);
try { const s = JSON.parse(localStorage.getItem('posteria.v2') || 'null'); if (s) S = Object.assign({}, DEF, {addr: ''}, s); } catch (e) {}
if (!FONTNAMES[S.font] && S.font !== 'upload') S.font = 'anton';
function migrate(o) {
  if (o.content) { o.midPic = o.content === 'text' ? 'none' : 'image'; o.showText = o.content !== 'image'; delete o.content; }
  if ('glBg' in o) { o.bgArea = o.glBg ? 'full' : o.glBand ? 'band' : 'off'; o.fillLetters = o.glLetters ? 'bg' : 'none'; o.fillShapes = o.glShapes ? 'bg' : 'none'; }
  Object.keys(o).filter(k => /^(gl|fx)[A-Z]/.test(k) || /^g[123]$/.test(k)).forEach(k => delete o[k]);
  for (const k of ['bgVals','midVals']) if (!o[k] || typeof o[k] !== 'object') o[k] = {};
  for (const k of ['bgFx','midFx','sponsors','lpFx']) if (!Array.isArray(o[k])) o[k] = [];
  if (!o.el || typeof o.el !== 'object' || Array.isArray(o.el)) o.el = {};
  // the canvas's names for the blend modes, from before Palinopsia's twenty
  const ob = {'source-over': 'normal', 'hard-light': 'hardlight', 'color-dodge': 'dodge', 'color-burn': 'burn'};
  for (const k of ['bgBlend','imgBlend','spBlend']) if (ob[o[k]]) o[k] = ob[o[k]];
  for (const k in o.el) if (o.el[k] && ob[o.el[k].blend]) o.el[k] = Object.assign({}, o.el[k], {blend: ob[o.el[k].blend]});
  return o;
}
migrate(S);

/* ---------- random ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- glyph geometry ---------- */
const geomCache = (() => { const m = new Map(); let pts = 0; const n = g => g.cs.reduce((a, c) => a + c.length, 0);
  return {has: k => m.has(k), get: k => { const g = m.get(k); m.delete(k); m.set(k, g); return g; }, // a use makes it the newest
    set(k, g) { if (m.has(k)) pts -= n(m.get(k)); m.set(k, g); pts += n(g); for (const [o, og] of m) { if (pts <= 4e5 || m.size <= 1) break; m.delete(o); pts -= n(og); } },
    clear() { m.clear(); pts = 0; }, get size() { return m.size; }}; })();
// curves become straight steps of about FLAT units (glyphs are set at 100): smooth even on a letter a sheet high
const FLAT = .35;
const MISSING = new Set(); let missingTold = '';
function geom(fontKey, str) {
  if (str === LOGO_CH) { const l = logoOf(), t = l && logoTrace(l); if (t) return t; }
  if (fonts[fontKey]) for (const ch of str) if (ch.trim() && !fonts[fontKey].charToGlyphIndex(ch)) MISSING.add(ch); // letters this typeface does not have
  const font = fontOf(fontKey), key = (fonts[fontKey] ? fontKey : '~') + '|' + S.tracking + '|' + str;
  if (geomCache.has(key)) return geomCache.get(key); const size = 100; const cs = []; let x = 0;
  const gl = font.stringToGlyphs(str).filter(g => g.index !== 0);
  for (let i = 0; i < gl.length; i++) {
    const g = gl[i]; const cmds = g.getPath(x, 0, size).commands; let cur = null, px = 0, py = 0;
    for (const c of cmds) {
      if (c.type === 'M') { cur = [[c.x, c.y]]; cs.push(cur); px = c.x; py = c.y; }
      else if (!cur) continue;
      else if (c.type === 'L') { cur.push([c.x, c.y]); px = c.x; py = c.y; }
      else if (c.type === 'Q') { const n = clamp(Math.ceil((Math.hypot(c.x1 - px, c.y1 - py) + Math.hypot(c.x - c.x1, c.y - c.y1)) / FLAT), 4, 96); for (let s = 1; s <= n; s++) { const t = s / n, m = 1 - t; cur.push([m*m*px + 2*m*t*c.x1 + t*t*c.x, m*m*py + 2*m*t*c.y1 + t*t*c.y]); } px = c.x; py = c.y; }
      else if (c.type === 'C') { const n = clamp(Math.ceil((Math.hypot(c.x1 - px, c.y1 - py) + Math.hypot(c.x2 - c.x1, c.y2 - c.y1) + Math.hypot(c.x - c.x2, c.y - c.y2)) / FLAT), 4, 128); for (let s = 1; s <= n; s++) { const t = s / n, m = 1 - t; cur.push([m*m*m*px + 3*m*m*t*c.x1 + 3*m*t*t*c.x2 + t*t*t*c.x, m*m*m*py + 3*m*m*t*c.y1 + 3*m*t*t*c.y2 + t*t*t*c.y]); } px = c.x; py = c.y; }
    }
    let k = 0; if (i < gl.length - 1) k = font.getKerningValue(g, gl[i + 1]) * size / font.unitsPerEm;
    x += g.advanceWidth * size / font.unitsPerEm + k + S.tracking * size;
  }
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const c of cs) for (const p of c) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const w = Math.max(1, x1 - x0), h = Math.max(1, y1 - y0);
  const out = {cs: cs.map(c => c.map(p => [(p[0] - x0) / w, (p[1] - y0) / h])), aspect: cs.length ? w / h : 1, str};
  geomCache.set(key, out); return out;
}
function fillGeom(ctx, g, map) {
  ctx.beginPath();
  for (const c of g.cs) { let p = map(c[0][0], c[0][1]); ctx.moveTo(p[0], p[1]); for (let i = 1; i < c.length; i++) { p = map(c[i][0], c[i][1]); ctx.lineTo(p[0], p[1]); } ctx.closePath(); }
}
function textPath(ctx, font, str, x, y, size, tr = 0) {
  str = '' + str; const gl = font.stringToGlyphs(str).filter(g => g.index !== 0); let cx = x; const sc = size / font.unitsPerEm;
  for (let i = 0; i < gl.length; i++) {
    for (const c of gl[i].getPath(cx, y, size).commands) {
      if (c.type === 'M') ctx.moveTo(c.x, c.y); else if (c.type === 'L') ctx.lineTo(c.x, c.y);
      else if (c.type === 'Q') ctx.quadraticCurveTo(c.x1, c.y1, c.x, c.y); else if (c.type === 'C') ctx.bezierCurveTo(c.x1, c.y1, c.x2, c.y2, c.x, c.y); else if (c.type === 'Z') ctx.closePath();
    }
    cx += gl[i].advanceWidth * sc + (i < gl.length - 1 ? font.getKerningValue(gl[i], gl[i + 1]) * sc + tr * size : 0);
  }
}
const textWT = (font, str, size, tr) => { const gl = font.stringToGlyphs('' + str).filter(g => g.index !== 0); let w = 0; const sc = size / font.unitsPerEm;
  for (let i = 0; i < gl.length; i++) w += gl[i].advanceWidth * sc + (i < gl.length - 1 ? font.getKerningValue(gl[i], gl[i + 1]) * sc + tr * size : 0); return w; };
const textW = (font, str, size) => textWT(font, str, size, 0);
const capH = (font, size) => ((font.tables.os2 && font.tables.os2.sCapHeight) || font.ascender * .7) / font.unitsPerEm * size;

/* ---------- text splitting ---------- */
function prep(t) { return (S.upper ? t.toUpperCase() : t).trim(); }
// the logo, when it is at the centre, is one more word of its own (LOGO_CH), never cut or paired
function chunks(r) { if (!S.text.includes(LOGO_CH)) return chunksText(r); return [LOGO_CH, ...over({text: S.text.split(LOGO_CH).join(' ')}, () => chunksText(r))]; }
function chunksText(r) {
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
function lines() { if (!S.text.includes(LOGO_CH)) return linesText(); return [LOGO_CH, ...over({text: S.text.split(LOGO_CH).join(' ')}, linesText)]; }
function linesText() {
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
function frameGeom(W, H, mnR) {
  const textW = (f, t, z) => textWT(f, t, z, S.frameTracking || 0);
  if (S.format === 'bc-head' && S.frame !== 'off') return headGeom(W, H, mnR);
  if (S.frame === 'composed') { if (!S.comp) S.comp = {...COMP_DEF}; return compGeom(W, H, mnR); }
  const mn = mnR || Math.min(W, H), m = mn * S.margin, avail = W - 2 * m; const ff = fontOf(S.frameFont === 'same' ? S.font : S.frameFont);
  // Blank lines inside a block are kept (a gap), blank lines at its ends are not.
  const lines = b => { const l = (b || '').split('\n').map(prep); while (l.length && !l[0]) l.shift(); while (l.length && !l[l.length - 1]) l.pop(); return l; };
  // every line knows its group (the title, the facts, each block), even when two blocks share a column
  const blocks = frameBlocks();
  const brand = tagged(prep(S.brand), 'title'), sub = tagged(prep(S.sub), 'title'), date = tagged(prep(S.date), 'facts'), time = tagged(prep(S.time), 'facts'), place = tagged(prep(S.place), 'facts');
  // the address belongs to the place: right under it, a step smaller, on the same alignment (or after it, on one line)
  const addr = tagged(prep(S.addr || ''), 'facts'); if (addr) addr.sec = true; const placeAll = place && addr ? place + ', ' + addr : place || addr;
  const wOf = (arr, size) => Math.max(0, ...arr.map(t => t ? textW(ff, t, size) : 0));
  let fs = mn * .024 * S.frameSize, items, topH, botH, rail; const ROUNDS = 30;
  const desc = (t, z) => t && /[gjpqyçGJQ,;]/.test(t) ? z * .24 : 0; // how far a title with descenders reaches below its baseline
  for (let it = 0; it < ROUNDS; it++) {
    const TS = S.titleSize || 1, SS = S.subSize || 1, B = fs * 2.1 * TS, lead = fs * 1.22 * S.leading, cf = capH(ff, fs); items = []; rail = 0; topH = 0; botH = 0;
    const put = (t, x, y, size, al, rot) => { if (t) items.push({t: '' + t, k: t.k || 'title', x, y, size, al, rot, tr: S.frameTracking || 0}); };
    if (blocks.length) {
      const gap = fs * 2, ws = blocks.map(b => wOf(b, fs)); let cols;
      if (blocks.length < 3 || (ws[0] + gap + ws[1] / 2 <= avail / 2 && ws[2] + gap + ws[1] / 2 <= avail / 2)) cols = blocks.length === 1 ? [[blocks[0], 'l']] : blocks.length === 2 ? [[blocks[0], 'l'], [blocks[1], 'r']] : [[blocks[0], 'l'], [blocks[1], 'c'], [blocks[2], 'r']];
      else cols = [[blocks[0], 'l'], [[...blocks[1], '', ...blocks[2]], 'r']];
      // too wide side by side (large type): the blocks stacked in one column before any shrinking
      const widthOf = cs => cs.length === 1 ? wOf(cs[0][0], fs) : cs.reduce((w, c) => w + wOf(c[0], fs), 0) + gap * (cs.length - 1);
      if (widthOf(cols) > avail && blocks.length > 1 && S.frameSize > 2) { const st = blocks.reduce((a, b, i) => i ? [...a, '', ...b] : [...b], []); if (wOf(st, fs) <= avail) cols = [[st, 'l']]; }
      if (widthOf(cols) > avail && it < ROUNDS - 1) { fs *= .88; continue; } // (the last round always places everything)
      const n = Math.max(...cols.map(c => c[0].length)); const by = H - m - (n - 1) * lead;
      cols.forEach(([b, al]) => b.forEach((t, k) => put(t, al === 'l' ? m : al === 'r' ? W - m : W / 2, by + (n - b.length + k) * lead, fs, al)));
      botH = cf + (n - 1) * lead;
    }
    if (S.frame === 'side') {
      // rails run from the top margin down to just above the bottom blocks, their type shrunk to fit
      const len = Math.max(H * .1, H - 2 * m - (botH ? botH + fs * 1.2 : 0)), yb = m + len;
      const Bs = brand ? Math.min(B, B * len / textW(ff, brand, B)) : B, ss = sub ? Math.min(fs * SS, fs * SS * len / textW(ff, sub, fs * SS)) : fs;
      const so = Math.max(lead - capH(ff, fs), desc(brand, Bs) + fs * .3) + capH(ff, ss); // the subtitle clear of the title's descenders
      rail = (brand ? capH(ff, Bs) : 0) + (sub ? so : 0) + fs * .2;
      put(brand, m + capH(ff, Bs), yb, Bs, 'l', -1); if (sub) put(sub, m + capH(ff, Bs) + so, yb, ss, 'l', -1);
      const rt = tagged([date, time, placeAll].filter(Boolean).join('   '), 'facts'); const rs = rt ? Math.min(fs, fs * len / textW(ff, rt, fs)) : fs;
      put(rt, W - m - capH(ff, rs), m, rs, 'l', 1);
    } else {
      const right = [date, time, place, addr].filter(Boolean); const bw = brand ? textW(ff, brand, B) : 0, rw = wOf(right, fs);
      // a column of lines from a first baseline: the address a step smaller and closer to the place
      const column = (ls, x, y, al, last) => { let h = 0; ls.forEach((t, n) => { const sz = t.sec ? fs * .8 : n === ls.length - 1 && last ? fs * last : fs; if (n) h += t.sec ? lead * .82 : lead * (last ? 1.15 : 1); put(t, x, y + h, sz, al); }); return h; };
      if (!brand || bw + fs * 2 + rw <= avail) {
        // title on the left, the facts in a column on the right
        const y = m + capH(ff, B); put(brand, m, brand ? y : m + cf, brand ? B : fs, 'l'); const sd = Math.max(lead - capH(ff, fs), desc(brand, B) + fs * .3) + capH(ff, fs * SS); if (sub) put(sub, m, (brand ? y : m) + sd, fs * SS, 'l');
        const rh = column(right, W - m, m + cf, 'r');
        topH = Math.max((brand ? capH(ff, B) : 0) + (sub ? sd : 0), right.length ? cf + rh : 0);
      } else {
        // title across the top, centred, then the date on the left and place and time on the right
        const Bt = Math.min(B, B * avail / bw); let y = m + capH(ff, Bt); put(brand, W / 2, y, Bt, 'c');
        if (sub) { y += Math.max(lead * 1.15 - capH(ff, fs * .8), desc(brand, Bt) + fs * .3) + capH(ff, fs * .8 * SS); put(sub, W / 2, y, fs * .8 * SS, 'c'); }
        const rr = [place, addr, time].filter(Boolean); y += lead * 2.2; const rowTop = y;
        const rh = column(rr, W - m, y, 'r', rr[rr.length - 1] === time ? 1.35 : 0);
        if (date) put(date, m, y + rh, fs * 1.35, 'l');
        topH = rowTop - m + rh + capH(ff, fs) * .4;
      }
    }
    const zh = H - 2 * m - (S.frame === 'bands' ? topH + botH + fs * 2.4 : S.frame === 'side' ? botH + fs * 1.2 : 0);
    const need = Math.max(.14, .42 * Math.min(1, 2 / S.frameSize)); // a larger frame text leaves the main text less room
    const fits = topH + botH < (H - 2 * m) * .92; // the frame text itself on the sheet, whatever the frame
    if (fits && (zh > H * need || S.frame === 'off' || S.frame === 'overlay')) break; if (it < ROUNDS - 1) fs *= .88;
  }
  const zone = {x0: m, y0: m, x1: W - m, y1: H - m};
  if (S.frame === 'bands') { zone.y0 = m + topH + (topH ? fs * 1.6 : 0); zone.y1 = H - m - botH - (botH ? fs * 1.6 : 0); }
  if (S.frame === 'side') { zone.x0 = m + rail + fs; zone.x1 = W - m - rail - fs; zone.y1 = H - m - botH - (botH ? fs * 1.2 : 0); }
  keepZone(zone, W, H);
  return {zone, m, fs, ff, items: S.frame === 'off' ? [] : items};
}
// Bandcamp's header (975 × 180): only the title, as large as the band allows, across the top; the art below it.
// Anything smaller would be a few pixels high there.
function headGeom(W, H, mnR) {
  const mn = mnR || Math.min(W, H), m = Math.max(mn * S.margin, 8), ff = fontOf(S.frameFont === 'same' ? S.font : S.frameFont), tr = S.frameTracking || 0;
  const brand = tagged(prep(S.brand), 'title'), items = [], zone = {x0: m, y0: m, x1: W - m, y1: H - m}; let fs = (H - 2 * m) * .12;
  if (brand) { const cr = capH(ff, 1), w1 = Math.max(1e-6, textWT(ff, brand, 1, tr)), TS = S.titleSize || 1;
    const B = Math.min((W - 2 * m) / w1, (H - 2 * m) * .4 * TS / cr, ((H - 2 * m) * .75 - 6) / (cr + .42)), base = m + cr * B;
    items.push({t: '' + brand, k: 'title', x: m, y: base, size: B, al: 'l', rot: 0, tr}); fs = B / 2.1;
    zone.y0 = Math.min(H - m - (H - 2 * m) * .25, base + B * .24 + Math.max(B * .18, 6)); }
  return {zone, m, fs, ff, items};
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
const COMP_NAMES = ['Masthead', 'Title at the foot', 'Sidebar', 'Vertical title', 'Diagonal', 'Centred', 'Side by side'];
function compPool(W, H) { const a = W / H; return a > 2.5 ? [6, 0, 4] : a > 1.3 ? [0, 1, 2, 4, 5, 6] : [0, 1, 2, 3, 4, 5]; }
function variation() {
  const r = Math.random; const [W, H] = dims(); const pool = compPool(W, H); let t;
  do t = pick(r, pool); while (S.comp && S.frame === 'composed' && t === S.comp.t && pool.length > 1);
  S.comp = {t, seed: Math.floor(r() * 1e9), ratio: pick(r, [1.25, 1.333, 1.5, 1.618]), cols: pick(r, [4, 6, 12]), flip: r() < .5, center: r() < .3, dateBig: r() < .4};
  for (const k of [...TEXT_ELS, 'logo']) if (S.el && S.el[k] && (S.el[k].dx || S.el[k].dy)) setEl(k, {dx: 0, dy: 0}); // a new composition: blocks back in their places
  S.frame = 'composed'; LAY = null; dirty = true; commit(); syncUI();
  toast('Composition: ' + COMP_NAMES[t] + ', ' + S.comp.cols + ' columns');
}
// never inside out: at the worst a thin band in the middle of what is left
function keepZone(z, W, H) { if (!(z.x1 - z.x0 >= W * .05)) { const c = (z.x0 + z.x1) / 2; z.x0 = clamp(c - W * .025, 0, W * .95); z.x1 = z.x0 + W * .05; }
  if (!(z.y1 - z.y0 >= H * .05)) { const c = (z.y0 + z.y1) / 2; z.y0 = clamp(c - H * .025, 0, H * .95); z.y1 = z.y0 + H * .05; } return z; }
function compGeom(W, H, mnR) {
  const textW = (f, t, z) => textWT(f, t, z, S.frameTracking || 0);
  const c = S.comp; const mn = mnR || Math.min(W, H), m = mn * S.margin; const ff = fontOf(S.frameFont === 'same' ? S.font : S.frameFont);
  const lines = b => { const l = (b || '').split('\n').map(prep); while (l.length && !l[0]) l.shift(); while (l.length && !l[l.length - 1]) l.pop(); return l; };
  const blocks = frameBlocks();
  const brand = prep(S.brand), sub = prep(S.sub), facts = [S.date, S.time, S.place, S.addr || ''].map((t, i) => { const x = tagged(prep(t), 'facts'); if (x && i === 3) x.sec = true; if (x && i === 0) x.date = true; return x; }).filter(Boolean);
  const N = c.cols, ratio = c.ratio, A = c.flip ? 'r' : 'l', O = A === 'l' ? 'r' : 'l';
  const tw = (t, s) => t ? textW(ff, t, s) : 0, ch = s => capH(ff, s);
  let s0 = mn * .02 * S.frameSize, items, zone; const s00 = s0;
  for (let it = 0; it < 24; it++) {
    items = []; const lead = s => s * 1.22 * S.leading, gut = Math.max(s0 * 1.2, mn * .015);
    const colW = (W - 2 * m - gut * (N - 1)) / N, cx = i => m + i * (colW + gut), cr = i => cx(i) + colW;
    const span = (a, b) => A === 'l' ? [cx(a), cr(b)] : [W - cr(b), W - cx(a)]; // columns a..b counted from the dominant side
    const put = (t, x, y, s, al, rot) => { if (t) items.push({t: '' + t, k: t.k || 'title', x, y, size: s, al, rot, tr: S.frameTracking || 0}); };
    const xAt = (x0, x1, al) => al === 'l' ? x0 : al === 'r' ? x1 : (x0 + x1) / 2;
    // a stack of lines [{t, s}] in [x0, x1], from its top (down) or its bottom (up); returns its height
    const stackH = ls => ls.length ? ch(ls[0].s) + ls.slice(1).reduce((h, l) => h + lead(l.s), 0) : 0;
    const down = (ls, x0, x1, y, al) => { let b = y; ls.forEach((l, i) => { b += i ? lead(l.s) : ch(l.s); put(l.t, xAt(x0, x1, al), b, l.s, al); }); return stackH(ls); };
    const up = (ls, x0, x1, y, al) => { const h = stackH(ls); down(ls, x0, x1, y - h, al); return h; };
    const fit = (t, s, w) => Math.min(s, w / Math.max(1, tw(t, 1)));
    // the title broken into 1..n balanced lines, as large as fits the width and the height budget
    // Title size: under 100% the title is that much smaller than what fits; over, it may take more lines and a
    // taller share of the sheet, as large as its width allows
    const TS = S.titleSize || 1;
    function title(w, maxS, maxN, maxH) {
      if (TS < 1) return titleFit(w, maxS, maxN, maxH).map(l => ({t: l.t, s: l.s * TS}));
      return titleFit(w, maxS * TS, Math.max(maxN, Math.ceil(maxN * TS) + (TS > 1.2 ? 1 : 0)), maxH * TS);
    }
    function titleFit(w, maxS, maxN, maxH) {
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
    const SS = S.subSize || 1, subL = sub ? [{t: sub, s: s0 * SS}] : [];
    const dateS = s0 * (c.dateBig ? ratio * ratio : ratio);
    const factsL = facts.map(t => ({t, s: t.date ? dateS : s0 * (c.dateBig ? 1 : ratio) * (t.sec ? .8 : 1)}));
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
      let y = m + down(T, m, W - m, m, al) + tDesc(T); if (subL.length) y += lead(s0) * .3 + down(fitLines(subL, W - 2 * m), m, W - m, y + lead(s0) * .3, al);
      y += lead(s0) * 1.4; const [fx0, fx1] = c.center ? [m, W - m] : span(0, N - 1);
      y += down(fitLines(factsL, (fx1 - fx0)), fx0, fx1, y, c.center ? 'c' : O);
      const bh = blockRow(m, W - m, H - m, c.center ? 'c' : A); zone = {x0: m, y0: y + gut * 1.4, x1: W - m, y1: H - m - bh - (bh ? gut * 1.4 : 0)};
    } else if (t === 1) { // the title at the foot, blocks along the top
      const bh = blockRow(m, W - m, m + blocksH(), A);
      const T = title(W - 2 * m, s0 * ratio ** 7, 3, H * .26); let y = H - m; y -= up(T, m, W - m, y, A);
      if (subL.length) { y -= lead(s0) * .4; y -= up(fitLines(subL, W - 2 * m), m, W - m, y, A); }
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
      const Ts = TS < 1 ? TS * Math.min(fit(brand, s0 * ratio ** 5, len), (colW + gut) * 1.3 / .72) : Math.min(fit(brand, s0 * ratio ** 5 * TS, len), (colW + gut) * 1.3 / .72 * TS); const sS = sub ? Math.min(s0 * (S.subSize || 1), fit(sub, s0 * (S.subSize || 1), len)) : 0, gT = Math.max(s0 * .5, Ts * .25);
      const band = ch(Ts) + (sub ? gT + ch(sS) : 0);
      // rotated a quarter turn: reading upward on the left edge, downward on the right one; caps toward the edge
      if (A === 'l') { put(brand, m + ch(Ts), m + len, Ts, 'l', -1); if (sub) put(sub, m + ch(Ts) + gT + ch(sS), m + len, sS, 'l', -1); }
      else { put(brand, W - m - ch(Ts), m, Ts, 'l', 1); if (sub) put(sub, W - m - ch(Ts) - gT - ch(sS), m, sS, 'l', 1); }
      const zx0 = A === 'l' ? m + band + gut : m, zx1 = A === 'l' ? W - m : W - m - band - gut;
      const half = (zx1 - zx0) / 2; up(fitLines(factsL, half - gut), O === 'r' ? zx1 - half : zx0, O === 'r' ? zx1 : zx0 + half, H - m, O);
      const k = blocks.length, bx0 = A === 'l' ? zx0 : zx1 - half, bw = (half - gut * k) / k; let hb = 0;
      if (k && bw >= s0 * 7 && blocks.every(b => b.every(t => tw(t, s0) <= bw * 1.6))) blocks.forEach((b, i) => { const bx = bx0 + i * (bw + gut); up(fitLines(blockL(b), bw), bx, bx + bw, H - m, 'l'); });
      else if (k) hb = blockStack(bx0, bx0 + Math.max(half - gut, s0), H - m, 'l'); // too narrow side by side: one above the other
      zone = {x0: zx0, y0: m, x1: zx1, y1: H - m - Math.max(bh, hb) - gut * 1.4};
    } else if (t === 4) { // diagonal: the title high on one side, the facts low on the other
      const [tx0, tx1] = span(0, Math.max(0, Math.ceil(N * .67) - 1)); const T = title(tx1 - tx0, s0 * ratio ** 7, 3, H * .26);
      let y = m + down(T, tx0, tx1, m, A) + tDesc(T); if (subL.length) y += lead(s0) * .3 + down(fitLines(subL, tx1 - tx0), tx0, tx1, y + lead(s0) * .3, A);
      const [fx0, fx1] = span(Math.floor(N / 2), N - 1); const fh = up(fitLines(factsL.map(l => l.t.date ? {t: l.t, s: s0 * ratio * ratio} : l), fx1 - fx0), fx0, fx1, H - m, O);
      const [bx0, bx1] = span(0, Math.floor(N / 2) - 1); const bh = blockStack(bx0, bx1, H - m, A);
      const [zx0, zx1] = span(N > 4 ? 1 : 0, N - 1); zone = {x0: zx0, y0: y + gut * 1.4, x1: zx1, y1: H - m - Math.max(fh, bh) - gut * 1.4};
    } else if (t === 5) { // centred: one axis down the middle
      const T = title(W - 2 * m, s0 * ratio ** 6, 2, H * .18); let y = m + down(T, m, W - m, m, 'c') + tDesc(T);
      if (subL.length) y += lead(s0) * .3 + down(fitLines(subL, W - 2 * m), m, W - m, y + lead(s0) * .3, 'c');
      if (facts.length) { y += lead(s0) * 1.2; y += down(fitLines([{t: tagged(facts.map((t, i) => (t.sec ? ', ' : i ? '   /   ' : '') + t).join(''), 'facts'), s: s0 * ratio}], W - 2 * m), m, W - m, y, 'c'); }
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
    const big = Math.min(1, 2 / S.frameSize); // a larger frame text leaves the main text less room
    if (!clash && zone.y1 - zone.y0 > H * Math.max(.12, .3 * big) && zone.x1 - zone.x0 > W * Math.max(.2, .35 * big)) break;
    if (it >= 23 || (!clash && s0 * .88 < s00 * .45)) break; // readable rather than a larger main text
    s0 *= .88;
  }
  keepZone(zone, W, H);
  return {zone, m, fs: s0, ff, items};
}
// The rectangle a frame text item covers (its cap height above the baseline, a little below it).
function itemBox(it, ff) {
  const w = textWT(ff, it.t, it.size, it.tr || 0), h = capH(ff, it.size), d = it.size * .22;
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
// The caption: under the code (centred, or flush to one side), over it, or beside it, half way up. Auto puts it
// under the code, flush to the side the code sits on, so it lines up with the margin.
function qrCap(x, y, v, n, cap, capS, ff, W) {
  if (!cap) return null; const q = v / n * 4, w = textW(ff, cap, capS), ch = capH(ff, capS), g = capS * .45; let pos = S.qrCapPos || 'auto';
  if (pos === 'auto') pos = x + v / 2 > W / 2 ? 'br' : 'bl';
  let bx, base;
  if (pos === 'left' || pos === 'right') { bx = pos === 'left' ? x - q - g - w : x + v + q + g; base = y + v / 2 + ch / 2; }
  else { const above = pos[0] === 't'; base = above ? y - q - g - capS * .22 : y + v + q + g + ch; const al = pos[1];
    bx = al === 'c' ? x + v / 2 - w / 2 : al === 'r' ? x + v - w : x; }
  return {x: bx, y: base, s: capS, box: [bx, base - ch, bx + w, base + capS * .22]};
}
// The main text's area gives way to f (a box): cut on the side that keeps the most of it.
function giveWay(Z, f, g) { const a = z => z.x1 > z.x0 && z.y1 > z.y0 ? (z.x1 - z.x0) * (z.y1 - z.y0) : 0;
  const cuts = [{...Z, y1: Math.min(Z.y1, f[1] - g)}, {...Z, y0: Math.max(Z.y0, f[3] + g)}, {...Z, x1: Math.min(Z.x1, f[0] - g)}, {...Z, x0: Math.max(Z.x0, f[2] + g)}];
  const kept = cuts.reduce((b, z) => a(z) > a(b) ? z : b); if (a(kept) > 0) Object.assign(Z, kept); }
function qrPlace(F, W, H, mnR, extra) {
  const url = (S.qrUrl || '').trim(); if (!url || !window.PQR) return null; const M = qrMatrix(url); if (!M) return null;
  const mn = mnR || Math.min(W, H), m = F.m; let vs = mn * .12 * S.qrSize; const cap = prep(S.qrCaption || ''), capS = F.fs * .9 * (S.qrCapSize || 1);
  const ff = F.ff;
  const obstacles = [...(S.frame === 'off' ? [] : F.items).map(i => itemBox(i, ff)), ...(extra || [])];
  // what the code takes: itself, its quiet zone and its caption
  const foot = (x, y, v) => { const q = v / M.n * 4, c = qrCap(x, y, v, M.n, cap, capS, ff, W), b = [x - q, y - q, x + v + q, y + v + q]; return c ? union(b, c.box) : b; };
  const make = (x, y, v) => ({x, y, v, n: M.n, cap, capS, c: qrCap(x, y, v, M.n, cap, capS, ff, W)});
  const inside = (f, x0, y0, x1, y1) => f[0] >= x0 - 1 && f[1] >= y0 - 1 && f[2] <= x1 + 1 && f[3] <= y1 + 1;
  // placed by hand: qrX, qrY are the code's centre, a share of the sheet (HS: the whole sheet's height)
  if (S.qrSpot === 'custom') { const HS = H + (F.res || 0); const q = vs / M.n * 4; return make(clamp(S.qrX * W - vs / 2, q, W - vs - q), clamp(S.qrY * HS - vs / 2, q, HS - vs - q), vs); }
  const corners = {br: [W - m, H - m, 0], bl: [m, H - m, .18], tr: [W - m, m, .3], tl: [m, m, .42]};
  const want = S.qrSpot === 'auto' ? Object.keys(corners) : [S.qrSpot];
  const Z = F.zone, zr = [Z.x0, Z.y0, Z.x1, Z.y1];
  for (let tries = 0; tries < 4; tries++, vs *= .85) {
    let best = null; const step = vs / 5;
    const xs = [], ys = []; for (let x = m; x <= W - m - vs + .1; x += step) xs.push(x); xs.push(W - m - vs);
    for (let y = m; y <= H - m - vs + .1; y += step) ys.push(y); ys.push(H - m - vs);
    for (const x of xs) for (const y of ys) {
      const f = foot(x, y, vs); if (obstacles.some(o => overlap(o, f) > 0)) continue;
      const c = qrCap(x, y, vs, M.n, cap, capS, ff, W); if (c && !inside(c.box, m, m, W - m, H - m)) continue; // the caption stays inside the margins
      const zo = overlap(zr, f) / (vs * vs);
      for (const k of want) { const [ax, ay, pen] = corners[k]; const dx = (ax > W / 2 ? ax - f[2] : f[0] - ax) / W, dy = (ay > H / 2 ? ay - f[3] : f[1] - ay) / H;
        const sc = zo * 4 + Math.hypot(Math.max(0, dx), Math.max(0, dy)) * 3 + pen; if (!best || sc < best.sc) best = {sc, x, y, zo}; }
    }
    if (best && (best.zo === 0 || tries === 3 || S.frame === 'off' || S.frame === 'overlay')) { // (no frame: the area covers the sheet, shrinking cannot help)
      if (best.zo > 0) { // the main text's area gives way: from below or from above, whichever keeps more of it
        giveWay(Z, foot(best.x, best.y, vs), F.fs);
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
  if (Q.c && ctx.editText) ctx.textItem({t: Q.cap, x: Q.c.x, y: Q.c.y, size: Q.c.s, al: 'l', tr: 0}, LAY.F.ff, infoCol());
  else if (Q.c) { ctx.fillStyle = infoCol(); ctx.beginPath(); textPath(ctx, LAY.F.ff, Q.cap, Q.c.x, Q.c.y, Q.c.s); ctx.fill(); }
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
// Bandcamp: the page's column (about 1000 px, centred) covers the middle of the background; its sides carry the picture
const BC_COL = 1040;
// S without what a format cannot show (restored after): words for the background, small things for the header
// S with some values changed while fn runs (restored after)
function over(set, fn) { const keep = {}; for (const k in set) { keep[k] = S[k]; S[k] = set[k]; } try { return fn(); } finally { Object.assign(S, keep); } }
function bare(fn, extra) { return over({spoOn: false, qrUrl: '', cropMarks: false, ...(extra || {})}, fn); }
const BG_BARE = {frame: 'off', lpTitle: false, logoMark: false};
function layout(W, H) {
  const set = {}; if (outOn()) set.margin = outGeom(W, H).margin;
  const l = logoOf(); if (l && S.logoCenter !== 'off' && logoTrace(l)) { set.text = S.logoCenter === 'only' || !S.showText ? LOGO_CH : LOGO_CH + ' ' + S.text; set.showText = true; }
  const out = Object.keys(set).length ? over(set, () => layoutFmt(W, H)) : layoutFmt(W, H);
  const ms = [...MISSING].join(''); MISSING.clear(); if (ms && ms !== missingTold) { missingTold = ms; toast('Not in this typeface, so left out: ' + ms.slice(0, 24) + '. Another typeface may have them.'); }
  return out;
}
function layoutFmt(W, H) {
  if (S.format === 'bc-head') return bare(() => layoutCore(W, H));
  if (S.format !== 'bc-bg') return layoutCore(W, H);
  // the background: one composition on each side, its own seed for each, the middle left to the ground
  const sw = Math.round((W - BC_COL) / 2), seed = S.seed;
  const sides = [0, 1].map(i => bare(() => { layoutCore(sw, H); return LAY; }, {...BG_BARE, seed: seed + i * 7919}));
  bare(() => layoutCore(W, H), BG_BARE); LAY.sides = sides; LAY.sw = sw; return LAY;
}
function layoutCore(W, H) {
  const r = rng(S.seed); const mn = Math.min(W, H);
  // the sponsors' line first: the rest of the poster is laid out above it
  // moved up or down by more than its own band, the line gives that band back to the rest
  const SP = sponsorsGeom(W, H, mn), spE = E('sponsors'), spMoved = SP && Math.abs((+spE.dy || 0) * H) >= SP.reserve, Hf = SP && !spMoved ? H - SP.reserve : H; const F = frameGeom(W, Hf, mn); F.res = H - Hf;
  const LG = logoPlace(F, W, Hf, mn, SP ? [SP.box] : []); // before the offsets: beside the title it moves the title
  for (const it of F.items) { const e = E(it.k), dx = +e.dx || 0, dy = +e.dy || 0; if (dx || dy) { it.x += dx * W; it.y += dy * H; } }
  if (SP) moveSponsors(SP, (+spE.dx || 0) * W, (+spE.dy || 0) * H);
  if (LG) { const e = E('logo'), t = LG.attached ? E('title') : EL_DEF; LG.x += ((+e.dx || 0) + (+t.dx || 0)) * W; LG.y += ((+e.dy || 0) + (+t.dy || 0)) * H; }
  const QR = qrPlace(F, W, Hf, mn, [...(SP ? [SP.box] : []), ...(LG ? [[LG.x, LG.y, LG.x + LG.w, LG.y + LG.h]] : [])]); const Z = F.zone; const zw = Z.x1 - Z.x0, zh = Z.y1 - Z.y0;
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
    L.forEach((s, i) => { const t = wts[i] / ws * R * .92; cells.push({orbit: true, c, ro, t: Math.max(t * .3, t - Math.min(gap, t * .5)), g: geom(S.font, s), col: colr(), a0: r() * TAU, dir: i % 2 ? -1 : 1}); ro -= t; });
  } else {
    const ch = chunks(r);
    ch.forEach((s, i) => { const g = geom(S.font, s); let h = mn * (.07 + r() * r() * .32) * (1 - S.pad * 1.4); let w = h * Math.min(g.aspect, 6); const sx = Math.exp((r() - .5) * 2.4 * S.stretch); w *= sx; h /= Math.sqrt(sx); const rot = (r() - .5) * S.jitter * 2.4;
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
  LAY = {W, H, F, Z, cells, shapes, area: A, img, qr: QR, sp: SP, logo: LG};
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
function defaults(id) { return Object.assign(baseDefaults(id), (DATA.strong || {})[id] || {}); }
function baseDefaults(id) { const o = {}; for (const i of knobs(id)) o[i.NAME] = i.DEFAULT !== undefined ? i.DEFAULT : i.TYPE === 'color' ? [1, 1, 1, 1] : i.TYPE === 'bool' || i.TYPE === 'event' ? false : i.TYPE === 'point2D' ? [.5, .5] : i.TYPE === 'long' ? (i.VALUES || [0])[0] : i.MIN !== undefined ? i.MIN : 0; return o; }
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
  const c = slot === 'bg' ? {c1: hexA(S.bg), c2: hexA(BASECOL ? BASECOL[1] : S.a2), c3: hexA(BASECOL ? BASECOL[0] : S.a1), ground: hexA(BASECOL ? BASECOL[0] : S.a1)} : {c1: hexA(S.ink), c2: hexA(S.a2), c3: hexA(S.a1), ground: hexA(S.bg)};
  return [{key: slot + ':tone', source: DATA.tone.source, values: Object.assign({mode: mode === 'duotone' ? 1 : 0, steps: +S[slot + 'Steps']}, c)}];
}
function fxSteps(slot) {
  // an effect switched off is skipped; the others keep their keys (a feedback effect keeps its memory)
  return S[slot + 'Fx'].map((f, n) => [f, n]).filter(([f]) => SH[f.id] && !f.off).map(([f, n]) => ({key: slot + ':fx' + n, source: SH[f.id].source, values: uniforms(slot + ':fx' + n, f.id, Object.assign(defaults(f.id), f.v || {}))}));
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
const shTime = () => S.animate ? (performance.now() - t0) / 1000 * S.shSpeed : S.still * loopLen() * S.shSpeed;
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
  if (!tot) return {straight: 0, diagonal: 0, round: 0, texture: 0};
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
let imgPalLast = null;
function imagePalette(cols, r) {
  // colours: a ground, the ink as far from it as can be read, two accents among the most saturated that still show
  // on it. The ground changes its way at each press: one of the largest areas, the lightest, the most vivid, the
  // darkest, any colour of the image, or a pale or deep tint of one of its vivid colours; never the last one twice.
  const many = cols.filter(c => c.w > .015), pool = many.length ? many : cols, bigs = pool.slice(0, Math.min(3, pool.length));
  const vivid = [...pool].sort((a, b) => b.chroma * Math.sqrt(b.w) - a.chroma * Math.sqrt(a.w));
  const tint = (c, L) => { const lab = [L, c.lab[1] * (L > .5 ? .45 : .8), c.lab[2] * (L > .5 ? .45 : .8)], hex = okl.hex(lab); return {lab, hex, w: 0, L, chroma: Math.hypot(lab[1], lab[2])}; };
  const ways = [() => pick(r, bigs), () => [...pool].sort((a, b) => b.L - a.L)[0], () => vivid[0], () => [...pool].sort((a, b) => a.L - b.L)[0], () => pick(r, pool),
    () => tint(pick(r, vivid.slice(0, 3)), .93), () => tint(pick(r, vivid.slice(0, 3)), .24), () => vivid[Math.min(1, vivid.length - 1)]];
  let ground = null; for (let k = 0; k < 12 && (!ground || ground.hex === imgPalLast); k++) ground = ways[Math.floor(r() * ways.length)]();
  imgPalLast = ground.hex;
  let ink = [...cols].sort((a, b) => contrastOf(b.hex, ground.hex) - contrastOf(a.hex, ground.hex))[0], inkHex = ink.hex;
  if (contrastOf(inkHex, ground.hex) < 4.5) { const L = ground.L > .6 ? .16 : .96; inkHex = okl.hex([L, ink.lab[1] * .4, ink.lab[2] * .4]); if (contrastOf(inkHex, ground.hex) < 4.5) inkHex = ground.L > .6 ? '#000000' : '#ffffff'; }
  const rest = cols.filter(c => c !== ground && c.hex !== inkHex && contrastOf(c.hex, inkHex) > 1.25 && contrastOf(c.hex, ground.hex) > 1.6).sort((a, b) => b.chroma * Math.sqrt(b.w) - a.chroma * Math.sqrt(a.w));
  const take = () => { if (!rest.length) return null; const i = Math.min(rest.length - 1, Math.floor(r() * Math.min(3, rest.length))); return rest.splice(i, 1)[0].hex; };
  const shade = d => okl.hex([clamp(ground.L + d, .05, .97), ground.lab[1] * 1.2, ground.lab[2] * 1.2]);
  const a1 = take() || shade(ground.L > .5 ? -.25 : .25), a2 = take() || shade(ground.L > .5 ? -.45 : .45);
  Object.assign(S, {bg: ground.hex, ink: inkHex, a1, a2, palette: ''});
}
// The Colour section's button: only the palette, a new arrangement of the image's colours at each press.
function paletteFromImage() {
  if (!IMG.has) return; const cols = readImage().colours; if (!cols.length) { toast('No colours could be read from this image.'); return; }
  imagePalette(cols, Math.random); commit(); syncUI(); toast('Palette from your image: ' + cols.length + (cols.length === 1 ? ' colour.' : ' colours.') + ' Press again for another arrangement.');
}
function posterFromImage() {
  if (!IMG.has) return; const R = readImage(), r = Math.random, cols = R.colours, sh = R.shape;
  if (!cols.length) { toast('No colours could be read from this image.'); return; }
  imagePalette(cols, r);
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
  if (S.showText && S.midPic === 'image') { S.imgAlpha = pick(r, [.35, .5, .65]); S.imgBlend = pick(r, ['multiply', 'luminosity', 'normal', 'multiply']); } else S.imgAlpha = 1;
  S.seed = Math.floor(r() * 1e9); LAY = null; dirty = true; commit(); syncUI();
  const top = Math.max(st, dg, rd); const shapeWord = top < .15 ? (tx > .5 ? 'textured' : 'mixed') : top === rd ? 'round' : top === st ? 'straight' : 'diagonal';
  toast('From your image: ' + cols.length + (cols.length === 1 ? ' colour, ' : ' colours, ') + shapeWord + ' shapes, ' + (T ? 'lettering found (' + FONTNAMES[T.font] + ')' : 'no lettering found (' + FONTNAMES[S.font] + ')') + '.');
}

/* ---------- drawing ---------- */
const layers = {};
function layer(n, w, h) { let c = layers[n]; if (!c) { c = layers[n] = document.createElement('canvas'); } if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); if (x.reset) x.reset(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, w, h); return [c, x]; }
/* ---------- grain ---------- */
// Six kinds, each a 512 px tile made once (per colour where it takes one), laid over the sheet in its own way:
//   film: fine grey grain (overlay); colour: grain in red, green and blue (overlay); riso: clumped specks in the ink and
//   white flecks where the drum missed (multiply, screen); paper: mottling and fibres (multiply); photocopy: toner
//   specks and dark clumps (multiply); dust: white and dark specks and a few hairs (on top).
const GRAINS = [['film', 'Film'], ['colour', 'Colour noise'], ['riso', 'Riso'], ['paper', 'Paper'], ['copy', 'Photocopy'], ['dust', 'Dust and hairs']];
// The grain is made over the whole sheet (no tile, so nothing repeats), at its own resolution: one grain pixel is
// (sheet's shorter side / 1400) x size poster pixels, so the preview and the export show the same grain. It is made
// once per kind, roughness, size, colour and sheet; when it moves, three different draws take turns.
const grainCache = new Map(); let GTAB = null;
function grainSheet(type, rough, col, gw, gh, v) {
  const key = [type, rough, col || '', gw, gh, v, S.seed % 1000].join('|'); if (grainCache.has(key)) return grainCache.get(key);
  if (grainCache.size > 4) grainCache.delete(grainCache.keys().next().value);
  const c = document.createElement('canvas'); c.width = gw; c.height = gh; const x = c.getContext('2d'), d = x.createImageData(gw, gh), D = d.data;
  const seed = 9 + type.length * 31 + v * 977 + (S.seed % 1000), r = rng(seed);
  // about gaussian, fast: a table of normal values read by a cheap generator (a sheet holds millions of pixels)
  if (!GTAB) { const t = rng(4242); GTAB = new Float32Array(65536); for (let i = 0; i < 65536; i++) GTAB[i] = (t() + t() + t() + t() - 2) / 1.15; }
  let st = seed >>> 0; const g = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return GTAB[st >>> 16]; };
  // value noise with cells of `cell` grain pixels (lattice computed once, then interpolated)
  const noise = (cell, sd) => { const nx = Math.ceil(gw / cell) + 2, ny = Math.ceil(gh / cell) + 2, rr = rng(seed + sd), L = new Float32Array(nx * ny); for (let i = 0; i < L.length; i++) L[i] = rr();
    return (px, py) => { const fx = px / cell, fy = py / cell, ix = fx | 0, iy = fy | 0, tx = fx - ix, ty = fy - iy, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), o = iy * nx + ix;
      return (L[o] * (1 - sx) + L[o + 1] * sx) * (1 - sy) + (L[o + nx] * (1 - sx) + L[o + nx + 1] * sx) * sy; }; };
  const k = .5 + rough, [cr, cg, cb] = col ? hex3(col).map(q => q * 255) : [0, 0, 0];
  if (type === 'film' || type === 'colour') {
    const clump = noise(3, 1); // film grain clusters a little
    for (let y = 0, i = 0; y < gh; y++) for (let xx = 0; xx < gw; xx++, i += 4) { const m = .7 + clump(xx, y) * .6;
      if (type === 'film') { const q = 128 + g() * 46 * k * m; D[i] = D[i + 1] = D[i + 2] = q; } else { D[i] = 128 + g() * 72 * k * m; D[i + 1] = 128 + g() * 72 * k * m; D[i + 2] = 128 + g() * 72 * k * m; } D[i + 3] = 255; }
  } else if (type === 'paper') {
    const n1 = noise(90, 3), n2 = noise(24, 4), n3 = noise(6, 5);
    for (let y = 0, i = 0; y < gh; y++) for (let xx = 0; xx < gw; xx++, i += 4) { const q = 255 - (n1(xx, y) * 22 + n2(xx, y) * 14 + n3(xx, y) * 10 + r() * 8) * k; D[i] = q; D[i + 1] = q * .985; D[i + 2] = q * .96; D[i + 3] = 255; }
  } else {
    const n1 = noise(type === 'riso' ? 7 : 5, 7), n2 = noise(3, 8);
    for (let y = 0, i = 0; y < gh; y++) for (let xx = 0; xx < gw; xx++, i += 4) { const q = n1(xx, y) * .7 + n2(xx, y) * .3; let a = 0, w = 0;
      if (type === 'riso') { a = clamp((q - .74 + rough * .08) * 9, 0, 1) * .9; if (r() < .006 * k) a = .7; w = clamp((.2 - q) * 8, 0, 1) * .55; }
      else if (type === 'copy') { a = clamp((q - .78 + rough * .08) * 10, 0, 1); if (r() < .012 * k) a = 1; }
      else { if (r() < .004 * k) w = 1; if (r() < .003 * k) a = .9; }
      if (type === 'dust') { D[i] = D[i + 1] = D[i + 2] = w ? 255 : 20; D[i + 3] = (w || a) * 255; }
      else { D[i] = cr; D[i + 1] = cg; D[i + 2] = cb; D[i + 3] = a * 255; if (w) { D[i] = D[i + 1] = D[i + 2] = 255; D[i + 3] = w * 255; } } }
  }
  x.putImageData(d, 0, 0);
  if (type === 'paper') { // fibres
    x.lineCap = 'round'; for (let f = 0, n = gw * gh / 1800; f < n; f++) { x.strokeStyle = r() < .6 ? 'rgba(90,80,60,' + (.06 + r() * .08 * k) + ')' : 'rgba(255,255,255,.25)'; x.lineWidth = .5 + r() * .7; x.beginPath();
      let px = r() * gw, py = r() * gh, a = r() * TAU; x.moveTo(px, py); for (let s2 = 0; s2 < 5; s2++) { a += (r() - .5) * .8; px += Math.cos(a) * 3; py += Math.sin(a) * 3; x.lineTo(px, py); } x.stroke(); } }
  if (type === 'dust') { x.lineCap = 'round'; for (let h = 0, n = (gw * gh / 60000) * (1 + rough * 1.5); h < n; h++) { x.strokeStyle = r() < .5 ? '#ffffffcc' : '#141414bb'; x.lineWidth = .6 + r(); x.beginPath();
      let px = r() * gw, py = r() * gh, a = r() * TAU; x.moveTo(px, py); for (let s2 = 0, L = 8 + r() * 20; s2 < L; s2++) { a += (r() - .5) * .7; px += Math.cos(a) * 5; py += Math.sin(a) * 5; x.lineTo(px, py); } x.stroke(); } }
  grainCache.set(key, c); return c;
}
// the mode and opacity of the grain's first pass (g = S.grain, at most 1 here); past 1 a second pass takes what is left
function grainMode(g = S.grain) { const t = S.grainType || 'film'; return t === 'film' || t === 'colour' ? ['overlay', clamp(g * .8, 0, 1)] : t === 'paper' ? ['multiply', clamp(g, 0, 1)] : ['source-over', clamp(g, 0, 1)]; }
function drawGrain(ctx, W, H, mn) {
  if (!(S.grain > 0)) return; const type = S.grainType || 'film', rough = Math.round((S.grainRough ?? .5) * 4) / 4;
  const s = Math.max(Math.max(.25, mn / 1400) * (S.grainSize || 1), W / 2600, H / 2600), gw = Math.max(16, Math.min(2600, Math.round(W / s))), gh = Math.max(16, Math.min(2600, Math.round(H / s)));
  const v = S.animate && S.grainMove !== false ? Math.floor((PH / TAU) * 36) % 3 : 0;
  const col = type === 'riso' ? S.ink : type === 'copy' ? '#141414' : '';
  const sheet = grainSheet(type, rough, col, gw, gh, v);
  ctx.save(); ctx.imageSmoothingEnabled = type === 'film' || type === 'colour' || type === 'paper';
  const only = ROPT && ROPT.only, gm = grainMode(Math.min(1, S.grain)); ctx.globalCompositeOperation = only ? 'source-over' : gm[0]; ctx.globalAlpha = only ? 1 : gm[1];
  if (only !== 'grain2') ctx.drawImage(sheet, 0, 0, W, H);
  if (S.grain > 1 && (!only || only === 'grain2')) { if (!only) ctx.globalAlpha = grainMode(S.grain - 1)[1]; ctx.drawImage(grainSheet(type, rough, col, gw, gh, (v + 1) % 3), 0, 0, W, H); } // the second pass, another draw
  ctx.restore();
}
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
// opt (the layered exports): only, one layer of LAYERS drawn alone on a clear sheet, its blend mode and opacity
// left to the file; P, the pictures already made; vec, the target records vectors (SVG): letters drawn as paths.
const LAYERS = [['ground', 'Ground'], ['bg', 'Background picture'], ['logoTex', 'Logo texture'], ['shapesB', 'Shapes'], ['mid', 'Middle picture'], ['blanks', 'Blank cells'], ['misreg', 'Misregistration'],
  ['letters', 'Centre text'], ['lines', 'Cell outlines'], ['shapesO', 'Shapes over the text'], ['title', 'Title'], ['facts', 'Date, time, place'], ['blockA', 'Block 1'], ['blockB', 'Block 2'], ['blockC', 'Block 3'], ['blockD', 'Block 4'], ['blockE', 'Block 5'], ['blockF', 'Block 6'],
  ['sponsors', 'Sponsors'], ['logo', 'Logo'], ['outline', 'Outlines'], ['crop', 'Crop marks'], ['grain', 'Grain'], ['grain2', 'Grain, second pass'], ['qr', 'QR code']];
let ROPT = null;
function render(ctx, k, W, H, opt) {
  const top = !(opt && opt.side);
  if (top && reactOn()) { const R = reactState(); if (R) return renderReact(R, ctx, k, W, H, opt); }
  if (top && LAY && LAY._seed !== undefined && LAY._seed !== S.seed) layout(W, H); // a layout cut by an attack, back to the poster's own
  renderBase(ctx, k, W, H, opt);
}
function renderBase(ctx, k, W, H, opt) {
  if (S.format === 'bc-bg' && LAY && LAY.sides && !(opt && opt.side)) return renderSides(ctx, k, W, H, opt);
  ROPT = opt || null; try { renderParts(ctx, k, W, H, opt); } finally { ROPT = null; }
}
// the poster as the sound has it at this moment: settings moved for one drawing, the cells moved, trails left
function renderReact(R, ctx, k, W, H, opt) {
  const keep = PH, base = S.seed; BASECOL = [S.a1, S.a2]; R.rx.ctr = [W / 2, H / 2]; over(R.set, () => {
    if (LAY && (LAY._seed === undefined ? base : LAY._seed) !== S.seed) { layout(W, H); LAY._seed = S.seed; }
    RX = R.rx; try { renderBase(ctx, k, W, H, opt); } finally { RX = null; PH = keep; BASECOL = null; } });
  if (!(opt && (opt.only || opt.vec)) && !ctx.isRecorder) { RX = R.rx; try { trailsOn(ctx); } finally { RX = null; } }
}
// Bandcamp's background: the ground everywhere, a composition on each side (the background picture running on
// across both), the grain over the whole sheet.
function renderSides(ctx, k, W, H, opt) {
  const only = opt && opt.only, want = key => !only || only === key, main = LAY, sw = main.sw, seed = S.seed, mn = Math.min(W, H);
  const P = opt && opt.P ? opt.P : bare(() => renderPictures(k, W, H), BG_BARE);
  ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (want('ground')) { ctx.fillStyle = S.bg; ctx.fillRect(0, 0, W, H); }
  main.sides.forEach((L, i) => { const x0 = i ? W - sw : 0;
    // the middle picture: the part of the sheet's picture under this side's area, so it keeps its proportions
    let mid = null; const A = L.img && L.img.A;
    if (P.mid && A) { const M = P.mid, sx = (x0 + A.x0 - M.x) / M.w * M.c.width, sy = (A.y0 - M.y) / M.h * M.c.height, sW = (A.x1 - A.x0) / M.w * M.c.width, sH = (A.y1 - A.y0) / M.h * M.c.height;
      const [mc, mx] = layer('bcMid' + i, Math.max(1, Math.round(sW)), Math.max(1, Math.round(sH))); mx.drawImage(M.c, sx, sy, sW, sH, 0, 0, mc.width, mc.height); mid = {c: mc, x: A.x0, y: A.y0, w: A.x1 - A.x0, h: A.y1 - A.y0}; }
    const Ps = {bg: P.bg && {...P.bg, x: P.bg.x - x0}, mid}, o = {...(opt || {}), P: Ps, side: true, noGrain: true, noLetters: true, sheet: {x0, W, H}}, sideSet = {...BG_BARE, seed: seed + i * 7919};
    if (ctx.isRecorder) { // the SVG: each side written into the file at its place, its vectors kept
      ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, sw, H); ctx.clip(); ctx.base = [1, 0, 0, 1, x0, 0];
      LAY = L; try { bare(() => render(ctx, k, sw, H, o), sideSet); } finally { LAY = main; ctx.base = null; ctx.restore(); }
      return; }
    const [c, x] = layer('bcSide' + i, Math.round(sw * k), Math.round(H * k));
    LAY = L; try { bare(() => render(x, k, sw, H, o), sideSet); } finally { LAY = main; }
    ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(c, x0, 0, sw, H); });
  ctx.setTransform(k, 0, 0, k, 0, 0); ROPT = opt || null; try { if (want('grain') || only === 'grain2') drawGrain(ctx, W, H, mn); } finally { ROPT = null; }
}
function renderParts(ctx, k, W, H, opt) {
  // noLetters (Bandcamp's background): the cells and their pictures without the words
  const pw = Math.round(W * k), phh = Math.round(H * k), mn = Math.min(W, H), only = opt && opt.only, want = key => (!only || only === key) && !(opt && opt.noLetters && (key === 'letters' || key === 'misreg'));
  const P = opt && opt.P ? opt.P : renderPictures(k, W, H); const pic = n => n === 'bg' ? P.bg : n === 'mid' ? P.mid : null;
  const drawPic = (x, p) => x.drawImage(p.c, p.x, p.y, p.w, p.h);
  ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = S.bg; if (want('ground')) ctx.fillRect(0, 0, W, H);
  if (want('bg') && P.bg && S.bgArea !== 'off') composite(ctx, k, S.bgBlend, S.bgAlpha, 'bg', x => {
    if (S.bgArea === 'band') { const Z = LAY.Z; x.beginPath(); if (W >= H) { const bw = W * S.bandSize; x.rect(W / 2 - bw / 2, 0, bw, H); } else { const bh = H * S.bandSize; const cy = (Z.y0 + Z.y1) / 2; x.rect(0, cy - bh / 2, W, bh); } x.clip(); }
    drawPic(x, P.bg); });
  if (want('outline') && outUnder()) { drawOutline(ctx, W, H); ctx.setTransform(k, 0, 0, k, 0, 0); }
  if (want('logoTex') && S.logoTex !== 'off' && logoOf() && logoTrace(logoOf())) composite(ctx, k, 'normal', S.logoTexAlpha, 'logoTex', x => { if (opt && opt.sheet) { x.save(); x.translate(-opt.sheet.x0, 0); drawLogoTex(x, opt.sheet.W, opt.sheet.H); x.restore(); } else drawLogoTex(x, W, H); });
  let shp = null;
  const vecShapes = opt && opt.vec && !pic(S.fillShapes);
  if (S.spKind !== 'none' && S.spCount && want(S.spLayer === 'behind' ? 'shapesB' : 'shapesO') && vecShapes) shp = 'vec';
  else if (S.spKind !== 'none' && S.spCount && want(S.spLayer === 'behind' ? 'shapesB' : 'shapesO')) { const [c, x] = layer('shapes', pw, phh); x.setTransform(k, 0, 0, k, 0, 0); drawShapes(x, mn, W, H); const fp = pic(S.fillShapes); if (fp) { x.globalCompositeOperation = 'source-in'; drawPic(x, fp); } shp = c; }
  const putShapes = () => { if (shp === 'vec') composite(ctx, k, S.spBlend, S.spAlpha, 'sp', x => drawShapes(x, mn, W, H)); else if (shp) composite(ctx, k, S.spBlend, S.spAlpha, 'sp', x => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(shp, 0, 0); }); };
  if (S.spLayer === 'behind') putShapes();
  if (P.mid && want('mid')) { const A = LAY.img.A, aw = A.x1 - A.x0, ah = A.y1 - A.y0; const ic = P.mid.c;
    composite(ctx, k, S.imgBlend, S.imgAlpha, 'img', x => { if (RX && RX.blur > 0) x.filter = 'blur(' + (RX.blur * mn * k).toFixed(2) + 'px)';
      if (S.imgLayout !== 'cut') x.drawImage(ic, A.x0, A.y0, aw, ah);
      else for (const c of LAY.img.cells) { const q = c.q.map(p => disp(p, mn)); x.save(); quadPath(x, q); x.clip(); x.drawImage(ic, A.x0 + (c.dx * S.imgShift * .5 + S.motion * .02 * Math.sin(PH + c.p)) * aw, A.y0 + c.dy * S.imgShift * .5 * ah, aw, ah); x.restore(); } x.filter = 'none'; }); }
  const maps = LAY.cells.map((c, i) => ({c, m: reactMap(cellMap(c, mn), c, i, mn, W)}));
  if (want('blanks')) for (const {c, m} of maps) if (c.fill) drawBlank(ctx, c, m.q, mn, pic(S.fillCells), W, H);
  // letters straight onto a vector target when nothing has to work on them as a picture
  const sw = S.strokeW * mn * .0018, vecLetters = opt && opt.vec && !lpOn() && !pic(S.fillLetters);
  const letterPaths = x => { for (const {c, m} of maps) { if (!c.g || !c.g.cs.length) continue; const map = wob(m.map, mn); fillGeom(x, c.g, map);
    if (S.letter === 'outline') { x.lineJoin = 'round'; x.lineWidth = sw; x.strokeStyle = C(c.col); x.stroke(); }
    else if (S.letter === 'shadow') { const o = mn * .007; fillGeom(x, c.g, (u, v) => { const p = map(u, v); return [p[0] + o, p[1] + o]; }); x.fillStyle = C(c.col === 'ink' ? 'a1' : 'ink'); x.fill(); fillGeom(x, c.g, map); x.fillStyle = C(c.col); x.fill(); }
    else { x.fillStyle = C(c.col); x.fill(); } } };
  if (vecLetters && (want('letters') || want('misreg'))) {
    if (S.misreg > 0 && want('misreg')) { const o = S.misreg * mn * .008; ctx.save(); if (!only) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .85; }
      for (const {c, m} of maps) if (c.g && c.g.cs.length) { const map = wob(m.map, mn); fillGeom(ctx, c.g, (u, v) => { const p = map(u, v); return [p[0] + o, p[1] - o * .6]; }); ctx.fillStyle = S.a2; ctx.fill(); } ctx.restore(); }
    if (want('letters')) letterPaths(ctx);
  } else if (want('letters') || want('misreg')) {
  const [tc, tx] = layer('text', pw, phh); tx.setTransform(k, 0, 0, k, 0, 0); letterPaths(tx);
  if (lpOn() && LAY.cells.some(c => c.g && c.g.cs.length)) livingLetters(tc, tx, W, H); else LPX.drop('c');
  const lp = pic(S.fillLetters); if (lp) { tx.globalCompositeOperation = 'source-in'; drawPic(tx, lp); tx.globalCompositeOperation = 'source-over'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (S.misreg > 0 && want('misreg')) { const [mc, mx] = layer('mis', pw, phh); mx.drawImage(tc, 0, 0); mx.globalCompositeOperation = 'source-in'; mx.fillStyle = S.a2; mx.fillRect(0, 0, pw, phh); const o = S.misreg * mn * .008 * k;
    if (!only) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .85; } ctx.drawImage(mc, o, -o * .6); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  if (want('letters')) ctx.drawImage(tc, 0, 0); }
  ctx.setTransform(k, 0, 0, k, 0, 0);
  if (S.cellLines && want('lines')) { ctx.strokeStyle = S.ink; ctx.lineWidth = mn * .0028; ctx.lineJoin = 'miter'; for (const {c, m} of maps) if (m.q) { quadPath(ctx, m.q); ctx.stroke(); } }
  if (S.spLayer === 'over') putShapes();
  drawFrame(ctx, LAY.F, W, H, k, only); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (want('sponsors')) drawSponsors(ctx, LAY.sp);
  if (want('logo') && LAY.logo) drawLogoMark(ctx, W, H, k);
  ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (want('outline') && !outUnder()) drawOutline(ctx, W, H);
  if (S.cropMarks && want('crop') && !/^bc-/.test(S.format)) { const o = mn * .028, l = mn * .022; ctx.strokeStyle = S.ink; ctx.lineWidth = mn * .0028; ctx.beginPath();
    for (const [x, y, sx, sy] of [[o, o, 1, 1], [W - o, o, -1, 1], [o, H - o, 1, -1], [W - o, H - o, -1, -1]]) { ctx.moveTo(x, y + sy * l); ctx.lineTo(x, y); ctx.lineTo(x + sx * l, y); } ctx.stroke(); }
  if ((want('grain') || (only === 'grain2')) && !(opt && opt.noGrain)) drawGrain(ctx, W, H, mn);
  if (want('qr')) drawQR(ctx, LAY.qr); // after the grain: the code stays crisp for the phone
}

/* ---------- blend modes: Palinopsia's twenty ---------- */
// The ones a 2D canvas computes the same way are drawn by the canvas; the others (50 add, add, subtract,
// soft light in Palinopsia's quadratic form, wrap, weave, luma key, consume, lighter colour) run through
// Palinopsia's own blend shader (Compositor.ts, adapted: no mask), over the poster drawn so far.
const BLENDS = [['normal','Normal'],['50add','50 add'],['add','Add'],['subtract','Subtract'],['multiply','Multiply'],['screen','Screen'],['overlay','Overlay'],
 ['softlight','Soft light'],['hardlight','Hard light'],['darken','Darken'],['lighten','Lighten'],['difference','Difference'],['exclusion','Exclusion'],
 ['dodge','Colour dodge'],['burn','Colour burn'],['wrap','Wrap'],['weave','Weave'],['lumakey','Luma key'],['consume','Consume'],['lightercolor','Lighter colour'],['luminosity','Luminosity']];
const CANVAS_OP = {normal: 'source-over', multiply: 'multiply', screen: 'screen', overlay: 'overlay', hardlight: 'hard-light', darken: 'darken', lighten: 'lighten',
 difference: 'difference', exclusion: 'exclusion', dodge: 'color-dodge', burn: 'color-burn', luminosity: 'luminosity'};
const MODE_IX = {normal: 0, add: 1, subtract: 2, multiply: 3, screen: 4, overlay: 5, softlight: 6, hardlight: 7, darken: 8, lighten: 9, difference: 10,
 exclusion: 11, dodge: 12, burn: 13, wrap: 14, weave: 15, lumakey: 16, consume: 17, lightercolor: 18, '50add': 19};
const OLD_BLEND = {'source-over': 'normal', 'hard-light': 'hardlight', 'color-dodge': 'dodge', 'color-burn': 'burn'};
const BL = (() => {
  const VS = `#version 300 es
out vec2 uv; void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
  const GLSL = `
vec3 blendMode(int mode, vec3 b, vec3 t){
  if(mode==0) return t;
  if(mode==1) return min(b+t, 1.0);
  if(mode==2) return max(b-t, 0.0);
  if(mode==3) return b*t;
  if(mode==4) return 1.0-(1.0-b)*(1.0-t);
  if(mode==5) return mix(2.0*b*t, 1.0-2.0*(1.0-b)*(1.0-t), step(0.5,b));
  if(mode==6) return (1.0-2.0*t)*b*b + 2.0*t*b;
  if(mode==7) return mix(2.0*b*t, 1.0-2.0*(1.0-b)*(1.0-t), step(0.5,t));
  if(mode==8) return min(b, t);
  if(mode==9) return max(b, t);
  if(mode==10) return abs(b-t);
  if(mode==11) return b+t-2.0*b*t;
  if(mode==12) return clamp(b/max(1.0-t, 1e-4), 0.0, 1.0);
  if(mode==13) return 1.0-clamp((1.0-b)/max(t, 1e-4), 0.0, 1.0);
  if(mode==14){ vec3 x = b+t; return x - max(floor(x - 1e-5), 0.0); }
  if(mode==18) return dot(t, vec3(0.299,0.587,0.114)) > dot(b, vec3(0.299,0.587,0.114)) ? t : b;
  if(mode==19) return min(b+t, 1.0);
  return t;
}`;
  const FS = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D base, top, uState;
uniform int mode;
uniform float opacity;
uniform vec2 uOff, uSc; // where this tile sits in the sheet (uv), for the modes that look around
${GLSL}
void main(){
  vec4 B = texture(base, uv), T = texture(top, uv);
  vec3 lw = vec3(0.299, 0.587, 0.114); vec3 c;
  if (mode == 15) {
    float lb = dot(B.rgb, lw), lt = dot(T.rgb, lw);
    c = mix(texture(base, uv + vec2(0.0, (lt - 0.5) * 0.12 / uSc.y)).rgb, texture(top, uv + vec2((lb - 0.5) * 0.12 / uSc.x, 0.0)).rgb, 0.5);
  } else if (mode == 16) c = mix(B.rgb, T.rgb, smoothstep(0.04, 0.2, dot(T.rgb, lw)));
  else if (mode == 17) {
    float phi = texture(uState, uOff + uv * uSc).r;
    vec3 front = mix(B.rgb, T.rgb, smoothstep(0.35, 0.65, phi));
    c = mix(front, (B.rgb + T.rgb) * 0.5, (1.0 - abs(phi - 0.5) * 2.0) * 0.4);
  } else c = blendMode(mode, B.rgb, T.rgb);
  float a = T.a * opacity;
  if (mode == 19) { o = vec4(min(B.rgb * min(1.0, 2.0 - 2.0 * a) + T.rgb * min(1.0, 2.0 * a), 1.0), max(B.a, a)); return; }
  o = vec4(mix(B.rgb, c, a), max(B.a, a));
}`;
  // Consume: the competition field, one step a drawing (Palinopsia's REAGENT_FS).
  const STEP = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D a, b, uState; uniform vec2 uTexel; uniform float uRate;
const vec3 LUM = vec3(0.299, 0.587, 0.114);
void main(){
  float phi = texture(uState, uv).r; if(!(phi == phi)) phi = 0.5;
  float lap = (texture(uState, uv + vec2(uTexel.x, 0.0)).r + texture(uState, uv - vec2(uTexel.x, 0.0)).r
             + texture(uState, uv + vec2(0.0, uTexel.y)).r + texture(uState, uv - vec2(0.0, uTexel.y)).r) * 0.25 - phi;
  phi += lap * 0.28;
  float la = dot(texture(a, uv).rgb * texture(a, uv).a, LUM), lb = dot(texture(b, uv).rgb, LUM);
  phi += (la * la - lb * lb) * (0.05 + uRate * 0.25);
  phi += (0.5 - phi) * 0.012;
  o = vec4(clamp(phi, 0.0, 1.0), 0.0, 0.0, 1.0);
}`;
  const COPY = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D tex; void main(){ o = texture(tex, uv); }`;
  let gl = null, cv = null, P = null, Q = null, R = null, texB, texT, half = false, maxT = 4096, failed = false; const fields = new Map();
  function prog(fs) { const mk = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); return h; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; return {p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n))}; }
  function tex(filter) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
  function init() {
    if (gl || failed) return !!gl;
    try { cv = document.createElement('canvas'); gl = cv.getContext('webgl2', {premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false, depth: false});
      if (!gl) throw new Error('no WebGL2'); half = !!gl.getExtension('EXT_color_buffer_float'); maxT = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
      P = prog(FS); Q = prog(STEP); R = prog(COPY); texB = tex(gl.LINEAR); texT = tex(gl.LINEAR); gl.bindVertexArray(gl.createVertexArray());
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; failed = false; fields.clear(); });
      return true; } catch (e) { console.warn('Posteria blend modes', e); gl = null; failed = true; return false; }
  }
  function upload(t, src) { gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); }
  function target(w, h) { const t = tex(gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, half ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f}; }
  const bindT = (unit, t, loc) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(loc, unit); };
  // A field starts even (0.5: the two embrace); at a new size it is carried over, stretched.
  function field(key, w, h) {
    let F = fields.get(key); if (F && F.w === w && F.h === h) return F;
    const N = {w, h, s: [target(w, h), target(w, h)], cur: 0};
    gl.bindFramebuffer(gl.FRAMEBUFFER, N.s[0].f); gl.viewport(0, 0, w, h);
    if (F) { gl.useProgram(R.p); bindT(0, F.s[F.cur].t, R.u('tex')); gl.drawArrays(gl.TRIANGLES, 0, 3); for (const s of F.s) { gl.deleteTexture(s.t); gl.deleteFramebuffer(s.f); } }
    else { gl.clearColor(.5, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
    fields.set(key, N); return N;
  }
  function stepField(F) {
    const nx = 1 - F.cur; gl.bindFramebuffer(gl.FRAMEBUFFER, F.s[nx].f); gl.viewport(0, 0, F.w, F.h); gl.useProgram(Q.p);
    bindT(0, texT, Q.u('a')); bindT(1, texB, Q.u('b')); bindT(2, F.s[F.cur].t, Q.u('uState')); gl.uniform2f(Q.u('uTexel'), 1 / F.w, 1 / F.h); gl.uniform1f(Q.u('uRate'), .5);
    gl.drawArrays(gl.TRIANGLES, 0, 3); F.cur = nx; return F.s[nx].t;
  }
  // base and top: canvases of one size; returns a canvas holding the result (opaque where the base is), or null.
  // R (a tile of a large sheet): {x, y, w, h, W, H}; Consume then reads the field the preview grew, at the tile's place.
  function pass(base, top, mode, alpha, key, R) {
    const w = base.width, h = base.height; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    if (gl.drawingBufferWidth !== w || gl.drawingBufferHeight !== h) return null;
    upload(texB, base); upload(texT, top); let st = texB;
    if (mode === 'consume') { if (!R) st = stepField(field(key, w, h)); else { let F = fields.get(key); if (!F) { const s = Math.min(1, 1024 / Math.max(R.W, R.H)); F = field(key, Math.max(8, Math.round(R.W * s)), Math.max(8, Math.round(R.H * s))); } st = F.s[F.cur].t; } }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.useProgram(P.p);
    if (R) { gl.uniform2f(P.u('uOff'), R.x / R.W, (R.H - R.y - R.h) / R.H); gl.uniform2f(P.u('uSc'), R.w / R.W, R.h / R.H); } else { gl.uniform2f(P.u('uOff'), 0, 0); gl.uniform2f(P.u('uSc'), 1, 1); }
    bindT(0, texB, P.u('base')); bindT(1, texT, P.u('top')); bindT(2, st, P.u('uState')); gl.uniform1i(P.u('mode'), MODE_IX[mode]); gl.uniform1f(P.u('opacity'), alpha);
    gl.drawArrays(gl.TRIANGLES, 0, 3); return cv;
  }
  return {
    ok: init,
    // Draws top (a canvas the size of ctx's) over ctx in a shader mode; large sheets go in tiles.
    run(ctx, top, mode, alpha, key) {
      if (!init()) return false; const W = ctx.canvas.width, H = ctx.canvas.height;
      const tiled = W > maxT || H > maxT;
      // Weave looks up to 6 % of the sheet away: its tiles take that much more around them, so no seam shows
      const mx = mode === 'weave' && tiled ? Math.ceil(W * .06) + 2 : 0, my = mx ? Math.ceil(H * .06) + 2 : 0;
      const T = tiled ? Math.max(256, Math.min(2048, maxT - 2 * Math.max(mx, my))) : Math.max(W, H);
      try {
        for (let y = 0; y < H; y += T) for (let x = 0; x < W; x += T) {
          const tw = Math.min(T, W - x), th = Math.min(T, H - y); let b = ctx.canvas, t = top, R = null;
          const ex = Math.max(0, x - mx), ey = Math.max(0, y - my), ew = Math.min(W, x + tw + mx) - ex, eh = Math.min(H, y + th + my) - ey;
          if (ew !== W || eh !== H) { const [bc, bx] = layer('blTileB', ew, eh), [tc, tx] = layer('blTileT', ew, eh); bx.drawImage(ctx.canvas, -ex, -ey); tx.drawImage(top, -ex, -ey); b = bc; t = tc; R = {x: ex, y: ey, w: ew, h: eh, W, H}; }
          const out = pass(b, t, mode, alpha, key, R); if (!out) return false;
          ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(out, x - ex, y - ey, tw, th, x, y, tw, th); ctx.restore();
        }
        return true;
      } catch (e) { console.warn('Posteria blend', e); return false; }
    }
  };
})();
// Draws what draw(x) draws over ctx (whose transform is the poster's, k), in a blend mode and an opacity.
let blendWarned = false;
function composite(ctx, k, mode, alpha, key, draw) {
  mode = OLD_BLEND[mode] || mode; if (ROPT && ROPT.only) { mode = 'normal'; alpha = 1; } const op = CANVAS_OP[mode];
  if (ctx.isRecorder) { ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = op || 'source-over'; draw(ctx); ctx.restore(); return; }
  if (!op && MODE_IX[mode] !== undefined) {
    const cv = ctx.canvas; const [c, x] = layer('blendTop', cv.width, cv.height); x.setTransform(k, 0, 0, k, 0, 0); x.save(); draw(x); x.restore();
    if (BL.run(ctx, c, mode, alpha, key)) return;
    if (!blendWarned) { blendWarned = true; toast('This browser cannot draw that blend mode: Normal is used instead.'); }
  }
  ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = op || 'source-over'; draw(ctx); ctx.restore();
}

/* ---------- elements: the frame text's groups, the sponsors and the QR code ---------- */
// Each can be unlocked, then dragged on the poster (an offset, a share of the sheet); the text groups also
// have their own blend mode, opacity and depth: an extrusion or a long shadow, a perspective turn and tilt, a bevel.
const BLOCKS = ['blockA', 'blockB', 'blockC', 'blockD', 'blockE', 'blockF'];
function frameBlocks() { const lines = b => { const l = (b || '').split('\n').map(prep); while (l.length && !l[0]) l.shift(); while (l.length && !l[l.length - 1]) l.pop(); return l; };
  const bl = BLOCKS.map(k => lines(S[k]).map(t => tagged(t, k))).filter(b => b.length); if (bl.length <= 3) return bl;
  return [0, 1, 2].map(i => bl.filter((_, j) => j % 3 === i).reduce((a, b) => a.length ? [...a, '', ...b] : b, [])); }
const ELS = [['title', 'Title'], ['facts', 'Date, time, place'], ['blockA', 'Block 1'], ['blockB', 'Block 2'], ['blockC', 'Block 3'], ['blockD', 'Block 4'], ['blockE', 'Block 5'], ['blockF', 'Block 6'], ['sponsors', 'Sponsors'], ['logo', 'Logo'], ['qr', 'QR code']];
const ELNAME = Object.fromEntries(ELS); const TEXT_ELS = ['title', 'facts', ...BLOCKS];
const EL_DEF = {dx: 0, dy: 0, open: false, blend: 'normal', alpha: 1, depth: 'none', dAmt: .35, dAng: 45, dCol: 'shade', tiltX: 0, tiltY: 0, bevel: 0, light: 225};
const E = k => Object.assign({}, EL_DEF, (S.el || {})[k]);
function setEl(k, o) { S.el = Object.assign({}, S.el, {[k]: Object.assign({}, (S.el || {})[k], o)}); }
const tagged = (t, k) => t ? Object.assign(new String(t), {k}) : '';
const infoCol = () => S.infoColor === 'a1' ? S.a1 : S.infoColor === 'a2' ? S.a2 : S.ink;
const mixHex = (a, b, t) => { const A = hex3(a), B = hex3(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t) * 255).toString(16).padStart(2, '0')).join(''); };
const union = (a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
const lpTitle = k => k === 'title' && S.lpTitle && lpOn();
const plainEl = (e, k) => (OLD_BLEND[e.blend] || e.blend) === 'normal' && e.alpha >= 1 && e.depth === 'none' && !e.tiltX && !e.tiltY && !e.bevel && !lpTitle(k);
// a text item's outline into the current path; proj (poster point -> poster point) bends it in perspective
function itemPath(x, ff, it, proj) {
  const tr = it.tr || 0, w = textWT(ff, it.t, it.size, tr), x0 = it.al === 'r' ? -w : it.al === 'c' ? -w / 2 : 0;
  if (!proj) { x.save(); x.translate(it.x, it.y); if (it.rot) x.rotate(it.rot * Math.PI / 2); textPath(x, ff, it.t, x0, 0, it.size, tr); x.restore(); return; }
  const a = (it.rot || 0) * Math.PI / 2, cs = Math.cos(a), sn = Math.sin(a);
  const gl = ff.stringToGlyphs(it.t).filter(g => g.index !== 0); let cx = x0; const sc = it.size / ff.unitsPerEm;
  const P = (gx, gy) => proj(it.x + gx * cs - gy * sn, it.y + gx * sn + gy * cs);
  for (let i = 0; i < gl.length; i++) { let px = 0, py = 0;
    for (const c of gl[i].getPath(cx, 0, it.size).commands) {
      if (c.type === 'M') { const p = P(c.x, c.y); x.moveTo(p[0], p[1]); px = c.x; py = c.y; }
      else if (c.type === 'L') { const p = P(c.x, c.y); x.lineTo(p[0], p[1]); px = c.x; py = c.y; }
      else if (c.type === 'Q') { const n = clamp(Math.ceil((Math.hypot(c.x1 - px, c.y1 - py) + Math.hypot(c.x - c.x1, c.y - c.y1)) / FLAT), 4, 96); for (let s = 1; s <= n; s++) { const t = s / n, m = 1 - t; const p = P(m * m * px + 2 * m * t * c.x1 + t * t * c.x, m * m * py + 2 * m * t * c.y1 + t * t * c.y); x.lineTo(p[0], p[1]); } px = c.x; py = c.y; }
      else if (c.type === 'C') { const n = clamp(Math.ceil((Math.hypot(c.x1 - px, c.y1 - py) + Math.hypot(c.x2 - c.x1, c.y2 - c.y1) + Math.hypot(c.x - c.x2, c.y - c.y2)) / FLAT), 4, 128); for (let s = 1; s <= n; s++) { const t = s / n, m = 1 - t; const p = P(m * m * m * px + 3 * m * m * t * c.x1 + 3 * m * t * t * c.x2 + t * t * t * c.x, m * m * m * py + 3 * m * m * t * c.y1 + 3 * m * t * t * c.y2 + t * t * t * c.y); x.lineTo(p[0], p[1]); } px = c.x; py = c.y; }
      else if (c.type === 'Z') x.closePath();
    }
    cx += gl[i].advanceWidth * sc + (i < gl.length - 1 ? ff.getKerningValue(gl[i], gl[i + 1]) * sc + tr * it.size : 0);
  }
}
// Perspective: the group turns about its vertical axis (Turn) and its horizontal one (Tilt), up to 60°, seen
// from a distance of about twice its size.
function tiltProj(b, e) {
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, D = 2 * Math.max(b[2] - b[0], b[3] - b[1], 1);
  const ay = e.tiltX * Math.PI / 3, ax = e.tiltY * Math.PI / 3, ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax);
  return (x, y) => { const X = x - cx, Y = y - cy, X1 = X * ca, Z1 = X * sa, Y2 = Y * cb - Z1 * sb, Z2 = Y * sb + Z1 * cb, f = D / Math.max(D * .2, D + Z2); return [cx + X1 * f, cy + Y2 * f]; };
}
const depthLen = (e, size, W, H) => e.depth === 'extrude' ? e.dAmt * size * .7 : e.dAmt * Math.hypot(W, H) * .6;
function depthColour(e, col) {
  if (e.dCol !== 'shade') return e.dCol === 'bg' ? S.bg : C(e.dCol);
  if (e.depth === 'extrude') return lum(col) < .18 ? mixHex(col, S.bg, .55) : mixHex(col, '#000000', .45);
  return mixHex(S.bg, '#000000', .35);
}
// The face drawn so far, pushed along dir over len device pixels: a solid smear made by doubling (each copy
// moves it as far again), or for a fading shadow short smears stamped further and fainter.
function depthCanvas(fc, e, dir, len, col) {
  const w = fc.width, h = fc.height; const [dc, dx] = layer('elD', w, h); dx.drawImage(fc, 0, 0); dx.globalCompositeOperation = 'source-in'; dx.fillStyle = col; dx.fillRect(0, 0, w, h); dx.globalCompositeOperation = 'source-over';
  const smear = l => { const [tc, tx] = layer('elT', w, h); for (let cov = 1; cov < l;) { const s = Math.min(cov, l - cov); tx.globalCompositeOperation = 'copy'; tx.drawImage(dc, 0, 0); dx.drawImage(tc, dir[0] * s, dir[1] * s); cov += s; } };
  if (e.depth !== 'fade') { smear(len); return dc; }
  const N = Math.round(clamp(len / 5, 12, 64)), seg = len / N; smear(seg + 1); const [rc, rx] = layer('elR', w, h);
  for (let i = N - 1; i >= 0; i--) { rx.globalAlpha = Math.pow(1 - i / N, 1.6); rx.drawImage(dc, dir[0] * seg * i, dir[1] * seg * i); }
  return rc;
}
// Bevel: the edges facing the light lit, the others shaded, in a ramp a few percent of the type size wide.
function bevelOn(fc, fx, e, sizePx) {
  const w = fc.width, h = fc.height, bw = Math.max(1, e.bevel * sizePx * .14), a = e.light * Math.PI / 180, L = [Math.cos(a), Math.sin(a)];
  const edge = (sx, sy, col, alpha) => { const [ec, ex] = layer('elE', w, h);
    for (let i = 1; i <= 4; i++) { const [mc, mx] = layer('elM', w, h); mx.drawImage(fc, 0, 0); mx.globalCompositeOperation = 'destination-out'; mx.drawImage(fc, sx * bw * i / 4, sy * bw * i / 4); ex.globalAlpha = .25; ex.drawImage(mc, 0, 0); }
    ex.globalAlpha = 1; ex.globalCompositeOperation = 'source-in'; ex.fillStyle = col; ex.fillRect(0, 0, w, h);
    fx.save(); fx.setTransform(1, 0, 0, 1, 0, 0); fx.globalAlpha = alpha; fx.globalCompositeOperation = 'source-atop'; fx.drawImage(ec, 0, 0); fx.restore(); };
  edge(-L[0], -L[1], '#ffffff', .6); edge(L[0], L[1], '#000000', .5);
}
function drawElement(ctx, F, items, e, W, H, k, key, shape) {
  const col = shape ? shape.col : infoCol(), ff = F.ff;
  if (!shape && ctx.editText && e.depth === 'none' && !e.tiltX && !e.tiltY && !e.bevel && !lpTitle(key)) { composite(ctx, k, e.blend, e.alpha, 'el:' + key, x => items.forEach(it => x.textItem(it, ff, col))); return; }
  if (plainEl(e, key)) { if (shape) { shape.fill(ctx, null); return; } ctx.fillStyle = col; ctx.beginPath(); items.forEach(it => itemPath(ctx, ff, it)); ctx.fill(); return; }
  let b = shape ? shape.box.slice() : items.map(it => itemBox(it, ff)).reduce(union); const size = shape ? shape.size : items.reduce((s, it) => s + it.size, 0) / items.length;
  let proj = null;
  if (e.tiltX || e.tiltY) { proj = tiltProj(b, e); const pts = [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].map(p => proj(p[0], p[1])); b = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))]; }
  const pad = size * (lpTitle(key) ? 1.2 : .5); b = [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad];
  const a = e.dAng * Math.PI / 180, dir = [Math.cos(a), Math.sin(a)], L = e.depth !== 'none' ? depthLen(e, size, W, H) : 0;
  if (L) b = union(b, [b[0] + dir[0] * L, b[1] + dir[1] * L, b[2] + dir[0] * L, b[3] + dir[1] * L]);
  const X0 = Math.max(0, Math.floor(b[0] * k)), Y0 = Math.max(0, Math.floor(b[1] * k)), X1 = Math.min(Math.round(W * k), Math.ceil(b[2] * k)), Y1 = Math.min(Math.round(H * k), Math.ceil(b[3] * k));
  if (!(X1 - X0 >= 1 && Y1 - Y0 >= 1)) return;
  const [fc, fx] = layer('elFace', X1 - X0, Y1 - Y0); fx.setTransform(k, 0, 0, k, -X0, -Y0); fx.fillStyle = col; if (shape) shape.fill(fx, proj); else { fx.beginPath(); items.forEach(it => itemPath(fx, ff, it, proj)); fx.fill(); }
  if (lpTitle(key)) { // Living letters on the title, worked at the scale of its own letters (about 120 px a size), so a layer
    // does to it what it does to the big letters of the centre
    const bw = (X1 - X0) / k, bh = (Y1 - Y0) / k, chain = S.lpFx.filter(f => LPT[f.id] && !f.off);
    const out = LPX.run(fc, chain, JSON.stringify([S.brand, S.sub, S.frameSize, S.titleSize, S.frameFont, S.font, Math.round(bw), Math.round(bh)]), {W: bw, H: bh, scale: Math.min(120 / size, 2048 / Math.max(bw, bh)), ink: col, slot: 't', moving: false, finish: exporting});
    if (out) { fx.save(); fx.setTransform(1, 0, 0, 1, 0, 0); fx.globalCompositeOperation = 'copy'; fx.drawImage(out, 0, 0, fc.width, fc.height); fx.restore(); } }
  const [oc, ox] = layer('elOut', X1 - X0, Y1 - Y0);
  if (L) ox.drawImage(depthCanvas(fc, e, dir, L * k, depthColour(e, col)), 0, 0);
  if (e.bevel > 0) bevelOn(fc, fx, e, size * k);
  ox.drawImage(fc, 0, 0);
  composite(ctx, k, e.blend, e.alpha, 'el:' + key, x => { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(oc, X0, Y0); x.restore(); });
}
function drawFrame(ctx, F, W, H, k, only) {
  if (!lpTitle('title')) LPX.drop('t');
  if (S.frame === 'off') return; const groups = {};
  for (const it of F.items) (groups[it.k] = groups[it.k] || []).push(it);
  for (const key in groups) if (!only || only === key) drawElement(ctx, F, groups[key], E(key), W, H, k, key);
}

/* ---------- logo ---------- */
// One logo of the poster's own (not a sponsor's), in up to three roles: a mark (a small element in a free corner or
// beside the title), at the centre (a glyph among the big letters, cut, filled and worked as they are), and a
// texture (a watermark or a pattern behind). In one colour it is drawn from its traced outlines, so it stays sharp
// at any size and is a vector in the SVG; in its own colours it is its picture.
const LOGO_CH = '';
const logoOf = () => (S.logoId && LOGOS[S.logoId]) || null;
const colOf = k => k === 'bg' ? S.bg : C(k);
// Its shape (transparency, or for an opaque picture what differs from the colour of its border) traced with marching squares at up to 1024 px,
// simplified, holes kept (winding by nesting); the result is shaped like a glyph of geom(): {cs, aspect, str}.
function logoTrace(l) {
  if (l.trace !== undefined) return l.trace;
  const s = Math.min(1, 1024 / Math.max(l.c.width, l.c.height)), w = Math.max(2, Math.round(l.c.width * s)), h = Math.max(2, Math.round(l.c.height * s));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'); cx.drawImage(l.c, 0, 0, w, h);
  const p = cx.getImageData(0, 0, w, h).data, GW = w + 2, GH = h + 2, v = new Float32Array(GW * GH), T = .5;
  let bgc = null; if (l.opaque) { const ch = [[], [], []]; for (let x = 0; x < w; x++) for (const y of [0, h - 1]) for (let c = 0; c < 3; c++) ch[c].push(p[(y * w + x) * 4 + c]);
    for (let y = 0; y < h; y++) for (const x of [0, w - 1]) for (let c = 0; c < 3; c++) ch[c].push(p[(y * w + x) * 4 + c]); bgc = ch.map(a => a.sort((u, v2) => u - v2)[a.length >> 1]); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, a = p[i + 3] / 255;
    if (!bgc) { v[(y + 1) * GW + x + 1] = a; continue; } const d = Math.hypot(p[i] - bgc[0], p[i + 1] - bgc[1], p[i + 2] - bgc[2]) / 441.7;
    v[(y + 1) * GW + x + 1] = clamp((d - .04) / .14, 0, 1) * a; }
  const V = GW * GH, nb = new Int32Array(V * 4).fill(-1), px = new Float32Array(V * 2), py = new Float32Array(V * 2);
  const link = (e1, e2) => { const s1 = nb[e1 * 2] < 0 ? 0 : 1, s2 = nb[e2 * 2] < 0 ? 0 : 1; nb[e1 * 2 + s1] = e2; nb[e2 * 2 + s2] = e1; };
  const SEG = {1: [[3, 2]], 2: [[2, 1]], 3: [[3, 1]], 4: [[0, 1]], 6: [[0, 2]], 7: [[3, 0]], 8: [[3, 0]], 9: [[0, 2]], 11: [[0, 1]], 12: [[3, 1]], 13: [[1, 2]], 14: [[2, 3]]};
  for (let y = 0; y < GH - 1; y++) for (let x = 0; x < GW - 1; x++) {
    const a = v[y * GW + x], b = v[y * GW + x + 1], c = v[(y + 1) * GW + x + 1], d = v[(y + 1) * GW + x];
    const idx = (a >= T ? 8 : 0) | (b >= T ? 4 : 0) | (c >= T ? 2 : 0) | (d >= T ? 1 : 0); if (!idx || idx === 15) continue;
    const E4 = [y * GW + x, V + y * GW + x + 1, (y + 1) * GW + x, V + y * GW + x]; // top, right, bottom, left
    const at = (e, id) => { if (e === 0) { px[id] = x + (T - a) / (b - a); py[id] = y; } else if (e === 1) { px[id] = x + 1; py[id] = y + (T - b) / (c - b); } else if (e === 2) { px[id] = x + (T - d) / (c - d); py[id] = y + 1; } else { px[id] = x; py[id] = y + (T - a) / (d - a); } };
    let segs = SEG[idx]; if (idx === 5 || idx === 10) { const mid = (a + b + c + d) / 4 >= T; segs = (idx === 5) === mid ? [[3, 0], [1, 2]] : [[0, 1], [2, 3]]; }
    for (const [e1, e2] of segs) { at(e1, E4[e1]); at(e2, E4[e2]); link(E4[e1], E4[e2]); } }
  // loops, simplified (Ramer-Douglas-Peucker, a third of a pixel)
  const seen = new Uint8Array(V * 2), loops = [];
  const rdp = (pts, eps) => { if (pts.length < 4) return pts; const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
    while (st.length) { const [i0, i1] = st.pop(); const [ax, ay] = pts[i0], [bx, by] = pts[i1], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1; let md = 0, mi = -1;
      for (let i = i0 + 1; i < i1; i++) { const dd = Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L; if (dd > md) { md = dd; mi = i; } }
      if (md > eps) { keep[mi] = 1; st.push([i0, mi], [mi, i1]); } }
    return pts.filter((_, i) => keep[i]); };
  for (let e0 = 0; e0 < V * 2; e0++) { if (seen[e0] || nb[e0 * 2] < 0) continue; const pts = []; let prev = -1, e = e0;
    while (e >= 0 && !seen[e]) { seen[e] = 1; pts.push([px[e] - 1, py[e] - 1]); const n1 = nb[e * 2], n2 = nb[e * 2 + 1], n = n1 !== prev ? n1 : n2; prev = e; e = n; }
    if (pts.length < 3) continue; const half = Math.floor(pts.length / 2), q = [...rdp(pts.slice(0, half + 1), .3), ...rdp(pts.slice(half), .3).slice(1)];
    let ar = 0; for (let i = 0; i < q.length; i++) { const A = q[i], B = q[(i + 1) % q.length]; ar += A[0] * B[1] - B[0] * A[1]; }
    if (Math.abs(ar) / 2 >= 3) { let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9; for (const [x, y] of q) { if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; } loops.push({q, ar, b: [bx0, by0, bx1, by1]}); } }
  if (!loops.length) return l.trace = null;
  loops.sort((a, b) => Math.abs(b.ar) - Math.abs(a.ar)); if (loops.length > 2500) loops.length = 2500; // a dotted or photographic picture: its largest shapes
  const inside = (pt, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [xi, yi] = q[i], [xj, yj] = q[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
  loops.forEach((L, n) => { const [px0, py0] = L.q[0]; let depth = 0; for (let j = 0; j < n; j++) { const M = loops[j], b = M.b; if (px0 >= b[0] && px0 <= b[2] && py0 >= b[1] && py0 <= b[3] && inside(L.q[0], M.q)) depth++; } if ((depth % 2 === 0) !== (L.ar > 0)) L.q.reverse(); });
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const L of loops) for (const [x, y] of L.q) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const bw = Math.max(1, x1 - x0), bh = Math.max(1, y1 - y0), cs = loops.map(L => L.q.map(([x, y]) => [(x - x0) / bw, (y - y0) / bh]));
  const path = new Path2D(); for (const c of cs) { path.moveTo(c[0][0], c[0][1]); for (let i = 1; i < c.length; i++) path.lineTo(c[i][0], c[i][1]); path.closePath(); }
  return l.trace = {cs, aspect: bw / bh, str: LOGO_CH, box: [x0 / w, y0 / h, x1 / w, y1 / h], path};
}
// the logo in r = [x, y, w, h] (its drawn shape, trimmed): one colour from its outlines, or its own colours
function logoDraw(x, l, t, r, col, proj) {
  if (col === 'original') { const b = t.box, cw = l.c.width, ch = l.c.height; x.drawImage(l.c, b[0] * cw, b[1] * ch, (b[2] - b[0]) * cw, (b[3] - b[1]) * ch, r[0], r[1], r[2], r[3]); return; }
  x.fillStyle = col;
  if (!proj && x.useShape) { x.useShape(t, r, col); return; }
  if (!proj && !x.isRecorder) { x.save(); x.translate(r[0], r[1]); x.scale(r[2], r[3]); x.fill(t.path); x.restore(); return; }
  fillGeom(x, t, proj ? (u, v) => proj(r[0] + u * r[2], r[1] + v * r[3]) : (u, v) => [r[0] + u * r[2], r[1] + v * r[3]]); x.fill();
}
// The mark: in a free corner (searched like the QR code's place), or beside the title (which makes room for it).
function logoPlace(F, W, H, mn, extra) {
  const l = logoOf(); if (!l || !S.logoMark) return null; const t = logoTrace(l); if (!t) return null;
  const asp = t.aspect, base = mn * .09 * (S.logoSize || 1); let w = base * Math.sqrt(asp), h = base / Math.sqrt(asp); if (w > W * .6) { h *= W * .6 / w; w = W * .6; }
  const ti = S.frame !== 'off' ? F.items.filter(i => i.k === 'title') : [], br = ti[0];
  if ((S.logoSpot === 'before' || S.logoSpot === 'after') && br && !br.rot) {
    const cap = capH(F.ff, br.size), h2 = cap * 1.35, w2 = h2 * asp, g = br.size * .25, bx = itemBox(br, F.ff), sh = w2 + g, before = S.logoSpot === 'before';
    let dx = br.al === 'l' ? (before ? sh : 0) : br.al === 'c' ? (before ? sh / 2 : -sh / 2) : (before ? 0 : -sh);
    const tb = ti.map(i => itemBox(i, F.ff)).reduce(union), lx = before ? bx[0] + dx - sh : bx[2] + dx + g, lo = Math.min(tb[0] + dx, lx), hi = Math.max(tb[2] + dx, lx + w2);
    if (lo < F.m) dx += F.m - lo; else if (hi > W - F.m) dx -= hi - (W - F.m); // pushed back inside the margins
    const L = {x: (before ? bx[0] - sh : bx[2] + g) + dx, y: br.y - cap / 2 - h2 / 2, w: w2, h: h2, attached: true};
    const moved = ti.map(i => { const b = itemBox(i, F.ff); return [b[0] + dx, b[1], b[2] + dx, b[3]]; }), others = F.items.filter(i => i.k !== 'title').map(i => itemBox(i, F.ff)), lb = [L.x, L.y, L.x + L.w, L.y + L.h];
    if (hi - lo <= W - 2 * F.m + 1 && ![...moved, lb].some(b => others.some(o => overlap(o, b) > 1))) { for (const it of ti) it.x += dx; return L; }
    // no room beside it: the best free corner instead
  }
  const m = F.m, Z = F.zone, obst = [...(S.frame === 'off' ? [] : F.items.map(i => itemBox(i, F.ff))), ...(extra || [])], pad = Math.min(w, h) * .15;
  const corners = {tr: [W - m, m], tl: [m, m], br: [W - m, H - m], bl: [m, H - m]}, want = corners[S.logoSpot] ? [S.logoSpot] : Object.keys(corners);
  let best = null; const st = Math.max(4, Math.min(w, h) / 4, mn / 50);
  for (let y = m; y <= H - m - h + .1; y += st) for (let x = m; x <= W - m - w + .1; x += st) {
    const f = [x - pad, y - pad, x + w + pad, y + h + pad]; if (obst.some(o => overlap(o, f) > 0)) continue; const zo = overlap([Z.x0, Z.y0, Z.x1, Z.y1], f) / (w * h);
    want.forEach((k, n) => { const [ax, ay] = corners[k], dx = (ax > W / 2 ? ax - x - w : x - ax) / W, dy = (ay > H / 2 ? ay - y - h : y - ay) / H, sc = zo * 3 + Math.hypot(dx, dy) * 3 + n * .15; if (!best || sc < best.sc) best = {sc, x, y, zo}; }); }
  if (!best) { const [ax, ay] = corners[want[0]]; best = {x: ax > W / 2 ? ax - w : ax, y: ay > H / 2 ? ay - h : ay, zo: 1}; }
  if (best.zo > 0) giveWay(Z, [best.x - pad, best.y - pad, best.x + w + pad, best.y + h + pad], F.fs);
  return {x: best.x, y: best.y, w, h};
}
function drawLogoMark(ctx, W, H, k) {
  const L = LAY.logo, l = logoOf(), t = l && logoTrace(l); if (!L || !t) return; const col = S.logoCol === 'original' ? 'original' : colOf(S.logoCol);
  drawElement(ctx, LAY.F, null, E('logo'), W, H, k, 'logo', {box: [L.x, L.y, L.x + L.w, L.y + L.h], size: L.h, col: col === 'original' ? S.ink : col, fill: (x, proj) => logoDraw(x, l, t, [L.x, L.y, L.w, L.h], col, proj)});
}
// The texture: one large watermark across the middle, or a pattern of small ones in offset rows; turned by its angle.
function drawLogoTex(x, W, H) {
  const l = logoOf(), t = logoTrace(l), mn = Math.min(W, H), asp = t.aspect, col = S.logoTexCol === 'original' ? 'original' : colOf(S.logoTexCol), a = (S.logoTexAngle || 0) * Math.PI / 180;
  x.save(); x.translate(W / 2, H / 2); x.rotate(a);
  if (S.logoTex === 'watermark') { const b = mn * .8 * clamp(S.logoTexSize || 1, .3, 3), w = b * Math.sqrt(asp), h = b / Math.sqrt(asp); logoDraw(x, l, t, [-w / 2, -h / 2, w, h], col); }
  else { const cell = mn * .16 * clamp(S.logoTexSize || 1, .3, 3), b = cell * .55, w = b * Math.sqrt(asp), h = b / Math.sqrt(asp), cx = Math.max(cell, w * 1.3), cy = Math.max(cell, h * 1.8), R = Math.hypot(W, H) / 2 + Math.max(cx, cy);
    for (let row = 0, y = -R; y <= R; y += cy, row++) for (let xx = -R + (row % 2 ? cx / 2 : 0); xx <= R; xx += cx) logoDraw(x, l, t, [xx - w / 2, y - h / 2, w, h], col); }
  x.restore();
}

/* ---------- outlines: a border drawn on the poster, and dividers ---------- */
// Lines (single to neon), frames (gilded, art deco, Greek key, scalloped, rickrack, chequered, hazard stripes,
// marquee lights) and objects (film strip, old film, instant photo, postage stamp, ticket, torn paper, taped
// corners, comic sticker, viewfinder). All are drawn here as paths, so they stay sharp and are vectors in the SVG.
// A border sits at a share of the margin from the edge (the objects at the very edge); the content always keeps
// inside it: the margin grows by what the border takes.
const OUT_GROUPS = [
  ['Lines', [['single', 'Single'], ['double', 'Double'], ['thickthin', 'Thick and thin'], ['dashed', 'Dashed'], ['dotted', 'Dotted'], ['sketch', 'Drawn by hand'], ['neon', 'Neon tube']]],
  ['Frames', [['gilded', 'Gilded, carved'], ['deco', 'Art deco'], ['greek', 'Greek key'], ['scallop', 'Scalloped'], ['zigzag', 'Rickrack'], ['checker', 'Chequered'], ['hazard', 'Hazard stripes'], ['marquee', 'Marquee lights']]],
  ['Objects', [['film', 'Film strip'], ['oldfilm', 'Old film'], ['polaroid', 'Instant photo'], ['stamp', 'Postage stamp'], ['ticket', 'Ticket'], ['torn', 'Torn paper'], ['tape', 'Taped corners'], ['comic', 'Comic sticker'], ['viewfinder', 'Viewfinder']]]];
const OUT_OPTS = [['none', 'None'], ...OUT_GROUPS.flatMap(g => g[1])];
const OUT_LINES = ['single', 'double', 'thickthin', 'dashed', 'dotted']; // sides and corners apply to these
const OUT_EDGE = ['film', 'oldfilm', 'polaroid', 'stamp', 'ticket', 'torn', 'tape', 'gilded']; // at the sheet's edge
const OUT_TWO = ['neon', 'checker', 'hazard', 'marquee', 'film', 'oldfilm', 'stamp', 'comic', 'tape', 'viewfinder', 'gilded', 'deco']; // a second colour for details
const outOn = () => !!S.outline && S.outline !== 'none';
const outUnder = () => S.outline === 'polaroid'; // paper: the words sit on it
const MATERIAL = {gold: '#c9a043', silver: '#b5b9be', wood: '#7a4a26'};
const colMat = k => MATERIAL[k] || colOf(k);
const shade = (c, t) => t > 0 ? mixHex(c, '#ffffff', t) : mixHex(c, '#000000', -t);
function outGeom(W, H) {
  const mn = Math.min(W, H), o = S.outline, lw = Math.max(.5, mn * .002 * (S.outW || 1)), B = mn * .032 * (S.outW || 1);
  const d = OUT_EDGE.includes(o) ? 0 : mn * S.margin * (S.outDist ?? .5);
  const T = {single: lw, double: lw * 3, thickthin: lw * 4.2, dashed: lw, dotted: lw * 1.6, sketch: lw * 3, neon: lw * 7, gilded: B * 2.3, deco: B * .9, greek: B, scallop: B * .8,
    zigzag: B * .7, checker: B, hazard: B, marquee: B * 1.1, film: B * 1.7, oldfilm: B * 1.2, polaroid: B * 1.2, stamp: B * .9, ticket: B * 1.1, torn: B * 1.3, tape: 0, comic: lw * 7, viewfinder: mn * .055}[o] || lw;
  return {mn, lw, B, d, thick: T, margin: Math.max(S.margin, (d + T + mn * .022) / mn)};
}
// a rectangle's path; a ring (between two rectangles) filled even-odd
const rectP = (x, x0, y0, x1, y1) => { x.moveTo(x0, y0); x.lineTo(x1, y0); x.lineTo(x1, y1); x.lineTo(x0, y1); x.closePath(); };
const ring = (x, W, H, a, b, col) => { x.fillStyle = col; x.beginPath(); rectP(x, a, a, W - a, H - a); rectP(x, b, b, W - b, H - b); x.fill('evenodd'); };
function roundP(x, x0, y0, x1, y1, r) { r = Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2); x.moveTo(x0 + r, y0); x.lineTo(x1 - r, y0); x.arc(x1 - r, y0 + r, r, -Math.PI / 2, 0); x.lineTo(x1, y1 - r); x.arc(x1 - r, y1 - r, r, 0, Math.PI / 2);
  x.lineTo(x0 + r, y1); x.arc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI); x.lineTo(x0, y0 + r); x.arc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5); x.closePath(); }
// Each side in turn, drawn in its own frame: x along the side (0..L), y inward from the line at `ins`.
// full: top and bottom run the whole width, left and right only between them (no doubled corners).
function sides4(x, W, H, ins, bw, full, fn) {
  const S4 = [[ins, ins, 0, W - 2 * ins], [W - ins, ins, Math.PI / 2, H - 2 * ins], [W - ins, H - ins, Math.PI, W - 2 * ins], [ins, H - ins, -Math.PI / 2, H - 2 * ins]];
  S4.forEach(([ox, oy, a, L], i) => { x.save(); x.translate(ox, oy); x.rotate(a); const inner = full && i % 2 === 1; if (inner) x.translate(bw, 0); fn(inner ? L - 2 * bw : L, i); x.restore(); });
}
function drawOutline(ctx, W, H) {
  const on = outOn(), div = S.outDiv && S.outDiv !== 'none' && LAY && ['bands', 'composed'].includes(S.frame); if (!on && !div) return; // dividers part the title band and the foot from the middle
  const {mn, lw, B, d} = outGeom(W, H), o = S.outline, col = colMat(S.outCol || 'ink'), col2 = colOf(S.outCol2 || 'a1'), sides = {all: 'trbl', tb: 'tb', lr: 'lr', t: 't', b: 'b'}[S.outSides] || 'trbl';
  const R = rng((S.seed % 1000) * 7 + 13), ph = (PH / TAU) % 1;
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineJoin = 'miter'; ctx.lineCap = 'butt'; ctx.setLineDash([]);
  const line = (ins, w) => { const o2 = ins + w / 2, x0 = o2, y0 = o2, x1 = W - o2, y1 = H - o2; ctx.lineWidth = w; ctx.beginPath();
    if (sides === 'trbl') { const r = Math.max(0, (S.outCorner === 'round' ? mn * .035 : S.outCorner === 'cut' ? mn * .03 : 0) - (ins - d));
      if (S.outCorner === 'round' && r > 0) roundP(ctx, x0, y0, x1, y1, r);
      else if (S.outCorner === 'cut' && r > 0) { ctx.moveTo(x0 + r, y0); ctx.lineTo(x1 - r, y0); ctx.lineTo(x1, y0 + r); ctx.lineTo(x1, y1 - r); ctx.lineTo(x1 - r, y1); ctx.lineTo(x0 + r, y1); ctx.lineTo(x0, y1 - r); ctx.lineTo(x0, y0 + r); ctx.closePath(); }
      else rectP(ctx, x0, y0, x1, y1); }
    else { const e = ins; if (sides.includes('t')) { ctx.moveTo(e, y0); ctx.lineTo(W - e, y0); } if (sides.includes('b')) { ctx.moveTo(e, y1); ctx.lineTo(W - e, y1); }
      if (sides.includes('l')) { ctx.moveTo(x0, e); ctx.lineTo(x0, H - e); } if (sides.includes('r')) { ctx.moveTo(x1, e); ctx.lineTo(x1, H - e); } }
    ctx.stroke(); };
  const text = (str, x, y, size, c) => { if (!LAY || !LAY.F) return; ctx.fillStyle = c; ctx.beginPath(); textPath(ctx, LAY.F.ff, str, x, y, size); ctx.fill(); };
  const circle = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
  if (on) switch (o) {
    case 'single': line(d, lw); break;
    case 'double': line(d, lw); line(d + lw * 2, lw); break;
    case 'thickthin': line(d, lw * 2.4); line(d + lw * 3.4, lw * .8); break;
    case 'dashed': ctx.setLineDash([lw * 5, lw * 3]); line(d, lw); break;
    case 'dotted': ctx.lineCap = 'round'; ctx.setLineDash([.01, lw * 2.8]); line(d, lw * 1.6); break;
    case 'sketch': { // three loose passes of a pencil, a little past the corners
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = lw * .9; const st = mn * .03;
      for (let p = 0; p < 3; p++) { const j = () => (R() - .5) * lw * 3, ov = () => R() * lw * 6, a = d + lw * 1.5 + p * lw * .4;
        for (const [x0, y0, x1, y1] of [[a - ov(), a, W - a + ov(), a], [W - a, a - ov(), W - a, H - a + ov()], [W - a + ov(), H - a, a - ov(), H - a], [a, H - a + ov(), a, a - ov()]]) {
          const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / st)); ctx.beginPath(); ctx.moveTo(x0 + j(), y0 + j());
          for (let i = 1; i <= n; i++) ctx.lineTo(lerp(x0, x1, i / n) + j(), lerp(y0, y1, i / n) + j()); ctx.stroke(); } } break; }
    case 'neon': { // a glowing tube: wide faint strokes under a bright core (vectors, no blur)
      const a = d + lw * 3.5, r = mn * .04, fl = .88 + .12 * Math.abs(Math.sin(PH * 5.3)); ctx.lineJoin = 'round';
      for (const [w, al] of [[9, .07], [6, .13], [3.6, .3], [2, .6]]) { ctx.globalAlpha = al * fl; ctx.strokeStyle = col2; ctx.lineWidth = lw * w; ctx.beginPath(); roundP(ctx, a, a, W - a, H - a, r); ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.strokeStyle = shade(col2, .7); ctx.lineWidth = lw * 1.1; ctx.beginPath(); roundP(ctx, a, a, W - a, H - a, r); ctx.stroke(); break; }
    case 'gilded': { // a carved, gilt moulding: bands of light and shade, a row of beads, rosettes and scrolls in the corners
      const T = B * 2.3, prof = [[0, .07, -.6], [.07, .2, .38], [.2, .32, .02], [.32, .5, -.28], [.5, .6, .5], [.6, .76, .05], [.76, .85, -.45], [.85, .94, .3], [.94, 1, -.62]];
      for (const [a0, a1, s] of prof) ring(ctx, W, H, d + T * a0, d + T * a1, shade(col, s));
      const bc = d + T * .41, br = T * .07; sides4(ctx, W, H, bc, 0, false, L => { const n = Math.max(2, Math.round(L / (T * .2))); for (let i = 1; i < n; i++) { circle(L * i / n, 0, br, shade(col, .55)); circle(L * i / n + br * .3, br * .3, br * .35, shade(col, -.35)); } });
      const rose = (cx, cy, rr) => { circle(cx, cy, rr, shade(col, -.15)); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; circle(cx + Math.cos(a) * rr * .62, cy + Math.sin(a) * rr * .62, rr * .27, shade(col, .45)); } circle(cx, cy, rr * .33, col2); circle(cx, cy, rr * .14, shade(col, .7)); };
      const cc = d + T * .5; for (const [cx, cy, sx, sy] of [[cc, cc, 1, 1], [W - cc, cc, -1, 1], [W - cc, H - cc, -1, -1], [cc, H - cc, 1, -1]]) {
        ctx.strokeStyle = shade(col, .5); ctx.lineWidth = T * .07; ctx.lineCap = 'round';
        for (const [ax, ay] of [[1, 0], [0, 1]]) { const L = T * 2.2; ctx.beginPath(); ctx.moveTo(cx + sx * ax * T * .5, cy + sy * ay * T * .5);
          ctx.bezierCurveTo(cx + sx * ax * L * .5, cy + sy * ay * L * .5 + sy * ax * T * .35 + sx * 0, cx + sx * ax * L * .8 + sx * ay * T * .35, cy + sy * ay * L * .8 + sy * ax * T * .35, cx + sx * ax * L, cy + sy * ay * L);
          ctx.stroke(); ctx.beginPath(); ctx.arc(cx + sx * ax * L - sx * ay * 0 + (ay ? sx * T * .12 : 0), cy + sy * ay * L + (ax ? sy * T * .12 : 0), T * .14, 0, TAU); ctx.stroke(); }
        rose(cx, cy, T * .46); }
      // a shell at the middle of each side
      sides4(ctx, W, H, d, T, false, L => { const cx = L / 2, cy = T * .52; ctx.fillStyle = shade(col, .35); for (let k = -3; k <= 3; k++) { const a = Math.PI / 2 + k * .32; ctx.beginPath(); ctx.moveTo(cx, cy + T * .3);
        ctx.quadraticCurveTo(cx + Math.cos(a - .12) * T * .5, cy + T * .3 - Math.sin(a - .12) * T * .5, cx + Math.cos(a) * T * .62, cy + T * .3 - Math.sin(a) * T * .62); ctx.quadraticCurveTo(cx + Math.cos(a + .12) * T * .5, cy + T * .3 - Math.sin(a + .12) * T * .5, cx, cy + T * .3); ctx.fill(); }
        circle(cx, cy + T * .3, T * .08, col2); });
      break; }
    case 'deco': { // art deco: lines that step in at the corners, sunbursts, a diamond on each side
      const T = B * .9; line(d, lw * 2); line(d + T * .45, lw * .8); line(d + T * .75, lw * .8);
      const c3 = d + T * .75; for (const [cx, cy, sx, sy] of [[c3, c3, 1, 1], [W - c3, c3, -1, 1], [W - c3, H - c3, -1, -1], [c3, H - c3, 1, -1]]) {
        ctx.fillStyle = col; for (let k = 0; k < 3; k++) { const s = T * (.9 - k * .25); ctx.fillRect(Math.min(cx, cx + sx * s), Math.min(cy, cy + sy * s), s * .22, s * .22); }
        ctx.strokeStyle = col2; ctx.lineWidth = lw * .8; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI / 2, L = T * (k % 2 ? 1.6 : 2.4); ctx.moveTo(cx + sx * Math.cos(a) * T * .3, cy + sy * Math.sin(a) * T * .3); ctx.lineTo(cx + sx * Math.cos(a) * L, cy + sy * Math.sin(a) * L); } ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, T * 1.1, sx > 0 ? (sy > 0 ? 0 : -Math.PI / 2) : (sy > 0 ? Math.PI / 2 : Math.PI), sx > 0 ? (sy > 0 ? Math.PI / 2 : 0) : (sy > 0 ? Math.PI : Math.PI * 1.5)); ctx.stroke(); }
      sides4(ctx, W, H, d, T, false, L => { const cx = L / 2, cy = T * .6, s = T * .35; ctx.fillStyle = col2; ctx.beginPath(); ctx.moveTo(cx - s, cy); ctx.lineTo(cx, cy - s * .7); ctx.lineTo(cx + s, cy); ctx.lineTo(cx, cy + s * .7); ctx.closePath(); ctx.fill(); });
      break; }
    case 'greek': { // a running Greek key between two lines
      const T = B, g = T * .16; line(d, lw * 1.4); line(d + T - lw * 1.4, lw * 1.4); ctx.lineWidth = g * .9; ctx.lineJoin = 'miter';
      sides4(ctx, W, H, d + T * .14, T, true, L => { const u = T * .72, n = Math.max(1, Math.floor(L / u)), x0 = (L - n * u) / 2, h = T * .72, q = u / 4;
        ctx.beginPath(); for (let i = 0; i < n; i++) { const x = x0 + i * u; ctx.moveTo(x, h); ctx.lineTo(x, 0); ctx.lineTo(x + 3 * q, 0); ctx.lineTo(x + 3 * q, h * .72); ctx.lineTo(x + q * 1.1, h * .72); ctx.lineTo(x + q * 1.1, h * .36); ctx.lineTo(x + q * 2, h * .36); ctx.moveTo(x, h); ctx.lineTo(x + u, h); } ctx.stroke(); });
      break; }
    case 'scallop': { // a band whose inner edge is a row of half-moons
      const T = B * .8, r = T * .5; ring(ctx, W, H, d, d + r, col); ctx.fillStyle = col;
      sides4(ctx, W, H, d + r, T, false, L => { const n = Math.max(2, Math.round(L / (2 * r))), s = L / n; ctx.beginPath(); for (let i = 0; i <= n; i++) { ctx.moveTo(i * s + r, 0); ctx.arc(i * s, 0, r, 0, Math.PI); } ctx.fill(); });
      break; }
    case 'zigzag': { // rickrack: a thick zigzag braid
      const T = B * .7; ctx.lineWidth = T * .32; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      sides4(ctx, W, H, d, T, false, L => { const p = T * .9, n = Math.max(2, Math.round(L / p)), s = L / n; ctx.beginPath(); ctx.moveTo(0, T * .5); for (let i = 0; i < n; i++) { ctx.lineTo(i * s + s / 2, i % 2 ? T * .82 : T * .18); } ctx.lineTo(L, T * .5); ctx.stroke(); });
      break; }
    case 'checker': { // two rows of squares, like a race flag
      const T = B, s = T / 2; ring(ctx, W, H, d, d + T, col); ctx.fillStyle = col2;
      sides4(ctx, W, H, d, T, true, L => { const n = Math.max(1, Math.round(L / s)), w = L / n; for (let i = 0; i < n; i++) for (let r2 = 0; r2 < 2; r2++) if ((i + r2) % 2) ctx.fillRect(i * w, r2 * s, w, s); });
      break; }
    case 'hazard': { // diagonal stripes in a band
      const T = B; ring(ctx, W, H, d, d + T, col); ctx.fillStyle = col2;
      sides4(ctx, W, H, d, T, true, L => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, L, T); ctx.clip(); const s = T * .7; ctx.beginPath(); for (let x = -T; x < L + T; x += 2 * s) { ctx.moveTo(x, 0); ctx.lineTo(x + s, 0); ctx.lineTo(x + s - T, T); ctx.lineTo(x - T, T); ctx.closePath(); } ctx.fill(); ctx.restore(); });
      break; }
    case 'marquee': { // a band of bulbs; when the poster moves, the light chases round
      const T = B * 1.1, r = T * .24, ctr = d + T / 2; ctx.fillStyle = col; ctx.beginPath(); roundP(ctx, d, d, W - d, H - d, T * .5); roundP(ctx, d + T, d + T, W - d - T, H - d - T, T * .2); ctx.fill('evenodd');
      let k = 0; const step = Math.floor(ph * 36) % 3;
      sides4(ctx, W, H, ctr, 0, false, L => { const n = Math.max(2, Math.round(L / (T * .95))); for (let i = 0; i < n; i++, k++) { const x = L * i / n, lit = (k + step) % 3 !== 0;
        if (lit) { ctx.globalAlpha = .25; circle(x, 0, r * 1.9, shade(col2, .3)); ctx.globalAlpha = 1; } circle(x, 0, r, lit ? shade(col2, .55) : shade(col2, -.45)); } });
      break; }
    case 'film': { // a 35 mm strip along the long sides: sprocket holes and edge numbers; the strip runs when the poster moves
      const F = B * 1.7, land = W > H * 1.05, L = land ? W : H, hs = F * .38, off = ph * hs * 4 % hs;
      ctx.save(); if (land) { ctx.translate(0, H); ctx.rotate(-Math.PI / 2); } const Wl = land ? H : W; // drawn as if upright: strips on the left and right
      for (const x0 of [0, Wl - F]) { ctx.fillStyle = col; ctx.fillRect(x0, 0, F, L); const hx = x0 === 0 ? F * .12 : x0 + F * .66;
        ctx.fillStyle = S.bg; for (let y = -hs + off; y < L; y += hs) { ctx.beginPath(); roundP(ctx, hx, y + hs * .25, hx + F * .22, y + hs * .25 + hs * .5, F * .04); ctx.fill(); }
        const tx = x0 === 0 ? F * .5 : x0 + F * .5, ts = F * .13; for (let y = F * 1.5 - off * 4 % (F * 6); y < L; y += F * 6) { ctx.save(); ctx.translate(tx, y); ctx.rotate(Math.PI / 2); text(Math.round(y / (F * 6) + 12) + '  POSTERIA 400', 0, ts * .35, ts, col2); ctx.restore(); } }
      ctx.restore(); break; }
    case 'oldfilm': { // an old projection: a rounded dark mask, scratches and dust that change with the frames
      const F = B * 1.2; ctx.fillStyle = col; ctx.beginPath(); rectP(ctx, 0, 0, W, H); roundP(ctx, F, F, W - F, H - F, F * 1.6); ctx.fill('evenodd');
      const fr = rng(Math.floor(ph * 48) * 131 + (S.seed % 1000)); ctx.strokeStyle = shade(col2, .5); ctx.lineCap = 'round';
      for (let i = 0, n = 2 + Math.floor(fr() * 4); i < n; i++) { const x = F + fr() * (W - 2 * F), y0 = fr() * H * .4; ctx.globalAlpha = .25 + fr() * .3; ctx.lineWidth = lw * (.4 + fr()); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + (fr() - .5) * mn * .02, y0 + H * (.3 + fr() * .7)); ctx.stroke(); }
      for (let i = 0; i < 14; i++) { ctx.globalAlpha = .3 + fr() * .4; circle(F + fr() * (W - 2 * F), F + fr() * (H - 2 * F), lw * (.4 + fr() * 1.6), fr() < .5 ? col : shade(col2, .6)); }
      ctx.globalAlpha = 1; break; }
    case 'polaroid': { // instant photo paper: an even border, a wide one at the foot (the words may sit on it)
      const s = B * 1.2, wb = LAY && LAY.Z ? Math.min(H - s * 3.4, Math.max(H * .55, LAY.Z.y1 + LAY.F.fs * .8)) : H - s * 3.4, paper = contrastOf(S.bg, '#ffffff') < 1.12 ? '#e9e6df' : '#fbfaf6'; // the window ends above the foot's words ctx.fillStyle = paper; ctx.beginPath(); rectP(ctx, 0, 0, W, H); rectP(ctx, s, s, W - s, wb); ctx.fill('evenodd');
      for (const [k, al] of [[0, .45], [1, .2], [2.2, .1], [3.6, .05]]) { ctx.strokeStyle = 'rgba(0,0,0,' + al + ')'; ctx.lineWidth = lw; ctx.beginPath(); rectP(ctx, s + k * lw, s + k * lw, W - s - k * lw, wb - k * lw); ctx.stroke(); } // the photo's window, its edge in shade
      ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = lw * .8; ctx.beginPath(); rectP(ctx, lw * .4, lw * .4, W - lw * .4, H - lw * .4); ctx.stroke(); break; }
    case 'stamp': { // perforated like a stamp: half-holes all round the edge, a fine line inside
      const p = B * .3, step = p * 2.7; ctx.fillStyle = col; sides4(ctx, W, H, 0, 0, false, L => { const n = Math.max(2, Math.round(L / step)); ctx.beginPath(); for (let i = 0; i <= n; i++) { ctx.moveTo(L * i / n + p, 0); ctx.arc(L * i / n, 0, p, 0, TAU); } ctx.fill(); });
      ctx.strokeStyle = col2; line(B * .85, lw); break; }
    case 'ticket': { // a ticket: notched corners, a dashed edge, a tear line near the foot
      const n = B * 2; ctx.fillStyle = col; for (const [cx, cy] of [[0, 0], [W, 0], [W, H], [0, H]]) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, n, 0, TAU); ctx.fill(); }
      for (const cy of [H * .82]) for (const cx of [0, W]) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, n * .5, 0, TAU); ctx.fill(); }
      ctx.setLineDash([lw * 4, lw * 3]); ctx.lineWidth = lw * 1.4; ctx.beginPath(); roundP(ctx, B * .6, B * .6, W - B * .6, H - B * .6, n * .55); ctx.stroke();
      ctx.lineCap = 'round'; ctx.setLineDash([.01, lw * 3]); ctx.lineWidth = lw * 1.6; ctx.beginPath(); ctx.moveTo(n * .6, H * .82); ctx.lineTo(W - n * .6, H * .82); ctx.stroke(); break; }
    case 'torn': { // torn paper: a ragged edge eaten in from the sheet's edge, with a pale fibre line
      const T = B * 1.3, st = mn * .012;
      const path = (inset, amp, rr) => { const pts = []; for (const [x0, y0, x1, y1] of [[0, 0, W, 0], [W, 0, W, H], [W, H, 0, H], [0, H, 0, 0]]) { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / st)), nx = (y1 - y0) ? (y1 > y0 ? -1 : 1) : 0, ny = (x1 - x0) ? (x1 > x0 ? 1 : -1) : 0;
        for (let i = 0; i < n; i++) { const t = i / n, k = inset + (rr() - .5) * amp; pts.push([lerp(x0, x1, t) + nx * k, lerp(y0, y1, t) + ny * k]); } } return pts; };
      const r1 = rng((S.seed % 1000) + 501), a = path(T * .55, T * .7, r1); ctx.fillStyle = col; ctx.beginPath(); rectP(ctx, 0, 0, W, H); a.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill('evenodd');
      const r2 = rng((S.seed % 1000) + 501), b = path(T * .55 + lw * 1.2, T * .7, r2); ctx.strokeStyle = shade(S.bg, .6); ctx.lineWidth = lw * 1.2; ctx.beginPath(); b.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke(); break; }
    case 'tape': { // four strips of tape across the corners
      const Lt = mn * .26, Wt = mn * .07, z = Wt * .12, e = mn * .045; ctx.fillStyle = col2; ctx.globalAlpha = .82;
      for (const [cx, cy, a] of [[e, e, -Math.PI / 4], [W - e, e, Math.PI / 4], [W - e, H - e, -Math.PI / 4], [e, H - e, Math.PI / 4]]) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a + (R() - .5) * .25); ctx.beginPath(); ctx.moveTo(-Lt / 2, -Wt / 2);
        ctx.lineTo(Lt / 2, -Wt / 2); for (let k = 0; k <= 6; k++) ctx.lineTo(Lt / 2 + (k % 2 ? z : 0), -Wt / 2 + Wt * k / 6); ctx.lineTo(-Lt / 2, Wt / 2); for (let k = 6; k >= 0; k--) ctx.lineTo(-Lt / 2 - (k % 2 ? z : 0), -Wt / 2 + Wt * k / 6); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.globalAlpha = 1; break; }
    case 'comic': { // a sticker: a heavy outline with a hard offset shadow, and a starburst in a corner
      const a = d + lw * 2.5, r = mn * .03, sh = lw * 3; ctx.lineJoin = 'round'; ctx.lineWidth = lw * 4;
      ctx.strokeStyle = col2; ctx.beginPath(); roundP(ctx, a + sh, a + sh, W - a + sh, H - a + sh, r); ctx.stroke(); ctx.strokeStyle = col; ctx.beginPath(); roundP(ctx, a, a, W - a, H - a, r); ctx.stroke();
      const cx = W - a - mn * .02, cy = a + mn * .02, R1 = mn * .07, R2 = mn * .045; ctx.beginPath(); for (let k = 0; k < 24; k++) { const an = k / 24 * TAU - Math.PI / 2, rr = k % 2 ? R2 : R1 * (.85 + R() * .3); ctx.lineTo(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr); } ctx.closePath();
      ctx.fillStyle = col2; ctx.fill(); ctx.lineWidth = lw * 1.6; ctx.stroke(); break; }
    case 'viewfinder': { // a camera's viewfinder: corner brackets, a centre cross, REC, the battery, a running timecode
      const a = d, Lc = mn * .07, w2 = lw * 2; ctx.lineWidth = w2; ctx.lineCap = 'square'; ctx.beginPath();
      for (const [cx, cy, sx, sy] of [[a, a, 1, 1], [W - a, a, -1, 1], [W - a, H - a, -1, -1], [a, H - a, 1, -1]]) { const x = cx + sx * w2 / 2, y = cy + sy * w2 / 2; ctx.moveTo(x, y + sy * Lc); ctx.lineTo(x, y); ctx.lineTo(x + sx * Lc, y); }
      const c = mn * .025; ctx.moveTo(W / 2 - c, H / 2); ctx.lineTo(W / 2 + c, H / 2); ctx.moveTo(W / 2, H / 2 - c); ctx.lineTo(W / 2, H / 2 + c); ctx.stroke();
      const ts = mn * .028, tx = a + Lc * .5, ty = a + Lc * .5 + ts; if (Math.floor(ph * 8) % 2 === 0 || !S.animate) circle(tx + ts * .35, ty - ts * .35, ts * .32, col2); text('REC', tx + ts, ty, ts, col);
      const bx = W - a - Lc * .5 - ts * 1.9, by = ty - ts * .8; ctx.lineWidth = lw; ctx.strokeRect(bx, by, ts * 1.6, ts * .8); ctx.fillStyle = col; ctx.fillRect(bx + ts * 1.6, by + ts * .25, ts * .12, ts * .3); for (let k = 0; k < 3; k++) ctx.fillRect(bx + ts * (.1 + k * .5), by + ts * .1, ts * .4, ts * .6);
      const sec = Math.floor(ph * (loopLen() || 8)), fr2 = Math.floor(ph * (loopLen() || 8) * 24) % 24, tc = '00:00:' + String(sec).padStart(2, '0') + ':' + String(fr2).padStart(2, '0');
      text(tc, W - a - Lc * .5 - (LAY && LAY.F ? textW(LAY.F.ff, tc, ts) : ts * 6), H - a - Lc * .5, ts, col); break; }
  }
  if (div) { const Z = LAY.Z, g = LAY.F.fs * .8, lr = on && OUT_LINES.includes(o) && sides.includes('l'), xa = lr ? d : LAY.F.m, xb = on && OUT_LINES.includes(o) && sides.includes('r') ? W - d : W - LAY.F.m; ctx.strokeStyle = col; ctx.globalAlpha = 1; ctx.setLineDash([]); ctx.lineWidth = lw; ctx.beginPath();
    if (S.outDiv === 'top' || S.outDiv === 'both') { ctx.moveTo(xa, Z.y0 - g); ctx.lineTo(xb, Z.y0 - g); }
    if (S.outDiv === 'foot' || S.outDiv === 'both') { ctx.moveTo(xa, Z.y1 + g); ctx.lineTo(xb, Z.y1 + g); } ctx.stroke(); }
  ctx.restore();
}

/* ---------- sponsors ---------- */
// A line of up to ten logos along the foot of the sheet, each with an optional line of text under it. The rest of
// the poster sits above it. Logos are balanced by eye: a wide one is set lower than a square one (height times
// aspect^-0.35), and the line shrinks as a whole to fit between the margins.
const LOGOS = {}; // id -> {blob, name, c (a raster, at most 1024 px), w, h, opaque, tints}
const spoList = () => (S.sponsors || []).filter(s => s && (LOGOS[s.id] || (s.cap || '').trim()));
function sponsorsGeom(W, H, mn) {
  const list = spoList(); if (!S.spoOn || !list.length) return null;
  const m = mn * S.margin, ff = fontOf(S.frameFont === 'same' ? S.font : S.frameFont), avail = W - 2 * m;
  const build = Lh => { const cs = Lh * .26; let n = 0;
    const slots = list.map(s => { const l = LOGOS[s.id], asp = l ? l.w / l.h : 0, lh = l ? Lh * clamp(asp ** -.35, .55, 1.25) : 0, lw = lh * asp, cap = prep(s.cap || ''), cw = cap ? textW(ff, cap, cs) : 0; if (cap) n++;
      return {id: l ? s.id : null, lw, lh, cap, cw, sw: Math.max(lw, cw)}; });
    const gap = Lh * .9; const sum = slots.reduce((a, s) => a + s.sw, 0) + gap * (slots.length - 1);
    return {Lh, cs, slots, gap, sum, rowH: Math.max(0, ...slots.map(s => s.lh)), capLine: n ? cs * 1.75 : 0}; };
  let g = build(mn * .06 * S.spoSize); if (g.sum > avail) g = build(g.Lh * avail / g.sum);
  const n = g.slots.length; let x, gap = g.gap;
  if (S.spoAlign === 'spread' && n > 1) { gap = (avail - g.sum + g.gap * (n - 1)) / (n - 1); x = m; }
  else x = S.spoAlign === 'l' ? m : S.spoAlign === 'r' ? W - m - g.sum : (W - g.sum) / 2;
  const yb = H - m, h = g.rowH + g.capLine, cy = yb - g.capLine - g.rowH / 2;
  const items = g.slots.map(s => { const o = {id: s.id, x: x + (s.sw - s.lw) / 2, y: cy - s.lh / 2, w: s.lw, h: s.lh, cap: s.cap, cx: x + s.sw / 2, cb: cy + g.rowH / 2 + g.cs * 1.25, cs: g.cs}; x += s.sw + gap; return o; });
  const x0 = Math.min(...items.map(i => Math.min(i.x, i.cx - g.slots[0].sw / 2))), x1 = Math.max(...items.map((i, j) => i.cx + g.slots[j].sw / 2));
  return {reserve: h + Math.max(mn * .03, g.Lh * .6), items, ff, box: [x0, yb - h, x1, yb]};
}
function moveSponsors(SP, dx, dy) { if (!SP || !(dx || dy)) return; for (const i of SP.items) { i.x += dx; i.y += dy; i.cx += dx; i.cb += dy; } SP.box = [SP.box[0] + dx, SP.box[1] + dy, SP.box[2] + dx, SP.box[3] + dy]; }
// A logo in one colour: its shape from its transparency, or for an opaque picture from its darkness.
function logoTint(l, col) {
  if (l.tints[col]) return l.tints[col]; l.tints = {}; // only the colour in use is kept
  const c = document.createElement('canvas'); c.width = l.c.width; c.height = l.c.height; const x = c.getContext('2d'); x.drawImage(l.c, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data, [r, g, b] = hex3(col).map(v => Math.round(v * 255));
  for (let i = 0; i < p.length; i += 4) { const a = l.opaque ? clamp((1 - (p[i] * .299 + p[i + 1] * .587 + p[i + 2] * .114) / 255 - .06) / .84, 0, 1) * 255 : p[i + 3]; p[i] = r; p[i + 1] = g; p[i + 2] = b; p[i + 3] = a; }
  x.putImageData(d, 0, 0); return l.tints[col] = c;
}
function drawSponsors(ctx, SP) {
  if (!SP) return; const capCol = infoCol();
  for (const i of SP.items) {
    const l = i.id && LOGOS[i.id];
    if (l) ctx.drawImage(S.spoColor === 'original' ? l.c : logoTint(l, S.spoColor === 'bg' ? S.bg : C(S.spoColor)), i.x, i.y, i.w, i.h);
    if (i.cap && ctx.editText) ctx.textItem({t: i.cap, x: i.cx, y: i.cb, size: i.cs, al: 'c', tr: 0}, SP.ff, capCol);
    else if (i.cap) { const w = textW(SP.ff, i.cap, i.cs); ctx.fillStyle = capCol; ctx.beginPath(); textPath(ctx, SP.ff, i.cap, i.cx - w / 2, i.cb, i.cs); ctx.fill(); }
  }
}
async function logoFrom(blob, name) {
  let src, w, h;
  if (/svg/.test(blob.type) || /\.svg$/i.test(name)) {
    let txt = await blob.text(); const vb = txt.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    const tag = (txt.match(/<svg[^>]*>/i) || [''])[0];
    if (vb && !/\swidth\s*=\s*["']\s*[\d.]+\s*(px)?\s*["']/i.test(tag)) { const s = 1024 / Math.max(+vb[1], +vb[2]); // no size of its own (or a percentage): drawn 1024 px wide
      txt = txt.replace(tag, tag.replace(/\s(width|height)\s*=\s*("[^"]*"|'[^']*')/gi, '').replace(/<svg/i, `<svg width="${Math.round(vb[1] * s)}" height="${Math.round(vb[2] * s)}"`)); }
    const url = URL.createObjectURL(new Blob([txt], {type: 'image/svg+xml'})); src = new Image(); src.src = url; await src.decode(); URL.revokeObjectURL(url); w = src.naturalWidth || 512; h = src.naturalHeight || 512;
  } else { src = await createImageBitmap(blob); w = src.width; h = src.height; }
  const s = Math.min(1, 1024 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
  const x = c.getContext('2d'); x.drawImage(src, 0, 0, c.width, c.height);
  // trimmed to what it draws (a logo's empty border would throw the line's balance off)
  const d = x.getImageData(0, 0, c.width, c.height).data; let opaque = true; for (let i = 3; i < d.length; i += 4 * 7) if (d[i] < 250) { opaque = false; break; }
  const ink = i => opaque ? d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114 < 235 : d[i + 3] > 8;
  let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1; for (let y = 0; y < c.height; y++) for (let xx = 0; xx < c.width; xx++) if (ink((y * c.width + xx) * 4)) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  let out = c; if (x1 >= x0 && (x1 - x0 + 1 < c.width || y1 - y0 + 1 < c.height)) { out = document.createElement('canvas'); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1; out.getContext('2d').drawImage(c, -x0, -y0); }
  return {blob, name, c: out, w: out.width, h: out.height, opaque, tints: {}};
}

/* ---------- living letters: LivingPath's layers ---------- */
// The idea and the layers (their parameters, their order of work) are Ivan Murit's LivingPath (GPL-3.0,
// github.com/ivangrozny/LivingPath): a glyph is drawn as a picture, worked on by a stack of algorithmic layers,
// and its outline read back. Here the main text's letters are worked on the GPU at one working size (1200 px on
// the sheet's long side, so the preview and the export agree), each layer switchable, then drawn back at full
// size with clean edges. Rewritten for WebGL2; the methods follow LivingPath's plugins, the code is Posteria's.
const LP_TYPES = [
 ['blur', 'Melt (blur)', {radius: [22, 0, 60, 'Blur'], threshold: [.55, .05, .95, 'Threshold']}],
 ['noise', 'Grain (noise)', {border: [10, 0, 40, 'Affects the border'], size: [9, 1, 40, 'Noise size'], amount: [.85, 0, 1, 'Amount'], unity: [3, 0, 20, 'Shape unity'], threshold: [.55, .05, .95, 'Threshold']}],
 ['pixel', 'Pixels', {size: [22, 2, 120, 'Pixel size'], x: [0, 0, 1, 'Across'], y: [0, 0, 1, 'Down']}],
 ['quality', 'Quality loss', {res: [.12, .02, 1, 'Resolution'], sharpen: [3, 0, 10, 'Sharpen', 1], smooth: [1, 0, 1, 'Smooth', 1], threshold: [.5, .05, .95, 'Threshold']}],
 ['weight', 'Weight (dilate, erode)', {amount: [.55, -1, 1, 'Thinner / bolder']}],
 ['poly', 'Facets (polygonize)', {cell: [14, 4, 120, 'Facet size']}],
 ['rd', 'Reaction-diffusion', {size: [.35, .1, 1, 'Scale'], steps: [1500, 0, 4000, 'Growing time', 1], fIn: [.035, .02, .08, 'Feed inside'], fOut: [.052, .02, .08, 'Feed outside'], kIn: [.055, .02, .08, 'Kill inside'], kOut: [.062, .02, .08, 'Kill outside'], threshold: [.35, .05, .95, 'Threshold'], invert: [0, 0, 1, 'Invert', 1]}],
 ['ch', 'Phase separation (Cahn-Hilliard)', {size: [.15, .05, .5, 'Scale'], steps: [600, 0, 3000, 'Recomposition', 1], depth: [1, .5, 2, 'Depth'], noise: [.1, 0, .5, 'Noise'], threshold: [.5, .1, .9, 'Threshold']}]];
const LPT = Object.fromEntries(LP_TYPES.map(t => [t[0], t]));
const lpVals = f => { const o = {}; for (const [k, d] of Object.entries(LPT[f.id][2])) o[k] = f.v && f.v[k] !== undefined ? +f.v[k] : d[0]; return o; };
const lpOn = () => (S.lpFx || []).some(f => LPT[f.id] && !f.off);
const LPX = (() => {
  const VS = `#version 300 es
out vec2 uv; void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); uv = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;
  const H = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform sampler2D t; uniform vec2 R;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`;
  const SRC = {
    init: H + `void main(){ o = vec4(texture(t, uv).a, 0.0, 0.0, 1.0); }`,
    blur: H + `uniform vec2 d; uniform float r;
void main(){ if (r < .5) { o = texture(t, uv); return; } float s = r * .5; int N = int(min(ceil(r * 1.5), 48.0)); float st = r * 1.5 / float(N), a = 0.0, w = 0.0;
  for (int i = -48; i <= 48; i++) { if (i < -N || i > N) continue; float x = float(i) * st, k = exp(-x * x / (2.0 * s * s)); a += texture(t, uv + d * x).r * k; w += k; }
  o = vec4(a / w, 0.0, 0.0, 1.0); }`,
    thresh: H + `uniform float th; void main(){ float m = texture(t, uv).r; o = vec4(smoothstep(th - .06, th + .06, m), 0.0, 0.0, 1.0); }`,
    noise: H + `uniform float sz, amt;
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main(){ float m = texture(t, uv).r; o = vec4(clamp(m + (vn(uv * R / sz) - .5) * amt, 0.0, 1.0), 0.0, 0.0, 1.0); }`,
    pixel: H + `uniform float px; uniform vec2 off;
void main(){ vec2 p = uv * R + off * px; vec2 c = (floor(p / px) + .5) * px - off * px; o = vec4(step(.5, texture(t, c / R).r), 0.0, 0.0, 1.0); }`,
    copy: H + `void main(){ o = texture(t, uv); }`,
    sharp: H + `void main(){ vec2 e = 1.0 / R; float c = texture(t, uv).r;
  float v = 5.0 * c - texture(t, uv + vec2(e.x, 0)).r - texture(t, uv - vec2(e.x, 0)).r - texture(t, uv + vec2(0, e.y)).r - texture(t, uv - vec2(0, e.y)).r;
  o = vec4(clamp(v, 0.0, 1.0), 0.0, 0.0, 1.0); }`,
    up: H + `uniform vec2 Rs; uniform float nearest, th;
void main(){ vec2 q = nearest > .5 ? (floor(uv * Rs) + .5) / Rs : uv; o = vec4(smoothstep(th - .06, th + .06, texture(t, q).r), 0.0, 0.0, 1.0); }`,
    // marching triangles: each cell cut into four triangles around its centre; inside a triangle the value is
    // linear, so every edge it draws is straight
    poly: H + `uniform float cell;
float at(vec2 c){ return texture(t, clamp(c * cell / R, vec2(0), vec2(1))).r; }
void main(){ vec2 p = uv * R / cell, c = floor(p), f = p - c;
  float a = at(c), b = at(c + vec2(1, 0)), d = at(c + vec2(0, 1)), e = at(c + vec2(1, 1)), m = (a + b + d + e) * .25;
  vec2 P, Q; float vp, vq;
  if (f.y <= f.x && f.y <= 1.0 - f.x) { P = vec2(0, 0); Q = vec2(1, 0); vp = a; vq = b; }
  else if (f.x >= f.y && f.x >= 1.0 - f.y) { P = vec2(1, 0); Q = vec2(1, 1); vp = b; vq = e; }
  else if (f.y >= f.x && f.y >= 1.0 - f.x) { P = vec2(1, 1); Q = vec2(0, 1); vp = e; vq = d; }
  else { P = vec2(0, 1); Q = vec2(0, 0); vp = d; vq = a; }
  vec2 C = vec2(.5); vec2 v0 = Q - P, v1 = C - P, v2 = f - P; float den = v0.x * v1.y - v1.x * v0.y;
  float s = (v2.x * v1.y - v1.x * v2.y) / den, u = (v0.x * v2.y - v2.x * v0.y) / den;
  float v = vp * (1.0 - s - u) + vq * s + m * u; float w = fwidth(v) * .7 + 1e-4;
  o = vec4(smoothstep(.5 - w, .5 + w, v), 0.0, 0.0, 1.0); }`,
    // Gray-Scott, as LivingPath's: feed and kill from the letter (inside) and the paper (outside)
    rdinit: H + `void main(){ o = vec4(clamp(.8 + (hash(uv * R) - .5) * .4, 0., 1.), clamp(.2 + (hash(uv * R + 17.0) - .5) * .4, 0., 1.), 0.0, 1.0); }`,
    rd: H + `uniform sampler2D mk; uniform vec4 fk;
void main(){ vec2 e = 1.0 / R; vec4 s = texture(t, uv); float u = s.r, v = s.g;
  vec4 n = texture(t, uv + vec2(0, e.y)) + texture(t, uv - vec2(0, e.y)) + texture(t, uv + vec2(e.x, 0)) + texture(t, uv - vec2(e.x, 0));
  vec4 g = texture(t, uv + e) + texture(t, uv - e) + texture(t, uv + vec2(e.x, -e.y)) + texture(t, uv + vec2(-e.x, e.y));
  vec2 lap = (g.rg * .05 + n.rg * .2) - vec2(u, v); float m = texture(mk, uv).r, F = mix(fk.y, fk.x, m), K = mix(fk.w, fk.z, m), uvv = u * v * v;
  o = vec4(clamp(u + lap.x - uvv + F * (1.0 - u), 0., 1.), clamp(v + lap.y * .5 + uvv - (K + F) * v, 0., 1.), 0.0, 1.0); }`,
    rdout: H + `uniform float th, inv; void main(){ vec4 s = texture(t, uv); float m = clamp(s.r - s.g, 0.0, 1.0); if (inv > .5) m = 1.0 - m; o = vec4(1.0 - smoothstep(th - .06, th + .06, m), 0.0, 0.0, 1.0); }`,
    // Cahn-Hilliard, explicit: mu = f'(c) - kappa lap c, then c += dt lap mu (W 2, kappa .5, as LivingPath's)
    chinit: H + `uniform sampler2D mk; uniform float depth, nz;
float gauss(vec2 p){ float a = max(hash(p), 1e-4), b = hash(p + 31.7); return sqrt(-2.0 * log(a)) * cos(6.2831853 * b); }
void main(){ float m = texture(mk, uv).r; o = vec4(m * depth * .5 + nz * gauss(uv * R), 0.0, 0.0, 1.0); }`,
    chmu: H + `void main(){ vec2 e = 1.0 / R; float c = texture(t, uv).r;
  float lap = texture(t, uv + vec2(e.x, 0)).r + texture(t, uv - vec2(e.x, 0)).r + texture(t, uv + vec2(0, e.y)).r + texture(t, uv - vec2(0, e.y)).r - 4.0 * c;
  o = vec4(c, 4.0 * c * (1.0 - c) * (1.0 - 2.0 * c) - .5 * lap, 0.0, 1.0); }`,
    chstep: H + `void main(){ vec2 e = 1.0 / R; vec4 s = texture(t, uv);
  float lap = texture(t, uv + vec2(e.x, 0)).g + texture(t, uv - vec2(e.x, 0)).g + texture(t, uv + vec2(0, e.y)).g + texture(t, uv - vec2(0, e.y)).g - 4.0 * s.g;
  float c = s.r + .02 * lap; if (!(c == c)) c = .5; o = vec4(clamp(c, -.5, 1.5), 0.0, 0.0, 1.0); }`,
    chout: H + `uniform float th; void main(){ o = vec4(smoothstep(th - .06, th + .06, texture(t, uv).r), 0.0, 0.0, 1.0); }`,
    // back to full size: the worked mask's edge, crisp at any size; the letters' own colours where they were,
    // spread out (a deep mipmap of the letters) where the layers grew them
    fin: H + `uniform sampler2D org; uniform vec3 ink;
void main(){ float v = texture(t, uv).r, w = fwidth(v) * .7 + 1e-4, a = smoothstep(.5 - w, .5 + w, v);
  vec4 c0 = texture(org, uv), cs = textureLod(org, uv, 7.0); vec3 sp = cs.a > .002 ? cs.rgb / cs.a : ink;
  vec3 rgb = c0.a > .5 ? c0.rgb / c0.a : sp; o = vec4(rgb, a); }`
  };
  let gl = null, cv = null, failed = false, P = {}, half = false, tOrg = null, tSrc = null; const T = new Map(); const sims = new Map();
  function init() {
    if (gl || failed) return !!gl;
    try { cv = document.createElement('canvas'); gl = cv.getContext('webgl2', {premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false, depth: false});
      if (!gl) throw new Error('no WebGL2'); half = !!gl.getExtension('EXT_color_buffer_float');
      const mk = (ty, s) => { const h = gl.createShader(ty); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); return h; };
      const vs = mk(gl.VERTEX_SHADER, VS);
      for (const k in SRC) { const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, SRC[k])); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(k + ': ' + gl.getProgramInfoLog(p)); const u = {}; P[k] = {p, u: n => n in u ? u[n] : (u[n] = gl.getUniformLocation(p, n))}; }
      gl.bindVertexArray(gl.createVertexArray()); tOrg = gl.createTexture();
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; P = {}; T.clear(); sims.clear(); });
      return true; } catch (e) { console.warn('Posteria living letters', e); gl = null; failed = true; return false; }
  }
  const param = (t, f) => { gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
  function target(w, h) { const t = gl.createTexture(); param(t, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, half ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f, w, h}; }
  const kill = x => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); };
  function tgt(name, w, h) { let x = T.get(name); if (x && x.w === w && x.h === h) return x; if (x) kill(x); x = target(w, h); T.set(name, x); return x; }
  // one pass: program k into target out (null: the canvas), reading t (unit 0) and extra textures
  function pass(k, out, t, u, extra) {
    const p = P[k]; gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, out ? out.f : null); const w = out ? out.w : cv.width, h = out ? out.h : cv.height; gl.viewport(0, 0, w, h);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u('t'), 0); gl.uniform2f(p.u('R'), w, h); let unit = 1;
    for (const n in extra || {}) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, extra[n]); gl.uniform1i(p.u(n), unit++); }
    for (const n in u || {}) { const v = u[n]; if (Array.isArray(v)) (v.length === 2 ? gl.uniform2f : v.length === 3 ? gl.uniform3f : gl.uniform4f).call(gl, p.u(n), ...v); else gl.uniform1f(p.u(n), v); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let busy = false;
  // src: the letters' layer (device pixels); returns a canvas the same size, or null
  function run(src, chain, key, opts) {
    if (!init()) return null; const slot = opts.slot || 'c'; if (slot === 'c') busy = false;
    // the working scale: the sheet's (1200 px on its long side), also for a part of it (the title's box)
    const sc = opts.scale || Math.min(1, 1200 / Math.max(opts.W, opts.H)), W = Math.max(8, Math.round(opts.W * sc)), Hh = Math.max(8, Math.round(opts.H * sc));
    gl.activeTexture(gl.TEXTURE0); param(tOrg, gl.LINEAR_MIPMAP_LINEAR); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    let A = tgt(slot + 'A', W, Hh), B = tgt(slot + 'B', W, Hh); pass('init', A, tOrg); const swap = () => { const x = A; A = B; B = x; };
    const live = new Set();
    chain.forEach((fx, n) => { const v = lpVals(fx), id = fx.id;
      if (id === 'blur' || id === 'weight') { const r = id === 'blur' ? v.radius : Math.abs(v.amount) * 18; pass('blur', B, A.t, {d: [1 / W, 0], r}); swap(); pass('blur', B, A.t, {d: [0, 1 / Hh], r}); swap();
        pass('thresh', B, A.t, {th: id === 'blur' ? v.threshold : .5 - v.amount * .42}); swap(); }
      else if (id === 'noise') { pass('blur', B, A.t, {d: [1 / W, 0], r: v.border}); swap(); pass('blur', B, A.t, {d: [0, 1 / Hh], r: v.border}); swap(); pass('noise', B, A.t, {sz: v.size, amt: v.amount}); swap();
        pass('blur', B, A.t, {d: [1 / W, 0], r: v.unity}); swap(); pass('blur', B, A.t, {d: [0, 1 / Hh], r: v.unity}); swap(); pass('thresh', B, A.t, {th: v.threshold}); swap(); }
      else if (id === 'pixel') { pass('pixel', B, A.t, {px: v.size, off: [v.x, v.y]}); swap(); }
      else if (id === 'poly') { pass('poly', B, A.t, {cell: v.cell}); swap(); }
      else if (id === 'quality') { const sw = Math.max(2, Math.round(W * v.res * .25)), sh = Math.max(2, Math.round(Hh * v.res * .25)); let a = tgt(slot + 'qa', sw, sh), b = tgt(slot + 'qb', sw, sh);
        pass('copy', a, A.t); for (let i = 0; i < Math.round(v.sharpen); i++) { pass('sharp', b, a.t); const x = a; a = b; b = x; }
        pass('up', B, a.t, {Rs: [sw, sh], nearest: v.smooth > .5 ? 0 : 1, th: v.threshold}); swap(); }
      else if (id === 'rd' || id === 'ch') {
        const sw = Math.max(16, Math.round(W * v.size)), sh = Math.max(16, Math.round(Hh * v.size)), sk = key + ':' + n + ':' + id + ':' + sw + 'x' + sh + ':' + JSON.stringify(id === 'ch' ? [v.depth, v.noise] : []);
        const sn = slot + n; live.add(sn); let s = sims.get(sn);
        if (!s || s.key !== sk) { if (s) { kill(s.a); kill(s.b); kill(s.m); } s = {key: sk, a: target(sw, sh), b: target(sw, sh), m: target(sw, sh), done: 0}; sims.set(sn, s);
          pass('copy', s.m, A.t); if (id === 'rd') pass('rdinit', s.a, A.t); else pass('chinit', s.a, A.t, {depth: v.depth, nz: v.noise}, {mk: s.m.t}); }
        else pass('copy', s.m, A.t); // the letters as they are now: the pattern follows them
        const want = Math.round(v.steps), per = opts.finish ? Infinity : id === 'rd' ? 40 : 30; let k = Math.min(Math.max(0, want - s.done), per);
        if (opts.moving && s.done >= want) k = id === 'rd' ? 8 : 0;
        for (let i = 0; i < k; i++) { if (id === 'rd') pass('rd', s.b, s.a.t, {fk: [v.fIn, v.fOut, v.kIn, v.kOut]}, {mk: s.m.t}); else { pass('chmu', s.b, s.a.t); pass('chstep', s.a, s.b.t); continue; } const x = s.a; s.a = s.b; s.b = x; }
        s.done += k; if (s.done < want) busy = true;
        if (id === 'rd') pass('rdout', B, s.a.t, {th: v.threshold, inv: v.invert}); else pass('chout', B, s.a.t, {th: v.threshold}); swap(); }
    });
    for (const [n, s] of sims) if (n.startsWith(slot) && !live.has(n)) { kill(s.a); kill(s.b); kill(s.m); sims.delete(n); }
    // back at full size (capped at 4096 a side; drawn scaled above that)
    const cs = Math.min(1, 4096 / Math.max(src.width, src.height)); cv.width = Math.round(src.width * cs); cv.height = Math.round(src.height * cs);
    pass('fin', null, A.t, {ink: hex3(opts.ink)}, {org: tOrg});
    return cv;
  }
  // a slot no longer worked: its simulations and targets go
  function drop(slot) { if (!gl) return; for (const [n, s] of sims) if (n.startsWith(slot)) { kill(s.a); kill(s.b); kill(s.m); sims.delete(n); } for (const [n, x] of T) if (n.startsWith(slot)) { kill(x); T.delete(n); } }
  return {run, drop, busy: () => busy};
})();
// The letters' layer, worked by the living layers that are on.
function livingLetters(tc, tx, W, H) {
  const chain = (S.lpFx || []).filter(f => LPT[f.id] && !f.off); if (!chain.length) return;
  const out = LPX.run(tc, chain, JSON.stringify([S.text, S.logoCenter, S.logoId, LAY && [LAY.Z.x0 | 0, LAY.Z.y0 | 0, LAY.Z.x1 | 0, LAY.Z.y1 | 0], S.seed, S.style, S.font, S.split, S.perLine, S.upper, S.blanks, S.jitter, S.gap, S.order, S.stretch, S.pad, S.margin, S.tracking, S.letter, S.frame, W, H]), {W, H, ink: S.ink, moving: S.animate && (S.motion > 0 || S.wobble > 0), finish: exporting});
  if (!out) return; tx.save(); tx.setTransform(1, 0, 0, 1, 0, 0); tx.globalCompositeOperation = 'copy'; tx.drawImage(out, 0, 0, tc.width, tc.height); tx.restore();
}

/* ---------- view ---------- */
const view = $('view'), vctx = view.getContext('2d');
function dims() { const f = FMT[S.format]; return f.w ? [f.w, f.h] : [clamp(+S.cw || 1080, 64, 8000), clamp(+S.ch || 1080, 64, 8000)]; }
let K = 1, dirty = true, settle = 0;
// Zoom: ZOOM null = the whole poster in the window; otherwise CSS pixels per poster pixel (1 = 100%, one poster
// pixel per screen point). The picture is drawn at most 1600 px on its long side when fitted, 4096 when zoomed.
let ZOOM = null, fitScale = 1;
const zmin = () => Math.min(fitScale, .05), zmax = 4;
const zToR = z => Math.log(z / zmin()) / Math.log(zmax / zmin()), rToZ = r => zmin() * Math.pow(zmax / zmin(), r);
function fit() { const st = $('scroller'); const [W, H] = dims(); const bw = st.clientWidth - 48, bh = st.clientHeight - 76; fitScale = Math.max(.01, Math.min(bw / W, bh / H));
  const sc = ZOOM === null ? fitScale : ZOOM; const cw = Math.max(40, Math.floor(W * sc)), chh = Math.max(40, Math.floor(H * sc));
  view.style.width = cw + 'px'; view.style.height = chh + 'px'; const dpr = Math.min(2, window.devicePixelRatio || 1); K = Math.min(cw * dpr / W, (ZOOM === null || ZOOM <= fitScale ? 1600 : 4096) / Math.max(W, H)); view.width = Math.round(W * K); view.height = Math.round(H * K);
  $('badge').textContent = (FMT[S.format].w ? FMT[S.format].g + ' ' + FMT[S.format].l + ', ' : '') + W + ' × ' + H + ' px'; dirty = true; zoomUI(); }
function zoomUI() { const z = ZOOM === null ? fitScale : ZOOM; $('zRange').value = zToR(z); $('zVal').textContent = ZOOM === null ? 'Fit' : Math.round(z * 100) + '%';
  // zoomed in: the navigator (unless hidden), and room to scroll the poster's far edges out from under it and the bar
  const sc = $('scroller'), big = view.offsetWidth > sc.clientWidth - 40 || view.offsetHeight > sc.clientHeight - 70; $('nav').hidden = !big || navOff;
  const nw = nav.hidden ? 0 : 196, nh = nav.hidden ? 0 : 190; view.style.marginRight = big ? 'max(0px, ' + nw + 'px)' : ''; view.style.marginBottom = big ? (nh + 40) + 'px' : '';
  $('zNav').hidden = !big; $('zNav').setAttribute('aria-pressed', String(!navOff)); drawNav(); }
let navOff = false;
// Zoom to z, keeping the poster point under (cx, cy) (screen coordinates; default the window's centre) where it is.
function setZoom(z, cx, cy) {
  const sc = $('scroller'), r = sc.getBoundingClientRect(); if (cx === undefined) { cx = r.left + r.width / 2; cy = r.top + r.height / 2; }
  const v = view.getBoundingClientRect(), u = (cx - v.left) / v.width, w = (cy - v.top) / v.height;
  z = clamp(z, zmin(), zmax); ZOOM = Math.abs(z - fitScale) < .002 ? null : z; fit();
  const v2 = view.getBoundingClientRect(); sc.scrollLeft += (v2.left + u * v2.width) - cx; sc.scrollTop += (v2.top + w * v2.height) - cy; drawNav();
}
const nav = $('nav'), nctx = nav.getContext('2d');
// The navigator: the whole poster, small, with the part on screen framed; drag in it to move around.
function drawNav() {
  if (nav.hidden || !LAY) return; const [W, H] = dims(), nw = Math.round(W >= H ? 168 : 168 * W / H), nh = Math.round(nw * H / W);
  if (nav.width !== nw * 2) { nav.width = nw * 2; nav.height = nh * 2; nav.style.width = nw + 'px'; nav.style.height = nh + 'px'; }
  nctx.drawImage(view, 0, 0, nav.width, nav.height);
  const sc = $('scroller'), v = view.getBoundingClientRect(), r = sc.getBoundingClientRect();
  const x0 = clamp((r.left - v.left) / v.width, 0, 1), y0 = clamp((r.top - v.top) / v.height, 0, 1), x1 = clamp((r.right - v.left) / v.width, 0, 1), y1 = clamp((r.bottom - v.top) / v.height, 0, 1);
  nctx.fillStyle = '#0007'; nctx.beginPath(); nctx.rect(0, 0, nav.width, nav.height); nctx.rect(x0 * nav.width, y0 * nav.height, (x1 - x0) * nav.width, (y1 - y0) * nav.height); nctx.fill('evenodd');
  const rr = [x0 * nav.width, y0 * nav.height, (x1 - x0) * nav.width, (y1 - y0) * nav.height]; nctx.strokeStyle = '#000'; nctx.lineWidth = 6; nctx.strokeRect(...rr); nctx.strokeStyle = '#fff'; nctx.lineWidth = 3; nctx.strokeRect(...rr);
}
{ const sc = $('scroller'); let navDrag = false;
  const navTo = e => { const r = nav.getBoundingClientRect(), u = clamp((e.clientX - r.left) / r.width, 0, 1), w = clamp((e.clientY - r.top) / r.height, 0, 1);
    sc.scrollLeft = u * view.offsetWidth + view.offsetLeft - sc.clientWidth / 2; sc.scrollTop = w * view.offsetHeight + view.offsetTop - sc.clientHeight / 2; drawNav(); };
  nav.addEventListener('pointerdown', e => { navDrag = true; try { nav.setPointerCapture(e.pointerId); } catch (er) {} navTo(e); });
  nav.addEventListener('pointermove', e => { if (navDrag) navTo(e); });
  nav.addEventListener('pointerup', () => navDrag = false); nav.addEventListener('pointercancel', () => navDrag = false);
  sc.addEventListener('scroll', drawNav);
  // Ctrl (or a pinch on a trackpad) and the wheel: zoom where the pointer is
  sc.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); const z = ZOOM === null ? fitScale : ZOOM; setZoom(z * Math.exp(-e.deltaY * .0025), e.clientX, e.clientY); }, {passive: false});
  // the middle button drags the view around
  let pan = null; sc.addEventListener('pointerdown', e => { if (e.button !== 1) return; e.preventDefault(); pan = {x: e.clientX, y: e.clientY, l: sc.scrollLeft, t: sc.scrollTop}; sc.classList.add('panning'); try { sc.setPointerCapture(e.pointerId); } catch (er) {} });
  sc.addEventListener('pointermove', e => { if (!pan) return; sc.scrollLeft = pan.l - (e.clientX - pan.x); sc.scrollTop = pan.t - (e.clientY - pan.y); });
  const endPan = () => { pan = null; sc.classList.remove('panning'); }; sc.addEventListener('pointerup', endPan); sc.addEventListener('pointercancel', endPan);
  $('zRange').oninput = () => setZoom(rToZ(+$('zRange').value)); $('zIn').onclick = () => setZoom((ZOOM === null ? fitScale : ZOOM) * 1.25); $('zOut').onclick = () => setZoom((ZOOM === null ? fitScale : ZOOM) / 1.25);
  $('zFit').onclick = () => { ZOOM = null; fit(); }; $('zNav').onclick = () => { navOff = !navOff; zoomUI(); }; $('z100').onclick = () => setZoom(1);
}
const ro = new ResizeObserver(fit); ro.observe($('scroller'));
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
// Unlocked elements: outlined on the preview, dragged with the pointer, put back with a double click.
let SEL = 'title', dragEl = null, hoverEl = null;
// raw: the exact boxes (for snapping); otherwise padded a little (easier to grab, and to see)
function elBoxes(raw) {
  if (!LAY) return []; const out = [], g = {};
  if (S.frame !== 'off') for (const it of LAY.F.items) { const b = itemBox(it, LAY.F.ff); g[it.k] = g[it.k] ? union(g[it.k], b) : b; }
  for (const k of TEXT_ELS) if (g[k]) { const p = raw ? 0 : LAY.F.fs * .3; out.push({k, b: [g[k][0] - p, g[k][1] - p, g[k][2] + p, g[k][3] + p]}); }
  if (LAY.sp) { const p = raw ? 0 : LAY.F.fs * .3, b = LAY.sp.box; out.push({k: 'sponsors', b: [b[0] - p, b[1] - p, b[2] + p, b[3] + p]}); }
  if (LAY.logo) { const L = LAY.logo, p = raw ? 0 : Math.min(L.w, L.h) * .12; out.push({k: 'logo', b: [L.x - p, L.y - p, L.x + L.w + p, L.y + L.h + p]}); }
  if (LAY.qr) { const Q = LAY.qr, q = raw ? 0 : Q.v / Q.n * 4, b = [Q.x - q, Q.y - q, Q.x + Q.v + q, Q.y + Q.v + q]; out.push({k: 'qr', b: Q.c ? union(b, Q.c.box) : b}); }
  return out;
}
// Magnetic guides: while dragging, an element's edges and centre snap to the sheet's edges, margins and
// centre lines, to the main text's area, and to the other elements' edges and centres (Alt: no snapping).
function snapTargets(k) {
  const W = LAY.W, H = LAY.H, m = LAY.F.m, Z = LAY.Z, xs = [[0], [m], [W / 2, 'c'], [W - m], [W], [Z.x0], [Z.x1]], ys = [[0], [m], [H / 2, 'c'], [H - m], [H], [Z.y0], [Z.y1]];
  const tied = LAY.logo && LAY.logo.attached && (k === 'title' || k === 'logo'); // a logo beside the title moves with it
  for (const o of elBoxes(true)) if (o.k !== k && !(tied && (o.k === 'title' || o.k === 'logo'))) { const b = o.b; xs.push([b[0], o.k], [(b[0] + b[2]) / 2, o.k], [b[2], o.k]); ys.push([b[1], o.k], [(b[1] + b[3]) / 2, o.k], [b[3], o.k]); }
  return {xs, ys};
}
function snapMove(d, dx, dy) {
  const th = 7 * LAY.W / Math.max(1, view.clientWidth), b = d.b0, guides = [];
  const axis = (lo, hi, delta, ts) => { const es = [lo + delta, (lo + hi) / 2 + delta, hi + delta]; let best = null;
    for (const e of es) for (const t of ts) { const dd = t[0] - e; if (Math.abs(dd) < th && (!best || Math.abs(dd) < Math.abs(best))) best = dd; }
    if (best === null) return [delta, []]; const nd = delta + best, hit = [];
    for (const e of [lo + nd, (lo + hi) / 2 + nd, hi + nd]) for (const t of ts) if (Math.abs(t[0] - e) < .5 && !hit.includes(t[0])) hit.push(t[0]);
    return [nd, hit]; };
  const [nx, gx] = axis(b[0], b[2], dx, d.t.xs), [ny, gy] = axis(b[1], b[3], dy, d.t.ys);
  gx.forEach(x => guides.push(['v', x])); gy.forEach(y => guides.push(['h', y])); return {dx: nx, dy: ny, guides};
}
const posterPt = e => { const r = view.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * LAY.W, (e.clientY - r.top) / r.height * LAY.H]; };
function hitEl(e) { if (!LAY) { const [W, H] = dims(); layout(W, H); } const [x, y] = posterPt(e); const bs = elBoxes().filter(o => E(o.k).open);
  for (let i = bs.length - 1; i >= 0; i--) { const b = bs[i].b; if (x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3]) return bs[i].k; } return null; }
function drawOverlay(x) {
  const open = elBoxes().filter(o => E(o.k).open); if (!open.length) return;
  const u = view.width / Math.max(1, view.clientWidth) / K; // poster units in a screen pixel
  x.save(); x.setTransform(K, 0, 0, K, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  if (dragEl && dragEl.guides) { x.setLineDash([]); x.lineWidth = 1.5 * u; x.strokeStyle = '#ff2bd6'; x.beginPath();
    for (const [o, v] of dragEl.guides) { if (o === 'v') { x.moveTo(v, 0); x.lineTo(v, LAY.H); } else { x.moveTo(0, v); x.lineTo(LAY.W, v); } } x.stroke(); }
  for (const o of open) { const [x0, y0, x1, y1] = o.b, on = o.k === SEL || o.k === hoverEl || (dragEl && dragEl.k === o.k);
    if (on) { x.fillStyle = 'rgba(255,75,31,.12)'; x.fillRect(x0, y0, x1 - x0, y1 - y0); }
    x.setLineDash([]); x.lineWidth = 4 * u; x.strokeStyle = 'rgba(0,0,0,.5)'; x.strokeRect(x0, y0, x1 - x0, y1 - y0);
    x.setLineDash([7 * u, 4 * u]); x.lineWidth = (on ? 2.5 : 1.5) * u; x.strokeStyle = '#ff4b1f'; x.strokeRect(x0, y0, x1 - x0, y1 - y0);
    const name = window.I18N ? I18N.t(ELNAME[o.k]) : ELNAME[o.k]; x.font = '600 ' + 12 * u + 'px Archivo, system-ui, sans-serif'; const tw = x.measureText(name).width + 12 * u, ty = y0 - 18 * u < 0 ? y1 : y0 - 18 * u;
    x.setLineDash([]); x.fillStyle = '#ff4b1f'; x.fillRect(x0, ty, tw, 18 * u); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(name, x0 + 6 * u, ty + 9.5 * u); }
  x.restore();
}
function putBack(k) { if (k === 'qr') S.qrSpot = 'auto'; else setEl(k, {dx: 0, dy: 0}); LAY = null; dirty = true; commit(); syncUI(); }
view.addEventListener('dblclick', e => { const k = hitEl(e); if (k) { e.preventDefault(); putBack(k); } });
view.addEventListener('pointerdown', e => {
  if (e.button !== 0) return; // the middle button pans the view, the right one does nothing here
  const k = hitEl(e);
  if (k) { e.preventDefault(); const [x, y] = posterPt(e); let qx = S.qrX, qy = S.qrY;
    if (k === 'qr' && S.qrSpot !== 'custom' && LAY.qr) { const Q = LAY.qr; qx = (Q.x + Q.v / 2) / LAY.W; qy = (Q.y + Q.v / 2) / LAY.H; }
    const e0 = E(k), b0 = (elBoxes(true).find(o => o.k === k) || {}).b; dragEl = {k, x, y, dx: +e0.dx || 0, dy: +e0.dy || 0, qx, qy, b0, t: snapTargets(k), guides: null}; try { view.setPointerCapture(e.pointerId); } catch (err) {}
    if (SEL !== k) { SEL = k; syncUI(); } dirty = true; return; }
  const t = pointerTarget(e); if (!t) return; e.preventDefault(); drawing = t.src; try { view.setPointerCapture(e.pointerId); } catch (err) {} sendPtr(t, 'down', e); });
view.addEventListener('pointermove', e => {
  if ((dragEl || drawing) && e.pointerType === 'mouse' && !(e.buttons & 1)) { ptrEnd('up')(e); return; } // the button came up elsewhere
  if (!LAY) { const [W, H] = dims(); layout(W, H); }
  if (dragEl) { const [x, y] = posterPt(e), d = dragEl, W = LAY.W, H = LAY.H; let mx = x - d.x, my = y - d.y;
    if (d.b0 && !e.altKey) { const s = snapMove(d, mx, my); mx = s.dx; my = s.dy; d.guides = s.guides; } else d.guides = null;
    if (d.k === 'qr') { S.qrSpot = 'custom'; S.qrX = clamp(d.qx + mx / W, 0, 1); S.qrY = clamp(d.qy + my / H, 0, 1); }
    else setEl(d.k, {dx: clamp(d.dx + mx / W, -1, 1), dy: clamp(d.dy + my / H, -1, 1)});
    LAY = null; dirty = true; return; }
  if (!drawing) { const h = hitEl(e); if (h !== hoverEl) { hoverEl = h; dirty = true; } view.style.cursor = h ? 'move' : pointerTarget(e) ? 'crosshair' : ''; return; } const t = pointerTarget(e); if (t && t.src === drawing) sendPtr(t, 'move', e); });
function ptrEnd(phase) { return e => { if (dragEl) { dragEl = null; dirty = true; commit(); syncUI(); return; } if (!drawing) return; const t = pointerTarget(e) || {src: drawing, u: 0, v: 0}; t.src = drawing; t.slot = null; sendPtr(t, phase, e); drawing = null; }; }
view.addEventListener('pointerleave', () => { if (hoverEl && !dragEl) { hoverEl = null; dirty = true; } });
view.addEventListener('pointerup', ptrEnd('up')); view.addEventListener('pointercancel', ptrEnd('cancel'));
view.style.touchAction = 'none';
let t0 = performance.now(), paused = false, recording = null;
/* ---------- sound: a file, its excerpt, its analysis, and audioreactivity ---------- */
// A sound file is decoded once and analysed into curves at 50 frames a second: level, attacks (spectral flux and
// onsets), brightness (spectral centroid), noisiness (spectral flatness), roughness (the envelope fluctuating at 20 to 150 Hz), spread,
// eight bands, stereo position, and gesture shapes read from them (attack impulses, iteration density, held sound,
// release, tail). The poster reads them at its own moment, so the preview and every export show the same thing.
// The excerpt (start and end) sets the video's length and the motion's loop.
// Laws, after research on audiovisual relations (see the README): Gestures is the main one and the only one on at
// first (few links, each legible). Attacks are sorted by strength: weak ones move details, medium ones the letters,
// strong ones the whole layout, which arrives on them (the file is known ahead) and goes back as the sound rings out,
// in three ways in turn. Timbre, Transformations and Bands are further laws, off at first. The relation (together,
// following the shape, holding back) and its looseness say how the picture keeps to the sound; silence has its own
// behaviour; a steady beat can set the motion's pace; section changes can recompose the poster. The ground (its
// colour, the background picture, the grain) stays out of it. A matrix routes any curve to any parameter, and a
// suggestion proposes a few routes from the sound's character, each with its reason.
const AUD = {has: false, blob: null, name: '', buf: null, dur: 0, F: null, fps: 50, peaks: null, ctx: null, node: null, gain: null, startAt: 0, playing: false, smoothKey: '', SM: null};
const AFEAT = [['level', 'Level'], ['attack', 'Attacks'], ['bright', 'Brightness'], ['noise', 'Noise'], ['rough', 'Rough'], ['spread', 'Wide spectrum'], ['iter', 'Busy'], ['sustain', 'Held sound'], ['release', 'Falling'], ['tail', 'Ringing'], ['pan', 'Stereo position'], ['low', 'Low band'], ['midb', 'Middle band'], ['high', 'High band']];
const ADEST = [['motion', 'Motion'], ['wobble', 'Letter wobble'], ['drift', 'Shape drift'], ['grain', 'Grain (whole sheet)'], ['misreg', 'Misregistration'], ['hue', 'Accent hue (a convention)'], ['light', 'Accent lightness'], ['zoom', 'Picture zoom'], ['blur', 'Picture blur'], ['trails', 'Trails'], ['frag', 'Fragmentation'], ['sway', 'Sway (left, right)'], ['pulse', 'Letters pulse']];
const audioOn = () => AUD.has && !!AUD.F;
const segOf = () => { const a = clamp(+S.audioStart || 0, 0, Math.max(0, AUD.dur - .5)), e0 = +S.audioEnd > 0 ? +S.audioEnd : AUD.dur; const b = clamp(e0, a + .5, Math.min(AUD.dur, a + 60)); return [a, b]; };
const loopLen = () => audioOn() ? (([a, b]) => b - a)(segOf()) : S.loop;
let AT = 0; // the sound's moment the poster shows (seconds in the file)
let BASECOL = null; // the accents before the sound moved them: the background picture keeps them
// a real FFT (radix 2, in place)
function fftMag(re, im, N) {
  for (let i = 1, j = 0; i < N; i++) { let bit = N >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= N; len <<= 1) { const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < N; i += len) { let cr = 1, ci = 0; for (let k = 0; k < len / 2; k++) { const p = i + k, q = p + len / 2, tr = re[q] * cr - im[q] * ci, ti = re[q] * ci + im[q] * cr; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; const nc = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nc; } } }
}
// The file measured once, raw: nothing here depends on the excerpt.
async function analyseAudio(buf) {
  const sr = buf.sampleRate, L = buf.getChannelData(0), R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : L, n = L.length, fps = 50, hop = Math.round(sr / fps), N = 2048, nf = Math.max(1, Math.floor(n / hop));
  const win = new Float32Array(N); for (let i = 0; i < N; i++) win[i] = .5 - .5 * Math.cos(TAU * i / (N - 1));
  const names = ['level', 'flux', 'bright', 'noise', 'rough', 'spread', 'pan', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], F = {}; for (const k of names) F[k] = new Float32Array(nf);
  // roughness, by a simple proxy: how fast the level flickers (about 15 to 90 times a second, as two close tones
  // beating do). Two-pole envelopes, fast and slow; their difference against the slow one.
  const rFl = new Float32Array(nf), rSl = new Float32Array(nf); { const af = Math.exp(-TAU * 90 / sr), as = Math.exp(-TAU * 15 / sr); let f1 = 0, f2 = 0, s1 = 0, s2 = 0;
    for (let i = 0; i < n; i++) { const v = Math.abs((L[i] + R[i]) * .5); f1 = v + (f1 - v) * af; f2 = f1 + (f2 - f1) * af; s1 = v + (s1 - v) * as; s2 = s1 + (s2 - s1) * as; const f = Math.min(nf - 1, Math.floor(i / hop)); rFl[f] += Math.abs(f2 - s2); rSl[f] += s2; } }
  const re = new Float32Array(N), im = new Float32Array(N), prev = new Float32Array(N / 2), mag = new Float32Array(N / 2), bin = sr / N;
  const edges = [40, 90, 180, 350, 700, 1400, 2800, 5600, 16000].map(f => Math.min(N / 2 - 1, Math.round(f / bin))), lo = Math.round(100 / bin), hi = Math.min(N / 2 - 1, Math.round(8000 / bin)), h2 = hop >> 1;
  for (let f = 0; f < nf; f++) {
    const c = f * hop; let sl = 0, sr2 = 0;
    for (let i = 0; i < N; i++) { const j = c + i - N / 2, v = j >= 0 && j < n ? (L[j] + R[j]) * .5 : 0; re[i] = v * win[i]; im[i] = 0; }
    for (let i = -h2; i < hop - h2; i++) { const j = c + i; if (j >= 0 && j < n) { sl += L[j] * L[j]; sr2 += R[j] * R[j]; } } // the level around the same centre as the spectrum
    F.level[f] = Math.sqrt((sl + sr2) / (2 * hop)); F.pan[f] = sl + sr2 > 1e-9 ? (Math.sqrt(sr2) - Math.sqrt(sl)) / (Math.sqrt(sr2) + Math.sqrt(sl)) : 0;
    fftMag(re, im, N); let sm = 0, sf = 0, flux = 0, lg = 0, am = 0, cnt = 0;
    for (let k = 1; k < N / 2; k++) { const m = Math.hypot(re[k], im[k]); mag[k] = m; sm += m; sf += m * k * bin; const d = Math.log1p(m * 10) - Math.log1p(prev[k] * 10); if (d > 0) flux += d; prev[k] = m;
      if (k >= lo && k <= hi) { lg += Math.log(m + 1e-9); am += m; cnt++; } }
    const cen = sm > 1e-9 ? sf / sm : 0; let sp = 0; if (sm > 1e-9) { for (let k = 1; k < N / 2; k++) sp += (k * bin - cen) ** 2 * mag[k]; sp = Math.sqrt(sp / sm); }
    F.flux[f] = flux; F.bright[f] = cen > 50 ? clamp(Math.log2(cen / 50) / Math.log2(16000 / 50), 0, 1) : 0; F.noise[f] = cnt && am > 1e-9 ? clamp(Math.exp(lg / cnt) / (am / cnt), 0, 1) : 0;
    F.rough[f] = rSl[f] > 1e-6 * hop ? clamp((rFl[f] / rSl[f] - .12) / .3, 0, 1) : 0; /* absolute: two tones 30 Hz apart about .9; a pure tone above about 80 Hz 0, a very deep one (40 to 55 Hz) .15 to .4 */
    F.spread[f] = sp; if (F.level[f] < 1e-4) { F.noise[f] = 0; F.bright[f] = 0; F.rough[f] = 0; }
    for (let b = 0; b < 8; b++) { let e = 0; for (let k = edges[b]; k < edges[b + 1]; k++) e += mag[k] * mag[k]; F['b' + b][f] = Math.sqrt(e); }
    if (f % 400 === 399) await new Promise(r => setTimeout(r)); // let the page breathe on long files
  }
  // Attacks: a peak of the spectral flux that stands out of its surroundings (the local median plus three times the
  // local deviation, plus a floor that a steady tone never reaches), where at least one band really rises (3 dB in
  // 60 ms). Each keeps how much the level jumps there: its strength is set later, against the excerpt's loud level.
  const cand = []; let bmax = 0; for (let b = 0; b < 8; b++) for (let i = 0; i < nf; i++) if (F['b' + b][i] > bmax) bmax = F['b' + b][i]; const eps = bmax * 1e-3 + 1e-9;
  for (let i = 1; i < nf - 1; i++) { const x = F.flux[i]; if (x < 2.5 || x < F.flux[i - 1] || x <= F.flux[i + 1]) continue;
    const w = []; for (let j = Math.max(0, i - 10); j <= Math.min(nf - 1, i + 10); j++) w.push(F.flux[j]); w.sort((p, q) => p - q); const med = w[w.length >> 1], dv = w.map(v => Math.abs(v - med)).sort((p, q) => p - q)[w.length >> 1];
    const th = med + 3 * dv + 2.5; if (x <= th) continue;
    let rise = 0; for (let b = 0; b < 8; b++) { const B = F['b' + b], r = 20 * Math.log10((Math.max(B[i], B[Math.min(nf - 1, i + 1)]) + eps) / (B[Math.max(0, i - 2)] + eps)); if (r > rise) rise = r; } if (rise < 3) continue;
    const jump = Math.max(0, Math.max(F.level[i], F.level[Math.min(nf - 1, i + 1)], F.level[Math.min(nf - 1, i + 2)]) - F.level[Math.max(0, i - 2)]);
    const last = cand[cand.length - 1]; if (last && i - last.i < 3) { if (jump > last.r) { last.i = i; last.r = jump; } continue; } // 60 ms apart at least: the stronger of two
    cand.push({i, r: jump}); }
  F.cand = cand;
  const pk = new Float32Array(800); for (let i = 0; i < n; i++) { const c2 = Math.floor(i / n * 800), v = Math.abs((L[i] + R[i]) * .5); if (v > pk[c2]) pk[c2] = v; }
  return {F, fps, nf, peaks: pk};
}
// The curves the poster reads, on the excerpt's own scale: level, flux, spread and the bands run 0 to 1 at the
// excerpt's 98th percentile (a quiet excerpt of a loud file moves the poster as much as a loud one); brightness,
// noise, roughness and stereo position are absolute. Then the shapes in time: attacks (each with its strength among
// the excerpt's attacks), busy (attacks a second, counted behind the moment), held, falling, ringing.
function derived() {
  const [a, b] = segOf(), key = AUD.name + '|' + AUD.dur + '|' + a.toFixed(2) + '|' + b.toFixed(2); if (AUD.D && (AUD.D.key === key || AUD.dragging)) return AUD.D;
  const F = AUD.F, fps = AUD.fps, nf = F.level.length, i0 = Math.max(0, Math.floor(a * fps)), i1 = Math.min(nf, Math.ceil(b * fps)), D = {key};
  const pct = (arr, lo, hi, q) => { const v = []; for (let i = lo; i < hi; i++) if (arr[i] > 0) v.push(arr[i]); if (!v.length) return 0; v.sort((x, y) => x - y); return v[Math.min(v.length - 1, Math.floor(v.length * q))]; };
  for (const k of ['level', 'flux', 'spread', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7']) { const m = Math.max(pct(F[k], i0, i1, .98), pct(F[k], 0, nf, .98) * .05) || 1, o = new Float32Array(nf); /* never more than 26 dB of lift: silence stays silence */
    for (let i = 0; i < nf; i++) o[i] = clamp(F[k][i] / m, 0, 1); D[k] = o; }
  for (const k of ['bright', 'noise', 'rough', 'pan']) D[k] = F[k];
  // an attack's strength: how much the level jumps, against the excerpt's biggest jump or its loud level, whichever
  // is larger (square root: 20 dB less is about a third; the flicker of a steady noise stays weak)
  let lref = Math.max(pct(F.level, i0, i1, .98), pct(F.level, 0, nf, .98) * .05) || 1; for (const o of F.cand) if (o.i >= i0 && o.i < i1 && o.r > lref) lref = o.r;
  const on = F.cand.map(o => ({i: o.i, s: clamp(Math.sqrt(o.r / lref), .05, 1)})), att = new Float32Array(nf); D.onsets = on;
  for (const o of on) for (let i = o.i; i < Math.min(nf, o.i + fps); i++) att[i] = Math.max(att[i], o.s * Math.exp(-(i - o.i) / (fps * .12)));
  const busy = new Float32Array(nf), sus = new Float32Array(nf), rel = new Float32Array(nf), tail = new Float32Array(nf), oc = new Float32Array(nf + 1), lv5 = new Float32Array(nf);
  { let k = 0; for (let i = 0; i <= nf; i++) { while (k < on.length && on[k].i < i) k++; oc[i] = k; } }
  { let acc = 0; for (let i = 0; i < nf; i++) { acc += D.level[i]; if (i >= 5) acc -= D.level[i - 5]; lv5[i] = acc / Math.min(5, i + 1); } } // the level over the last 0.1 s
  const dB = i => 20 * Math.log10(lv5[Math.max(0, i)] + 1e-4);
  for (let i = 0; i < nf; i++) { const p = Math.max(0, i + 1 - fps); busy[i] = clamp((oc[i + 1] - oc[p]) / 8, 0, 1); // attacks in the second behind, 8 = full
    const lv = lv5[i], d = i >= 10 ? dB(i) - dB(i - 10) : 0; // dB over 0.2 s, on the averaged level: a steady noise reads steady
    sus[i] = clamp(lv * 1.3, 0, 1) * (1 - clamp(Math.abs(d) / 3, 0, 1)) * (1 - att[i]); rel[i] = d < -2 ? clamp(-d / 18, 0, 1) * clamp(lv5[Math.max(0, i - 10)] * 3, 0, 1) : 0;
  }
  // ringing: what is left of a sound after its attack, while it keeps falling; it ends when the level rises again or is gone
  { let k = 0, ring = false, at0 = 0; for (let i = 0; i < nf; i++) { while (k < on.length && on[k].i <= i) { if (on[k].s >= .3) { ring = true; at0 = on[k].i; } k++; }
      const lv = lv5[i], d = i >= 10 ? dB(i) - dB(i - 10) : 0; if ((d > 1.5 && i - at0 > 15) || (lv < .02 && d <= 0)) ring = false; tail[i] = ring && d < -.5 && att[i] < .5 ? clamp(lv * 2.5, 0, 1) : 0; }
    const t2 = tail.slice(); let acc = 0; for (let i = 0; i < nf; i++) { acc += t2[i]; if (i >= 8) acc -= t2[i - 8]; tail[i] = acc / Math.min(8, i + 1); } }
  D.attack = att; D.iter = busy; D.sustain = sus; D.release = rel; D.tail = tail;
  D.low = D.b0.map((v, i) => (v + D.b1[i]) / 2); D.midb = D.b2.map((v, i) => (v + D.b3[i] + D.b4[i]) / 3); D.high = D.b5.map((v, i) => (v + D.b6[i] + D.b7[i]) / 3);
  // a running sum of the level (with a floor), for motion that advances with the sound
  const cum = new Float32Array(nf + 1); for (let i = 0; i < nf; i++) cum[i + 1] = cum[i] + .08 + D.level[i]; D.cum = cum;
  // silence: under 2.5 % of the excerpt's loud level for a quarter of a second or more
  const sil = new Uint8Array(nf); { let run = 0; for (let i = 0; i <= nf; i++) { if (i < nf && lv5[i] < .025) { run++; continue; } if (run >= 12) for (let j = i - run; j < i; j++) sil[j] = 1; run = 0; } }
  D.lv5 = lv5; D.sil = sil; D.brightMid = pct(F.bright, i0, i1, .5) || .5; // the excerpt's usual brightness: timbre reads the change from it
  D.beat = beatOf(on, i0, i1, fps); D.sections = sectionsOf(D, on, i0, i1, fps);
  AUD.D = D; return D;
}
// A steady beat, if there is one: the period that best repeats the attacks (60 to 180 a minute), the grid's place,
// and the share of the attacks that fall on it (the confidence). Beatless sound gets none: no pulse is imposed on it.
const BEAT_OK = .7;
function beatOf(on, i0, i1, fps) {
  const n = i1 - i0, ons = on.filter(o => o.i >= i0 && o.i < i1 && o.s >= .2); if (n < fps * 4 || ons.length < 6) return null;
  const e = new Float32Array(n); for (const o of ons) { const j = o.i - i0; e[j] += o.s; if (j > 0) e[j - 1] += o.s * .5; if (j + 1 < n) e[j + 1] += o.s * .5; }
  let m = 0; for (let i = 0; i < n; i++) m += e[i]; m /= n; for (let i = 0; i < n; i++) e[i] -= m;
  const lo = Math.round(fps / 3), hi = fps, A = []; for (let l = lo - 1; l <= 2 * hi + 2 && l < n; l++) { let s = 0; for (let i = 0; i + l < n; i++) s += e[i] * e[i + l]; A[l] = s / (n - l); }
  let best = 0, bl = 0; for (let l = lo; l <= hi; l++) { const sc = (A[l] || 0) + .5 * (A[2 * l] || 0); if (sc > best) { best = sc; bl = l; } } if (!bl) return null;
  let P = bl; { const y0 = A[bl - 1] || 0, y1 = A[bl], y2 = A[bl + 1] || 0, d = y0 - 2 * y1 + y2; if (d < 0) P = bl + clamp(.5 * (y0 - y2) / d, -.5, .5); }
  const off = (x, s) => { const r = ((x - s) % P + P) % P; return Math.min(r, P - r); };
  let bo = 0, bs = -1; for (let s = 0; s < P; s += .25) { let c = 0; for (const o of ons) if (off(o.i - i0, s) <= 2) c += o.s; if (c > bs) { bs = c; bo = s; } }
  let hit = 0; for (const o of ons) if (off(o.i - i0, bo) <= 3) hit++;
  return {P: P / fps, t0: (i0 + bo) / fps, bpm: 60 * fps / P, conf: hit / ons.length};
}
const beatOK = () => { if (!audioOn()) return null; const B = derived().beat; return B && B.conf >= BEAT_OK ? B : null; };
// Section changes: where the sound's make-up (level, brightness, noise, low, middle, high) differs most between the
// seconds before and after, well above the excerpt's usual change; each moved onto a strong attack nearby, so the
// cut and the sound change together (On cut, in Boucher and Piché's terms). A second and a half apart at least.
function sectionsOf(D, on, i0, i1, fps) {
  const n = i1 - i0, W = Math.round(Math.min(fps * 2, n / 6)); if (W < fps * .5) return [];
  const cs = ['level', 'bright', 'noise', 'low', 'midb', 'high'].map(k => { const c = new Float64Array(n + 1); for (let i = 0; i < n; i++) c[i + 1] = c[i] + D[k][i0 + i]; return c; });
  const nov = new Float32Array(n); for (let i = W; i < n - W; i++) { let s = 0; for (const c of cs) s += ((c[i] - c[i - W]) / W - (c[i + W] - c[i]) / W) ** 2; nov[i] = Math.sqrt(s); }
  const vals = Array.from(nov.slice(W, n - W)).sort((a, b) => a - b); if (!vals.length) return [];
  const th = Math.max(.25, 2 * vals[vals.length >> 1]), out = [], R = fps; // a change spreads over two seconds each side: its peak is the place
  for (let i = W; i < n - W; i++) { const v = nov[i]; if (v < th) continue; let peak = true; for (let j = Math.max(W, i - R); j < Math.min(n - W, i + R); j++) if (nov[j] > v || (nov[j] === v && j < i)) { peak = false; break; } if (!peak) continue;
    let at = i0 + i, bs = .5; for (const o of on) if (Math.abs(o.i - (i0 + i)) <= fps * .4 && o.s > bs) { bs = o.s; at = o.i; }
    if (!out.length || at - out[out.length - 1] >= fps * 1.5) out.push(at); }
  return out;
}
// the curves smoothed, cached until the settings or the excerpt change: what comes and goes (level, attacks, bands)
// rises at once and lets go slowly, more slowly the looser the relation; what has a value of its own (brightness, noise, roughness, spread, stereo
// position) is smoothed the same both ways, so it does not lean upward
const TWO_WAY = ['bright', 'noise', 'rough', 'spread', 'pan'];
function smoothed() {
  const D = derived(), sm = .12 + (+S.rLoose || 0) * .6, key = sm.toFixed(3) + '|' + (+S.rGate || 0).toFixed(3) + '|' + D.key;
  if (AUD.smoothKey === key && AUD.SM) return AUD.SM; const fps = AUD.fps, up = Math.exp(-1 / (fps * .012)), dn = Math.exp(-1 / (fps * (.03 + sm * .7))), both = Math.exp(-1 / (fps * (.05 + sm * .5))), g = +S.rGate || 0, out = {};
  for (const k of [...AFEAT.map(f => f[0]), 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7']) { const a = D[k], o = new Float32Array(a.length), two = TWO_WAY.includes(k); let y = two ? a[0] : 0;
    for (let i = 0; i < a.length; i++) { let x = a[i]; if (two) y = x + (y - x) * both; else { x = x <= g ? 0 : (x - g) / (1 - g); y = x > y ? x + (y - x) * up : x + (y - x) * dn; } o[i] = y; } out[k] = o; }
  AUD.smoothKey = key; AUD.SM = out; return out;
}
const sample = (a, t) => { const x = clamp(t * AUD.fps, 0, a.length - 1), i = Math.floor(x), f = x - i; return a[i] + ((a[Math.min(a.length - 1, i + 1)]) - a[i]) * f; };
const reactOn = () => S.react && audioOn();
// The events the poster answers, cached until the excerpt, the relation or the seed change.
// Attacks by strength, in three levels (after Battey's levels of emphasis): every answered attack moves a detail (the
// colours' registration), a medium one the letters, a strong one the whole layout. Looseness leaves some weaker ones
// unanswered, never a strong one. Holding back answers only the strong ones, with everything at once.
// A strong attack is an arrival: the file is known ahead, so the layout moves into it, eased in, and lands on it;
// it stays while the sound holds and goes back as the sound rings out; the next one starts only once that is over
// (or just before its attack). Its way cycles on repeats: sideways, drawn in, a stop.
// Silence: rest (the motion slows to a residue), hold (the moment before it stays), carry (the picture keeps the pulse
// the sound left: the beat, or the pace of the last attacks).
const LV_MID = .35, LV_STR = .7;
function events() {
  const D = derived(), rel = S.rRel || 'follow', loose = clamp(+S.rLoose || 0, 0, 1), key = [D.key, rel, loose.toFixed(2), S.seed, S.rSilence].join('|');
  if (AUD.E && AUD.E.key === key) return AUD.E;
  const fps = AUD.fps, nf = D.level.length, lv = D.lv5, det = new Float32Array(nf), mid = new Float32Array(nf), jx = new Float32Array(nf), jc = new Float32Array(nf), js = new Float32Array(nf), J = [jx, jc, js];
  const hash = (i, k) => { const h = Math.sin(i * 12.9898 + S.seed * 78.233 + k * 37.719) * 43758.5453; return h - Math.floor(h); };
  const imp = (arr, i, s, tau) => { for (let j = Math.max(0, i); j < Math.min(nf, i + fps); j++) arr[j] = Math.max(arr[j], s * Math.exp(-(j - i) / (fps * tau))); };
  let evs = D.onsets.map(o => ({i: o.i, s: o.s}));
  if (S.rSilence === 'carry') { const add = []; const B = D.beat && D.beat.conf >= BEAT_OK ? D.beat : null;
    for (let i = 0; i < nf;) { if (!D.sil[i]) { i++; continue; } let j = i; while (j < nf && D.sil[j]) j++;
      const before = evs.filter(o => o.i < i && o.i >= i - fps * 8).map(o => o.i); let P = B ? B.P * fps : 0;
      if (!P && before.length >= 3) { const g = []; for (let q = 1; q < before.length; q++) g.push(before[q] - before[q - 1]); g.sort((x, y) => x - y); P = g[g.length >> 1]; }
      if (P >= fps * .15) { const last = before.length ? before[before.length - 1] : i; for (let t = last + P; t < j; t += P) if (t >= i) add.push({i: Math.round(t), s: .5, carry: true}); }
      i = j; }
    evs = [...evs, ...add].sort((p, q) => p.i - q.i); }
  // strong means strong here: an attack among others as strong (every kick of a steady beat) is not a structural
  // event; one that stands out of the two seconds before it is (a hit after a quieter passage, the beat's return)
  const strong = [];
  for (const o of evs) { let ref = 0; for (const q of evs) { if (q.i >= o.i) break; if (q.i >= o.i - 2 * fps && !q.carry) ref = Math.max(ref, q.s); } o.big = o.s >= LV_STR && o.s >= ref * 1.25; }
  for (const o of evs) { const s = o.s;
    if (!o.big && (rel === 'hold' && !o.carry || hash(o.i, 1) < loose * .8)) continue;
    imp(det, o.i, s, .1); if (s >= LV_MID) imp(mid, o.i, s, .14); if (o.big && !o.carry && (!strong.length || o.i - strong[strong.length - 1].i >= fps)) strong.push(o); }
  const T = Math.round(fps * (rel === 'hold' ? 1.2 : rel === 'follow' ? .5 : .25)), v0 = Math.floor(hash(0, 7) * 3);
  let last = null;
  const decay = (o, end, rs) => { // the arrival's value from its attack until `end`, following the sound's decay; returns where it ended
    let pk = o.i; for (let j = o.i; j < Math.min(nf, o.i + 5); j++) if (lv[j] > lv[pk]) pk = j; const top = Math.max(1e-4, lv[pk]); let env = 1, j = o.i + 1;
    for (; j < Math.min(end, nf); j++) { if (j > pk) env = Math.min(env, clamp(lv[j] / top, 0, 1)); const e = clamp((env - .08) / .92, 0, 1); for (let d = 0; d < 3; d++) J[d][j] = o.tgt[d] * e; if (e === 0 && rs !== undefined && j >= rs) break; }
    return j; };
  strong.forEach((o, n) => { const v = (n + v0) % 3, dir = hash(o.i, 3) < .5 ? -1 : 1; o.tgt = [v === 0 ? dir * o.s : 0, v === 1 ? o.s : 0, v === 2 ? o.s : 0];
    let rs = Math.max(0, o.i - T), from = [0, 0, 0];
    if (last) { const j = decay(last, o.i - 2, rs); rs = Math.min(Math.max(rs, j), o.i - 2); from = J.map(a => a[Math.max(last.i, rs - 1)]); }
    for (let j = rs; j <= o.i && j < nf; j++) { const x = o.i > rs ? (j - rs) / (o.i - rs) : 1, e = x * x * x; for (let d = 0; d < 3; d++) J[d][j] = from[d] + (o.tgt[d] - from[d]) * e; }
    last = o; });
  if (last) decay(last, nf);
  // the motion's own time: it slows into a stop, stands while it holds, and goes on (for the phase)
  const go = new Float32Array(nf + 1); for (let i = 0; i < nf; i++) go[i + 1] = go[i] + 1 - .95 * clamp(js[i], 0, 1);
  // silence: how far into one (in over 0.3 s, out over 0.08 s), and where it began
  const sil = new Float32Array(nf), from0 = new Int32Array(nf); { let y = 0, st = -1; for (let i = 0; i < nf; i++) { const q = D.sil[i]; y = q ? Math.min(1, y + 1 / (fps * .3)) : Math.max(0, y - 1 / (fps * .08)); sil[i] = y; st = q ? (st < 0 ? i : st) : -1; from0[i] = st; } }
  AUD.E = {key, det, mid, jx, jc, js, go, sil, from0, strong: strong.length}; return AUD.E;
}
// the sound's moment the picture shows: holding through a silence keeps the moment before it
function heldT(t) { if (S.rSilence !== 'hold') return t; const E = events(), i = clamp(Math.round(t * AUD.fps), 0, E.from0.length - 1), s = E.from0[i]; return s >= 0 ? Math.max(segOf()[0], (s - 1) / AUD.fps) : t; }
// the beat's motion: one turn every 1, 2, 4 or 8 beats, the nearest to the loop's own speed
const beatsPer = B => [1, 2, 4, 8].reduce((m, n) => Math.abs(Math.log(n * B.P * S.cycles / loopLen())) < Math.abs(Math.log(m * B.P * S.cycles / loopLen())) ? n : m, 1);
// phase of the loop at s seconds into it. Locked to the beat: the beat's own phase. Otherwise the loop's, moved
// forward with the sound's energy when following its shape, and slowed into the strong attacks' stops; the loop closes.
function phaseAt(sec) {
  const L = loopLen(), lin = (sec / L) % 1; if (!reactOn()) return TAU * S.cycles * lin;
  const [a, b] = segOf(), fps = AUD.fps, tf = heldT(a + lin * (b - a)), B = S.rBeat ? beatOK() : null;
  if (B) return TAU * (tf - B.t0) / (B.P * beatsPer(B));
  const ia = a * fps, ib = b * fps, it = tf * fps, G = +S.rGesture || 0, A = +S.rAmt || 0;
  const at = (c, x) => { const i = clamp(Math.floor(x), 0, c.length - 2), f = x - i; return c[i] + (c[i + 1] - c[i]) * f; }, frac = c => (at(c, it) - at(c, ia)) / Math.max(1e-6, at(c, ib) - at(c, ia));
  let p = (it - ia) / Math.max(1e-6, ib - ia); if (!(G > 0)) return TAU * S.cycles * p;
  if (S.rRel === 'follow') p = lerp(p, frac(derived().cum), clamp(G * A * .7, 0, 1));
  p = lerp(p, frac(events().go), clamp(G * A, 0, 1));
  return TAU * S.cycles * p;
}
// What the sound does to the poster at AT: values that override S for one drawing, and RX for the drawing itself.
let RX = null;
function reactState() {
  if (!reactOn()) return null; const E = events(), rel = S.rRel || 'follow', fps = AUD.fps, t = heldT(AT), fi = clamp(Math.round(t * fps), 0, E.sil.length - 1);
  const SM = smoothed(), v = k => sample(SM[k], t), e = arr => sample(arr, t), A = +S.rAmt || 0, D = {}; for (const [k] of ADEST) D[k] = 0;
  const T = +S.rTimbre || 0, G = +S.rGesture || 0, X = +S.rTransform || 0, Bd = +S.rBands || 0, cont = rel === 'hold' ? .35 : 1; // holding back: the continuous links run low
  const pres = clamp(v('level') * 4, 0, 1); // timbre means something only where there is sound
  if (T) { const db = v('bright') - derived().brightMid; D.light += db * T * 1.6 * pres * cont; if (S.rHue) D.hue += db * T * 2.2 * pres * cont;
    D.wobble += v('noise') * T * .5 * pres * cont; D.misreg += v('rough') * T * pres * cont; D.drift += v('spread') * T * .8 * pres * cont; }
  if (G) { D.misreg += e(E.det) * G * .6; D.pulse += e(E.mid) * G * .8; D.wobble += e(E.mid) * G * .5 + v('sustain') * G * .5 * cont; D.frag += v('iter') * G * .5 * cont;
    if (rel === 'follow') { D.sway += clamp((v('bright') - sample(SM.bright, t - .25)) * 4, -1, 1) * G * .8; D.zoom += v('level') * G * .4; } }
  if (X) { D.trails += v('tail') * X * 1.1 * cont; D.blur += v('tail') * X * .7 * cont; D.frag += v('iter') * v('noise') * X * 1.6 * cont; }
  if (Bd) D.sway += v('pan') * Bd * 1.5;
  for (const r of S.rMap || []) if (r && D[r.dst] !== undefined && SM[r.src]) D[r.dst] += v(r.src) * (+r.depth || 0);
  for (const k in D) D[k] *= A;
  const big = G * A * (rel === 'hold' ? 1.4 : 1), bands = Bd ? [0, 1, 2, 3, 4, 5, 6, 7].map(b => v('b' + b) * Bd * A) : null;
  let seed = S.seed; if (S.rCut) { const i = t * fps; let n = 0; for (const x of derived().sections) if (x <= i) n++; seed = S.seed + n * 7919; } // back to the first at the loop's start
  const rest = S.rSilence === 'rest' ? 1 - .75 * E.sil[fi] : 1; // resting through a silence: a little motion is left, never none
  const hueRot = (c, dh, dl) => { if (!/^#[0-9a-f]{6}$/i.test(c)) return c; const [Lk, a, b] = okl.from(...hex3(c).map(x => x * 255)), C2 = Math.hypot(a, b) * (1 - clamp(dl, 0, 1) * .35), h = Math.atan2(b, a) + dh; return okl.hex([clamp(Lk + dl * .25, .05, .97), C2 * Math.cos(h), C2 * Math.sin(h)]); };
  const set = {motion: Math.max(0, S.motion * rest + D.motion), wobble: Math.max(0, S.wobble * rest + D.wobble), drift: Math.max(0, S.drift * rest + D.drift), grain: clamp(S.grain + D.grain * .8, 0, 2), misreg: clamp(S.misreg + D.misreg * .8, 0, 2),
    imgZoom: Math.max(.2, S.imgZoom * (1 + D.zoom * .3)), seed};
  if (D.hue || D.light) { set.a1 = hueRot(S.a1, D.hue, D.light); set.a2 = hueRot(S.a2, D.hue * 1.3, D.light); }
  return {set, rx: {blur: Math.max(0, D.blur) * .008, trails: clamp(D.trails * .9, 0, .92), frag: Math.max(0, D.frag), sway: D.sway, pulse: D.pulse, bands, jx: e(E.jx) * big, jc: e(E.jc) * big, t}};
}
// a cell's map moved by the sound: its band breathes it, fragmentation scatters it, sway and the strong attacks move
// the whole layout (sideways, or drawn in towards the sheet's centre)
function reactMap(m, c, i, mn, W) {
  if (!RX || !m) return m; const ctr = m.q ? [(m.q[0][0] + m.q[1][0] + m.q[2][0] + m.q[3][0]) / 4, (m.q[0][1] + m.q[1][1] + m.q[2][1] + m.q[3][1]) / 4] : m.map(.5, .5), [cx, cy] = ctr;
  let s = 1 + (RX.pulse || 0) * .25; if (RX.bands) s += RX.bands[clamp(Math.floor(cx / W * 8), 0, 7)] * .35;
  const h = Math.sin(i * 12.9898 + Math.floor(RX.t * 8) * 78.233) * 43758.5453, rx = h - Math.floor(h), h2 = Math.sin(i * 39.346 + Math.floor(RX.t * 8) * 11.135) * 24634.6345, ry = h2 - Math.floor(h2);
  const ox = (RX.frag ? (rx - .5) * RX.frag * mn * .06 : 0) + (RX.sway || 0) * mn * .04 + (RX.jx || 0) * mn * .07, oy = RX.frag ? (ry - .5) * RX.frag * mn * .06 : 0;
  const k2 = 1 - clamp(RX.jc || 0, 0, 2) * .15, [gx, gy] = RX.ctr || [cx, cy];
  if (s === 1 && !ox && !oy && k2 === 1) return m; const f = p => { const x = cx + (p[0] - cx) * s + ox, y = cy + (p[1] - cy) * s + oy; return [gx + (x - gx) * k2, gy + (y - gy) * k2]; };
  return m.q ? {...m, q: m.q.map(f), map: (u, v) => f(m.map(u, v))} : {...m, map: (u, v) => f(m.map(u, v))};
}
// A suggestion: three or four routes read from the excerpt's character, each with its reason. The same sound and seed
// give the same ones; the ground (grain, background) and colour tables are never proposed; at least one route follows
// the sound's shape, not only its events. It replaces the routes in one step (Undo takes it back).
function suggestLinks() {
  if (!audioOn()) { toast('Load a sound first.'); return; } const D = derived(), fps = AUD.fps, [a, b] = segOf(), i0 = Math.floor(a * fps), i1 = Math.min(D.level.length, Math.ceil(b * fps)), n = Math.max(1, i1 - i0);
  const mean = k => { let s = 0; for (let i = i0; i < i1; i++) s += D[k][i]; return s / n; }, sd = k => { const m = mean(k); let s = 0; for (let i = i0; i < i1; i++) s += (D[k][i] - m) ** 2; return Math.sqrt(s / n); };
  const rate = D.onsets.filter(o => o.i >= i0 && o.i < i1 && o.s >= .3).length / ((i1 - i0) / fps);
  let hs = 0; for (const ch of D.key) hs = (hs * 31 + ch.charCodeAt(0)) % 1e9; const jit = k => { const h = Math.sin(hs * .001 + S.seed * 7.13 + k * 3.7) * 43758.5453; return (h - Math.floor(h)) * .15; };
  const C = [
    {src: 'attack', dst: 'pulse', depth: .6, sc: Math.min(1, rate / 3), shape: false, why: 'Short attacks make the letters jump: point-like sound wants marks.'},
    {src: 'sustain', dst: 'wobble', depth: .6, sc: mean('sustain') * 1.5, shape: true, why: 'Held sound stirs the letters inside their shape: lasting sound wants motion within the form.'},
    {src: 'level', dst: 'zoom', depth: .5, sc: sd('level') * 2.5, shape: true, why: 'The level swells the picture: it follows the sound\'s shape.'},
    {src: 'release', dst: 'drift', depth: .5, sc: mean('release') * 4, shape: true, why: 'Falling sound lets the shapes drift: the motion goes on through the decay.'},
    {src: 'tail', dst: 'trails', depth: .6, sc: mean('tail') * 4, shape: true, why: 'Ringing leaves trails, as a reverb extends a sound (a studio convention).'},
    {src: 'noise', dst: 'frag', depth: .5, sc: mean('noise') * 1.6, shape: false, why: 'Noise breaks the cells into fragments, as grains break a sound (a studio convention).'},
    {src: 'bright', dst: 'light', depth: .5, sc: sd('bright') * 5, shape: true, why: 'Brighter sound lightens the accents (a convention of this poster).'}];
  C.forEach((c, k) => c.sc += jit(k)); C.sort((p, q) => q.sc - p.sc);
  let pick = C.slice(0, 3); if (!pick.some(c => c.shape)) pick[2] = C.find(c => c.shape); if (C[3] && C[3].sc > .55 && !pick.includes(C[3])) pick.push(C[3]);
  S.react = true; S.rMap = pick.map(c => ({src: c.src, dst: c.dst, depth: c.depth, why: c.why})); dirty = true; commit(); syncUI();
  toast('Suggested ' + pick.length + ' routes, each with its reason.');
}
// What the sound moves now, said plainly: the law in force, from the settings
function linkLines() {
  if (!reactOn()) return []; const L = [], rel = S.rRel || 'follow', G = +S.rGesture > 0, T = +S.rTimbre > 0, X = +S.rTransform > 0, Bd = +S.rBands > 0, B = beatOK();
  L.push(rel === 'together' ? 'Together: the picture answers the attacks at once.' : rel === 'hold' ? 'Holding back: the picture keeps its own course and joins the sound on the strong attacks.' : 'Following the shape: the picture moves with the sound\'s energy and direction.');
  if (G) { if (rel !== 'hold') { L.push('Weak attacks: the colours slip out of register.'); L.push('Medium attacks: the letters jump and shiver.'); }
    L.push('Strong attacks: the layout moves into them, lands on them and goes back as the sound rings out (sideways, drawn in, a stop, in turn).');
    L.push('Held sound: the letters stir inside their shape. Busy passages: the cells break apart.');
    if (rel === 'follow') L.push('Rising brightness leans the layout one way, falling the other; the level swells the picture.'); }
  if (T) { L.push('Brighter than usual for this excerpt: lighter accents (a convention).'); if (S.rHue) L.push('Brightness also turns the accents\' hue (a convention).'); L.push('Noise shakes the letters, roughness parts the colours, a wide spectrum spreads the shapes.'); }
  if (X) L.push('Ringing: trails, and the middle picture blurs. A busy, noisy texture: fragments.');
  if (Bd) L.push('Each cell breathes with its band, low on the left; the stereo position leans the layout.');
  for (const r of S.rMap || []) { const s = (AFEAT.find(x => x[0] === r.src) || [])[1], d = (ADEST.find(x => x[0] === r.dst) || [])[1]; if (s && d) L.push([s, d]); }
  L.push(S.rSilence === 'hold' ? 'Silence: the picture holds the moment before it.' : S.rSilence === 'carry' ? 'Silence: the picture keeps the pulse.' : 'Silence: the picture rests.');
  if (S.rBeat && B) L.push('Motion on the beat: ' + Math.round(B.bpm) + ' a minute.');
  if (S.rCut) { const n = derived().sections.length; L.push(n ? 'A new composition at each section change: ' + n + ' in this excerpt.' : 'No section change found in this excerpt.'); }
  L.push('The ground colour, the background picture and the grain stay out of it.');
  return L;
}
function linksUI() { const box = el('div', {class: 'row col'}); box.append(el('label', null, 'What the sound moves'), el('ul', {class: 'links', id: 'rlinks'})); requestAnimationFrame(drawLinks); return box; }
let linksSig = '';
function drawLinks() {
  const u = $('rlinks'); if (!u) return; const L = linkLines(), sig = JSON.stringify(L); if (sig === linksSig && u.childElementCount) return; linksSig = sig; u.textContent = '';
  for (const x of L) { const li = el('li', null, Array.isArray(x) ? null : x); if (Array.isArray(x)) li.append(el('span', null, x[0]), ' → ', el('span', null, x[1])); u.appendChild(li); }
}
// trails: the last frame left on the new one, fading (one buffer a canvas size)
const TRAILS = new Map();
function trailsOn(ctx) {
  if (!RX || ctx.isRecorder) return; const c = ctx.canvas, key = c.width + 'x' + c.height; let b = TRAILS.get(key); if (!b && !(RX.trails > 0)) return;
  if (!b) { if (TRAILS.size > 2) TRAILS.clear(); b = document.createElement('canvas'); b.width = c.width; b.height = c.height; TRAILS.set(key, b); b.at = null; }
  // what the last frame leaves fades with the sound's time between the two (the same at 30 or 60 frames a second);
  // a frame of the same moment, or of another place in the sound, leaves nothing: a still image has no trails
  const L = loopLen(), dt = b.at === null ? -1 : (((RX.t - b.at) % L) + L) % L;
  if (RX.trails > 0 && dt > 0 && dt < .25) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = Math.pow(RX.trails, dt * 30); ctx.drawImage(b, 0, 0); ctx.restore(); }
  const bx = b.getContext('2d'); bx.globalCompositeOperation = 'copy'; bx.drawImage(c, 0, 0); b.at = RX.t;
}
// loading: decode, analyse, keep
async function loadAudioBlob(blob, name, quiet) {
  try { if (!quiet) toast('Reading the sound…'); const ab = await blob.arrayBuffer(), AC = window.AudioContext || window.webkitAudioContext; if (!AC) throw new Error('no Web Audio');
    const ctx = audioCtx(), buf = await ctx.decodeAudioData(ab.slice(0)); const an = await analyseAudio(buf);
    stopSound(); Object.assign(AUD, {has: true, blob, name, buf, dur: buf.duration, F: an.F, fps: an.fps, peaks: an.peaks, smoothKey: '', SM: null, D: null, E: null}); TRAILS.clear();
    if (!quiet) { S.audioStart = 0; S.audioEnd = Math.min(buf.duration, 60); toast('Sound ready: ' + buf.duration.toFixed(1) + ' s, ' + an.F.cand.length + (an.F.cand.length === 1 ? ' attack.' : ' attacks.')); commit(); keepSoon(); }
    LAY = null; dirty = true; syncUI();
  } catch (e) { console.warn('Posteria sound', e); toast('This browser could not read that sound file.'); }
}
function removeSound() { stopSound(); Object.assign(AUD, {has: false, blob: null, name: '', buf: null, dur: 0, F: null, peaks: null, SM: null, D: null, E: null}); S.react = false; TRAILS.clear(); LAY = null; dirty = true; commit(); keepSoon(); syncUI(); }
// playing the excerpt in a loop, its clock driving the poster
function audioCtx() { if (!AUD.ctx) { const AC = window.AudioContext || window.webkitAudioContext; AUD.ctx = new AC(); AUD.gain = AUD.ctx.createGain(); AUD.gain.connect(AUD.ctx.destination); } return AUD.ctx; }
function playSound() {
  if (!audioOn() || recording) return; const ctx = audioCtx(); if (ctx.state === 'suspended') ctx.resume().catch(() => {}); stopSound();
  const [a, b] = segOf(), n = ctx.createBufferSource(); n.buffer = AUD.buf; n.loop = true; n.loopStart = a; n.loopEnd = b; AUD.gain.gain.value = clamp(+S.audioVol || 0, 0, 1); n.connect(AUD.gain);
  const at = ctx.currentTime + .05; n.start(at, a); AUD.node = n; AUD.startAt = at; AUD.playing = true; AUD.seg = [a, b];
}
function stopSound() { if (AUD.node) { try { AUD.node.stop(); } catch (e) {} AUD.node.disconnect(); } AUD.node = null; AUD.playing = false; }
// seconds into the loop: the sound's clock when it plays, else the page's
function loopSec(now) { const L = loopLen(); if (AUD.playing && AUD.ctx && AUD.ctx.state === 'running') { const late = AUD.ctx.outputLatency || AUD.ctx.baseLatency || 0; /* the sound leaves the speaker that much after the clock says so; a sound ahead of its picture is the side people notice, so the picture is drawn for the moment heard, one screen frame ahead */
    return (((AUD.ctx.currentTime - AUD.startAt - late + 1 / 60) % L) + L) % L; } return ((now - t0) / 1000) % L; }
// the sound's moment for s seconds into the loop, and the still frame's phase
function setAT(sec) { if (audioOn()) { const [a, b] = segOf(); AT = a + (sec % (b - a)); } }
function stillPhase() { const s = S.still * loopLen(); setAT(s); return phaseAt(s); }
// keeps the preview's sound in step with what is asked: playing while animated and listened to, at its volume
let frameN = 0;
function soundTick() {
  const want = audioOn() && S.audioListen && S.animate && !recording && !document.hidden;
  if (want && (!AUD.playing || (!AUD.dragging && String(AUD.seg) !== String(segOf())))) playSound(); else if (!want && AUD.playing) stopSound();
  if (AUD.gain && !recording) AUD.gain.gain.value = clamp(+S.audioVol || 0, 0, 1);
  const w = $('wave'); if (w && w.offsetParent) drawWave(); const m = $('meters'); if (m && m.offsetParent && (frameN++ & 1)) drawMeters(); const lk = $('rlinks'); if (lk && lk.offsetParent && frameN % 15 === 0) drawLinks();
}
// a browser lets sound start only after a gesture: the first one wakes it
for (const ev of ['pointerdown', 'keydown']) document.addEventListener(ev, () => { if (AUD.ctx && AUD.ctx.state === 'suspended') AUD.ctx.resume().catch(() => {}); }, true);
// the Sound section: the file, a waveform with the excerpt (drag its ends), listen, volume
function soundUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'});
  if (!AUD.has) { const b = el('button', {class: 'main'}, 'Load a sound…'); b.onclick = () => $('soundFile').click();
    box.append(b, el('p', {class: 'note'}, 'MP3, WAV, OGG, M4A or FLAC (what this browser can read), or drop it on the poster. The excerpt you choose becomes the video: its length and its loop, with the sound in the file.')); return box; }
  const head = el('div', {class: 'blockhead'}); head.append(el('span', {class: 'lname', translate: 'no'}, AUD.name + '  ·  ' + AUD.dur.toFixed(1) + ' s'));
  const rm = el('button', {class: 'mini', title: 'Remove the sound', 'aria-label': 'Remove the sound'}, '✕'); rm.onclick = removeSound; head.appendChild(rm); box.appendChild(head);
  const cv = el('canvas', {class: 'wave', id: 'wave', width: 600, height: 90, 'aria-label': 'Waveform: drag the excerpt\'s ends'}); box.appendChild(cv);
  const [a, b] = segOf(), two = el('div', {class: 'two'});
  const num = (lab, k, val) => { const f = el('label', {class: 'half'}); f.append(lab); const i = el('input', {type: 'number', step: .01, min: 0, max: AUD.dur.toFixed(2)}); i.value = val.toFixed(2); i.onchange = () => { S[k] = clamp(+i.value || 0, 0, AUD.dur); if (k === 'audioStart' && S.audioEnd > 0 && S.audioEnd < S.audioStart + .5) S.audioEnd = Math.min(AUD.dur, S.audioStart + 10); afterSeg(); }; f.appendChild(i); return f; };
  two.append(num('Start (s)', 'audioStart', a), num('End (s)', 'audioEnd', b)); box.appendChild(two);
  box.appendChild(el('p', {class: 'note', id: 'segnote'}, 'Excerpt ' + (b - a).toFixed(2) + ' s: the video\'s length and its loop (60 s at most).'));
  // dragging the excerpt's ends on the waveform
  box.appendChild(el('p', {class: 'note'}, 'Drag an end to move it alone, or the middle to move the whole excerpt.'));
  // on the waveform: an end moves alone, the middle moves the whole excerpt (its length kept)
  let drag = null; const tOf = e => { const r = cv.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1) * AUD.dur; };
  const zone = e => { const r = cv.getBoundingClientRect(), px = e.clientX - r.left, [x0, x1] = segOf(), pa = x0 / AUD.dur * r.width, pb = x1 / AUD.dur * r.width, g = Math.max(4, Math.min(12, (pb - pa) / 3));
    return Math.abs(px - pa) <= g || px < pa ? 'audioStart' : Math.abs(px - pb) <= g || px > pb ? 'audioEnd' : 'move'; };
  const say = () => { const [x0, x1] = segOf(), n = $('segnote'); if (n) n.textContent = 'Excerpt ' + (x1 - x0).toFixed(2) + ' s: the video\'s length and its loop (60 s at most).'; };
  cv.onpointerdown = e => { const [x0, x1] = segOf(), k = zone(e); drag = {k, t: tOf(e), a: x0, b: x1}; AUD.dragging = true; cv.setPointerCapture(e.pointerId); if (k !== 'move') { S[k] = drag.t; say(); } cv.style.cursor = k === 'move' ? 'grabbing' : 'ew-resize'; drawWave(); };
  cv.onpointermove = e => { if (!drag) { cv.style.cursor = zone(e) === 'move' ? 'grab' : 'ew-resize'; return; } const t = tOf(e);
    if (drag.k === 'move') { const L = drag.b - drag.a, a2 = clamp(drag.a + t - drag.t, 0, AUD.dur - L); S.audioStart = a2; S.audioEnd = a2 + L; }
    else if (drag.k === 'audioStart') S.audioStart = Math.min(t, drag.b - .5); else S.audioEnd = Math.max(t, drag.a + .5);
    drawWave(); say(); };
  cv.onpointerup = cv.onpointercancel = () => { AUD.dragging = false; if (drag) { drag = null; afterSeg(); } };
  requestAnimationFrame(drawWave); return box;
}
function afterSeg() { const [a, b] = segOf(); S.audioStart = +a.toFixed(2); S.audioEnd = +b.toFixed(2); commit(); dirty = true; if (AUD.playing) playSound(); syncUI(); }
// the waveform, the excerpt in colour, the moment being shown
function drawWave() {
  const cv = $('wave'); if (!cv || !AUD.peaks) return; const x = cv.getContext('2d'), w = cv.width, h = cv.height, [a, b] = segOf(), P = AUD.peaks, css = getComputedStyle(document.body);
  x.clearRect(0, 0, w, h); const fg = css.color || '#222', acc = css.getPropertyValue('--sig').trim() || '#ff4b1f';
  x.fillStyle = 'rgba(128,128,128,.12)'; x.fillRect(0, 0, w, h); const xa = a / AUD.dur * w, xb = b / AUD.dur * w; x.fillStyle = 'rgba(255,75,31,.14)'; x.fillRect(xa, 0, xb - xa, h);
  for (let i = 0; i < w; i++) { const v = P[Math.floor(i / w * P.length)] || 0, y = v * h * .48; x.fillStyle = i >= xa && i <= xb ? acc : 'rgba(128,128,128,.7)'; x.fillRect(i, h / 2 - y, 1, Math.max(1, y * 2)); }
  x.fillStyle = acc; x.fillRect(xa - 1, 0, 2, h); x.fillRect(xb - 1, 0, 2, h); x.fillRect(xa, 0, xb - xa, 3); // the two ends with their grips, a bar across the top for the whole
  for (const gx of [xa, xb]) { x.beginPath(); x.roundRect(gx - 5, h / 2 - 14, 10, 28, 4); x.fill(); }
  if (AUD.has) { const px = AT / AUD.dur * w; x.fillStyle = fg; x.fillRect(px, 0, 1.5, h); }
}
// live meters: what the poster is hearing now
function meterUI() { const box = el('div', {class: 'meters', id: 'meters'});
  for (const [k, lab] of AFEAT) { box.append(el('span', {class: 'mlab'}, lab)); const bar = el('span', {class: 'mbar' + (k === 'pan' ? ' bi' : '')}); bar.appendChild(el('i', {id: 'm_' + k})); box.append(bar); }
  requestAnimationFrame(drawMeters); return box; }
function drawMeters() {
  if (!audioOn() || !$('meters')) return; const SM = smoothed();
  for (const [k] of AFEAT) { const i = $('m_' + k); if (!i) continue; const v = sample(SM[k], AT);
    if (k === 'pan') { const x = clamp(v, -1, 1); i.style.left = (50 + Math.min(0, x) * 50) + '%'; i.style.width = Math.abs(x) * 50 + '%'; } else i.style.width = clamp(v, 0, 1) * 100 + '%'; }
}
// the matrix: any curve to any parameter, with a depth (-1 to 1)
function rmapUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'}), rows = S.rMap || [];
  rows.forEach((r, n) => { const row = el('div', {class: 'rroute'});
    const s1 = el('select', {'aria-label': 'Source ' + (n + 1)}); AFEAT.forEach(([v, t]) => s1.appendChild(el('option', {value: v}, t))); s1.value = r.src; s1.onchange = () => { upd(n, {src: s1.value}); };
    const s2 = el('select', {'aria-label': 'Destination ' + (n + 1)}); ADEST.forEach(([v, t]) => s2.appendChild(el('option', {value: v}, t))); s2.value = r.dst; s2.onchange = () => { upd(n, {dst: s2.value}); };
    const d = el('input', {type: 'range', min: -1, max: 1, step: .01, 'aria-label': 'Depth ' + (n + 1)}); d.value = r.depth; const dv = el('span', {class: 'val'}, Math.round(r.depth * 100) + '%');
    d.oninput = () => { S.rMap = S.rMap.map((x, i) => i === n ? {...x, depth: +d.value} : x); dv.textContent = Math.round(d.value * 100) + '%'; dirty = true; }; d.onchange = commit; d.ondblclick = () => { d.value = .5; d.oninput(); commit(); };
    const x = el('button', {class: 'mini', title: 'Remove', 'aria-label': 'Remove route ' + (n + 1)}, '✕'); x.onclick = () => { S.rMap = S.rMap.filter((_, i) => i !== n); dirty = true; commit(); syncUI(); };
    row.append(s1, el('span', {class: 'arrow'}, '→'), s2, x, d, dv); box.appendChild(row); if (r.why) box.appendChild(el('p', {class: 'note rwhy'}, r.why)); });
  const upd = (n, o) => { S.rMap = S.rMap.map((x, i) => i === n ? {...x, ...o, why: ''} : x); dirty = true; commit(); syncUI(); };
  const sug = el('button', null, 'Suggest routes from this sound'); sug.onclick = suggestLinks; box.appendChild(sug);
  const add = el('button', null, '+ Add a route'); add.disabled = rows.length >= 12; add.onclick = () => { S.rMap = [...rows, {src: 'level', dst: 'motion', depth: .5}]; dirty = true; commit(); syncUI(); }; box.appendChild(add);
  box.appendChild(el('p', {class: 'note'}, 'Each route adds a curve of the sound to a parameter, on top of the laws. A negative depth works the other way. The suggestion replaces the routes with three or four read from this excerpt, each with its reason; the same sound and seed give the same ones, and Undo takes them back at once.')); return box;
}
let frameErr = '';
function frame(now) {
  try { soundTick(); } catch (e) {}
  // One failing frame must not stop the loop: report it once, keep scheduling.
  try { if (!recording) {
    const [W, H] = dims();
    if (!LAY || LAY.W !== W || LAY.H !== H) layout(W, H);
    if (dirty || (lpOn() && LPX.busy())) settle = now + 3000;
    if (S.animate) { const sec = loopSec(now); setAT(sec); PH = phaseAt(sec); render(vctx, K, W, H); drawOverlay(vctx); if (!nav.hidden && (now | 0) % 3 === 0) drawNav(); }
    else if (now < settle) { PH = stillPhase(); render(vctx, K, W, H); drawOverlay(vctx); drawNav(); }
    dirty = false;
  } } catch (e) { dirty = false; const m = String(e && e.message || e); if (m !== frameErr) { frameErr = m; console.error('Posteria frame', e); toast('Something failed while drawing: ' + m); } }
  requestAnimationFrame(frame);
}

/* ---------- controls ---------- */
const fontOpts = () => [...Object.entries(FONTNAMES), ...(fonts.upload ? [['upload', fonts.upload.names.fullName ? fonts.upload.names.fullName.en : 'Uploaded']] : [])];
const TONES = [['own','Its own colours'],['palette','Poster palette'],['duotone','Two colours']];
const STEPS = [[0,'Continuous'],[2,'2'],[3,'3'],[4,'4'],[5,'5'],[8,'8']];
const FILLS = [['none','Their own colour'],['bg','Background picture'],['mid','Middle picture']];
const MIDON = () => S.midPic === 'source' || (S.midPic === 'image' && IMG.has);
const SECTIONS = [
 ['Text', true, [
  {k:'showText', l:'Show the centre text', t:'chk', note:'The big words cut into the middle of the poster. The title, date and blocks are under Frame text.'},
  {k:'text', l:'Main text', t:'area', note:'Use / or a new line to choose the lines yourself.', show:()=>S.showText},
  {k:'split', l:'Split', t:'sel', o:[['mixed','Mixed'],['words','Words'],['pairs','Two words'],['letters','Letters']], show:()=>S.showText&&['shards','grid','scatter'].includes(S.style)},
  {k:'perLine', l:'Words a line', t:'sel', o:[[0,'Auto'],[1,'1'],[2,'2'],[3,'3'],[4,'4']], show:()=>S.showText&&['stack','wave','orbit'].includes(S.style)},
  {k:'upper', l:'Capitals', t:'chk'}]],
 ['Middle', false, [
  {k:'_middice', t:'dicesec', slot:'mid'},
  {k:'midPic', l:'Picture', t:'sel', o:[['none','None'],['image','Your image'],['source','Generated (shader)']]},
  {k:'_img', t:'imgload', show:()=>S.midPic==='image'},
  {k:'_midsrc', t:'srcpick', slot:'mid', show:()=>S.midPic==='source'},
  {k:'imgLayout', l:'Layout', t:'sel', o:[['whole','Whole'],['cut','Cut into pieces']], show:()=>MIDON()},
  {k:'imgPieces', l:'Pieces', t:'rng', min:2, max:40, step:1, show:()=>MIDON()&&S.imgLayout==='cut', note:'Pieces follow the Layout style: Grid gives rectangles, the others angled cuts.'},
  {k:'imgShift', l:'Piece shift', t:'rng', min:0, max:1, step:.01, show:()=>MIDON()&&S.imgLayout==='cut'},
  {k:'imgArea', l:'Area', t:'sel', o:[['zone','Middle area'],['full','Whole sheet']], show:()=>MIDON()},
  {k:'imgFit', l:'Framing', t:'sel', o:[['cover','Fill'],['contain','Fit inside']], show:()=>S.midPic==='image'},
  {k:'imgZoom', l:'Zoom', t:'rng', min:.3, max:4, step:.01, show:()=>S.midPic==='image'},
  {k:'imgPanX', l:'Move across', t:'rng', min:-1, max:1, step:.01, show:()=>S.midPic==='image'},
  {k:'imgPanY', l:'Move down', t:'rng', min:-1, max:1, step:.01, show:()=>S.midPic==='image'},
  {k:'imgBlend', l:'Blend', t:'sel', o:BLENDS, show:()=>MIDON()},
  {k:'imgAlpha', l:'Opacity', t:'rng', min:.1, max:1, step:.01, show:()=>MIDON()},
  {k:'midTone', l:'Colours', t:'sel', o:TONES, show:()=>MIDON()},
  {k:'midSteps', l:'Tones', t:'sel', o:STEPS, show:()=>MIDON()&&S.midTone!=='own'},
  {k:'_midfx', t:'fxchain', slot:'mid', show:()=>MIDON()}]],
 ['Background', false, [
  {k:'_bgdice', t:'dicesec', slot:'bg'},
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
  {k:'_wh', t:'pair', a:{k:'cw', l:'Width px', t:'num'}, b:{k:'ch', l:'Height px', t:'num'}, show:()=>S.format==='custom'}]],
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
  {k:'tracking', l:'Tracking', t:'rng', min:-.05, max:.3, step:.005, show:()=>!oneLetter()},
  {k:'_trnote', t:'note', text:'Tracking: here every cell holds one letter (Text, Split: Letters), so there is no spacing to set. The frame text has its own, under Frame text.', show:()=>oneLetter()},
  {k:'letter', l:'Letters', t:'sel', o:[['solid','Solid'],['outline','Outline'],['shadow','Solid + shadow']]},
  {k:'strokeW', l:'Outline width', t:'rng', min:.3, max:5, step:.1, show:()=>S.letter==='outline'},
  {k:'colorMode', l:'Word colours', t:'sel', o:[['ink','Ink only'],['two','Ink + accent 1'],['all','Ink + both accents']]}]],
 ['Living letters', false, [{k:'_lp', t:'living'}]],
 ['Colour', false, [
  {k:'palette', l:'Palettes', t:'pal'}, {k:'_cols', l:'', t:'cols'}, {k:'_imgpal', t:'imgpal', show:()=>IMG.has}]],
 ['Shapes', false, [
  {k:'spKind', l:'Shapes', t:'sel', o:[['none','Off'],['discs','Discs'],['rings','Rings'],['bars','Bars'],['arcs','Arcs'],['crosses','Crosses'],['blobs','Blobs'],['stripes','Stripes'],['halftone','Halftone field']]},
  {k:'spCount', l:'Count', t:'rng', min:1, max:40, step:1, show:()=>S.spKind!=='none'},
  {k:'spSize', l:'Size', t:'rng', min:.1, max:1.5, step:.01, show:()=>S.spKind!=='none'},
  {k:'spColor', l:'Colour', t:'sel', o:[['a1','Accent 1'],['a2','Accent 2'],['ink','Ink'],['mixed','Mixed']], show:()=>S.spKind!=='none'},
  {k:'spBlend', l:'Blend', t:'sel', o:BLENDS, show:()=>S.spKind!=='none'},
  {k:'spAlpha', l:'Opacity', t:'rng', min:.1, max:1, step:.01, show:()=>S.spKind!=='none'},
  {k:'spLayer', l:'Layer', t:'sel', o:[['behind','Behind text'],['over','Over text']], show:()=>S.spKind!=='none'},
  {k:'spArea', l:'Area', t:'sel', o:[['full','Whole sheet'],['zone','Text area']], show:()=>S.spKind!=='none'}]],
 ['Frame text', false, [
  {k:'frame', l:'Layout', t:'sel', o:[['composed','Composed (Variation)'],['bands','Top and bottom'],['overlay','Over the text'],['side','Side rails'],['off','None']]},
  {k:'_var', t:'varbtn', show:()=>S.frame!=='off'},
  {k:'frameFont', l:'Typeface', t:'font', same:true, show:()=>S.frame!=='off'},
  {k:'frameSize', l:'Size', t:'rng', min:.5, max:4, step:.01, fmt:v=>v.toFixed(2)+'×', show:()=>S.frame!=='off'},
  {k:'titleSize', l:'Title size', t:'rng', min:.3, max:2.5, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.frame!=='off', note:'The title alone. Above 100% it may break onto more lines; it never runs past the margins.'},
  {k:'subSize', l:'Subtitle size', t:'rng', min:.4, max:3, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.frame!=='off'&&!!(S.sub||'').trim()},
  {k:'leading', l:'Leading', t:'rng', min:.8, max:1.8, step:.01, show:()=>S.frame!=='off'},
  {k:'frameTracking', l:'Tracking', t:'rng', min:-.05, max:.4, step:.005, show:()=>S.frame!=='off'},
  {k:'cropMarks', l:'Crop marks', t:'chk'},
  {k:'infoColor', l:'Colour', t:'sel', o:[['ink','Ink'],['a1','Accent 1'],['a2','Accent 2']], show:()=>S.frame!=='off'},
  {k:'brand', l:'Title', t:'txt', show:()=>S.frame!=='off'}, {k:'sub', l:'Subtitle', t:'txt', show:()=>S.frame!=='off'},
  {k:'_dt', t:'pair', a:{k:'date', l:'Date', t:'txt'}, b:{k:'time', l:'Time', t:'txt'}, show:()=>S.frame!=='off'}, {k:'_pa', t:'pair', a:{k:'place', l:'Place', t:'txt'}, b:{k:'addr', l:'Address', t:'txt'}, show:()=>S.frame!=='off'},
  {k:'_blocks', t:'blocks', show:()=>S.frame!=='off'}]],
 ['Elements', false, [{k:'_els', t:'elements'}]],
 ['QR code', false, [
  {k:'qrUrl', l:'Link', t:'txt', note:'Leave it empty for no code. Check it with your phone before printing.'},
  {k:'qrCaption', l:'Caption', t:'txt', show:()=>!!(S.qrUrl||'').trim()},
  {k:'qrSize', l:'Code size', t:'rng', min:.5, max:2, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>!!(S.qrUrl||'').trim()},
  {k:'qrCapPos', l:'Caption place', t:'sel', o:[['auto','Under, on the side of the code'],['bc','Under, centred'],['bl','Under, left'],['br','Under, right'],['tc','Over, centred'],['tl','Over, left'],['tr','Over, right'],['left','Left of the code'],['right','Right of the code']], show:()=>!!(S.qrUrl||'').trim()&&!!(S.qrCaption||'').trim()},
  {k:'qrCapSize', l:'Caption size', t:'rng', min:.5, max:3, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>!!(S.qrUrl||'').trim()&&!!(S.qrCaption||'').trim()},
  {k:'qrSpot', l:'Spot', t:'sel', o:[['auto','Best place'],['br','Lower right'],['bl','Lower left'],['tr','Upper right'],['tl','Upper left'],['custom','Where I put it']], show:()=>!!(S.qrUrl||'').trim(), note:'To place it yourself, unlock it under Elements and drag it on the poster.'}]],
 ['Logo', false, [
  {k:'_logo', t:'logo'},
  {k:'logoMark', l:'Mark on the poster', t:'chk', show:()=>!!logoOf(), note:'Small, in a free corner or beside the title. To move it by hand, unlock it under Elements.'},
  {k:'logoSpot', l:'Spot', t:'sel', o:[['auto','Best corner'],['tr','Upper right'],['tl','Upper left'],['br','Lower right'],['bl','Lower left'],['before','Before the title'],['after','After the title']], show:()=>!!logoOf()&&S.logoMark},
  {k:'logoSize', l:'Size', t:'rng', min:.3, max:3, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>!!logoOf()&&S.logoMark&&!['before','after'].includes(S.logoSpot)},
  {k:'logoCol', l:'Colour', t:'sel', o:[['ink','Ink'],['a1','Accent 1'],['a2','Accent 2'],['bg','Ground'],['original','Its own colours']], show:()=>!!logoOf()&&S.logoMark},
  {k:'logoCenter', l:'At the centre', t:'sel', o:[['off','No'],['only','Instead of the text'],['with','With the text']], show:()=>!!logoOf(), note:'Then it is one of the big shapes: cut into the cells, filled (Picture fills), worked by the Living letters, coloured like the letters.'},
  {k:'logoTex', l:'Texture', t:'sel', o:[['off','None'],['watermark','Watermark'],['pattern','Pattern']], show:()=>!!logoOf()},
  {k:'logoTexSize', l:'Texture size', t:'rng', min:.3, max:3, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>!!logoOf()&&S.logoTex!=='off'},
  {k:'logoTexAlpha', l:'Texture opacity', t:'rng', min:.02, max:1, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>!!logoOf()&&S.logoTex!=='off'},
  {k:'logoTexAngle', l:'Texture angle', t:'rng', min:-90, max:90, step:1, fmt:v=>Math.round(v)+'°', show:()=>!!logoOf()&&S.logoTex!=='off'},
  {k:'logoTexCol', l:'Texture colour', t:'sel', o:[['ink','Ink'],['a1','Accent 1'],['a2','Accent 2'],['bg','Ground'],['original','Its own colours']], show:()=>!!logoOf()&&S.logoTex!=='off'}]],
 ['Outlines', false, [
  {k:'outline', l:'Border', t:'sel', menu:true, o:OUT_OPTS, groups:[['', [['none','None']]], ...OUT_GROUPS], note:'Lines, frames and objects. Thickness scales them; the words always stay inside.'},
  {k:'outW', l:'Thickness', t:'rng', min:.3, max:5, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.outline!=='none'||S.outDiv!=='none'},
  {k:'outDist', l:'From the edge', t:'rng', min:0, max:1.5, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.outline!=='none'&&!OUT_EDGE.includes(S.outline), note:'A share of the margin. The words and pictures always stay inside the line.'},
  {k:'outSides', l:'Sides', t:'sel', o:[['all','All four'],['tb','Top and bottom'],['lr','Left and right'],['t','Top'],['b','Bottom']], show:()=>OUT_LINES.includes(S.outline)},
  {k:'outCorner', l:'Corners', t:'sel', o:[['square','Square'],['round','Round'],['cut','Cut']], show:()=>OUT_LINES.includes(S.outline)&&S.outSides==='all'},
  {k:'outDiv', l:'Dividers', t:'sel', o:[['none','None'],['top','Under the title'],['foot','Over the foot'],['both','Both']], show:()=>['bands','composed'].includes(S.frame), note:'Lines between the frame text and the middle.'},
  {k:'outCol', l:'Colour', t:'sel', o:[['ink','Ink'],['a1','Accent 1'],['a2','Accent 2'],['bg','Ground'],['gold','Gold'],['silver','Silver'],['wood','Wood']], show:()=>S.outline!=='none'||S.outDiv!=='none'},
  {k:'outCol2', l:'Second colour', t:'sel', o:[['a1','Accent 1'],['a2','Accent 2'],['ink','Ink'],['bg','Ground']], show:()=>OUT_TWO.includes(S.outline), note:'Details: bulbs, neon, sprockets\' numbers, stripes, stars, tape, the corner rosettes.'}]],
 ['Sponsors', false, [
  {k:'spoOn', l:'Sponsors line', t:'chk'},
  {k:'_spo', t:'sponsors', show:()=>S.spoOn},
  {k:'spoSize', l:'Logo size', t:'rng', min:.4, max:2, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.spoOn},
  {k:'spoColor', l:'Logo colour', t:'sel', o:[['original','Their own colours'],['ink','Ink'],['a1','Accent 1'],['a2','Accent 2'],['bg','Ground']], show:()=>S.spoOn, note:'One colour works best with transparent PNG or SVG logos; on an opaque picture, its dark parts take the colour.'},
  {k:'spoAlign', l:'Alignment', t:'sel', o:[['spread','Spread across'],['c','Centred'],['l','Left'],['r','Right']], show:()=>S.spoOn}]],
 ['Motion', false, [
  {k:'animate', l:'Animate', t:'chk'},
  {k:'loop', l:'Loop length', t:'rng', min:2, max:20, step:.5, fmt:v=>v+' s', show:()=>!audioOn()},
  {k:'_loopsnd', t:'note', text:'With a sound, the loop lasts as long as its excerpt (Sound section).', show:()=>audioOn()},
  {k:'cycles', l:'Cycles a loop', t:'rng', min:1, max:4, step:1},
  {k:'shSpeed', l:'Shader speed', t:'rng', min:0, max:3, step:.01},
  {k:'motion', l:'Layout motion', t:'rng', min:0, max:1.5, step:.01},
  {k:'wobble', l:'Letter wobble', t:'rng', min:0, max:1.5, step:.01},
  {k:'drift', l:'Shape drift', t:'rng', min:0, max:1.5, step:.01},
  {k:'still', l:'Still frame', t:'rng', min:0, max:1, step:.01, show:()=>!S.animate, note:'The moment of the loop shown and exported as an image.'}]],
 ['Sound', false, [
  {k:'_sound', t:'sound'},
  {k:'audioListen', l:'Listen while it plays', t:'chk', show:()=>AUD.has},
  {k:'audioVol', l:'Volume', t:'rng', min:0, max:1, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>AUD.has&&S.audioListen, note:'For listening here only: the video gets the sound at its own level.'}]],
 ['Audioreactive', false, [
  {k:'react', l:'Make audioreactive', t:'chk', note:'The poster follows the sound: the same moment of the sound gives the same picture in the preview and in the exports. Trails need motion: a still image has none.'},
  {k:'_rnone', t:'note', text:'Load a sound in the Sound section first.', show:()=>S.react&&!AUD.has},
  {k:'rRel', l:'Relation', t:'sel', o:[['together','Together'],['follow','Follow the shape'],['hold','Hold back, then land']], show:()=>S.react, note:'How the picture keeps to the sound, after Boucher and Piché\'s relations between sound and image. Together: it answers the attacks at once. Follow the shape: it moves with the sound\'s energy and direction. Hold back, then land: it keeps its own course and joins the sound on the strong attacks. The strong attacks are answered in all three.'},
  {k:'rLoose', l:'Looseness', t:'rng', min:0, max:1, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.react, note:'How many weaker attacks go unanswered, and how slowly the rest lets go. Never the strong ones.'},
  {k:'rAmt', l:'Amount', t:'rng', min:0, max:2, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.react},
  {k:'rGate', l:'Threshold', t:'rng', min:0, max:.6, step:.01, show:()=>S.react, note:'Under it, a measure counts as silence: raise it to keep the quiet parts still.'},
  {k:'rGesture', l:'Gestures', t:'rng', min:0, max:1.5, step:.01, show:()=>S.react, note:'The main law. Attacks are sorted by strength: a weak one shifts the colours\' registration, a medium one makes the letters jump, a strong one moves the whole layout, which arrives on it and goes back as the sound rings out (sideways, drawn in, or a stop, in turn). Held sound stirs the letters inside their shape; busy passages break the cells apart.'},
  {k:'rTimbre', l:'Timbre', t:'rng', min:0, max:1.5, step:.01, show:()=>S.react, note:'A sound brighter than usual for this excerpt lightens the accents; noise shakes the letters, a rough sound pulls the colours apart, a wide spectrum spreads the shapes. These pairings are this poster\'s conventions. Off at first: one law at a time reads better.'},
  {k:'rHue', l:'Brightness turns the hue too', t:'chk', show:()=>S.react&&S.rTimbre>0, note:'A table from brightness to hue is a convention of this poster, not a natural link.'},
  {k:'rTransform', l:'Transformations', t:'rng', min:0, max:1.5, step:.01, show:()=>S.react, note:'Studio techniques turned into pictures: a sound that rings on leaves trails and blurs the middle picture, a busy, noisy texture breaks the cells apart.'},
  {k:'rBands', l:'Bands and space', t:'rng', min:0, max:1.5, step:.01, show:()=>S.react, note:'Each cell breathes with the band of its place, low on the left, high on the right. The stereo position leans the layout to its side.'},
  {k:'rSilence', l:'In silence', t:'sel', o:[['rest','Rest'],['hold','Hold'],['carry','Keep the pulse']], show:()=>S.react, note:'Rest: the motion slows to a little residue. Hold: the moment before the silence stays. Keep the pulse: the picture goes on with the beat, or the pace of the last attacks.'},
  {k:'rBeat', l:'Lock the motion to the beat', t:'chk', show:()=>S.react&&!!beatOK(), note:'The motion turns once every 1, 2, 4 or 8 beats, the nearest to its own speed. Offered only when the excerpt has a steady beat.'},
  {k:'_rnobeat', t:'note', text:'No steady beat in this excerpt: the motion keeps its own pace.', show:()=>S.react&&audioOn()&&!beatOK()},
  {k:'rCut', l:'New composition at each section', t:'chk', show:()=>S.react, note:'Where the sound changes its make-up (level, brightness, noise, register), the poster recomposes, on a strong attack nearby. The loop starts again from the first composition.'},
  {k:'_rlinks', t:'rlinks', show:()=>S.react&&audioOn()},
  {k:'_meters', t:'meters', show:()=>S.react&&audioOn()},
  {k:'_rmap', t:'rmap', show:()=>S.react&&audioOn()}]],
 ['Finish', false, [
  {k:'grain', l:'Grain', t:'rng', min:0, max:2, step:.01, note:'Past 1 (100 %), the grain is laid a second time: for a heavily printed look.'},
  {k:'grainType', l:'Kind', t:'sel', o:GRAINS, show:()=>S.grain>0},
  {k:'grainSize', l:'Grain size', t:'rng', min:.3, max:4, step:.01, fmt:v=>Math.round(v*100)+'%', show:()=>S.grain>0},
  {k:'grainRough', l:'Roughness', t:'rng', min:0, max:1, step:.01, show:()=>S.grain>0},
  {k:'grainMove', l:'Grain moves', t:'chk', show:()=>S.grain>0&&S.animate},
  {k:'misreg', l:'Misregistration', t:'rng', min:0, max:1.5, step:.01, note:'As in a print where the colours did not line up: a copy of the centre letters in Accent 2, slightly off, under the ink.'}]],
 ['Export', true, [{k:'_export', t:'export'}]],
 ['Settings', false, [{k:'_settings', t:'settings'}]]];
{ const first = ['Text', 'Frame text', 'Type', 'Elements', 'Colour']; SECTIONS.sort((a, b) => (first.includes(a[0]) ? first.indexOf(a[0]) : 99) - (first.includes(b[0]) ? first.indexOf(b[0]) : 99)); }

const oneLetter = () => S.split === 'letters' && ['shards', 'grid', 'scatter'].includes(S.style);
const fmtV = (c, v) => c.fmt ? c.fmt(v) : (Math.abs(v) < 10 && c.step < 1 ? (+v).toFixed(2) : String(v));
function el(tag, attrs, html) { const e = document.createElement(tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.textContent = html; return e; }
const rowsBy = {};
const folds = {}; // open state of each fold, by its title, kept across rebuilds
// The panel in five groups, each section with a line saying what it holds; the bar under the title jumps to a group.
const GROUPS = [['Words', ['Text', 'Frame text', 'Type', 'Elements']], ['Look', ['Colour', 'Layout', 'Outlines', 'Shapes', 'Living letters', 'Finish']],
  ['Pictures', ['Middle', 'Background', 'Picture fills']], ['Extras', ['Logo', 'QR code', 'Sponsors', 'Motion']], ['Sound', ['Sound', 'Audioreactive']], ['Output', ['Format', 'Export', 'Settings']]];
const HINTS = {'Text': 'The big words in the middle', 'Frame text': 'Title, date, place and blocks', 'Type': 'Typefaces and how the letters sit', 'Elements': 'Move blocks, blend and depth',
  'Colour': 'Palettes and the four colours', 'Layout': 'How the centre text is cut', 'Shapes': 'Discs, bars, stripes and more', 'Living letters': 'Melt, grain, pixels, growth',
  'Finish': 'Grain and misregistration', 'Middle': 'Your image or a shader in the centre', 'Background': 'A shader behind everything', 'Picture fills': 'Pictures inside letters, cells and shapes',
  'QR code': 'A link as a code', 'Sponsors': 'Logos along the foot', 'Motion': 'Animation and its loop', 'Format': 'Size for print or social media', 'Export': 'Image, layers or video', 'Logo': 'Your mark: small, at the centre or as a texture', 'Outlines': 'Borders, frames and dividers', 'Settings': 'Save and open sessions',
  'Sound': 'A sound file and its excerpt, played in the video', 'Audioreactive': 'The poster following the sound'};
function buildUI() {
  const root = $('sections'); root.querySelectorAll('details[data-k]').forEach(d => folds[d.dataset.k] = d.open); const keepTop = document.querySelector('.panel').scrollTop; root.textContent = '';
  const byTitle = Object.fromEntries(SECTIONS.map(s => [s[0], s])), done = new Set(), jump = $('jump'); if (jump) jump.textContent = '';
  const groups = [...GROUPS, ['More', SECTIONS.map(s => s[0]).filter(t => !GROUPS.some(g => g[1].includes(t)))]];
  for (const [g, titles] of groups) { const list = titles.filter(t => byTitle[t]); if (!list.length) continue;
    const h = el('h2', {class: 'grp', id: 'grp-' + g}, g); root.appendChild(h);
    if (jump) { const b = el('button', {class: 'chip'}, g); b.onclick = () => { const pn = document.querySelector('.panel'), hd = document.querySelector('.head'); const top = h.offsetTop - (getComputedStyle(hd).position === 'sticky' ? hd.offsetHeight : 0); if (pn.scrollHeight > pn.clientHeight) pn.scrollTo({top, behavior: 'smooth'}); else h.scrollIntoView({behavior: 'smooth'}); }; jump.appendChild(b); }
    for (const t of list) { const [title, open, ctrls] = byTitle[t]; done.add(t);
      const d = el('details', {'data-k': title}); if (title in folds ? folds[title] : open) d.open = true;
      const sm = el('summary'); const tx = el('span', {class: 'st'}); tx.append(el('b', null, title)); if (HINTS[title]) tx.append(el('small', null, HINTS[title])); sm.appendChild(tx);
      // as in Palinopsia: dice this section, or put it back to its defaults (the words typed stay)
      const tools = el('span', {class: 'sectools'}); const tb = (cls, label, svg, fn) => { const b = el('button', {class: 'stool ' + cls, title: label, 'aria-label': label}); b.innerHTML = svg; b.onclick = e => { e.preventDefault(); e.stopPropagation(); fn(); }; tools.appendChild(b); };
      if (!NO_DICE.includes(title)) tb('dice', 'Randomize this section', DICE_SVG, () => diceSection(title));
      if (title !== 'Settings') tb('back', 'This section\'s defaults', BACK_SVG, () => defaultsSection(title));
      sm.appendChild(tools); d.appendChild(sm);
      const sec = el('div', {class: 'sec'}); d.appendChild(sec);
      for (const c of ctrls) { const row = makeCtrl(c); rowsBy[c.k] = {row, c}; sec.appendChild(row); }
      root.appendChild(d); }
  }
  root.querySelectorAll('details[data-k]').forEach(d => { if (d.dataset.k in folds) d.open = folds[d.dataset.k]; });
  document.querySelector('.panel').scrollTop = keepTop;
  vis();
}
function makeCtrl(c) {
  const id = 'c_' + c.k; let row = el('div', {class: 'row'}); const lab = () => row.appendChild(el('label', {for: id}, c.l));
  if (c.t === 'rng') { lab(); const i = el('input', {type: 'range', id, min: c.min, max: c.max, step: c.step}); i.value = S[c.k]; const v = el('span', {class: 'val'}, fmtV(c, S[c.k]));
    i.oninput = () => { set(c.k, +i.value, true); v.textContent = fmtV(c, +i.value); }; i.onchange = commit; i.ondblclick = () => { i.value = DEF[c.k]; i.oninput(); commit(); }; row.append(i, v); }
  else if (c.t === 'sel' && !c.menu && c.o.length <= 3 && c.o.every(o => String(o[1]).length <= 12)) { row.className = 'row wide'; lab(); const g = el('div', {class: 'seg', role: 'radiogroup', id});
    c.o.forEach(([v, t]) => { const b = el('button', {role: 'radio', 'aria-checked': String(String(S[c.k]) === String(v))}, t); b.onclick = () => { set(c.k, typeof DEF[c.k] === 'number' ? +v : v); commit(); g.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b))); syncUI(); }; g.appendChild(b); }); row.appendChild(g); }
  else if (c.t === 'sel' || c.t === 'font' || c.t === 'fmt') { row.className = 'row wide'; lab(); const s = el('select', {id});
    if (c.t === 'fmt') FORMATS.forEach(([g, l]) => { const og = el('optgroup', {label: g}); l.forEach(f => og.appendChild(el('option', {value: f[0]}, f[1] + (f[2] ? '  ' + f[2] + '×' + f[3] : '')))); s.appendChild(og); });
    else if (c.t === 'font') { if (c.same) s.appendChild(el('option', {value: 'same'}, 'Same as main text'));
      for (const fam of FONT_FAMS) { const og = el('optgroup', {label: fam}); for (const k in FONTMETA) if (FONTMETA[k][1] === fam) og.appendChild(el('option', {value: k, translate: 'no'}, FONTMETA[k][0])); s.appendChild(og); }
      const og = el('optgroup', {label: 'Your own'}); if (fonts.upload) og.appendChild(el('option', {value: 'upload', translate: 'no'}, fonts.upload.names.fullName ? fonts.upload.names.fullName.en : 'Uploaded')); og.appendChild(el('option', {value: '_up'}, 'Upload a font…')); s.appendChild(og); }
    else if (c.groups) c.groups.forEach(([g, l]) => { const og = g ? el('optgroup', {label: g}) : s; l.forEach(([v, t]) => og.appendChild(el('option', {value: v}, t))); if (g) s.appendChild(og); });
    else c.o.forEach(([v, t]) => s.appendChild(el('option', {value: v}, t)));
    s.value = S[c.k]; s.onchange = () => { if (s.value === '_up') { s.value = S[c.k]; upTarget = c.k; $('fontFile').click(); return; } if (c.t === 'font') loadFont(s.value, true); set(c.k, typeof DEF[c.k] === 'number' ? +s.value : s.value); commit(); }; row.appendChild(s); }
  else if (c.t === 'chk') { row.className = 'row tog'; lab(); const sw = el('span', {class: 'switch'}); const i = el('input', {type: 'checkbox', id, role: 'switch'}); i.checked = !!S[c.k]; i.onchange = () => { set(c.k, i.checked); commit(); }; sw.append(i, el('i')); row.appendChild(sw); }
  else if (c.t === 'pair') { row.className = 'row pair'; for (const h of [c.a, c.b]) { const cid = 'c_' + h.k, f = el('div', {class: 'half'}); f.appendChild(el('label', {for: cid}, h.l));
      const i = el('input', {type: h.t === 'num' ? 'number' : 'text', id: cid}); i.value = S[h.k]; i.oninput = () => set(h.k, h.t === 'num' ? +i.value : i.value); i.onchange = commit; f.appendChild(i); row.appendChild(f); } }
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
  else if (c.t === 'imgpal') { row.className = 'row col'; const b = el('button', null, 'Palette from my image'); b.onclick = paletteFromImage;
    row.append(b, el('p', {class: 'note'}, 'Samples the colours of the loaded image: a ground, an ink that stays readable on it, two accents. Each press arranges them differently; Undo goes back.')); }
  else if (c.t === 'dicesec') { row.className = 'row col'; const b = el('button', {class: 'dice'}, c.slot === 'bg' ? '⚄  Randomize the whole background' : '⚄  Randomize the whole middle');
    b.onclick = () => diceSlot(c.slot); row.appendChild(b); }
  else if (c.t === 'living') row = livingUI();
  else if (c.t === 'elements') row = elementsUI();
  else if (c.t === 'sponsors') row = sponsorsUI();
  else if (c.t === 'blocks') row = blocksUI();
  else if (c.t === 'sound') row = soundUI();
  else if (c.t === 'meters') row = meterUI();
  else if (c.t === 'rmap') row = rmapUI();
  else if (c.t === 'rlinks') row = linksUI();
  else if (c.t === 'logo') row = logoUI();
  else if (c.t === 'fxchain') row = fxChain(c.slot);
  else if (c.t === 'imgload') { row.className = 'row col'; const w = el('div', {class: 'two'}); const b = el('button', IMG.has ? null : {class: 'main'}, IMG.has ? 'Replace image…' : 'Load image…'); b.onclick = () => $('imgFile').click();
    const x = el('button', null, 'Remove'); x.disabled = !IMG.has; x.onclick = () => { IMG.has = false; IMG.blob = null; IMG.name = ''; IMG.key = ''; keepSoon(); LAY = null; dirty = true; syncUI(); }; w.append(b, x);
    row.append(w, el('p', {class: 'note'}, IMG.has ? IMG.name + '. Kept in this browser and in saved sessions.' : 'JPG, PNG, WebP or GIF (first frame). You can also drop it on the poster.'));
    if (IMG.has) { const pf = el('button', {class: 'main'}, 'Poster from my image'); pf.onclick = posterFromImage; row.append(pf, el('p', {class: 'note'}, 'Reads the colours, the shapes and any lettering in your image, and builds a new version of the poster from them. Each press gives another one; Undo goes back.')); } }
  else if (c.t === 'settings') { row.className = 'row col';
    const nr = el('div', {class: 'row wide'}); nr.appendChild(el('label', {for: 'c_sessionName'}, 'Session name')); const ni = el('input', {type: 'text', id: 'c_sessionName', placeholder: 'Optional'}); ni.value = S.sessionName || '';
    ni.oninput = () => { S.sessionName = ni.value; }; ni.onchange = commit; ni.onkeydown = e => { if (e.key === 'Enter') { commit(); saveSession(); } }; nr.appendChild(ni); row.appendChild(nr);
    const w = el('div', {class: 'two'}); const a = el('button', {class: 'main'}, 'Save session'), b = el('button', null, 'Open session'); a.onclick = saveSession; b.onclick = () => $('setFile').click();
    const z = el('button', null, 'Reset everything'); armed(z, 'Reset everything', 'Tap again to reset', resetAll);
    w.append(a, b); row.append(w, z, el('p', {class: 'note'}, 'A session file holds everything: the settings, your image, the sponsors\' logos, an uploaded font and what you drew in Marbling, Relief and Diffusion. Open it on any device to carry on. This browser also keeps all of it between visits.')); }
  if (c.note && c.t !== 'area') { const wrap = el('div', {class: 'row col'}); wrap.append(row, el('p', {class: 'note'}, c.note)); return wrap; }
  return row;
}


// Living letters: LivingPath's layers on the main text, top to bottom, each with its switch, and one for all.
function livingUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'}); const list = S.lpFx || []; const put = l => { S.lpFx = l; dirty = true; };
  const tg = el('div', {class: 'row tog'}); tg.appendChild(el('label', {for: 'c_lpTitle'}, 'Also on the title')); const sw = el('span', {class: 'switch'}); const ti = el('input', {type: 'checkbox', id: 'c_lpTitle', role: 'switch'}); ti.checked = !!S.lpTitle;
  ti.onchange = () => { S.lpTitle = ti.checked; dirty = true; commit(); syncUI(); }; sw.append(ti, el('i')); tg.appendChild(sw); box.appendChild(tg);
  if (!S.showText && !S.lpTitle && !(S.logoCenter !== 'off' && logoOf())) box.appendChild(el('p', {class: 'note warn'}, 'The centre text is hidden (Text, Show the centre text): these layers work on its letters, so nothing shows for now.'));
  box.appendChild(el('p', {class: 'note'}, 'The letters of the main text, reworked by a stack of algorithmic layers, after Ivan Murit\'s LivingPath. Reaction-diffusion and phase separation grow for a few seconds.'));
  const POWER = '<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><path d="M10 2.5v7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 5.2a6.2 6.2 0 1 0 8 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const head = el('div', {class: 'fxhead'}); head.appendChild(el('label', null, 'Layers, applied top to bottom'));
  if (list.length) { const on = list.filter(f => !f.off).length, all = on === list.length;
    const t = all ? 'All the layers are on: click to turn them all off' : on ? on + ' of ' + list.length + ' layers on: click to turn them all on' : 'All the layers are off: click to turn them all on';
    const cs = el('button', {class: 'mini power' + (all ? ' on' : on ? ' some' : ''), title: t, 'aria-label': t, 'aria-pressed': String(all)}); cs.innerHTML = POWER;
    cs.onclick = () => { put(S.lpFx.map(f => Object.assign({}, f, {off: all}))); commit(); syncUI(); }; head.appendChild(cs); }
  box.appendChild(head);
  list.forEach((f, n) => { const T = LPT[f.id]; if (!T) return;
    const card = el('div', {class: 'fxcard' + (f.off ? ' off' : '')}); const top = el('div', {class: 'fxtop'});
    const pt = f.off ? 'Off: click to turn it on' : 'On: click to turn it off'; const pw = el('button', {class: 'mini power' + (f.off ? '' : ' on'), title: pt, 'aria-label': pt, 'aria-pressed': String(!f.off)}); pw.innerHTML = POWER;
    pw.onclick = () => { const l = S.lpFx.slice(); l[n] = Object.assign({}, l[n], {off: !f.off}); put(l); commit(); syncUI(); };
    const s = el('select', {id: 'c_lp' + n, 'aria-label': 'Layer ' + (n + 1)}); LP_TYPES.forEach(([v, t]) => s.appendChild(el('option', {value: v}, t))); s.value = f.id;
    s.onchange = () => { const l = S.lpFx.slice(); l[n] = {id: s.value, v: {}, off: f.off}; put(l); commit(); syncUI(); };
    const mk = (t, ti, fn) => { const b = el('button', {class: 'mini', title: ti, 'aria-label': ti}, t); b.onclick = fn; return b; };
    const mv = d => () => { const l = S.lpFx.slice(), m = n + d; if (m < 0 || m >= l.length) return; [l[n], l[m]] = [l[m], l[n]]; put(l); commit(); syncUI(); };
    top.append(pw, s, mk('↑', 'Move up', mv(-1)), mk('↓', 'Move down', mv(1)),
      mk('⚄', 'Dice its settings', () => { const v = {}; for (const [k, d] of Object.entries(T[2])) { const x = d[1] + Math.random() * (d[2] - d[1]); v[k] = d[4] ? Math.round(x) : +x.toFixed(3); } const l = S.lpFx.slice(); l[n] = {id: f.id, v, off: f.off}; put(l); commit(); syncUI(); }),
      mk('✕', 'Remove', () => { put(S.lpFx.filter((_, m) => m !== n)); commit(); syncUI(); }));
    card.appendChild(top); const vv = lpVals(f);
    for (const [k, d] of Object.entries(T[2])) { const id = 'lp_' + n + '_' + k, row = el('div', {class: 'row'}); row.appendChild(el('label', {for: id}, d[3]));
      const step = d[4] ? 1 : (d[2] - d[1]) / 400; const r = el('input', {type: 'range', id, min: d[1], max: d[2], step}); r.value = vv[k];
      const fm = x => d[4] ? String(Math.round(x)) : Math.abs(d[2]) <= 1 && d[1] >= 0 && d[2] <= 1 ? Math.round(x * 100) + '%' : (+x).toFixed(Math.abs(d[2]) < .2 ? 3 : Math.abs(d[2]) <= 2 ? 2 : 0);
      const o = el('span', {class: 'val'}, fm(vv[k]));
      r.oninput = () => { const l = S.lpFx.slice(); l[n] = Object.assign({}, l[n], {v: Object.assign({}, l[n].v || {}, {[k]: +r.value})}); put(l); o.textContent = fm(+r.value); };
      r.onchange = commit; r.ondblclick = () => { r.value = d[0]; r.oninput(); commit(); }; row.append(r, o); card.appendChild(row); }
    box.appendChild(card); });
  const acts = el('div', {class: 'two'}); const a = el('button', null, '+ Add a layer'); a.disabled = list.length >= 6;
  a.onclick = () => { put([...(S.lpFx || []), {id: pick(Math.random, LP_TYPES.map(t => t[0]).filter(t => !list.some(f => f.id === t))) || 'blur', v: {}}]); commit(); syncUI(); };
  const z = el('button', null, 'Remove all'); z.disabled = !list.length; z.onclick = () => { put([]); commit(); syncUI(); };
  acts.append(a, z); box.appendChild(acts); return box;
}
// Elements: each one's lock, and the look of the selected text group.
const LOCK = open => '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="4" y="9" width="12" height="9" rx="1.5" fill="currentColor"/><path d="M7 9V6.5a3 3 0 0 1 ' + (open ? '6 0V5' : '6 0V9') + '" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
// what the poster holds now (from the settings, so the list is right before the first drawing)
function elPresent() { const has = t => !!(t || '').trim(), fr = S.frame !== 'off';
  const on = {title: fr && (has(S.brand) || has(S.sub)), facts: fr && (has(S.date) || has(S.time) || has(S.place) || has(S.addr)), ...Object.fromEntries(BLOCKS.map(k => [k, fr && has(S[k])])), sponsors: S.spoOn && spoList().length > 0, logo: !!(S.logoMark && logoOf()) && S.format !== 'bc-bg', qr: has(S.qrUrl)};
  return ELS.map(([k]) => k).filter(k => on[k]); }
function elementsUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'}); const ks = elPresent();
  if (!ks.length) { box.appendChild(el('p', {class: 'note'}, 'Nothing to move yet: write a title, a date or a block under Frame text.')); return box; }
  if (!ks.includes(SEL)) SEL = ks[0];
  box.appendChild(el('p', {class: 'note'}, 'Everything is locked to start with. An unlocked element is outlined on the poster: drag it there; it snaps to the margins, the centre and the other elements (hold Alt to move it freely). A double click puts it back.'));
  const list = el('div', {class: 'ellist'});
  for (const k of ks) { const e = E(k), moved = k === 'qr' ? S.qrSpot === 'custom' : !!(e.dx || e.dy);
    const r = el('div', {class: 'elrow' + (k === SEL ? ' on' : '')});
    const lk = el('button', {class: 'mini lock' + (e.open ? ' open' : ''), title: e.open ? 'Unlocked: lock it' : 'Locked: unlock it', 'aria-label': e.open ? 'Unlocked: lock it' : 'Locked: unlock it', 'aria-pressed': String(!e.open)}); lk.innerHTML = LOCK(e.open);
    lk.onclick = () => { setEl(k, {open: !e.open}); SEL = k; dirty = true; commit(); syncUI(); };
    const nm = el('button', {class: 'elname', 'aria-pressed': String(k === SEL)}, ELNAME[k]); nm.onclick = () => { SEL = k; dirty = true; syncUI(); };
    const bk = el('button', {class: 'mini', title: 'Put it back', 'aria-label': 'Put it back'}, '↺'); bk.disabled = !moved; bk.onclick = () => putBack(k);
    r.append(lk, nm, bk); list.appendChild(r); }
  box.appendChild(list);
  const acts = el('div', {class: 'two'}); const all = ks.every(k => E(k).open);
  const ua = el('button', null, all ? 'Lock all' : 'Unlock all'); ua.onclick = () => { ks.forEach(k => setEl(k, {open: !all})); dirty = true; commit(); syncUI(); };
  const pb = el('button', null, 'Put all back'); pb.onclick = () => { ks.forEach(k => { if (k !== 'qr') setEl(k, {dx: 0, dy: 0}); }); if (S.qrSpot === 'custom') S.qrSpot = 'auto'; LAY = null; dirty = true; commit(); syncUI(); };
  acts.append(ua, pb); box.appendChild(acts);
  if (!TEXT_ELS.includes(SEL) && SEL !== 'logo') return box;
  const e = E(SEL), k = SEL; box.appendChild(el('p', {class: 'subhead'}, ELNAME[k]));
  const ctl = (p, l, t, o) => { const id = 'e_' + p; const row = el('div', {class: t === 'rng' ? 'row' : 'row wide'}); row.appendChild(el('label', {for: id}, l));
    if (t === 'sel') { const sl = el('select', {id}); o.opts.forEach(([v, tx]) => sl.appendChild(el('option', {value: v}, tx))); sl.value = e[p]; sl.onchange = () => { setEl(k, {[p]: sl.value}); dirty = true; commit(); syncUI(); }; row.appendChild(sl); }
    else { const r = el('input', {type: 'range', id, min: o.min, max: o.max, step: o.step}); r.value = e[p]; const v = el('span', {class: 'val'}, o.fmt(e[p]));
      r.oninput = () => { setEl(k, {[p]: +r.value}); v.textContent = o.fmt(+r.value); dirty = true; }; r.onchange = commit; r.ondblclick = () => { r.value = EL_DEF[p]; r.oninput(); commit(); }; row.append(r, v); }
    box.appendChild(row); };
  const pct = v => Math.round(v * 100) + '%', deg = v => Math.round(v) + '°', sgn = v => (v > 0 ? '+' : '') + Math.round(v * 60) + '°';
  ctl('blend', 'Blend', 'sel', {opts: BLENDS});
  if (e.blend === '50add') box.appendChild(el('p', {class: 'note'}, '50 add: at 50% the words are added at full; at 100% they cover what is under them.'));
  ctl('alpha', 'Opacity', 'rng', {min: .05, max: 1, step: .01, fmt: pct});
  ctl('depth', 'Depth', 'sel', {opts: [['none', 'None'], ['extrude', 'Extrusion'], ['shadow', 'Long shadow'], ['fade', 'Long shadow, fading']]});
  if (e.depth !== 'none') { ctl('dAmt', 'Length', 'rng', {min: .02, max: 1, step: .01, fmt: pct}); ctl('dAng', 'Direction', 'rng', {min: 0, max: 359, step: 1, fmt: deg});
    ctl('dCol', 'Its colour', 'sel', {opts: [['shade', 'Shade'], ['ink', 'Ink'], ['a1', 'Accent 1'], ['a2', 'Accent 2'], ['bg', 'Ground']]}); }
  if (k === 'logo' && S.logoCol === 'original') box.appendChild(el('p', {class: 'note'}, 'Turn and tilt work on a logo in one colour (Logo, Colour).'));
  else { ctl('tiltX', 'Turn', 'rng', {min: -1, max: 1, step: .01, fmt: sgn}); ctl('tiltY', 'Tilt', 'rng', {min: -1, max: 1, step: .01, fmt: sgn}); }
  ctl('bevel', 'Bevel', 'rng', {min: 0, max: 1, step: .01, fmt: pct});
  if (e.bevel > 0) ctl('light', 'Light from', 'rng', {min: 0, max: 359, step: 1, fmt: deg});
  const rs = el('button', null, 'Reset its look'); rs.onclick = () => { const cur = E(k); S.el = Object.assign({}, S.el, {[k]: {dx: cur.dx, dy: cur.dy, open: cur.open}}); dirty = true; commit(); syncUI(); };
  box.appendChild(rs); return box;
}
// Frame text's blocks: up to six. Beyond three they stack under the first three, in the same columns.
function blocksUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'}), n = clamp(Math.round(S.blocksShown || 3), 1, 6);
  for (let i = 0; i < n; i++) { const k = BLOCKS[i], id = 'c_' + k, row = el('div', {class: 'row col'}), head = el('div', {class: 'blockhead'});
    head.appendChild(el('label', {for: id}, 'Block ' + (i + 1)));
    if (n > 1) { const rm = el('button', {class: 'mini', title: 'Remove this block', 'aria-label': 'Remove block ' + (i + 1)}, '✕');
      rm.onclick = () => { const el2 = Object.assign({}, S.el); for (let j = i; j < 5; j++) { S[BLOCKS[j]] = S[BLOCKS[j + 1]]; if (el2[BLOCKS[j + 1]]) el2[BLOCKS[j]] = el2[BLOCKS[j + 1]]; else delete el2[BLOCKS[j]]; }
        S[BLOCKS[5]] = ''; delete el2[BLOCKS[5]]; S.el = el2; S.blocksShown = n - 1; LAY = null; dirty = true; commit(); syncUI(); }; head.appendChild(rm); }
    const t = el('textarea', {id, rows: 2}); t.value = S[k] || ''; t.oninput = () => set(k, t.value); t.onchange = commit; row.append(head, t); box.appendChild(row); }
  if (n < 6) { const add = el('button', null, '+ Add a block'); add.onclick = () => { S.blocksShown = n + 1; commit(); syncUI(); const t = $('c_' + BLOCKS[n]); if (t) t.focus(); }; box.appendChild(add); }
  box.appendChild(el('p', {class: 'note'}, n > 3 ? 'Blocks 4 to 6 sit under blocks 1 to 3, in the same columns.' : 'Each block is a few lines at the foot (or where the composition puts it). Up to six.'));
  return box;
}
// The poster's logo: its picture, replace, remove.
function logoUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'}), l = logoOf();
  if (!l) { const b = el('button', {class: 'main'}, 'Load a logo…'); b.onclick = () => { spoTarget = -2; $('logoFile').click(); };
    box.append(b, el('p', {class: 'note'}, 'Your own mark (not a sponsor\'s). SVG, or PNG with a transparent background, works best. It can be a small mark, the centre of the poster, a texture, or all three.')); return box; }
  const card = el('div', {class: 'spo'}), th = el('button', {class: 'logo', title: 'Replace the logo', 'aria-label': 'Replace the logo'});
  const c = document.createElement('canvas'), s = Math.min(1, 96 / Math.max(l.w, l.h)); c.width = Math.max(1, Math.round(l.w * s)); c.height = Math.max(1, Math.round(l.h * s)); c.getContext('2d').drawImage(l.c, 0, 0, c.width, c.height); th.appendChild(c);
  th.onclick = () => { spoTarget = -2; $('logoFile').click(); };
  const nm = el('span', {class: 'lname', translate: 'no'}, l.name || 'logo'), rm = el('button', {class: 'mini', title: 'Remove', 'aria-label': 'Remove'}, '✕');
  rm.onclick = () => { S.logoId = ''; LAY = null; dirty = true; commit(); keepSoon(); syncUI(); };
  const acts = el('div', {class: 'spoacts'}); acts.append(rm); card.append(th, nm, acts); box.appendChild(card);
  if (!logoTrace(l)) box.appendChild(el('p', {class: 'note warn'}, 'No shape could be read in it (fully transparent or blank).'));
  return box;
}
// Sponsors: a row each (its logo, its line of text, order, remove), at most ten.
let spoTarget = -1;
function sponsorsUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'}); const list = S.sponsors || [];
  list.forEach((sp, n) => { const card = el('div', {class: 'spo'}); const l = LOGOS[sp.id];
    const th = el('button', {class: 'logo', title: l ? 'Replace the logo' : 'Add a logo', 'aria-label': l ? 'Replace the logo' : 'Add a logo'});
    if (l) { const c = document.createElement('canvas'), s = Math.min(1, 96 / Math.max(l.w, l.h)); c.width = Math.max(1, Math.round(l.w * s)); c.height = Math.max(1, Math.round(l.h * s)); c.getContext('2d').drawImage(l.c, 0, 0, c.width, c.height); th.appendChild(c); } else th.textContent = 'Logo…';
    th.onclick = () => { spoTarget = n; $('logoFile').click(); };
    const ti = el('input', {type: 'text', placeholder: 'Line under it (optional)', 'aria-label': 'Line under the logo ' + (n + 1)}); ti.value = sp.cap || '';
    ti.oninput = () => { const a = S.sponsors.slice(); a[n] = Object.assign({}, a[n], {cap: ti.value}); S.sponsors = a; LAY = null; dirty = true; }; ti.onchange = commit;
    const mv = d => () => { const a = S.sponsors.slice(), m = n + d; if (m < 0 || m >= a.length) return; [a[n], a[m]] = [a[m], a[n]]; S.sponsors = a; LAY = null; dirty = true; commit(); syncUI(); };
    const mk = (t, ti2, fn) => { const b = el('button', {class: 'mini', title: ti2, 'aria-label': ti2}, t); b.onclick = fn; return b; };
    const acts = el('div', {class: 'spoacts'}); acts.append(mk('↑', 'Move up', mv(-1)), mk('↓', 'Move down', mv(1)), mk('✕', 'Remove', () => { S.sponsors = S.sponsors.filter((_, m) => m !== n); LAY = null; dirty = true; commit(); keepSoon(); syncUI(); }));
    card.append(th, ti, acts); box.appendChild(card); });
  const add = el('button', {class: list.length ? '' : 'main'}, '+ Add a sponsor'); add.disabled = list.length >= 10; add.onclick = () => { spoTarget = -1; $('logoFile').click(); };
  box.append(add, el('p', {class: 'note'}, list.length >= 10 ? 'Ten sponsors, the most the line holds.' : 'Up to ten. PNG with a transparent background, SVG, JPG or WebP. They line up along the foot of the poster.'));
  return box;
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
      r.oninput = () => { put(i.NAME, +r.value); o.textContent = (+r.value).toFixed(2); }; r.onchange = commit; r.ondblclick = () => { r.value = defaults(id)[i.NAME]; r.oninput(); commit(); }; row.append(r, o); }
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
  // as in Palinopsia: a switch for each effect, and one for the whole chain (lit when all are on, half lit
  // when some are; a click turns them all off, or all back on)
  const POWER = '<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><path d="M10 2.5v7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6 5.2a6.2 6.2 0 1 0 8 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  const head = el('div', {class: 'fxhead'}); head.appendChild(el('label', null, 'Effects, applied top to bottom'));
  if (list.length) { const on = list.filter(f => !f.off).length, all = on === list.length;
    const t = all ? 'All the effects are on: click to turn them all off' : on ? on + ' of ' + list.length + ' effects on: click to turn them all on' : 'All the effects are off: click to turn them all on';
    const cs = el('button', {class: 'mini power' + (all ? ' on' : on ? ' some' : ''), title: t, 'aria-label': t, 'aria-pressed': String(all)}); cs.innerHTML = POWER;
    cs.onclick = () => { S[key] = S[key].map(f => Object.assign({}, f, {off: all})); dirty = true; commit(); syncUI(); }; head.appendChild(cs); }
  box.appendChild(head);
  list.forEach((f, n) => { if (!SH[f.id]) return;
    const card = el('div', {class: 'fxcard' + (f.off ? ' off' : '')}); const top = el('div', {class: 'fxtop'});
    const pt = f.off ? 'Off: click to turn it on' : 'On: click to turn it off'; const pw = el('button', {class: 'mini power' + (f.off ? '' : ' on'), title: pt, 'aria-label': pt, 'aria-pressed': String(!f.off)}); pw.innerHTML = POWER;
    pw.onclick = () => { const l = S[key].slice(); l[n] = Object.assign({}, l[n], {off: !f.off}); S[key] = l; dirty = true; commit(); syncUI(); }; top.appendChild(pw);
    const s = shaderSelect('c_' + key + n, FX_IDS, fxGroup); s.value = f.id; s.onchange = () => { const l = S[key].slice(); l[n] = {id: s.value, v: {}, off: f.off}; S[key] = l; dirty = true; commit(); syncUI(); };
    const mk = (t, title, fn) => { const b = el('button', {class: 'mini', title, 'aria-label': title}, t); b.onclick = fn; return b; };
    const mv = d => () => { const l = S[key].slice(); const m = n + d; if (m < 0 || m >= l.length) return; [l[n], l[m]] = [l[m], l[n]]; S[key] = l; dirty = true; commit(); syncUI(); };
    top.append(s, mk('↑', 'Move up', mv(-1)), mk('↓', 'Move down', mv(1)), mk('⚄', 'Dice its settings', () => { const l = S[key].slice(); l[n] = {id: f.id, v: dice(f.id), off: f.off}; S[key] = l; dirty = true; commit(); syncUI(); }), mk('✕', 'Remove', () => { S[key] = S[key].filter((_, m) => m !== n); dirty = true; commit(); syncUI(); }));
    card.appendChild(top);
    const det = el('details', {'data-k': slot + ':fx' + n + ':' + f.id}); det.appendChild(el('summary', null, 'Its settings')); const inner = el('div', {class: 'sec', style: 'padding:0 0 8px'}); det.appendChild(inner); card.appendChild(det);
    paramRows(inner, slot + ':fx' + n, f.id, nm => Object.assign(defaults(f.id), f.v || {})[nm], (nm, v) => { const l = S[key].slice(); l[n] = {id: f.id, v: Object.assign({}, l[n].v || {}, {[nm]: v}), off: f.off}; S[key] = l; dirty = true; });
    box.appendChild(card);
  });
  const acts = el('div', {class: 'two'}); const a = el('button', null, '+ Add effect'), r = el('button', null, 'Random effects');
  a.disabled = list.length >= 6; a.onclick = () => { S[key] = [...S[key], {id: pick(Math.random, FX_IDS), v: {}}]; dirty = true; commit(); syncUI(); };
  r.onclick = () => { S[key] = randomFx(Math.random); dirty = true; commit(); syncUI(); };
  acts.append(a, r); box.appendChild(acts);
  return box;
}
// The dice of the Background and Middle sections: everything in that part at once (source and its settings,
// effects, colours, tones, how it shows); the rest of the poster stays. Undo goes back.
// Section dice and defaults. What a section holds: the keys of its controls, and what lives behind its custom
// controls. Words people typed (the texts, the link, the caption, the session's name, the sponsors) are never touched.
const NO_DICE = ['Format', 'Export', 'Settings', 'Sound', 'Audioreactive'];
const DICE_SVG = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/><circle cx="13" cy="13" r="1.5" fill="currentColor"/><circle cx="10" cy="10" r="1.5" fill="currentColor"/></svg>';
const BACK_SVG = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5.2 8.5A5.5 5.5 0 1 1 5 12.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4.4 4.2v4.6H9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const WORDS = ['text', 'brand', 'sub', 'date', 'time', 'place', 'addr', 'blockA', 'blockB', 'blockC', 'blockD', 'blockE', 'blockF', 'blocksShown', 'qrUrl', 'qrCaption', 'sponsors', 'logoId', 'sessionName', 'cw', 'ch', 'showText', 'spoOn', 'react'];
const SECTION_EXTRA = {Middle: ['midSrc', 'midVals', 'midFx'], Background: ['bgSrc', 'bgVals', 'bgFx'], Colour: ['palette', 'bg', 'ink', 'a1', 'a2'], Elements: ['el'], 'Living letters': ['lpFx', 'lpTitle'],
  'Frame text': ['comp'], Audioreactive: ['rMap'], Export: ['imgType', 'exportScale', 'vidRepeat', 'svgText']};
function sectionKeys(title) {
  const sec = SECTIONS.find(x => x[0] === title); if (!sec) return []; const ks = new Set(SECTION_EXTRA[title] || []);
  for (const c of sec[2]) { if (c.t === 'pair') { ks.add(c.a.k); ks.add(c.b.k); } else if (c.k[0] !== '_') ks.add(c.k); }
  return [...ks].filter(k => k in DEF && !WORDS.includes(k));
}
function defaultsSection(title) {
  for (const k of sectionKeys(title)) S[k] = JSON.parse(JSON.stringify(DEF[k]));
  if (title === 'Logo' && logoOf()) S.logoMark = true; // a loaded logo stays in sight
  if (title === 'Format') fit(); LAY = null; dirty = true; commit(); syncUI(); toast(title + ': back to its defaults.');
}
function diceSection(title) {
  const r = Math.random;
  if (title === 'Background' || title === 'Middle') { diceSlot(title === 'Background' ? 'bg' : 'mid'); return; }
  if (title === 'Logo' && !logoOf()) { toast('Load a logo first.'); return; }
  if (title === 'Colour') { if (r() < .85) { [S.bg, S.ink, S.a1, S.a2] = newPalette(r); S.palette = ''; } else applyPalette(pick(r, Object.keys(PALETTES))); /* mostly new, now and then a saved one */ if (r() < .5) [S.a1, S.a2] = [S.a2, S.a1]; LAY = null; dirty = true; commit(); syncUI(); return; }
  if (title === 'Living letters') { const ids = LP_TYPES.map(t => t[0]).sort(() => r() - .5).slice(0, 1 + Math.floor(r() * 2));
    S.lpFx = ids.map(id => { const v = {}; for (const [k, d] of Object.entries(LPT[id][2])) { const x = lerp(d[1], d[2], .2 + r() * .6); v[k] = d[4] ? Math.round(x) : +x.toFixed(3); } return {id, v}; }); dirty = true; commit(); syncUI(); return; }
  if (title === 'Elements') { const el2 = Object.assign({}, S.el);
    for (const k of TEXT_ELS) { const e = Object.assign({}, el2[k] || {}); e.blend = r() < .6 ? 'normal' : pick(r, ['multiply', 'difference', 'exclusion', 'overlay', 'screen', 'softlight']);
      e.depth = pick(r, ['none', 'none', 'extrude', 'shadow', 'fade']); e.dAmt = +(.15 + r() * .5).toFixed(2); e.dAng = Math.round(r() * 360); e.tiltX = r() < .25 ? +((r() - .5) * .8).toFixed(2) : 0; e.tiltY = r() < .25 ? +((r() - .5) * .8).toFixed(2) : 0; e.bevel = r() < .3 ? +(r() * .8).toFixed(2) : 0; el2[k] = e; }
    S.el = el2; dirty = true; commit(); syncUI(); return; }
  // any other section: each of its controls drawn at random, sliders towards the middle of their range
  const sec = SECTIONS.find(x => x[0] === title); if (!sec) return;
  for (const c of sec[2]) { if (!(c.k in DEF) || WORDS.includes(c.k)) continue;
    if (c.t === 'rng') { const hi = c.k === 'grain' ? 1 : c.max, x = c.min + (hi - c.min) * (.1 + (r() + r()) / 2 * .8); /* a second pass of grain only by hand */ S[c.k] = c.step >= 1 ? Math.round(x) : +x.toFixed(3); }
    else if (c.t === 'sel') { const v = pick(r, c.o)[0]; S[c.k] = typeof DEF[c.k] === 'number' ? +v : v; }
    else if (c.t === 'chk') S[c.k] = r() < .5;
    else if (c.t === 'font') S[c.k] = c.same && r() < .3 ? 'same' : pick(r, Object.keys(FONTMETA)); }
  if (title === 'Frame text' && S.frame === 'off') S.frame = 'bands';
  if (title === 'Shapes' && S.spKind === 'none') S.spKind = pick(r, ['discs', 'bars', 'arcs', 'blobs', 'stripes']);
  if (title === 'Finish' && !(S.grain > 0)) S.grain = +(.2 + r() * .4).toFixed(2);
  if (title === 'Logo' && !S.logoMark && S.logoCenter === 'off' && S.logoTex === 'off') S.logoMark = true;
  if (title === 'Outlines' && S.outline === 'none' && S.outDiv === 'none') S.outline = pick(r, ['single', 'double', 'thickthin']);
  LAY = null; dirty = true; commit(); syncUI();
}
function diceSlot(slot) {
  const r = Math.random, srcs = GEN_IDS.filter(i => i !== 'solid-color'), BL = ['normal', 'normal', 'normal', 'multiply', 'screen', 'overlay', 'softlight', 'difference', 'exclusion', 'lighten', 'darken', 'add', '50add'];
  if (slot === 'bg') {
    S.bgSrc = pick(r, srcs); S.bgVals = Object.assign({}, S.bgVals, {[S.bgSrc]: dice(S.bgSrc, r)}); S.bgArea = pick(r, ['full', 'full', 'band']); S.bandSize = +(.15 + r() * .6).toFixed(2);
    S.bgBlend = pick(r, BL); S.bgAlpha = +(.55 + r() * .45).toFixed(2); S.bgTone = pick(r, ['palette', 'palette', 'duotone', 'own']); S.bgSteps = pick(r, [0, 0, 3, 4, 5]); S.bgFx = r() < .75 ? randomFx(r) : [];
  } else {
    if (S.midPic === 'none' || (S.midPic === 'image' && !IMG.has)) S.midPic = 'source';
    if (S.midPic === 'source') { S.midSrc = pick(r, srcs); S.midVals = Object.assign({}, S.midVals, {[S.midSrc]: dice(S.midSrc, r)}); }
    else { S.imgZoom = +(1 + r() * .6).toFixed(2); S.imgPanX = +((r() - .5) * .6).toFixed(2); S.imgPanY = +((r() - .5) * .6).toFixed(2); }
    S.midFx = r() < .85 ? randomFx(r) : []; S.midTone = pick(r, ['own', 'palette', 'duotone']); S.midSteps = pick(r, [0, 0, 3, 4, 5]);
    S.imgLayout = r() < .4 ? 'cut' : 'whole'; S.imgPieces = 3 + Math.floor(r() * 14); S.imgShift = +(r() * .6).toFixed(2); S.imgArea = r() < .7 ? 'zone' : 'full';
    S.imgBlend = S.showText ? pick(r, BL) : pick(r, ['normal', 'normal', 'multiply', 'screen']); S.imgAlpha = +(S.showText ? .45 + r() * .55 : .8 + r() * .2).toFixed(2);
  }
  LAY = null; dirty = true; commit(); syncUI();
}
function randomFx(r) { const n = 1 + Math.floor(r() * 3); const ids = FX_IDS.slice().sort(() => r() - .5).slice(0, n); return ids.map(id => ({id, v: dice(id, r)})); }
// Back to the basic poster: every setting, the image, the drawings and the zoom. The settings can be undone.
function resetAll() { S = Object.assign({}, DEF); stopSound(); Object.assign(AUD, {has: false, blob: null, name: '', buf: null, dur: 0, F: null, peaks: null, SM: null, D: null}); IMG.has = false; IMG.blob = null; IMG.name = ''; IMG.key = ''; DRAW = {}; ENGINE && (ENGINE.dropNative('bg:src'), ENGINE.dropNative('mid:src')); keepSoon(); LAY = null; ZOOM = null; commit(); fit(); syncUI(); toast('Back to the basic poster. Undo brings the settings back.'); }
// a button that asks for a second tap within 3 s
function armed(b, label, again, fn) { b.onclick = () => { if (b.dataset.armed) { delete b.dataset.armed; b.textContent = label; b.classList.remove('arm'); fn(); } else { b.dataset.armed = 1; b.textContent = again; b.classList.add('arm'); setTimeout(() => { if (b.dataset.armed) { delete b.dataset.armed; b.textContent = label; b.classList.remove('arm'); } }, 3000); } }; }
function vis() { for (const k in rowsBy) { const {row, c} = rowsBy[k]; row.hidden = c.show ? !c.show() : false; } $('drop').hidden = !(S.midPic === 'image' && !IMG.has); }
// the panel rebuilt, the focus (keyboard) put back on the same control
function syncUI() { const root = $('sections'), q = 'button, input, select, textarea, summary', a = document.activeElement, i = a && root.contains(a) ? [...root.querySelectorAll(q)].indexOf(a) : -1;
  buildUI(); if (i >= 0) { const b = root.querySelectorAll(q)[i]; if (b) b.focus({preventScroll: true}); }
  const bp = $('bPlay'); if (bp) bp.textContent = S.animate ? 'Pause' : 'Play'; dirty = true; }
function applyPalette(n) { const p = PALETTES[n]; S.palette = n; [S.bg, S.ink, S.a1, S.a2] = p; }
// A palette never seen: from one hue and a harmony (complementary, split, triad, analogous, square, one hue and its
// opposite), in OKLCH so lightness means what it looks like. The ground pale, deep or vivid; the ink on a hue of the
// harmony, pushed until it reads on the ground (contrast 4.5 at least); two accents that show on it and apart.
function newPalette(r) {
  const lch = (L, C, h) => okl.hex([L, C * Math.cos(h * Math.PI / 180), C * Math.sin(h * Math.PI / 180)]);
  const h0 = r() * 360, harm = pick(r, [[0, 180], [0, 150, 210], [0, 120, 240], [0, 30, -30], [0, 90, 180, 270], [0, 0, 180]]);
  const hue = i => (h0 + harm[i % harm.length] + (r() - .5) * 18 + 720) % 360;
  const mode = pick(r, ['pale', 'pale', 'pale', 'deep', 'deep', 'vivid']);
  const bg = mode === 'pale' ? lch(.9 + r() * .07, .012 + r() * .07, hue(0)) : mode === 'deep' ? lch(.16 + r() * .14, .02 + r() * .09, hue(0)) : lch(.62 + r() * .24, .13 + r() * .1, hue(0));
  const light = lum(bg) > .18; let iL = light ? .14 + r() * .22 : .9 + r() * .08; const iC = r() < .35 ? .008 : .04 + r() * .13, ih = hue(1);
  let ink = lch(iL, iC, ih); for (let i = 0; i < 30 && contrastOf(ink, bg) < 4.5; i++) { iL = clamp(iL + (light ? -.03 : .03), 0, 1); ink = lch(iL, iC, ih); }
  if (contrastOf(ink, bg) < 4.5) ink = light ? '#0d0d0d' : '#f6f4ee';
  let a1, a2; for (let t = 0; t < 40; t++) {
    a1 = lch(.5 + r() * .35, .12 + r() * .13, hue(2)); a2 = lch(.45 + r() * .4, .1 + r() * .15, hue(r() < .5 ? 3 : 1));
    if (contrastOf(a1, bg) >= 1.5 && contrastOf(a2, bg) >= 1.5 && (contrastOf(a1, a2) >= 1.25 || Math.abs(okl.from(...hex3(a1).map(v => v * 255))[1] - okl.from(...hex3(a2).map(v => v * 255))[1]) > .08)) break; }
  for (const k of [0, 1]) { let a = k ? a2 : a1; for (let L = light ? .55 : .7, i = 0; i < 20 && contrastOf(a, bg) < 1.5; i++, L += light ? -.04 : .04) a = lch(clamp(L, 0, 1), .18, hue(k + 2)); if (k) a2 = a; else a1 = a; } // the rare draw that never showed
  return [bg, ink, a1, a2];
}

/* ---------- state, history ---------- */
const hist = [], fut = []; let last = JSON.stringify(S);
function set(k, v, live) { S[k] = v; const relay = !/^(bg|fill|sh)[A-Z]/.test(k) && !['midSrc','midTone','midSteps','bandSize','imgZoom','imgPanX','imgPanY','imgFit','imgBlend','imgAlpha','imgShift','bg','ink','a1','a2','g1','g2','g3','glAlpha','glScale','glDetail','glMotion','glSteps','grain','grainType','grainSize','grainRough','grainMove','misreg','wobble','motion','drift','spAlpha','spBlend','loop','cycles','animate','still','letter','strokeW','imgType','jpgQ','exportScale','vidRepeat','spoColor','audioVol','audioListen','audioStart','audioEnd','react','rRel','rLoose','rAmt','rGate','rTimbre','rHue','rGesture','rTransform','rBands','rSilence','rBeat','rCut'].includes(k);
  if (relay) LAY = null; if (k === 'format' || k === 'cw' || k === 'ch') fit(); dirty = true; vis(); if (k === 'animate') $('bPlay').textContent = v ? 'Pause' : 'Play'; }
const noAnim = j => j.replace(/"animate":(true|false),?/, '');
function commit() { const now = JSON.stringify(S); if (now === last) return; if (noAnim(now) === noAnim(last)) { last = now; try { localStorage.setItem('posteria.v2', now); } catch (e) {} return; } hist.push(last); if (hist.length > 100) hist.shift(); fut.length = 0; last = now; try { localStorage.setItem('posteria.v2', now); } catch (e) {} undoBtns(); }
// Values this build cannot serve (from an older or newer session) go back to their defaults.
function sanitize() {
  if (!FMT[S.format]) S.format = DEF.format;
  if (S.comp && !(S.comp.t >= 0 && S.comp.t < COMP_NAMES.length && S.comp.cols > 0 && S.comp.ratio > 1)) S.comp = {...COMP_DEF};
  if (!FONTNAMES[S.font] && !(S.font === 'upload' && fonts.upload)) S.font = DEF.font;
  if (!FONTNAMES[S.frameFont] && S.frameFont !== 'same' && !(S.frameFont === 'upload' && fonts.upload)) S.frameFont = DEF.frameFont;
  if (S.bgSrc !== 'none' && !SH[S.bgSrc]) S.bgSrc = DEF.bgSrc; if (!SH[S.midSrc]) S.midSrc = DEF.midSrc;
  S.bgFx = S.bgFx.filter(f => f && SH[f.id]); S.midFx = S.midFx.filter(f => f && SH[f.id]); S.lpFx = (S.lpFx || []).filter(f => f && LPT[f.id]);
  for (const k in DEF) { const d = DEF[k], v = S[k];
    if (typeof d === 'string' && typeof v !== 'string') S[k] = v === null || v === undefined || typeof v === 'object' ? d : String(v);
    else if (typeof d === 'number' && typeof v !== 'number') { const n = parseFloat(v); S[k] = isFinite(n) ? n : d; }
    else if (typeof d === 'number' && !isFinite(v)) S[k] = d;
    else if (typeof d === 'boolean' && typeof v !== 'boolean') S[k] = !!v; }
  S.sponsors = (Array.isArray(S.sponsors) ? S.sponsors : []).filter(x => x && typeof x === 'object').slice(0, 10).map(x => ({...x, id: typeof x.id === 'string' ? x.id : '', cap: typeof x.cap === 'string' ? x.cap : ''}));
  if (!S.el || typeof S.el !== 'object' || Array.isArray(S.el)) S.el = {}; for (const k in S.el) if (!S.el[k] || typeof S.el[k] !== 'object') delete S.el[k];
  if (S.comp && !(Number.isInteger(S.comp.t) && [4, 6, 12].includes(S.comp.cols))) S.comp = {...COMP_DEF};
  S.perLine = Math.max(0, Math.round(+S.perLine || 0));
  const AF = AFEAT.map(a => a[0]), AD = ADEST.map(a => a[0]); S.rMap = (Array.isArray(S.rMap) ? S.rMap : []).filter(x => x && AF.includes(x.src) && AD.includes(x.dst)).slice(0, 12).map(x => ({src: x.src, dst: x.dst, depth: clamp(+x.depth || 0, -1, 1), why: typeof x.why === 'string' ? x.why.slice(0, 200) : ''}));
  S.audioStart = Math.max(0, S.audioStart); S.audioEnd = Math.max(0, S.audioEnd);
  S.blocksShown = Math.max(clamp(Math.round(+S.blocksShown || 3), 1, 6), BLOCKS.reduce((m, k, i) => (S[k] || '').trim() ? i + 1 : m, 0));
  for (const [, , ctrls] of SECTIONS) for (const c of ctrls) { if (!(c.k in DEF)) continue;
    if (c.t === 'rng' && typeof c.min === 'number') S[c.k] = clamp(+S[c.k], c.min, c.max);
    else if (c.t === 'sel' && c.o && !c.o.some(o => String(o[0]) === String(S[c.k]))) S[c.k] = DEF[c.k];
    else if (c.t === 'chk') S[c.k] = S[c.k] === true || S[c.k] === 1 || S[c.k] === 'true'; }
}
function restore(js) { const anim = S.animate; S = migrate(Object.assign({}, DEF, JSON.parse(js))); sanitize(); S.animate = anim; keepSoon(); if (!fonts.upload) { if (S.font === 'upload') S.font = 'anton'; if (S.frameFont === 'upload') S.frameFont = 'grotesk'; } js = JSON.stringify(S); last = js; LAY = null; fit(); syncUI(); try { localStorage.setItem('posteria.v2', js); } catch (e) {} undoBtns(); }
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
armed($('bInit'), 'Init', 'Sure?', resetAll);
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
  S.spKind = pick(r, ['none','discs','rings','bars','arcs','crosses','blobs','stripes','halftone']); S.spCount = 2 + Math.floor(r() * 12); S.spSize = +(.2 + r() * .9).toFixed(2); S.spArea = r() < .6 ? 'zone' : 'full'; S.spColor = pick(r, ['a1','a2','mixed']); S.spBlend = pick(r, ['normal','multiply','difference','screen']); S.spLayer = r() < .75 ? 'behind' : 'over';
  if (S.midPic !== 'none') { S.imgLayout = r() < .4 ? 'cut' : 'whole'; S.imgPieces = 3 + Math.floor(r() * 14); S.imgShift = +(r() * .6).toFixed(2); }
  S.misreg = r() < .3 ? +(r()).toFixed(2) : 0; S.grain = +(r() * .5).toFixed(2); S.grainType = pick(r, GRAINS.map(g => g[0]));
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
  await kput('image', IMG.has && IMG.blob ? {blob: IMG.blob, name: IMG.name} : null); await kput('font', FONTUP); await kput('draw', DRAW); await kput('audio', AUD.has && AUD.blob ? {blob: AUD.blob, name: AUD.name} : null);
  const lg = {}; for (const s of [...(S.sponsors || []), {id: S.logoId}]) if (s && LOGOS[s.id]) lg[s.id] = {blob: LOGOS[s.id].blob, name: LOGOS[s.id].name}; await kput('logos', lg);
} catch (e) { console.warn('Posteria: this browser would not keep the image or drawings', e); } }, 700); }
async function useImageBlob(blob, name) { const bmp = await createImageBitmap(blob); IMG.bmp = bmp; IMG.blob = blob; IMG.has = true; IMG.name = name; IMG.n = (IMG.n || 0) + 1; IMG.key = ''; }
function useFont(buf, name) { fonts.upload = opentype.parse(buf.slice(0)); FONTUP = {name, buf}; geomCache.clear(); }
// What this browser kept, read once before the first frame (never more than 2 s).
async function loadKept() {
  const all = (async () => {
    const one = async (n, f) => { try { const v = await kget(n); if (v) await f(v); } catch (e) { console.warn('Posteria: the kept ' + n + ' could not be read', e); } };
    await one('image', im => im.blob && useImageBlob(im.blob, im.name));
    await one('font', ft => ft.buf && useFont(ft.buf, ft.name));
    await one('draw', dr => { if (typeof dr === 'object') DRAW = dr; });
    await one('audio', au => au.blob && loadAudioBlob(au.blob, au.name, true));
    await one('logos', async lg => { if (typeof lg === 'object') for (const id in lg) { try { LOGOS[id] = await logoFrom(lg[id].blob, lg[id].name); } catch (e) {} } });
    LAY = null; dirty = true; // when it arrives after the first frame
  })();
  await Promise.race([all, new Promise(r => setTimeout(r, 2000))]);
}
const toB64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
async function saveSession() {
  const o = {posteria: 1, saved: new Date().toISOString(), state: S, draw: DRAW, image: null, font: null};
  if (IMG.has && IMG.blob) o.image = {name: IMG.name, type: IMG.blob.type || 'image/png', data: toB64(await IMG.blob.arrayBuffer())};
  if (FONTUP) o.font = {name: FONTUP.name, data: toB64(FONTUP.buf)};
  if (AUD.has && AUD.blob) o.audio = {name: AUD.name, type: AUD.blob.type || 'audio/mpeg', data: toB64(await AUD.blob.arrayBuffer())};
  o.logos = []; for (const s of [...(S.sponsors || []), {id: S.logoId}]) if (s && LOGOS[s.id]) { const l = LOGOS[s.id]; o.logos.push({id: s.id, name: l.name, type: l.blob.type || 'image/png', data: toB64(await l.blob.arrayBuffer())}); }
  const d = new Date(); const day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  // the file is named after the session when it has a name (letters, digits, dashes), else after the day
  const nm = (S.sessionName || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).toLowerCase();
  saveFile(new Blob([JSON.stringify(o)], {type: 'application/json'}), 'posteria-' + (nm ? nm + '-' : 'session-') + day + '.json');
}
async function openSession(o) {
  if (o.font && o.font.data) useFont(b64(o.font.data), o.font.name); else { FONTUP = null; delete fonts.upload; }
  let imgOk = false; if (o.image && o.image.data) { try { await useImageBlob(new Blob([b64(o.image.data)], {type: o.image.type || 'image/png'}), o.image.name); imgOk = true; } catch (e) { toast("The session's image could not be read: the rest is opened."); } }
  if (!imgOk) { IMG.has = false; IMG.blob = null; IMG.name = ''; }
  DRAW = o.draw && typeof o.draw === 'object' ? o.draw : {};
  stopSound(); Object.assign(AUD, {has: false, blob: null, name: '', buf: null, dur: 0, F: null, peaks: null, SM: null, D: null});
  if (o.audio && o.audio.data) await loadAudioBlob(new Blob([b64(o.audio.data)], {type: o.audio.type || 'audio/mpeg'}), o.audio.name, true);
  for (const l of Array.isArray(o.logos) ? o.logos : []) { try { LOGOS[l.id] = await logoFrom(new Blob([b64(l.data)], {type: l.type}), l.name); } catch (e) {} }
  if (ENGINE) { ENGINE.dropNative('bg:src'); ENGINE.dropNative('mid:src'); } // new engines replay the drawings
  hist.push(last); fut.length = 0; restore(JSON.stringify(Object.assign({}, DEF, {addr: ''}, o.state || {}))); keepSoon();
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
$('logoFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const id = 'l' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); LOGOS[id] = await logoFrom(f, f.name);
    if (spoTarget === -2) { S.logoId = id; if (!S.logoMark && S.logoCenter === 'off' && S.logoTex === 'off') S.logoMark = true; } // the poster's own logo: shown as a mark at first
    else { const a = (S.sponsors || []).slice(); if (spoTarget >= 0 && a[spoTarget]) a[spoTarget] = Object.assign({}, a[spoTarget], {id}); else if (a.length < 10) a.push({id, cap: ''}); S.sponsors = a; S.spoOn = true; }
    LAY = null; dirty = true; commit(); keepSoon(); syncUI(); }
  catch (err) { toast('Could not read that logo.'); } };
const isSound = f => f && (/^audio\//.test(f.type) || /\.(mp3|wav|wave|ogg|oga|opus|m4a|aac|flac|aif|aiff)$/i.test(f.name));
$('soundFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) loadAudioBlob(f, f.name); };
$('imgFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; loadImageFile(f); };
$('bImgStage').onclick = () => $('imgFile').click();
const stg = $('stage'); stg.addEventListener('dragover', e => { e.preventDefault(); $('drop').classList.add('over'); $('drop').hidden = false; });
stg.addEventListener('dragleave', () => { $('drop').classList.remove('over'); vis(); });
stg.addEventListener('drop', e => { e.preventDefault(); $('drop').classList.remove('over'); const f = e.dataTransfer.files[0]; if (isSound(f)) loadAudioBlob(f, f.name); else loadImageFile(f); vis(); });
$('setFile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (o && o.posteria) { await openSession(o); toast('Session opened'); } else { hist.push(last); fut.length = 0; restore(JSON.stringify(Object.assign({}, DEF, {addr: ''}, o))); toast('Settings loaded'); } } catch (err) { toast('That file is not a Posteria session.'); } };

/* ---------- export ---------- */
let dl = null; (async () => { try { if (window.claude && window.claude.use) dl = await window.claude.use('downloads'); } catch (e) { dl = null; } })();
async function saveFile(blob, name) {
  if (dl) { try { await dl.save({filename: name, data: blob}); toast('Saved ' + name); } catch (e) { toast(e && e.code === 'declined' ? 'Not saved' : 'Could not save: ' + (e && e.code || 'unavailable')); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const fileBase = () => 'posteria-' + S.format + '-' + S.seed;
function exportUI() {
  const box = el('div', {class: 'sec', style: 'padding:0'});
  const seg = (id, label, opts, k) => { const r = el('div', {class: 'row wide'}); r.appendChild(el('label', {for: id}, label)); const g = el('div', {class: 'seg', role: 'radiogroup', id, translate: 'no'});
    opts.forEach(([v, t]) => { const b = el('button', {role: 'radio', 'aria-checked': String(S[k] === v)}, t); b.onclick = () => { S[k] = v; commit(); g.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', String(x === b))); }; g.appendChild(b); }); r.appendChild(g); return r; };
  const r1 = seg('c_imgType', 'Image', [['png','PNG'],['jpeg','JPG'],['webp','WebP']], 'imgType'), r2 = seg('c_exportScale', 'Scale', [[.5,'½ ×'],[1,'1 ×'],[2,'2 ×']], 'exportScale');
  const bi = el('button', {class: 'main'}, 'Export image'); bi.onclick = exportImage;
  const lay = el('div', {class: 'two'}), bp = el('button', null, 'PSD with layers'), bs = el('button', null, 'SVG with vectors'); bp.onclick = exportPSD; bs.onclick = exportSVG; lay.append(bp, bs);
  const r4 = seg('c_svgText', 'SVG text', [['edit','Editable'],['outline','Outlined']], 'svgText'); r4.querySelector('.seg').removeAttribute('translate');
  const ln = el('p', {class: 'note'}, 'PSD: each part on its own layer (Photoshop), at the size above. SVG: shapes and outlines as vectors, pictures and grain inside it (Illustrator). Editable: the title, facts, blocks and captions stay text, set in the frame typeface (install it to edit in Illustrator; the file carries it for browsers). Words with depth, a tilt, a bevel or living letters, and the centre text, stay drawn. Outlines: every letter drawn as a shape, the same everywhere.');
  const r3 = el('div', {class: 'row wide'}); r3.appendChild(el('label', {for: 'c_vidRepeat'}, 'Video length')); const vr = el('select', {id: 'c_vidRepeat'}); [1, 2, 3, 5, 10].forEach(n => vr.appendChild(el('option', {value: n}, n === 1 ? '1 loop' : n + ' loops'))); vr.value = S.vidRepeat; vr.onchange = () => { S.vidRepeat = +vr.value; commit(); }; r3.appendChild(vr);
  const bv = el('button', null, 'Record video'); bv.id = 'bVid'; bv.onclick = exportVideo;
  const pr = el('div', {class: 'prog'}); pr.hidden = true; pr.id = 'vprog'; pr.appendChild(el('i'));
  const n = el('p', {class: 'note', id: 'vnote'}); n.textContent = videoNote();
  box.append(r1, r2, bi, lay, r4, ln, r3, bv, pr, n); return box;
}
/* ---------- layered exports: PSD (Photoshop) and SVG (Illustrator) ---------- */
// Both draw the poster one layer at a time (LAYERS, bottom to top), each alone on a clear sheet, and give each its
// blend mode and opacity where the file format has the same mode (Palinopsia's wrap, weave, luma key and consume
// have none: those layers come as normal). The PSD's layers are pictures at the export size, cropped to what they
// hold, with the whole poster as its preview. The SVG's ground, shapes, outlines, words, crop marks and QR code are
// vectors (the letters' outlines as paths, nothing to install); pictures, grain and effects are pictures inside it.
const PSD_BLEND = {normal: 'normal', add: 'linear dodge', '50add': 'linear dodge', subtract: 'subtract', multiply: 'multiply', screen: 'screen', overlay: 'overlay', softlight: 'soft light',
  hardlight: 'hard light', darken: 'darken', lighten: 'lighten', difference: 'difference', exclusion: 'exclusion', dodge: 'color dodge', burn: 'color burn', lightercolor: 'lighter color', luminosity: 'luminosity'};
const CSS_BLEND = {multiply: 'multiply', screen: 'screen', overlay: 'overlay', softlight: 'soft-light', hardlight: 'hard-light', darken: 'darken', lighten: 'lighten', difference: 'difference',
  exclusion: 'exclusion', dodge: 'color-dodge', burn: 'color-burn', luminosity: 'luminosity', add: 'plus-lighter', '50add': 'plus-lighter'};
// which layers the poster has, and each one's mode and opacity
function layerList(P) {
  const has = {ground: true, bg: !!(P.bg && S.bgArea !== 'off'), shapesB: S.spKind !== 'none' && S.spCount > 0 && S.spLayer === 'behind', shapesO: S.spKind !== 'none' && S.spCount > 0 && S.spLayer === 'over',
    mid: !!P.mid, blanks: LAY.cells.some(c => c.fill && c.fill !== 'empty'), misreg: S.misreg > 0 && LAY.cells.some(c => c.g), letters: S.showText && LAY.cells.some(c => c.g), lines: S.cellLines && LAY.cells.some(c => c.q),
    sponsors: !!LAY.sp, crop: !!S.cropMarks, grain: S.grain > 0, qr: !!LAY.qr, logo: !!LAY.logo, logoTex: S.logoTex !== 'off' && !!logoOf(), outline: outOn() || (S.outDiv || 'none') !== 'none'};
  if (S.logoCenter !== 'off' && logoOf()) has.letters = LAY.cells.some(c => c.g);
  has.grain2 = S.grain > 1; if (/^bc-/.test(S.format)) has.crop = false;
  if (LAY.sides) { const any = f => LAY.sides.some(L => L.cells.some(f)); has.blanks = any(c => c.fill && c.fill !== 'empty'); has.lines = S.cellLines && any(c => c.q); has.letters = has.misreg = false; has.logo = false; }
  if (S.frame !== 'off') for (const it of LAY.F.items) has[it.k] = true;
  const g = grainMode(), gm = g[0] === 'overlay' ? 'overlay' : g[0] === 'multiply' ? 'multiply' : 'normal';
  const look = {bg: [S.bgBlend, S.bgAlpha], shapesB: [S.spBlend, S.spAlpha], shapesO: [S.spBlend, S.spAlpha], mid: [S.imgBlend, S.imgAlpha], misreg: ['multiply', .85], grain: [gm, g[1]], grain2: [gm, grainMode(Math.max(0, S.grain - 1))[1]]};
  for (const k of [...TEXT_ELS, 'logo']) { const e = E(k); look[k] = [e.blend, e.alpha]; } look.logoTex = ['normal', S.logoTexAlpha];
  const list = LAYERS.filter(([k]) => has[k]).map(([k, name]) => { const [b, a] = look[k] || ['normal', 1]; return {key: k, name, blend: OLD_BLEND[b] || b || 'normal', alpha: a ?? 1}; });
  if (outUnder()) { const i = list.findIndex(l => l.key === 'outline'); if (i >= 0) { const [o] = list.splice(i, 1); list.splice(list.findIndex(l => l.key === 'ground') + 1 + (list.some(l => l.key === 'bg') ? 1 : 0), 0, o); } } // paper under the words
  return list;
}
// what a canvas holds, cropped (null when it holds nothing)
function cropped(c) {
  const w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) { const row = y * w * 4; let any = false; for (let x = 0; x < w; x++) if (d[row + x * 4 + 3]) { any = true; if (x < x0) x0 = x; if (x > x1) x1 = x; } if (any) { if (y < y0) y0 = y; y1 = y; } }
  if (x1 < 0) return null; const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(c, -x0, -y0); return {canvas: o, left: x0, top: y0};
}
const WEBKIT = /^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
// at most 8000 px a side; on Safari also about 16 megapixels (its canvas limit)
const exportK = (W, H) => Math.min(S.exportScale, 8000 / Math.max(W, H), WEBKIT ? Math.sqrt(16.7e6 / (W * H)) : Infinity);
const loadScript = src => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('could not load ' + src)); document.head.appendChild(s); });
async function exportPSD() {
  try { if (!window.PPSD) await loadScript(window.POSTERIA_PSD || 'psd.js'); } catch (e) { toast('The PSD writer could not be loaded.'); return; }
  await Promise.all([S.font, S.frameFont].map(loadFont)).catch(() => {});
  const [W, H] = dims(), k = exportK(W, H);
  const pw = Math.round(W * k), ph = Math.round(H * k), keep = PH; if (!S.animate) PH = stillPhase(); exporting = true; toast('Making the PSD…');
  await new Promise(r => setTimeout(r, 30));
  try {
    layout(W, H); const P = renderPictures(k, W, H), children = [];
    for (const L of layerList(P)) { const c = document.createElement('canvas'); c.width = pw; c.height = ph; render(c.getContext('2d'), k, W, H, {only: L.key, P});
      const cr = cropped(c); if (!cr) continue; children.push({name: L.name, canvas: cr.canvas, left: cr.left, top: cr.top, blendMode: PSD_BLEND[L.blend] || 'normal', opacity: clamp(L.alpha, 0, 1)}); }
    const all = document.createElement('canvas'); all.width = pw; all.height = ph; render(all.getContext('2d'), k, W, H, {P});
    const buf = PPSD.writePsd({width: pw, height: ph, children, canvas: all});
    saveFile(new Blob([buf], {type: 'image/vnd.adobe.photoshop'}), fileBase() + '.psd');
  } catch (e) { toast('The PSD export failed: ' + (e.message || e)); console.error(e); }
  finally { exporting = false; PH = keep; dirty = true; }
}
// A drawing context that writes SVG: the canvas calls the poster uses, each path in sheet units with its transform
// applied, images as embedded PNG, clips as clip paths, blend modes and opacity as styles.
function svgRecorder(W, H) {
  const urls = new WeakMap(), syms = new WeakMap();
  const out = [], defs = [], stack = []; let st = {m: [1, 0, 0, 1, 0, 0], fill: '#000', stroke: '#000', lw: 1, alpha: 1, op: 'source-over', cap: 'butt', join: 'miter', dash: [], clip: null}, path = [], cur = null, ids = 0;
  const f = v => Math.round(v * 100) / 100, T = (x, y) => { const m = st.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; };
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const paint = v => typeof v === 'string' ? v : 'none';
  const OPS = {multiply: 'multiply', screen: 'screen', overlay: 'overlay', darken: 'darken', lighten: 'lighten', 'color-dodge': 'color-dodge', 'color-burn': 'color-burn', 'hard-light': 'hard-light', 'soft-light': 'soft-light', difference: 'difference', exclusion: 'exclusion', luminosity: 'luminosity', lighter: 'plus-lighter'};
  const common = () => (st.alpha < 1 ? ' opacity="' + f(st.alpha) + '"' : '') + (OPS[st.op] ? ' style="mix-blend-mode:' + OPS[st.op] + '"' : '') + (st.clip ? ' clip-path="url(#' + st.clip + ')"' : '');
  const scaleOf = () => Math.sqrt(Math.abs(st.m[0] * st.m[3] - st.m[1] * st.m[2])) || 1;
  const pt = (c, x, y) => { const p = T(x, y); path.push(c + f(p[0]) + ' ' + f(p[1])); cur = [x, y]; };
  const ctx = {
    isRecorder: true, canvas: null, imageSmoothingEnabled: true, lineDashOffset: 0, textBaseline: 'alphabetic', font: '10px sans-serif',
    get fillStyle() { return st.fill; }, set fillStyle(v) { st.fill = v; }, get strokeStyle() { return st.stroke; }, set strokeStyle(v) { st.stroke = v; },
    get lineWidth() { return st.lw; }, set lineWidth(v) { st.lw = v; }, get globalAlpha() { return st.alpha; }, set globalAlpha(v) { st.alpha = v; },
    get globalCompositeOperation() { return st.op; }, set globalCompositeOperation(v) { st.op = v; }, get lineCap() { return st.cap; }, set lineCap(v) { st.cap = v; }, get lineJoin() { return st.join; }, set lineJoin(v) { st.join = v; },
    save() { stack.push({...st, m: st.m.slice(), dash: st.dash.slice()}); }, restore() { if (stack.length) st = stack.pop(); },
    setTransform(a, b, c, d, e, g) { st.m = ctx.base ? mul(ctx.base, [a, b, c, d, e, g]) : [a, b, c, d, e, g]; }, /* base: where a part of the sheet is drawn (Bandcamp's sides) */ transform(a, b, c, d, e, g) { st.m = mul(st.m, [a, b, c, d, e, g]); },
    translate(x, y) { ctx.transform(1, 0, 0, 1, x, y); }, scale(x, y) { ctx.transform(x, 0, 0, y, 0, 0); }, rotate(t) { const c = Math.cos(t), s = Math.sin(t); ctx.transform(c, s, -s, c, 0, 0); },
    beginPath() { path = []; cur = null; }, moveTo(x, y) { pt('M', x, y); }, lineTo(x, y) { if (!cur) pt('M', x, y); else pt('L', x, y); }, closePath() { path.push('Z'); },
    quadraticCurveTo(cx, cy, x, y) { const c = T(cx, cy), p = T(x, y); path.push('Q' + f(c[0]) + ' ' + f(c[1]) + ' ' + f(p[0]) + ' ' + f(p[1])); cur = [x, y]; },
    bezierCurveTo(ax, ay, bx, by, x, y) { const a = T(ax, ay), b = T(bx, by), p = T(x, y); path.push('C' + f(a[0]) + ' ' + f(a[1]) + ' ' + f(b[0]) + ' ' + f(b[1]) + ' ' + f(p[0]) + ' ' + f(p[1])); cur = [x, y]; },
    rect(x, y, w, h) { pt('M', x, y); pt('L', x + w, y); pt('L', x + w, y + h); pt('L', x, y + h); path.push('Z'); },
    arc(cx, cy, r, a0, a1, ccw) { // in quarter turns at most, as cubic curves
      let sweep = a1 - a0; if (!ccw && sweep < 0) sweep = sweep % TAU + TAU; if (ccw && sweep > 0) sweep = sweep % TAU - TAU; if (Math.abs(sweep) > TAU) sweep = ccw ? -TAU : TAU;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0); cur ? pt('L', x0, y0) : pt('M', x0, y0);
      const n = Math.max(1, Math.ceil(Math.abs(sweep) / (Math.PI / 2))), d = sweep / n, kk = 4 / 3 * Math.tan(d / 4);
      for (let i = 0; i < n; i++) { const s = a0 + i * d, e = s + d, c1 = [cx + r * (Math.cos(s) - kk * Math.sin(s)), cy + r * (Math.sin(s) + kk * Math.cos(s))], c2 = [cx + r * (Math.cos(e) + kk * Math.sin(e)), cy + r * (Math.sin(e) - kk * Math.cos(e))];
        ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], cx + r * Math.cos(e), cy + r * Math.sin(e)); } },
    fill(rule) { if (!path.length) return; out.push('<path d="' + path.join('') + '" fill="' + esc(paint(st.fill)) + '"' + (rule === 'evenodd' ? ' fill-rule="evenodd"' : '') + common() + '/>'); },
    stroke() { if (!path.length) return; out.push('<path d="' + path.join('') + '" fill="none" stroke="' + esc(paint(st.stroke)) + '" stroke-width="' + f(st.lw * scaleOf()) + '" stroke-linecap="' + st.cap + '" stroke-linejoin="' + st.join + '"' + (st.dash.length ? ' stroke-dasharray="' + st.dash.map(v => f(v * scaleOf())).join(' ') + '"' : '') + common() + '/>'); },
    fillRect(x, y, w, h) { const keep = path, kc = cur; path = []; ctx.rect(x, y, w, h); ctx.fill(); path = keep; cur = kc; },
    strokeRect(x, y, w, h) { const keep = path, kc = cur; path = []; ctx.rect(x, y, w, h); ctx.stroke(); path = keep; cur = kc; },
    clearRect() {}, setLineDash(d) { st.dash = (d || []).slice(); }, getLineDash() { return st.dash.slice(); }, measureText() { return {width: 0}; }, createPattern() { return null; },
    clip() { if (!path.length) return; const id = 'c' + (++ids); defs.push('<clipPath id="' + id + '"' + (st.clip ? ' clip-path="url(#' + st.clip + ')"' : '') + '><path d="' + path.join('') + '"/></clipPath>'); st.clip = id; },
    drawImage(img, ...a) { // (a picture already written, from the same part of the same source, is not encoded again)
      let sx = 0, sy = 0, sw = img.width, sh = img.height, dx, dy, dw, dh;
      if (a.length === 2) { [dx, dy] = a; dw = sw; dh = sh; } else if (a.length === 4) { [dx, dy, dw, dh] = a; } else { [sx, sy, sw, sh, dx, dy, dw, dh] = a; }
      if (!(sw > 0 && sh > 0 && dw && dh)) return;
      const cw = Math.max(1, Math.round(sw)), chh = Math.max(1, Math.round(sh)), m = mul(st.m, [dw / cw, 0, 0, dh / chh, dx, dy]);
      const look = (st.alpha < 1 ? ' opacity="' + f(st.alpha) + '"' : '') + (OPS[st.op] ? ' style="mix-blend-mode:' + OPS[st.op] + '"' : ''), wrap = el2 => out.push(st.clip ? '<g clip-path="url(#' + st.clip + ')">' + el2 + '</g>' : el2);
      const ck = [sx, sy, sw, sh].join(','), cm = urls.get(img) || new Map(); urls.set(img, cm); const seen = cm.get(ck), F4 = v => Math.round(v * 1e4) / 1e4;
      if (seen) { // drawn again (a pattern): a <use> of the first copy, moved from where that one is to here
        const [a0, b0, c0, d0, e0, f0] = seen.m, det = a0 * d0 - b0 * c0, inv = [d0 / det, -b0 / det, -c0 / det, a0 / det, (c0 * f0 - d0 * e0) / det, (b0 * e0 - a0 * f0) / det];
        wrap('<use href="#' + seen.id + '" xlink:href="#' + seen.id + '" transform="matrix(' + mul(m, inv).map(F4).join(' ') + ')"' + (look === seen.look ? '' : look) + '/>'); return; }
      const c = document.createElement('canvas'); c.width = cw; c.height = chh; c.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, cw, chh);
      const url = c.toDataURL('image/png'), id = 'i' + (++ids); cm.set(ck, {id, m, look});
      wrap('<image id="' + id + '" width="' + cw + '" height="' + chh + '" preserveAspectRatio="none" transform="matrix(' + m.map(F4).join(' ') + ')" href="' + url + '" xlink:href="' + url + '"' + look + '/>'); },
    // one line of the frame text: placed from its own start (the width known here), so tracking and alignment hold
    textItem(it, ff, col) { const tr = it.tr || 0, txt = [...'' + it.t].filter(ch => !ch.trim() || ff.charToGlyphIndex(ch)).join(''), w = textWT(ff, it.t, it.size, tr), x0 = it.al === 'r' ? -w : it.al === 'c' ? -w / 2 : 0, a = (it.rot || 0) * Math.PI / 2;
      const m = mul(st.m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), it.x, it.y]), fam = ctx.editText.fam;
      out.push('<text transform="matrix(' + m.map(v => Math.round(v * 1e4) / 1e4).join(' ') + ')" x="' + f(x0) + '" y="0" font-family="' + esc("'" + fam.family.replace(/'/g, '') + "'") + '"' + (fam.weight !== 400 ? ' font-weight="' + fam.weight + '"' : '') + ' font-size="' + f(it.size) + '"' + (tr ? ' letter-spacing="' + f(tr * it.size) + '"' : '') + ' fill="' + esc(col) + '" xml:space="preserve"' + (cm => cm.includes(' style="') ? cm.replace(' style="', ' style="font-kerning:none;') : cm + ' style="font-kerning:none"')(common()) + '>' + esc(txt) + '</text>'); }, // (no kerning: the browser's would differ from the poster's)
    fontFace(fam, url) { defs.push('<style>@font-face{font-family:"' + fam.family.replace(/"/g, '') + '";font-weight:' + fam.weight + ';src:url(' + url + ')}</style>'); },
    // a shape in unit coordinates (the logo's traced outlines), written once in <defs>, placed in r = [x, y, w, h]
    useShape(t, r, col) { let id = syms.get(t); if (!id) { id = 's' + (++ids); syms.set(t, id); const g = v => Math.round(v * 1e5) / 1e5; defs.push('<path id="' + id + '" d="' + t.cs.map(c => 'M' + c.map(p => g(p[0]) + ' ' + g(p[1])).join('L') + 'Z').join('') + '"/>'); }
      const m = mul(st.m, [r[2], 0, 0, r[3], r[0], r[1]]); out.push('<use href="#' + id + '" xlink:href="#' + id + '" transform="matrix(' + m.map(v => Math.round(v * 1e4) / 1e4).join(' ') + ')" fill="' + esc(col) + '"' + common() + '/>'); },
    group(name, blend, alpha) { const cb = CSS_BLEND[blend]; out.push('<g id="' + esc(name.replace(/[^\w-]+/g, '-')) + '" data-name="' + esc(name) + '"' + (alpha < 1 ? ' opacity="' + f(alpha) + '"' : '') + (cb ? ' style="mix-blend-mode:' + cb + '"' : '') + '>'); },
    endGroup() { out.push('</g>'); }, size: () => out.length, cut(n) { out.length = n; },
    svg() { return '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">\n<title>Posteria</title>\n' + (defs.length ? '<defs>' + defs.join('') + '</defs>\n' : '') + out.join('\n') + '\n</svg>\n'; }
  };
  return ctx;
}
// a typeface as a data URL: the embedded ones, the files beside the page, or the one uploaded
async function fontURL(k) {
  try { const toURL = (buf, type) => 'data:' + type + ';base64,' + toB64(buf);
    if (k === 'upload') return FONTUP ? toURL(FONTUP.buf, 'font/ttf') : null;
    if (FONTDATA[k]) return 'data:font/woff;base64,' + FONTDATA[k];
    const m = FONTMETA[k]; if (!m || !m[2]) return null; const r = await fetch('fonts/' + m[2]); if (!r.ok) return null;
    const ext = m[2].split('.').pop().toLowerCase(); return toURL(await r.arrayBuffer(), ext === 'otf' ? 'font/otf' : ext === 'ttf' ? 'font/ttf' : ext === 'woff2' ? 'font/woff2' : 'font/woff');
  } catch (e) { return null; }
}
async function exportSVG() {
  await Promise.all([S.font, S.frameFont].map(loadFont)).catch(() => {});
  const [W, H] = dims(), keep = PH; if (!S.animate) PH = stillPhase(); exporting = true; toast('Making the SVG…');
  await new Promise(r => setTimeout(r, 30));
  try {
    layout(W, H); const P = renderPictures(1, W, H), rec = svgRecorder(W, H);
    if (S.svgText === 'edit') { const fk = S.frameFont === 'same' ? S.font : S.frameFont, ff = fontOf(fk), n = ff.names || {}, en = o => o && (o.en || Object.values(o)[0]);
      const fam = {family: en(n.preferredFamily) || en(n.fontFamily) || 'sans-serif', weight: (ff.tables.os2 && ff.tables.os2.usWeightClass) || 400};
      rec.editText = {fam}; const url = await fontURL(fk); if (url) rec.fontFace(fam, url); }
    for (const L of layerList(P)) { const n0 = rec.size(); rec.group(L.name, L.blend, L.alpha); rec.save(); render(rec, 1, W, H, {only: L.key, P, vec: true}); rec.restore(); if (rec.size() === n0 + 1) rec.cut(n0); else rec.endGroup(); }
    saveFile(new Blob([rec.svg()], {type: 'image/svg+xml'}), fileBase() + '.svg');
  } catch (e) { toast('The SVG export failed: ' + (e.message || e)); console.error(e); }
  finally { exporting = false; PH = keep; dirty = true; }
}

function vidType(snd) { if (!window.MediaRecorder) return null; for (const t of snd ? ['video/mp4;codecs=avc1.640033,mp4a.40.2', 'video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'] : ['video/mp4;codecs=avc1.640033', 'video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm']) if (MediaRecorder.isTypeSupported(t)) return t; return null; }
function videoNote() { const t = vidType(); if (!t) return 'This browser cannot record video.'; return 'Records the loop (or several) in real time as ' + (t.includes('mp4') ? 'MP4' : 'WebM') + '. Type, shapes and grain loop seamlessly; most shaders run on their own clock and do not. Large print sizes are scaled to 1920 px on the long side.' + (audioOn() ? ' The sound\'s excerpt is in the file, and the poster follows it frame by frame.' : '') + (t.includes('mp4') ? '' : ' Instagram wants MP4: Safari and recent Chrome record it.'); }
async function exportImage() {
  await Promise.all([S.font, S.frameFont].map(loadFont)).catch(() => {});
  const lim = LIMITS[S.format]; const [W, H] = dims(), k = lim && lim.exact ? 1 : exportK(W, H); const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const keep = PH; if (!S.animate) PH = stillPhase(); exporting = true;
  try { TRAILS.clear(); layout(W, H); const cx = c.getContext('2d'); if (!cx) throw new Error('the browser refused a canvas this large'); render(cx, k, W, H); }
  catch (e) { toast('The export failed: ' + (e.message || e)); return; } finally { exporting = false; PH = keep; dirty = true; }
  const blob = (t, q) => new Promise(r => c.toBlob(r, t, q));
  let type = 'image/' + (lim && !lim.types.includes(S.imgType) ? 'png' : S.imgType), b = await blob(type, S.jpgQ); const notes = [];
  if (!b) { toast('The image was too large for this browser.'); return; }
  const swapped = lim && type !== 'image/' + S.imgType;
  // over the site's limit: JPG, then a lower quality, until it fits
  if (lim && b.size > lim.max) { for (const q of [.92, .85, .78, .7, .6, .5]) { const j = await blob('image/jpeg', q); if (j && j.type === 'image/jpeg') { b = j; type = 'image/jpeg'; if (j.size <= lim.max) break; } }
    notes.push(b.size <= lim.max ? 'Saved as JPG to stay under ' + lim.max / 1e6 + ' MB.' : 'Still over ' + lim.max / 1e6 + ' MB: try 1 × or less grain.'); }
  else if (swapped) notes.push(S.imgType.toUpperCase() + ' is not taken there: saved as PNG.');
  const ext = (b.type.split('/')[1] || 'png').replace('jpeg', 'jpg'); if (!lim && b.type !== type) notes.push('This browser wrote ' + ext.toUpperCase() + ' instead.');
  saveFile(b, fileBase() + '.' + ext);
  if (k < S.exportScale && !(lim && lim.exact)) notes.push('Scaled down to ' + c.width + ' × ' + c.height + ' px, the most this browser takes.');
  else if (lim && lim.exact && S.exportScale !== 1) notes.push('Kept at ' + c.width + ' × ' + c.height + ' px, the size the site asks for.');
  if (notes.length) toast(notes[0]); // the one that matters most
}
// The recorder puts the picture about 60 to 130 ms after the sound it was drawn for (measured, it varies with the
// machine). A sound ahead of its picture is the side people notice (Heide and Maempel 2010), so each frame shows the
// moment the sound reaches about 90 ms later: the picture lands with the sound or just before it.
const VLEAD = .09;
async function exportVideo() {
  const snd = audioOn(), type = vidType(snd); if (!type) { toast('This browser cannot record video.'); return; } if (recording) return;
  await Promise.all([S.font, S.frameFont].map(loadFont)).catch(() => {});
  const [W, H] = dims(); const k = Math.min(1, 1920 / Math.max(W, H)); const c = document.createElement('canvas'); c.width = Math.round(W * k / 2) * 2; c.height = Math.round(H * k / 2) * 2; const cx = c.getContext('2d');
  // the sound: its excerpt looped into the file at its own level (and heard, when listening)
  let actx = null, src = null, a0 = 0, tA = 0; const vs = c.captureStream(30); let stream = vs;
  if (snd) { actx = audioCtx(); try { await actx.resume(); } catch (e) {} stopSound(); const dest = actx.createMediaStreamDestination(); [a0] = segOf();
    src = actx.createBufferSource(); src.buffer = AUD.buf; src.loop = true; src.loopStart = a0; src.loopEnd = segOf()[1]; src.connect(dest); if (S.audioListen) src.connect(AUD.gain);
    stream = new MediaStream([...vs.getVideoTracks(), ...dest.stream.getAudioTracks()]); }
  const rec = new MediaRecorder(stream, {mimeType: type, videoBitsPerSecond: 14e6, audioBitsPerSecond: 256000}); const parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data);
  const L = loopLen(), dur = L * Math.min(S.vidRepeat, Math.max(1, Math.floor(60 / L))); layout(W, H); recording = rec; $('rec').hidden = false; $('vprog').hidden = false; $('bVid').disabled = true;
  TRAILS.clear(); PH = phaseAt(0); setAT(0); VTIME = 0; render(cx, k, W, H);
  let failed = null; const done = new Promise(res => rec.onstop = res); rec.onerror = e => { failed = e.error || new Error('the recorder stopped'); }; rec.start(500); const start = performance.now();
  if (src) { tA = actx.currentTime + .12; src.start(tA, a0); } // a little after the recorder starts: its first moment is not lost
  // the sound's clock, when there is one, sets the picture: they stay in step
  const clock = () => src && actx.state === 'running' ? Math.max(0, actx.currentTime - tA) : (performance.now() - start) / 1000;
  let rt = 0; // how long a frame takes to draw: each frame shows the moment it will appear at
  await new Promise(res => { const step = () => { const now = clock(); if (now >= dur) { res(); return; } const s = Math.min(dur - 1e-3, now + (src ? rt + VLEAD : 0)), r0 = performance.now(); PH = phaseAt(s); setAT(s); VTIME = s; try { if (!LAY || LAY.W !== W || LAY.H !== H) layout(W, H); render(cx, k, W, H); } catch (e) { failed = e; res(); return; } rt = rt * .8 + (performance.now() - r0) / 1000 * .2; view.width && vctx.drawImage(c, 0, 0, view.width, view.height); $('vprog').firstChild.style.width = (s / dur * 100) + '%'; requestAnimationFrame(step); }; requestAnimationFrame(step); });
  TRAILS.clear(); rec.stop(); if (src) { try { src.stop(); } catch (e) {} src.disconnect(); } await done; VTIME = null; recording = null; $('rec').hidden = true; $('vprog').hidden = true; $('bVid').disabled = false; dirty = true;
  if (failed) { toast('The recording stopped: ' + (failed.message || failed)); return; }
  saveFile(new Blob(parts, {type: type.split(';')[0]}), fileBase() + (type.includes('mp4') ? '.mp4' : '.webm'));
}
let tt; function toast(m) { let t = document.querySelector('.toast'); if (!t) { t = el('div', {class: 'toast', role: 'status'}); document.body.appendChild(t); } t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3200); }

/* ---------- the panel's width ---------- */
// Dragged by its left edge (or the arrow keys on the edge); kept in this browser; a double click goes back to 372 px.
(() => { const g = $('grip'), app = document.querySelector('.app'); if (!g || !app) return; const MIN = 300;
  const max = () => Math.max(MIN, Math.min(960, innerWidth - 340));
  const setW = (w, keep) => { w = clamp(Math.round(w), MIN, max()); app.style.setProperty('--pw', w + 'px'); g.setAttribute('aria-valuenow', w); g.setAttribute('aria-valuemax', max()); if (keep) try { localStorage.setItem('posteria.panelW', w); } catch (e) {} };
  let saved = 0; try { saved = +localStorage.getItem('posteria.panelW') || 0; } catch (e) {} setW(saved || 372);
  g.addEventListener('pointerdown', e => { e.preventDefault(); try { g.setPointerCapture(e.pointerId); } catch (err) {} g.classList.add('on');
    const mv = ev => setW(innerWidth - ev.clientX), up = ev => { g.classList.remove('on'); setW(innerWidth - ev.clientX, true); g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); };
    g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); });
  g.addEventListener('dblclick', () => setW(372, true));
  g.addEventListener('keydown', e => { const cur = parseFloat(getComputedStyle(app).getPropertyValue('--pw')) || 372; if (e.key === 'ArrowLeft') { e.preventDefault(); setW(cur + 16, true); } else if (e.key === 'ArrowRight') { e.preventDefault(); setW(cur - 16, true); } });
  addEventListener('resize', () => setW(parseFloat(getComputedStyle(app).getPropertyValue('--pw')) || 372));
})();

/* ---------- keys ---------- */
document.addEventListener('keydown', e => { const t = e.target, tag = (t.tagName || '').toLowerCase();
  const typing = tag === 'textarea' || t.isContentEditable || (tag === 'input' && !['range','checkbox','radio','color','button','submit','reset','file'].includes(t.type)); if (typing) return;
  const control = ['input','select','button','summary','a'].includes(tag); // their own keys stay theirs; Ctrl shortcuts still work
  if ((e.ctrlKey || e.metaKey) && ['=', '+', '-', '0', '1'].includes(e.key)) { e.preventDefault(); const z = ZOOM === null ? fitScale : ZOOM;
    if (e.key === '0') { ZOOM = null; fit(); } else if (e.key === '1') setZoom(1); else setZoom(e.key === '-' ? z / 1.25 : z * 1.25); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); (e.shiftKey ? $('bRedo') : $('bUndo')).click(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey || control) return;
  if (e.key === 'r' || e.key === 'R') randomize(); else if (e.key === 'n' || e.key === 'N') $('bSeed').click(); else if (e.key === 'v' || e.key === 'V') variation(); else if (e.key === ' ') { e.preventDefault(); $('bPlay').click(); } });
try { if (matchMedia('(prefers-reduced-motion: reduce)').matches && !localStorage.getItem('posteria.v2')) S.animate = false; } catch (e) {}

// For tests and the console: read-only views of the state and the shader engine.
window.__posteria = {sound: () => ({has: AUD.has, dur: AUD.dur, onsets: AUD.F ? derived().onsets.length : 0, on: AUD.F ? derived().onsets.map(o => [+(o.i / AUD.fps).toFixed(2), +o.s.toFixed(2)]) : [], ctx: AUD.ctx ? [AUD.ctx.state, AUD.ctx.currentTime] : null, playing: AUD.playing, AT, seg: AUD.has ? segOf() : null, rx: reactOn() ? reactState() : null, beat: AUD.F ? derived().beat : null, sections: AUD.F ? derived().sections.map(i => +(i / AUD.fps).toFixed(2)) : [], links: AUD.F ? linkLines() : []}), dice: id => dice(id), read: () => { const R = readImage(); return {shape: R.shape, type: R.type, colours: R.colours.length}; }, lay: () => LAY, state: () => S, engine: () => ENGINE, ids: () => ({gen: GEN_IDS, fx: FX_IDS}), apply: o => { Object.assign(S, o); LAY = null; dirty = true; if ('format' in o || 'cw' in o || 'ch' in o) fit(); commit(); syncUI(); }, kept: () => ({img: IMG.has, name: IMG.name, draw: Object.keys(DRAW).map(k => k + ':' + DRAW[k].length), errors: ENGINE ? [...ENGINE.errors] : []}), renderNow: () => { const [W, H] = dims(); if (!LAY) layout(W, H); render(vctx, K, W, H); }};
/* ---------- boot ---------- */
async function boot() {
  try { for (const k in FONTDATA) fonts[k] = opentype.parse(b64(FONTDATA[k])); } catch (e) { document.body.textContent = 'The fonts could not be read.'; return; }
  await loadKept();
  sanitize();
  await Promise.race([Promise.all([S.font, S.frameFont].map(loadFont)), new Promise(r => setTimeout(r, 3000))]);
  if (!ENGINE) toast('This browser has no WebGL2: shaders and images are off.'); try { buildUI(); } catch (e) { console.error('Posteria panel', e); toast('Part of the panel could not be built: Init brings the basic poster back.'); } undoBtns(); $('bPlay').textContent = S.animate ? 'Pause' : 'Play'; fit(); last = JSON.stringify(S); requestAnimationFrame(frame);
}
if (window.opentype) boot(); else window.addEventListener('load', () => window.opentype ? boot() : (document.body.textContent = 'opentype.js did not load.'));
}
