// Finds stronger starting values for the effects whose own defaults barely change a picture.
//   node tools/tune-fx.cjs <a photo> --opentype <opentype.min.js> [--playwright /path/to/playwright]   (after node tools/build.mjs)
// Each effect runs on the photo, still. If its defaults change the picture by at least 4% (mean colour
// difference) they stay. Otherwise 16 draws within Palinopsia's curated ranges are tried and the one
// closest to a 10% change is kept. Effects that work on time (feedback, trails, afterimages, keying,
// events) are left alone: on a still frame they cannot be judged. Writes src/fx-strong.json, read by
// tools/build.mjs into shaders.js; Posteria uses those values as the effects' defaults.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), PUB = path.join(ROOT, 'docs');
const photo = process.argv[2]; const pi = process.argv.indexOf('--playwright'), oi = process.argv.indexOf('--opentype');
const {chromium} = require(pi > 0 ? process.argv[pi + 1] : 'playwright');
// Fine-grain effects a small measure cannot see (they act per pixel): set by eye.
const MANUAL = {'fx-chroma-shift': {amount: .015}, 'fx-pixelate': {cells: 60}, 'fx-sharpen': {amount: 1.6}};
const TEMPORAL = ['fx-feedback-zoom', 'fx-slit-buffer', 'fx-light-trails', 'fx-wide-time', 'fx-shatter', 'fx-crawl', 'fx-break', 'fx-key', 'fx-phosphene', 'fx-time-glitch', 'fx-store-zoom', 'fx-decay', 'fx-stutter'];
(async () => {
  const b = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const p = await b.newPage({viewport: {width: 900, height: 900}});
  await p.route('**/*', r => { const u = r.request().url();
    if (u.includes('opentype')) return r.fulfill({body: fs.readFileSync(process.argv[oi + 1]), contentType: 'text/javascript'});
    if (u.startsWith('http://x/')) { const f = u.slice(9).split('?')[0] || 'index.html', fp = path.join(PUB, f); if (fs.existsSync(fp)) return r.fulfill({body: fs.readFileSync(fp), contentType: f.endsWith('.js') ? 'application/javascript' : 'text/html; charset=utf-8'}); }
    r.abort(); });
  await p.goto('http://x/'); await p.waitForTimeout(1500);
  await p.setInputFiles('#imgFile', photo); await p.waitForTimeout(1200);
  await p.evaluate(() => __posteria.apply({animate: false, still: .3, showText: false, frame: 'off', cropMarks: false, bgArea: 'off', midPic: 'image', imgArea: 'full', imgLayout: 'whole', imgBlend: 'normal', imgAlpha: 1, midTone: 'own', midFx: [], spKind: 'none', grain: 0, misreg: 0, lpFx: []}));
  await p.waitForTimeout(900);
  const grab = () => p.evaluate(() => { const v = document.getElementById('view'), c = document.createElement('canvas'); c.width = 160; c.height = 240; c.getContext('2d').drawImage(v, 0, 0, 160, 240); return Array.from(c.getContext('2d').getImageData(0, 0, 160, 240).data); });
  const base = await grab();
  const diff = px => { let d = 0; for (let i = 0; i < px.length; i += 4) d += Math.abs(px[i] - base[i]) + Math.abs(px[i + 1] - base[i + 1]) + Math.abs(px[i + 2] - base[i + 2]); return d / (px.length / 4) / 3 / 2.55; };
  const tryFx = async (id, v) => { await p.evaluate(([id, v]) => __posteria.apply({midFx: [{id, v}]}), [id, v]); await p.waitForTimeout(350); return diff(await grab()); };
  const ids = await p.evaluate(() => __posteria.ids().fx); const out = {};
  for (const id of ids) {
    if (TEMPORAL.includes(id)) continue;
    const d0 = await tryFx(id, {}); if (d0 >= 4) continue;
    let best = null;
    for (let k = 0; k < 16; k++) { const v = await p.evaluate(id => __posteria.dice(id), id); const d = await tryFx(id, v); const sc = d < 4 ? 100 + (4 - d) : Math.abs(d - 10); if (!best || sc < best.sc) best = {sc, d, v}; }
    if (best && best.d > d0 + 1) { out[id] = best.v; console.log(id, d0.toFixed(2), '->', best.d.toFixed(2)); } else console.log(id, d0.toFixed(2), 'kept (no stronger draw)');
  }
  Object.assign(out, MANUAL);
  fs.writeFileSync(path.join(ROOT, 'src/fx-strong.json'), JSON.stringify(out, null, 1) + '\n');
  await b.close();
})();
