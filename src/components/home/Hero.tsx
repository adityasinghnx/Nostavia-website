import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Activity, Droplets, HeartPulse, MoonStar, Waves, Gauge } from 'lucide-react';
import { HERO_HEADLINE, HERO_SUB, portalLink } from '../../content/site';
import { HUMAN_OS_PATH } from '../../content/human-os';
import { Button } from '../ui/primitives';
import { EASE, SplitHeading } from '../ui/motion';
import { INTRO_DELAY, Magnetic } from '../ui/effects';
import { FrostedFigure, type FigurePhoto } from '../aura/FrostedFigure';
import { ArcScale, Cone, Helix, Orb, Vessel } from '../aura/art';
import { AuraTile, Hotspot, IconSquare, Reading, SampleNote, TileHead } from '../aura/kit';

/* ─────────────────────────────────────────────────────────────────────────────
 * The hero is a NostaviaOS screen: a person seen through frosted glass with
 * readings pinned to them, the next step NostaviaOS took from those readings
 * (an app, what it did under the client's brand, and what happened), and a
 * wall of reading tiles beside. Three views on the left rail (heart,
 * metabolic, sleep) turn slowly on their own until someone picks one.
 * All sample data.
 * ──────────────────────────────────────────────────────────────────────────── */

/* "Shirtless Man with Silver Necklace" by Asio PH on Pexels (free licence), mirrored to face the readings. */
const FIGURE_PHOTO: FigurePhoto = {
  src: '/photos/hero-figure.jpg',
  alt: 'A man in profile, seen through frosted glass',
  flip: true,
  zoom: 1.3,
  shiftX: -6,
  shiftY: -22,
};

type Spot = { value: string; unit?: string; name: string; state: string; x: number; y: number; side: 'left' | 'right' };
type Mode = {
  id: string;
  title: string;
  icon: React.ElementType;
  spots: Spot[];
  notes: { icon: React.ElementType; name: string; state: string }[];
  /** What NostaviaOS did with these readings: the app (a live one), the step, and what happened. */
  next: { app: string; step: string; result: string };
};

const modes: Mode[] = [
  {
    id: 'heart',
    title: 'Heart and circulation',
    icon: HeartPulse,
    spots: [
      { value: '58', unit: 'bpm', name: 'Resting heart rate', state: 'Optimal', x: 66, y: 74, side: 'right' },
      { value: '118', unit: '/76', name: 'Blood pressure', state: 'Normal', x: 20, y: 86, side: 'left' },
    ],
    notes: [
      { icon: Activity, name: 'Arterial health', state: 'Monitor' },
      { icon: Waves, name: 'Heart rhythm', state: 'Normal' },
    ],
    next: { app: 'Front Desk Agent', step: 'Follow-up booked on WhatsApp', result: 'Thursday, 10:30, with Dr. Rao' },
  },
  {
    id: 'metabolic',
    title: 'Metabolic health',
    icon: Droplets,
    spots: [
      { value: '5.4', unit: '%', name: 'HbA1c', state: 'In range', x: 62, y: 70, side: 'right' },
      { value: '96', unit: 'mg/dL', name: 'LDL cholesterol', state: 'Optimal', x: 22, y: 84, side: 'left' },
    ],
    notes: [
      { icon: Gauge, name: 'Glucose response', state: 'Steady' },
      { icon: Activity, name: 'Liver markers', state: 'In range' },
    ],
    next: { app: 'Re-Test and Care Loop', step: 'Re-test invite sent, under Your Lab', result: 'Booked for Monday, 8:30' },
  },
  {
    id: 'sleep',
    title: 'Sleep and recovery',
    icon: MoonStar,
    spots: [
      { value: '64', unit: 'ms', name: 'Heart rate variability', state: 'Recovered', x: 64, y: 72, side: 'right' },
      { value: '7h 42', name: 'Sleep last night', state: 'Restful', x: 21, y: 85, side: 'left' },
    ],
    notes: [
      { icon: MoonStar, name: 'Deep sleep', state: '1h 38m' },
      { icon: Gauge, name: 'Readiness', state: 'Ready' },
    ],
    next: { app: 'Programmes', step: 'Recovery programme started', result: 'Week 1 of 4, overseen by a clinician' },
  },
];

const fadeUp = (delay: number, reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE, delay: delay + INTRO_DELAY },
});

/** The left panel: the figure, the rail, and the readings for the chosen view. */
const BodyPanel: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px' });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const mode = modes[i];

  useEffect(() => {
    if (held || !inView || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % modes.length), 7000);
    return () => window.clearTimeout(t);
  }, [i, held, inView, reduce]);

  return (
    <div ref={ref} data-theme="white" className="relative h-full min-h-[560px] overflow-hidden rounded-panel">
      {/* Title and tools, as on the screen */}
      <div className="absolute inset-x-0 top-0 z-[3] flex items-start justify-between p-5 sm:p-7">
        <div>
          <SampleNote />
          <AnimatePresence mode="wait">
            <motion.p
              key={mode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mt-3 max-w-[9em] text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.02] tracking-[-0.03em] font-[400]"
            >
              {mode.title}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* The rail */}
      <div role="group" aria-label="Choose a view" className="absolute left-5 sm:left-7 top-1/2 z-[3] -translate-y-1/2 flex flex-col gap-1.5 rounded-[10px] bg-fg/[0.035] p-1">
        {modes.map((m, n) => {
          const Icon = m.icon;
          return (
            <IconSquare
              key={m.id}
              label={m.title}
              active={n === i}
              onClick={() => {
                setI(n);
                setHeld(true);
              }}
            >
              <Icon className="h-4 w-4" strokeWidth={1.4} />
            </IconSquare>
          );
        })}
      </div>

      {/* The next step: what NostaviaOS did with these readings, and what happened */}
      <div className="absolute bottom-5 left-5 z-[3] w-[50%] max-w-[290px] sm:bottom-auto sm:left-auto sm:right-7 sm:top-7 sm:w-[290px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: 0.35 } }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.3 } }}
            className="sheet p-4 shadow-[0_18px_40px_-26px_rgba(21,21,21,0.35)]"
          >
            <p className="flex items-center justify-between gap-3 text-[12px] text-fg/45">
              <span className="hidden sm:inline">Next step</span>
              <span className="text-fg/60">{mode.next.app}</span>
            </p>
            <p className="mt-2 text-[15px] leading-snug tracking-[-0.01em] text-fg">{mode.next.step}</p>
            <p className="mt-2 border-t border-fg/[0.08] pt-2 text-[12.5px] text-fg/55">{mode.next.result}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* The person */}
      <div className="absolute bottom-0 right-[2%] sm:right-[8%] h-[88%] aspect-[560/780]">
        <FrostedFigure className="absolute inset-0" photo={FIGURE_PHOTO} />
        <AnimatePresence mode="wait">
          <motion.div key={mode.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.8, delay: 0.15 } }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
            {mode.spots.map((s) => (
              <Hotspot
                key={s.name}
                value={s.value}
                unit={s.unit}
                name={s.name}
                state={s.state}
                side={s.side}
                className={s.side === 'left' ? 'hidden sm:flex' : undefined}
                style={{ left: `${s.x}%`, top: `${s.y}%`, transform: s.side === 'right' ? 'translate(-17px, -50%)' : 'translate(calc(-100% + 17px), -50%)' }}
              />
            ))}
            {/* Readings beside the face */}
            <ul className="absolute left-[86%] top-[16%] hidden md:flex flex-col gap-7">
              {mode.notes.map((nt) => {
                const Icon = nt.icon;
                return (
                  <li key={nt.name} className="flex flex-col items-start gap-1.5">
                    <Icon className="h-7 w-7 text-fg/40" strokeWidth={0.9} />
                    <span className="mt-1 whitespace-nowrap text-[15px] leading-none text-fg/85">{nt.name}</span>
                    <span className="rounded-[4px] bg-fg/[0.05] px-2 py-1 text-[11.5px] leading-none text-fg/45">{nt.state}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

/** The reading tiles beside the panel. */
const ReadingWall: React.FC = () => (
  <div className="grid h-full grid-cols-2 sm:grid-cols-6 auto-rows-[minmax(170px,auto)] sm:auto-rows-[minmax(190px,auto)] sm:grid-rows-[1fr_1fr_0.9fr] gap-1.5">
    <AuraTile tone="forest" className="col-span-2 sm:col-span-3 sm:row-span-2 flex min-h-[330px] sm:min-h-[420px] flex-col p-5">
      <TileHead label="Biological age" aside={<span>vs 38 real age</span>} />
      <div className="mt-3 flex items-end justify-between gap-3">
        <Reading value="34" unit="years" />
        <p className="pb-1 text-[15px] text-fg/90">
          −4 <span className="text-[12px] text-fg/70">years</span>
        </p>
      </div>
      <Vessel className="relative mx-auto mt-2 w-[50%] sm:w-[62%] flex-1 min-h-[150px] sm:min-h-[200px]" />
      <div className="mt-3 flex items-center justify-between text-[13px]">
        <span className="flex items-center gap-2 text-fg/90">
          Younger
        </span>
        <span className="text-fg/55">Older</span>
      </div>
    </AuraTile>

    <AuraTile tone="sun" className="col-span-2 sm:col-span-3 flex flex-col p-5">
      <TileHead label="Blood oxygen" arrow />
      <div className="mt-2 flex items-start justify-between">
        <Reading value="99" unit="%" size="md" />
        <span className="pt-2 text-[15px] text-fg/95">Normal</span>
      </div>
      <Helix className="mt-auto h-[72px] w-full" />
    </AuraTile>

    <AuraTile tone="ember" className="col-span-2 sm:col-span-3 flex flex-col p-5">
      <TileHead label="Inflammation (hs-CRP)" arrow />
      <Reading value="0.5" unit="mg/L" size="md" className="mt-2" />
      <ArcScale className="mt-auto h-[110px] w-full" />
    </AuraTile>

    <AuraTile tone="honey" className="col-span-1 sm:col-span-2 flex flex-col p-4">
      <TileHead label="Nights tracked" />
      <Reading value="30" size="sm" className="mt-1" />
      <Orb className="mx-auto mt-auto h-[96px] w-[96px]" />
    </AuraTile>

    <AuraTile tone="sage" className="col-span-1 sm:col-span-2 flex flex-col p-4">
      <TileHead label="Bloodwork" aside={<span>markers</span>} />
      <Reading value="16" size="sm" className="mt-1" />
      <Cone className="mx-auto mt-auto h-[96px] w-[92px]" />
    </AuraTile>

    <AuraTile tone="mist" to={HUMAN_OS_PATH} label="Explore NostaviaOS 27" className="col-span-2 sm:col-span-2 flex h-full min-h-[150px] flex-col justify-between p-4">
      <TileHead label="NostaviaOS 27" arrow />
      <p className="text-[15px] leading-snug text-fg/80">
        Every reading turned into the next step, under your brand.
      </p>
    </AuraTile>
  </div>
);

export const Hero: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <section data-theme="canvas" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-[104px] md:pt-[116px] pb-6">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-8 items-end">
          <SplitHeading
            id="hero-title"
            as="h1"
            trigger="mount"
            delay={0.2 + INTRO_DELAY}
            stagger={0.05}
            className="lg:col-span-8 max-w-[15em] text-[clamp(2.2rem,4.9vw,4.7rem)] leading-[1] tracking-[-0.035em] font-[380]"
            text={HERO_HEADLINE}
          />
          <motion.div {...fadeUp(0.75, reduce)} className="lg:col-span-4 flex flex-col gap-6 lg:pb-2">
            <p className="text-[16px] leading-relaxed text-fg/60 text-pretty max-w-[44ch]">{HERO_SUB}</p>
            <div className="flex flex-wrap gap-2">
              <Magnetic strength={0.18}>
                <Button to="/demo" size="lg">
                  Book a demo
                </Button>
              </Magnetic>
              {/* Opens the Experience Portal, where visitors see it work on their own data. */}
              <Button href={portalLink('hero')} newTab={false} size="lg" variant="secondary">
                See how it works
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.45, reduce)} className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-1.5 lg:h-[min(760px,calc(100svh-120px))] lg:min-h-[640px]">
          <div className="lg:col-span-7 h-[78vw] max-h-[640px] min-h-[520px] sm:h-[620px] lg:h-auto lg:max-h-none">
            <BodyPanel />
          </div>
          <div className="lg:col-span-5">
            <ReadingWall />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
