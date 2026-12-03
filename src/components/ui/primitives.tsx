import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

/* ── Arrow used across buttons and links. Diagonal (↗) is the house arrow, as on the dashboard tiles. ── */

export const Arrow: React.FC<{ className?: string; diagonal?: boolean }> = ({ className, diagonal }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn('w-4 h-4', diagonal && '-rotate-45', className)}>
    <path d="M2.5 8h10.5M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ── Buttons. Soft rounded rectangles. On hover the primary fills with the signature honey from below and its text rolls up. ── */

type ButtonProps = {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  arrow?: boolean;
  disabled?: boolean;
  /** Outside links open in a new tab unless this is false. */
  newTab?: boolean;
  /** Accessible name, when the visible label is shortened on some screens. */
  label?: string;
};

const roll = (children: React.ReactNode) => (
  <span className="relative inline-flex overflow-hidden">
    <span className="inline-block transition-transform duration-500 ease-out group-hover:-translate-y-full">{children}</span>
    <span aria-hidden="true" className="absolute inset-0 inline-block translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
      {children}
    </span>
  </span>
);

export const Button: React.FC<ButtonProps> = ({ children, to, href, onClick, type = 'button', variant = 'primary', size = 'md', className, arrow = true, disabled, newTab, label }) => {
  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2.5 rounded-[10px] font-medium tracking-[-0.005em] whitespace-nowrap select-none',
    'transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
    size === 'sm' && 'h-9 px-3.5 text-[14px]',
    size === 'md' && 'h-11 px-[18px] text-[15px]',
    size === 'lg' && 'h-[52px] px-6 text-[15.5px]',
    variant === 'primary' && 'overflow-hidden bg-fg text-bg hover:text-graphite shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_10px_24px_-14px_rgba(0,0,0,0.5)]',
    variant === 'secondary' && 'bg-fg/[0.06] text-fg hover:bg-fg/[0.1]',
    variant === 'ghost' && 'px-0 h-auto text-fg hover:text-fg/70',
    className,
  );
  const inner = (
    <>
      {variant === 'primary' && (
        <span aria-hidden="true" className="absolute inset-0 translate-y-[101%] rounded-[inherit] bg-honey transition-transform duration-500 ease-out group-hover:translate-y-0" />
      )}
      <span className="relative z-[1] inline-flex items-center gap-2.5">
        {roll(children)}
        {arrow && <Arrow diagonal className={cn('transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5', variant === 'primary' ? 'opacity-70' : 'opacity-55')} />}
      </span>
    </>
  );

  if (to) return <Link to={to} aria-label={label} className={classes}>{inner}</Link>;
  if (href) {
    const blank = newTab ?? href.startsWith('http');
    return (
      <a href={href} aria-label={label} className={classes} target={blank ? '_blank' : undefined} rel={blank ? 'noopener noreferrer' : undefined}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={label} className={classes} disabled={disabled}>
      {inner}
    </button>
  );
};

/* ── Text link with an underline that draws in. `to` for pages on the site, `href` for a plain link (same tab). ── */

export const TextLink: React.FC<{ to?: string; href?: string; children: React.ReactNode; className?: string }> = ({ to, href, children, className }) => {
  const classes = cn('group inline-flex items-center gap-2 text-[15px] font-medium text-fg', className);
  const inner = (
    <>
      <span className="relative">
        {children}
        <span className="absolute left-0 -bottom-0.5 h-px w-full bg-fg/25" />
        <span className="absolute left-0 -bottom-[3px] h-[3px] w-full origin-left scale-x-0 rounded-full bg-honey-500 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </span>
      <Arrow diagonal className="transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );
  return href ? (
    <a href={href} className={classes}>
      {inner}
    </a>
  ) : (
    <Link to={to ?? '/'} className={classes}>
      {inner}
    </Link>
  );
};

/* ── Section label: "01 — What we offer" ── */

export const Label: React.FC<{ index?: string; children: React.ReactNode; className?: string }> = ({ index, children, className }) => (
  <p className={cn('t-label flex items-center gap-2.5 text-fg/50', className)}>
    {index && <span className="tabular-nums text-fg/35">{index}</span>}
    {index && <span aria-hidden="true" className="h-[1.5px] w-6 rounded-full bg-honey-500" />}
    <span>{children}</span>
  </p>
);

/* ── Section wrapper with theme ── */

export const Section: React.FC<{
  children: React.ReactNode;
  theme?: 'canvas' | 'white';
  className?: string;
  id?: string;
  labelledBy?: string;
  tight?: boolean;
}> = ({ children, theme = 'canvas', className, id, labelledBy, tight }) => (
  <section
    id={id}
    data-theme={theme}
    aria-labelledby={labelledBy}
    className={cn('relative isolate', tight ? 'py-[clamp(4.5rem,8vw,7rem)]' : 'py-[clamp(4.25rem,11vw,10rem)]', className)}
  >
    {children}
  </section>
);

/* ── Status dot for NostaviaOS modules ── */

export const StatusDot: React.FC<{ status: 'live' | 'next' | 'vision'; className?: string }> = ({ status, className }) => (
  <span
    aria-hidden="true"
    className={cn(
      'relative inline-flex h-1.5 w-1.5 shrink-0 rounded-full',
      status === 'live' && 'bg-honey shadow-[0_0_8px_rgba(242,210,122,0.8)]',
      status === 'next' && 'bg-fg/35',
      status === 'vision' && 'border border-fg/35',
      className,
    )}
  />
);
