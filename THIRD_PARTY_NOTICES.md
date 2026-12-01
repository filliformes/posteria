# Third-party notices

Posteria is free software under the GNU General Public License, version 3 or later
(`LICENSE`). This file lists everything in it that comes from someone else.

## 1. Palinopsia's shaders and effects

The sources and effects in the Background and Middle sections are Palinopsia's
(https://github.com/filliformes/palinopsia, Copyright (c) Vincent Fillion / Filliformes,
GPL-3.0-or-later), copied unchanged from commit 8c9de70 by `tools/build.mjs` into
`docs/shaders.js`. Three parts of Posteria's engine (`src/isf-engine.js`) are adapted from
Palinopsia's: the texture bridge (`engine/isfTextureBridge.ts`), the redirectable context
(`engine/Compositor.ts`) and the integrated phases (`engine/phases.ts`, bundled as is).

Seven of Palinopsia's native engines (Model, Relief, Fur, Lattice, Automata, Marbling,
Diffusion) are bundled from its own TypeScript into `docs/natives.js`, unchanged; what
Posteria does not have (audio input, the dome, the camera's people finder, the Sonify synth,
model files) is replaced by small stand-ins in `src/stubs/`, Posteria's own.

Code inside those shaders and engines that came from others, as Palinopsia's register gives it:

### Holocloth (`src/renderer/src/engine/drapeNode.ts`, `reliefShade.ts`)

Two features are adapted from **Holocloth** (https://github.com/dmitrykurash/holocloth),
Copyright (c) 2026 Dmitry Kurash, MIT License:
- Drape's cloth: a Verlet cloth with structural, shear and bend constraints at a fixed
  1/120 s step, with its constraint layout and weights, its grab and its fold occlusion.
- The foil finish of Relief, Inflate and Drape: micro-flakes, and a diffraction hue that
  follows the tilt.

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

Ideas behind those shaders and engines (no code taken), as Palinopsia's register gives them:

- **Diffusion curves** : Alexandrina Orzan, Adrien Bousseau, Holger Winnemöller, Pascal
  Barla, Joëlle Thollot and David Salesin, "Diffusion Curves: A Vector Representation for
  Smooth-Shaded Images", ACM Transactions on Graphics 27(3), article 92 (SIGGRAPH 2008),
  https://doi.org/10.1145/1360612.1360691. A curve that parts the plane with a color on
  each side, the image between the curves filled in smoothly from those colors. The method
  behind the Diffusion source (`engine/DiffusionSource.ts`), written for Palinopsia from the
  published method; no code taken. Its multigrid relaxation follows the multi-scale
  relaxation of Palinopsia's own Inflate node (`inflateNode.ts`).
- **Cellular automata** : the cellular model John von Neumann built at Stanislaw Ulam's
  suggestion (J. von Neumann, *Theory of Self-Reproducing Automata*, edited and completed
  by Arthur W. Burks, University of Illinois Press, 1966); John Conway's Game of Life, as
  published by Martin Gardner, "Mathematical Games", *Scientific American* 223(4),
  120–123 (October 1970), https://doi.org/10.1038/scientificamerican1070-120; Stephen
  Wolfram's elementary automata, "Statistical mechanics of cellular automata", *Reviews of
  Modern Physics* 55(3), 601–644 (1983), https://doi.org/10.1103/RevModPhys.55.601, and
  *A New Kind of Science* (Wolfram Media, 2002); and the cave-generation rule (cells
  alive at random, then smoothed : a dead cell is born with enough live neighbours, a live
  one survives with enough) as studied by Lawrence Johnson, Georgios N. Yannakakis and
  Julian Togelius, "Cellular automata for real-time generation of infinite cave levels",
  *Proceedings of the 2010 Workshop on Procedural Content Generation in Games*, ACM, 1–4,
  https://doi.org/10.1145/1814256.1814266. Behind the Automata source's glyph bodies
  (`engine/automataGlyph.ts`), written for Palinopsia from these published methods; no
  code taken. The idea of a page of mirrored automaton glyphs grown with circuit traces
  came from a generative tool by a living artist, seen in phone photos of its screen : idea
  only, no code, asset or name taken, and nothing in the app is named after it or its author.
- **Fast third-order texture filtering** : Christian Sigg and Markus Hadwiger, "Fast
  Third-Order Texture Filtering", *GPU Gems 2*, chapter 20 (Addison-Wesley, 2005). The
  cubic B-spline read from four bilinear lookups, which rounds and smooths the Automata
  glyphs' cells at any size (`engine/AutomataSource.ts`); written from the published
  method, no code taken.
- **Paper Shaders** (https://github.com/paper-design/shaders, https://shaders.paper.design,
  Apache License 2.0), its `liquid-metal` shader: red, green and blue reading one set of
  moving bands a little apart, so their edges split into color. Used in the flowing metal
  of `reliefShade.ts`; Palinopsia's bands are its own, driven by the real surface's
  reflection.
- **Oil appearance code**: the Bonn Agreement Oil Appearance Code (BAOAC), in the *Bonn
  Agreement Aerial Operations Handbook* (Bonn Agreement, https://www.bonnagreement.org),
  the scale aerial surveys use to read an oil slick's thickness from its look : a silvery
  sheen, then the rainbow, a metallic film, the oil's true color in patches, then
  continuous. The Slick effect, the Model's crude coat (`engine/ModelSource.ts`) and the
  Terrain's oil on the water (`engine/TerrainSource.ts`) draw their oil in that order, from
  the thin edge in; idea only.
- **Blackbody colour fit**: Tanner Helland's published approximation of a blackbody's
  colour by temperature (`organic.glsl`).
- **The Model source** (`engine/ModelSource.ts`, `modelMesh.ts`, `modelParse.ts`,
  `workers/modelWorker.ts`). Its readers and meshes are Palinopsia's own code, written
  from these published formats and methods; no library and no code was taken:
  - **glTF 2.0 specification**: The Khronos Group, *glTF 2.0 Specification*
    (https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), also published as
    ISO/IEC 12113:2022. The GLB container, accessors (sparse and normalized included),
    node transforms and the base color of the metallic-roughness material.
  - **OBJ and MTL formats**: the text formats Wavefront Technologies introduced for its
    Advanced Visualizer, as publicly documented (for example
    https://paulbourke.net/dataformats/obj/ and https://paulbourke.net/dataformats/mtl/).
  - **STL format**: the stereolithography format of 3D Systems (1987), in its binary and
    text forms, as publicly documented.
  - **PLY format**: Greg Turk's polygon file format (Stanford University, 1994), as
    documented at https://paulbourke.net/dataformats/ply/.
  - **LAS format**: ASPRS (the American Society for Photogrammetry and Remote Sensing),
    *LAS Specification*, versions 1.0 to 1.4, published by ASPRS (https://www.asprs.org).
    The header's scale, offset and point counts, the point records' coordinates,
    intensity and RGB; read by Palinopsia's own code (`engine/lasParse.ts`). LAZ through
    laz-perf (part 2).
  - **XYZ and PTS point clouds**: the plain-text point lists scanners and photogrammetry
    export (x y z per line, with colors or an intensity; PTS with a leading count), a
    common practice without an owner or a specification; read by Palinopsia's own code.
  - **The Lit Sphere**: P.-P. J. Sloan, W. Martin, A. Gooch and B. Gooch, "The Lit Sphere:
    A Model for Capturing NPR Shading from Art", *Proceedings of Graphics Interface 2001*.
    The matcap material (a picture of a lit ball read by the surface's normal, the skin
    layer usable as one). The five built-in lit spheres are drawn in code.
  - **Platonic solid coordinates**: public geometry (the regular solids' vertices from
    the golden ratio), and the (2, 3) torus knot's public parametrization.
  - **The built-in shape list**: the classic set offered by the shape generators of
    patching environments (Cycling '74's jit.gl.gridshape in Max among them): sphere,
    torus, cylinder, open cylinder, cube, open cube, plane, circle, cone, capsule. The
    names in the app are plain shape names.
  - **Exploding objects**: moving each triangle of a mesh out along its own face normal in
    a shader, a long-standing real-time graphics technique, shown for example in Joey de
    Vries' *LearnOpenGL*, chapter "Geometry Shader", section "Exploding objects"
    (https://learnopengl.com/Advanced-OpenGL/Geometry-Shader). Behind the Model's
    shatter (fragments and dust); Palinopsia's is its own, in the vertex shader (the
    triangles read back from data textures), with its scatter, spin, gravity, drift,
    crumble and dust. Idea only, no code taken.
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
