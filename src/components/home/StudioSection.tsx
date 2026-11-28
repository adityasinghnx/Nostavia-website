import React from 'react';
import { Globe as GlobeIcon, LayoutDashboard, Mic, Smartphone } from 'lucide-react';
import { STUDIO, STUDIO_PATH } from '../../content/site';
import { STUDIO_SUB, studioBuilds } from '../../content/studio';
import { AuraChip } from '../aura/kit';
import { Button } from '../ui/primitives';
import { Reveal } from '../ui/motion';
import { SectionHead } from '../page/PageKit';
import { StudioShowcase } from '../visuals/StudioShowcase';
import { StudioSteps } from '../page/StudioSteps';

const buildIcons = [Smartphone, LayoutDashboard, GlobeIcon, Mic];

/** What Studio builds: four sheets, each with Studio's ember chip. Shared with the Studio page. */
export const StudioBuilds: React.FC = () => (
  <ul className="grid grid-cols-2 lg:grid-cols-4 gap-1.5">
    {studioBuilds.map((b, i) => {
      const Icon = buildIcons[i];
      return (
        <Reveal as="li" key={b.title} delay={i * 0.05} className="sheet flex min-h-[200px] sm:min-h-[230px] flex-col justify-between gap-6 sm:gap-8 p-4 sm:p-6">
          <AuraChip tone="ember">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
          </AuraChip>
          <div>
            <h3 className="text-[17px] sm:text-[20px] font-[500] tracking-[-0.015em]">{b.title}</h3>
            <p className="mt-2 text-[13.5px] sm:text-[14.5px] leading-relaxed text-fg/55 max-w-[30ch]">{b.body}</p>
          </div>
        </Reveal>
      );
    })}
  </ul>
);

export const StudioSection: React.FC<{ index?: string }> = ({ index = '04' }) => (
  <section id="studio" data-theme="white" aria-labelledby="studio-title" className="relative isolate py-[clamp(4.25rem,11vw,10.5rem)] overflow-clip">
    <div className="wrap">
      <SectionHead
        id="studio-title"
        index={index}
        label={`${STUDIO} · Custom builds`}
        title="The product you need, *built in your brand.*"
        intro={STUDIO_SUB}
        actions={<Button to="/demo">Talk to us about a build</Button>}
        link={{ to: STUDIO_PATH, label: `How ${STUDIO} works` }}
        className="!mb-0"
      />

      <Reveal className="mt-14 md:mt-20" delay={0.1}>
        <StudioShowcase />
      </Reveal>

      <div className="mt-12 md:mt-16">
        <StudioBuilds />
      </div>

      <div className="mt-24 md:mt-32">
        <p className="t-label text-fg/50 mb-8">How a build runs</p>
        <StudioSteps />
      </div>
    </div>
  </section>
);
