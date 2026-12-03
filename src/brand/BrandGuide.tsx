/*
 * The Nostavia brand theme, as an A4 landscape document built from the website's own parts.
 * Everything here (gradients, drawings, buttons, type) is the live component, so the guide
 * cannot drift from the site. The code appendix prints the files in brand/kit verbatim.
 *
 * Make the PDF: with `npm run dev` running, run `sh brand/make-pdf.sh` (see brand/README.md).
 */
import React from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Calendar,
  FileText,
  Globe2,
  HeartPulse,
  KeyRound,
  LayoutDashboard,
  Layers,
  Mic,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import { cn } from '../lib/cn';
import { Arrow, Button, Label, StatusDot, TextLink } from '../components/ui/primitives';
import { AuraChip, AuraTile, Hotspot, IconSquare, Reading, SampleNote, TileHead, type AuraTone } from '../components/aura/kit';
import { ArcScale, Blueprint, Cone, Globe, Helix, Orb, Ripple, StillArt, Vessel } from '../components/aura/art';
import kitReadme from '../../brand/kit/README-for-AI.md?raw';
import kitCss from '../../brand/kit/nostavia-theme.css?raw';
import kitPreset from '../../brand/kit/tailwind.preset.js?raw';
import kitComponents from '../../brand/kit/components.tsx?raw';
import kitDocument from '../../brand/kit/document-template.html?raw';

/* ── Page frame ─────────────────────────────────────────────────────────── */

const PAGE_W = 1123;
const PAGE_H = 794;

const printCss = `
@page { size: 297mm 210mm; margin: 0; }
html, body { background: #d9d9d5 !important; margin: 0; }
* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
.bg-page { width: ${PAGE_W}px; height: ${PAGE_H}px; overflow: hidden; position: relative; margin: 24px auto; break-after: page; page-break-after: always; }
.bg-page:last-child { break-after: auto; page-break-after: auto; }
/* Soft shadows print as grey blocks in PDF viewers: hairlines carry the edges instead. */
[class*="shadow-["] { box-shadow: none !important; }
.honey-dot { box-shadow: 0 0 0 1px rgba(201,154,46,0.45) !important; }
/* Aura gradients are drawn as vector SVG in print (AuraVector); the CSS gradient steps aside. */
.aura-vector { background-image: none !important; background-color: transparent !important; }
/* Film grain is a screen texture: left out of print, where it only adds weight. */
.aura::after { display: none !important; }
/* Aura gradients are drawn as vector SVG in print (AuraVector); the CSS gradient steps aside. */
.aura-vector { background-image: none !important; background-color: transparent !important; }
/* One grain per tile, drawn at full size, so it never shows tile seams. */
.aura::after {
  opacity: 0.16;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.3 -0.45'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
@media print {
  html, body { background: #f1f1ef !important; }
  .bg-page { margin: 0; }
}
`;

const Logo: React.FC<{ className?: string; light?: boolean; style?: React.CSSProperties }> = ({ className, light, style }) => (
  <img src="/logo.png" alt="Nostavia" className={cn('w-auto select-none', light && 'invert brightness-[0.97]', className)} style={style} />
);

const Page: React.FC<{
  children: React.ReactNode;
  n: number;
  section?: string;
  theme?: 'canvas' | 'white';
  bare?: boolean;
  className?: string;
}> = ({ children, n, section, theme = 'canvas', bare, className }) => {
  return (
    <section data-theme={theme} className={cn('bg-page', className)}>
      {!bare && (
        <header className="absolute inset-x-0 top-0 flex items-center justify-between px-14 pt-9 text-[11px] text-fg/45">
          <Logo className="h-[15px]" />
          <span className="flex items-center gap-3">
            {section}
            <span className="tabular-nums text-fg/30">{String(n).padStart(2, '0')}</span>
          </span>
        </header>
      )}
      <div className={cn(!bare && 'absolute inset-x-14 top-[84px] bottom-12')}>{children}</div>
    </section>
  );
};

/** The page title block: index and label over a honey rule, then the title with a grey second half. */
const Head: React.FC<{ index: string; label: string; title: React.ReactNode; intro?: React.ReactNode; className?: string }> = ({ index, label, title, intro, className }) => (
  <div className={cn('grid grid-cols-12 gap-8 items-end', className)}>
    <div className="col-span-7">
      <Label index={index}>{label}</Label>
      <h2 className="mt-4 text-[40px] leading-[1.02] tracking-[-0.032em] font-[390] text-balance">{title}</h2>
    </div>
    {intro && <p className="col-span-5 text-[13.5px] leading-relaxed text-fg/60 text-pretty">{intro}</p>}
  </div>
);

const Em: React.FC<{ children: React.ReactNode }> = ({ children }) => <span className="em">{children}</span>;

const Mono: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <span className={cn('font-mono text-[10.5px] tracking-[-0.01em]', className)}>{children}</span>
);

/** The wordmark filled with the spectrum, drawn once to an image (CSS masks break in PDF). */
const SpectrumWordmark: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => {
  const [src, setSrc] = React.useState<string>();
  React.useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const w = 2400;
      const h = Math.round((w * img.height) / img.width);
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g = c.getContext('2d')!;
      const grad = g.createLinearGradient(0, 0, w, 0);
      [[0, '#2f6a3b'], [0.26, '#8db77a'], [0.5, '#e1c45a'], [0.72, '#ec8c66'], [1, '#6a8396']].forEach(([o, col]) => grad.addColorStop(o as number, col as string));
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'destination-in';
      g.drawImage(img, 0, 0, w, h);
      setSrc(c.toDataURL('image/png'));
    };
    img.src = '/logo.png';
  }, []);
  return src ? <img src={src} alt="" className={cn('block w-full', className)} style={style} /> : <div className={cn('w-full aspect-[5253/1381]', className)} style={style} />;
};

const rgb = (hex: string) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(' ');
};

const Swatch: React.FC<{ hex: string; name: string; use: string; tall?: boolean; ring?: boolean; dark?: boolean }> = ({ hex, name, use, tall, ring, dark }) => (
  <div className="flex flex-col">
    <div
      className={cn('rounded-tile flex items-end p-3', tall ? 'h-[150px]' : 'h-[96px]')}
      style={{ background: hex, boxShadow: ring ? 'inset 0 0 0 1px rgba(21,21,21,0.09)' : undefined }}
    >
      <Mono className={dark ? 'text-white/85' : 'text-graphite/70'}>{hex.toUpperCase()}</Mono>
    </div>
    <p className="mt-2.5 text-[13px] font-[500] tracking-[-0.01em]">{name}</p>
    <p className="mt-0.5"><Mono className="text-fg/45">RGB {rgb(hex)}</Mono></p>
    <p className="mt-1 text-[11.5px] leading-snug text-fg/55">{use}</p>
  </div>
);

/* ── Content ────────────────────────────────────────────────────────────── */

const auras: { tone: AuraTone; name: string; means: string; stops: string[] }[] = [
  { tone: 'forest', name: 'Forest', means: 'NostaviaOS and apps for your customers. Health readings.', stops: ['#2C6638', '#9DBF88', '#ECE5A6'] },
  { tone: 'ember', name: 'Ember', means: 'Studio, custom builds. NostaviaOS apps for your care team.', stops: ['#EC8C66', '#C99D88', '#6A8396'] },
  { tone: 'slate', name: 'Slate', means: 'Trust, safety and developers. NostaviaOS apps for developers.', stops: ['#E2A98C', '#8597A3', '#6B8193'] },
  { tone: 'deep', name: 'Deep', means: 'The closing call to action. Large tiles with text.', stops: ['#24592F', '#4F8B50', '#E3DC9A'] },
  { tone: 'sun', name: 'Sun', means: 'Nostavia Labs and NostaviaOS packs. Readings such as blood oxygen.', stops: ['#CDBFB3', '#E0B155', '#E4C83A'] },
  { tone: 'honey', name: 'Honey', means: 'Measurements and tracked readings.', stops: ['#A9A07C', '#E0B673', '#E59A45'] },
  { tone: 'sage', name: 'Sage', means: 'The clinical board.', stops: ['#C2A594', '#B3AD8C', '#98B882'] },
  { tone: 'mist', name: 'Mist', means: 'Quiet panels. The only tone with dark text.', stops: ['#F6F3EA', '#E7E6D8', '#D9E2C4'] },
];

const principles = [
  { t: 'One canvas, one sheet', b: 'Warm light canvas underneath. Every box without colour is a white sheet with one hairline.' },
  { t: 'Colour lives in aura', b: 'Colour appears only inside aura gradients: large tiles, or small chips for icons.' },
  { t: 'Tones mean something', b: 'Forest is NostaviaOS, ember is Studio, slate is trust and developers, deep closes.' },
  { t: 'Honey marks the reading', b: 'Yellow is for data points and short rules. Never a fill, never a dot before text.' },
  { t: 'One section head', b: 'Index and label over a honey rule, a light title with a grey second half.' },
  { t: 'Light, tight type', b: 'Urbanist, set light and tight. One size per level, everywhere.' },
  { t: 'Calm shapes', b: '8px corners, 6px gaps, hairlines. Motion fades and drifts; nothing races.' },
  { t: 'Proof without numbers', b: 'No business numbers, no named customers. Credibility comes from craft and care.' },
];

const typeScale = [
  { name: 'Display', sample: 'Health AI', web: '64–108 px', doc: '40 pt', spec: '380 · 0.98 · −4%', use: 'Hero headlines, covers' },
  { name: 'Title 1', sample: 'Your product', web: '38–74 px', doc: '30 pt', spec: '390 · 1.0 · −3.5%', use: 'Page heroes, document titles' },
  { name: 'Title 2', sample: 'Two products.', web: '33–56 px', doc: '22 pt', spec: '390 · 1.02 · −3.2%', use: 'Every section title' },
  { name: 'Title 3', sample: 'Kept apart, always', web: '21–26 px', doc: '14 pt', spec: '500 · 1.15 · −1.8%', use: 'Card, clause and list titles' },
  { name: 'Lead', sample: 'Modules for the people you serve.', web: '17–19 px', doc: '11.5 pt', spec: '420 · 1.55 · −0.4%', use: 'Intros under titles' },
  { name: 'Body', sample: 'Each customer’s data is kept apart.', web: '15–16 px', doc: '10 pt', spec: '420 · 1.65 · 0', use: 'Running text, at 60% on screen' },
  { name: 'Label', sample: 'Trust and security', web: '13 px', doc: '8 pt', spec: '500 · 1.2 · +0.5%', use: 'Section labels, tile heads' },
  { name: 'Reading', sample: '5.4', web: '26–102 px', doc: '24–48 pt', spec: '300 · 0.9 · −4.5%', use: 'Numbers in product views' },
];

/* ── Pages ──────────────────────────────────────────────────────────────── */

const Cover = () => (
  <Page n={1} bare>
    <AuraTile tone="deep" className="!absolute inset-0 !rounded-none">
      <div className="absolute inset-0 p-14 flex flex-col">
        <div className="flex items-center justify-between">
          <Logo light className="h-[22px]" />
          <span className="text-[12px] text-white/75">Brand theme · Edition 1 · November 2026</span>
        </div>
        <div className="mt-auto max-w-[640px]">
          <p className="t-label text-white/75">Aura</p>
          <h1 className="mt-5 text-[78px] leading-[0.96] tracking-[-0.04em] font-[360] text-white">
            The Nostavia <span className="text-white/60">brand theme.</span>
          </h1>
          <p className="mt-7 max-w-[46ch] text-[15px] leading-relaxed text-white/85">
            Colour, type, shapes and parts, as they are on the website today. The standard for every portal, product, document and agreement we make.
          </p>
        </div>
        <div className="mt-12 h-[3px] w-full rounded-full spectrum" />
      </div>
      <Vessel className="!absolute right-[110px] top-[120px] h-[460px] w-[276px]" />
    </AuraTile>
  </Page>
);

const Contents = () => (
  <Page n={2} section="Contents">
    <div className="grid grid-cols-12 gap-8 h-full">
      <div className="col-span-6 flex flex-col">
        <Label>The idea</Label>
        <h2 className="mt-4 text-[44px] leading-[1.02] tracking-[-0.034em] font-[380] max-w-[13ch]">
          Calm, exact, <Em>and unmistakably ours.</Em>
        </h2>
        <p className="mt-6 max-w-[48ch] text-[14px] leading-relaxed text-fg/60">
          Nostavia makes health AI for health businesses: NostaviaOS, health AI modules you switch on, and Studio, custom products we build with you. The look is a health dashboard at rest: a quiet light canvas, thin type, and colour that only appears where a reading is being taken.
        </p>
        <p className="mt-4 max-w-[48ch] text-[14px] leading-relaxed text-fg/60">
          Use this theme as it is. When something new is needed, build it from these parts before inventing a new one.
        </p>
        <AuraTile tone="deep" className="mt-auto flex h-[220px] flex-col p-5">
          <TileHead label="NostaviaOS · Sample data" arrow />
          <div className="mt-auto flex items-end justify-between">
            <Reading value="34" unit="years" />
            <Helix className="h-[60px] w-[240px]" />
          </div>
        </AuraTile>
      </div>
      <ol className="col-span-5 col-start-8 self-end border-t border-fg/10">
        {([['The rules', 3], ['Logo', 4], ['Colour', 5], ['Aura gradients', 7], ['The spectrum', 8], ['Type', 9], ['Type scale', 10], ['Parts', 11], ['Tiles and readings', 12], ['Line art', 13], ['Shape, space and motion', 14], ['Documents and agreements', 15], ['Portals and products', 16], ['Words', 17], ['Code for AI tools', 18]] as const).map(([t, pg], i) => (
          <li key={t} className="flex items-baseline justify-between border-b border-fg/10 py-[9px]">
            <span className="flex items-baseline gap-4">
              <span className="w-5 text-[11px] tabular-nums text-fg/35">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[15px] tracking-[-0.01em]">{t}</span>
            </span>
            <span className="text-[11px] tabular-nums text-fg/35">{String(pg).padStart(2, '0')}</span>
          </li>
        ))}
      </ol>
    </div>
  </Page>
);

const Rules = () => (
  <Page n={3} section="The rules">
    <Head index="01" label="The rules" title={<>Eight rules that make it <Em>one company.</Em></>} intro="Every page, screen and document follows these. If a design breaks one, it needs a very good reason, and the reason should be written down." />
    <ul className="mt-10 grid grid-cols-4 gap-1.5">
      {principles.map((p, i) => (
        <li key={p.t} className="sheet flex h-[232px] flex-col justify-between p-5">
          <span className="text-[11px] tabular-nums text-fg/35">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="text-[18px] leading-[1.15] font-[500] tracking-[-0.018em]">{p.t}</h3>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-fg/55">{p.b}</p>
          </div>
        </li>
      ))}
    </ul>
  </Page>
);

const LogoPage = () => (
  <Page n={4} section="Logo">
    <Head index="02" label="Logo" title={<>The wordmark, <Em>and nothing added.</Em></>} intro="The lowercase wordmark is the whole logo. It is graphite on light grounds and white on aura and dark grounds. Use the supplied file; never retype it." />
    <div className="mt-8 grid grid-cols-12 gap-1.5 h-[330px]">
      <div className="sheet col-span-6 relative grid place-items-center">
        <div className="relative">
          <Logo className="h-[64px]" />
          <span className="absolute -inset-[32px] rounded-[4px] border border-dashed border-honey-600/60" />
          <span className="absolute -top-[32px] left-0 h-[32px] w-[32px] bg-honey/25" />
        </div>
        <p className="absolute bottom-4 left-5 text-[11.5px] text-fg/50">Clear space on every side: half the wordmark’s height, shaded above.</p>
      </div>
      <div className="col-span-3 rounded-tile bg-graphite grid place-items-center">
        <Logo light className="h-[34px]" />
      </div>
      <AuraTile tone="ember" className="col-span-3 grid place-items-center">
        <Logo light className="h-[34px]" />
      </AuraTile>
    </div>
    <div className="mt-1.5 grid grid-cols-4 gap-1.5">
      <div className="sheet p-5">
        <p className="t-label text-fg/45">Smallest size</p>
        <Logo className="mt-4 h-[14px]" />
        <p className="mt-3 text-[12px] text-fg/55">14 px on screen, 4 mm in print.</p>
      </div>
      {[
        { n: 'Not stretched', el: <Logo className="h-[26px]" style={{ transform: 'scaleX(1.45)', transformOrigin: 'left' }} /> },
        { n: 'Not in honey or other colours', el: <Logo className="h-[26px]" style={{ filter: 'invert(80%) sepia(40%) saturate(600%) hue-rotate(5deg)' }} /> },
        { n: 'Not on a busy photo or low contrast', el: <div className="rounded-[6px] px-3 py-2 aura aura-sun"><Logo light className="h-[22px] opacity-70" /></div> },
      ].map((d) => (
        <div key={d.n} className="sheet p-5 flex flex-col">
          <p className="t-label text-signal-alert">Don’t</p>
          <div className="mt-4 h-[40px] flex items-center overflow-hidden">{d.el}</div>
          <p className="mt-3 text-[12px] text-fg/55">{d.n}.</p>
        </div>
      ))}
    </div>
  </Page>
);

const ColourNeutrals = () => (
  <Page n={5} section="Colour">
    <Head index="03" label="Colour" title={<>A quiet ground, <Em>and one signature yellow.</Em></>} intro="Most of every surface is canvas, sheet and graphite. Honey is the signature: it marks readings and active states, in small amounts only." />
    <div className="mt-8 grid grid-cols-5 gap-4">
      <Swatch hex="#F1F1EF" name="Canvas" use="The page ground. Portals, slides, document covers." tall ring />
      <Swatch hex="#FAFAF9" name="White" use="Alternate sections and inner pages." tall ring />
      <Swatch hex="#FCFCFB" name="Sheet" use="Cards, panels and form surfaces, with a hairline." tall ring />
      <Swatch hex="#151515" name="Graphite" use="All type, primary buttons, dark panels." tall dark />
      <Swatch hex="#F2D27A" name="Honey" use="Data points, short rules, active marks, hover fills." tall />
    </div>
    <div className="mt-7 grid grid-cols-12 gap-8 items-start">
      <div className="col-span-7">
        <p className="t-label text-fg/45 mb-3">Honey scale</p>
        <div className="flex h-[54px] overflow-hidden rounded-tile">
          {[['200', '#FAEBC2'], ['300', '#F6DE9C'], ['400', '#F2D27A'], ['500', '#E2B758'], ['600', '#B98E35'], ['700', '#8A6511']].map(([k, h]) => (
            <div key={k} className="flex-1 flex flex-col justify-end p-2" style={{ background: h }}>
              <Mono className={Number(k) >= 600 ? 'text-white/85' : 'text-graphite/70'}>{k} · {h}</Mono>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[11.5px] text-fg/55">400 is the signature. 500 for rules on light grounds. 700 is the only honey used for text (links and states on light grounds).</p>
      </div>
      <div className="col-span-5">
        <p className="t-label text-fg/45 mb-3">Graphite for type</p>
        <ul className="sheet divide-y divide-fg/[0.07]">
          {[['100%', 'Titles and key text'], ['60%', 'Body and intros'], ['45%', 'Labels and captions'], ['35%', 'Indices and quiet numbers'], ['10%', 'Hairlines (7% on sheets)']].map(([o, u]) => (
            <li key={o} className="flex items-center justify-between px-4 py-[7px]">
              <span className="text-[13px]" style={{ color: `rgb(21 21 21 / ${o})` }}>
                Graphite {o}
              </span>
              <span className="text-[11.5px] text-fg/50">{u}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Page>
);

const ColourProduct = () => (
  <Page n={6} section="Colour">
    <Head index="03" label="Colour" title={<>Product and <Em>status colours.</Em></>} intro="Flat colours for what gradients cannot do: charts, status, small text on light grounds. Status colours are only ever for status." />
    <div className="mt-8 grid grid-cols-4 gap-4">
      <Swatch hex="#1F4A28" name="Forest 900" use="Deep text on light green, chart ends." dark />
      <Swatch hex="#2F6A3B" name="Forest 700" use="NostaviaOS in flat use: charts, icons." dark />
      <Swatch hex="#5E9A5C" name="Forest 500" use="Chart fills, progress." dark />
      <Swatch hex="#A9C691" name="Forest 300" use="Soft fills, positive ranges." />
    </div>
    <div className="mt-6 grid grid-cols-12 gap-4">
      <div className="col-span-6 grid grid-cols-3 gap-4">
        <Swatch hex="#4E8F55" name="Live" use="Running, in range, done." dark />
        <Swatch hex="#C08A2E" name="Waiting" use="Needs a person, pending." dark />
        <Swatch hex="#C4553B" name="Alert" use="Out of range, failed." dark />
      </div>
      <div className="col-span-6 grid grid-cols-2 gap-4">
        <Swatch hex="#D9D9D5" name="Canvas 300" use="Scrollbars, dividers on canvas, disabled." ring />
        <Swatch hex="#6B6B67" name="Graphite 500" use="Icons and text where opacity cannot be used (print)." dark />
      </div>
    </div>
    <div className="mt-6 sheet flex items-center gap-8 px-5 py-4">
      <span className="flex items-center gap-2 text-[12.5px]"><StatusDot status="live" /> Live module</span>
      <span className="flex items-center gap-2 text-[12.5px]"><StatusDot status="next" /> Coming next</span>
      <span className="flex items-center gap-2 text-[12.5px]"><StatusDot status="vision" /> Later</span>
      <span className="ml-auto text-[11.5px] text-fg/50">Status shown as small marks beside a word, never as a coloured block of text.</span>
    </div>
  </Page>
);

const Auras = () => (
  <Page n={7} section="Aura gradients">
    <Head index="04" label="Aura gradients" title={<>Colour lives <Em>in aura.</Em></>} intro="Soft mesh gradients with a fine film grain, each read like a vital sign. Use the CSS classes (aura aura-forest and so on); the stops below are for tools that cannot." />
    <ul className="mt-7 grid grid-cols-4 gap-1.5">
      {auras.map((a) => (
        <AuraTile key={a.tone} as="li" tone={a.tone} scrim={a.tone === 'mist' ? undefined : 'bottom'} className="flex h-[250px] flex-col p-4">
          <TileHead label={a.name} aside={<Mono className="text-fg/75">aura-{a.tone}</Mono>} />
          <div className="mt-auto">
            <p className="text-[13px] leading-snug text-fg/90 max-w-[26ch]">{a.means}</p>
            <div className="mt-3 flex gap-1">
              {a.stops.map((s) => (
                <span key={s} className="flex items-center gap-1.5 rounded-[4px] bg-black/15 px-1.5 py-1">
                  <span className="h-2.5 w-2.5 rounded-[2px] ring-1 ring-white/40" style={{ background: s }} />
                  <Mono className="!text-[9.5px] text-fg/85">{s}</Mono>
                </span>
              ))}
            </div>
          </div>
        </AuraTile>
      ))}
    </ul>
  </Page>
);

const Spectrum = () => (
  <Page n={8} section="The spectrum">
    <Head index="05" label="The spectrum" title={<>Every tone, <Em>in one sweep.</Em></>} intro="The spectrum runs from forest through honey and ember to slate. It is for brand moments only: the footer wordmark, a cover rule, a progress line. Never behind text." />
    <div className="mt-8 h-[120px] rounded-panel spectrum" />
    <div className="mt-3 grid grid-cols-5">
      {[['0%', '#2F6A3B'], ['26%', '#8DB77A'], ['50%', '#E1C45A'], ['72%', '#EC8C66'], ['100%', '#6A8396']].map(([p, h]) => (
        <p key={p} className="flex flex-col gap-0.5">
          <Mono className="text-fg/45">{p}</Mono>
          <Mono className="text-fg/80">{h}</Mono>
        </p>
      ))}
    </div>
    <div className="mt-8 grid grid-cols-12 gap-1.5">
      <div className="col-span-7 sheet overflow-hidden">
        <div className="relative h-[200px] overflow-hidden px-8 pt-10">
          <SpectrumWordmark />
        </div>
        <p className="border-t border-fg/[0.07] px-5 py-3 text-[11.5px] text-fg/50">The wordmark filled with the spectrum. On the site it sits at the foot of every page, cropped by the page edge.</p>
      </div>
      <div className="col-span-5 sheet p-5 flex flex-col justify-between">
        <div>
          <p className="t-label text-fg/45">A progress line</p>
          <div className="relative mt-6 h-px bg-fg/15">
            <span className="absolute left-0 -top-px h-[3px] w-[62%] rounded-full spectrum" />
          </div>
          <div className="mt-4 grid grid-cols-5 text-[11px] text-fg/50">
            {['Listen', 'Shape', 'Build', 'Launch', 'Stay'].map((s, i) => (
              <span key={s}>
                <span className="tabular-nums text-fg/35">0{i + 1}</span> {s}
              </span>
            ))}
          </div>
        </div>
        <p className="text-[11.5px] leading-relaxed text-fg/55">Film grain: on screen, a fractal noise layer at 20% over every aura (left out of print). On a pale end of a gradient, add the soft scrim (aura-scrim-top or bottom) before setting white text.</p>
      </div>
    </div>
  </Page>
);

const Type = () => (
  <Page n={9} section="Type">
    <Head index="06" label="Type" title={<>Urbanist, set <Em>light and tight.</Em></>} intro="One geometric family for everything people read. Geist Mono only for code, IDs and file names. No serif, no italics for emphasis: the quiet half of a title is set in grey instead." />
    <div className="mt-8 grid grid-cols-12 gap-1.5">
      <div className="col-span-7 sheet p-7 flex flex-col">
        <div className="flex items-start justify-between">
          <p className="text-[150px] leading-[0.85] tracking-[-0.05em] font-[330]">Aa</p>
          <div className="text-right">
            <p className="text-[22px] tracking-[-0.02em] font-[450]">Urbanist Variable</p>
            <p className="mt-1 text-[12px] text-fg/50">Weights 300 to 600 · open licence (Google Fonts)</p>
          </div>
        </div>
        <p className="mt-6 text-[20px] leading-snug tracking-[-0.01em] font-[400] text-fg/80">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 · ↗ % / ( ) ’ “ ” &amp;</p>
        <div className="mt-auto flex items-end gap-6 pt-6">
          {[300, 380, 420, 500, 600].map((w) => (
            <p key={w} className="flex flex-col">
              <span className="text-[30px] tracking-[-0.03em]" style={{ fontWeight: w }}>Health</span>
              <Mono className="text-fg/45">{w}</Mono>
            </p>
          ))}
        </div>
      </div>
      <div className="col-span-5 flex flex-col gap-1.5">
        <div className="sheet p-6 flex-1">
          <p className="t-label text-fg/45">The two-tone title</p>
          <p className="mt-4 text-[34px] leading-[1.02] tracking-[-0.032em] font-[390]">
            Health AI, with <Em>people in charge.</Em>
          </p>
          <p className="mt-4 text-[11.5px] leading-relaxed text-fg/55">The second half of a title, in graphite at 40% (62% on aura). It carries the promise; the first half carries the subject.</p>
        </div>
        <div className="rounded-tile bg-[#161616] p-6 text-[#F4F4F2]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">Geist Mono</p>
          <p className="mt-3 font-mono text-[13px] leading-[1.7]">
            <span className="text-honey">const</span> report = <span className="text-honey">await</span> nostavia.reports.<span className="text-[#A9BFCE]">decode</span>(file)
          </p>
          <p className="mt-3 text-[11.5px] text-white/50">Code, IDs, file names, version numbers.</p>
        </div>
      </div>
    </div>
  </Page>
);

const TypeScale = () => (
  <Page n={10} section="Type scale">
    <Head index="07" label="Type scale" title={<>One size <Em>per level.</Em></>} intro="Screen sizes scale with the window between the two values. Document sizes are for A4 PDFs, agreements and printed work. Spec: weight · line height · letter spacing." />
    <ul className="mt-7 border-t border-fg/10">
      <li className="grid grid-cols-[110px_1fr_110px_80px_150px_190px] gap-4 py-2 text-[10.5px] text-fg/40 border-b border-fg/10">
        <span>Level</span>
        <span>Sample</span>
        <span>Screen</span>
        <span>Document</span>
        <span>Spec</span>
        <span>Use</span>
      </li>
      {typeScale.map((t, i) => {
        const size = [46, 36, 30, 20, 16, 14, 12, 40][i];
        const weight = [380, 390, 390, 500, 420, 420, 500, 300][i];
        return (
          <li key={t.name} className="grid grid-cols-[110px_1fr_110px_80px_150px_190px] gap-4 items-center border-b border-fg/10 py-2.5">
            <span className="text-[12.5px] font-[500]">{t.name}</span>
            <span className="truncate" style={{ fontSize: size, fontWeight: weight, letterSpacing: size > 24 ? '-0.035em' : '-0.01em', lineHeight: 1.05, color: t.name === 'Body' || t.name === 'Lead' ? 'rgb(21 21 21 / 0.6)' : t.name === 'Label' ? 'rgb(21 21 21 / 0.5)' : undefined }}>
              {t.sample}
            </span>
            <Mono className="text-fg/70">{t.web}</Mono>
            <Mono className="text-fg/70">{t.doc}</Mono>
            <Mono className="text-fg/55">{t.spec}</Mono>
            <span className="text-[11.5px] text-fg/55">{t.use}</span>
          </li>
        );
      })}
    </ul>
  </Page>
);

const Parts = () => (
  <Page n={11} section="Parts">
    <Head index="08" label="Parts" title={<>Buttons, links, <Em>labels and chips.</Em></>} intro="The same few parts on every product. Buttons are soft rectangles with the house arrow ↗; on hover the primary fills with honey from below." />
    <div className="mt-8 grid grid-cols-12 gap-1.5">
      <div className="col-span-7 sheet p-6">
        <p className="t-label text-fg/45">Buttons</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Button href="#" size="lg">Book a demo</Button>
          <Button href="#" size="lg" variant="secondary">See how it works</Button>
          <Button href="#" size="sm">Small</Button>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="relative inline-flex h-[52px] items-center gap-2.5 overflow-hidden rounded-[10px] bg-honey px-6 text-[15.5px] font-medium text-graphite">
            Book a demo <Arrow diagonal className="opacity-70" />
          </span>
          <span className="text-[11.5px] text-fg/50 max-w-[30ch]">Primary on hover: honey rises from below, the label rolls up.</span>
        </div>
        <p className="mt-6 text-[11.5px] leading-relaxed text-fg/55">
          Heights 36 / 44 / 52 px · corner 10 px · label 14–15.5 px, weight 500. One primary per view. Secondary is graphite at 6%. On aura, the primary turns white.
        </p>
      </div>
      <AuraTile tone="deep" className="col-span-5 flex flex-col justify-between p-6">
        <TileHead label="On aura" />
        <div className="flex flex-wrap gap-2">
          <Button href="#" size="lg">Book a demo</Button>
          <Button href="#" size="lg" variant="secondary" className="!bg-white/15 ring-1 ring-inset ring-white/30">Pick a time</Button>
        </div>
      </AuraTile>
      <div className="col-span-4 sheet p-6">
        <p className="t-label text-fg/45">Section label</p>
        <div className="mt-5"><Label index="03">NostaviaOS · Modules</Label></div>
        <p className="mt-5 t-label text-fg/45">Text link</p>
        <div className="mt-3"><TextLink to="/">Visit the Trust Center</TextLink></div>
        <p className="mt-5 t-label text-fg/45">Sample note</p>
        <div className="mt-2"><SampleNote /></div>
      </div>
      <div className="col-span-8 sheet p-6">
        <p className="t-label text-fg/45">Aura chips: the icon of every card, in its product’s tone</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {([
            ['forest', HeartPulse],
            ['ember', Smartphone],
            ['slate', ShieldCheck],
            ['deep', Layers],
            ['sun', Activity],
            ['honey', BarChart3],
            ['sage', Users],
            ['slate', KeyRound],
          ] as [AuraTone, React.ElementType][]).map(([tone, Icon], i) => (
            <AuraChip key={i} tone={tone}>
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
            </AuraChip>
          ))}
          <span className="mx-2 h-8 w-px bg-fg/10" />
          <IconSquare size={44}><Settings className="h-[18px] w-[18px]" strokeWidth={1.4} /></IconSquare>
        </div>
        <p className="mt-5 text-[11.5px] leading-relaxed text-fg/55">44 px, 8 px corners, white line icon at 1.3 stroke (Lucide). The grey square on the right is only for controls such as a tool rail, never for content.</p>
      </div>
    </div>
  </Page>
);

const Tiles = () => (
  <Page n={12} section="Tiles and readings">
    <Head index="09" label="Tiles and readings" title={<>Three surfaces, <Em>one anatomy.</Em></>} intro="An aura tile, a sheet, a reading. Each has its label at the top, its subject in the middle and its detail at the bottom." />
    <div className="mt-8 grid grid-cols-12 gap-1.5 h-[420px]">
      <AuraTile tone="forest" scrim="bottom" className="col-span-4 flex flex-col p-5">
        <TileHead label="Biological age" aside={<span>Sample data</span>} />
        <div className="mt-3 flex items-end justify-between">
          <Reading value="34" unit="years" />
          <p className="pb-1 text-[14px] text-fg/90">−4 <span className="text-[11px] text-fg/70">years</span></p>
        </div>
        <Vessel className="relative mx-auto mt-2 w-[52%] flex-1" />
        <div className="mt-3 flex justify-between text-[12px]"><span>Younger</span><span className="text-fg/55">Older</span></div>
      </AuraTile>
      <div className="col-span-4 flex flex-col gap-1.5">
        <div className="sheet flex flex-1 flex-col justify-between p-5">
          <AuraChip tone="ember"><LayoutDashboard className="h-[18px] w-[18px]" strokeWidth={1.3} /></AuraChip>
          <div>
            <h3 className="text-[19px] font-[500] tracking-[-0.015em]">Doctor portals</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-fg/55">Portals your doctors actually want to open.</p>
          </div>
        </div>
        <AuraTile tone="sun" className="flex flex-1 flex-col p-5">
          <TileHead label="Blood oxygen" arrow />
          <div className="mt-1 flex items-start justify-between">
            <Reading value="99" unit="%" size="md" />
            <span className="pt-2 text-[14px]">Normal</span>
          </div>
        </AuraTile>
      </div>
      <div className="col-span-4 sheet relative overflow-hidden">
        <p className="absolute left-5 top-5 t-label text-fg/45">The reading callout</p>
        <Hotspot value="58" unit="bpm" name="Resting heart rate" state="Optimal" side="right" style={{ left: '16%', top: '46%', transform: 'translate(-17px, -50%)' }} />
        <p className="absolute bottom-5 left-5 right-5 text-[11.5px] leading-relaxed text-fg/55">A honey point in a frosted halo, a hairline leader, the number, its name and its state. Used to pin readings to people, objects and charts.</p>
      </div>
    </div>
  </Page>
);

const LineArt = () => {
  const art: { tone: AuraTone; name: string; el: React.ReactNode }[] = [
    { tone: 'forest', name: 'Globe', el: <Globe className="h-[150px] w-[150px]" /> },
    { tone: 'deep', name: 'Vessel', el: <Vessel className="h-[160px] w-[96px]" /> },
    { tone: 'sun', name: 'Helix', el: <Helix className="h-[70px] w-[200px]" /> },
    { tone: 'ember', name: 'Arc scale', el: <ArcScale className="h-[130px] w-[210px]" /> },
    { tone: 'honey', name: 'Orb', el: <Orb className="h-[140px] w-[140px]" /> },
    { tone: 'sage', name: 'Cone', el: <Cone className="h-[140px] w-[134px]" /> },
    { tone: 'slate', name: 'Ripple', el: <Ripple className="h-[140px] w-[140px]" /> },
    { tone: 'ember', name: 'Blueprint', el: <Blueprint className="h-[150px] w-[200px]" /> },
  ];
  return (
    <Page n={13} section="Line art">
      <Head index="10" label="Line art" title={<>White hairlines, <Em>a honey point.</Em></>} intro="Each drawing is a reading turned into a shape. White strokes at 0.8 px (faint lines at 40%), one honey point, and slow motion on screen. One drawing per tile." />
      <ul className="mt-7 grid grid-cols-4 gap-1.5">
        {art.map((a) => (
          <AuraTile key={a.name} as="li" tone={a.tone} className="flex h-[232px] flex-col p-4">
            <TileHead label={a.name} />
            <div className="flex flex-1 items-center justify-center">{a.el}</div>
          </AuraTile>
        ))}
      </ul>
    </Page>
  );
};

const Shape = () => (
  <Page n={14} section="Shape, space and motion">
    <Head index="11" label="Shape, space and motion" title={<>Calm shapes, <Em>generous space.</Em></>} intro="Tiles sit close together like a dashboard. Sections breathe far apart. Photos are natural and softened. Movement is slow enough to feel physical." />
    <div className="mt-8 grid grid-cols-12 gap-1.5">
      <div className="col-span-4 sheet p-6">
        <p className="t-label text-fg/45">Corners</p>
        <div className="mt-5 flex items-end gap-4">
          {[['8 px', 'Tiles, sheets, chips', 'rounded-tile'], ['10 px', 'Buttons', 'rounded-[10px]'], ['14 px', 'Forms, large frames', 'rounded-panel']].map(([r, u, c]) => (
            <div key={r} className="flex flex-col">
              <div className={cn('h-[64px] w-[64px] border border-fg/25 bg-canvas', c)} />
              <Mono className="mt-2 text-fg/80">{r}</Mono>
              <span className="text-[11px] text-fg/50 max-w-[10ch]">{u}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-4 sheet p-6">
        <p className="t-label text-fg/45">Space</p>
        <ul className="mt-4 space-y-2 text-[12.5px]">
          {[['6 px', 'Between tiles and sheets'], ['20–32 px', 'Inside a tile or sheet'], ['56–80 px', 'Title to content'], ['70–170 px', 'Between sections'], ['1440 px', 'Widest page, 12 columns'], ['16–48 px', 'Page side gutters']].map(([v, u]) => (
            <li key={v} className="flex items-baseline justify-between border-b border-fg/[0.07] pb-2"><Mono className="text-fg/80">{v}</Mono><span className="text-fg/55">{u}</span></li>
          ))}
        </ul>
      </div>
      <div className="col-span-4 sheet p-6">
        <p className="t-label text-fg/45">Motion</p>
        <ul className="mt-4 space-y-2 text-[12.5px]">
          {[['Ease', 'cubic-bezier(.22,1,.36,1)'], ['Reveal', 'fade up 28 px, 1.1 s'], ['Titles', 'word by word, 1.05 s'], ['Drawings', 'one line draw, then drift'], ['Hover', '0.3–0.7 s'], ['Never', 'racing dots, bounces, tilt']].map(([v, u]) => (
            <li key={v} className="flex items-baseline justify-between border-b border-fg/[0.07] pb-2"><span className="text-fg/80">{v}</span><Mono className="text-fg/55">{u}</Mono></li>
          ))}
        </ul>
      </div>
      <div className="col-span-5 relative h-[220px] overflow-hidden rounded-tile">
        <img src="/photos/industry-labs.jpg" alt="" className="photo absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b1a17]/70 via-transparent to-transparent" />
        <p className="absolute bottom-4 left-5 t-label text-white/90">Photography: real, natural, softened</p>
      </div>
      <div className="col-span-7 sheet p-6 flex flex-col justify-between">
        <p className="text-[13px] leading-relaxed text-fg/65">
          Real people and real work, never staged stock smiles or AI images. Every photo gets the house treatment: <Mono className="text-fg/85">saturate(.58) sepia(.12) contrast(.95) brightness(1.06)</Mono>, and a graphite gradient from the bottom wherever text sits on it.
        </p>
        <p className="text-[13px] leading-relaxed text-fg/65">
          Product mockups are flat and facing the viewer, floating free on the canvas, never boxed. Every product view carries a “Sample data” note.
        </p>
      </div>
    </div>
  </Page>
);

/* An A4 agreement page at 50%: how the theme sets a document. */
const AgreementSheet = () => (
  <div className="relative h-[594px] w-[420px] shrink-0 overflow-hidden rounded-[3px] border border-fg/[0.09] bg-white" data-theme="white">
    <div className="absolute inset-x-0 top-0 h-[3px] spectrum" />
    <div className="px-[34px] pt-[30px]">
      <div className="flex items-center justify-between">
        <Logo className="h-[10px]" />
        <span className="text-[6.5px] text-fg/45">Data processing agreement · Ref. NV-DPA-001</span>
      </div>
      <p className="mt-[46px] flex items-center gap-1.5 text-[6.5px] font-medium text-fg/50">
        <span className="h-[1px] w-3 bg-honey-500" />
        Agreement
      </p>
      <p className="mt-2 text-[22px] leading-[1.02] tracking-[-0.035em] font-[380]">
        Data processing <span className="text-fg/40">agreement.</span>
      </p>
      <div className="mt-5 grid grid-cols-2 gap-[3px] text-[6.5px]">
        {[['Between', 'Nostavia Technologies Pvt. Ltd.'], ['And', 'Customer name'], ['Effective', 'On signature'], ['Region', 'India']].map(([k, v]) => (
          <div key={k} className="rounded-[2px] border border-fg/[0.08] bg-canvas-50 px-2 py-1.5">
            <p className="text-fg/45">{k}</p>
            <p className="mt-0.5 text-[7px] text-fg/85">{v}</p>
          </div>
        ))}
      </div>
      {[
        ['1', 'What this agreement covers', 'This agreement sets out how Nostavia processes personal and health data on the customer’s behalf when the customer uses NostaviaOS or a Studio build.'],
        ['2', 'Where data is kept', 'Data is kept in the region the customer works in. Each customer’s data is kept apart from every other customer’s.'],
        ['3', 'People in charge', 'Nostavia supports the customer’s work. It does not make clinical decisions; clinicians do.'],
      ].map(([n, t, b]) => (
        <div key={n} className="mt-4 grid grid-cols-[14px_1fr] gap-1 border-t border-fg/[0.08] pt-2.5">
          <span className="text-[6.5px] tabular-nums text-fg/35">{n}.</span>
          <div>
            <p className="text-[8.5px] font-[500] tracking-[-0.01em]">{t}</p>
            <p className="mt-1 text-[6.6px] leading-[1.55] text-fg/70">{b}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="absolute inset-x-[34px] bottom-[22px] flex items-center justify-between border-t border-fg/[0.08] pt-2 text-[5.8px] text-fg/40">
      <span>Nostavia Technologies Pvt. Ltd. · nostaviahealth.com</span>
      <span className="tabular-nums">1 / 6</span>
    </div>
  </div>
);

const Documents = () => (
  <Page n={15} section="Documents and agreements">
    <Head index="12" label="Documents and agreements" title={<>Documents, <Em>in the same voice.</Em></>} />
    <div className="mt-6 flex gap-10">
      <AgreementSheet />
      <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-0 content-start">
        {[
          ['Page', 'A4 portrait. Margins 22 mm sides, 20 mm top, 18 mm bottom. White page (#FFFFFF) for anything printed or signed.'],
          ['Header', 'Wordmark 5 mm high, left. Document name and reference, right, label size. Repeated on every page.'],
          ['Cover rule', 'A 1 mm spectrum line across the top of the first page only. No other gradient in an agreement.'],
          ['Title', 'Title 1 (30 pt, weight 380), quiet half in graphite 40%. Above it, the label with a short honey rule.'],
          ['Clauses', 'Numbered in graphite 35%, title in Title 3 (14 pt, 500), body 10 pt at 1.55, graphite 85%. A hairline above each clause.'],
          ['Key terms', 'Parties, dates and region in small sheets (hairline, 2 mm corners) under the title.'],
          ['Footer', 'Legal name and website left, page “1 / 6” right, 7.5 pt graphite 40%, hairline above.'],
          ['Colour', 'Graphite and honey only inside. Tables use hairlines, never filled header rows. Status colours only for status.'],
        ].map(([t, b]) => (
          <div key={t} className="border-t border-fg/10 py-3">
            <p className="text-[13px] font-[500] tracking-[-0.01em]">{t}</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-fg/60">{b}</p>
          </div>
        ))}
        <p className="col-span-2 mt-3 text-[11px] leading-relaxed text-fg/45">The agreement shown is a layout sample; its wording is placeholder, not legal text. Proposals and reports follow the same rules, and may use one aura tile on the cover.</p>
      </div>
    </div>
  </Page>
);

/* A portal screen in the theme: canvas, sheets, aura readings, graphite type. */
const PortalMock = () => (
  <div data-theme="canvas" className="relative flex h-[520px] overflow-hidden rounded-panel border border-fg/[0.09] bg-canvas">
    <aside className="flex w-[176px] shrink-0 flex-col border-r border-fg/[0.07] p-4">
      <Logo className="h-[13px] ml-1 mt-1 self-start" />
      <ul className="mt-7 space-y-0.5 text-[12.5px]">
        {[
          [LayoutDashboard, 'Overview', true],
          [FileText, 'Reports', false],
          [Users, 'Patients', false],
          [Calendar, 'Follow-ups', false],
          [BookOpen, 'Modules', false],
          [Settings, 'Settings', false],
        ].map(([Icon, l, on]) => {
          const I = Icon as React.ElementType;
          return (
            <li key={l as string} className={cn('relative flex items-center gap-2.5 rounded-[7px] px-2.5 py-2', on ? 'bg-white text-fg ring-1 ring-fg/[0.07]' : 'text-fg/55')}>
              {on && <span className="absolute -left-4 h-4 w-[2px] rounded-full bg-honey-500" />}
              <I className="h-[15px] w-[15px]" strokeWidth={1.4} />
              {l as string}
            </li>
          );
        })}
      </ul>
      <div className="mt-auto sheet p-3">
        <p className="text-[11px] text-fg/50">Your lab · Admin</p>
      </div>
    </aside>
    <main className="min-w-0 flex-1 p-5">
      <div className="flex items-center justify-between">
        <div>
          <SampleNote />
          <p className="mt-1 whitespace-nowrap text-[22px] leading-none tracking-[-0.03em] font-[390]">
            Reports <span className="em">this week</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-[150px] items-center gap-2 rounded-[8px] border border-fg/[0.08] bg-white px-3 text-[12px] text-fg/40">
            <Search className="h-3.5 w-3.5" /> Search reports
          </span>
          <Button href="#" size="sm">New report</Button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-1.5">
        <AuraTile tone="forest" scrim="bottom" className="flex h-[150px] flex-col p-4">
          <TileHead label="Reports decoded" arrow />
          <Reading value="248" size="md" className="mt-auto" />
        </AuraTile>
        <AuraTile tone="ember" className="flex h-[150px] flex-col p-4">
          <TileHead label="Outliers to review" arrow />
          <div className="mt-auto flex items-end justify-between">
            <Reading value="12" size="md" />
            <Helix className="h-[40px] w-[120px]" strands={3} />
          </div>
        </AuraTile>
        <AuraTile tone="slate" className="flex h-[150px] flex-col p-4">
          <TileHead label="Re-tests booked" arrow />
          <div className="mt-auto flex items-end justify-between">
            <Reading value="31" size="md" />
            <Ripple className="h-[64px] w-[64px]" rings={4} />
          </div>
        </AuraTile>
      </div>
      <div className="mt-1.5 sheet">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_0.9fr] gap-3 border-b border-fg/[0.07] px-4 py-2.5 text-[11px] text-fg/45">
          <span>Patient</span>
          <span>Panel</span>
          <span>Marker</span>
          <span>State</span>
        </div>
        {[
          ['Patient 1042', 'Lipid profile', 'LDL 96 mg/dL', 'In range', 'live'],
          ['Patient 1043', 'HbA1c', '5.4 %', 'In range', 'live'],
          ['Patient 1044', 'Vitamin panel', 'Vit D 18 ng/mL', 'Review', 'wait'],
          ['Patient 1045', 'Thyroid', 'TSH 6.1 mIU/L', 'Outlier', 'alert'],
        ].map(([p, pn, m, s, k]) => (
          <div key={p} className="grid grid-cols-[1.5fr_1fr_1fr_0.9fr] items-center gap-3 border-b border-fg/[0.05] px-4 py-2.5 text-[12.5px] last:border-0">
            <span className="flex items-center gap-2"><Mono className="text-fg/45">{p.split(' ')[1]}</Mono> {p.split(' ')[0]}</span>
            <span className="text-fg/70">{pn}</span>
            <span className="tabular-nums text-fg/85">{m}</span>
            <span className="flex items-center gap-2 text-[12px]">
              <span className={cn('h-1.5 w-1.5 rounded-full', k === 'live' && 'bg-signal-live', k === 'wait' && 'bg-signal-wait', k === 'alert' && 'bg-signal-alert')} />
              {s}
            </span>
          </div>
        ))}
      </div>
    </main>
  </div>
);

const Portals = () => (
  <Page n={16} section="Portals and products">
    <div className="grid grid-cols-12 gap-8 h-full">
      <div className="col-span-4 flex flex-col">
        <Label index="13">Portals and products</Label>
        <h2 className="mt-4 text-[36px] leading-[1.02] tracking-[-0.032em] font-[390]">
          Every portal, <Em>the same house.</Em>
        </h2>
        <ul className="mt-6 space-y-0">
          {[
            ['Ground', 'Canvas page, white sheets for content, a sidebar on canvas with a hairline.'],
            ['Readings', 'Key numbers in aura tiles, in the product’s tone, with a drawing where there is room.'],
            ['Tables', 'Inside a sheet. Hairline rows, labels at 45%, numbers tabular. Status as a small mark and a word.'],
            ['Active', 'White pill with a hairline and a short honey rule. One primary button per screen.'],
            ['Customer brand', 'Studio builds can carry the customer’s colours and logo; keep the type, sheets and spacing.'],
          ].map(([t, b]) => (
            <li key={t} className="border-t border-fg/10 py-2.5">
              <p className="text-[12.5px] font-[500]">{t}</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-fg/55">{b}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-8 flex flex-col justify-center">
        <PortalMock />
        <p className="mt-3 text-[11px] text-fg/45">A layout sample with sample data. Mono for record IDs; Urbanist for everything else.</p>
      </div>
    </div>
  </Page>
);

const Words = () => (
  <Page n={17} section="Words">
    <Head index="14" label="Words" title={<>Plain words, <Em>said once.</Em></>} intro="How we write on the site, in portals and in documents. Short sentences, customer words, no hype." />
    <div className="mt-8 grid grid-cols-12 gap-1.5">
      <div className="col-span-6 sheet p-6">
        <p className="t-label text-fg/45">Do</p>
        <ul className="mt-3">
          {[
            'Write for the customer: labs, clinics, hospitals, wellness and health apps.',
            'Say what it does for them: “Lab reports patients understand.”',
            'Use sentence case everywhere, including buttons and labels.',
            'Name products exactly: NostaviaOS, Studio. Bees by their job only.',
            'Mark every product view “Sample data”.',
            'Carry the safety line where we describe what Nostavia does.',
          ].map((t) => (
            <li key={t} className="border-t border-fg/[0.07] py-2 text-[12.5px] leading-snug text-fg/75">{t}</li>
          ))}
        </ul>
      </div>
      <div className="col-span-6 sheet p-6">
        <p className="t-label text-signal-alert">Don’t</p>
        <ul className="mt-3">
          {[
            'Business numbers: users, reports processed, revenue, module counts.',
            'Customer names in copy, case studies or quotes. (The logo strip stays.)',
            'Certifications or standards we do not hold.',
            'Clinical claims: never diagnose, prescribe or set doses.',
            '“Superintelligence” anywhere but the main headline.',
            'Exclamation marks, emoji, all caps, or dots before text.',
          ].map((t) => (
            <li key={t} className="border-t border-fg/[0.07] py-2 text-[12.5px] leading-snug text-fg/75">{t}</li>
          ))}
        </ul>
      </div>
      <AuraTile tone="slate" className="col-span-12 flex items-center gap-6 px-6 py-5">
        <Ripple className="h-[64px] w-[64px] shrink-0" rings={5} />
        <div>
          <p className="t-label text-fg/75">The safety line</p>
          <p className="mt-1.5 text-[17px] tracking-[-0.01em]">Nostavia supports your team’s work. It does not make clinical decisions; clinicians do.</p>
        </div>
      </AuraTile>
    </div>
  </Page>
);

/* ── Appendix: the kit as code, for AI tools ─────────────────────────────── */

const kitFiles = [
  { name: 'README-for-AI.md', what: 'Handoff note: how an AI tool should use this kit', src: kitReadme },
  { name: 'nostavia-theme.css', what: 'The whole theme as plain CSS: tokens, type, sheet, aura, parts', src: kitCss },
  { name: 'tailwind.preset.js', what: 'The same tokens for Tailwind CSS v3 projects', src: kitPreset },
  { name: 'components.tsx', what: 'React parts, including the turning globe', src: kitComponents },
  { name: 'document-template.html', what: 'A4 agreement and proposal layout, print to PDF from Chrome', src: kitDocument },
];

const LINES_PER_PAGE = 60;
const APPENDIX_START = 18;

type CodeChunk = { file: (typeof kitFiles)[number]; part: number; parts: number; text: string };

const codeChunks: CodeChunk[] = kitFiles.flatMap((file) => {
  const lines = file.src.replace(/\n$/, '').split('\n');
  const parts = Math.ceil(lines.length / LINES_PER_PAGE);
  return Array.from({ length: parts }, (_, i) => ({
    file,
    part: i + 1,
    parts,
    text: lines.slice(i * LINES_PER_PAGE, (i + 1) * LINES_PER_PAGE).join('\n'),
  }));
});

const firstPageOf = (name: string) => APPENDIX_START + 1 + codeChunks.findIndex((c) => c.file.name === name);

const AppendixIntro = () => (
  <Page n={APPENDIX_START} section="Code for AI tools">
    <Head
      index="15"
      label="Code for AI tools"
      title={<>The theme, <Em>as code.</Em></>}
      intro="Everything in this guide, as files an AI tool can use directly. The pages that follow hold each file in full, as plain selectable text. Copy it out exactly; do not retype it."
    />
    <div className="mt-8 grid grid-cols-12 gap-1.5">
      <div className="col-span-5 sheet p-6">
        <p className="t-label text-fg/45">How to use it</p>
        <ol className="mt-3">
          {[
            'Give the AI the handoff note and nostavia-theme.css first. They hold the rules and every value.',
            'For React or Tailwind projects, add tailwind.preset.js and components.tsx.',
            'For agreements, proposals and reports, start from document-template.html.',
            'Use the wordmark file (logo.png); never retype the logo.',
            'Ask the AI to check its work against the eight rules on page 03.',
          ].map((t, i) => (
            <li key={t} className="grid grid-cols-[22px_1fr] border-t border-fg/[0.07] py-2.5 text-[12.5px] leading-snug text-fg/75">
              <span className="tabular-nums text-fg/35">{i + 1}.</span>
              {t}
            </li>
          ))}
        </ol>
      </div>
      <div className="col-span-7 sheet">
        <div className="grid grid-cols-[210px_1fr_60px] gap-4 border-b border-fg/[0.07] px-5 py-3 text-[11px] text-fg/45">
          <span>File</span>
          <span>What it is</span>
          <span className="text-right">Page</span>
        </div>
        {kitFiles.map((f) => (
          <div key={f.name} className="grid grid-cols-[210px_1fr_60px] items-baseline gap-4 border-b border-fg/[0.05] px-5 py-3 last:border-0">
            <Mono className="!text-[11.5px] text-fg/85">{f.name}</Mono>
            <span className="text-[12.5px] text-fg/65">{f.what}</span>
            <span className="text-right text-[12px] tabular-nums text-fg/45">{String(firstPageOf(f.name)).padStart(2, '0')}</span>
          </div>
        ))}
        <p className="px-5 pb-4 pt-2 text-[11.5px] leading-relaxed text-fg/50">
          The same files sit beside this PDF in the brand kit folder, with logo.png. They are written from the live website, so they match it exactly.
        </p>
      </div>
    </div>
  </Page>
);

const CodePage: React.FC<{ chunk: CodeChunk; n: number }> = ({ chunk, n }) => (
  <Page n={n} section="Code for AI tools">
    <div className="flex items-baseline justify-between border-b border-fg/10 pb-3">
      <p className="flex items-baseline gap-3">
        <Mono className="!text-[14px] text-fg">{chunk.file.name}</Mono>
        <span className="text-[12px] text-fg/50">{chunk.file.what}</span>
      </p>
      <span className="text-[11.5px] tabular-nums text-fg/45">
        Part {chunk.part} of {chunk.parts}
      </span>
    </div>
    <pre className="mt-3 whitespace-pre font-mono text-[7.6px] leading-[9.8px] tracking-normal text-fg/90" style={{ fontFeatureSettings: '"liga" 0, "calt" 0, "kern" 0', fontVariantLigatures: 'none' }}>{chunk.text}</pre>
  </Page>
);

const Back = () => (
  <Page n={APPENDIX_START + codeChunks.length + 1} bare theme="canvas">
    <div className="absolute inset-x-0 top-0 p-14">
      <Logo className="h-[22px]" />
      <div className="mt-[150px] grid grid-cols-12 gap-8 items-end">
        <p className="col-span-7 text-[46px] leading-[1.02] tracking-[-0.035em] font-[380]">
          The superintelligence <Em>behind modern healthcare.</Em>
        </p>
        <div className="col-span-4 col-start-9 text-[12.5px] leading-relaxed text-fg/55">
          <p>Questions about the theme, or a part that is missing: write to contact@nostaviahealth.com.</p>
          <p className="mt-3">This guide is built from the website itself (src/brand). Change the site, then make the guide again.</p>
        </div>
      </div>
    </div>
    <div className="absolute inset-x-14 bottom-0 translate-y-[22%]">
      <SpectrumWordmark />
    </div>
  </Page>
);

export const BrandGuide: React.FC = () => {
  return (
    <StillArt.Provider value>
      <style>{printCss}</style>
      <Cover />
      <Contents />
      <Rules />
      <LogoPage />
      <ColourNeutrals />
      <ColourProduct />
      <Auras />
      <Spectrum />
      <Type />
      <TypeScale />
      <Parts />
      <Tiles />
      <LineArt />
      <Shape />
      <Documents />
      <Portals />
      <Words />
      <AppendixIntro />
      {codeChunks.map((c, i) => (
        <CodePage key={`${c.file.name}-${c.part}`} chunk={c} n={APPENDIX_START + 1 + i} />
      ))}
      <Back />
    </StillArt.Provider>
  );
};
