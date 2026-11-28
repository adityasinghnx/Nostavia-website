import React from 'react';
import { useSeo } from '../lib/useSeo';
import { advisors, assurances, regulations, SECURITY_REVIEW_HREF, TRUST_PATH } from '../content/trust';
import { SAFETY_LINE } from '../content/site';
import { PageArt, PageHero, RuledList, SectionHead } from '../components/page/PageKit';
import { Ripple } from '../components/aura/art';
import { ControlGrid } from '../components/home/TrustSection';
import { FinalCta } from '../components/home/FinalCta';
import { Button } from '../components/ui/primitives';
import { Reveal } from '../components/ui/motion';

const jump = [
  { label: 'Data protection', href: '#data' },
  { label: 'Regulations', href: '#regulations' },
  { label: 'Clinical governance', href: '#clinical' },
  { label: 'Agreements and disclosure', href: '#assurance' },
];

const TrustPage: React.FC = () => {
  useSeo({
    title: 'Trust Center | Nostavia',
    description: 'How Nostavia protects health data: in-region data, customer isolation, outside AI off by default, consent built in, clinical review and a data-processing agreement with every customer.',
    path: TRUST_PATH,
  });

  return (
    <>
      <PageHero
        label="Trust Center"
        art={
          <PageArt tone="sage" label="Data protection" caption="In your region. Apart from every other customer.">
            <Ripple className="h-[180px] w-[180px]" />
          </PageArt>
        }
        title="Health data, *handled with care.*"
        intro="How we protect your data and your patients’ data, the rules the platform is built to, and who checks the clinical work before it reaches you."
        actions={
          <>
            <Button href={SECURITY_REVIEW_HREF} size="lg">
              Request a security review
            </Button>
            <Button to="/demo?interest=sales" size="lg" variant="secondary">
              Contact sales
            </Button>
          </>
        }
        aside={
          <nav aria-label="On this page" className="border-t border-fg/[0.1]">
            <ul>
              {jump.map((j, i) => (
                <li key={j.href} className="border-b border-fg/[0.1]">
                  <a href={j.href} className="group flex items-center gap-4 py-4 text-[16px] text-fg/75 hover:text-fg transition-colors">
                    <span className="text-[11.5px] tabular-nums text-fg/35">{String(i + 1).padStart(2, '0')}</span>
                    {j.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section id="data" data-theme="canvas" aria-labelledby="data-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)] scroll-mt-20">
        <div className="wrap">
          <SectionHead id="data-title" index="01" label="Data protection" title="Six things that are true *for every customer.*" intro="These are how the platform is built, not options added per contract." />
          <ControlGrid />
        </div>
      </section>

      <section id="regulations" data-theme="white" aria-labelledby="regulations-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)] scroll-mt-20">
        <div className="wrap">
          <SectionHead
            id="regulations-title"
            index="02"
            label="Regulations"
            title="Built to the rules *where we work.*"
            intro="We name a standard here only when the work behind it is done. Working somewhere else? Ask us how the platform maps to your rules."
          />
          <ul className="grid md:grid-cols-2 gap-4">
            {regulations.map((r, i) => (
              <Reveal as="li" key={r.region} delay={i * 0.06} className="rounded-tile bg-surface p-8 md:p-10 flex flex-col gap-8 min-h-[280px] justify-between">
                <span className="w-fit rounded-[5px] bg-fg/[0.06] px-2 py-1 text-[12px] font-medium leading-none text-fg/70">{r.region}</span>
                <div>
                  <h3 className="t-h3 max-w-[22ch]">{r.name}</h3>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-fg/60 max-w-[46ch]">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="clinical" data-theme="canvas" aria-labelledby="clinical-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)] scroll-mt-20">
        <div className="wrap">
          <SectionHead id="clinical-title" index="03" label="Clinical governance" title="Clinicians check the work. *Clinicians make the calls.*" intro={SAFETY_LINE} />
          <Reveal>
            <p className="t-label text-fg/40 mb-6">Clinical and scientific advisory board</p>
          </Reveal>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
            {advisors.map((a, i) => (
              <Reveal as="li" key={a.name} delay={(i % 4) * 0.05} className="rounded-tile bg-surface p-6 md:p-7 flex flex-col gap-4 min-h-[200px]">
                <p className="text-[19px] leading-tight font-[500] tracking-[-0.02em]">{a.name}</p>
                <div className="mt-auto">
                  <p className="text-[14px] text-fg/70">{a.role}</p>
                  <p className="mt-1 text-[13.5px] text-fg/45">{a.note}</p>
                </div>
              </Reveal>
            ))}
            {/* Closes the grid: 7 advisors + this cell fill 2- and 4-column rows. */}
            <Reveal as="li" delay={0.15} className="aura aura-sage rounded-tile p-6 md:p-7 flex flex-col justify-end min-h-[200px]">
              <p className="text-[15px] leading-relaxed text-white/90">Protocol outputs are checked against this board before they reach any customer.</p>
            </Reveal>
          </ul>
        </div>
      </section>

      <section id="assurance" data-theme="white" aria-labelledby="assurance-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)] scroll-mt-20">
        <div className="wrap grid lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHead id="assurance-title" index="04" label="Agreements and disclosure" title="Ready for *your review.*" className="!mb-8 lg:!grid-cols-1" />
            <Reveal className="flex flex-col items-start gap-6">
              <p className="text-[16px] leading-relaxed text-fg/60 max-w-[42ch]">Send us your security questionnaire or ask for our data-processing agreement. Your procurement team gets answers from the people who built the platform.</p>
              <Button href={SECURITY_REVIEW_HREF}>Request a security review</Button>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <RuledList items={assurances} />
            <p className="mt-6 text-[13.5px] text-fg/45">
              Security researchers:{' '}
              <a href="/.well-known/security.txt" className="underline decoration-fg/30 underline-offset-4 hover:decoration-accent">
                security.txt
              </a>
            </p>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};

export default TrustPage;
