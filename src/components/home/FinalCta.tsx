import React from 'react';
import { CALENDAR_URL, CONTACT_EMAIL } from '../../content/site';
import { CLOSING } from '../../content/offer';
import { Button, TextLink } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';
import { Magnetic } from '../ui/effects';
import { AuraTile } from '../aura/kit';
import { Vessel, Wave } from '../aura/art';

/**
 * Closing call to action, shared by every page: one large deep tile. By default it books a demo;
 * pass `primary` (and optionally `link`) for a page with its own closing action.
 */
export const FinalCta: React.FC<{
  title?: string;
  body?: string;
  label?: string;
  primary?: { label: string; href: string };
  link?: { label: string; to: string };
}> = ({ title = CLOSING.title, body = CLOSING.body, label = 'Book a demo', primary, link }) => (
  <section data-theme="canvas" aria-labelledby="cta-title" className="relative isolate pb-[clamp(3rem,6vw,5rem)] pt-[clamp(2rem,4vw,3rem)]">
    <div className="wrap">
      <Reveal y={20}>
        <AuraTile tone="deep" className="rounded-panel">
          <div className="relative grid lg:grid-cols-12 gap-10 px-6 py-14 sm:px-10 md:px-14 md:py-20 lg:py-24 min-h-[520px] items-end">
            <div className="lg:col-span-8 relative z-[1]">
              <p className="t-label text-fg/75">{label}</p>
              <SplitHeading id="cta-title" className="mt-6 text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[0.98] tracking-[-0.038em] font-[360] max-w-[13ch]" text={title} />
              {body && <p className="mt-8 text-[clamp(1.05rem,1.2vw,1.2rem)] leading-relaxed text-fg/85 max-w-[44ch]">{body}</p>}
              {primary ? (
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Magnetic strength={0.18}>
                    <Button href={primary.href} newTab={false} size="lg">
                      {primary.label}
                    </Button>
                  </Magnetic>
                  {link && <TextLink to={link.to}>{link.label}</TextLink>}
                </div>
              ) : (
              <div className="mt-10 flex flex-wrap items-center gap-2">
                <Magnetic strength={0.18}>
                  <Button to="/demo" size="lg">
                    Book a demo
                  </Button>
                </Magnetic>
                <Button href={CALENDAR_URL} size="lg" variant="secondary" className="!bg-white/15 hover:!bg-white/25 ring-1 ring-inset ring-white/30">
                  Pick a time
                </Button>
                <a href={`mailto:${CONTACT_EMAIL}`} className="ml-2 text-[14px] text-fg/75 underline decoration-white/30 underline-offset-4 hover:text-fg hover:decoration-white transition-colors">
                  or write to {CONTACT_EMAIL}
                </a>
              </div>
              )}
            </div>
            <div className="hidden lg:flex lg:col-span-4 h-full items-center justify-center">
              <Vessel className="h-[380px] w-[230px]" />
            </div>
            <Wave className="absolute inset-x-0 bottom-0 h-[90px] opacity-50" lines={3} />
          </div>
        </AuraTile>
      </Reveal>
    </div>
  </section>
);
