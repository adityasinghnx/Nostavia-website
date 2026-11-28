import React from 'react';
import { STUDIO, STUDIO_PATH } from '../../content/site';
import { STUDIO_SUB, studioBuilds } from '../../content/studio';
import { Globe as GlobeIcon, LayoutDashboard, Mic, Smartphone } from 'lucide-react';
import { IconSquare } from '../aura/kit';

const buildIcons = [Smartphone, LayoutDashboard, GlobeIcon, Mic];
import { Button, Label, TextLink } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';
import { StudioShowcase } from '../visuals/StudioShowcase';
import { StudioSteps } from '../page/StudioSteps';

export const StudioSection: React.FC = () => (
  <section id="studio" data-theme="white" aria-labelledby="studio-title" className="relative isolate py-[clamp(4.25rem,11vw,10.5rem)] overflow-clip">
    <div className="wrap">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-8">
          <Label index="04">{STUDIO} · Built for you</Label>
          <SplitHeading id="studio-title" className="t-display mt-7 max-w-[11ch]" text="The product you need, *built in your brand.*" />
        </div>
        <Reveal className="lg:col-span-4 flex flex-col items-start gap-8">
          <p className="t-lead text-fg/60 text-pretty">{STUDIO_SUB}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Button to="/demo">Talk to us about a build</Button>
            <TextLink to={STUDIO_PATH}>How {STUDIO} works</TextLink>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14 md:mt-20" delay={0.1}>
        <StudioShowcase />
      </Reveal>

      <ul className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-1.5">
        {studioBuilds.map((b, i) => {
          const Icon = buildIcons[i];
          return (
            <Reveal as="li" key={b.title} delay={i * 0.05} className="flex min-h-[180px] sm:min-h-[210px] flex-col justify-between gap-6 sm:gap-8 rounded-tile bg-surface p-4 sm:p-6">
              <IconSquare>
                <Icon className="h-4 w-4" strokeWidth={1.4} />
              </IconSquare>
              <div>
                <h3 className="text-[17px] sm:text-[20px] font-[500] tracking-[-0.015em]">{b.title}</h3>
                <p className="mt-2 text-[13.5px] sm:text-[14.5px] leading-relaxed text-fg/55 max-w-[30ch]">{b.body}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <div className="mt-24 md:mt-32">
        <p className="t-label text-fg/50 mb-8">How a build runs</p>
        <StudioSteps />
      </div>
    </div>
  </section>
);
