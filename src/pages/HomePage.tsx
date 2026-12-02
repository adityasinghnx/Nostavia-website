import React from 'react';
import { useSeo } from '../lib/useSeo';
import { FLAGS, ONE_LINER } from '../content/site';
import { Hero } from '../components/home/Hero';
import { LogoStrip } from '../components/home/LogoStrip';
import { OfferSection } from '../components/home/OfferSection';
import { ProblemSection } from '../components/home/ProblemSection';
import { HumanOsSection } from '../components/home/HumanOsSection';
import { StudioSection } from '../components/home/StudioSection';
import { DevelopersSection } from '../components/home/DevelopersSection';
import { HiveSection } from '../components/home/HiveSection';
import { PrinciplesSection } from '../components/home/PrinciplesSection';
import { TrustSection } from '../components/home/TrustSection';
import { GlobalSection } from '../components/home/GlobalSection';
import { CustomersSection } from '../components/home/CustomersSection';
import { FinalCta } from '../components/home/FinalCta';

type Indexed = React.FC<{ index?: string }>;

/* The numbered sections, in order. Numbers are counted here so a hidden section never leaves a gap. */
const sections: { key: string; C: Indexed; show?: boolean }[] = [
  { key: 'offer', C: OfferSection },
  { key: 'problem', C: ProblemSection },
  { key: 'human-os', C: HumanOsSection },
  { key: 'studio', C: StudioSection },
  { key: 'developers', C: DevelopersSection },
  { key: 'hive', C: HiveSection as Indexed, show: FLAGS.SHOW_HIVE },
  { key: 'principles', C: PrinciplesSection },
  { key: 'trust', C: TrustSection },
  { key: 'global', C: GlobalSection as Indexed },
  { key: 'customers', C: CustomersSection },
];

export const HomePage: React.FC = () => {
  useSeo({ title: 'Nostavia: the superintelligence behind modern healthcare', description: ONE_LINER, path: '/' });
  const shown = sections.filter((s) => s.show !== false);
  return (
    <>
      {/* Room for the launch banner above the menu bar */}
      <div aria-hidden="true" className="h-9" />
      <Hero />
      <LogoStrip />
      {shown.map(({ key, C }, i) => (
        <C key={key} index={String(i + 1).padStart(2, '0')} />
      ))}
      <FinalCta />
    </>
  );
};
