# Nostavia brand theme ("Aura"): handoff for AI tools

Paste this note and the files below into your AI tool when building anything for Nostavia:
a portal, a product screen, a slide, a PDF, a proposal or an agreement.

## Files
- nostavia-theme.css: the whole theme as plain CSS. Tokens, section themes, type scale, sheet,
  the eight aura gradients with film grain, chips, buttons, links, labels, status marks.
- tailwind.preset.js: the same tokens for Tailwind CSS v3 projects (use with the CSS file).
- components.tsx: React parts (Button, Label, SectionHead, Sheet, AuraTile, TileHead,
  Reading, AuraChip, Hotspot, Globe).
- document-template.html: A4 agreement and proposal layout. Print from Chrome to PDF.
- logo.png: the wordmark (black on transparent). Invert it to white on aura and dark grounds.

## Instructions for the AI
1. Use nostavia-theme.css as it is. Do not invent new colours, gradients, fonts or radii.
2. Page ground is canvas #F1F1EF. Any box without colour is a .sheet (white, 1px hairline, 8px).
3. Colour appears only inside aura gradients: .aura .aura-{tone} tiles, or 44px .aura-chip icons.
   Tones: forest = Human OS, ember = Studio, slate = trust, safety and developers,
   deep = closing call to action, sun / honey / sage = readings, mist = quiet panel (dark text).
4. Honey #F2D27A marks data points and short rules only. Never a fill behind text, never a dot
   in front of text. Honey 700 #8A6511 is the only honey used for text.
5. Type: Urbanist, light and tight. Every section title is .t-h2 with its second half in
   <span class="em"> (grey). Body text at 60% graphite, labels 45%, indices 35%.
   Geist Mono only for code, IDs and file names. No serif, no italics, no all caps.
6. Every section opens with the section label (index, honey rule, label), then the title, then
   an intro and at most one button and one text link on the right.
7. Tiles and sheets sit 6px apart. Corners: 8px tiles, 10px buttons, 14px large frames.
   One primary button per view; the house arrow is the diagonal ↗.
8. Line drawings are white hairlines (0.8px, far lines 20 to 40%) with one honey point.
   Motion is calm: fades, one-time line draws, slow drift. No racing dots, bounces or tilt.
9. Photos: real people and real work, filter saturate(.58) sepia(.12) contrast(.95)
   brightness(1.06), a graphite gradient from the bottom wherever text sits on them.
10. Product views carry the note "Sample data". Status uses a small coloured mark plus a word:
    live #4E8F55, waiting #C08A2E, alert #C4553B.

## Words
- Write for health businesses (labs, clinics, hospitals, wellness and health apps) in plain,
  short sentences. Sentence case everywhere.
- Never: business numbers, customer names in copy, certifications we do not hold, clinical
  claims (never diagnose, prescribe or set doses), "superintelligence" outside the main headline,
  exclamation marks or emoji.
- Safety line: "Nostavia supports your team’s work. It does not make clinical decisions;
  clinicians do."

## Documents and agreements
A4 portrait, white page, margins 22 mm sides, 20 mm top, 18 mm bottom. Wordmark 5 mm high top
left, document name and reference top right. A 1 mm spectrum line on the first page only.
Title 30 pt weight 380 with a grey second half; clause titles 14 pt weight 500; body 10 pt,
line height 1.55, graphite 85%; footer 7.5 pt graphite 40% with a hairline above.
Tables use hairlines only. Graphite and honey only inside the document.
