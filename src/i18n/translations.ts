// Alle UI-Texte (de/en). Ohne Seiteneffekte, damit auch der Build (vite.config.ts)
// die SEO-Texte für die englischen HTML-Dateien hieraus lesen kann.
export const translations = {
  en: {
    // App
    subtitle: 'Extract colors from any image',
    colorCountLabel: 'Number of colors',
    formatLabel: 'Format',
    paletteTitle: 'Extracted colors',
    placeholderText: 'Upload an image to get started',
    placeholderHint: 'Drag it here, paste it with Ctrl+V or click the upload icon',
    exportTitle: 'Export',
    downloadImage: 'Download as Image',
    copyPalette: 'Copy to clipboard',
    paletteCopied: 'Palette copied to clipboard',
    imageFormatLabel: 'Image format',
    imageSizeLabel: 'Image size',
    clickToCopy: 'Click to copy',
    editPanelTitle: 'Image Editing',
    zoom: 'Zoom',
    brightness: 'Brightness',
    contrast: 'Contrast',
    saturation: 'Saturation',
    hue: 'Hue',
    effectsTitle: 'Effects',
    adjustmentsTitle: 'Adjustments',
    extractorPanelTitle: 'Kodini Color Extractor',
    sectionImage: 'Image',
    sectionSettings: 'Settings',
    blur: 'Blur',
    grayscale: 'Grayscale',
    reset: 'Reset',
    resetAll: 'Reset all',
    undo: 'Undo',
    redo: 'Redo',
    undoTitle: 'Undo (Ctrl+Z)',
    redoTitle: 'Redo (Ctrl+Y)',
    deleteImage: 'Delete image',
    // Toast messages
    copiedToClipboard: 'Color copied to clipboard',
    imagePasted: 'Image loaded from clipboard',
    noImageInClipboard: 'No image found in clipboard',
    clipboardError: 'Could not access clipboard',
    downloadStarted: 'Download started',
    imageUnreadable:
      'Your browser cannot read this image. Save it as JPG, PNG or WebP and load it again.',
    notAnImage: 'This file is not an image. Please choose an image file.',
    // Keyboard hints
    // Tooltips
    doubleClickToCopy: 'Double-click to copy',
    // Sample images
    sampleImagesLabel: 'Try with sample images:',
    sampleImageHint: 'Click to load this sample image',
    // Preview modal
    preview: 'Preview',
    previewTitle: 'Before / After Comparison',
    before: 'Before',
    after: 'After',
    closePreview: 'Close preview',

    // Handoff
    handoffTitleOne: '1 image received',
    handoffTitle: '{count} images received',
    handoffFrom: 'from {tool}',
    handoffAccept: 'Accept',
    handoffDismiss: 'Dismiss',
    handoffAcceptedOne: '1 image added to the gallery',
    handoffAccepted: '{count} images added to the gallery',

    // Gallery
    galleryTitle: 'Gallery',
    galleryIntro: 'Collect images here and click one to extract its colors.',
    gallerySelectHint: 'Click to extract colors from this image',
    galleryEmpty: 'No images in the gallery yet',
    galleryEmptyHint: 'Upload images or send them from other Kodini tools, e.g. the Bildergalerie.',
    galleryUploadTitle: 'Add images',
    galleryUploadHint: 'Drag & drop or click, several images at once',
    galleryAddedOne: '1 image added',
    galleryAdded: '{count} images added',
    gallerySkippedOne: '1 file was skipped: not an image or a format your browser cannot read',
    gallerySkipped: '{count} files were skipped: not images or formats your browser cannot read',
    galleryRemove: 'Remove from gallery',
    galleryClear: 'Clear gallery',
    galleryImage: 'Image',

    // Navigation
    navHome: 'Home',
    navApp: 'Open App',
    navGallery: 'Gallery',
    navGenerator: 'Generator',
    navFaq: 'FAQ',
    navBlog: 'Blog',

    // Landing Page - Hero
    heroTitle: 'Extract Beautiful Color Palettes from Any Image',
    heroTitleLead: 'Extract Beautiful Color Palettes',
    heroTitleRest: 'from Any Image',
    heroSubtitle:
      'A free, privacy-focused tool that runs entirely in your browser. No uploads, no tracking - just pure color extraction.',
    heroCta: 'Start Extracting Colors',
    heroCtaSecondary: 'Open Color Generator',
    heroImageAlt:
      'Example result: a rainy forest road covered in autumn leaves, with the seven-color palette extracted from it below, from cream and terracotta to amber, olive and near-black.',

    // Cross links between the extractor app and the generator
    crossLinkToGeneratorText: 'No image at hand?',
    crossLinkToGeneratorCta: 'Try the Color Generator',
    crossLinkToAppText: 'Have an image?',
    crossLinkToAppCta: 'Extract its colors with the Color Extractor',

    // Color Generator Page
    genTitle: 'Color Palette Generator',
    genSubtitle:
      'Instantly create harmonious color palettes. Press the spacebar to generate, lock the colors you love and copy any color value with a click.',
    genHarmony: 'Harmony',
    genCount: 'Colors',
    genGenerate: 'Generate',
    genCopyAll: 'Copy all',
    genSpaceHint: 'Tip: press the spacebar to generate a fresh palette.',
    genLock: 'Lock color',
    genUnlock: 'Unlock color',
    genClickCopy: 'Click to copy the color value',
    genCopied: 'Copied {hex} to clipboard',
    genCopiedAll: 'Palette copied to clipboard',
    genCopiedSelected: '{n} selected colors copied to clipboard',
    genCopyLink: 'Copy share link',
    genLinkCopied: 'Share link copied to clipboard',
    genLinkLoaded: 'Palette loaded, its colors are locked',
    genLinkTruncated: 'Palette loaded, the first {n} colors are locked',
    openInGenerator: 'Edit in generator',
    contrastOpen: 'Check contrast',
    contrastTitle: 'Contrast check (WCAG)',
    contrastClose: 'Close contrast check',
    contrastIntro:
      'How readable each palette color is as text on the others, measured with the WCAG 2.2 contrast ratio.',
    contrastLevelAAA: 'AAA',
    contrastLevelAA: 'AA',
    contrastLevelAA18: 'AA large',
    contrastLevelFail: 'Fail',
    contrastLegendAAA: 'from 7:1, any text',
    contrastLegendAA: 'from 4.5:1, body text',
    contrastLegendAA18: 'from 3:1, large text only (18pt or 14pt bold)',
    contrastLegendfail: 'below 3:1',
    contrastNeedTwo: 'The palette needs at least two different colors.',
    contrastBestPairs: 'Most readable pairs',
    contrastNoPairs: 'No pair in this palette reaches 3:1.',
    contrastSample: 'Sample text',
    contrastPerColor: 'Readable text on each color',
    contrastTextLabel: 'Text',
    contrastNeutral: 'white or black, no palette color reaches AA',
    contrastMatrix: 'All combinations',
    contrastMatrixHint: 'Rows are the text color, columns the background.',
    contrastMatrixCorner: 'Text color / background',
    visionOpen: 'Simulate color blindness',
    visionTitle: 'Color blindness preview',
    visionClose: 'Close color blindness preview',
    visionIntro:
      'How the palette looks to people with color vision deficiencies. Pairs that are clearly different with normal vision but look almost the same here are listed below each row.',
    visionNormal: 'Normal vision',
    vision_protanopia: 'Protanopia',
    vision_protanopia_desc: 'no red perception',
    vision_deuteranopia: 'Deuteranopia',
    vision_deuteranopia_desc: 'no green perception, the most common type',
    vision_tritanopia: 'Tritanopia',
    vision_tritanopia_desc: 'no blue perception, rare',
    vision_achromatopsia: 'Achromatopsia',
    vision_achromatopsia_desc: 'no color perception, very rare',
    visionAllDistinct: 'No new mix-ups',
    visionIssues: 'Hard to tell apart: {n}',
    libraryOpen: 'My palettes',
    sendToCollage: 'Send to Collage Maker',
    sendToCollageError: 'Could not send: the image is too large for browser storage.',
    libraryTitle: 'My palettes',
    libraryClose: 'Close my palettes',
    libraryIntro:
      'Palettes you copy, download or share are listed here automatically. Mark the ones you want to keep as favorites. Everything stays in this browser.',
    librarySaveCurrent: 'Save current palette',
    librarySavedCurrent: 'Current palette saved',
    librarySaved: 'Palette saved to favorites',
    libraryFavorites: 'Favorites',
    libraryRecent: 'Recently used',
    libraryEmpty: 'No palettes yet.',
    libraryOpenEntry: 'Open in generator',
    libraryFavorite: 'Add to favorites',
    libraryUnfavorite: 'Remove from favorites',
    libraryDelete: 'Delete palette',
    libraryColors: '{n} colors',
    librarySource_extractor: 'From image',
    librarySource_generator: 'Generator',
    libraryOpened: 'Palette opened',
    libraryNotPersistent:
      'This browser does not allow saving here, so the list is lost when the page is reloaded.',
    genAdjustments: 'Adjustments',
    genAdjustScope: 'Choose which colors to adjust',
    genScopeAll: 'All colors',
    genScopeColor: 'Color {n}',
    genLockedHint: 'This color is locked. Unlock it to adjust.',
    genUnlockAllHint: 'Click again to unlock all colors',
    genPickColor: 'Pick color',
    genPickHint: 'Click a color field to pick or fine-tune it.',
    genClearScope: 'Clear selection',
    genCopySelected: 'Copy selected',
    genSelectedCount: '{n} selected',
    genMultiHint: 'Click several color fields to select and edit them together.',
    genSectionCreate: 'Create',
    genSectionPick: 'Selection',
    genSectionFilters: 'Filters',
    genStepUp: 'Increase {label}',
    genStepDown: 'Decrease {label}',
    genResetField: 'Reset {label}',
    genExportFormat: 'Export as',
    genDownload: 'Download',
    genDownloaded: 'Saved {file}',
    downloadPalette: 'Download palette',
    exportHex: 'HEX list (.txt)',
    exportRgb: 'RGB list (.txt)',
    exportRgba: 'RGBA list (.txt)',
    exportHsl: 'HSL list (.txt)',
    exportHsla: 'HSLA list (.txt)',
    exportCss: 'CSS variables (.css)',
    exportScss: 'SCSS variables (.scss)',
    exportTailwind4: 'Tailwind v4 theme (.css)',
    exportTailwind: 'Tailwind v3 config (.js)',
    exportTokens: 'Design tokens (.json)',
    exportGpl: 'GIMP/Inkscape palette (.gpl)',
    exportAse: 'Adobe swatches (.ase)',
    genMode_random: 'Random',
    genMode_monochromatic: 'Monochromatic',
    genMode_analogous: 'Analogous',
    genMode_complementary: 'Complementary',
    genMode_triadic: 'Triadic',
    genMode_pastel: 'Pastel',
    genMode_neon: 'Neon',
    genMode_earthy: 'Earthy',
    genMode_sunset: 'Sunset',
    genMode_darkui: 'Dark UI',
    genHarmonyTheory: 'Colour theory',
    genHarmonyPresets: 'Style presets',

    // Landing Page - Features
    feature1Title: 'Drag & Drop Upload',
    feature1Desc:
      'Simply drag your image into the browser or paste it from the clipboard. Supports all common image formats your browser can display.',
    feature2Title: 'Precise Color Picking',
    feature2Desc:
      'Drag the color points directly on the image to pick exact colors with pixel-level precision.',
    feature3Title: 'Multiple Export Formats',
    feature3Desc:
      'Export as HEX, RGB, HSL, CSS variables, Tailwind, design tokens and more. Download as a file or as a designed palette image.',

    // Landing Page - Generator Showcase
    genShowcaseTag: 'New: Color Generator',
    genShowcaseTitle: 'Generate Harmonious Color Palettes in Seconds',
    genShowcaseDesc:
      'No image at hand? Create fresh color schemes from scratch. The generator builds balanced palettes using proven color theory - perfect for branding, UI design, illustrations and moodboards.',
    genShowcasePoint1:
      'Five colour-theory harmonies (random, monochromatic, analogous, complementary, triadic) and five style presets (pastel, neon, earthy, sunset, dark UI).',
    genShowcasePoint2: 'Lock the colors you love and press the spacebar to reshuffle the rest.',
    genShowcasePoint3:
      'Copy any color value with a single click or grab the whole palette at once.',
    genShowcaseCta: 'Open Color Generator',
    genShowcaseImageAlt:
      'Kodini color palette generator showing a harmonious five-color scheme with HEX codes: teal #2A9D8F, slate #264653, sand #E9C46A, amber #F4A261 and coral #E76F51.',

    // Landing Page - Details
    detailsTitle: 'All Features at a Glance',
    detailsSubtitle: 'Professional color extraction with everything you need.',

    detail1Title: 'Image Processing',
    detail1Desc: 'Adjust brightness, contrast, saturation and hue in real-time.',
    detail2Title: 'Up to 20 Colors',
    detail2Desc: 'Extract between 1 and 20 dominant colors from your image.',
    detail3Title: 'Easy to Use',
    detail3Desc: 'Intuitive interface with keyboard shortcuts for power users.',
    detail4Title: '100% Private',
    detail4Desc: 'All processing happens locally. Your images never leave your device.',
    detail5Title: 'Keyboard Shortcuts',
    detail5Desc: 'Navigate with arrow keys, copy with Ctrl+C, paste images with Ctrl+V.',
    detail6Title: 'Responsive Design',
    detail6Desc: 'Works on desktop, tablet and mobile devices.',

    // Landing Page - CTA
    ctaTitle: 'Ready to Extract Colors?',
    ctaSubtitle: 'No registration required. Start using the tool right away.',
    ctaButton: 'Launch Color Extractor',

    // FAQ Page
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about Kodini Color Extractor.',

    faq1Question: 'Is Kodini Color Extractor free to use?',
    faq1Answer:
      'Yes, Kodini Color Extractor is completely free to use. There are no hidden costs, subscriptions, or premium features. All functionality is available to everyone.',

    faq2Question: 'Are my images uploaded to a server?',
    faq2Answer:
      'No, your images are never uploaded anywhere. All processing happens directly in your browser using the HTML5 Canvas API. Your images and extracted colors stay completely private on your device.',

    faq3Question: 'What image formats are supported?',
    faq3Answer:
      'The tool reads every image format your browser can display, such as JPEG, PNG, WebP, GIF, BMP and AVIF. HEIC and TIFF photos can usually only be read by Safari; otherwise save them as JPG or PNG. You can drag files in, paste them from the clipboard with Ctrl+V or use the file picker.',

    faq4Question: 'How do I extract a specific color from my image?',
    faq4Answer:
      'After loading your image, you will see color points on the image. Drag a point to any position to pick the exact color of that pixel. While you drag, a magnifier shows the 24 × 24 pixels around the point enlarged.',

    faq5Question: 'What export formats are available?',
    faq5Answer:
      'You can export your color palette in multiple formats: HEX (#RRGGBB), RGB (rgb(r,g,b)), RGBA, HSL, HSLA, CSS and SCSS variables, Tailwind CSS (v4 theme or v3 config), design tokens (JSON), GIMP/Inkscape palettes (.gpl) and Adobe swatches (.ase). You can also save the palette as an image in PNG, JPG, or WebP format.',

    faq6Question: 'Can I adjust the image before extracting colors?',
    faq6Answer:
      'Yes. In the “Image Editing” panel you change brightness, contrast, saturation, hue, blur and grayscale; the color points then read the colors from the edited image. Zoom only enlarges the view and does not change any colors.',

    faq7Question: 'Does it work on mobile devices?',
    faq7Answer:
      'Yes, Kodini Color Extractor is fully responsive and works on smartphones and tablets. The interface adapts to smaller screens while maintaining full functionality.',

    faq8Question: 'Is there a dark mode?',
    faq8Answer:
      'Yes, the application supports both light and dark themes. Click the sun/moon icon to toggle between modes. Your preference is saved locally.',

    faq9Question: 'What is the difference between the color extractor and the color generator?',
    faq9Answer:
      'The color extractor pulls the dominant colors out of an image you upload, so you can reuse an existing photo or artwork. The color generator instead creates brand-new harmonious palettes from scratch using color theory - ideal when you have no image and just need a fresh scheme. Both tools are free and run entirely in your browser.',

    faq10Question: 'Which color harmonies does the generator support?',
    faq10Answer:
      'The generator offers five colour-theory harmonies (random, monochromatic, analogous, complementary, triadic) and five style presets (pastel, neon, earthy, sunset, dark UI). You can choose between 3 and 8 colors, lock the ones you want to keep, press the spacebar to regenerate the rest, and copy any color value with a single click.',

    faqCtaTitle: 'Still have questions? Try it yourself!',
    faqCtaButton: 'Open Color Extractor',
    uploadImage: 'Upload image',

    // Info section below the extractor (AppPage)
    infoTitle: 'Kodini Color Extractor: features and tips',
    infoIntro:
      'The Kodini Color Extractor finds the color palette of an image right in your browser. Load a photo, logo or screenshot, fine-tune the picked colors and take the color codes into your project.',
    infoFeaturesTitle: 'What the tool does',
    infoFeatureDominantTitle: 'Find dominant colors automatically',
    infoFeatureDominantText:
      'Choose 1 to 20 colors. The tool groups similar pixels and shows the most frequent hues of the image.',
    infoFeaturePickTitle: 'Pick colors to the pixel',
    infoFeaturePickText:
      'Drag a color point to any spot in the image. A magnifier shows the pixels underneath enlarged.',
    infoFeatureCopyTitle: 'Copy color codes with one click',
    infoFeatureCopyText:
      'The copy icon next to a color copies its code in the selected format; “Copy to clipboard” copies the whole palette.',
    infoFeatureExportTitle: 'Export the palette',
    infoFeatureExportText:
      'As HEX, RGB(A), HSL(A), CSS or SCSS variables, a Tailwind theme (v3 and v4), design tokens (JSON), a GIMP/Inkscape palette (.gpl) or Adobe swatches (.ase), and as a palette image in PNG, JPG or WebP.',
    infoFeatureEditTitle: 'Prepare the image',
    infoFeatureEditText:
      'Adjust brightness, contrast, saturation, hue, blur and grayscale; the color points read the colors from the edited image. Undo and redo are always available.',
    infoFeatureReuseTitle: 'Check and reuse the palette',
    infoFeatureReuseText:
      'Check contrast against WCAG, simulate color vision deficiencies, save palettes under “My palettes”, open them in the color generator or send them with the image to the Collage Maker.',
    infoFormatsTitle: 'HEX, RGB or HSL: which format for what?',
    infoFormatHexText:
      'The compact notation for web design and CSS, e.g. #1E6FD9. Each pair of digits stands for red, green and blue. The usual choice for stylesheets, design tools and style guides.',
    infoFormatRgbText:
      'Describes a color as amounts of red, green and blue from 0 to 255, e.g. rgb(30, 111, 217). This is how screens mix colors, and most graphics programs show these values. RGBA adds the opacity.',
    infoFormatHslText:
      'States hue (0–360°), saturation and lightness (0–100% each), e.g. hsl(214, 76%, 48%). Ideal for tuning a color: change only the lightness or saturation and the hue stays the same.',
    infoPrivacyTitle: 'Privacy: your images stay on your device',
    infoPrivacyText:
      'The color analysis runs entirely locally in your browser using the HTML5 canvas. No images are uploaded to a server. Saved palettes are kept in your browser’s storage.',
    infoMoreToolsTitle: 'More image tools from KodiniTools',
    infoMoreToolsIntro: 'Put your extracted palette to work right away:',
    infoToolCollageTitle: 'Photo Collage',
    infoToolCollageText:
      'Arrange your images into a collage that matches the colors of your palette.',
    infoToolBatchTitle: 'Batch Image Editor',
    infoToolBatchText: 'Resize, crop and filter many images at once.',
    infoToolFaviconTitle: 'Favicon Generator',
    infoToolFaviconText:
      'Create a favicon from an image, text or emoji. Tip: extract the colors of your logo first and use the HEX values there, so the favicon matches your brand colors exactly.',

    // SEO meta (page titles & descriptions)
    metaTitleHome: 'Color Palette from Image – Kodini Color Extractor',
    metaTitleApp: 'Color Extractor App – Pick Colors from Your Image',
    metaTitleGenerator: 'Color Palette Generator – Create Harmonious Color Schemes',
    metaTitleFaq: 'FAQ – Kodini Color Extractor',
    metaDescHome:
      'Create a color palette from an image, free and with no upload: extract dominant colors and copy color codes as HEX, RGB, HSL or CSS. 100% in your browser.',
    metaDescApp:
      'Upload an image and extract up to 20 dominant colors with pixel-precise picking. Export palettes as HEX, RGB, HSL or CSS variables. 100% private, in your browser.',
    metaDescGenerator:
      'Generate harmonious color palettes in seconds. Pick a harmony mode, lock your favourite colors and copy any HEX with one click. Free and 100% in your browser.',
    metaDescFaq:
      'Answers to common questions about Kodini Color Extractor: pricing, privacy, supported image formats, export options, mobile support and dark mode.',
  },
  de: {
    // App
    subtitle: 'Farben aus jedem Bild extrahieren',
    colorCountLabel: 'Anzahl Farben',
    formatLabel: 'Format',
    paletteTitle: 'Extrahierte Farben',
    placeholderText: 'Laden Sie ein Bild hoch, um zu beginnen',
    placeholderHint: 'Hierher ziehen, mit Strg+V einfügen oder auf das Hochladen-Symbol klicken',
    exportTitle: 'Export',
    downloadImage: 'Als Bild herunterladen',
    copyPalette: 'In Zwischenablage kopieren',
    paletteCopied: 'Palette in Zwischenablage kopiert',
    imageFormatLabel: 'Bildformat',
    imageSizeLabel: 'Bildgröße',
    clickToCopy: 'Klicken zum Kopieren',
    editPanelTitle: 'Bildbearbeitung',
    zoom: 'Zoom',
    brightness: 'Helligkeit',
    contrast: 'Kontrast',
    saturation: 'Sättigung',
    hue: 'Farbton',
    effectsTitle: 'Effekte',
    adjustmentsTitle: 'Anpassungen',
    extractorPanelTitle: 'Kodini Farbextraktor',
    sectionImage: 'Bild',
    sectionSettings: 'Einstellungen',
    blur: 'Weichzeichnen',
    grayscale: 'Graustufen',
    reset: 'Zurücksetzen',
    resetAll: 'Alles zurücksetzen',
    undo: 'Rückgängig',
    redo: 'Wiederholen',
    undoTitle: 'Rückgängig (Strg+Z)',
    redoTitle: 'Wiederholen (Strg+Y)',
    deleteImage: 'Bild löschen',
    // Toast messages
    copiedToClipboard: 'Farbe in Zwischenablage kopiert',
    imagePasted: 'Bild aus Zwischenablage geladen',
    noImageInClipboard: 'Kein Bild in Zwischenablage gefunden',
    clipboardError: 'Zugriff auf Zwischenablage fehlgeschlagen',
    downloadStarted: 'Download gestartet',
    imageUnreadable:
      'Dieses Bild kann Ihr Browser nicht lesen. Speichern Sie es als JPG, PNG oder WebP und laden Sie es erneut.',
    notAnImage: 'Die Datei ist kein Bild. Bitte wählen Sie eine Bilddatei.',
    // Keyboard hints
    // Tooltips
    doubleClickToCopy: 'Doppelklick zum Kopieren',
    // Sample images
    sampleImagesLabel: 'Mit Beispielbildern testen:',
    sampleImageHint: 'Klicken, um dieses Beispielbild zu laden',
    // Preview modal
    preview: 'Vorschau',
    previewTitle: 'Vorher / Nachher Vergleich',
    before: 'Vorher',
    after: 'Nachher',
    closePreview: 'Vorschau schließen',

    // Handoff
    handoffTitleOne: '1 Bild empfangen',
    handoffTitle: '{count} Bilder empfangen',
    handoffFrom: 'von {tool}',
    handoffAccept: 'Übernehmen',
    handoffDismiss: 'Verwerfen',
    handoffAcceptedOne: '1 Bild in die Galerie übernommen',
    handoffAccepted: '{count} Bilder in die Galerie übernommen',

    // Gallery
    galleryTitle: 'Galerie',
    galleryIntro:
      'Sammeln Sie hier Bilder und klicken Sie eines an, um seine Farben zu extrahieren.',
    gallerySelectHint: 'Klicken, um Farben aus diesem Bild zu extrahieren',
    galleryEmpty: 'Noch keine Bilder in der Galerie',
    galleryEmptyHint:
      'Laden Sie Bilder hoch oder senden Sie sie aus anderen Kodini Tools, z. B. der Bildergalerie.',
    galleryUploadTitle: 'Bilder hinzufügen',
    galleryUploadHint: 'Hierher ziehen oder klicken, auch mehrere Bilder auf einmal',
    galleryAddedOne: '1 Bild hinzugefügt',
    galleryAdded: '{count} Bilder hinzugefügt',
    gallerySkippedOne:
      '1 Datei wurde übersprungen: kein Bild oder ein Format, das Ihr Browser nicht lesen kann',
    gallerySkipped:
      '{count} Dateien wurden übersprungen: keine Bilder oder Formate, die Ihr Browser nicht lesen kann',
    galleryRemove: 'Aus der Galerie entfernen',
    galleryClear: 'Galerie leeren',
    galleryImage: 'Bild',

    // Navigation
    navHome: 'Start',
    navApp: 'App öffnen',
    navGallery: 'Galerie',
    navGenerator: 'Generator',
    navFaq: 'FAQ',
    navBlog: 'Blog',

    // Landing Page - Hero
    heroTitle: 'Farbpaletten aus jedem Bild extrahieren',
    heroTitleLead: 'Farbpaletten aus jedem Bild',
    heroTitleRest: 'extrahieren',
    heroSubtitle:
      'Ein kostenloses, datenschutzfreundliches Tool, das vollständig in Ihrem Browser läuft. Keine Uploads, kein Tracking - nur reine Farbextraktion.',
    heroCta: 'Farben extrahieren',
    heroCtaSecondary: 'Farbgenerator öffnen',
    heroImageAlt:
      'Beispielergebnis: eine regennasse Waldstraße mit Herbstlaub, darunter die daraus extrahierte Palette mit sieben Farben von Creme und Terrakotta über Bernstein und Oliv bis Fast-Schwarz.',

    // Querverweise zwischen Extractor-App und Generator
    crossLinkToGeneratorText: 'Kein Bild zur Hand?',
    crossLinkToGeneratorCta: 'Probieren Sie den Farbgenerator',
    crossLinkToAppText: 'Sie haben ein Bild?',
    crossLinkToAppCta: 'Farben mit dem Kodini Farbextraktor extrahieren',

    // Color Generator Page
    genTitle: 'Farbpaletten-Generator',
    genSubtitle:
      'Erstellen Sie im Handumdrehen harmonische Farbpaletten. Drücken Sie die Leertaste zum Generieren, sperren Sie Ihre Lieblingsfarben und kopieren Sie jeden Farbwert mit einem Klick.',
    genHarmony: 'Harmonie',
    genCount: 'Farben',
    genGenerate: 'Generieren',
    genCopyAll: 'Alle kopieren',
    genSpaceHint: 'Tipp: Drücken Sie die Leertaste für eine neue Palette.',
    genLock: 'Farbe sperren',
    genUnlock: 'Farbe entsperren',
    genClickCopy: 'Klicken zum Kopieren des Farbwerts',
    genCopied: '{hex} in Zwischenablage kopiert',
    genCopiedAll: 'Palette in Zwischenablage kopiert',
    genCopiedSelected: '{n} ausgewählte Farben in Zwischenablage kopiert',
    genCopyLink: 'Link zum Teilen kopieren',
    genLinkCopied: 'Link zum Teilen in Zwischenablage kopiert',
    genLinkLoaded: 'Palette übernommen, ihre Farben sind gesperrt',
    genLinkTruncated: 'Palette übernommen, die ersten {n} Farben sind gesperrt',
    openInGenerator: 'Im Generator bearbeiten',
    contrastOpen: 'Kontrast prüfen',
    contrastTitle: 'Kontrast-Check (WCAG)',
    contrastClose: 'Kontrast-Check schließen',
    contrastIntro:
      'Wie gut jede Palettenfarbe als Text auf den anderen lesbar ist, gemessen am Kontrastverhältnis nach WCAG 2.2.',
    contrastLevelAAA: 'AAA',
    contrastLevelAA: 'AA',
    contrastLevelAA18: 'AA groß',
    contrastLevelFail: 'Nicht bestanden',
    contrastLegendAAA: 'ab 7:1, jeder Text',
    contrastLegendAA: 'ab 4,5:1, Fließtext',
    contrastLegendAA18: 'ab 3:1, nur großer Text (18 pt oder 14 pt fett)',
    contrastLegendfail: 'unter 3:1',
    contrastNeedTwo: 'Die Palette braucht mindestens zwei verschiedene Farben.',
    contrastBestPairs: 'Am besten lesbare Paare',
    contrastNoPairs: 'Kein Farbpaar dieser Palette erreicht 3:1.',
    contrastSample: 'Beispieltext',
    contrastPerColor: 'Lesbarer Text auf jeder Farbe',
    contrastTextLabel: 'Text',
    contrastNeutral: 'Weiß oder Schwarz, keine Palettenfarbe erreicht AA',
    contrastMatrix: 'Alle Kombinationen',
    contrastMatrixHint: 'Zeilen sind die Textfarbe, Spalten der Hintergrund.',
    contrastMatrixCorner: 'Textfarbe / Hintergrund',
    visionOpen: 'Farbsehschwäche simulieren',
    visionTitle: 'Vorschau bei Farbsehschwäche',
    visionClose: 'Vorschau bei Farbsehschwäche schließen',
    visionIntro:
      'So wirkt die Palette für Menschen mit Farbsehschwäche. Paare, die mit normalem Farbsehen klar verschieden sind, hier aber fast gleich aussehen, stehen unter der jeweiligen Zeile.',
    visionNormal: 'Normales Farbsehen',
    vision_protanopia: 'Protanopie',
    vision_protanopia_desc: 'keine Rotwahrnehmung',
    vision_deuteranopia: 'Deuteranopie',
    vision_deuteranopia_desc: 'keine Grünwahrnehmung, die häufigste Form',
    vision_tritanopia: 'Tritanopie',
    vision_tritanopia_desc: 'keine Blauwahrnehmung, selten',
    vision_achromatopsia: 'Achromatopsie',
    vision_achromatopsia_desc: 'keine Farbwahrnehmung, sehr selten',
    visionAllDistinct: 'Keine neuen Verwechslungen',
    visionIssues: 'Schwer zu unterscheiden: {n}',
    libraryOpen: 'Meine Paletten',
    sendToCollage: 'An Collage Maker senden',
    sendToCollageError: 'Senden fehlgeschlagen: Das Bild ist zu groß für den Browser-Speicher.',
    libraryTitle: 'Meine Paletten',
    libraryClose: 'Meine Paletten schließen',
    libraryIntro:
      'Paletten, die Sie kopieren, herunterladen oder teilen, erscheinen hier automatisch. Markieren Sie die, die Sie behalten möchten, als Favorit. Alles bleibt in diesem Browser.',
    librarySaveCurrent: 'Aktuelle Palette merken',
    librarySavedCurrent: 'Aktuelle Palette gemerkt',
    librarySaved: 'Palette als Favorit gemerkt',
    libraryFavorites: 'Favoriten',
    libraryRecent: 'Zuletzt verwendet',
    libraryEmpty: 'Noch keine Paletten.',
    libraryOpenEntry: 'Im Generator öffnen',
    libraryFavorite: 'Als Favorit markieren',
    libraryUnfavorite: 'Aus Favoriten entfernen',
    libraryDelete: 'Palette löschen',
    libraryColors: '{n} Farben',
    librarySource_extractor: 'Aus Bild',
    librarySource_generator: 'Generator',
    libraryOpened: 'Palette geöffnet',
    libraryNotPersistent:
      'Dieser Browser erlaubt hier kein Speichern, die Liste geht beim Neuladen verloren.',
    genAdjustments: 'Anpassungen',
    genAdjustScope: 'Wählen Sie, welche Farben angepasst werden',
    genScopeAll: 'Alle Farben',
    genScopeColor: 'Farbe {n}',
    genLockedHint: 'Diese Farbe ist gesperrt. Zum Anpassen entsperren.',
    genUnlockAllHint: 'Erneut klicken, um alle Farben zu entsperren',
    genPickColor: 'Farbe wählen',
    genPickHint: 'Klicken Sie ein Farbfeld an, um es zu wählen oder anzupassen.',
    genClearScope: 'Auswahl aufheben',
    genCopySelected: 'Ausgewählte kopieren',
    genSelectedCount: '{n} ausgewählt',
    genMultiHint: 'Klicken Sie mehrere Farbfelder an, um sie gemeinsam auszuwählen und anzupassen.',
    genSectionCreate: 'Erstellen',
    genSectionPick: 'Auswahl',
    genSectionFilters: 'Filter',
    genStepUp: '{label} erhöhen',
    genStepDown: '{label} verringern',
    genResetField: '{label} zurücksetzen',
    genExportFormat: 'Exportieren als',
    genDownload: 'Herunterladen',
    genDownloaded: '{file} gespeichert',
    downloadPalette: 'Palette herunterladen',
    exportHex: 'HEX-Liste (.txt)',
    exportRgb: 'RGB-Liste (.txt)',
    exportRgba: 'RGBA-Liste (.txt)',
    exportHsl: 'HSL-Liste (.txt)',
    exportHsla: 'HSLA-Liste (.txt)',
    exportCss: 'CSS-Variablen (.css)',
    exportScss: 'SCSS-Variablen (.scss)',
    exportTailwind4: 'Tailwind-v4-Theme (.css)',
    exportTailwind: 'Tailwind-v3-Config (.js)',
    exportTokens: 'Design Tokens (.json)',
    exportGpl: 'GIMP/Inkscape-Palette (.gpl)',
    exportAse: 'Adobe-Farbfelder (.ase)',
    genMode_random: 'Zufällig',
    genMode_monochromatic: 'Monochrom',
    genMode_analogous: 'Analog',
    genMode_complementary: 'Komplementär',
    genMode_triadic: 'Triadisch',
    genMode_pastel: 'Pastell',
    genMode_neon: 'Neon',
    genMode_earthy: 'Erdtöne',
    genMode_sunset: 'Sonnenuntergang',
    genMode_darkui: 'Dark UI',
    genHarmonyTheory: 'Farbtheorie',
    genHarmonyPresets: 'Stil-Vorlagen',

    // Landing Page - Features
    feature1Title: 'Drag & Drop Upload',
    feature1Desc:
      'Ziehen Sie Ihr Bild einfach in den Browser oder fügen Sie es aus der Zwischenablage ein. Unterstützt alle gängigen Bildformate, die Ihr Browser anzeigen kann.',
    feature2Title: 'Präzise Farbauswahl',
    feature2Desc:
      'Ziehen Sie die Farbpunkte direkt auf dem Bild, um exakte Farben pixelgenau auszuwählen.',
    feature3Title: 'Mehrere Exportformate',
    feature3Desc:
      'Exportieren Sie als HEX, RGB, HSL, CSS-Variablen, Tailwind, Design Tokens und mehr. Download als Datei oder als gestaltetes Palettenbild.',

    // Landing Page - Generator Showcase
    genShowcaseTag: 'Neu: Farbgenerator',
    genShowcaseTitle: 'Harmonische Farbpaletten in Sekunden generieren',
    genShowcaseDesc:
      'Kein Bild zur Hand? Erstellen Sie Farbschemata komplett von Grund auf. Der Generator baut ausgewogene Paletten nach bewährter Farblehre - ideal für Branding, UI-Design, Illustrationen und Moodboards.',
    genShowcasePoint1:
      'Fünf Harmonien der Farbtheorie (Zufällig, Monochrom, Analog, Komplementär, Triadisch) und fünf Stil-Vorlagen (Pastell, Neon, Erdtöne, Sonnenuntergang, Dark UI).',
    genShowcasePoint2:
      'Sperren Sie Ihre Lieblingsfarben und drücken Sie die Leertaste, um den Rest neu zu mischen.',
    genShowcasePoint3:
      'Kopieren Sie jeden Farbwert mit einem Klick oder die ganze Palette auf einmal.',
    genShowcaseCta: 'Farbgenerator öffnen',
    genShowcaseImageAlt:
      'Kodini Farbpaletten-Generator mit einem harmonischen Fünf-Farben-Schema und HEX-Codes: Teal #2A9D8F, Slate #264653, Sand #E9C46A, Amber #F4A261 und Coral #E76F51.',

    // Landing Page - Details
    detailsTitle: 'Alle Funktionen im Überblick',
    detailsSubtitle: 'Professionelle Farbextraktion mit allem, was Sie brauchen.',

    detail1Title: 'Bildbearbeitung',
    detail1Desc: 'Passen Sie Helligkeit, Kontrast, Sättigung und Farbton in Echtzeit an.',
    detail2Title: 'Bis zu 20 Farben',
    detail2Desc: 'Extrahieren Sie zwischen 1 und 20 dominante Farben aus Ihrem Bild.',
    detail3Title: 'Einfache Bedienung',
    detail3Desc: 'Intuitive Oberfläche mit Tastaturkürzeln für Power-User.',
    detail4Title: '100% Privat',
    detail4Desc: 'Die gesamte Verarbeitung erfolgt lokal. Ihre Bilder verlassen nie Ihr Gerät.',
    detail5Title: 'Tastaturkürzel',
    detail5Desc:
      'Navigieren Sie mit den Pfeiltasten, kopieren Sie mit Strg+C, fügen Sie Bilder mit Strg+V ein.',
    detail6Title: 'Responsives Design',
    detail6Desc: 'Funktioniert auf Desktop, Tablet und mobilen Geräten.',

    // Landing Page - CTA
    ctaTitle: 'Bereit, Farben zu extrahieren?',
    ctaSubtitle: 'Keine Registrierung erforderlich. Starten Sie sofort mit dem Tool.',
    ctaButton: 'Kodini Farbextraktor starten',

    // FAQ Page
    faqTitle: 'Häufig gestellte Fragen',
    faqSubtitle: 'Alles, was Sie über den Kodini Farbextraktor wissen müssen.',

    faq1Question: 'Ist der Kodini Farbextraktor kostenlos?',
    faq1Answer:
      'Ja, der Kodini Farbextraktor ist vollständig kostenlos. Es gibt keine versteckten Kosten, Abonnements oder Premium-Funktionen. Alle Funktionen sind für jeden verfügbar.',

    faq2Question: 'Werden meine Bilder auf einen Server hochgeladen?',
    faq2Answer:
      'Nein, Ihre Bilder werden nirgendwo hochgeladen. Die gesamte Verarbeitung erfolgt direkt in Ihrem Browser mit der HTML5 Canvas API. Ihre Bilder und extrahierten Farben bleiben vollständig privat auf Ihrem Gerät.',

    faq3Question: 'Welche Bildformate werden unterstützt?',
    faq3Answer:
      'Das Tool liest alle Bildformate, die Ihr Browser anzeigen kann, etwa JPEG, PNG, WebP, GIF, BMP und AVIF. HEIC- und TIFF-Fotos kann meist nur Safari lesen; speichern Sie diese sonst als JPG oder PNG. Sie können Dateien hineinziehen, mit Strg+V aus der Zwischenablage einfügen oder über die Dateiauswahl laden.',

    faq4Question: 'Wie extrahiere ich eine bestimmte Farbe aus meinem Bild?',
    faq4Answer:
      'Nach dem Laden Ihres Bildes sehen Sie Farbpunkte auf dem Bild. Ziehen Sie einen Punkt an eine beliebige Stelle, um die exakte Farbe dieses Pixels aufzunehmen. Während des Ziehens zeigt eine Lupe die 24 × 24 Pixel um den Punkt vergrößert.',

    faq5Question: 'Welche Exportformate sind verfügbar?',
    faq5Answer:
      'Sie können Ihre Farbpalette in mehreren Formaten exportieren: HEX (#RRGGBB), RGB (rgb(r,g,b)), RGBA, HSL, HSLA, CSS- und SCSS-Variablen, Tailwind CSS (v4-Theme oder v3-Config), Design Tokens (JSON), GIMP/Inkscape-Paletten (.gpl) und Adobe-Farbfelder (.ase). Außerdem können Sie die Palette als Bild im PNG-, JPG- oder WebP-Format speichern.',

    faq6Question: 'Kann ich das Bild vor der Farbextraktion anpassen?',
    faq6Answer:
      'Ja. Im Bereich „Bildbearbeitung“ ändern Sie Helligkeit, Kontrast, Sättigung, Farbton, Weichzeichnen und Graustufen; die Farbpunkte lesen die Farben dann aus dem bearbeiteten Bild. Zoom vergrößert nur die Ansicht und ändert keine Farben.',

    faq7Question: 'Funktioniert es auf mobilen Geräten?',
    faq7Answer:
      'Ja, der Kodini Farbextraktor ist vollständig responsiv und funktioniert auf Smartphones und Tablets. Die Oberfläche passt sich an kleinere Bildschirme an und behält dabei die volle Funktionalität.',

    faq8Question: 'Gibt es einen Dark Mode?',
    faq8Answer:
      'Ja, die Anwendung unterstützt sowohl helle als auch dunkle Themes. Klicken Sie auf das Sonnen-/Mond-Symbol, um zwischen den Modi zu wechseln. Ihre Einstellung wird lokal gespeichert.',

    faq9Question:
      'Was ist der Unterschied zwischen dem Kodini Farbextraktor und dem Farbgenerator?',
    faq9Answer:
      'Der Kodini Farbextraktor holt die dominanten Farben aus einem Bild heraus, das Sie hochladen - ideal, um ein vorhandenes Foto oder Artwork weiterzuverwenden. Der Farbgenerator erstellt dagegen völlig neue, harmonische Paletten von Grund auf nach Farblehre - perfekt, wenn Sie kein Bild haben und einfach ein frisches Schema brauchen. Beide Tools sind kostenlos und laufen vollständig in Ihrem Browser.',

    faq10Question: 'Welche Farbharmonien unterstützt der Generator?',
    faq10Answer:
      'Der Generator bietet fünf Harmonien der Farbtheorie (Zufällig, Monochrom, Analog, Komplementär, Triadisch) und fünf Stil-Vorlagen (Pastell, Neon, Erdtöne, Sonnenuntergang, Dark UI). Sie können zwischen 3 und 8 Farben wählen, Ihre Lieblingsfarben sperren, mit der Leertaste den Rest neu generieren und jeden Farbwert mit einem Klick kopieren.',

    faqCtaTitle: 'Noch Fragen? Probieren Sie es selbst aus!',
    faqCtaButton: 'Kodini Farbextraktor öffnen',
    uploadImage: 'Bild hochladen',

    // Informationssektion unter dem Farbextraktor (AppPage)
    infoTitle: 'Kodini Farbextraktor: Funktionen und Tipps',
    infoIntro:
      'Der Kodini Farbextraktor ermittelt die Farbpalette eines Bildes direkt in Ihrem Browser. Sie laden ein Foto, ein Logo oder einen Screenshot, passen die gewählten Farben an und übernehmen die Farbcodes in Ihr Projekt.',
    infoFeaturesTitle: 'Was das Werkzeug kann',
    infoFeatureDominantTitle: 'Dominante Farben automatisch ermitteln',
    infoFeatureDominantText:
      'Wählen Sie 1 bis 20 Farben. Das Werkzeug fasst ähnliche Pixel zusammen und zeigt die häufigsten Farbtöne des Bildes.',
    infoFeaturePickTitle: 'Farben pixelgenau wählen',
    infoFeaturePickText:
      'Ziehen Sie einen Farbpunkt an die gewünschte Stelle im Bild. Eine Lupe zeigt die Pixel darunter vergrößert.',
    infoFeatureCopyTitle: 'Farbcodes mit einem Klick kopieren',
    infoFeatureCopyText:
      'Das Kopiersymbol neben einer Farbe kopiert ihren Code im eingestellten Format, „In Zwischenablage kopieren“ übernimmt die ganze Palette.',
    infoFeatureExportTitle: 'Palette exportieren',
    infoFeatureExportText:
      'Als HEX, RGB(A), HSL(A), CSS- oder SCSS-Variablen, Tailwind-Theme (v3 und v4), Design Tokens (JSON), GIMP/Inkscape-Palette (.gpl) oder Adobe-Farbfelder (.ase), außerdem als Palettenbild in PNG, JPG oder WebP.',
    infoFeatureEditTitle: 'Bild vorbereiten',
    infoFeatureEditText:
      'Passen Sie Helligkeit, Kontrast, Sättigung, Farbton, Weichzeichner und Graustufen an; die Farbpunkte lesen die Farben aus dem bearbeiteten Bild. Rückgängig und Wiederholen sind jederzeit möglich.',
    infoFeatureReuseTitle: 'Palette prüfen und weiterverwenden',
    infoFeatureReuseText:
      'Prüfen Sie den Kontrast nach WCAG, simulieren Sie Farbsehschwächen, speichern Sie Paletten unter „Meine Paletten“, öffnen Sie sie im Farbgenerator oder senden Sie sie mit dem Bild an den Collage Maker.',
    infoFormatsTitle: 'HEX, RGB oder HSL: welches Format wofür?',
    infoFormatHexText:
      'Die kompakte Schreibweise für Webdesign und CSS, z. B. #1E6FD9. Je zwei Stellen stehen für Rot, Grün und Blau. Die übliche Wahl für Stylesheets, Design-Tools und Styleguides.',
    infoFormatRgbText:
      'Beschreibt eine Farbe als Anteile von Rot, Grün und Blau zwischen 0 und 255, z. B. rgb(30, 111, 217). So mischen Bildschirme ihre Farben, und die meisten Grafikprogramme zeigen diese Werte an. RGBA ergänzt die Deckkraft.',
    infoFormatHslText:
      'Gibt Farbton (0–360°), Sättigung und Helligkeit (je 0 bis 100 %) an, z. B. hsl(214, 76%, 48%). Ideal, um eine Farbe gezielt abzustimmen: Sie ändern nur Helligkeit oder Sättigung, der Farbton bleibt gleich.',
    infoPrivacyTitle: 'Datenschutz: Ihre Bilder bleiben auf Ihrem Gerät',
    infoPrivacyText:
      'Die Farbanalyse läuft vollständig lokal in Ihrem Browser über das HTML5-Canvas. Es werden keine Bilder auf einen Server hochgeladen. Gespeicherte Paletten liegen im Speicher Ihres Browsers.',
    infoMoreToolsTitle: 'Passende Bildtools von KodiniTools',
    infoMoreToolsIntro: 'So verwenden Sie Ihre extrahierte Palette gleich weiter:',
    infoToolCollageTitle: 'Fotocollage',
    infoToolCollageText:
      'Ordnen Sie Ihre Bilder zu einer Collage an, passend zu den Farben Ihrer Palette.',
    infoToolBatchTitle: 'Bilderserie bearbeiten',
    infoToolBatchText: 'Verkleinern, zuschneiden und filtern Sie viele Bilder auf einmal.',
    infoToolFaviconTitle: 'Favicon-Generator',
    infoToolFaviconText:
      'Erstellen Sie ein Favicon aus Bild, Text oder Emoji. Tipp: Extrahieren Sie zuerst die Farben Ihres Logos und verwenden Sie dort die HEX-Werte, damit das Favicon Ihre Markenfarben genau trifft.',

    // SEO meta (page titles & descriptions)
    metaTitleHome: 'Farbpalette aus Bild erstellen – Kodini Farbextraktor',
    metaTitleApp: 'Kodini Farbextraktor – Farben aus Ihrem Bild wählen',
    metaTitleGenerator: 'Farbpaletten-Generator – Harmonische Farbschemata erstellen',
    metaTitleFaq: 'Häufige Fragen – Kodini Farbextraktor',
    metaDescHome:
      'Farbpalette aus Bild erstellen, kostenlos und ohne Upload: dominante Farben extrahieren und Farbcodes als HEX, RGB, HSL oder CSS kopieren. 100 % im Browser.',
    metaDescApp:
      'Laden Sie ein Bild und extrahieren Sie bis zu 20 dominante Farben mit pixelgenauer Auswahl. Export als HEX, RGB, HSL oder CSS-Variablen, lokal im Browser.',
    metaDescGenerator:
      'Harmonische Farbpaletten in Sekunden erstellen: Harmonie-Modus wählen, Lieblingsfarben sperren und HEX-Werte mit einem Klick kopieren. Kostenlos, 100 % im Browser.',
    metaDescFaq:
      'Antworten auf häufige Fragen zum Kodini Farbextraktor: Kosten, Datenschutz, unterstützte Bildformate, Exportoptionen, mobile Nutzung und Dark Mode.',
  },
}
