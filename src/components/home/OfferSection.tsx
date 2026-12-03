import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { products, ways } from '../../content/offer';
import { FLAGS } from '../../content/site';
import { getApp, type AppSlug } from '../../content/human-os';
import { bees } from '../../content/bees';
import { Arrow } from '../ui/primitives';
import { EASE, Reveal } from '../ui/motion';
import { SectionHead } from '../page/PageKit';
import { HiveMark } from '../ui/marks';
import { BeeAvatar } from '../hive/HiveConsole';
import { AuraTile, TileHead } from '../aura/kit';
import { Blueprint, Globe, HoneyPoint } from '../aura/art';
import { ScaledFrame } from '../visuals/ScaledFrame';

/* ─────────────────────────────────────────────────────────────────────────────
 * The positioning in one screen: two products as two reading tiles, and
 * underneath, the ways to use them (Hive, or your own app through the API).
 * ──────────────────────────────────────────────────────────────────────────── */

const [humanOs, studio] = products;
const [hive, api] = ways;

/* Five NostaviaOS apps as readings pinned to one turning globe: one engine, the apps around it.
   Drawn at a fixed size and scaled to the tile; on phones it becomes a plain list. */
const orbitApps = (['smart-report', 'health-score', 'companion', 'care-loop', 'front-desk'] as AppSlug[]).map(getApp);
const W = 600;
const H = 300;
const pins: { x: number; y: number; px: number; py: number; side: 'left' | 'right' }[] = [
  { x: 168, y: 58, px: 238, py: 98, side: 'left' },
  { x: 168, y: 152, px: 212, py: 160, side: 'left' },
  { x: 168, y: 246, px: 246, py: 214, side: 'left' },
  { x: 432, y: 92, px: 364, py: 108, side: 'right' },
  { x: 432, y: 214, px: 360, py: 204, side: 'right' },
];

const FamilyOrbit: React.FC = () => {
  const reduce = useReducedMotion();
  return (
    <>
      <div className="hidden sm:block mx-auto w-full max-w-[680px]">
        <ScaledFrame width={W} height={H} upscale label="NostaviaOS apps around one engine: Smart Report, Health Score and Trajectory, Companion, Re-Test and Care Loop, and Front Desk Agent.">
          <div className="relative h-full w-full">
            <Globe dot={false} className="absolute left-[190px] top-[40px] h-[220px] w-[220px]" />
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible">
              {pins.map((p, i) => (
                <motion.line
                  key={i}
                  x1={p.side === 'left' ? p.x + 6 : p.x - 6}
                  y1={p.y}
                  x2={p.px}
                  y2={p.py}
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="0.8"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease: EASE }}
                />
              ))}
              {pins.map((p, i) => (
                <HoneyPoint key={`p${i}`} x={p.px} y={p.py} r={4} />
              ))}
            </svg>
            {orbitApps.map((f, i) => {
              const p = pins[i];
              return (
                <motion.div
                  key={f.slug}
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.12, ease: EASE }}
                  className="absolute w-[160px] -translate-y-1/2"
                  style={p.side === 'left' ? { right: W - p.x, top: p.y, textAlign: 'right' } : { left: p.x, top: p.y }}
                >
                  <p className="text-[11.5px] tabular-nums text-white/65">{String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-0.5 text-[15px] leading-snug text-white">{f.name}</p>
                </motion.div>
              );
            })}
          </div>
        </ScaledFrame>
      </div>
      <ul className="sm:hidden border-t border-white/25">
        {orbitApps.map((f, i) => (
          <li key={f.slug} className="flex items-baseline gap-4 border-b border-white/25 py-3">
            <span className="text-[11.5px] tabular-nums text-white/65">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-[15px] text-white">{f.name}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

const ProductCopy: React.FC<{ p: (typeof products)[number] }> = ({ p }) => (
  <div className="max-w-[30rem]">
    <h3 className="text-[clamp(2.1rem,3.4vw,3.2rem)] leading-[0.98] tracking-[-0.035em] font-[380]">{p.name}</h3>
    <p className="mt-5 text-[clamp(1.1rem,1.35vw,1.3rem)] leading-snug tracking-[-0.01em] text-fg">{p.headline}</p>
    <p className="mt-3 text-[15px] leading-relaxed text-fg/75">{p.body}</p>
  </div>
);

export const OfferSection: React.FC<{ index?: string }> = ({ index = '01' }) => (
  <section id="offer" data-theme="canvas" aria-labelledby="offer-title" className="relative isolate py-[clamp(4.25rem,10vw,9rem)] scroll-mt-16">
    <div className="wrap">
      <SectionHead
        id="offer-title"
        index={index}
        label="What we offer"
        title={FLAGS.SHOW_HIVE ? 'Two products. One place *to run them.*' : 'Two products, *one health AI underneath.*'}
        intro={FLAGS.SHOW_HIVE ? 'Start with what is ready, have us build what is not, and run all of it the same way.' : 'Switch on what already exists in NostaviaOS, and have Studio build what does not.'}
        className="!mb-12 md:!mb-16"
      />

      <div className="grid md:grid-cols-2 gap-1.5">
        <Reveal className="h-full">
          <AuraTile tone="forest" scrim="bottom" to={humanOs.to} className="flex h-full min-h-[640px] flex-col p-6 md:p-8">
            <TileHead label={`${humanOs.name} · ${humanOs.tag}`} arrow />
            <div className="mt-8">
              <ProductCopy p={humanOs} />
            </div>
            <div className="relative mt-auto pt-10">
              <FamilyOrbit />
            </div>
          </AuraTile>
        </Reveal>
        <Reveal className="h-full" delay={0.08}>
          <AuraTile tone="ember" scrim="top" to={studio.to} className="flex h-full min-h-[640px] flex-col p-6 md:p-8">
            <TileHead label={`${studio.name} · ${studio.tag}`} arrow />
            <div className="mt-8">
              <ProductCopy p={studio} />
            </div>
            <Blueprint className="mt-auto pt-8 w-full max-w-[460px] self-end" />
          </AuraTile>
        </Reveal>
      </div>

      {/* How you use them */}
      {FLAGS.SHOW_HIVE && (
        <>
          <Reveal delay={0.1} className="mt-1.5">
            <AuraTile tone="sun" to={hive.to} label={hive.headline} className="p-6 md:p-8">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <p className="t-label text-fg/80 flex items-center gap-2">
                    <HiveMark className="w-4 h-4" /> How you use them
                  </p>
                  <h3 className="mt-5 text-[clamp(1.8rem,2.8vw,2.5rem)] leading-none tracking-[-0.035em]">{hive.headline}</h3>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-fg/80 max-w-[44ch]">{hive.body}</p>
                </div>
                <div className="lg:col-span-5 flex items-center lg:justify-end gap-4">
                  <span className="flex -space-x-3">
                    {bees.slice(0, 5).map((b) => (
                      <BeeAvatar key={b.id} id={b.id} size={46} className="ring-2 ring-white/40" />
                    ))}
                  </span>
                  <Arrow diagonal className="w-5 h-5" />
                </div>
              </div>
            </AuraTile>
          </Reveal>
          <Reveal delay={0.15} className="mt-1.5">
            <Link to={api.to} className="sheet group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 md:px-8">
              <span className="flex flex-col sm:flex-row sm:items-baseline gap-x-4 gap-y-1">
                <span className="text-[17px] tracking-[-0.01em] text-fg">{api.headline}</span>
                <span className="text-[15px] text-fg/55">{api.body}</span>
              </span>
              <Arrow diagonal className="h-4 w-4 shrink-0 text-fg/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </>
      )}
    </div>
  </section>
);
