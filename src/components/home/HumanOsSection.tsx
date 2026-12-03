import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, FlaskConical, Smartphone, Stethoscope, type LucideIcon } from 'lucide-react';
import { editions, HUMAN_OS_INTRO, HUMAN_OS_PATH, HUMAN_OS_TITLE, type EditionId } from '../../content/human-os';
import { Arrow } from '../ui/primitives';
import { Reveal } from '../ui/motion';
import { SectionHead } from '../page/PageKit';
import { AuraChip } from '../aura/kit';
import { ActionFlow } from '../visuals/HumanOsDiagrams';
import { AppNames } from '../page/HumanOsKit';

const editionIcons: Record<EditionId, LucideIcon> = { labs: FlaskConical, clinics: Stethoscope, hospitals: Building2, apps: Smartphone };

/*
 * The home page's NostaviaOS section: what it is in one line, what it does as one
 * diagram (data in, action under your brand, what happened next), and the
 * edition for each kind of business, so a visitor finds themselves.
 */
export const HumanOsSection: React.FC<{ index?: string }> = ({ index = '03' }) => (
  <section id="human-os" data-theme="canvas" aria-labelledby="hos-title" className="relative isolate py-[clamp(4.25rem,10vw,9.5rem)]">
    <div className="wrap">
      <SectionHead id="hos-title" index={index} label="NostaviaOS 27" title={HUMAN_OS_TITLE} intro={HUMAN_OS_INTRO} link={{ to: HUMAN_OS_PATH, label: 'Explore NostaviaOS 27' }} className="!mb-12 md:!mb-16" />

      <ActionFlow />

      <Reveal className="mt-16 md:mt-20">
        <p className="flex items-center gap-2.5 t-label text-fg/50">
          <span aria-hidden="true" className="h-[1.5px] w-6 rounded-full bg-honey-500" />
          What you start with
        </p>
        <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
          {editions.map((e) => {
            const Icon = editionIcons[e.id];
            return (
            <li key={e.id}>
              <Link to={`${HUMAN_OS_PATH}#editions`} className="sheet group flex h-full flex-col gap-10 p-6">
                <span className="flex items-start justify-between">
                  <AuraChip tone={e.tone} size={36}>
                    <Icon className="h-[16px] w-[16px]" strokeWidth={1.3} />
                  </AuraChip>
                  <Arrow diagonal className="h-4 w-4 text-fg/40 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                </span>
                <span>
                  <span className="block text-[19px] font-[500] tracking-[-0.015em]">{e.name}</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-fg/55">
                    <AppNames names={e.comesWith} />
                  </span>
                </span>
              </Link>
            </li>
            );
          })}
        </ul>
      </Reveal>
    </div>
  </section>
);
