import React from 'react';
import { useSeo } from '../lib/useSeo';
import { ABOUT_PATH, beliefs, CAREERS_PATH, howWeWork } from '../content/company';
import { TRUST_PATH } from '../content/trust';
import { principles } from '../content/offer';
import { PageArt, PageHero, RuledList, SectionHead } from '../components/page/PageKit';
import { AuraTile, type AuraTone } from '../components/aura/kit';
import { Globe, Helix, Orb, Ripple } from '../components/aura/art';

const beliefTones: AuraTone[] = ['deep', 'ember', 'slate'];
const beliefArt = [<Globe key="g" className="h-[120px] w-[120px]" />, <Helix key="h" className="h-[60px] w-[170px] mt-6" />, <Ripple key="r" className="h-[120px] w-[120px]" />];
import { TrustBar } from '../components/home/TrustBar';
import { GlobalSection } from '../components/home/GlobalSection';
import { FinalCta } from '../components/home/FinalCta';
import { Button, TextLink } from '../components/ui/primitives';
import { Reveal } from '../components/ui/motion';

const AboutPage: React.FC = () => {
  useSeo({
    title: 'About Nostavia | The intelligence layer for health businesses',
    description: 'Nostavia makes health AI that labs, clinics, hospitals and health apps run under their own brand, with people in charge of every decision.',
    path: ABOUT_PATH,
  });

  return (
    <>
      <PageHero
        label="About Nostavia"
        display
        art={
          <PageArt tone="honey" label="Nostavia" caption="Health data, turned into care people understand.">
            <Orb className="h-[190px] w-[190px]" />
          </PageArt>
        }
        title="The intelligence layer for *health businesses.*"
        intro="Nostavia makes health AI that labs, clinics, hospitals and health apps run under their own name. We turn health data into care people understand, and we keep people in charge of every decision."
        actions={
          <>
            <Button to="/demo?interest=sales" size="lg">
              Contact sales
            </Button>
            <Button to={CAREERS_PATH} size="lg" variant="secondary">
              Join us
            </Button>
          </>
        }
      />

      <TrustBar />

      <section data-theme="white" aria-labelledby="beliefs-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)]">
        <div className="wrap">
          <SectionHead id="beliefs-title" label="What we believe" title="Built on *three ideas.*" />
          <ol className="grid lg:grid-cols-3 gap-1.5">
            {beliefs.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="h-full">
                <AuraTile tone={beliefTones[i]} scrim="bottom" className="flex h-full min-h-[420px] flex-col p-7 md:p-8">
                  <div className="flex items-start justify-between">
                    <span className="text-[13px] tabular-nums text-fg/80">{String(i + 1).padStart(2, '0')}</span>
                    {beliefArt[i]}
                  </div>
                  <h3 className="mt-auto pt-10 text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.05] tracking-[-0.03em] font-[400] max-w-[16ch]">{b.title}</h3>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-fg/85 max-w-[40ch]">{b.body}</p>
                </AuraTile>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section data-theme="canvas" aria-labelledby="how-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)]">
        <div className="wrap">
          <SectionHead id="how-title" label="How we work" title="One company, *built for regulated care.*" intro={<TextLink to={TRUST_PATH}>Visit the Trust Center</TextLink>} />
          <RuledList items={howWeWork} columns={2} />
        </div>
      </section>

      <GlobalSection index="" theme="white" />

      <section data-theme="canvas" aria-labelledby="principles-about-title" className="relative isolate py-[clamp(4rem,9vw,8.5rem)]">
        <div className="wrap">
          <SectionHead id="principles-about-title" label="Principles" title="The lines *we hold.*" intro="With every customer, in every region." />
          <RuledList items={principles} columns={2} />
        </div>
      </section>

      <FinalCta />
    </>
  );
};

export default AboutPage;
