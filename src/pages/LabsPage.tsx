import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Smartphone, Sparkles } from 'lucide-react';
import { useSeo } from '../lib/useSeo';
import { CONTACT_EMAIL } from '../content/site';
import { LABS, LABS_PATH, LABS_SUB, labsShown, type LabsProduct } from '../content/labs';
import { HUMAN_OS_PATH, families } from '../content/human-os';
import { familyTone } from '../components/home/HumanOsSection';
import { SectionHead } from '../components/page/PageKit';
import { AuraChip, AuraTile, IconSquare, SampleNote, TileHead } from '../components/aura/kit';
import { Cone, Orb, Ripple, Wave } from '../components/aura/art';
import { FinalCta } from '../components/home/FinalCta';
import { ScaledFrame } from '../components/visuals/ScaledFrame';
import { AskScreen, GelPhone, Star, TodayScreen, gelOf } from '../components/visuals/GelApp';
import { PHONE, brands, type Brand } from '../components/visuals/BrandedApp';
import { Button, Section, TextLink } from '../components/ui/primitives';
import { EASE, Reveal, SplitHeading } from '../components/ui/motion';
import { Magnetic } from '../components/ui/effects';

/* ─────────────────────────────────────────────────────────────────────────────
 * Nostavia Labs: health products for people. Shown only while FLAGS.SHOW_LABS is on.
 * Built exactly like the home page: the same hero (headline, a large white panel
 * with a rail, a wall of aura tiles), then the same sections and closing tile.
 * The app screens are sample screens until the real ones are ready.
 * ──────────────────────────────────────────────────────────────────────────── */

/* Sample screens per app, in the gel style, until the real screenshots arrive. */
const appBrand: Record<string, Brand> = {
  mobile: { ...brands[2], name: 'Nostavia' },
  one: { ...brands[1], name: 'Nostavia One' },
};
const appScreen: Record<string, React.FC<{ brand: Brand }>> = { mobile: TodayScreen, one: AskScreen };
const appIcon: Record<string, React.ElementType> = { mobile: Smartphone, one: Sparkles };

const app = (id: string) => labsShown.find((p) => p.id === id);
const heroApps = labsShown.filter((p) => appScreen[p.id]);

const AppPhone: React.FC<{ id: string; label: string; className?: string }> = ({ id, label, className }) => {
  const Screen = appScreen[id];
  const brand = appBrand[id];
  if (!Screen || !brand) return null;
  return (
    <ScaledFrame width={PHONE.w} height={PHONE.h} label={label} className={className}>
      <GelPhone>
        <Screen brand={brand} />
      </GelPhone>
    </ScaledFrame>
  );
};

/** The app's icon: a dark gel square with its star. */
const AppIcon: React.FC<{ id: string; size?: number }> = ({ id, size = 104 }) => {
  const gel = gelOf(appBrand[id] ?? brands[0]);
  return (
    <span
      className="relative grid shrink-0 place-items-center"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.27,
        background: `radial-gradient(90% 70% at 30% 0%, rgba(255,255,255,0.22), transparent 60%), radial-gradient(80% 80% at 70% 110%, ${gel.accent}66, transparent 70%), linear-gradient(170deg, #2C2D31 0%, #0E0E10 100%)`,
        boxShadow: 'inset 0 1.5px 1px rgba(255,255,255,0.3), inset 0 0 0 1px rgba(255,255,255,0.08), 0 30px 50px -24px rgba(0,0,0,0.6)',
      }}
    >
      <Star size={size * 0.38} color={gel.accent} core="#fff" style={{ filter: `drop-shadow(0 0 12px ${gel.accent})` }} />
    </span>
  );
};

/* ── Hero, as on the home page ── */

const fadeUp = (delay: number, reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE, delay },
});

/** The left panel: the app on screen, with a rail to switch between the apps, turning on its own until someone picks one. */
const AppPanel: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px' });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const current = heroApps[i];

  useEffect(() => {
    if (held || !inView || reduce || heroApps.length < 2) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % heroApps.length), 7000);
    return () => window.clearTimeout(t);
  }, [i, held, inView, reduce]);

  if (!current) return null;

  return (
    <div ref={ref} data-theme="white" className="relative h-full min-h-[560px] overflow-hidden rounded-panel">
      {/* A warm glow behind the phone, as behind the figure on the home page */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-20%] right-[6%] h-[80%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(242,210,122,0.55),rgba(236,140,102,0.18)_45%,transparent_70%)] blur-2xl" />

      {/* Title, as on the screen */}
      <div className="absolute inset-x-0 top-0 z-[3] flex items-start justify-between p-5 sm:p-7">
        <div>
          <SampleNote>Sample screens</SampleNote>
          <AnimatePresence mode="wait">
            <motion.div key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.6, ease: EASE }}>
              <p className="mt-3 max-w-[9em] text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.02] tracking-[-0.03em] font-[400]">{current.name}</p>
              <p className="mt-3 max-w-[22ch] text-[14.5px] leading-snug text-fg/55">{current.line}</p>
              <span className="mt-4 inline-block rounded-[4px] bg-fg/[0.05] px-2 py-1 text-[11.5px] leading-none text-fg/55">{current.status}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* The rail */}
      {heroApps.length > 1 && (
        <div role="group" aria-label="Choose an app" className="absolute left-5 sm:left-7 top-1/2 z-[3] translate-y-[10%] flex flex-col gap-1.5 rounded-[10px] bg-fg/[0.035] p-1">
          {heroApps.map((a, n) => {
            const Icon = appIcon[a.id] ?? Smartphone;
            return (
              <IconSquare
                key={a.id}
                label={a.name}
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
      )}

      {/* The phone, standing in the panel and cropped by its lower edge */}
      <div className="absolute right-[6%] sm:right-[12%] top-[38%] sm:top-[14%] w-[clamp(200px,34%,330px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.1 } }}
            exit={{ opacity: 0, y: 16, transition: { duration: 0.35 } }}
          >
            <AppPhone id={current.id} label={`${current.name}, sample screen`} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

/** The aura tiles beside the panel, laid out as the home page's reading wall. */
const LabsWall: React.FC = () => {
  const mobile = app('mobile');
  const one = app('one');
  return (
    <div className="grid h-full grid-cols-2 sm:grid-cols-6 auto-rows-[minmax(170px,auto)] sm:auto-rows-[minmax(190px,auto)] sm:grid-rows-[1fr_1fr_0.9fr] gap-1.5">
      {mobile && (
        <AuraTile tone={mobile.tone} to={`${LABS_PATH}#apps`} label={mobile.name} className="col-span-2 sm:col-span-3 sm:row-span-2 flex min-h-[330px] sm:min-h-[420px] flex-col p-5">
          <TileHead label={mobile.name} aside={<span>{mobile.status}</span>} />
          <p className="mt-3 text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.05] tracking-[-0.03em] font-[380] max-w-[11ch]">{mobile.line}</p>
          <div className="flex flex-1 items-center justify-center py-4">
            <AppIcon id="mobile" size={96} />
          </div>
          <p className="text-[13px] text-fg/80">{mobile.platform}</p>
        </AuraTile>
      )}

      {one && (
        <AuraTile tone={one.tone} to={`${LABS_PATH}#apps`} label={one.name} className="col-span-2 sm:col-span-3 flex flex-col p-5">
          <TileHead label={one.name} arrow />
          <p className="mt-2 text-[22px] leading-[1.05] tracking-[-0.02em]">{one.status}</p>
          <Wave className="mt-auto h-[64px] w-full" />
        </AuraTile>
      )}

      <AuraTile tone="ember" className="col-span-2 sm:col-span-3 flex flex-col p-5">
        <TileHead label="Help, not diagnosis" />
        <p className="mt-2 text-[14px] leading-snug text-fg/90 max-w-[30ch]">Labs apps help you understand your health. Your clinician decides.</p>
        <Ripple className="mx-auto mt-auto h-[84px] w-[84px]" />
      </AuraTile>

      <AuraTile tone="sage" className="col-span-1 sm:col-span-2 flex flex-col p-4">
        <TileHead label="Small, then better" />
        <Cone className="mx-auto mt-auto h-[96px] w-[92px]" />
      </AuraTile>

      <AuraTile tone="slate" className="col-span-1 sm:col-span-2 flex flex-col p-4">
        <TileHead label="Your data, plainly" />
        <Orb className="mx-auto mt-auto h-[96px] w-[96px]" />
      </AuraTile>

      <AuraTile tone="mist" to={HUMAN_OS_PATH} label="Explore Human OS" className="col-span-2 sm:col-span-2 flex h-full min-h-[150px] flex-col justify-between p-4">
        <TileHead label="Human OS" arrow />
        <p className="text-[15px] leading-snug text-fg/80">Every Labs app runs on Human OS modules.</p>
      </AuraTile>
    </div>
  );
};

const LabsHero: React.FC = () => {
  const reduce = useReducedMotion();
  return (
    <section data-theme="canvas" aria-labelledby="page-title" className="relative isolate overflow-hidden pt-[104px] md:pt-[116px] pb-6">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-8 items-end">
          <SplitHeading
            id="page-title"
            as="h1"
            trigger="mount"
            delay={0.2}
            stagger={0.05}
            className="lg:col-span-8 max-w-[15em] text-[clamp(2.2rem,4.9vw,4.7rem)] leading-[1] tracking-[-0.035em] font-[380]"
            text="Health AI, *in your own hands.*"
          />
          <motion.div {...fadeUp(0.75, reduce)} className="lg:col-span-4 flex flex-col gap-6 lg:pb-2">
            <p className="text-[16px] leading-relaxed text-fg/60 text-pretty max-w-[44ch]">{LABS_SUB}</p>
            <div className="flex flex-wrap gap-2">
              <Magnetic strength={0.18}>
                <Button to={`${LABS_PATH}#apps`} size="lg">
                  See the apps
                </Button>
              </Magnetic>
              <Button to={HUMAN_OS_PATH} size="lg" variant="secondary">
                See Human OS
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.45, reduce)} className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-1.5 lg:h-[min(760px,calc(100svh-120px))] lg:min-h-[640px]">
          <div className="lg:col-span-7 h-[78vw] max-h-[640px] min-h-[520px] sm:h-[620px] lg:h-auto lg:max-h-none">
            <AppPanel />
          </div>
          <div className="lg:col-span-5">
            <LabsWall />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ── One card per app ── */

const AppCard: React.FC<{ app: LabsProduct; index: number }> = ({ app: a, index }) => (
  <Reveal as="li" delay={(index % 2) * 0.08} className="list-none">
    <article className="sheet flex h-full flex-col overflow-hidden p-1.5">
      <AuraTile tone={a.tone} className="flex aspect-[16/10] flex-col p-5">
        <TileHead label={a.platform} aside={<span>{a.status}</span>} />
        <div className="flex flex-1 items-center justify-center">
          <AppIcon id={a.id} />
        </div>
      </AuraTile>
      <div className="flex flex-1 flex-col p-5 md:p-7">
        <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.05] tracking-[-0.03em] font-[400]">{a.name}</h3>
        <p className="mt-3 text-[16.5px] leading-snug text-fg/85 max-w-[36ch]">{a.line}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-fg/55 max-w-[46ch]">{a.body}</p>
        {(a.to || a.href) && (
          <div className="mt-auto pt-7">
            <Button to={a.to} href={a.href} size="md" variant="secondary">
              Get {a.name}
            </Button>
          </div>
        )}
      </div>
    </article>
  </Reveal>
);

const LabsPage: React.FC = () => {
  useSeo({
    title: `${LABS}: health products for people | Nostavia`,
    description: LABS_SUB,
    path: LABS_PATH,
  });

  return (
    <>
      <LabsHero />

      <Section labelledBy="labs-apps" id="apps">
        <div className="wrap">
          <SectionHead id="labs-apps" index="01" label="The apps" title="Made for people, *built on Human OS.*" intro="Each app does one job well. More are on the way." />
          <ul className="grid md:grid-cols-2 gap-1.5">
            {labsShown.map((a, i) => (
              <AppCard key={a.id} app={a} index={i} />
            ))}
          </ul>
          <Reveal className="mt-1.5">
            <div className="sheet flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 md:p-8">
              <p className="t-h3 max-w-[30ch]">
                Have an idea we should try? <span className="em">Tell us what would help you.</span>
              </p>
              <TextLink href={`mailto:${CONTACT_EMAIL}?subject=An%20idea%20for%20Nostavia%20Labs`}>Write to Labs</TextLink>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="white" labelledBy="labs-power">
        <div className="wrap">
          <SectionHead
            id="labs-power"
            index="02"
            label="What powers them"
            title="The same health AI *businesses switch on.*"
            intro="Every Labs app is made from Human OS modules. When an app gets better, the modules behind it get better for everyone who uses them."
            link={{ to: HUMAN_OS_PATH, label: 'Explore Human OS' }}
          />
          <ul className="border-t border-fg/[0.1]">
            {families.map((f, i) => (
              <Reveal as="li" key={f.id} delay={(i % 5) * 0.04} className="grid grid-cols-[3.5rem_1fr] md:grid-cols-12 items-center gap-x-6 gap-y-2 py-6 md:py-7 border-b border-fg/[0.1]">
                <span className="md:col-span-1">
                  <AuraChip tone={familyTone[f.id] ?? 'forest'}>
                    <span className="text-[12px] tabular-nums">{f.number}</span>
                  </AuraChip>
                </span>
                <h3 className="md:col-span-4 t-h3">{f.name}</h3>
                <p className="col-start-2 md:col-start-auto md:col-span-7 text-[15.5px] leading-relaxed text-fg/55">{f.does}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCta title="Want this *in your brand?*" body="Every Labs app is built from Human OS modules. Health businesses can switch the same modules on, or have us build their own version." />
    </>
  );
};

export default LabsPage;
