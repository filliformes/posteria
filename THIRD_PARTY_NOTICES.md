# Third-party notices

Posteria is free software under the GNU General Public License, version 3 or later
(`LICENSE`). This file lists everything in it that comes from someone else.

## 1. Palinopsia's shaders and effects

The sources and effects in the Background and Middle sections are Palinopsia's
(https://github.com/filliformes/palinopsia, Copyright (c) Vincent Fillion / Filliformes,
GPL-3.0-or-later), copied unchanged from commit 8c9de70 by `tools/build.mjs` into
`public/shaders.js`. Three parts of Posteria's engine (`src/isf-engine.js`) are adapted from
Palinopsia's: the texture bridge (`engine/isfTextureBridge.ts`), the redirectable context
(`engine/Compositor.ts`) and the integrated phases (`engine/phases.ts`, bundled as is).

Code inside those shaders that came from others, as Palinopsia's register gives it:

### VIDVOX VHS Glitch (`src/renderer/src/shaders/isf/fx/Tracking.fs`)

The Tracking effect's set of features follows the ISF shader "VHS Glitch", converted by
David Lublin / VIDVOX, from the ISF-Files repository (https://github.com/Vidvox/ISF-Files).
Copyright (c) 2018 VIDVOX, MIT License. The features it shares with that shader are:
- a wandering freeze line;
- a per-line analog x-distortion;
- a tinted red chroma bleed.

VIDVOX's shader is itself based on Staffan Widegarn Åhlvik's "unity-vhsglitch"
(https://github.com/staffantan/unity-vhsglitch), which is under the Creative Commons
Attribution 3.0 Unported License. Since v1.3.4 the code of these features is Palinopsia's
own, and none of either shader's lines remain:
- the freeze line wanders on smooth value noise and holds its upper edge;
- the bleed is a one-sided exponential chroma tail;
- the tints and the drift are new.

Both works are credited here for the model they gave.

### Hash without Sine (many shaders)

The hash functions used across the generators, effects and native nodes come from
**David Hoskins' "Hash without Sine"** (https://www.shadertoy.com/view/4djSRW). They are
`hash12`, `hash13`, `hash22` and their inlined forms, recognisable by the `.1031` and
`33.33` constants. Copyright (c) 2014 David Hoskins, MIT License.

### Inigo Quilez, gradient noise with derivatives (`src/renderer/src/shaders/isf/lib/organic.glsl`)

`og_noised`, gradient noise with its analytic derivatives, follows Inigo Quilez's "Noise -
Gradient - 2D - Deriv" (https://www.shadertoy.com/view/XdXBRH,
https://iquilezles.org/articles/gradientnoise). Its hash is replaced by Hoskins'.
Copyright © 2017 Inigo Quilez, MIT License.

### Inigo Quilez, Voronoi border distance (`organic.glsl`)

`og_voronoi`, the two-pass exact distance to a Voronoi cell's border, follows Inigo
Quilez's "Voronoi - distances" (https://www.shadertoy.com/view/ldl3W8,
https://iquilezles.org/articles/voronoilines). Copyright © 2013 Inigo Quilez, MIT License.

### Inigo Quilez, heart distance (`fx/Transform.fs`, `src/renderer/src/engine/outputShape.ts`)

`sdHeart`, the exact signed distance to a heart, follows Inigo Quilez's 2D distance
functions (https://iquilezles.org/articles/distfunctions2d). Copyright © Inigo Quilez. MIT
License: his site states that his code which implements an algorithm is under the MIT
license.

### Mikkelsen hex tiling (`src/renderer/src/shaders/isf/Scan.fs`)

The hex-tiling lattice in `hexTri` (its skewed triangle grid, vertex positions and blend
weights) follows Morten S. Mikkelsen's reference implementation, hextile-demo
(https://github.com/mmikk/hextile-demo). The paper behind it is "Practical Real-Time
Hex-Tiling", *Journal of Computer Graphics Techniques* 11(2), 2022. Copyright (c) 2022
mmikk (Morten S. Mikkelsen), MIT License.

Ideas behind those shaders (no code taken), as Palinopsia's register gives them:

- **Blackbody colour fit**: Tanner Helland's published approximation of a blackbody's
  colour by temperature (`organic.glsl`).
- **Fairlight CVI** (Computer Video Instrument, Fairlight Instruments, Sydney, 1984;
  a commercial hardware product, its software never published). Its user, service and
  update manuals (Rev 3 to Rev 7, 1984-1987, and the Video Entertainer manual of 1988)
  were read for what the machine did; no code, firmware, preset data or image of it was
  taken, and nothing in the app bears its name. Ideas behind:
  - **Colorize** (`shaders/isf/fx/Colorize.fs`, `colorTables.ts`): the picture read
    through an editable color table (sixteen levels per channel on the original, floored),
    a set of colorize types chosen from one menu, one bipolar depth whose negative side
    gives the negative version, channel sums that wrap past the top instead of clamping,
    and a new table landing entry by entry. The eight types, their maths and the tables
    are Palinopsia's own;
  - the frame-store effects of v1.3.0: **Field Store** (`engine/fieldStore.ts`, a
    key-gated store that never fades), **Shatter**, **Crawl** and **Store Zoom**
    (`shaders/isf/fx/Shatter.fs`, `Crawl.fs`, `StoreZoom.fs`);
  - the early digital looks packaged as presets, master chains and the "Early Digital"
    Generate family (catch-up, ghost, overlap mirror, doppelganger, soft pixels, wipe
    bands, trails of stamps), each rebuilt from Palinopsia's own effects and named for
    what it looks like.
- **Quantum vacuum** : the physics behind Fluctuations (`shaders/isf/Fluctuations.fs`),
  a source written for Palinopsia from the published theory. No code, figure or image of
  any of these works was taken; the virtual pairs and their loops are a picture of the
  theory, not a simulation of it.
  - David Tong, *Quantum Field Theory*, lecture notes for the University of Cambridge
    Part III Mathematical Tripos (Michaelmas Term 2006 and 2007),
    https://www.damtp.cam.ac.uk/user/tong/qft.html. Section 2.3, "The Vacuum": the
    ground state's energy is the sum of every mode's half quantum, infinite at short
    distances unless the integral is cut off at high momentum (the source's `cutoff`).
    Section 2.3.2, "The Casimir Effect": two reflecting plates that hold the field to
    zero, the momentum across them quantized as nπ/d, the energy between them depending
    on d, so the vacuum's fluctuations push on the plates (behind `plates`, `gap` and
    `pull`). Also his Royal Institution lecture "Quantum Fields: The Real Building
    Blocks of the Universe" (2017), the picture of fields, not particles, as what the
    world is made of.
  - H. B. G. Casimir, "On the attraction between two perfectly conducting plates",
    Proceedings of the Koninklijke Nederlandse Akademie van Wetenschappen 51, 793-795
    (1948): the attraction between two parallel conducting plates in the vacuum, per
    unit area π²ħc/(240 d⁴). The `pull` closes the plates as a body pulled slowly
    through a thick medium would close under that force (the gap to the fifth power
    falling evenly): they hover, then snap together.
  - S. K. Lamoreaux, "Demonstration of the Casimir Force in the 0.6 to 6 μm Range",
    Physical Review Letters 78, 5-8 (1997), https://doi.org/10.1103/PhysRevLett.78.5:
    the force measured.
  - W. Heisenberg, "Über den anschaulichen Inhalt der quantentheoretischen Kinematik und
    Mechanik", Zeitschrift für Physik 43, 172-198 (1927),
    https://doi.org/10.1007/BF01397280, and E. H. Kennard, "Zur Quantenmechanik
    einfacher Bewegungstypen", Zeitschrift für Physik 44, 326-352 (1927),
    https://doi.org/10.1007/BF01391200 (the bound σx·σp ≥ ħ/2): the uncertainty
    relation behind the `place ⇄ momentum` control.
  - L. Mandelstam and I. Tamm, "The uncertainty relation between energy and time in
    non-relativistic quantum mechanics", Journal of Physics (USSR) 9, 249-254 (1945):
    the energy-time relation, read in the popular picture of virtual pairs (the more
    energy borrowed, the shorter the loan) behind the pairs' lifetimes.
  - Derek B. Leinweber, "Visualizations of the QCD Vacuum", arXiv:hep-lat/0004025
    (2000), https://arxiv.org/abs/hep-lat/0004025 (University of Adelaide): the lattice
    pictures of the vacuum's action density as lumps that come and go. Idea only, the
    vacuum drawn by where its energy gathers (the foam's brightness is the field's
    energy density); none of its images, animations or color maps were taken.

## 2. Libraries

- **interactive-shader-format** 2.8.1 (https://github.com/msfeldstein/interactive-shader-format-js),
  by Michael Feldstein, ISC License. The ISF runtime, bundled into `public/isf.js`.
  Text: `licenses/ISC-interactive-shader-format.txt`.
- **opentype.js** 1.3.4 (https://github.com/opentypejs/opentype.js), Copyright (c) 2020
  Frederik De Bleser, MIT License. Loaded from cdnjs. Text: `licenses/MIT-opentype.js.txt`.

## 3. Fonts

Anton, Archivo Black, DM Serif Display, Major Mono Display and Space Grotesk, each under
the SIL Open Font License 1.1, Copyright their authors (see `licenses/fonts.txt`), taken
from the Fontsource npm packages (latin subset, WOFF).

## 4. Ideas

- **FRACTURED** by Mark Do (https://markdo27.github.io): a p5.js generator of brutalist
  posters whose text is cut into cells, each holding one warped word. Idea only: none of its
  code is used, and no license was found for it. Posteria's layouts are written for it.
