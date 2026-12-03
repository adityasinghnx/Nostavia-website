import React from 'react';
import { useSeo } from '../lib/useSeo';
import { CONTACT_EMAIL } from '../content/site';
import { LABS, LABS_PATH, LABS_SUB, labsShown, type LabsProduct } from '../content/labs';
import { HUMAN_OS_PATH, PRODUCT_NAME, apps, blocks, packs, PACKS_TONE } from '../content/human-os';
import { AppNames } from '../components/page/HumanOsKit';
import { PageHero, SectionHead } from '../components/page/PageKit';
import { AuraChip, AuraTile, TileHead } from '../components/aura/kit';
import { Cone, Globe, Helix, Orb, Vessel, Wave } from '../components/aura/art';
import { FinalCta } from '../components/home/FinalCta';
import { Button, Label, Section, TextLink } from '../components/ui/primitives';
import { Reveal } from '../components/ui/motion';
import { cn } from '../lib/cn';

/* ─────────────────────────────────────────────────────────────────────────────
 * Nostavia Labs: health products for people. Shown only while FLAGS.SHOW_LABS is on.
 * Colour and line drawings only: no app screens and no app icons (owner, 30 Nov 2026).
 * A row of tall aura tiles in the hero, one per app and one for what comes next,
 * then a row per app, the NostaviaOS apps and packs behind them, and the closing tile.
 * ──────────────────────────────────────────────────────────────────────────── */

/** Each app's drawing: a large one for its hero tile, another for its row further down. */
const appArt: Record<string, { hero: React.FC<{ className?: string }>; row: React.FC<{ className?: string }> }> = {
  mobile: { hero: Orb, row: Vessel },
  one: { hero: Globe, row: Helix },
};
const artFor = (id: string) => appArt[id] ?? { hero: Orb, row: Vessel };

const anchor = (id: string) => `app-${id}`;

/* ── Hero tiles: tall gradients with one drawing each, like an experiments shelf ── */

const HeroTile: React.FC<{ app: LabsProduct }> = ({ app }) => {
  const Art = artFor(app.id).hero;
  return (
    <AuraTile tone={app.tone} to={`${LABS_PATH}#${anchor(app.id)}`} label={`${app.name}: ${app.line}`} scrim="bottom" className="h-[clamp(420px,42vw,560px)]">
      {/* The link is a block, so the column lives on this inner layer */}
      <div className="flex h-full flex-col p-6 md:p-7">
        <TileHead label={app.status} arrow />
        <div className="flex flex-1 items-center justify-center py-6">
          <Art className="h-[clamp(170px,17vw,240px)] w-[clamp(170px,17vw,240px)]" />
        </div>
        <h2 className="text-[clamp(1.7rem,2.4vw,2.3rem)] leading-[1.02] tracking-[-0.03em] font-[380]">{app.name}</h2>
        <p className="mt-2 text-[15px] leading-snug text-fg/85 max-w-[30ch]">{app.line}</p>
      </div>
    </AuraTile>
  );
};

const NextTile: React.FC = () => (
  <AuraTile tone="slate" scrim="bottom" className="flex h-[clamp(420px,42vw,560px)] flex-col p-6 md:p-7">
    <TileHead label="Next from Labs" />
    <div className="flex flex-1 items-center justify-center py-6">
      <Cone className="h-[clamp(170px,17vw,230px)] w-[clamp(160px,16vw,220px)]" />
    </div>
    <h2 className="text-[clamp(1.7rem,2.4vw,2.3rem)] leading-[1.02] tracking-[-0.03em] font-[380]">In the works</h2>
    <p className="mt-2 text-[15px] leading-snug text-fg/85 max-w-[30ch]">More small, careful health apps, each built on NostaviaOS.</p>
  </AuraTile>
);

const HeroShelf: React.FC = () => (
  <ul className="grid md:grid-cols-3 gap-1.5">
    {labsShown.map((app, i) => (
      <Reveal as="li" key={app.id} delay={i * 0.08} className="list-none">
        <HeroTile app={app} />
      </Reveal>
    ))}
    <Reveal as="li" delay={labsShown.length * 0.08} className="list-none">
      <NextTile />
    </Reveal>
  </ul>
);

/* ── A row per app: its gradient and drawing on one side, what it is on the other ── */

const AppRow: React.FC<{ app: LabsProduct; index: number }> = ({ app, index }) => {
  const Art = artFor(app.id).row;
  const flip = index % 2 === 1;
  return (
    <article id={anchor(app.id)} className="scroll-mt-28 grid lg:grid-cols-12 gap-1.5 items-stretch">
      <Reveal className={cn('lg:col-span-7', flip && 'lg:order-2')}>
        <AuraTile tone={app.tone} className="flex h-full min-h-[clamp(340px,36vw,480px)] flex-col p-6 md:p-7">
          <TileHead label={app.name} aside={<span>{app.platform}</span>} />
          <div className="flex flex-1 items-center justify-center py-6">
            <Art className={app.id === 'one' ? 'h-[clamp(120px,12vw,170px)] w-[85%]' : 'h-[clamp(230px,24vw,330px)] w-[clamp(140px,14vw,200px)]'} />
          </div>
          <Wave className="h-[56px] w-full opacity-70" lines={2} />
        </AuraTile>
      </Reveal>
      <Reveal delay={0.08} className={cn('lg:col-span-5 sheet flex flex-col justify-between gap-10 p-6 md:p-9', flip && 'lg:order-1')}>
        <div>
          <Label>{app.status}</Label>
          <h3 className="mt-6 t-h2">{app.name}</h3>
          <p className="mt-5 text-[clamp(1.1rem,1.3vw,1.25rem)] leading-snug text-fg/80 max-w-[30ch]">{app.line}</p>
          <p className="mt-4 text-[15.5px] leading-relaxed text-fg/55 max-w-[44ch]">{app.body}</p>
        </div>
        {app.to || app.href ? (
          <div>
            <Button to={app.to} href={app.href} size="lg" variant="secondary">
              Get {app.name}
            </Button>
          </div>
        ) : (
          <p className="text-[13px] text-fg/45">{app.platform}</p>
        )}
      </Reveal>
    </article>
  );
};

/* What powers the Labs apps: NostaviaOS apps, packs and the engine, one row each. */
const powerRows = [
  { id: 'apps', number: '01', name: 'Apps', does: <AppNames names={apps.map((a) => a.name)} /> as React.ReactNode, tone: 'forest' as const },
  { id: 'packs', number: '02', name: 'Packs', does: packs.filter((p) => !p.soon).map((p) => p.name).join(', '), tone: PACKS_TONE },
  { id: 'engine', number: '03', name: 'The engine', does: blocks.map((b) => b.title).join(', '), tone: 'slate' as const },
];

const LabsPage: React.FC = () => {
  useSeo({
    title: `${LABS}: health products for people | Nostavia`,
    description: LABS_SUB.replace('runs on NostaviaOS', `runs on ${PRODUCT_NAME}`),
    path: LABS_PATH,
  });

  return (
    <>
      <PageHero
        label={`${LABS} · For people`}
        display
        title="Health AI, *in your own hands.*"
        intro={LABS_SUB}
        actions={
          <>
            <Button to={`${LABS_PATH}#${anchor(labsShown[0]?.id ?? 'mobile')}`} size="lg">
              See the apps
            </Button>
            <Button to={HUMAN_OS_PATH} size="lg" variant="secondary">
              See NostaviaOS 27
            </Button>
          </>
        }
      >
        <HeroShelf />
      </PageHero>

      <Section theme="white" labelledBy="labs-apps">
        <div className="wrap">
          <SectionHead id="labs-apps" index="01" label="The apps" title="Made for people, *built on NostaviaOS.*" intro="Each app does one job well, and gets better with the people who use it." />
          <div className="flex flex-col gap-1.5">
            {labsShown.map((app, i) => (
              <AppRow key={app.id} app={app} index={i} />
            ))}
          </div>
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

      <Section labelledBy="labs-power">
        <div className="wrap">
          <SectionHead
            id="labs-power"
            index="02"
            label="What powers them"
            title="The same health AI *businesses switch on.*"
            intro="Every Labs app runs on NostaviaOS. When the engine gets better, every app on it gets better for everyone who uses it."
            link={{ to: HUMAN_OS_PATH, label: 'Explore NostaviaOS 27' }}
          />
          <ul className="border-t border-fg/[0.1]">
            {powerRows.map((f, i) => (
              <Reveal as="li" key={f.id} delay={(i % 5) * 0.04} className="grid grid-cols-[3.5rem_1fr] md:grid-cols-12 items-center gap-x-6 gap-y-2 py-6 md:py-7 border-b border-fg/[0.1]">
                <span className="md:col-span-1">
                  <AuraChip tone={f.tone}>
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

      <FinalCta title="Want this *in your brand?*" body="Every Labs app runs on NostaviaOS. Health businesses can switch the same apps on, or have us build their own version." />
    </>
  );
};

export default LabsPage;
