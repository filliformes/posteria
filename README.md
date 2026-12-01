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
- **Palette from my image** (Colour, once an image is loaded): only the colours, sampled from the
  image as Poster from my image does it; each press arranges them differently.
- **Living letters:** the main text's letters reworked by a stack of algorithmic layers, after Ivan
  Murit's LivingPath (GPL-3.0): melt (blur and threshold), grain (noise), pixels, quality loss, weight
  (dilate or erode), facets (polygonize), reaction-diffusion (Gray-Scott) and phase separation
  (Cahn-Hilliard); each layer and the whole stack can be switched off, and the stack can also
  work the title (at the scale of its own letters). Rewritten for WebGL2 from
  LivingPath's plugins, at one working size so the preview and the export agree.
- **Effect switches:** each effect of the background and middle chains has its own on / off
  switch, and each chain one for all its effects, as in Palinopsia.
- **Picture fills:** letters, blank cells and shapes can show the background or the middle.
- **Typefaces:** 31, grouped by family in the menus (sans, serif, display, pixel and mono,
  script, experimental), all under the SIL Open Font License 1.1: five built in, and 26 from
  Velvetyne and its designers, Degheest Types, Frick, Gap Sans and Gloock, each read only when
  chosen (`src/fonts/`, licences in `licenses/fonts/`). Or upload your own.
- **Tracking for the frame text:** its own slider under Frame text. The main text's Tracking
  shows only where cells hold more than one letter; in Scatter, Distortion stretches each word
  and Cell padding makes the words smaller.
- **Title size:** its own slider under Frame text (the Size slider sets the rest); above 100% the
  title may take more lines, never past the margins.
- **Dice** at the top of Background and Middle: everything in that part at once (source, its
  settings, effects, colours, how it shows), the rest of the poster unchanged.
- **Address:** under the place, set a step smaller and right under it (or after it, on one
  line, where the facts run on one line).
- **Variation** (V): a new composition of the title, the facts, the blocks and the main
  text's area, from the trade's rules: a column grid (4, 6 or 12), a modular type scale, one
  dominant alignment, groups kept together, balance on the diagonal, type fitted to its box.
  Seven templates (masthead, title at the foot, sidebar, vertical title, diagonal, centred,
  split), each played differently by its seed. Style and colours are left as they are.
- **QR code:** type a link and a code appears where it covers no words, near the facts,
  dark modules on the lighter of ink and ground with its full quiet zone; size and spot
  (best place, a corner, or dragged on the poster) and an optional caption with its own size and place (under, over or beside the code).
- **Elements:** the title, the facts, each block, the sponsors and the QR code are locked by
  default. Unlocked, an element is outlined on the preview and dragged with the pointer; a double
  click puts it back (Variation puts every block back too). Each text group also has its own
  blend mode, opacity and depth: an extrusion, a long shadow (flat or fading), a perspective turn
  and tilt, and a bevel lit from a chosen side.
- **Blend modes:** Palinopsia's twenty (normal, 50 add, add, subtract, multiply, screen,
  overlay, soft light, hard light, darken, lighten, difference, exclusion, dodge, burn, wrap,
  weave, luma key, consume, lighter colour), plus luminosity, for the image, the background,
  the shapes and every text group. The ones a 2D canvas computes the same way are drawn by the
  canvas; the others run through Palinopsia's blend shader in WebGL2 (large exports in tiles).
- **Sponsors:** up to ten logos with an optional line of text under each, lined up along the
  foot of the poster (the rest of the layout moves up to make room); balanced by eye (a wide logo
  sits lower than a square one), in their own colours or in one of the poster's.
- **Randomize** (R), **New layout** (N), undo and redo.
- **Zoom:** the bar under the poster (or Ctrl + the wheel, Ctrl + / − / 0 / 1): from the whole poster
  to 400%, 100% being one poster pixel per screen point. Zoomed in, a navigator shows the whole
  poster with the part on screen framed: drag in it to move around (or scroll, or drag with the
  middle button).
- **Magnetic guides:** a dragged element snaps to the margins, the centre lines, the main text's
  area and the other elements (Alt to move it freely).
- **The panel:** five groups (Words, Look, Pictures, Extras, Output) with a bar to jump to each,
  a line under every section's name saying what it holds, switches for on / off, buttons for
  short choices, and short fields two to a line.
- **Grain:** six kinds (film, colour noise, riso, paper, photocopy, dust and hairs) with size,
  roughness and whether it moves.
- **Panel width:** drag the panel's left edge (or use the arrow keys on it); a double click
  goes back to the usual width.
- **English or French:** the EN / FR switch in the top bar (English by default, remembered in this
  browser). The French is `src/fr.js`; Palinopsia's shader names and settings stay as Palinopsia
  writes them.
- **Sessions:** the browser keeps everything between visits (settings in local storage; the
  image, the sponsors' logos, an uploaded font and the drawings in IndexedDB). **Save session**
  writes one `.json` file with all of it, image, logos and font included; **Open session** resumes it on any device.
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
