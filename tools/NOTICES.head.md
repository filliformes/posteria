# Third-party notices

Posteria is free software under the GNU General Public License, version 3 or later
(`LICENSE`). This file lists everything in it that comes from someone else.

## 1. Palinopsia's shaders and effects

The sources and effects in the Background and Middle sections are Palinopsia's
(https://github.com/filliformes/palinopsia, Copyright (c) Vincent Fillion / Filliformes,
GPL-3.0-or-later), copied unchanged from commit {{COMMIT}} by `tools/build.mjs` into
`docs/shaders.js`. Three parts of Posteria's engine (`src/isf-engine.js`) are adapted from
Palinopsia's: the texture bridge (`engine/isfTextureBridge.ts`), the redirectable context
(`engine/Compositor.ts`) and the integrated phases (`engine/phases.ts`, bundled as is).

Seven of Palinopsia's native engines (Model, Relief, Fur, Lattice, Automata, Marbling,
Diffusion) are bundled from its own TypeScript into `docs/natives.js`, unchanged; what
Posteria does not have (audio input, the dome, the camera's people finder, the Sonify synth,
model files) is replaced by small stand-ins in `src/stubs/`, Posteria's own.

Code inside those shaders and engines that came from others, as Palinopsia's register gives it:

{{CODE}}

Ideas behind those shaders and engines (no code taken), as Palinopsia's register gives them:

{{IDEAS}}

## 2. Libraries

- **interactive-shader-format** 2.8.1 (https://github.com/msfeldstein/interactive-shader-format-js),
  by Michael Feldstein, ISC License. The ISF runtime, bundled into `docs/isf.js`.
  Text: `licenses/ISC-interactive-shader-format.txt`.
- **mathjs** (Apache License 2.0, Jos de Jong and contributors) with **typed-function**,
  **tiny-emitter**, **escape-latex** and **mathjs-expression-parser**: the ISF runtime's
  expression evaluator, bundled with it. Versions and full texts: `licenses/npm-bundled.txt`.
- **qrcode-generator** 1.4.4 (https://github.com/kazuhikoarase/qrcode-generator), Copyright (c)
  2009 Kazuhiko Arase, MIT License. The QR codes, bundled into `docs/qr.js`. "QR Code" is a
  registered trademark of DENSO WAVE INCORPORATED. Text: `licenses/MIT-qrcode-generator.txt`.
- **opentype.js** 1.3.4 (https://github.com/opentypejs/opentype.js), Copyright (c) 2020
  Frederik De Bleser, MIT License. Loaded from cdnjs. Text: `licenses/MIT-opentype.js.txt`.
- **ag-psd** 34.1.0 by Agamnentzar (MIT, https://github.com/Agamnentzar/ag-psd): writes the layered PSD
  export, bundled into `docs/psd.js` (licence in `licenses/npm-bundled.txt`).
- **pako** 2.1.0 by Vitaly Puzrin and Andrei Tuputcyn ((MIT AND Zlib), https://github.com/nodeca/pako) and **base64-js** 1.5.1 by Jameson Little (MIT, https://github.com/beatgammit/base64-js): carried inside docs/psd.js by ag-psd. Texts: licenses/npm-bundled.txt.

## 3. Fonts

Anton, Archivo Black, DM Serif Display, Major Mono Display and Space Grotesk, each under
the SIL Open Font License 1.1, Copyright their authors (see `licenses/fonts.txt`), taken
from the Fontsource npm packages (latin subset, WOFF).

Twenty-six more, read only when chosen (`src/fonts/`, each licence with its copyright line in
`licenses/fonts/<name>.txt`, all SIL Open Font License 1.1):
- Velvetyne Type Foundry (from the designers' GitLab repositories): Le Murmure (Jérémy Landes),
  Basteleur (Keussel), Ouroboros (Ariel Martín Pérez), Trickster (Jean-Baptiste Morizot), Kaeru
  Kaeru (Isabel Motz), Mourier (Eric Mourier, digitised by Sébastien Hayez), Facade (Éléonore
  Fines), VG5000 (Justin Bihan), jgs (Adel Faure), Avara (Raphaël Bastide, Wei Huang, Lucas Le
  Bihan, Jérémy Landes, Walid Bouchouchi), Cantique (Sébastien Hayez), Gulax (Morgan Gilbert),
  BackOut (Frank Adebiaye, Ariel Martín Pérez), Sporting Grotesque (Lucas Le Bihan), Mess (Tezzo
  Suzuki), Flor de Ruina (Felipe Sanzana), Pilowlava (Anton Moglia, Jérémy Landes), Solide Mirage
  (Jérémy Landes, Walid Bouchouchi, George Triantafyllakos), Terminal Grotesque (Raphaël Bastide),
  CirrusCumulus (Clara Sambot), and from Degheest Types (Eugénie Bidaut and others, after Ange
  Degheest): Basalte (Benjamin Gomez), FT88 Gothique (Oriane Charvieux, Mandy Elbé), Louise (Luna
  Delabre, Camille Depalle).
- Frick (Dennis Grauel; the repository states the OFL but gives no copyright line), Gap Sans
  (Alexandre Liziard, Etienne Ozeray, interstices), Gloock (Duarte Pinto, via Google Fonts).
Avara's repository has no licence file; its README, FONTINFO.json and FONTLOG state OFL 1.1.

## 4. Ideas

- **FRACTURED** by Mark Do (https://markdo27.github.io): a p5.js generator of brutalist
  posters whose text is cut into cells, each holding one warped word. Idea only: none of its
  code is used, and no license was found for it. Posteria's layouts are written for it.
- **LivingPath** by Ivan Murit (https://github.com/ivangrozny/LivingPath, commit 43bbe91;
  GPL-3.0, its licence text is in the repository's files/licence_gpl-3.0.txt): algorithmic font
  modification. Posteria's Living letters take its layers (blur, noise, pixel, quality loss,
  dilate / erode, polygonize, reaction-diffusion, Cahn-Hilliard), their parameters and their
  defaults, and rewrite them as WebGL2 shaders (the `living letters` section of src/app.js).
  Its Python code, OpenCV and pymunk are not used. Its particles, seam carving and centre-line
  layers are not carried over.
- **Palinopsia's blend shader** (Compositor.ts, Filliformes, GPL-3.0-or-later): the twenty blend
  modes and the Consume competition field, adapted in src/app.js without the mask.
