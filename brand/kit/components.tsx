/* ==========================================================================
   NOSTAVIA BRAND THEME · components.tsx (React 18 + TypeScript)
   Needs nostavia-theme.css on the page. Uses plain class names from that file,
   plus a few Tailwind utilities (with tailwind.preset.js) for layout.
   Icons: lucide-react, strokeWidth 1.3 in chips, 1.4 elsewhere.
   ========================================================================== */
import React, { useEffect, useRef, useState } from 'react';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export type AuraTone = 'forest' | 'deep' | 'sun' | 'ember' | 'honey' | 'sage' | 'slate' | 'mist';

/* Tone meanings: forest = Human OS, ember = Studio, slate = trust, safety and developers,
   deep = closing call to action; sun, honey, sage, mist = readings and quiet panels. */

/** The house arrow, set diagonally (↗). */
export const Arrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cx('arrow', className)}
    width={16} height={16} style={{ transform: 'rotate(-45deg)' }}>
    <path d="M2.5 8h10.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.3"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Button: primary (graphite; honey rises on hover) or secondary (graphite at 6%). */
export const Button: React.FC<{
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
}> = ({ children, href, onClick, variant = 'primary', size = 'md', arrow = true }) => {
  const cls = cx('btn', `btn-${variant}`, size !== 'md' && `btn-${size}`);
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  );
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>{inner}</button>
  );
};

export const TextLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="link">
    {children} <Arrow />
  </a>
);

/** Section label: "03 —— Human OS · Modules" */
export const Label: React.FC<{ index?: string; children: React.ReactNode }> = ({ index, children }) => (
  <p className="label">
    {index && <span className="index">{index}</span>}
    {index && <span className="rule" aria-hidden="true" />}
    <span>{children}</span>
  </p>
);

/** Renders "The superintelligence *behind modern healthcare.*": the *starred* half is grey. */
export const TwoTone: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split('*').map((part, i) =>
      i % 2 ? <span key={i} className="em">{part}</span> : <React.Fragment key={i}>{part}</React.Fragment>,
    )}
  </>
);

/** The one section head: label over a honey rule, t-h2 title, intro and one link at right. */
export const SectionHead: React.FC<{
  index?: string;
  label: string;
  title: string;
  intro?: string;
  link?: { href: string; label: string };
}> = ({ index, label, title, intro, link }) => (
  <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-14 md:mb-20">
    <div className="lg:col-span-7">
      <Label index={index}>{label}</Label>
      <h2 className="t-h2 text-balance" style={{ marginTop: 24, maxWidth: '20ch' }}>
        <TwoTone text={title} />
      </h2>
    </div>
    {(intro || link) && (
      <div className="lg:col-span-5 flex flex-col items-start gap-6">
        {intro && <p className="fg-60 text-pretty" style={{ fontSize: 16, lineHeight: 1.65 }}>{intro}</p>}
        {link && <TextLink href={link.href}>{link.label}</TextLink>}
      </div>
    )}
  </div>
);

/** Sheet: white card with one hairline. Every box without colour. */
export const Sheet: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cx('sheet', className)}>{children}</div>
);

/** Aura tile: gradient + grain; label at the top, one drawing, copy at the bottom. */
export const AuraTile: React.FC<{
  tone: AuraTone;
  scrim?: 'top' | 'bottom';
  className?: string;
  children: React.ReactNode;
}> = ({ tone, scrim, className, children }) => (
  <div data-theme={tone === 'mist' ? 'white' : 'aura'}
    className={cx('aura', `aura-${tone}`, scrim && `aura-scrim-${scrim}`, className)}>
    {children}
  </div>
);

export const TileHead: React.FC<{ label: React.ReactNode; aside?: React.ReactNode; arrow?: boolean }> = ({
  label,
  aside,
  arrow,
}) => (
  <div className="tile-head">
    <span>{label}</span>
    <span style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12 }}>
      {aside}
      {arrow && <Arrow />}
    </span>
  </div>
);

/** A big thin number with its unit: 34 years, 99 %, 5.4. */
export const Reading: React.FC<{ value: React.ReactNode; unit?: string; size?: number }> = ({
  value,
  unit,
  size = 56,
}) => (
  <p style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: 0 }}>
    <span className="t-reading" style={{ fontSize: size }}>{value}</span>
    {unit && <span style={{ fontSize: 13, color: 'rgb(var(--fg) / 0.7)' }}>{unit}</span>}
  </p>
);

/** Aura chip: the icon of every content card, in its product's tone. */
export const AuraChip: React.FC<{ tone: AuraTone; children: React.ReactNode; size?: number }> = ({
  tone,
  children,
  size = 44,
}) => (
  <span aria-hidden="true" className={cx('aura', 'aura-chip', `aura-${tone}`)}
    style={{ width: size, height: size }}>
    {children}
  </span>
);

/** "Sample data": travels with every product view. */
export const SampleNote: React.FC = () => <span style={{ fontSize: 11.5, opacity: 0.45 }}>Sample data</span>;

/** Honey point in SVG, with a soft glow ring. */
export const HoneyPoint: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 5 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.6} fill="#F2D27A" opacity="0.25" />
    <circle cx={x} cy={y} r={r} fill="#F2D27A" stroke="rgba(255,255,255,0.95)" strokeWidth="1.2" />
  </g>
);

/** Reading callout: honey point in a frosted halo, hairline leader, number, name, state. */
export const Hotspot: React.FC<{ value: string; unit?: string; name: string; state?: string }> = ({
  value,
  unit,
  name,
  state,
}) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <span style={{ position: 'relative', display: 'inline-grid', placeItems: 'center',
      width: 34, height: 34 }}>
      <span className="animate-breathe" style={{ position: 'absolute', inset: 0, borderRadius: 999,
        background: 'rgba(255,255,255,0.45)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.7)' }} />
      <span className="honey-dot" />
    </span>
    <span style={{ width: 40, height: 1, background: 'rgb(var(--fg) / 0.2)' }} />
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <span className="t-reading" style={{ fontSize: 40 }}>
        {value}
        {unit && <span style={{ fontSize: '0.5em', letterSpacing: 0, opacity: 0.4 }}>{unit}</span>}
      </span>
      <span style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid rgb(var(--fg) / 0.15)',
        fontSize: 14 }}>{name}</span>
      {state && (
        <span style={{ marginTop: 8, width: 'fit-content', padding: '4px 8px', borderRadius: 4,
          background: 'rgb(var(--fg) / 0.05)', fontSize: 11.5, opacity: 0.6 }}>{state}</span>
      )}
    </span>
  </div>
);

/* --------------------------------------------------------------------------
   Globe: the signature line drawing. A true wireframe sphere, projected
   orthographically, tilted 0.32 rad towards the viewer and turning slowly on
   its axis (0.16 rad/s). Near lines white 78%, far lines white 20%, 0.8px.
   -------------------------------------------------------------------------- */
const TILT = 0.32;
const SPIN = 0.16;
const STEPS = 72;
type Pt = [number, number, number];

const project = (c: number, R: number, lat: number, lon: number): Pt => {
  const x = R * Math.cos(lat) * Math.sin(lon);
  const y = R * Math.sin(lat);
  const z = R * Math.cos(lat) * Math.cos(lon);
  return [c + x, c + y * Math.cos(TILT) + z * Math.sin(TILT), z * Math.cos(TILT) - y * Math.sin(TILT)];
};

/** The near (or far) half of a polyline, judged per step at its midpoint. */
const half = (pts: Pt[], near: boolean) => {
  let d = '';
  let pen = false;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    if ((a[2] + b[2] >= 0) === near) {
      if (!pen) d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
      d += `L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      pen = true;
    } else pen = false;
  }
  return d;
};

const globeLines = (c: number, R: number, t: number, lats = 9, meridians = 6) => {
  const lines: Pt[][] = [];
  for (let j = 1; j < lats; j++) {
    const lat = -Math.PI / 2 + (j * Math.PI) / lats;
    lines.push(Array.from({ length: STEPS + 1 }, (_, s) => project(c, R, lat, (s / STEPS) * 2 * Math.PI)));
  }
  for (let k = 0; k < meridians; k++) {
    const lon = (k * Math.PI) / meridians + t * SPIN;
    lines.push(
      Array.from({ length: STEPS + 1 }, (_, s) => {
        const u = (s / STEPS) * 2 * Math.PI;
        return u <= Math.PI
          ? project(c, R, u - Math.PI / 2, lon)
          : project(c, R, Math.PI * 1.5 - u, lon + Math.PI);
      }),
    );
  }
  return lines;
};

export const Globe: React.FC<{ size?: number; still?: boolean; dot?: boolean }> = ({
  size = 240,
  still,
  dot = true,
}) => {
  const [t, setT] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || reduce) return;
    const start = performance.now();
    const tick = (now: number) => {
      setT((now - start) / 1000);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [still]);
  const c = 120;
  const R = 100;
  const lines = globeLines(c, R, t);
  return (
    <svg viewBox="0 0 240 240" width={size} height={size} aria-hidden="true" style={{ overflow: 'visible' }}>
      <g fill="none" strokeWidth="0.8">
        {lines.map((p, i) => <path key={`b${i}`} d={half(p, false)} stroke="rgba(255,255,255,0.2)" />)}
        <circle cx={c} cy={c} r={R} stroke="rgba(255,255,255,0.78)" />
        {lines.map((p, i) => <path key={`f${i}`} d={half(p, true)} stroke="rgba(255,255,255,0.78)" />)}
      </g>
      {dot && <HoneyPoint x={c} y={c} r={5} />}
    </svg>
  );
};

/* --------------------------------------------------------------------------
   Example: a Human OS reading tile.
   <AuraTile tone="forest" scrim="bottom" className="p-5 flex flex-col h-[420px]">
     <TileHead label="Biological age" aside="Sample data" />
     <Reading value="34" unit="years" />
     <div className="flex-1 grid place-items-center"><Globe size={200} /></div>
   </AuraTile>
   -------------------------------------------------------------------------- */
