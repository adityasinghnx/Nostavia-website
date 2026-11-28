import React from 'react';
import { programmes } from '../../content/site';
import { Reveal } from '../ui/motion';

/** The programmes we belong to, set as type. Sits under the client logo strip. */
export const TrustBar: React.FC = () => {
  return (
    <section data-theme="canvas" aria-label="Programmes and partners" className="relative isolate">
      <div className="wrap pb-12 md:pb-16 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-14">
        <p className="shrink-0 t-label text-fg/45 lg:max-w-[16ch] lg:leading-[1.45]">Backed by programmes at</p>

        <Reveal className="flex-1">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
          {programmes.map((p) => (
            <li key={p.org} className="flex flex-col gap-2 rounded-tile bg-surface px-5 py-5">
              <span className="text-[clamp(1.25rem,1.8vw,1.6rem)] leading-none tracking-[-0.03em] font-[500] text-fg/85">{p.org}</span>
              <span className="text-[13px] text-fg/45">{p.programme}</span>
            </li>
          ))}
          </ul>
        </Reveal>

      </div>
    </section>
  );
};
