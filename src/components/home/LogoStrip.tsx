import React from 'react';
import { clientLogos, FLAGS } from '../../content/site';
import { ProgrammesRow } from './TrustBar';

/**
 * Under the hero: client marks on a slow loop (every permitted mark, always), then the
 * programmes we belong to, set as type. Both rows share one label column.
 */
export const LogoStrip: React.FC = () => {
  const showLogos = FLAGS.SHOW_CLIENT_LOGOS && clientLogos.length > 0;
  // A loop only reads well with enough marks; fewer sit still in a row.
  const loop = clientLogos.length >= 5;
  const track = loop ? [...clientLogos, ...clientLogos] : clientLogos;

  return (
    <section data-theme="canvas" aria-label="Health businesses we work with, and the programmes we belong to" className="relative isolate pt-10 md:pt-12 pb-4">
      <div className="wrap">
        {showLogos && (
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 pb-10 md:pb-12">
            <p className="shrink-0 t-label text-fg/45 md:w-[15ch] md:leading-[1.45]">Working with health businesses</p>
            <div className={loop ? 'relative flex-1 overflow-hidden mask-fade-x' : 'relative flex-1'}>
              <ul className={loop ? 'flex w-max items-center gap-16 sm:gap-24 animate-marquee hover:[animation-play-state:paused]' : 'flex flex-wrap items-center gap-12 sm:gap-16'}>
                {track.map((logo, i) => (
                  <li key={i} className="shrink-0 flex items-center h-12" aria-hidden={i >= clientLogos.length ? true : undefined}>
                    <img
                      src={logo.src}
                      alt={i < clientLogos.length ? logo.name : ''}
                      loading="lazy"
                      decoding="async"
                      style={{ height: logo.h }}
                      className="w-auto object-contain brightness-0 opacity-40 hover:opacity-80 transition-opacity duration-500"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <ProgrammesRow className={showLogos ? 'border-t border-fg/[0.08] pt-8 md:pt-10' : undefined} />
      </div>
    </section>
  );
};
