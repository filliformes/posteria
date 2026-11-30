# Posteria

A generative poster maker in the browser. Type cut into cells, rows, waves or rings;
Palinopsia's shader sources and effects behind it, in the middle, or inside the letters;
your own image, whole or cut into pieces; sizes for Instagram, Facebook, X, YouTube,
LinkedIn, album covers, Spotify Canvas and print; PNG, JPG, WebP and MP4/WebM export.

## Use

Open `public/index.html` from any static web server (Vercel serves `public/` as is,
see `vercel.json`). Nothing is uploaded anywhere: images, fonts and exports stay in the
browser.

- **Text:** the main words, how they split, capitals.
- **Middle:** none, your image, or a generated source; whole or cut into pieces; its own
  chain of effects and colours.
- **Background:** any source, shown on the whole sheet, in a centre band, or only where a
  fill uses it; its own chain of effects.
- **Palinopsia's engines:** Model, Relief, Fur, Lattice, Automata, Marbling and Diffusion
  are among the sources. Marbling, Relief, Fur and Diffusion take the pointer: click or drag
  on the poster to draw in them.
- **Picture fills:** letters, blank cells and shapes can show the background or the middle.
- **Randomize** (R), **New layout** (N), undo and redo, settings saved to a file.

## Build

`public/` is generated and committed. To rebuild it, with a Palinopsia checkout next to
this folder (or pass `--palinopsia <path>`):

```
npm install
npm run build
```

The build copies Palinopsia's ISF sources and effects (with their shared GLSL and their
curated random ranges) into `public/shaders.js`, bundles seven of its native engines from
its TypeScript into `public/natives.js` (with the stand-ins in `src/stubs/`), bundles the shader engine into
`public/isf.js`, and rewrites `THIRD_PARTY_NOTICES.md` from Palinopsia's register.

## License

GPL-3.0-or-later (`LICENSE`), like Palinopsia, whose shaders it carries. Everything that
comes from someone else is in `THIRD_PARTY_NOTICES.md`.
