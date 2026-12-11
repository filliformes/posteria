# Posteria

A generative poster maker in the browser. Words cut into cells, rows, waves or rings; a title,
a date, a place and blocks of text laid out by the rules of the trade; Palinopsia's shader
sources and effects behind it, in the middle or inside the letters; your own image and your own
logo; 24 borders, from a hairline to a gilded frame, a film strip or a ticket; sizes for social
media, Bandcamp and print; a sound file whose excerpt becomes the video, and a poster that can
follow it; PNG, JPG, WebP, MP4 or WebM, and layered PSD and SVG export. In English or in French.

Online at **https://filliformes.github.io/posteria/** (GitHub Pages serves the `docs/` folder
of `main` as is). It also runs from any static web server pointed at `docs/`. Nothing is
uploaded anywhere: images, fonts, logos, sounds and exports stay in the browser.

## Getting started

The page opens on a basic poster in lorem ipsum (an imaginary evening at an imaginary hall),
there only to show what goes where. Replace its words under **Words**, press **Randomize** or
**Variation** a few times, then pick a size and export under **Output**.

The top bar:

| Button | Key | What it does |
|---|---|---|
| Randomize | R | a new style, palette, typeface, shapes and pictures (the words stay) |
| New layout | N | the same settings, cut another way |
| Variation | V | a new composition of the title, facts and blocks |
| Init | | back to the basic poster (tap twice; Undo brings the settings back) |
| ↶ ↷ | Ctrl+Z, Ctrl+Shift+Z | undo, redo (100 steps) |
| Pause / Play | Space | the animation |
| EN / FR | | the language of the interface (English by default, remembered) |

The keys work everywhere but in a text field; Ctrl+Z also works right after moving a slider.
Play and pause are not undo steps.

Under the top bar, a bar jumps to each of the panel's five groups: **Words** (Text, Frame text,
Type, Elements), **Look** (Colour, Layout, Outlines, Shapes, Living letters, Finish),
**Pictures** (Middle, Background, Picture fills), **Extras** (Logo, QR code, Sponsors, Motion)
and **Output** (Format, Export, Settings). Every section shows, next to its name, what it holds,
and two buttons, as in Palinopsia: a dice that randomizes that section and a curved arrow that
puts it back to its defaults. Neither touches the words typed, the links, the sponsors or the
logo. The Colour dice mostly makes a palette that did not exist (a hue and a harmony, an ink that
always reads on the ground), now and then one of the saved ones. On and off are switches; short
choices are buttons side by side; short fields sit two to a line. The panel's width can be
dragged by its left edge (or set with the arrow keys on it); a double click goes back to the
usual width.

## Words

- **Text:** the big words in the middle, how they split (letters, words, two words, mixed),
  capitals, and a switch to hide them. The logo can join them or take their place (see Logo).
- **Frame text:** title and subtitle, date and time, place and address, and blocks of lines
  (three to start with; **+ Add a block** adds one, up to six, each with its ✕; blocks 4 to 6
  stack under blocks 1 to 3, in the same columns). Layouts: composed (Variation), top and
  bottom, over the text, side rails, none. Typeface, size (up to
  4×; large type stacks the blocks in one column and takes room from the main text), a title
  size and a subtitle size of their own (above 100% the title may take more lines, never past
  the margins), leading, tracking, colour, crop marks. The address sits under the place, a step
  smaller, or after it where the facts run on one line. However large the title, the rest of the
  frame text keeps a readable size, and nothing runs off the sheet.
- **Variation:** a new composition from the trade's rules: a column grid (4, 6 or 12), a modular
  type scale, one dominant alignment, groups kept together, balance on the diagonal, type
  fitted to its box. Seven templates (masthead, title at the foot, sidebar, vertical title,
  diagonal, centred, side by side), each played differently by its seed. A new composition puts
  the moved blocks and the logo back in their places.
- **Type:** 31 typefaces grouped by family (sans, serif, display, pixel and mono, script,
  experimental), or one of your own (TTF, OTF or WOFF); distortion, cell padding, tracking,
  solid, outline or shadowed letters, word colours. Tracking shows only where a cell holds more
  than one letter; in Scatter, distortion stretches each word and padding makes the words
  smaller. Letters a typeface does not have (Cyrillic, Greek, emoji in most of them) are left
  out, and a message names them.
- **Elements:** the title, the facts, each block, the sponsors' line, the logo and the QR code,
  each with a lock. Unlocked, an element is outlined on the preview and dragged with the
  pointer; it snaps to the margins, the centre lines, the main text's area and the other
  elements, with magenta guides (hold Alt to move it freely); a double click puts it back. Each
  text group and the logo also have their own blend mode, opacity and depth: an extrusion, a
  long shadow (flat or fading), a perspective turn and tilt, and a bevel lit from a chosen side.

## Look

- **Colour:** fifteen palettes and the four colours (ground, ink, two accents); the section's dice
  makes palettes that did not exist, the ink always readable on the ground. With an image
  loaded, **Palette from my image** samples its colours; each press arranges them differently
  (the ground is one of the largest areas, the lightest, the most vivid, the darkest, any of them,
  or a pale or deep tint), the ink always readable on it.
- **Layout:** shards, grid, slanted rows, wave, rings, scatter; blank cells and how they are
  filled (ink, accent, hatching, dots, outline, geometric, shader, mixed), disorder, gutter, cell
  outlines, word order, margin.
- **Outlines:** a border drawn on the poster, in three families:
  - *lines*: single, double, thick and thin, dashed, dotted, drawn by hand, neon tube;
  - *frames*: gilded and carved (mouldings, beads, corner rosettes, shells), art deco (stepped
    corners, sunbursts), Greek key, scalloped, rickrack, chequered, hazard stripes, marquee lights;
  - *objects*: film strip (sprockets and edge numbers), old film (a rounded mask, scratches and
    dust), instant photo (the words at the foot sit on its paper), postage stamp, ticket, torn
    paper, taped corners, comic sticker (with a starburst), camera viewfinder (REC, battery,
    timecode).
  Thickness scales every one; lines also take a distance from the edge, sides and corners. A
  colour (the palette's, the ground, or gold, silver or wood) and a second one for the details.
  When the poster moves, the film runs, the marquee lights chase, the neon flickers, the old
  film's scratches change and the viewfinder's timecode counts. The words and pictures always
  stay inside the border, and every border is a vector in the SVG. Dividers go under the title
  band and over the foot (with the top-and-bottom and composed frame texts).
- **Shapes:** discs, rings, bars, arcs, crosses, blobs, stripes, a halftone field; count, size,
  colour, blend mode, opacity, behind or over the text.
- **Living letters:** the centre text's letters reworked by a stack of algorithmic layers, after
  Ivan Murit's LivingPath: melt (blur and threshold), grain (noise), pixels, quality loss,
  weight (dilate or erode), facets (polygonize), reaction-diffusion (Gray-Scott) and phase
  separation (Cahn-Hilliard). Each layer and the whole stack can be switched off; the stack can
  also work the title, at the scale of its own letters.
- **Finish:** grain in six kinds (film, colour noise, riso, paper, photocopy, dust and hairs)
  with size, roughness and whether it moves, made over the whole sheet so it never repeats (up
  to 200 %: past 100 % it is laid a second time, for a heavily printed look);
  misregistration (a copy of the centre letters in Accent 2, slightly off, as in a print whose
  colours did not line up).

## Pictures

- **Middle:** none, your image (JPG, PNG, WebP, GIF; it can be dropped on the poster) or a
  generated source; whole or cut into pieces; its area, fit, zoom and position; blend mode and
  opacity; its own colours, the poster's or two colours; a chain of effects. **Poster from my
  image** reads the image's palette, the character of its contours and any lettering in it, and
  builds a new version of the poster from them (colours, layout style, shapes, a background in
  those colours, the closest of the five built-in typefaces); each press gives another.
- **Background:** any source, on the whole sheet, in a centre band, or only where a fill uses it;
  blend mode, opacity, colours, a chain of effects.
- **Sources and effects:** Palinopsia's 43 sources (seven of them its native engines: Model,
  Relief, Fur, Lattice, Automata, Marbling, Diffusion; Marbling, Relief, Fur and Diffusion take
  the pointer, so you can draw in them on the poster), Posteria's five, and Palinopsia's 66
  effects. Each effect has its own on and off switch, and each chain one for all its effects. The
  dice at the top of Background and of Middle randomizes that whole part. Effects whose own
  defaults hardly change a picture start from stronger values (see `tools/tune-fx.cjs`).
- **Blend modes:** Palinopsia's twenty (normal, 50 add, add, subtract, multiply, screen, overlay,
  soft light, hard light, darken, lighten, difference, exclusion, dodge, burn, wrap, weave, luma
  key, consume, lighter colour), plus luminosity, for the image, the background, the shapes and
  every text group. The ones a 2D canvas computes the same way are drawn by the canvas; the others
  run through Palinopsia's blend shader in WebGL2 (large exports in tiles).
- **Picture fills:** letters (and a logo at the centre), blank cells and shapes can show the
  background or the middle.

## Extras

- **Logo:** the poster's own mark (not a sponsor's), loaded once as SVG or PNG (or a JPG: its shape is
  what differs from the colour of its border, light or dark), in up to three roles at once:
  - *a mark*: small, in the best free corner or one you choose, or before or after the title (the
    title makes room for it, or the logo goes to a corner when there is none); a movable element
    like the others, with blend mode, opacity, depth, bevel, and turn and tilt in one colour; in ink, an accent, the ground or its own colours;
  - *at the centre*: instead of the centre text or with it, as one of the big shapes: cut into
    the cells, filled with a picture, worked by the Living letters, coloured like the letters;
  - *a texture*: one large watermark, or a pattern of small ones in offset rows, with its size,
    opacity, angle and colour.
  In one colour the logo is drawn from its traced outlines (sharp at any size, vectors in the
  SVG); in its own colours it is its picture. It is kept in the browser and in saved sessions.
- **QR code:** type a link and a code appears where it covers no words, dark modules on the
  lighter of ink and ground with its full quiet zone. Code size; an optional caption with its own
  size and place (under, centred or flush left or right; over; beside the code); a spot (best
  place, a corner, or dragged on the poster once unlocked under Elements).
- **Sponsors:** up to ten logos (PNG, SVG, JPG, WebP), each with an optional line of text under
  it, lined up along the foot of the poster, the rest of the layout moving up to make room.
  Balanced by eye (a wide logo sits lower than a square one), spread or aligned, in their own
  colours or in one of the poster's. Moved under Elements, the line goes anywhere and gives its
  band back to the layout.
- **Motion:** animation on or off, loop length and cycles, shader speed, layout motion, letter
  wobble, shape drift, and the moment of the loop shown when still. With a sound, the loop lasts
  as long as its excerpt.

## Sound

- **Sound:** load a file (MP3, WAV, OGG, M4A, FLAC: what the browser reads) or drop it on the
  poster. Its waveform shows the excerpt: drag an end to move it alone, or the middle
  to move the whole excerpt, or type the start and the end. The
  excerpt (60 s at most) is the video: its length and its loop, recorded with the sound in the
  file. It plays in a loop while the poster is animated; the volume is only for listening here.
- **Audioreactive:** with **Make audioreactive** on, the poster follows the sound. The file is
  measured once as it loads, 50 times a second: level, attacks, brightness (spectral centroid),
  noise (spectral flatness), roughness (how fast the level flickers, about 15 to 90 times a
  second, as two close tones beating do; very deep notes can read as rough too), spectral spread,
  eight bands and stereo position. An attack is a peak of spectral change that stands out of its
  surroundings and where a band really rises, so a steady tone gives none; its strength is the
  size of the level jump, so a loud hit counts more than a soft one. From those come the shapes in
  time: busy (attacks a second), held, falling, ringing (what is left of a sound after its attack,
  while it keeps fading). Level, bands and attack strengths are scaled to the excerpt, not to the
  whole file. Each moment of the poster reads the sound at that moment, so the preview and the
  exports show the same thing (trails need motion: a still image has none). The rules come from
  research on how sound and picture bind (see Credits); the pairings are this poster's
  conventions, not natural laws.
  - **Gestures**, the main law and the only one on at first (few links, each legible): attacks
    are sorted by strength. Every answered attack shifts a detail (the colours' registration), a
    medium one makes the letters jump, a strong one moves the whole layout. Strong means strong
    *here*: an attack that stands out of the two seconds before it (every kick of a steady beat
    is not one; the beat coming back after a break is). The file is known ahead, so the layout
    moves into a strong attack, eased in, lands on it, stays while the sound holds and goes back
    as it rings out; the next one waits until that is over. Its way changes on each repeat:
    sideways, drawn in towards the centre, or a stop. Held sound stirs the letters inside their
    shape; busy passages break the cells apart.
  - **Timbre** (off at first): a sound brighter than usual *for this excerpt* lightens the
    accents (and makes them a little less saturated); noise shakes the letters, roughness pulls
    the colours apart, a wide spectrum spreads the shapes. **Brightness turns the hue too** adds a
    hue shift, a colour table labelled as this poster's convention.
  - **Transformations** (off at first): a sound that rings on leaves trails and blurs the middle
    picture; a busy, noisy texture breaks the cells apart.
  - **Bands and space** (off at first): each cell breathes with the band of its place (low on
    the left), and the stereo position leans the layout to its side.

  **Relation** says how the picture keeps to the sound, after Boucher and Piché's relations:
  **Together** (it answers the attacks at once), **Follow the shape** (the motion moves forward
  with the sound's energy, rising brightness leans the layout one way and falling the other, the
  level swells the picture) or **Hold back, then land** (the picture keeps its own course, its
  continuous links run low, and it joins the sound only on the strong attacks, ramping into them
  for longer). The strong attacks are answered in all three. **Looseness** leaves some weaker
  attacks unanswered and lets the rest go more slowly. **In silence** the picture rests (the
  motion slows to a residue, never none), holds the moment before the silence, or keeps the
  pulse (the beat, or the pace of the last attacks). When the excerpt has a steady beat (its
  attacks repeat at one period, 60 to 180 a minute, and most of them fall on that grid), **Lock
  the motion to the beat** turns the motion once every 1, 2, 4 or 8 beats; beatless sound is not
  given one. **New composition at each section** recomposes the poster where the sound changes
  its make-up (level, brightness, noise, register), on a strong attack nearby. The ground (its
  colour, the background picture and its colours, the grain) stays out of all of it.

  **What the sound moves** says the links in force in plain sentences. The meters show what the
  poster hears, and routes add any measure to any parameter, with a depth that can be negative.
  **Suggest routes from this sound** replaces them with three or four read from the excerpt's
  character (point-like or lasting, noisy, ringing, changing in level or brightness), each with
  its reason. The same sound and seed give the same suggestion; it never touches the ground or
  proposes a colour table, includes a route that follows the sound's shape, and Undo takes it
  back in one step. **Threshold** sets what counts as silence for the curves.

  Timing: in the preview the picture is drawn for the moment being heard (the sound output's
  delay is taken off). The browser's recorder puts the picture about 60 to 130 ms after its
  sound (it varies with the machine), so the video draws each frame about 90 ms ahead: the
  picture lands with its sound or just before it, the side people tolerate. The sound starts a
  moment after the recording does, so its first instant is not lost.

## Output

- **Format:** Instagram (post, square, grid, story), Facebook (event, feed, page cover), X,
  YouTube, LinkedIn, album cover, Spotify Canvas, Bandcamp (custom header 975 × 180, album art
  3000 × 3000, background 2560 × 1440), print (2:3 poster, A4, A3, Letter, Tabloid at
  300 dpi) or a custom size.
- **Export:** PNG, JPG or WebP at ½, 1 or 2 times the size (at most 8000 px a side; about 16
  megapixels on Safari, which also writes PNG when asked for WebP: the file is named by what was
  written); video in MP4 or WebM, one or more loops, recorded in real time; with a sound, its
  excerpt is in the file (AAC or Opus), and the sound's own clock drives the picture. Bandcamp
  formats keep to what the site takes: PNG or JPG (WebP becomes PNG), the header always at
  975 × 180, and a file over the limit (2 MB for the header and background, 10 MB for the album
  art) saved as JPG at the quality that fits.
- **Bandcamp header and background.** The header holds only the title, as large as its 180 px allow,
  and the art under it (anything smaller would be a few pixels high there). The background puts a
  composition of the art on each side, without words, each with its own seed, and leaves the
  middle (1040 px) to the ground: Bandcamp's page column covers it. In Bandcamp's Edit Design, set
  Align to Center, untick Repeat Horizontally, and give Background Color the poster's ground
  colour so the page carries on past the image.
- **PSD with layers** (Photoshop): each part on its own layer, bottom to top (ground, background
  picture, logo texture, shapes, middle picture, blank cells, misregistration, centre text, cell
  outlines, title, facts, each block, sponsors, logo, border (the instant photo's paper sits
  just above the background, under the words), crop marks, grain and its second pass, QR code),
  cropped to what it holds, with its blend mode and opacity where Photoshop has the same mode (wrap, weave, luma key and consume
  come as normal), and the whole poster as the file's preview.
- **SVG with vectors** (Illustrator): the same layers as groups. The ground, the shapes, the cell
  outlines, the centre letters (as paths), the frame text, the logo in one colour (its traced
  outlines), every border (the neon's glow included, as layered strokes) and the dividers, the crop marks and the QR code are vectors; the pictures,
  the grain, a logo in its own colours and the depth effects are pictures inside the file.
  **SVG text: Editable** (the default) keeps the title, subtitle, facts, blocks, sponsor captions
  and the QR caption as text you can retype, in the frame typeface, without kerning so that each
  line ends where it does on the poster; letters the typeface lacks are left out, as on the
  poster. The file carries the typeface, so a browser shows
  it as is; to edit it in Illustrator, install the same typeface on your computer. Words with depth,
  a tilt, a bevel or living letters stay drawn, and so does the centre text (it is reshaped into its
  cells). **Outlined** draws every letter as a shape: nothing to install, the same everywhere.
- **Zoom:** the bar under the poster, Ctrl + the wheel, or Ctrl + / − / 0 / 1: from the whole
  poster to 400%, 100% being one poster pixel per screen point. Zoomed in, a navigator shows the
  whole poster with the part on screen framed: drag in it to move around (or scroll, or drag with
  the middle button). It can be hidden.
- **Sessions** (under Settings): the browser keeps everything between visits (settings in local storage; the
  image, the logo, the sponsors' logos, an uploaded font, the sound and the drawings in IndexedDB). **Save session**
  writes one `.json` file with all of it, named after the optional session name; **Open session**
  resumes it on any device (the animation keeps playing or stays paused as it was). Drawings are
  the hand-made logs of Marbling, Relief and Diffusion, replayed by a new engine. A session or a
  saved state from elsewhere is checked as it opens: values out of range come back within it.

## Build

`docs/` is generated and committed: a push to `main` updates the site. To rebuild it, with a
Palinopsia checkout next to this folder (or pass `--palinopsia <path>`):

```
npm install
npm run build
```

The build copies Palinopsia's ISF sources and effects (with their shared GLSL and their curated
random ranges) into `docs/shaders.js`, with the stronger effect defaults of `src/fx-strong.json`;
bundles seven of its native engines from its TypeScript into `docs/natives.js` (with the stand-ins
in `src/stubs/`); bundles the shader engine into `docs/isf.js`, the QR code generator into
`docs/qr.js` and
the PSD writer into `docs/psd.js` (read only when a PSD is exported); embeds the five built-in
typefaces in `docs/fonts.js` and copies the others to `docs/fonts/` (read when chosen); marks
every local script in `docs/index.html` with a hash of its content, so a browser never keeps an
old copy; and rewrites `THIRD_PARTY_NOTICES.md` and `licenses/npm-bundled.txt` from Palinopsia's
register and the bundled packages.

`tools/tune-fx.cjs` remakes `src/fx-strong.json`: it runs every effect on a photo in a headless
browser and, where Palinopsia's defaults change it by less than 4%, keeps the draw within the
curated ranges closest to a 10% change (it needs Playwright).

Where things are:

| Path | What |
|---|---|
| `src/app.js` | the whole app: layout, drawing, panel, sessions, export |
| `src/page.html` | the page and its styles |
| `src/i18n.js`, `src/fr.js` | the language switch and the French |
| `src/isf-engine.js` | the shader engine (ISF runtime, Palinopsia's phases) |
| `src/natives-entry.ts`, `src/stubs/` | Palinopsia's native engines and their stand-ins |
| `src/shaders/` | Posteria's own sources and its tone pass |
| `src/fonts/`, `src/*.woff` | the typefaces |
| `tools/` | the build, the native engines' bundle, the effect tuner |

## Credits

- Palinopsia (Filliformes, GPL-3.0-or-later): the shaders, effects, native engines and blend
  modes, run by interactive-shader-format (ISC, Michael Feldstein).
- LivingPath (Ivan Murit, GPL-3.0): the idea and the layers of Living letters, rewritten here.
- FRACTURED by Mark Do: the idea of cutting the sheet into cells that each hold one warped word.
  None of its code is used.
- The audioreactive modes are informed by published research and by artists' accounts of their
  practice. Most of it reports practice or argument, not measurement, and the pairings are this
  poster's conventions. No code comes from it. The measures: attacks by spectral flux (J. P. Bello
  et al., "A Tutorial on Onset Detection in Music Signals", IEEE Transactions on Speech and Audio
  Processing 13(5), 2005); brightness, spread and noise after G. Peeters, "A large set of audio
  features for sound description" (CUIDADO report, IRCAM, 2004); roughness is the beating of close
  partials (W. Sethares, *Tuning, Timbre, Spectrum, Scale*, Springer, 1998), measured here by a
  simpler proxy, the flicker of the level. Reading a sound as shapes in time comes from D.
  Smalley, "Spectromorphology: explaining sound-shapes", Organised Sound 2(2), 1997. Brighter
  sound, lighter accents: Reymore and Lindsey (Frontiers in Psychology, 2025,
  doi:10.3389/fpsyg.2024.1520131) and C. Spence, "Crossmodal correspondences: a tutorial review"
  (Attention, Perception, & Psychophysics 73(4), 2011) report that brighter, higher sounds go
  with lighter, less saturated visuals; the hue shift is this poster's own. Busier attacks, more
  pieces: Wanke et al. (i-Perception 16(4), 2025), whose listeners agreed on the smoothness,
  continuity, numericity and symmetry of sounds and shapes. Ringing as trails and blur, grains as
  fragments: a practitioner's table in Worthy, "Audiovisual transformation strategies for
  object-based sound installations" (Organised Sound 31(2), 2026,
  doi:10.1017/S1355771825101052). Timing: Heide and Maempel, "Die Wahrnehmung audiovisueller
  Synchronität in elektronischen Medien" (26. Tonmeistertagung, 2010), and Vroomen and Keetels,
  "Perception of intersensory synchrony: a tutorial review" (Attention, Perception, &
  Psychophysics 72(4), 2010): a sound ahead of its picture is caught far sooner than one behind.
  The relations and how they are built follow chapters of A. Knight-Hill (ed.), *Sound and
  Image* (Routledge, 2020), and of M. Gibson, Y. Breuleux, J. Hyde and A. Leishman (eds.),
  *Audio-Visualism* (Routledge, 2026); they report practice and argument, and the way each is
  turned into a rule here is this app's reading. M. Boucher and J. Piché, "Sound/image relations
  in videomusic: a typological proposition" (ch. 2): the relations (together, following the
  shape, holding back, then landing), sections changing on a cut, silence as a relation. B.
  Battey, "Technique and audiovisual counterpoint in the Estuaries series" (ch. 18): levels of
  emphasis (weak sound moves details, strong events the structure), arrivals eased into their
  event, looseness between strong events. D. von Rüdiger, "Rhythm as the intermediary of
  audiovisual fusions" (ch. 5): a sudden stop as a strong visual border, point-like and lasting
  sound. M. Pedersen, B. Burke and R. Alsop, "The spaces between gesture, sound and image" (ch.
  7): a calm ground under the events. E. Audissino, "The function of Mickey-Mousing: a
  re-assessment" (ch. 10): a response attached to every event, and one repeated until it wears.
  T. Reid, "Audiovisual heterophony" (ch. 24): varying the response on repeats. Jung In Jung,
  "Sound - [object] - dance" (ch. 22): letting a sound ring out before the next change. Leyokki,
  "Making a motion score" (ch. 20): the picture keeping the rhythm through a silence. M. Black and
  N. Brook, "A-V, the Art of Audio-Visual Relationship" (*Audio-Visualism* ch. 3): tempo as a
  strong link for beat music, and only for it. J. Hyde, "Technological Progress and Audio-Visual
  Practice" (*Audio-Visualism* ch. 2): suggestions that stay few, visible and editable.
- Typefaces under the SIL Open Font License 1.1: Anton, Archivo Black, DM Serif Display, Major
  Mono Display, Space Grotesk (Fontsource); from Velvetyne and its designers, and Degheest Types;
  Frick, Gap Sans, Gloock. Each with its authors and licence in `THIRD_PARTY_NOTICES.md` and
  `licenses/`.
- opentype.js (MIT, Frederik De Bleser), qrcode-generator (MIT, Kazuhiko Arase), ag-psd (MIT,
  Agamnentzar) with pako (MIT and Zlib, Vitaly Puzrin and Andrei Tuputcyn) and base64-js (MIT,
  Jameson Little). QR Code is a registered trademark of DENSO WAVE.

## License

GPL-3.0-or-later (`LICENSE`), like Palinopsia, whose shaders it carries. Everything that comes from
someone else is in `THIRD_PARTY_NOTICES.md`.
