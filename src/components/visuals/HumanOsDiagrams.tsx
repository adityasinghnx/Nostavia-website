import React from 'react';
import { Link } from 'react-router-dom';
import { apps, appLink, blocks, editions, flow, HUMAN_OS_PATH, packs } from '../../content/human-os';
import { cn } from '../../lib/cn';
import { Arrow } from '../ui/primitives';
import { Reveal } from '../ui/motion';
import { AuraTile, TileHead } from '../aura/kit';
import { Orb } from '../aura/art';
import { AppName } from '../page/HumanOsKit';

/* ─────────────────────────────────────────────────────────────────────────────
 * The two NostaviaOS diagrams, built as HTML so every word stays readable.
 *   ActionFlow    what it does: your data, NostaviaOS, action under your brand,
 *                 what happened next, and the loop back
 *   StackDiagram  how it fits together: what you choose on top, what powers
 *                 it underneath, and the record of results down the side
 * ──────────────────────────────────────────────────────────────────────────── */

const FlowList: React.FC<{ items: string[]; light?: boolean }> = ({ items, light }) => (
  <ul className={cn('mt-5 border-t', light ? 'border-white/25' : 'border-fg/[0.08]')}>
    {items.map((it) => (
      <li key={it} className={cn('border-b py-2.5 text-[15px] leading-snug', light ? 'border-white/25 text-fg' : 'border-fg/[0.08] text-fg/80')}>
        {it}
      </li>
    ))}
  </ul>
);

/** The arrow between two steps: across on wide screens, down on phones. */
const Connector: React.FC = () => (
  <li aria-hidden="true" className="flex items-center justify-center py-1 lg:py-0 lg:px-1">
    <span className="grid h-8 w-8 place-items-center rounded-full bg-white ring-1 ring-fg/[0.08] text-fg/60">
      <Arrow className="h-3.5 w-3.5 rotate-90 lg:rotate-0" />
    </span>
  </li>
);

const FlowCard: React.FC<{ index: string; title: string; items: string[] }> = ({ index, title, items }) => (
  <li className="sheet flex flex-col p-5 md:p-6">
    <p className="flex items-baseline gap-2.5 t-label text-fg/50">
      <span className="tabular-nums text-fg/35">{index}</span>
      {title}
    </p>
    <FlowList items={items} />
  </li>
);

export const ActionFlow: React.FC<{ className?: string }> = ({ className }) => (
  <Reveal className={className}>
    <ol className="grid lg:grid-cols-[1fr_auto_1.1fr_auto_1fr_auto_1fr] items-stretch">
      <FlowCard index="01" title={flow.data.title} items={flow.data.items} />
      <Connector />
      <li>
        <AuraTile tone="forest" scrim="top" className="flex h-full flex-col p-5 md:p-6">
          <TileHead label={<span className="flex items-baseline gap-2.5"><span className="tabular-nums text-fg/60">02</span>{flow.engine.title}</span>} />
          <FlowList items={flow.engine.items} light />
          <div className="flex flex-1 items-end justify-center pt-6">
            <Orb className="h-[84px] w-[84px]" />
          </div>
        </AuraTile>
      </li>
      <Connector />
      <FlowCard index="03" title={flow.action.title} items={flow.action.items} />
      <Connector />
      <FlowCard index="04" title={flow.result.title} items={flow.result.items} />
    </ol>
    {/* The loop back: results feed the next action */}
    <div className="mt-1.5">
      <div aria-hidden="true" className="hidden lg:block relative h-9 ml-[37%] mr-[12%] rounded-b-[14px] border-x border-b border-fg/20">
        <span className="absolute -left-[5px] -top-1 h-2.5 w-2.5 rotate-45 border-l border-t border-fg/40 bg-canvas" />
        <span className="honey-dot absolute -bottom-[4px] left-1/2 -translate-x-1/2" />
      </div>
      <p className="mt-4 text-center text-[14.5px] leading-relaxed text-fg/60 text-pretty">{flow.loop}</p>
    </div>
  </Reveal>
);

/* ── How it fits together ── */

const Chip: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link to={to} className="rounded-[6px] border border-fg/[0.1] bg-white px-3 py-1.5 text-[13.5px] leading-tight text-fg/80 transition-colors duration-300 hover:border-fg/25 hover:text-fg">
    {children}
  </Link>
);

const Layer: React.FC<{ name: string; note: string; id?: string; children: React.ReactNode }> = ({ name, note, id, children }) => (
  <div id={id} className="sheet grid scroll-mt-28 gap-4 p-5 md:grid-cols-[200px_1fr] md:gap-6">
    <div>
      <p className="text-[16px] font-[500] tracking-[-0.01em]">{name}</p>
      <p className="mt-1 text-[13px] leading-snug text-fg/50">{note}</p>
    </div>
    <div className="flex flex-wrap content-start gap-1.5">{children}</div>
  </div>
);

const at = (id: string) => `${HUMAN_OS_PATH}#${id}`;

export const StackDiagram: React.FC<{ className?: string }> = ({ className }) => (
  <Reveal className={cn('grid gap-1.5 lg:grid-cols-[1fr_56px]', className)}>
    <div className="flex flex-col gap-1.5">
      <p className="flex items-center gap-2.5 px-1 pb-1 t-label text-fg/45">
        <span aria-hidden="true" className="h-[1.5px] w-6 rounded-full bg-honey-500" />
        What you choose
      </p>
      <Layer name="Editions" note="A ready set of apps for your industry">
        {editions.map((e) => (
          <Chip key={e.id} to={at('editions')}>
            {e.name}
          </Chip>
        ))}
      </Layer>
      <Layer id="packs" name="Packs" note="Depth for a life stage or a focus area">
        {packs
          .filter((p) => !p.soon)
          .map((p) => (
            <span key={p.name} className="rounded-[6px] border border-fg/[0.1] bg-white px-3 py-1.5 text-[13.5px] leading-tight text-fg/80">
              {p.name}
            </span>
          ))}
      </Layer>
      <Layer name="Apps" note="What you switch on">
        {apps.map((a) => (
          <Chip key={a.slug} to={appLink(a.slug)}>
            <AppName name={a.name} />
          </Chip>
        ))}
      </Layer>
      <Layer name="Console and developer platform" note="What makes it yours">
        <Link to={at('setup')} className="flex-1 basis-[240px] rounded-[6px] border border-fg/[0.1] bg-white px-4 py-3 hover:border-fg/25 transition-colors">
          <span className="block text-[14.5px] text-fg">Console</span>
          <span className="mt-0.5 block text-[13px] leading-snug text-fg/55">Brand, programmes, protocols, messages and dashboards, as settings</span>
        </Link>
        <Link to="/developers" className="flex-1 basis-[240px] rounded-[6px] border border-fg/[0.1] bg-white px-4 py-3 hover:border-fg/25 transition-colors">
          <span className="block text-[14.5px] text-fg">Developer platform</span>
          <span className="mt-0.5 block text-[13px] leading-snug text-fg/55">APIs, SDKs and a sandbox to build on NostaviaOS</span>
        </Link>
      </Layer>

      <p className="mt-3 flex items-center gap-2.5 px-1 pb-1 t-label text-fg/45">
        <span aria-hidden="true" className="h-[1.5px] w-6 rounded-full bg-honey-500" />
        What powers it
      </p>
      <AuraTile tone="forest" scrim="bottom" className="grid gap-4 p-5 md:grid-cols-[200px_1fr] md:gap-6">
        <div>
          <p className="text-[16px] font-[500] tracking-[-0.01em] text-fg">The engine</p>
          <p className="mt-1 text-[13px] leading-snug text-fg/75">The same building blocks under every client</p>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {blocks.map((b) => (
            <li key={b.title}>
              <div className="h-full rounded-[6px] bg-[#151515]/[0.08] px-3 py-2.5 ring-1 ring-inset ring-white/25">
                <span className="block text-[14px] text-fg">{b.title}</span>
                <span className="block text-[12px] leading-snug text-fg/80">{b.short}</span>
              </div>
            </li>
          ))}
        </ul>
      </AuraTile>
    </div>

    {/* Down the side: every app records what happened next */}
    <div className="sheet relative flex items-center gap-3 px-5 py-4 lg:flex-col lg:justify-between lg:px-0 lg:py-6 lg:mt-[30px]">
      <span aria-hidden="true" className="hidden lg:block w-[1.5px] flex-1 rounded-full bg-honey-500/80" />
      <p className="text-[13.5px] text-fg/70 lg:[writing-mode:vertical-rl] lg:rotate-180 lg:py-4">
        <span className="text-fg">Every app records</span> what happened next
      </p>
      <span aria-hidden="true" className="hidden lg:block w-[1.5px] flex-1 rounded-full bg-honey-500/80" />
      <span aria-hidden="true" className="honey-dot ml-auto lg:ml-0 lg:mt-3" />
    </div>
  </Reveal>
);
