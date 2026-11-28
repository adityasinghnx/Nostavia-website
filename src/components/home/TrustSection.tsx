import React from 'react';
import { EyeOff, FileCheck2, Globe2, Layers, ToggleLeft, UserCheck, type LucideIcon } from 'lucide-react';
import { controls, regulations, TRUST_PATH, type ControlIcon } from '../../content/trust';
import { Label, TextLink } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';
import { IconSquare } from '../aura/kit';

export const controlIcons: Record<ControlIcon, LucideIcon> = {
  region: Globe2,
  isolate: Layers,
  ai: ToggleLeft,
  deidentify: EyeOff,
  consent: FileCheck2,
  people: UserCheck,
};

/** The six controls as quiet panels, each with its control icon. Shared with the Trust page. */
export const ControlGrid: React.FC = () => (
  <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
    {controls.map((c, i) => {
      const Icon = controlIcons[c.icon];
      return (
        <Reveal as="li" key={c.title} delay={(i % 3) * 0.06} className="rounded-tile bg-surface p-6 md:p-8 flex sm:min-h-[250px] flex-col justify-between gap-6 sm:gap-8">
          <div className="flex items-center justify-between">
            <IconSquare size={40}>
              <Icon className="w-[17px] h-[17px]" strokeWidth={1.4} />
            </IconSquare>
            <span className="text-[12px] tabular-nums text-fg/30">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <div>
            <h3 className="text-[20px] leading-[1.2] font-[500] tracking-[-0.018em]">{c.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-fg/55 max-w-[38ch]">{c.body}</p>
          </div>
        </Reveal>
      );
    })}
  </ul>
);

/* Home: how health data is protected, and the rules the platform is built to. */
export const TrustSection: React.FC<{ index?: string }> = ({ index = '07' }) => (
  <section id="trust" data-theme="white" aria-labelledby="trust-title" className="relative isolate py-[clamp(4.25rem,10vw,9.5rem)]">
    <div className="wrap relative">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-14 md:mb-20">
        <div className="lg:col-span-7">
          <Label index={index}>Trust and security</Label>
          <SplitHeading id="trust-title" className="t-h1 mt-6 max-w-[14ch]" text="Built for the scrutiny of *health data.*" />
        </div>
        <Reveal className="lg:col-span-5 flex flex-col gap-6">
          <p className="text-[16px] leading-relaxed text-fg/60 text-pretty">
            Patient records deserve more than a privacy policy. Privacy and clinical safety are part of how the platform is built, not a setting you switch on later.
          </p>
          <TextLink to={TRUST_PATH}>Visit the Trust Center</TextLink>
        </Reveal>
      </div>

      <ControlGrid />

      <Reveal className="mt-1.5 grid md:grid-cols-12 gap-6 rounded-tile bg-surface p-6 md:p-8 items-start">
        <p className="md:col-span-3 t-label text-fg/45 pt-1">Regulations</p>
        <ul className="md:col-span-9 grid sm:grid-cols-2 gap-x-10 gap-y-6">
          {regulations.map((r) => (
            <li key={r.region} className="flex gap-4">
              <span className="shrink-0 rounded-[5px] bg-fg/[0.06] px-2 py-1 text-[12px] font-medium leading-none text-fg/70 h-fit">{r.region}</span>
              <span className="text-[15px] leading-snug text-fg/75">{r.name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);
