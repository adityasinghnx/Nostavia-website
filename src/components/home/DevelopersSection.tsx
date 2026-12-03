import React from 'react';
import { BarChart3, BookOpen, KeyRound, UserPlus, type LucideIcon } from 'lucide-react';
import { DEVELOPERS_PATH, PORTAL_CTA, portal } from '../../content/developers';
import { AuraChip, AuraTile, TileHead } from '../aura/kit';
import { Button } from '../ui/primitives';
import { Reveal } from '../ui/motion';
import { SectionHead } from '../page/PageKit';
import { CodeWindow } from '../hive/CodeWindow';

const portalIcons: Record<(typeof portal)[number]['id'], LucideIcon> = {
  signup: UserPlus,
  keys: KeyRound,
  docs: BookOpen,
  usage: BarChart3,
};

/* Home: NostaviaOS inside your own product. A sample call on the slate aura, and the SDK Portal in four sheets. */
export const DevelopersSection: React.FC<{ index?: string }> = ({ index = '05' }) => (
  <section id="developers" data-theme="canvas" aria-labelledby="developers-title" className="relative isolate py-[clamp(4.25rem,10vw,9.5rem)]">
    <div className="wrap">
      <SectionHead
        id="developers-title"
        index={index}
        label="Developers"
        title="NostaviaOS, *inside your own product.*"
        intro="Add Smart Report, Companion and Health Score to your own product with the NostaviaOS SDK. Keys, docs and usage live in the SDK Portal."
        link={{ to: DEVELOPERS_PATH, label: 'Build with Nostavia' }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-1.5">
        <Reveal className="min-w-0 lg:col-span-7">
          <AuraTile tone="slate" scrim="top" className="flex h-full flex-col p-4 sm:p-6 md:p-8">
            <TileHead label="Decoding a lab report" aside={<span>Sample call</span>} />
            <p className="mt-3 max-w-[34ch] text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1.15] tracking-[-0.02em] text-fg">Send a lab report. Get every marker back, explained in your brand.</p>
            <CodeWindow className="mt-8 [&_figcaption]:text-white/70" />
          </AuraTile>
        </Reveal>

        <div className="min-w-0 lg:col-span-5 flex flex-col gap-1.5">
          <ul className="grid grid-cols-2 gap-1.5 flex-1">
            {portal.map((p, i) => {
              const Icon = portalIcons[p.id];
              return (
                <Reveal as="li" key={p.id} delay={0.06 + i * 0.05} className="sheet flex min-h-[190px] flex-col justify-between gap-6 p-5 sm:p-6">
                  <AuraChip tone="slate">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.3} />
                  </AuraChip>
                  <div>
                    <h3 className="text-[18px] sm:text-[20px] font-[500] tracking-[-0.015em]">{p.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-fg/55">{p.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal delay={0.3} className="sheet flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6">
            <p className="text-[15px] leading-snug text-fg/70 max-w-[30ch]">Tell us what you are building and we will set up your portal access.</p>
            <Button to={PORTAL_CTA}>Get API keys</Button>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
