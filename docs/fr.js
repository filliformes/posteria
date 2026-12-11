/* Posteria in French: the dictionary for src/i18n.js (English -> French). One entry per phrase the interface
 * shows; a word takes the English's case by itself. Palinopsia's shader names and settings are not here: they
 * sit under translate="no" and stay as Palinopsia writes them. French spacing: a no-break space before : ; ? ! */
(() => {
const S = ' '; // no-break space, before the colon in French
I18N.add({
  // top bar
  'Randomize': 'Hasard', 'New layout': 'Nouvelle découpe', 'Variation': 'Variation', 'Undo': 'Annuler', 'Redo': 'Rétablir',
  'Pause': 'Pause', 'Play': 'Lecture', 'Poster preview': "Aperçu de l'affiche", 'Drop an image here': 'Déposez une image ici',
  'Recording': 'Enregistrement',
  // sections
  'Text': 'Texte', 'Middle': 'Centre', 'Background': 'Arrière-plan', 'Picture fills': "Remplissages d'image", 'Format': 'Format',
  'Layout': 'Mise en page', 'Type': 'Typographie', 'Colour': 'Couleur', 'Shapes': 'Formes', 'Frame text': 'Texte du cadre',
  'QR code': 'Code QR', 'Motion': 'Mouvement', 'Finish': 'Finition', 'Export': 'Export', 'Settings': 'Réglages',
  'About and credits': 'À propos et crédits',
  // text
  'Show text': 'Afficher le texte', 'Show the centre text': 'Afficher le texte du centre',
  'The big words cut into the middle of the poster. The title, date and blocks are under Frame text.': "Les grands mots découpés au centre de l'affiche. Le titre, la date et les blocs sont dans Texte du cadre.", 'Main text': 'Texte principal', 'Split': 'Découpe', 'Mixed': 'Mixte', 'Words': 'Mots',
  'Two words': 'Deux mots', 'Letters': 'Lettres', 'Words a line': 'Mots par ligne', 'Auto': 'Auto', 'Capitals': 'Capitales', 'On': 'Oui',
  'Use / or a new line to choose the lines yourself.': 'Utilisez / ou un retour à la ligne pour choisir vous-même les lignes.',
  // middle
  'Picture': 'Image', 'None': 'Aucune', 'Your image': 'Votre image', 'Generated (shader)': 'Générée (shader)',
  'Load image…': 'Charger une image…', 'Replace image…': "Remplacer l'image…", 'Remove': 'Retirer',
  'JPG, PNG, WebP or GIF (first frame). You can also drop it on the poster.': "JPG, PNG, WebP ou GIF (première image). Vous pouvez aussi la déposer sur l'affiche.",
  'Whole': 'Entière', 'Cut into pieces': 'Découpée en morceaux', 'Pieces': 'Morceaux', 'Piece shift': 'Décalage des morceaux',
  'Pieces follow the Layout style: Grid gives rectangles, the others angled cuts.': 'Les morceaux suivent le style de mise en page : Grille donne des rectangles, les autres des coupes en biais.',
  'Area': 'Zone', 'Middle area': 'Zone centrale', 'Whole sheet': 'Toute la feuille', 'Framing': 'Cadrage', 'Fill': 'Remplir', 'Fit inside': 'Contenir',
  'Zoom': 'Zoom', 'Move across': 'Déplacer en largeur', 'Move down': 'Déplacer en hauteur', 'Blend': 'Fusion', 'Normal': 'Normal',
  'Multiply': 'Produit', 'Screen': 'Superposition', 'Overlay': 'Incrustation', 'Difference': 'Différence', 'Luminosity': 'Luminosité',
  'Hard light': 'Lumière crue', 'Opacity': 'Opacité', 'Colours': 'Couleurs', 'Its own colours': 'Ses propres couleurs',
  'Poster palette': "Palette de l'affiche", 'Two colours': 'Deux couleurs', 'Tones': 'Tons', 'Continuous': 'Continu',
  // sources and effects
  'Source': 'Source', 'Dice its settings': 'Ses réglages au hasard', 'Its defaults': 'Ses réglages par défaut', 'Its settings': 'Ses réglages',
  "One of Palinopsia's engines.": 'Un des moteurs de Palinopsia.', 'Click or drag on the poster to draw in it.': "Cliquez ou glissez sur l'affiche pour y dessiner.",
  'It runs by itself.': 'Il tourne tout seul.', 'Effects, applied top to bottom': 'Effets, appliqués de haut en bas',
  '+ Add effect': '+ Ajouter un effet', 'Random effects': 'Effets au hasard', 'Move up': 'Monter', 'Fire': 'Déclencher',
  // background
  'Shows': 'Affichage', 'Only where a fill uses it': "Seulement où un remplissage l'utilise", 'Centre band': 'Bande centrale', 'Band size': 'Taille de la bande',
  // fills
  'Blank cells': 'Cases vides', 'Their own colour': 'Leur propre couleur', 'Background picture': "Image d'arrière-plan", 'Middle picture': 'Image du centre',
  'Blank cells set to Shader (or Mixed) show this picture.': 'Les cases vides réglées sur Shader (ou Mixte) montrent cette image.',
  // format
  'Size': 'Taille', 'Width px': 'Largeur (px)', 'Height px': 'Hauteur (px)',
  'Post 4:5': 'Publication 4:5', 'Square 1:1': 'Carré 1:1', 'Grid 3:4': 'Grille 3:4', 'Story / Reel 9:16': 'Story / Reel 9:16',
  'Event cover': "Couverture d'événement", 'Feed landscape': 'Fil, paysage', 'Page cover': 'Couverture de page', 'Post 16:9': 'Publication 16:9',
  'Header 3:1': 'Bannière 3:1', 'Thumbnail': 'Miniature', 'Channel banner': 'Bannière de chaîne', 'Post 1:1': 'Publication 1:1',
  'Link / landscape': 'Lien / paysage', 'Music': 'Musique', 'Album cover': "Pochette d'album", 'Spotify Canvas 9:16': 'Spotify Canvas 9:16',
  'Print': 'Impression', 'Poster 2:3': 'Affiche 2:3', 'A4, 300 dpi': 'A4, 300 ppp', 'A3, 300 dpi': 'A3, 300 ppp', 'Letter, 300 dpi': 'Lettre US, 300 ppp',
  'Tabloid 11×17, 300 dpi': 'Tabloïd 11×17, 300 ppp', 'Other': 'Autre', 'Custom size': 'Taille personnalisée',
  // layout
  'Style': 'Style', 'Shards (cut cells)': 'Éclats (cases découpées)', 'Grid (modules)': 'Grille (modules)', 'Stack (slanted rows)': 'Pile (rangées inclinées)',
  'Wave': 'Vague', 'Orbit (rings)': 'Orbite (anneaux)', 'Scatter': 'Dispersion', 'Blank fill': 'Remplissage des vides', 'Ink': 'Encre', 'Accent': 'Accent',
  'Hatching': 'Hachures', 'Dots': 'Points', 'Outline': 'Contour', 'Geometric': 'Géométrique', 'Shader': 'Shader', 'Empty': 'Vide', 'Disorder': 'Désordre',
  'Gutter': 'Gouttière', 'Cell outlines': 'Contours des cases', 'Word order': 'Ordre des mots', 'Reading order': 'Ordre de lecture', 'Best fit': 'Meilleur ajustement',
  'Margin': 'Marge',
  // type
  'Typeface': 'Police', 'Upload a font…': 'Importer une police…', 'Same as main text': 'Comme le texte principal', 'Distortion': 'Déformation',
  'Cell padding': 'Retrait dans les cases', 'Tracking': 'Interlettrage', 'Solid': 'Plein', 'Solid + shadow': 'Plein + ombre', 'Outline width': 'Épaisseur du contour',
  'Word colours': 'Couleurs des mots', 'Ink only': 'Encre seule', 'Ink + accent 1': 'Encre + accent 1', 'Ink + both accents': 'Encre + les deux accents',
  // colour
  'Palettes': 'Palettes', 'Ground': 'Fond', 'Accent 1': 'Accent 1', 'Accent 2': 'Accent 2',
  // shapes
  'Off': 'Aucune', 'Discs': 'Disques', 'Rings': 'Anneaux', 'Bars': 'Barres', 'Arcs': 'Arcs', 'Crosses': 'Croix', 'Blobs': 'Taches', 'Stripes': 'Rayures',
  'Halftone field': 'Trame de points', 'Count': 'Nombre', 'Layer': 'Plan', 'Behind text': 'Derrière le texte', 'Over text': 'Devant le texte', 'Text area': 'Zone du texte',
  // frame text and composition
  'Composed (Variation)': 'Composée (Variation)', 'Top and bottom': 'Haut et bas', 'Over the text': 'Par-dessus le texte', 'Side rails': 'Bandes latérales',
  'Leading': 'Interligne', 'Crop marks': 'Traits de coupe', 'Title': 'Titre', 'Subtitle': 'Sous-titre', 'Date': 'Date', 'Time': 'Heure', 'Place': 'Lieu',
  'Block 1': 'Bloc 1', 'Block 2': 'Bloc 2', 'Block 3': 'Bloc 3', 'New variation': 'Nouvelle variation', 'Compose a variation': 'Composer une variation',
  'Masthead': 'En-tête', 'Title at the foot': 'Titre en pied', 'Sidebar': 'Colonne latérale', 'Vertical title': 'Titre vertical', 'Diagonal': 'Diagonale',
  'Centred': 'Au centre',
  // QR
  'Link': 'Lien', 'Caption': 'Légende', 'Spot': 'Emplacement', 'Best place': 'Meilleur endroit', 'Lower right': 'En bas à droite', 'Lower left': 'En bas à gauche',
  'Upper right': 'En haut à droite', 'Upper left': 'En haut à gauche', 'Where I put it': 'Là où je le place',
  'Leave it empty for no code. Check it with your phone before printing.': "Laissez vide pour ne pas avoir de code. Vérifiez-le avec votre téléphone avant d'imprimer.",
  'This link is too long for a QR code.': 'Ce lien est trop long pour un code QR.',
  // motion and finish
  'Animate': 'Animer', 'Loop length': 'Durée de la boucle', 'Cycles a loop': 'Cycles par boucle', 'Shader speed': 'Vitesse des shaders',
  'Layout motion': 'Mouvement de la mise en page', 'Letter wobble': 'Tremblement des lettres', 'Shape drift': 'Dérive des formes', 'Still frame': 'Image fixe',
  'The moment of the loop shown and exported as an image.': 'Le moment de la boucle affiché et exporté en image.', 'Grain': 'Grain', 'Misregistration': 'Défaut de repérage',
  // export
  'Image': 'Image', 'Scale': 'Échelle', 'Export image': "Exporter l'image", 'Video length': 'Durée de la vidéo', 'loop': 'boucle', 'loops': 'boucles',
  'Record video': 'Enregistrer la vidéo', 'This browser cannot record video.': "Ce navigateur ne peut pas enregistrer de vidéo.",
  'The image was too large for this browser.': "L'image était trop grande pour ce navigateur.",
  // settings
  'Save session': 'Enregistrer la session', 'Open session': 'Ouvrir une session', 'Reset everything': 'Tout réinitialiser', 'Tap again to reset': 'Touchez encore pour réinitialiser',
  'A session file holds everything: the settings, your image, the sponsors\' logos, an uploaded font and what you drew in Marbling, Relief and Diffusion. Open it on any device to carry on. This browser also keeps all of it between visits.':
    "Un fichier de session contient tout : les réglages, votre image, les logos des commanditaires, une police importée et ce que vous avez dessiné dans Marbling, Relief et Diffusion. Ouvrez-le sur n'importe quel appareil pour continuer. Ce navigateur garde aussi tout cela d'une visite à l'autre.",
  'Session opened': 'Session ouverte', 'Settings loaded': 'Réglages chargés', 'That file is not a Posteria session.': "Ce fichier n'est pas une session Posteria.",
  'That file is not an image.': "Ce fichier n'est pas une image.", 'Could not read that image.': "Impossible de lire cette image.", 'Not saved': 'Non enregistré',
  'This browser has no WebGL2: shaders and images are off.': "Ce navigateur n'a pas WebGL2 : les shaders et les images sont désactivés.",
  'The fonts could not be read.': 'Les polices sont illisibles.', 'opentype.js did not load.': "opentype.js ne s'est pas chargé.",
  // credits
  'A generative poster maker by Filliformes, free software under the GNU GPL 3.0 or later.': "Un générateur d'affiches de Filliformes, logiciel libre sous licence GNU GPL 3.0 ou ultérieure.",
  "The background and middle shaders and effects, and the twenty blend modes, are Palinopsia's (Filliformes, GPL-3.0-or-later), run by the same ISF runtime, interactive-shader-format (ISC, Michael Feldstein). Code inside them that came from others: David Hoskins' Hash without Sine, Inigo Quilez's gradient noise, Voronoi border and heart distance, Morten S. Mikkelsen's hex tiling, and the feature set of VIDVOX's VHS Glitch (all MIT). The full list is THIRD_PARTY_NOTICES.md in the source.":
    "Les shaders et effets de l'arrière-plan et du centre, ainsi que les vingt modes de fusion, sont ceux de Palinopsia (Filliformes, GPL-3.0 ou ultérieure), exécutés par le même moteur ISF, interactive-shader-format (ISC, Michael Feldstein). Le code venu d'autres personnes qu'ils contiennent : Hash without Sine de David Hoskins, le bruit de gradient, la bordure de Voronoï et la distance au cœur d'Inigo Quilez, le pavage hexagonal de Morten S. Mikkelsen, et les fonctions du VHS Glitch de VIDVOX (tous sous MIT). La liste complète est dans THIRD_PARTY_NOTICES.md, dans le code source.",
  "Seven of Palinopsia's native engines (Model, Relief, Fur, Lattice, Automata, Marbling, Diffusion) are bundled from its own code. QR codes: qrcode-generator by Kazuhiko Arase (MIT); layered PSD files: ag-psd by Agamnentzar (MIT), with pako (MIT and Zlib, Vitaly Puzrin and Andrei Tuputcyn) and base64-js (MIT, Jameson Little); QR Code is a registered trademark of DENSO WAVE.":
    "Sept moteurs natifs de Palinopsia (Model, Relief, Fur, Lattice, Automata, Marbling, Diffusion) sont repris de son propre code. Codes QR : qrcode-generator de Kazuhiko Arase (MIT) ; fichiers PSD à calques : ag-psd d'Agamnentzar (MIT), avec pako (MIT et Zlib, Vitaly Puzrin et Andrei Tuputcyn) et base64-js (MIT, Jameson Little) ; QR Code est une marque déposée de DENSO WAVE.",
  'The idea of cutting the sheet into cells that each hold one warped word comes from FRACTURED by Mark Do (markdo27.github.io). None of its code is used here.':
    "L'idée de découper la feuille en cases qui portent chacune un mot déformé vient de FRACTURED de Mark Do (markdo27.github.io). Aucun de son code n'est utilisé ici.",
  "Fonts, all under the SIL Open Font License 1.1: Anton, Archivo Black, DM Serif Display, Major Mono Display, Space Grotesk (via Fontsource); from Velvetyne and its designers, Le Murmure, Basteleur, Ouroboros, Trickster, Kaeru Kaeru, Mourier, Facade, VG5000, jgs, Avara, Cantique, Gulax, BackOut, Sporting Grotesque, Mess, Flor de Ruina, Pilowlava, Solide Mirage, Terminal Grotesque, CirrusCumulus, and from Degheest Types Basalte, FT88 Gothique, Louise; and Frick (Dennis Grauel), Gap Sans (interstices), Gloock (Duarte Pinto). Authors and licences: THIRD_PARTY_NOTICES.md. Glyph outlines read with opentype.js (MIT, Frederik De Bleser).":
    "Polices, toutes sous SIL Open Font License 1.1 : Anton, Archivo Black, DM Serif Display, Major Mono Display, Space Grotesk (via Fontsource) ; de Velvetyne et de ses dessinateur·rice·s, Le Murmure, Basteleur, Ouroboros, Trickster, Kaeru Kaeru, Mourier, Facade, VG5000, jgs, Avara, Cantique, Gulax, BackOut, Sporting Grotesque, Mess, Flor de Ruina, Pilowlava, Solide Mirage, Terminal Grotesque, CirrusCumulus, et des Degheest Types Basalte, FT88 Gothique, Louise ; et Frick (Dennis Grauel), Gap Sans (interstices), Gloock (Duarte Pinto). Auteur·rice·s et licences : THIRD_PARTY_NOTICES.md. Contours des glyphes lus avec opentype.js (MIT, Frederik De Bleser).",
  'Platform sizes are the ones Meta, X, Google, LinkedIn, Spotify and Bandcamp recommended in 2025-26. They change: check before printing or posting.':
    "Les tailles des plateformes sont celles que Meta, X, Google, LinkedIn, Spotify et Bandcamp recommandaient en 2025-26. Elles changent : vérifiez avant d'imprimer ou de publier.",
  // shader groups (the menus' headings)
  'Posteria': 'Posteria', 'engines': 'moteurs', 'Generators': 'Générateurs', 'Effects': 'Effets', 'Generator': 'Générateur', 'Noise': 'Bruit', 'Glitch': 'Glitch',
  'Geometry': 'Géométrie', 'Painterly': 'Pictural', 'Space': 'Espace', 'Particles': 'Particules', 'Analog': 'Analogique', 'Scan': 'Balayage', 'Organic': 'Organique',
  'Feedback': 'Rétroaction', 'Texture': 'Texture', 'Color': 'Couleur', 'Distort': 'Déformation', 'Stylize': 'Stylisation', 'Utility': 'Utilitaire', 'Glass': 'Verre',
  'Weather': 'Météo', 'Codec': 'Codec', 'Film': 'Film', 'Blur': 'Flou', 'Cameraless': 'Sans caméra', 'Master': 'Master', 'Optical': 'Optique', 'Stereo': 'Stéréo',
  'Frame Store': "Mémoire d'image", 'Key': 'Incrustation'
});
// phrases with a value in them
const tail = (m, f) => m;
I18N.add({
  'Poster from my image': "Affiche d'après mon image", 'No colours could be read from this image.': "Aucune couleur n'a pu être lue dans cette image.",
  'Reads the colours, the shapes and any lettering in your image, and builds a new version of the poster from them. Each press gives another one; Undo goes back.':
    "Lit les couleurs, les formes et le lettrage éventuel de votre image, et en tire une nouvelle version de l'affiche. Chaque clic en donne une autre ; Annuler revient en arrière."
});
I18N.rule(/^From your image: (\d+) colours?, (round|straight|diagonal|textured|mixed) shapes, (lettering found|no lettering found) \((.+)\)\.$/, m =>
  "D'après votre image" + S + ': ' + m[1] + (m[1] === '1' ? ' couleur, formes ' : ' couleurs, formes ') + {round: 'rondes', straight: 'droites', diagonal: 'diagonales', textured: 'texturées', mixed: 'mélangées'}[m[2]] + ', '
  + (m[3] === 'lettering found' ? 'lettrage trouvé' : 'aucun lettrage trouvé') + ' (' + m[4] + ').');
I18N.rule(/^Image loaded: (.+)$/, m => 'Image chargée' + S + ': ' + m[1]);
I18N.rule(/^Font loaded: (.+)$/, m => 'Police chargée' + S + ': ' + m[1]);
I18N.rule(/^Could not read that font\.\s*(.*)$/, m => 'Impossible de lire cette police.' + (m[1] ? ' ' + m[1] : ''));
I18N.rule(/^Saved (?!as JPG)(.+)$/, m => 'Enregistré' + S + ': ' + m[1]);
I18N.rule(/^Could not save: (.+)$/, m => "Impossible d'enregistrer" + S + ': ' + m[1]);
I18N.rule(/^A shader could not run here \((.+)\)\.$/, m => "Un shader n'a pas pu s'exécuter ici (" + m[1] + ').');
I18N.rule(/^Something failed while drawing: (.+)$/, m => 'Un problème est survenu pendant le dessin' + S + ': ' + m[1]);
I18N.rule(/^The export failed: (.+)$/, m => "L'export a échoué" + S + ': ' + m[1]);
I18N.rule(/^The recording stopped: (.+)$/, m => "L'enregistrement s'est arrêté" + S + ': ' + m[1]);
I18N.rule(/^Scaled down to (\d+) × (\d+) px, the most this browser takes\.$/, m => 'Réduite à ' + m[1] + ' × ' + m[2] + ' px, le maximum pour ce navigateur.');
I18N.rule(/^On the poster: (.+)$/, m => "Sur l'affiche" + S + ': ' + m[1]);
I18N.rule(/^(.+)\. Kept in this browser and in saved sessions\.$/, m => m[1] + '. Gardée dans ce navigateur et dans les sessions enregistrées.');
I18N.rule(/^One of Palinopsia's engines\. (.+)$/, (m, tr) => 'Un des moteurs de Palinopsia. ' + tr(m[1]));
I18N.rule(/^(\d+) (loops?)$/, m => m[1] + (m[1] === '1' ? ' boucle' : ' boucles'));
I18N.rule(/^Composition: (.+), (\d+) columns$/, (m, tr) => 'Composition' + S + ': ' + tr(m[1]) + ', ' + m[2] + ' colonnes');
I18N.rule(/^(.+), (\d+) columns, type scale ([\d.]+)(, mirrored)?\. Or press V\.$/, (m, tr) =>
  tr(m[1]) + ', ' + m[2] + ' colonnes, échelle typographique ' + m[3].replace('.', ',') + (m[4] ? ', en miroir' : '') + '. Ou appuyez sur V.');
I18N.rule(/^Records the loop \(or several\) in real time as (MP4|WebM)\. Type, shapes and grain loop seamlessly; most shaders run on their own clock and do not\. Large print sizes are scaled to 1920 px on the long side\.( The sound's excerpt is in the file, and the poster follows it frame by frame\.)?( Instagram wants MP4: Safari and recent Chrome record it\.)?$/, m =>
  'Enregistre la boucle (ou plusieurs) en temps réel, en ' + m[1] + '. Le texte, les formes et le grain bouclent sans raccord ; la plupart des shaders suivent leur propre horloge et ne bouclent pas. Les grands formats d\'impression sont ramenés à 1920 px sur le grand côté.'
  + (m[2] ? " L'extrait du son est dans le fichier, et l'affiche le suit image par image." : '')
  + (m[3] ? ' Instagram demande du MP4' + S + ': Safari et les versions récentes de Chrome en enregistrent.' : ''));
// the format's badge under the poster: "Instagram Post 4:5, 1080 × 1350 px"
I18N.rule(/^(Instagram|Facebook|X|YouTube|LinkedIn|Music|Bandcamp|Print|Other) (.+), (\d+) × (\d+) px$/, (m, tr) => tr(m[1]) + ' ' + tr(m[2]) + ', ' + m[3] + ' × ' + m[4] + ' px');
I18N.rule(/^(\d+) × (\d+) px$/, m => m[0]);
// a format in the menu: "Post 4:5  1080×1350"
I18N.rule(/^(.+?)  (\d+×\d+)$/, (m, tr) => tr(m[1]) + '  ' + m[2]);
// a source group: "Palinopsia: Organic"
I18N.rule(/^Palinopsia: (.+)$/, (m, tr) => 'Palinopsia' + S + ': ' + tr(m[1]));

// elements, blend modes, sponsors, the panel's width
I18N.add({
  'Elements': 'Éléments', 'Date, time, place': 'Date, heure, lieu', 'Sponsors': 'Commanditaires',
  'Everything is locked to start with. An unlocked element is outlined on the poster: drag it there. A double click puts it back.':
    "Tout est verrouillé au départ. Un élément déverrouillé est encadré sur l'affiche : faites-le glisser. Un double clic le remet en place.",
  'Nothing to move yet: write a title, a date or a block under Frame text.': 'Rien à déplacer pour le moment : écrivez un titre, une date ou un bloc dans Texte du cadre.',
  'Unlocked: lock it': 'Déverrouillé : le verrouiller', 'Locked: unlock it': 'Verrouillé : le déverrouiller', 'Put it back': 'Le remettre en place',
  'Unlock all': 'Tout déverrouiller', 'Lock all': 'Tout verrouiller', 'Put all back': 'Tout remettre en place', 'Reset its look': 'Rétablir son apparence',
  'Depth': 'Profondeur', 'Extrusion': 'Extrusion', 'Long shadow': 'Ombre portée longue', 'Long shadow, fading': 'Ombre longue, en fondu', 'Length': 'Longueur',
  'Direction': 'Direction', 'Its colour': 'Sa couleur', 'Shade': 'Nuance', 'Turn': 'Pivoter', 'Tilt': 'Basculer', 'Bevel': 'Biseau', 'Light from': 'Lumière depuis',
  '50 add: at 50% the words are added at full; at 100% they cover what is under them.': 'Addition 50 : à 50 % les mots s\'ajoutent pleinement ; à 100 % ils couvrent ce qui est dessous.',
  '50 add': 'Addition 50', 'Add': 'Addition', 'Subtract': 'Soustraction', 'Soft light': 'Lumière tamisée', 'Darken': 'Obscurcir', 'Lighten': 'Éclaircir',
  'Exclusion': 'Exclusion', 'Colour dodge': 'Densité couleur −', 'Colour burn': 'Densité couleur +', 'Wrap': 'Débordement', 'Weave': 'Tissage',
  'Luma key': 'Clé de luminance', 'Consume': 'Dévorer', 'Lighter colour': 'Couleur plus claire',
  'This browser cannot draw that blend mode: Normal is used instead.': 'Ce navigateur ne peut pas dessiner ce mode de fusion : Normal le remplace.',
  'To place it yourself, unlock it under Elements and drag it on the poster.': "Pour le placer vous-même, déverrouillez-le dans Éléments et faites-le glisser sur l'affiche.",
  'Sponsors line': 'Ligne des commanditaires', 'Logo size': 'Taille des logos', 'Logo colour': 'Couleur des logos', 'Their own colours': 'Leurs propres couleurs',
  'Alignment': 'Alignement', 'Spread across': 'Répartis', 'Left': 'À gauche', 'Right': 'À droite',
  'One colour works best with transparent PNG or SVG logos; on an opaque picture, its dark parts take the colour.':
    'Une seule couleur fonctionne mieux avec des logos PNG transparents ou SVG ; sur une image opaque, ce sont ses parties sombres qui prennent la couleur.',
  '+ Add a sponsor': '+ Ajouter un commanditaire', 'Logo…': 'Logo…', 'Replace the logo': 'Remplacer le logo', 'Add a logo': 'Ajouter un logo',
  'Line under it (optional)': 'Ligne en dessous (facultatif)', 'Ten sponsors, the most the line holds.': 'Dix commanditaires, le maximum que la ligne accueille.',
  'Up to ten. PNG with a transparent background, SVG, JPG or WebP. They line up along the foot of the poster.':
    "Jusqu'à dix. PNG à fond transparent, SVG, JPG ou WebP. Ils s'alignent au pied de l'affiche.",
  'Could not read that logo.': 'Impossible de lire ce logo.', 'Panel width': 'Largeur du panneau',
  "Drag to change the panel's width; double click: back to the usual width": 'Glisser pour changer la largeur du panneau ; double clic : largeur habituelle'
});
I18N.add({'Palette from my image': "Palette d'après mon image",
  'Samples the colours of the loaded image: a ground, an ink that stays readable on it, two accents. Each press arranges them differently; Undo goes back.':
    "Échantillonne les couleurs de l'image importée : un fond, une encre qui y reste lisible, deux accents. Chaque clic les arrange autrement ; Annuler revient en arrière."});
I18N.rule(/^Palette from your image: (\d+) colours?\. Press again for another arrangement\.$/, m => "Palette d'après votre image" + S + ': ' + m[1] + (m[1] === '1' ? ' couleur' : ' couleurs') + '. Cliquez encore pour un autre arrangement.');
I18N.add({'All the effects are on: click to turn them all off': 'Tous les effets sont actifs : cliquer pour tous les couper',
  'All the effects are off: click to turn them all on': 'Tous les effets sont coupés : cliquer pour tous les activer',
  'Off: click to turn it on': 'Coupé : cliquer pour l\'activer', 'On: click to turn it off': 'Actif : cliquer pour le couper'});
I18N.rule(/^(\d+) of (\d+) effects on: click to turn them all on$/, m => m[1] + ' effets actifs sur ' + m[2] + S + ': cliquer pour tous les activer');
I18N.add({'The centre text is hidden (Text, Show the centre text): these layers work on its letters, so nothing shows for now.': "Le texte du centre est masqué (Texte, Afficher le texte du centre) : ces calques travaillent ses lettres, rien ne se voit donc pour l'instant."});
I18N.add({'Everything is locked to start with. An unlocked element is outlined on the poster: drag it there; it snaps to the margins, the centre and the other elements (hold Alt to move it freely). A double click puts it back.':
  "Tout est verrouillé au départ. Un élément déverrouillé est encadré sur l'affiche : faites-le glisser ; il s'aimante aux marges, au centre et aux autres éléments (Alt enfoncée pour le déplacer librement). Un double clic le remet en place."});
I18N.add({'Zoom out (Ctrl −)': 'Dézoomer (Ctrl −)', 'Zoom in (Ctrl +)': 'Zoomer (Ctrl +)', 'Zoom out': 'Dézoomer', 'Zoom in': 'Zoomer', 'Fit': 'Ajuster',
  'Whole poster (Ctrl 0)': 'Toute l\'affiche (Ctrl 0)', 'Actual pixels (Ctrl 1)': 'Pixels réels (Ctrl 1)', 'Navigator: drag to move around the poster': "Navigateur : glisser pour se déplacer dans l'affiche"});
I18N.add({'Words': 'Mots', 'Look': 'Apparence', 'Pictures': 'Images', 'Extras': 'Ajouts', 'Output': 'Sortie', 'More': 'Autres', 'Sections': 'Sections',
  'Undo (Ctrl+Z)': 'Annuler (Ctrl+Z)', 'Redo (Ctrl+Shift+Z)': 'Rétablir (Ctrl+Maj+Z)',
  'The big words in the middle': 'Les grands mots du centre', 'Title, date, place and blocks': 'Titre, date, lieu et blocs', 'Typefaces and how the letters sit': 'Polices et tenue des lettres',
  'Move blocks, blend and depth': 'Déplacer les blocs, fusion et profondeur', 'Palettes and the four colours': 'Palettes et les quatre couleurs', 'How the centre text is cut': 'Découpe du texte du centre',
  'Discs, bars, stripes and more': 'Disques, barres, rayures et plus', 'Melt, grain, pixels, growth': 'Fonte, grain, pixels, croissance', 'Grain and misregistration': "Grain et décalage d'impression",
  'Your image or a shader in the centre': 'Votre image ou un shader au centre', 'A shader behind everything': 'Un shader derrière tout', 'Pictures inside letters, cells and shapes': 'Des images dans les lettres, les cases et les formes',
  'A link as a code': 'Un lien en code', 'Logos along the foot': "Des logos au pied de l'affiche", 'Animation and its loop': 'Animation et boucle', 'Size for print or social media': "Taille pour l'impression ou les réseaux",
  'Image or video': 'Image ou vidéo', 'Image, layers or video': 'Image, calques ou vidéo', 'Your mark: small, at the centre or as a texture': 'Votre marque : petite, au centre ou en texture', 'A border and dividers drawn on the poster': "Une bordure et des séparateurs tracés sur l'affiche", 'Save and open sessions': 'Enregistrer et ouvrir des sessions'});
I18N.add({'Show or hide the navigator': 'Afficher ou masquer le navigateur'});
I18N.add({'Kind': 'Sorte', 'Film': 'Film', 'Colour noise': 'Bruit coloré', 'Riso': 'Riso', 'Paper': 'Papier', 'Photocopy': 'Photocopie', 'Dust and hairs': 'Poussières et cheveux',
  'Grain size': 'Taille du grain', 'Roughness': 'Rugosité', 'Grain moves': 'Grain animé',
  'As in a print where the colours did not line up: a copy of the centre letters in Accent 2, slightly off, under the ink.': "Comme une impression où les couleurs ne tombent pas juste : une copie des lettres du centre en Accent 2, un peu décalée, sous l'encre."});
I18N.add({'Also on the title': 'Aussi sur le titre'});
I18N.add({'Init': 'Init', 'Sure?': 'Sûr·e ?', 'Start again from the basic poster': "Repartir de l'affiche de base",
  'Back to the basic poster. Undo brings the settings back.': "Retour à l'affiche de base. Annuler ramène les réglages."});
I18N.add({'Subtitle size': 'Taille du sous-titre'});
I18N.add({'Session name': 'Nom de la session', 'Optional': 'Facultatif'});
I18N.add({'PSD with layers': 'PSD avec calques', 'SVG with vectors': 'SVG vectoriel', 'Making the PSD…': 'Création du PSD…', 'Making the SVG…': 'Création du SVG…',
  'The PSD writer could not be loaded.': "Le module PSD n'a pas pu être chargé.",
  'PSD: each part on its own layer (Photoshop), at the size above. SVG: words, shapes and outlines as vectors, pictures and grain inside it (Illustrator).':
    'PSD : chaque partie sur son propre calque (Photoshop), à la taille ci-dessus. SVG : mots, formes et contours en vectoriel, images et grain intégrés (Illustrator).'});
I18N.rule(/^The (PSD|SVG) export failed: (.+)$/, m => "L'export " + m[1] + ' a échoué' + S + ': ' + m[2]);
I18N.add({'Randomize this section': 'Cette section au hasard', "This section's defaults": 'Les réglages par défaut de cette section'});
I18N.rule(/^(.+): back to its defaults\.$/, (m, tr) => tr(m[1]) + S + ': réglages par défaut.');
I18N.add({'Caption place': 'Place de la légende', 'Under, on the side of the code': 'Dessous, du côté du code', 'Under, centred': 'Dessous, centrée', 'Under, left': 'Dessous, à gauche',
  'Under, right': 'Dessous, à droite', 'Over, centred': 'Dessus, centrée', 'Over, left': 'Dessus, à gauche', 'Over, right': 'Dessus, à droite', 'Left of the code': 'À gauche du code', 'Right of the code': 'À droite du code',
  'Tracking: here every cell holds one letter (Text, Split: Letters), so there is no spacing to set. The frame text has its own, under Frame text.':
    "Interlettrage : ici chaque case contient une seule lettre (Texte, Découpe : Lettres), il n'y a donc pas d'espacement à régler. Le texte du cadre a le sien, dans Texte du cadre."});
I18N.add({'Sans': 'Linéales', 'Serif': 'Empattements', 'Display': 'Titrage', 'Pixel and mono': 'Pixel et chasse fixe', 'Script': 'Scriptes', 'Experimental': 'Expérimentales', 'Your own': 'Les vôtres',
  'Randomize the whole background': "Tout l'arrière-plan au hasard", 'Randomize the whole middle': 'Tout le centre au hasard', 'Title size': 'Taille du titre',
  'The title alone. Above 100% it may break onto more lines; it never runs past the margins.': 'Le titre seul. Au-delà de 100 % il peut passer sur plus de lignes ; il ne dépasse jamais les marges.'});
I18N.rule(/^⚄  (.+)$/, (m, tr) => '⚄  ' + tr(m[1]));
I18N.rule(/^Could not read the typeface (.+)\.$/, m => 'Impossible de lire la police ' + m[1] + '.');
I18N.add({'Code size': 'Taille du code', 'Caption size': 'Taille de la légende', 'Address': 'Adresse', 'Living letters': 'Lettres vivantes', 'Layers, applied top to bottom': 'Calques, appliqués de haut en bas',
  "The letters of the main text, reworked by a stack of algorithmic layers, after Ivan Murit's LivingPath. Reaction-diffusion and phase separation grow for a few seconds.":
    "Les lettres du texte principal, retravaillées par une pile de calques algorithmiques, d'après LivingPath d'Ivan Murit. La réaction-diffusion et la séparation de phases poussent pendant quelques secondes.",
  'All the layers are on: click to turn them all off': 'Tous les calques sont actifs : cliquer pour tous les couper', 'All the layers are off: click to turn them all on': 'Tous les calques sont coupés : cliquer pour tous les activer',
  '+ Add a layer': '+ Ajouter un calque', 'Remove all': 'Tout retirer', 'Melt (blur)': 'Fonte (flou)', 'Grain (noise)': 'Grain (bruit)', 'Pixels': 'Pixels', 'Quality loss': 'Perte de qualité',
  'Weight (dilate, erode)': 'Graisse (dilater, éroder)', 'Facets (polygonize)': 'Facettes (polygoniser)', 'Reaction-diffusion': 'Réaction-diffusion', 'Phase separation (Cahn-Hilliard)': 'Séparation de phases (Cahn-Hilliard)',
  'Threshold': 'Seuil', 'Affects the border': 'Touche le contour', 'Noise size': 'Taille du bruit', 'Amount': 'Quantité', 'Shape unity': 'Unité de forme', 'Pixel size': 'Taille des pixels',
  'Across': 'En largeur', 'Down': 'En hauteur', 'Resolution': 'Résolution', 'Sharpen': 'Netteté', 'Smooth': 'Lissé', 'Thinner / bolder': 'Plus maigre / plus gras', 'Facet size': 'Taille des facettes',
  'Scale': 'Échelle', 'Growing time': 'Temps de croissance', 'Feed inside': 'Apport dedans', 'Feed outside': 'Apport dehors', 'Kill inside': 'Retrait dedans', 'Kill outside': 'Retrait dehors',
  'Invert': 'Inverser', 'Recomposition': 'Recomposition', 'Depth': 'Profondeur', 'Noise': 'Bruit'});
I18N.rule(/^(\d+) of (\d+) layers on: click to turn them all on$/, m => m[1] + ' calques actifs sur ' + m[2] + S + ': cliquer pour tous les activer');
I18N.rule(/^Layer (\d+)$/, m => 'Calque ' + m[1]);
I18N.add({"Living letters follow Ivan Murit's LivingPath (GPL-3.0, github.com/ivangrozny/LivingPath): its layers and their parameters, rewritten here for WebGL2.":
  "Les lettres vivantes suivent LivingPath d'Ivan Murit (GPL-3.0, github.com/ivangrozny/LivingPath) : ses calques et leurs paramètres, réécrits ici pour WebGL2."});
I18N.rule(/^Line under the logo (\d+)$/, m => 'Ligne sous le logo ' + m[1]);
})();
(() => { // the later additions, with their own no-break space
const S = ' '; // no-break space, before the colon in French
I18N.add({"The session's image could not be read: the rest is opened.": "L'image de la session n'a pas pu être lue : le reste est ouvert.",
  'Part of the panel could not be built: Init brings the basic poster back.': "Une partie du panneau n'a pas pu être construite : Init ramène l'affiche de base.",
  'Framing': 'Cadrage', 'Continuous': 'Continu'});
I18N.rule(/^This browser wrote (\w+) instead\.$/, m => 'Ce navigateur a écrit du ' + m[1] + ' à la place.');
I18N.add({'SVG text': 'Texte SVG', 'Editable': 'Modifiable', 'Outlined': 'Vectorisé',
  'PSD: each part on its own layer (Photoshop), at the size above. SVG: shapes and outlines as vectors, pictures and grain inside it (Illustrator). Editable: the title, facts, blocks and captions stay text, set in the frame typeface (install it to edit in Illustrator; the file carries it for browsers). Words with depth, a tilt, a bevel or living letters, and the centre text, stay drawn. Outlines: every letter drawn as a shape, the same everywhere.':
    "PSD : chaque partie sur son propre calque (Photoshop), à la taille ci-dessus. SVG : formes et contours en vectoriel, images et grain inclus (Illustrator). Modifiable : le titre, les infos, les blocs et les légendes restent du texte, dans la police du texte de cadre (installez-la pour modifier dans Illustrator ; le fichier la contient pour les navigateurs). Les mots avec profondeur, inclinaison, biseau ou lettres vivantes, et le texte central, restent dessinés. Vectorisé : chaque lettre dessinée comme une forme, identique partout."});
I18N.add({'Custom header': 'En-tête personnalisé', 'Album art': "Pochette d'album", 'Background (sides)': 'Arrière-plan (côtés)'});
I18N.rule(/^Saved as JPG to stay under ([\d.]+) MB\.$/, m => 'Enregistré en JPG pour rester sous ' + m[1] + ' Mo.');
I18N.rule(/^Still over ([\d.]+) MB: try 1 × or less grain\.$/, m => 'Encore au-dessus de ' + m[1] + ' Mo : essayez 1 × ou moins de grain.');
I18N.rule(/^(\w+) is not taken there: saved as PNG\.$/, m => m[1] + " n'est pas accepté : enregistré en PNG.");
I18N.rule(/^Kept at (\d+) × (\d+) px, the size the site asks for\.$/, m => 'Gardé à ' + m[1] + ' × ' + m[2] + ' px, la taille demandée par le site.');
I18N.add({'Past 1 (100 %), the grain is laid a second time: for a heavily printed look.': 'Au-delà de 1 (100 %), le grain est posé une seconde fois : pour un aspect très imprimé.'});
I18N.add({'Logo': 'Logo', 'Load a logo…': 'Charger un logo…', 'Replace the logo': 'Remplacer le logo',
  "Your own mark (not a sponsor's). SVG, or PNG with a transparent background, works best. It can be a small mark, the centre of the poster, a texture, or all three.": "Votre propre marque (pas celle d'un commanditaire). Le SVG, ou un PNG à fond transparent, fonctionne le mieux. Elle peut être une petite marque, le centre de l'affiche, une texture, ou les trois.",
  'No shape could be read in it (fully transparent or blank).': "Aucune forme n'a pu y être lue (entièrement transparent ou vide).",
  'Mark on the poster': "Marque sur l'affiche", 'Small, in a free corner or beside the title. To move it by hand, unlock it under Elements.': 'Petite, dans un coin libre ou à côté du titre. Pour la déplacer à la main, déverrouillez-la dans Éléments.',
  'Best corner': 'Meilleur coin', 'Before the title': 'Avant le titre', 'After the title': 'Après le titre', 'Its own colours': 'Ses propres couleurs',
  'At the centre': 'Au centre', 'Instead of the text': 'À la place du texte', 'With the text': 'Avec le texte',
  'Then it is one of the big shapes: cut into the cells, filled (Picture fills), worked by the Living letters, coloured like the letters.': "C'est alors l'une des grandes formes : découpée dans les cellules, remplie (Remplissages d'image), travaillée par les Lettres vivantes, colorée comme les lettres.",
  'Texture': 'Texture', 'Watermark': 'Filigrane', 'Pattern': 'Motif', 'Texture size': 'Taille de la texture', 'Texture opacity': 'Opacité de la texture', 'Texture angle': 'Angle de la texture', 'Texture colour': 'Couleur de la texture', 'Logo texture': 'Texture du logo',
  'Outlines': 'Contours', 'Border': 'Bordure', 'Single': 'Simple', 'Double': 'Double', 'Thick and thin': 'Épais et fin', 'Thickness': 'Épaisseur', 'From the edge': 'Depuis le bord',
  'A share of the margin. The words and pictures always stay inside the line.': "Une part de la marge. Les mots et les images restent toujours à l'intérieur de la ligne.",
  'Sides': 'Côtés', 'All four': 'Les quatre', 'Top and bottom': 'Haut et bas', 'Left and right': 'Gauche et droite', 'Top': 'Haut', 'Bottom': 'Bas',
  'Corners': 'Coins', 'Square': 'Carrés', 'Round': 'Arrondis', 'Cut': 'Coupés', 'Dividers': 'Séparateurs', 'Under the title': 'Sous le titre', 'Over the foot': 'Au-dessus du pied', 'Both': 'Les deux',
  'Lines between the frame text and the middle.': 'Des lignes entre le texte de cadre et le centre.'});
I18N.add({'No': 'Non', 'Side by side': 'Côte à côte'});
I18N.rule(/^Not in this typeface, so left out: (.+)\. Another typeface may have them\.$/, m => 'Absent de cette police, donc omis' + S + ': ' + m[1] + '. Une autre police les a peut-être.');
I18N.add({'Lines': 'Lignes', 'Frames': 'Cadres', 'Objects': 'Objets', 'Dashed': 'Tirets', 'Dotted': 'Pointillé', 'Drawn by hand': 'Dessiné à la main', 'Neon tube': 'Tube néon',
  'Gilded, carved': 'Doré, sculpté', 'Art deco': 'Art déco', 'Greek key': 'Grecque', 'Scalloped': 'Festonné', 'Rickrack': 'Croquet', 'Chequered': 'Damier', 'Hazard stripes': 'Rayures de danger', 'Marquee lights': 'Ampoules de cinéma',
  'Film strip': 'Pellicule', 'Old film': 'Vieux film', 'Instant photo': 'Photo instantanée', 'Postage stamp': 'Timbre-poste', 'Ticket': 'Billet', 'Torn paper': 'Papier déchiré', 'Taped corners': 'Coins scotchés', 'Comic sticker': 'Autocollant BD', 'Viewfinder': 'Viseur',
  'Gold': 'Or', 'Silver': 'Argent', 'Wood': 'Bois', 'Second colour': 'Seconde couleur',
  'Lines, frames and objects. Thickness scales them; the words always stay inside.': "Lignes, cadres et objets. L'épaisseur les met à l'échelle ; les mots restent toujours à l'intérieur.",
  "Details: bulbs, neon, sprockets' numbers, stripes, stars, tape, the corner rosettes.": 'Les détails : ampoules, néon, numéros de la pellicule, rayures, étoiles, ruban, rosaces des coins.'});
I18N.add({'Borders, frames and dividers': 'Bordures, cadres et séparateurs'});
I18N.add({'Block 4': 'Bloc 4', 'Block 5': 'Bloc 5', 'Block 6': 'Bloc 6', '+ Add a block': '+ Ajouter un bloc', 'Remove this block': 'Retirer ce bloc',
  'Blocks 4 to 6 sit under blocks 1 to 3, in the same columns.': 'Les blocs 4 à 6 se placent sous les blocs 1 à 3, dans les mêmes colonnes.',
  'Each block is a few lines at the foot (or where the composition puts it). Up to six.': "Chaque bloc est quelques lignes au pied (ou là où la composition le place). Jusqu'à six."});
I18N.rule(/^Remove block (\d)$/, m => 'Retirer le bloc ' + m[1]);
I18N.add({'Sound': 'Son', 'Audioreactive': 'Audioréactif', 'A sound file and its excerpt, played in the video': 'Un fichier son et son extrait, joué dans la vidéo', 'The poster following the sound': "L'affiche qui suit le son",
  'Load a sound…': 'Charger un son…', 'Remove the sound': 'Retirer le son', 'Start (s)': 'Début (s)', 'End (s)': 'Fin (s)', "Waveform: drag the excerpt's ends": "Forme d'onde : faites glisser les bouts de l'extrait",
  'MP3, WAV, OGG, M4A or FLAC (what this browser can read), or drop it on the poster. The excerpt you choose becomes the video: its length and its loop, with the sound in the file.': "MP3, WAV, OGG, M4A ou FLAC (ce que ce navigateur sait lire), ou déposez-le sur l'affiche. L'extrait choisi devient la vidéo : sa durée et sa boucle, avec le son dans le fichier.",
  'Listen while it plays': "Écouter pendant l'animation", 'Volume': 'Volume', 'For listening here only: the video gets the sound at its own level.': "Pour l'écoute ici seulement : la vidéo reçoit le son à son propre niveau.",
  'Make audioreactive': 'Rendre audioréactif', 'The poster follows the sound: the same moment of the sound gives the same picture in the preview and in the exports. Trails need motion: a still image has none.': "L'affiche suit le son : un même moment du son donne la même image dans l'aperçu et dans les exports. Les traînées demandent du mouvement : une image fixe n'en a pas.",
  'Load a sound in the Sound section first.': "Chargez d'abord un son dans la section Son.", 'Who leads': 'Qui mène', 'The sound': 'Le son', 'The image': "L'image",
  'The sound: the image follows closely and strongly. The image: its own motion stays first, the sound only nudges it, slower.': "Le son : l'image le suit de près et fortement. L'image : son propre mouvement reste premier, le son ne fait que l'infléchir, plus lentement.",
  'Smoothing': 'Lissage', 'How slowly a reaction lets go: low for sharp hits, high for slow swells.': 'La lenteur avec laquelle une réaction se relâche : bas pour des coups nets, haut pour de lentes houles.',
  'Under it, a measure counts as silence: raise it to keep the quiet parts still.': 'En dessous, une mesure compte comme du silence : montez-le pour garder immobiles les passages calmes.',
  'Timbre': 'Timbre', "A brighter sound lights the accents and shifts their hue, noise adds grain and wobble, a rough sound pulls the colours apart (misregistration), a wide spectrum spreads the shapes. These pairings are this poster's conventions.": "Un son plus brillant éclaire les accents et décale leur teinte, le bruit ajoute du grain et du tremblement, un son rugueux décale les couleurs (repérage), un spectre large disperse les formes. Ces correspondances sont des conventions de cette affiche.",
  'Gestures': 'Gestes', 'Attacks jolt the layout and the letters, the stronger the bigger; busy passages make it stutter and break apart, held sounds swell the picture. The motion also moves forward with the energy of the sound, and the loop still closes.': "Les attaques secouent la mise en page et les lettres, d'autant plus qu'elles sont fortes ; les passages denses la font bégayer et se disloquer, les sons tenus font gonfler l'image. Le mouvement avance aussi avec l'énergie du son, et la boucle se referme toujours.",
  'Transformations': 'Transformations', 'Studio techniques turned into pictures: a sound that rings on leaves trails and blurs the pictures, a busy, noisy texture breaks the cells apart.': "Des techniques de studio devenues images : un son qui résonne laisse des traînées et floute les images, une texture dense et bruitée disloque les cellules.",
  'Bands and space': 'Bandes et espace', 'Each cell breathes with the band of its place, low on the left, high on the right. The stereo position leans the layout to its side.': "Chaque cellule respire avec la bande de sa place, les graves à gauche, les aigus à droite. La position stéréo penche la mise en page de son côté.",
  'Cut on attacks': 'Couper sur les attaques', 'Each strong attack recomposes the poster (a new seed), three times a second at most. The loop starts again from the first composition.': "Chaque attaque forte recompose l'affiche (une nouvelle graine), trois fois par seconde au plus. La boucle repart de la première composition.",
  'Level': 'Niveau', 'Attacks': 'Attaques', 'Brightness': 'Brillance', 'Noise': 'Bruit', 'Rough': 'Rugueux', 'Wide spectrum': 'Spectre large', 'Busy': 'Dense', 'Held sound': 'Son tenu', 'Falling': 'Chute', 'Ringing': 'Résonance', 'Stereo position': 'Position stéréo', 'Low band': 'Bande grave', 'Middle band': 'Bande médium', 'High band': 'Bande aiguë',
  'Accent hue': 'Teinte des accents', 'Accent lightness': 'Clarté des accents', 'Picture zoom': "Zoom de l'image", 'Picture blur': "Flou de l'image", 'Trails': 'Traînées', 'Fragmentation': 'Fragmentation', 'Sway (left, right)': 'Balancement (gauche, droite)', 'Letters pulse': 'Pulsation des lettres',
  '+ Add a route': '+ Ajouter une route', 'Each route adds a curve of the sound to a parameter, on top of the modes. A negative depth works the other way.': "Chaque route ajoute une courbe du son à un paramètre, par-dessus les modes. Une profondeur négative agit en sens inverse.",
  'Reading the sound…': 'Lecture du son…', 'This browser could not read that sound file.': 'Ce navigateur ne sait pas lire ce fichier son.', 'Load a sound first.': "Chargez d'abord un son.",
  'With a sound, the loop lasts as long as its excerpt (Sound section).': "Avec un son, la boucle dure autant que son extrait (section Son)."});
I18N.rule(/^Excerpt ([\d.]+) s: the video's length and its loop \(60 s at most\)\.$/, m => 'Extrait de ' + m[1].replace('.', ',') + ' s' + S + ": la durée de la vidéo et sa boucle (60 s au plus).");
I18N.rule(/^Sound ready: ([\d.]+) s, (\d+) attacks?\.$/, m => 'Son prêt' + S + ': ' + m[1].replace('.', ',') + ' s, ' + m[2] + (m[2] === '1' || m[2] === '0' ? ' attaque.' : ' attaques.'));
I18N.rule(/^(Source|Destination|Depth|Remove route) (\d+)$/, m => ({Source: 'Source ', Destination: 'Destination ', Depth: 'Profondeur ', 'Remove route': 'Retirer la route '})[m[1]] + m[2]);
I18N.add({"The audioreactive modes are informed by published research and by artists' accounts of their practice; most of it reports practice or argument, not measurement, and the pairings are this poster's conventions. No code comes from it. Attacks by spectral flux after Bello et al. (IEEE TSAP, 2005); brightness, spread and noise after Peeters (CUIDADO, IRCAM, 2004); roughness after Sethares (Tuning, Timbre, Spectrum, Scale, 1998), by a simpler proxy; shapes in time after Smalley's spectromorphology (Organised Sound, 1997); brighter sound, lighter accents after Reymore and Lindsey (Frontiers in Psychology, 2025) and Spence (2011); busier attacks, more pieces after Wanke et al. (i-Perception, 2025); ringing as trails and blur, grains as fragments after Worthy (Organised Sound, 2026); timing after Heide and Maempel (2010) and Vroomen and Keetels (2010). The relations and how they are built after the chapters of Sound and Image (Knight-Hill, ed., Routledge, 2020): Boucher and Piché's typology of relations; Battey's levels of emphasis and arrivals; von Rüdiger on a stop as a visual border; Pedersen, Burke and Alsop on a calm ground; Audissino on answering every event; Reid on varied repeats; Jung on letting a sound ring; and Black and Brook (Audio-Visualism, Routledge, 2026) on tempo for beat music. The README gives them in full.":
  "Les modes audioréactifs s'appuient sur la recherche publiée et sur des récits de pratique d'artistes ; l'essentiel rapporte une pratique ou un argument, pas une mesure, et les correspondances sont des conventions de cette affiche. Aucun code n'en vient. Les attaques par flux spectral d'après Bello et al. (IEEE TSAP, 2005) ; la brillance, l'étendue et le bruit d'après Peeters (CUIDADO, IRCAM, 2004) ; la rugosité d'après Sethares (Tuning, Timbre, Spectrum, Scale, 1998), par un indicateur plus simple ; les formes dans le temps d'après la spectromorphologie de Smalley (Organised Sound, 1997) ; son plus brillant, accents plus clairs d'après Reymore et Lindsey (Frontiers in Psychology, 2025) et Spence (2011) ; attaques plus denses, plus de morceaux d'après Wanke et al. (i-Perception, 2025) ; la résonance en traînées et en flou, les grains en fragments d'après Worthy (Organised Sound, 2026) ; la synchronisation d'après Heide et Maempel (2010) et Vroomen et Keetels (2010). Les relations et leur construction d'après les chapitres de Sound and Image (Knight-Hill, dir., Routledge, 2020) : la typologie des relations de Boucher et Piché ; les niveaux d'emphase et les arrivées de Battey ; von Rüdiger sur l'arrêt comme frontière visuelle ; Pedersen, Burke et Alsop sur un fond calme ; Audissino sur la réponse à chaque événement ; Reid sur les répétitions variées ; Jung sur le son qu'on laisse résonner ; et Black et Brook (Audio-Visualism, Routledge, 2026) sur le tempo pour la musique pulsée. Le README les cite en entier."});
I18N.add({'Drag an end to move it alone, or the middle to move the whole excerpt.': "Faites glisser un bout pour le déplacer seul, ou le milieu pour déplacer tout l'extrait."});
I18N.add({"Relation": "Relation", "Together": "Ensemble", "Follow the shape": "Suivre la forme", "Hold back, then land": "Se retenir, puis atterrir", "How the picture keeps to the sound, after Boucher and Piché's relations between sound and image. Together: it answers the attacks at once. Follow the shape: it moves with the sound's energy and direction. Hold back, then land: it keeps its own course and joins the sound on the strong attacks. The strong attacks are answered in all three.": "Comment l'image s'en tient au son, d'après les relations entre son et image de Boucher et Piché. Ensemble : elle répond aussitôt aux attaques. Suivre la forme : elle bouge avec l'énergie et la direction du son. Se retenir, puis atterrir : elle garde sa propre course et rejoint le son sur les attaques fortes. Les attaques fortes ont une réponse dans les trois cas.", "Looseness": "Souplesse", "How many weaker attacks go unanswered, and how slowly the rest lets go. Never the strong ones.": "Combien d'attaques plus faibles restent sans réponse, et la lenteur avec laquelle le reste relâche. Jamais les fortes.", "The main law. Attacks are sorted by strength: a weak one shifts the colours' registration, a medium one makes the letters jump, a strong one moves the whole layout, which arrives on it and goes back as the sound rings out (sideways, drawn in, or a stop, in turn). Held sound stirs the letters inside their shape; busy passages break the cells apart.": "La loi principale. Les attaques sont classées par force : une faible décale le repérage des couleurs, une moyenne fait sauter les lettres, une forte déplace toute la mise en page, qui arrive dessus et revient à mesure que le son s'éteint (de côté, resserrée ou par un arrêt, à tour de rôle). Un son tenu remue les lettres dans leur forme ; les passages chargés font éclater les cellules.", "A sound brighter than usual for this excerpt lightens the accents; noise shakes the letters, a rough sound pulls the colours apart, a wide spectrum spreads the shapes. These pairings are this poster's conventions. Off at first: one law at a time reads better.": "Un son plus brillant que d'habitude dans cet extrait éclaircit les accents ; le bruit secoue les lettres, un son rugueux écarte les couleurs, un spectre large étale les formes. Ces correspondances sont des conventions de cette affiche. Désactivé au départ : une loi à la fois se lit mieux.", "Brightness turns the hue too": "La brillance tourne aussi la teinte", "A table from brightness to hue is a convention of this poster, not a natural link.": "Une table de la brillance vers la teinte est une convention de cette affiche, pas un lien naturel.", "Studio techniques turned into pictures: a sound that rings on leaves trails and blurs the middle picture, a busy, noisy texture breaks the cells apart.": "Des techniques de studio devenues images : un son qui résonne laisse des traînées et floute l'image du milieu, une texture chargée et bruitée fait éclater les cellules.", "In silence": "Dans le silence", "Rest": "Repos", "Hold": "Tenir", "Keep the pulse": "Garder la pulsation", "Rest: the motion slows to a little residue. Hold: the moment before the silence stays. Keep the pulse: the picture goes on with the beat, or the pace of the last attacks.": "Repos : le mouvement ralentit jusqu'à un léger reste. Tenir : le moment d'avant le silence demeure. Garder la pulsation : l'image continue avec le tempo, ou l'allure des dernières attaques.", "Lock the motion to the beat": "Caler le mouvement sur le tempo", "The motion turns once every 1, 2, 4 or 8 beats, the nearest to its own speed. Offered only when the excerpt has a steady beat.": "Le mouvement fait un tour tous les 1, 2, 4 ou 8 temps, au plus près de sa propre vitesse. Proposé seulement quand l'extrait a un tempo régulier.", "No steady beat in this excerpt: the motion keeps its own pace.": "Pas de tempo régulier dans cet extrait : le mouvement garde sa propre allure.", "New composition at each section": "Nouvelle composition à chaque section", "Where the sound changes its make-up (level, brightness, noise, register), the poster recomposes, on a strong attack nearby. The loop starts again from the first composition.": "Là où le son change de constitution (niveau, brillance, bruit, registre), l'affiche se recompose, sur une attaque forte proche. La boucle repart de la première composition.", "What the sound moves": "Ce que le son fait bouger", "Together: the picture answers the attacks at once.": "Ensemble : l'image répond aussitôt aux attaques.", "Holding back: the picture keeps its own course and joins the sound on the strong attacks.": "Retenue : l'image garde sa propre course et rejoint le son sur les attaques fortes.", "Following the shape: the picture moves with the sound's energy and direction.": "Suivre la forme : l'image bouge avec l'énergie et la direction du son.", "Weak attacks: the colours slip out of register.": "Attaques faibles : les couleurs sortent du repérage.", "Medium attacks: the letters jump and shiver.": "Attaques moyennes : les lettres sautent et frémissent.", "Strong attacks: the layout moves into them, lands on them and goes back as the sound rings out (sideways, drawn in, a stop, in turn).": "Attaques fortes : la mise en page va vers elles, atterrit dessus et revient à mesure que le son s'éteint (de côté, resserrée, un arrêt, à tour de rôle).", "Held sound: the letters stir inside their shape. Busy passages: the cells break apart.": "Son tenu : les lettres remuent dans leur forme. Passages chargés : les cellules éclatent.", "Rising brightness leans the layout one way, falling the other; the level swells the picture.": "Une brillance qui monte penche la mise en page d'un côté, qui descend de l'autre ; le niveau gonfle l'image.", "Brighter than usual for this excerpt: lighter accents (a convention).": "Plus brillant que d'habitude dans cet extrait : accents plus clairs (une convention).", "Brightness also turns the accents' hue (a convention).": "La brillance tourne aussi la teinte des accents (une convention).", "Noise shakes the letters, roughness parts the colours, a wide spectrum spreads the shapes.": "Le bruit secoue les lettres, la rugosité écarte les couleurs, un spectre large étale les formes.", "Ringing: trails, and the middle picture blurs. A busy, noisy texture: fragments.": "Résonance : des traînées, et l'image du milieu se floute. Texture chargée et bruitée : des fragments.", "Each cell breathes with its band, low on the left; the stereo position leans the layout.": "Chaque cellule respire avec sa bande, le grave à gauche ; la position stéréo penche la mise en page.", "Silence: the picture holds the moment before it.": "Silence : l'image tient le moment d'avant.", "Silence: the picture keeps the pulse.": "Silence : l'image garde la pulsation.", "Silence: the picture rests.": "Silence : l'image se repose.", "No section change found in this excerpt.": "Aucun changement de section trouvé dans cet extrait.", "The ground colour, the background picture and the grain stay out of it.": "La couleur du fond, l'image d'arrière-plan et le grain restent à l'écart.", "Suggest routes from this sound": "Suggérer des routes pour ce son", "Each route adds a curve of the sound to a parameter, on top of the laws. A negative depth works the other way. The suggestion replaces the routes with three or four read from this excerpt, each with its reason; the same sound and seed give the same ones, and Undo takes them back at once.": "Chaque route ajoute une courbe du son à un paramètre, par-dessus les lois. Une profondeur négative agit dans l'autre sens. La suggestion remplace les routes par trois ou quatre lues dans cet extrait, chacune avec sa raison ; le même son et la même graine donnent les mêmes, et Annuler les retire d'un coup.", "Short attacks make the letters jump: point-like sound wants marks.": "Des attaques courtes font sauter les lettres : un son ponctuel appelle des marques.", "Held sound stirs the letters inside their shape: lasting sound wants motion within the form.": "Un son tenu remue les lettres dans leur forme : un son qui dure appelle un mouvement intérieur.", "The level swells the picture: it follows the sound's shape.": "Le niveau gonfle l'image : elle suit la forme du son.", "Falling sound lets the shapes drift: the motion goes on through the decay.": "Un son qui retombe laisse dériver les formes : le mouvement continue pendant l'extinction.", "Ringing leaves trails, as a reverb extends a sound (a studio convention).": "La résonance laisse des traînées, comme une réverbération prolonge un son (une convention de studio).", "Noise breaks the cells into fragments, as grains break a sound (a studio convention).": "Le bruit fragmente les cellules, comme des grains fragmentent un son (une convention de studio).", "Brighter sound lightens the accents (a convention of this poster).": "Un son plus brillant éclaircit les accents (une convention de cette affiche).", "Grain (whole sheet)": "Grain (toute la feuille)", "Accent hue (a convention)": "Teinte d'accent (une convention)"});
I18N.rule(/^Motion on the beat: (\d+) a minute\.$/, m => 'Mouvement sur le tempo' + S + ': ' + m[1] + ' par minute.');
I18N.rule(/^A new composition at each section change: (\d+) in this excerpt\.$/, m => 'Une nouvelle composition à chaque changement de section' + S + ': ' + m[1] + ' dans cet extrait.');
I18N.rule(/^Suggested (\d) routes, each with its reason\.$/, m => m[1] + ' routes suggérées, chacune avec sa raison.');
})();
