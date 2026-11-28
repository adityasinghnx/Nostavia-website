import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { Arrow } from '../ui/primitives';
import { StillArt } from './art';
import { AuraVector } from './AuraVector';

/* ─────────────────────────────────────────────────────────────────────────────
 * Aura kit: the pieces every page is built from.
 *   AuraTile   a gradient reading tile (forest, sun, ember, honey, sage, slate, mist)
 *   TileHead   the tile's small label, with an optional ↗
 *   Reading    a big thin number with its unit
 *   Hotspot    a honey point in a frosted halo, with a reading beside it
 *   IconSquare a rounded-square control, as on the dashboard's tool rail
 * ──────────────────────────────────────────────────────────────────────────── */

export type AuraTone = 'forest' | 'deep' | 'sun' | 'ember' | 'honey' | 'sage' | 'slate' | 'mist';

const toneClass: Record<AuraTone, string> = {
  forest: 'aura-forest',
  deep: 'aura-deep',
  sun: 'aura-sun',
  ember: 'aura-ember',
  honey: 'aura-honey',
  sage: 'aura-sage',
  slate: 'aura-slate',
  mist: 'aura-mist',
};

type TileProps = {
  tone: AuraTone;
  className?: string;
  children: React.ReactNode;
  to?: string;
  as?: 'div' | 'li' | 'article';
  label?: string;
  /** Shade the top or bottom for text that sits on a pale part of the gradient. */
  scrim?: 'top' | 'bottom';
};

/** A gradient tile. Light text on every tone except mist. Pass `to` to make the whole tile a link. */
export const AuraTile: React.FC<TileProps> = ({ tone, className, children: content, to, as = 'div', label, scrim }) => {
  // In still mode (print), the gradient is drawn as vector SVG so it prints cleanly.
  const still = useContext(StillArt);
  const classes = cn('aura rounded-tile', toneClass[tone], scrim && `aura-scrim-${scrim}`, still && 'aura-vector', className);
  const children = still ? (
    <>
      <AuraVector tone={tone} />
      {content}
    </>
  ) : (
    content
  );
  const theme = tone === 'mist' ? 'white' : 'aura';
  if (to) {
    const inner = (
      <Link to={to} aria-label={label} data-theme={theme} className={cn(classes, 'group block transition-[transform,box-shadow] duration-700 ease-out hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]')}>
        {children}
      </Link>
    );
    return as === 'li' ? <li className="list-none">{inner}</li> : inner;
  }
  const Tag = as;
  return (
    <Tag data-theme={theme} className={classes}>
      {children}
    </Tag>
  );
};

export const TileHead: React.FC<{ label: React.ReactNode; aside?: React.ReactNode; arrow?: boolean; className?: string }> = ({ label, aside, arrow, className }) => (
  <div className={cn('flex items-start justify-between gap-4', className)}>
    <p className="text-[13px] leading-tight text-fg/75">{label}</p>
    <div className="flex items-center gap-3 text-[12px] text-fg/70">
      {aside}
      {arrow && <Arrow diagonal className="h-4 w-4 text-fg/85 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </div>
  </div>
);

export const Reading: React.FC<{ value: React.ReactNode; unit?: React.ReactNode; className?: string; size?: 'sm' | 'md' | 'lg' | 'xl' }> = ({ value, unit, className, size = 'lg' }) => (
  <p className={cn('flex items-baseline gap-2', className)}>
    <span
      className={cn(
        't-reading',
        size === 'sm' && 'text-[26px]',
        size === 'md' && 'text-[clamp(2rem,3vw,2.6rem)]',
        size === 'lg' && 'text-[clamp(2.6rem,4.4vw,4rem)]',
        size === 'xl' && 'text-[clamp(3.6rem,7vw,6.4rem)]',
      )}
    >
      {value}
    </span>
    {unit && <span className="text-[13px] tracking-normal text-fg/70">{unit}</span>}
  </p>
);

/** The honey point in a frosted halo. `breathe` lets the halo swell slowly. */
export const HoneyHalo: React.FC<{ className?: string; breathe?: boolean; size?: number }> = ({ className, breathe = true, size = 34 }) => (
  <span aria-hidden="true" className={cn('relative inline-grid place-items-center', className)} style={{ width: size, height: size }}>
    <span className={cn('absolute inset-0 rounded-full bg-white/45 ring-1 ring-white/70 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.25)]', breathe && 'animate-breathe')} />
    <span className="honey-dot" />
  </span>
);

/** A reading pinned to a point: number, name, state, joined to the point by a hairline. */
export const Hotspot: React.FC<{
  value: React.ReactNode;
  unit?: React.ReactNode;
  name: string;
  state?: string;
  side?: 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}> = ({ value, unit, name, state, side = 'right', className, style }) => (
  <div className={cn('absolute flex items-center gap-3', side === 'left' && 'flex-row-reverse text-right', className)} style={style}>
    <HoneyHalo />
    <span aria-hidden="true" className="hidden sm:block h-px w-10 bg-fg/20" />
    <div className={cn('flex flex-col', side === 'left' ? 'items-end' : 'items-start')}>
      <p className="t-reading text-[clamp(1.9rem,2.6vw,2.6rem)] text-fg">
        {value}
        {unit && <span className="ml-0.5 text-[0.5em] tracking-normal text-fg/40">{unit}</span>}
      </p>
      <p className="mt-1.5 border-t border-fg/15 pt-1.5 text-[14px] leading-none text-fg/85">{name}</p>
      {state && <p className="mt-2 rounded-[4px] bg-fg/[0.05] px-2 py-1 text-[11.5px] leading-none text-fg/45">{state}</p>}
    </div>
  </div>
);

export const IconSquare: React.FC<{ children: React.ReactNode; className?: string; active?: boolean; label?: string; onClick?: () => void; size?: number }> = ({ children, className, active, label, onClick, size = 36 }) => {
  const classes = cn('icon-square', active && '!bg-white !text-fg shadow-[0_4px_14px_-6px_rgba(0,0,0,0.2)] ring-1 ring-fg/[0.06]', className);
  const style = { width: size, height: size };
  return onClick ? (
    <button type="button" onClick={onClick} aria-label={label} aria-pressed={active} className={classes} style={style}>
      {children}
    </button>
  ) : (
    <span aria-hidden={label ? undefined : true} aria-label={label} className={classes} style={style}>
      {children}
    </span>
  );
};

/** The small aura: a gradient square with a white line icon. The icon of every content card, in its product's tone. */
export const AuraChip: React.FC<{ tone: AuraTone; children: React.ReactNode; size?: number; className?: string }> = ({ tone, children, size = 44, className }) => {
  const still = useContext(StillArt);
  return (
    <span
      aria-hidden="true"
      className={cn('aura inline-grid shrink-0 place-items-center rounded-[8px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18)]', toneClass[tone], still && 'aura-vector', className)}
      style={{ width: size, height: size }}
    >
      {still && <AuraVector tone={tone} />}
      {children}
    </span>
  );
};

/** "Sample data", as it travels with every product view. */
export const SampleNote: React.FC<{ className?: string; children?: React.ReactNode }> = ({ className, children = 'Sample data' }) => (
  <span className={cn('inline-flex items-center text-[11.5px] text-fg/45', className)}>
    {children}
  </span>
);
