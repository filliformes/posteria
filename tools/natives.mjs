// Bundles src/natives-entry.ts (Palinopsia's native engines) into public/natives.js.
import * as esbuild from 'esbuild'
import fs from 'fs'
import path from 'path'

export async function buildNatives(ROOT, PAL, outfile) {
  const STUBS = path.join(ROOT, 'src/stubs')
  const stubbed = new Set(fs.readdirSync(STUBS).map((f) => f.replace(/\.ts$/, '')))
  const stubs = { name: 'stubs', setup(b) {
    b.onResolve({ filter: /.*/ }, (a) => {
      if (!a.importer.startsWith(PAL)) return null
      const base = path.basename(a.path.split('?')[0])
      if (stubbed.has(base)) return { path: path.join(STUBS, base + '.ts') }
      return null
    })
  } }
  const raw = { name: 'raw', setup(b) {
    b.onResolve({ filter: /\?raw$/ }, (a) => ({ path: path.resolve(a.resolveDir, a.path.replace('?raw', '')), namespace: 'raw' }))
    b.onLoad({ filter: /.*/, namespace: 'raw' }, (a) => ({ contents: fs.readFileSync(a.path, 'utf8'), loader: 'text' }))
  } }
  // Vite's "?worker&inline": the worker bundled on its own, started from a Blob.
  const worker = { name: 'worker', setup(b) {
    b.onResolve({ filter: /\?worker&inline$/ }, (a) => ({ path: path.resolve(a.resolveDir, a.path.replace('?worker&inline', '')), namespace: 'worker' }))
    b.onLoad({ filter: /.*/, namespace: 'worker' }, async (a) => {
      const file = ['.ts', '.js'].map((e) => a.path + e).find((f) => fs.existsSync(f)) || a.path
      const r = await esbuild.build({ entryPoints: [file], bundle: true, write: false, format: 'iife', minify: true, alias: { '@shared': path.join(PAL, '../../shared') } })
      const code = r.outputFiles[0].text
      return { contents: `const src = ${JSON.stringify(code)}; export default class W { constructor() { return new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' }))) } }`, loader: 'js' }
    })
  } }
  const res = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/natives-entry.ts')], bundle: true, format: 'iife', globalName: 'PNAT', minify: true,
    outfile, plugins: [stubs, raw, worker], nodePaths: [path.join(ROOT, 'node_modules')], metafile: true, logLevel: 'warning', legalComments: 'inline',
    alias: { pal: PAL, '@shared': path.join(PAL, '../../shared') },
    banner: { js: '/* Posteria native sources: Palinopsia engines (GPL-3.0-or-later, Filliformes), bundled with stand-ins from src/stubs. */' }
  })
  return res.metafile
}
