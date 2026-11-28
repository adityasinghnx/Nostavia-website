import React from 'react';
import { Code2, Smartphone } from 'lucide-react';
import { useSeo } from '../lib/useSeo';
import { families, groups, HUMAN_OS_SUB, usage } from '../content/human-os';
import { FLAGS, SAFETY_LINE } from '../content/site';
import { PageHero, SectionHead } from '../components/page/PageKit';
import { FinalCta } from '../components/home/FinalCta';
import { ReportCard } from '../components/visuals/ReportCard';
import { WearableEngine } from '../components/visuals/WearableEngine';
import { Arrow, Button, Label, Section } from '../components/ui/primitives';
import { Reveal } from '../components/ui/motion';
import { HiveMark } from '../components/ui/marks';
import { cn } from '../lib/cn';
import { AuraTile, type AuraTone } from '../components/aura/kit';
import { ArcScale, Cone, Helix, Orb, Vessel } from '../components/aura/art';
import { familyTone } from '../components/home/HumanOsSection';

const usageIcons: Record<string, React.ReactNode> = {
  hive: <HiveMark className="h-5 w-5" />,
  api: <Code2 className="h-5 w-5" strokeWidth={1.4} />,
  studio: <Smartphone className="h-5 w-5" strokeWidth={1.4} />,
};

const usageTone: Record<string, AuraTone> = { hive: 'sun', api: 'slate', studio: 'ember' };

/** One drawing per family, on its tile. */
const familyArt: Record<string, React.ReactNode> = {
  reports: <ArcScale className="h-[120px] w-[210px]" labels={['Optimal', '', '', 'High']} />,
  everyday: <Helix className="h-[70px] w-[220px] mb-6" />,
  body: <Vessel className="h-[140px] w-[84px]" />,
  devices: <Orb className="h-[130px] w-[130px]" />,
  care: <Cone className="h-[130px] w-[124px]" />,
};

const HumanOsPage: React.FC = () => {
  useSeo({
    title: 'Human OS: ready-made health AI | Nostavia',
    description: `${HUMAN_OS_SUB} Modules for your customers and for your care team.`,
    path: '/human-os',
  });

  return (
    <>
      <PageHero
        label="Human OS · Ready-made"
        display
        title="Ready-made *health AI.*"
        intro={HUMAN_OS_SUB}
        actions={
          <>
            <Button to="/demo" size="lg">
              Book a demo
            </Button>
            <Button to="/developers" size="lg" variant="secondary">
              Read the docs
            </Button>
          </>
        }
        aside={
          <div className="mx-auto w-full max-w-[460px] lg:rotate-[1.5deg]">
            <ReportCard />
          </div>
        }
      />

      <Section theme="white" labelledBy="groups-title" tight>
        <div className="wrap grid md:grid-cols-12 gap-10 items-start">
          <h2 id="groups-title" className="md:col-span-4 t-h2">Two groups.</h2>
          <dl className="md:col-span-8 grid sm:grid-cols-2 border-t border-fg/[0.12]">
            {groups.map((g, i) => (
              <Reveal key={g.id} delay={i * 0.06} className={cn('pt-6 pb-2', i > 0 && 'sm:border-l sm:border-fg/[0.12] sm:pl-8')}>
                <dt className="text-[clamp(1.35rem,2vw,1.75rem)] tracking-[-0.025em]">{g.name}</dt>
                <dd className="mt-3 text-[15.5px] leading-relaxed text-fg/60 max-w-[40ch]">{g.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      <Section labelledBy="families-title">
        <div className="wrap">
          <SectionHead id="families-title" label="What it covers" title="Five families of modules." intro="Switch on the modules that fit your business. Add more whenever you like, without a new app release." />
          {families.map((f) => (
            <article key={f.id} id={f.id} aria-labelledby={`${f.id}-title`} className="grid lg:grid-cols-12 gap-x-10 gap-y-6 py-14 border-t border-fg/[0.08] scroll-mt-28">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-32">
                  <AuraTile tone={familyTone[f.id] ?? 'forest'} className="mb-7 flex h-[170px] items-end justify-between gap-4 p-4 max-w-[380px]">
                    <span className="text-[13px] tabular-nums text-fg/80">{f.number}</span>
                    {familyArt[f.id]}
                  </AuraTile>
                  <h3 id={`${f.id}-title`} className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.05] tracking-[-0.03em] font-[400]">
                    {f.name}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-fg/55 max-w-[36ch]">{f.does}</p>
                  <p className="mt-5 flex flex-wrap gap-1.5">
                    {f.groups.map((g) => (
                      <span key={g} className="rounded-[5px] bg-fg/[0.06] px-2.5 py-1 text-[12px] font-medium text-fg/60">
                        {groups.find((x) => x.id === g)!.name}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
              {f.id === 'devices' ? (
                <WearableEngine moduleName={f.modules[0]?.name} />
              ) : FLAGS.SHOW_MODULE_NAMES && (
                <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-1.5 content-start">
                  {f.modules.map((m, i) => (
                    <Reveal as="li" key={m.name} delay={(i % 2) * 0.05} className="group rounded-tile bg-surface p-6 min-h-[170px] flex flex-col justify-between gap-6">
                      <h4 className="text-[18px] font-[500] tracking-[-0.015em]">
                        {m.name}
                      </h4>
                      <p className="text-[14.5px] leading-relaxed text-fg/60">{m.body}</p>
                    </Reveal>
                  ))}
                </ul>
              )}
            </article>
          ))}
          <p className="mt-6 max-w-[80ch] text-[13px] leading-relaxed text-fg/45">{SAFETY_LINE}</p>
        </div>
      </Section>

      <Section theme="white" labelledBy="usage-title">
        <div className="wrap">
          <Label>{FLAGS.SHOW_HIVE ? 'Three ways to use it' : 'Two ways to use it'}</Label>
          <h2 id="usage-title" className="t-h1 mt-6 max-w-[21ch] text-balance">
            {FLAGS.SHOW_HIVE ? 'Run it in Hive, build it in, or have us build around it.' : 'Build it into your app, or have us build around it.'}
          </h2>
          <ul className={cn('mt-14 grid gap-1.5', usage.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
            {usage.map((u, i) => (
              <Reveal as="li" key={u.title} delay={i * 0.06}>
                <AuraTile tone={usageTone[u.id] ?? 'sage'} to={u.to} className="flex h-full min-h-[280px] flex-col justify-between p-7 md:p-8">
                  <span className="flex items-start justify-between">
                    <span className="icon-square !bg-white/20 !text-white h-11 w-11">{usageIcons[u.id]}</span>
                    <Arrow diagonal className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span>
                    <span className="block text-[clamp(1.5rem,2.2vw,2rem)] font-[400] tracking-[-0.025em]">{u.title}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-fg/80 max-w-[40ch]">{u.body}</span>
                  </span>
                </AuraTile>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <FinalCta title="Find the modules that *fit you.*" body="Tell us what you need and we will show you how it fits your product." />
    </>
  );
};

export default HumanOsPage;
