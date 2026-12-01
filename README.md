# Posteria

A generative poster maker in the browser. Type cut into cells, rows, waves or rings;
Palinopsia's shader sources and effects behind it, in the middle, or inside the letters;
your own image, whole or cut into pieces; sizes for Instagram, Facebook, X, YouTube,
LinkedIn, album covers, Spotify Canvas and print; PNG, JPG, WebP and MP4/WebM export.

## Use

Online at **https://filliformes.github.io/posteria/** (GitHub Pages serves the `docs/`
folder of `main` as is). It also works from any static web server pointed at `docs/`. Nothing is uploaded anywhere: images, fonts and exports stay in the
browser.

- **Text:** the main words, how they split, capitals.
- **Middle:** none, your image, or a generated source; whole or cut into pieces; its own
  chain of effects and colours.
- **Background:** any source, shown on the whole sheet, in a centre band, or only where a
  fill uses it; its own chain of effects.
- **Palinopsia's engines:** Model, Relief, Fur, Lattice, Automata, Marbling and Diffusion
  are among the sources. Marbling, Relief, Fur and Diffusion take the pointer: click or drag
  on the poster to draw in them.
- **Poster from my image** (Middle, once an image is loaded): reads the image's palette (k-means in
  OKLab), the character of its contours (straight, diagonal, round, textured) and any lettering in
  it (weight, width, stroke contrast, regularity), then builds a new version: ground, ink and
  accents (readable contrast kept), layout style, shapes, blank fills, a background shader in
  those colours, and the closest of the five typefaces. Each press gives another; words, image
  and composition stay.
- **Picture fills:** letters, blank cells and shapes can show the background or the middle.
- **Variation** (V): a new composition of the title, the facts, the blocks and the main
  text's area, from the trade's rules: a column grid (4, 6 or 12), a modular type scale, one
  dominant alignment, groups kept together, balance on the diagonal, type fitted to its box.
  Seven templates (masthead, title at the foot, sidebar, vertical title, diagonal, centred,
  split), each played differently by its seed. Style and colours are left as they are.
- **QR code:** type a link and a code appears where it covers no words, near the facts,
  dark modules on the lighter of ink and ground with its full quiet zone; size and spot
  (best place, a corner, or where you put it) and an optional caption.
- **Randomize** (R), **New layout** (N), undo and redo.
- **English or French:** the EN / FR switch in the top bar (English by default, remembered in this
  browser). The French is `src/fr.js`; Palinopsia's shader names and settings stay as Palinopsia
  writes them.
- **Sessions:** the browser keeps everything between visits (settings in local storage; the
  image, an uploaded font and the drawings in IndexedDB). **Save session** writes one `.json`
  file with all of it, image and font included; **Open session** resumes it on any device.
  Drawings are the hand-made logs of Marbling, Relief and Diffusion, replayed by a new engine.

## Build

`docs/` is generated and committed: a push to `main` updates the site. To rebuild it, with a Palinopsia checkout next to
this folder (or pass `--palinopsia <path>`):

```
npm install
npm run build
```

The build copies Palinopsia's ISF sources and effects (with their shared GLSL and their
curated random ranges) into `docs/shaders.js`, bundles seven of its native engines from
its TypeScript into `docs/natives.js` (with the stand-ins in `src/stubs/`), bundles the shader engine into
`docs/isf.js`, and rewrites `THIRD_PARTY_NOTICES.md` from Palinopsia's register.

## License

GPL-3.0-or-later (`LICENSE`), like Palinopsia, whose shaders it carries. Everything that
comes from someone else is in `THIRD_PARTY_NOTICES.md`.
