import React from 'react';
import { principles } from '../../content/offer';
import { SAFETY_LINE } from '../../content/site';
import { Label } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';
import { AuraTile } from '../aura/kit';
import { Ripple } from '../aura/art';

/* Principles as an editorial list: a pinned heading on the left with the safety line on a quiet tile, four statements set large on the right. */
export const PrinciplesSection: React.FC<{ index?: string }> = ({ index = '06' }) => (
  <section id="principles" data-theme="canvas" aria-labelledby="principles-title" className="relative isolate py-[clamp(4.25rem,10vw,9.5rem)]">
    <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-10">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <Label index={index || undefined}>Principles</Label>
          <SplitHeading id="principles-title" className="t-h1 mt-6 max-w-[11ch]" text="Health AI, with *people in charge.*" />
          <Reveal className="mt-10">
            <AuraTile tone="slate" className="flex items-center gap-5 p-5 max-w-[440px]">
              <Ripple className="h-[84px] w-[84px] shrink-0" rings={5} />
              <p className="text-[14.5px] leading-relaxed text-fg/90">{SAFETY_LINE}</p>
            </AuraTile>
          </Reveal>
        </div>
      </div>
      <ol className="lg:col-span-7 border-t border-fg/[0.1]">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-4 py-10 md:py-12 border-b border-fg/[0.1]">
            <span className="self-start pt-3 text-[12px] tabular-nums text-fg/35">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.02] tracking-[-0.032em] font-[400]">{p.title}</h3>
              <p className="mt-4 text-[17px] leading-relaxed text-fg/55 max-w-[44ch]">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);
