import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { problems } from '../../content/offer';
import { Label } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';

/* ─────────────────────────────────────────────────────────────────────────────
 * "Your team is the glue": every system wired through one small circle of
 * people. The lines draw themselves once, slowly, when the figure arrives.
 * ──────────────────────────────────────────────────────────────────────────── */

const W = 600;
const H = 540;
const C = { x: 300, y: 270 };

const nodes = problems.systems.map((label, i, all) => {
  const a = (i / all.length) * Math.PI * 2 - Math.PI / 2 + 0.18;
  return { label, x: C.x + Math.cos(a) * 238, y: C.y + Math.sin(a) * 200 };
});

/* A few direct links between systems, the ones people bridge by re-typing */
const crossLinks: [number, number][] = [
  [0, 3],
  [1, 6],
  [2, 8],
  [4, 9],
  [5, 7],
  [0, 5],
];

const curve = (x1: number, y1: number, x2: number, y2: number, bend: number) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${(mx + (y2 - y1) * bend).toFixed(1)} ${(my - (x2 - x1) * bend).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

const Glue: React.FC = () => {
  const reduce = useReducedMotion();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible" role="img" aria-label="Ten everyday systems, from the lab system to WhatsApp and client portals, all connected only through your team, who move the work between them by hand.">
      {crossLinks.map(([a, b], i) => (
        <path key={`x${i}`} d={curve(nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y, i % 2 ? 0.25 : -0.25)} fill="none" stroke="rgb(var(--fg) / 0.12)" strokeDasharray="2 5" />
      ))}
      {nodes.map((n, i) => (
        <motion.path
          key={n.label}
          d={curve(n.x, n.y, C.x, C.y, i % 2 ? 0.18 : -0.18)}
          fill="none"
          stroke="rgb(var(--fg) / 0.28)"
          strokeWidth="0.9"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1.8, delay: 0.2 + i * 0.08, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
      {nodes.map((n) => {
        const w = n.label.length * 7.2 + 26;
        return (
          <g key={`n-${n.label}`} transform={`translate(${n.x} ${n.y})`}>
            <rect x={-w / 2} y={-16} width={w} height={32} rx={7} fill="rgb(var(--bg))" stroke="rgb(var(--fg) / 0.1)" />
            <text textAnchor="middle" dy="4.5" fontSize="13" fill="rgb(var(--fg) / 0.78)" style={{ fontFamily: 'inherit', fontWeight: 500 }}>
              {n.label}
            </text>
          </g>
        );
      })}
      <circle cx={C.x} cy={C.y} r="96" fill="none" stroke="rgb(var(--fg) / 0.07)" />
      <circle cx={C.x} cy={C.y} r="80" fill="none" stroke="rgb(var(--fg) / 0.1)" strokeDasharray="2 5" />
      <circle cx={C.x} cy={C.y} r="64" fill="rgb(var(--bg))" stroke="rgb(var(--fg) / 0.14)" />
      <circle cx={C.x} cy={C.y - 30} r="13" fill="#F2D27A" opacity="0.25" />
      <circle cx={C.x} cy={C.y - 30} r="5" fill="#F2D27A" stroke="rgba(201,154,46,0.35)" strokeWidth="0.8" />
      <text x={C.x} y={C.y + 6} textAnchor="middle" fontSize="18" fill="rgb(var(--fg))" style={{ fontFamily: 'inherit', letterSpacing: '-0.02em', fontWeight: 450 }}>
        Your team
      </text>
      <text x={C.x} y={C.y + 26} textAnchor="middle" fontSize="12" fill="rgb(var(--fg) / 0.45)" style={{ fontFamily: 'inherit' }}>
        by hand
      </text>
    </svg>
  );
};

export const ProblemSection: React.FC = () => (
  <section id="problem" data-theme="white" aria-labelledby="problem-title" className="relative isolate py-[clamp(4.25rem,11vw,10.5rem)] overflow-hidden">
    <div className="wrap grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
      <div className="lg:col-span-5">
        <Label index="02">The problem</Label>
        <SplitHeading id="problem-title" className="t-h2 mt-6" text={problems.heading} />
        <ol className="mt-10 border-t border-fg/[0.12]">
          {problems.items.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 0.05} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 border-b border-fg/[0.12] text-[16.5px] leading-snug">
              <span className="text-[12px] tabular-nums text-fg/35 pt-1">{String(i + 1).padStart(2, '0')}</span>
              {item}
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal className="lg:col-span-7 lg:pl-10" delay={0.1}>
        <div className="hidden sm:block">
          <Glue />
        </div>
        {/* Phones: the diagram's labels would be too small, so the systems sit as chips around the team */}
        <div className="sm:hidden rounded-tile bg-surface p-5" role="img" aria-label="Ten everyday systems, all connected only through your team, who move the work between them by hand.">
          <ul aria-hidden="true" className="flex flex-wrap justify-center gap-1.5">
            {problems.systems.slice(0, 5).map((s) => (
              <li key={s} className="rounded-[7px] border border-fg/10 bg-bg px-2.5 py-1.5 text-[13px] text-fg/75">{s}</li>
            ))}
          </ul>
          <div aria-hidden="true" className="relative my-5 flex flex-col items-center">
            <span className="absolute left-1/2 top-[-14px] bottom-[-14px] w-px -translate-x-1/2 bg-fg/15" />
            <span className="relative grid h-28 w-28 place-items-center rounded-full border border-fg/15 bg-bg text-center">
              <span>
                <span className="mx-auto mb-2 block h-2 w-2 rounded-full bg-honey shadow-[0_0_10px_rgba(242,210,122,0.9)]" />
                <span className="block text-[16px] leading-none tracking-[-0.02em]">Your team</span>
                <span className="mt-1.5 block text-[12px] text-fg/45">by hand</span>
              </span>
            </span>
          </div>
          <ul aria-hidden="true" className="flex flex-wrap justify-center gap-1.5">
            {problems.systems.slice(5).map((s) => (
              <li key={s} className="rounded-[7px] border border-fg/10 bg-bg px-2.5 py-1.5 text-[13px] text-fg/75">{s}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);
