import React, { useLayoutEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FlaskConical, Lock, MapPin, ShieldCheck } from 'lucide-react';
import { useSeo } from '../lib/useSeo';
import {
  appAnchor,
  apps,
  editions,
  HUMAN_OS_DESCRIPTION,
  HUMAN_OS_INTRO,
  HUMAN_OS_PATH,
  HUMAN_OS_TITLE,
  legacyAnchors,
  principles,
  steps,
  trustPoints,
  whatsNew,
  worksWith,
  type EditionId,
} from '../content/human-os';
import { portalLink, SAFETY_LINE, STUDIO_PATH } from '../content/site';
import { PageHero, SectionHead } from '../components/page/PageKit';
import { AppName, AppNames, appIcons, StatusTag, VersionLockup } from '../components/page/HumanOsKit';
import { FinalCta } from '../components/home/FinalCta';
import { EngineDrawing } from '../components/visuals/EngineDrawing';
import { ActionFlow, StackDiagram } from '../components/visuals/HumanOsDiagrams';
import { Button, Section, TextLink } from '../components/ui/primitives';
import { Reveal } from '../components/ui/motion';
import { AuraChip, AuraTile, TileHead } from '../components/aura/kit';
import { ArcScale, Cone, Globe, Helix, Vessel } from '../components/aura/art';
import { cn } from '../lib/cn';

/* ─────────────────────────────────────────────────────────────────────────────
 * NostaviaOS, read the way a buyer reads it: what it does, how it is built, is
 * it for my business, what can I switch on, how do we start, can I trust it.
 * Enough to decide to talk; the detail is for the conversation.
 * Copy in src/content/human-os.ts.
 * ──────────────────────────────────────────────────────────────────────────── */

const TRY_LABEL = 'Try the live demo';
const TALK = { label: 'Talk to us', to: '/demo' };

/** One hairline drawing per edition, as on every aura tile. */
const editionArt: Record<EditionId, React.ReactNode> = {
  labs: <ArcScale className="h-[130px] w-[230px]" labels={['Optimal', '', '', 'High']} />,
  clinics: <Vessel className="h-[160px] w-[96px]" />,
  hospitals: <Cone className="h-[150px] w-[144px]" />,
  apps: <Globe className="h-[150px] w-[150px]" />,
};

const trustIcons = [ShieldCheck, Lock, MapPin, FlaskConical];

/** Old anchors lead to their new place. */
const useLegacyAnchors = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useLayoutEffect(() => {
    const next = legacyAnchors[decodeURIComponent(hash.slice(1))];
    if (next) navigate(`${HUMAN_OS_PATH}#${next}`, { replace: true });
  }, [hash, navigate]);
};

const HumanOsPage: React.FC = () => {
  useSeo({
    title: 'NostaviaOS 27: one engine for health businesses',
    description: HUMAN_OS_DESCRIPTION,
    path: HUMAN_OS_PATH,
  });
  useLegacyAnchors();

  return (
    <>
      {/* Room for the launch banner above the menu bar */}
      <div aria-hidden="true" className="h-9" />
      {/* Hero */}
      <PageHero
        label="NostaviaOS 27"
        lockup={<VersionLockup />}
        display
        title={HUMAN_OS_TITLE}
        intro={HUMAN_OS_INTRO}
        actions={
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={portalLink('human-os')} newTab={false} size="lg">
              {TRY_LABEL}
            </Button>
            <TextLink to={TALK.to}>{TALK.label}</TextLink>
          </div>
        }
        aside={
          <AuraTile tone="forest" scrim="bottom" className="p-5 sm:p-6">
            <EngineDrawing />
          </AuraTile>
        }
      />

      {/* 01 What's new in NostaviaOS 27 */}
      <Section id="whats-new" theme="white" labelledBy="new-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead id="new-title" index="01" label="What’s new" title="What’s new in *NostaviaOS 27.*" intro={whatsNew.intro} />
          <div className="grid lg:grid-cols-12 gap-1.5">
            <Reveal className="lg:col-span-6">
              <AuraTile tone="forest" scrim="top" className="flex h-full min-h-[380px] flex-col p-6 md:p-8">
                <TileHead label="New in NostaviaOS 27" />
                <h3 className="mt-6 text-[clamp(1.7rem,2.6vw,2.3rem)] leading-[1.05] tracking-[-0.03em] font-[400]">{whatsNew.lead.title}</h3>
                <p className="mt-3 max-w-[44ch] text-[15.5px] leading-relaxed text-fg/90">{whatsNew.lead.body}</p>
                <div className="flex flex-1 items-end justify-center pt-10">
                  <Helix className="h-[90px] w-[300px]" />
                </div>
              </AuraTile>
            </Reveal>
            <ul className="lg:col-span-6 grid gap-1.5">
              {whatsNew.tiles.map((t, i) => (
                <Reveal as="li" key={t.title} delay={0.06 + i * 0.05} className="sheet flex flex-col justify-center p-6">
                  <h3 className="text-[18px] font-[500] tracking-[-0.015em]">{t.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-fg/60">{t.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="mt-10">
            <p className="t-label text-fg/45">Also in NostaviaOS 27</p>
            <ul className="mt-4 grid border-t border-fg/[0.1] md:grid-cols-2 md:gap-x-12">
              {whatsNew.also.map((a) => (
                <li key={a.name} className="grid gap-1 border-b border-fg/[0.1] py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <span className="text-[15.5px] font-[500]">{a.name}</span>
                  <span className="text-[15px] leading-relaxed text-fg/60">{a.body}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* 02 What it does */}
      <Section id="what-it-does" labelledBy="does-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead
            id="does-title"
            index="02"
            label="What it does"
            title="From your data *to a result you can see.*"
            intro="NostaviaOS reads what you already have, works out what should happen next, does it under your name, and records what happened."
          />
          <ActionFlow />
        </div>
      </Section>

      {/* 03 How it fits together */}
      <Section id="how-it-works" theme="white" labelledBy="fits-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead
            id="fits-title"
            index="03"
            label="How it fits together"
            title="What you choose, *and what powers it.*"
            intro="Pick the edition for your industry and switch on the apps you need. Underneath, every client runs the same engine."
          />
          <StackDiagram />
          <ul className="mt-1.5 grid md:grid-cols-3 gap-1.5">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06} className="sheet p-6">
                <h3 className="text-[18px] font-[500] tracking-[-0.015em]">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-fg/60">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* 04 Editions */}
      <Section id="editions" labelledBy="editions-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead id="editions-title" index="04" label="Editions" title="Ready for *your industry.*" intro="Each edition comes with the right apps switched on. Add more when you are ready." />
          <ul className="grid md:grid-cols-2 gap-1.5">
            {editions.map((e, i) => (
              <Reveal as="li" key={e.id} delay={(i % 2) * 0.06} className="h-full">
                <AuraTile tone={e.tone} to={e.link.to} label={`${e.name} edition: ${e.link.label}`} scrim="bottom" className="h-full p-6 md:p-8">
                  <div className="relative flex h-full min-h-[400px] flex-col">
                    <TileHead label="Edition" aside={e.link.label} arrow />
                    <div className="flex flex-1 items-center justify-center py-8">{editionArt[e.id]}</div>
                    <h3 className="text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.05] tracking-[-0.03em] font-[400]">{e.name}</h3>
                    <div className="mt-6 grid gap-5 border-t border-fg/20 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="t-label text-fg/70">Comes with</p>
                        <ul className="mt-2 flex flex-col gap-1">
                          {e.comesWith.map((n) => (
                            <li key={n} className="text-[15px] text-fg">
                              <AppName name={n} tagClassName="bg-[#151515]/[0.22] text-white" />
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="t-label text-fg/70">Add when ready</p>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-fg/85">
                          <AppNames names={e.addOns} tagClassName="bg-[#151515]/[0.22] text-white" />
                        </p>
                      </div>
                    </div>
                  </div>
                </AuraTile>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* 05 Apps */}
      <Section id="apps" theme="white" labelledBy="apps-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead
            id="apps-title"
            index="05"
            label="Apps"
            title="Switch on *what you need.*"
            intro="Each app does one job under your brand, and records what happened after it. Start with one and add more from your console."
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
            {apps.map((a, i) => {
              const Icon = appIcons[a.slug];
              return (
                <Reveal as="li" key={a.slug} delay={(i % 4) * 0.04} className="h-full">
                  <div id={appAnchor(a.slug)} className="sheet flex h-full min-h-[200px] scroll-mt-28 flex-col gap-8 p-6">
                    <span className="flex items-start justify-between gap-3">
                      <AuraChip tone="forest" size={40}>
                        <Icon className="h-[17px] w-[17px]" strokeWidth={1.3} />
                      </AuraChip>
                      <StatusTag soon={a.status === 'soon'} />
                    </span>
                    <div>
                      <h3 className="text-[17.5px] font-[500] tracking-[-0.015em]">{a.name}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-fg/60">{a.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* 06 Set up, not built, and what it works with */}
      <Section id="setup" labelledBy="setup-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead
            id="setup-title"
            index="06"
            label="Set up"
            title="Set up, *not built.*"
            intro="Your brand, programmes, protocols, outreach messages and dashboards are set up in the console, without code. Need something unique? Studio builds it for you, on NostaviaOS."
            link={{ to: STUDIO_PATH, label: 'Explore Studio' }}
          />
          <div id="works-with" className="scroll-mt-28">
          <Reveal className="sheet p-6 md:p-8">
            <p className="t-label text-fg/45">Works with</p>
            <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-10">
              {worksWith.map((g) => (
                <div key={g.title}>
                  <h3 className="text-[17px] font-[500] tracking-[-0.015em]">{g.title}</h3>
                  <ul className="mt-3 border-t border-fg/[0.08]">
                    {g.items.map((it) => (
                      <li key={it} className="border-b border-fg/[0.08] py-2.5 text-[15px] text-fg/70">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          </div>
        </div>
      </Section>

      {/* 07 Getting started */}
      <Section id="get-started" theme="white" labelledBy="start-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead id="start-title" index="07" label="Getting started" title="Start small. *Measure, then add more.*" link={{ to: TALK.to, label: 'Talk to us' }} />
          <ol className="grid md:grid-cols-3 gap-1.5">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="sheet relative flex min-h-[200px] flex-col gap-6 p-6">
                <span className="flex items-center gap-3 text-[12.5px] text-fg/45">
                  Step {i + 1}
                  <span aria-hidden="true" className={cn('h-px flex-1', i === steps.length - 1 ? 'bg-transparent' : 'bg-fg/15')} />
                  {i === steps.length - 1 && <span aria-hidden="true" className="honey-dot" />}
                </span>
                <div>
                  <h3 className="text-[20px] font-[500] tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg/60">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* 08 Trust */}
      <Section id="trust" labelledBy="trust-title" className="scroll-mt-16">
        <div className="wrap">
          <SectionHead id="trust-title" index="08" label="Trust" title="Safe by *design.*" className="!mb-12 md:!mb-16" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
            {trustPoints.map((t, i) => {
              const Icon = trustIcons[i];
              return (
                <Reveal as="li" key={t} delay={i * 0.05} className="sheet flex min-h-[170px] flex-col justify-between gap-6 p-6">
                  <AuraChip tone="slate">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
                  </AuraChip>
                  <p className="text-[16px] leading-snug tracking-[-0.01em] text-fg/85">{t}</p>
                </Reveal>
              );
            })}
          </ul>
          <p className="mt-8 max-w-[80ch] text-[14px] leading-relaxed text-fg/55">{SAFETY_LINE}</p>
        </div>
      </Section>

      <FinalCta label="NostaviaOS 27" title="See NostaviaOS 27 *on a real report.*" body="" primary={{ label: TRY_LABEL, href: portalLink('human-os') }} link={TALK} />
    </>
  );
};

export default HumanOsPage;
