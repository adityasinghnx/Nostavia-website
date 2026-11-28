import React from 'react';
import { programmes } from '../../content/site';
import { cn } from '../../lib/cn';

/** The programmes we belong to, set as type (no partner logos). Under the client logos on home, and on About. */
export const ProgrammesRow: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('flex flex-col md:flex-row md:items-center gap-6 md:gap-12', className)}>
    <p className="shrink-0 t-label text-fg/45 md:w-[15ch] md:leading-[1.45]">Backed by programmes at</p>
    <ul className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">
      {programmes.map((p) => (
        <li key={p.org} className="flex items-baseline gap-2.5 whitespace-nowrap">
          <span className="text-[clamp(1.2rem,1.6vw,1.45rem)] leading-none tracking-[-0.03em] font-[500] text-fg/70">{p.org}</span>
          <span className="text-[13px] text-fg/40">{p.programme}</span>
        </li>
      ))}
    </ul>
  </div>
);

/** The programmes as their own band, for pages without the logo strip. */
export const TrustBar: React.FC = () => (
  <section data-theme="canvas" aria-label="Programmes we belong to" className="relative isolate">
    <div className="wrap pb-12 md:pb-16">
      <ProgrammesRow className="border-t border-fg/[0.08] pt-8 md:pt-10" />
    </div>
  </section>
);
