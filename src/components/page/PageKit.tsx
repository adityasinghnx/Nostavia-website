import React from 'react';
import { Label, TextLink } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';
import { cn } from '../../lib/cn';
import { AuraTile, TileHead, type AuraTone } from '../aura/kit';

/* Building blocks shared by the home page and the inner pages. */

/** The page's signature tile: one aura with its drawing, beside the hero title. */
export const PageArt: React.FC<{ tone: AuraTone; label: string; caption?: string; children: React.ReactNode; className?: string }> = ({ tone, label, caption, children, className }) => (
  <AuraTile tone={tone} scrim="bottom" className={cn('flex h-[300px] flex-col p-5', className)}>
    <TileHead label={label} />
    <div className="flex flex-1 items-center justify-center">{children}</div>
    {caption && <p className="text-[13px] text-fg/80">{caption}</p>}
  </AuraTile>
);

export const PageHero: React.FC<{
  label: string;
  /** A product lockup shown in place of the small label (the NostaviaOS version lockup). */
  lockup?: React.ReactNode;
  title: string;
  intro: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  art?: React.ReactNode;
  children?: React.ReactNode;
  theme?: 'canvas' | 'white';
  display?: boolean;
}> = ({ label, lockup, title, intro, actions, aside, art, children, theme = 'canvas', display }) => (
  <section data-theme={theme} aria-labelledby="page-title" className="relative isolate overflow-clip pt-32 md:pt-40 pb-[clamp(4rem,8vw,7rem)]">
    <div className="wrap relative">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className={art ? 'lg:col-span-8' : 'lg:col-span-12'}>
          {lockup ?? <Label>{label}</Label>}
          <SplitHeading id="page-title" as="h1" trigger="mount" delay={0.15} className={cn('mt-7', display ? 't-display max-w-[13ch]' : 't-h1 max-w-[16ch]')} text={title} />
        </div>
        {art && (
          <Reveal className="hidden lg:block lg:col-span-4" delay={0.35}>
            {art}
          </Reveal>
        )}
      </div>
      <div className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-10 items-end">
        <Reveal className="lg:col-span-6 flex flex-col items-start gap-8" delay={0.5}>
          <div className="t-lead text-fg/60 text-pretty max-w-[50ch]">{intro}</div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </Reveal>
        {aside && (
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.6}>
            {aside}
          </Reveal>
        )}
      </div>
      {children && (
        <Reveal className="mt-16 md:mt-24" delay={0.7}>
          {children}
        </Reveal>
      )}
    </div>
  </section>
);

/**
 * The one section head, on every page: index and label over a honey rule, the title
 * (grey second half in *asterisks*), and an intro with at most one link on the right.
 */
export const SectionHead: React.FC<{
  label: string;
  index?: string;
  title: string;
  id: string;
  intro?: React.ReactNode;
  link?: { to: string; label: string };
  actions?: React.ReactNode;
  className?: string;
  titleClassName?: string;
}> = ({ label, index, title, id, intro, link, actions, className, titleClassName }) => (
  <div className={cn('grid lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-14 md:mb-20', className)}>
    <div className="lg:col-span-7">
      <Label index={index}>{label}</Label>
      <SplitHeading id={id} className={cn('t-h2 mt-6 max-w-[20ch]', titleClassName)} text={title} />
    </div>
    {(intro || link || actions) && (
      <Reveal className="lg:col-span-5 flex flex-col items-start gap-6">
        {intro && <div className="text-[16px] leading-relaxed text-fg/60 text-pretty max-w-[46ch]">{intro}</div>}
        {actions}
        {link && <TextLink to={link.to}>{link.label}</TextLink>}
      </Reveal>
    )}
  </div>
);

/** Numbered list with hairlines, used for principles and steps. */
export const RuledList: React.FC<{ items: { title: string; body: string }[]; numbered?: boolean; columns?: 1 | 2 }> = ({ items, numbered = true, columns = 1 }) => (
  <ul className={cn('border-t border-fg/[0.1]', columns === 2 && 'grid md:grid-cols-2 md:gap-x-12')}>
    {items.map((item, i) => (
      <Reveal as="li" key={item.title} delay={(i % 4) * 0.05} className="grid grid-cols-[2.75rem_1fr] gap-4 py-8 border-b border-fg/[0.1]">
        <span className="self-start pt-2 text-[12px] tabular-nums text-fg/35">
          {numbered ? String(i + 1).padStart(2, '0') : ''}
        </span>
        <div>
          <h3 className="t-h3">{item.title}</h3>
          <p className="mt-3 text-[15.5px] leading-relaxed text-fg/55 max-w-[52ch]">{item.body}</p>
        </div>
      </Reveal>
    ))}
  </ul>
);
