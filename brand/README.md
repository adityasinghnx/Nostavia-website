# Nostavia brand theme

- `Nostavia-Brand-Theme.pdf`: the brand theme for people and AI tools. Pages 1 to 17 describe
  the theme; the appendix (page 18 on) holds the code. The kit files are also attached inside the PDF.
- `kit/`: the same code as files: `nostavia-theme.css`, `tailwind.preset.js`, `components.tsx`,
  `document-template.html`, `README-for-AI.md`, `logo.png`.
- `guide.html` + `src/brand/`: the source of the PDF, built from the website's own parts.

To rebuild the PDF after the site changes: run `npm run dev`, then `sh brand/make-pdf.sh <port>`.
If the aura gradients in `src/index.css` change, update `kit/nostavia-theme.css` and regenerate
`src/components/aura/auraLayers.ts` to match.
