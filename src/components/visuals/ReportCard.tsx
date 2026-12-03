import React from 'react';
import { cn } from '../../lib/cn';
import { ScaledFrame } from './ScaledFrame';

/* A NostaviaOS report: every marker explained in plain language, under the lab's own brand. Sample data.
   Drawn in the aura style: a white sheet, two reading tiles, markers on hairline scales. */

const markers = [
  { name: 'HbA1c', value: '5.4', unit: '%', verdict: 'In range', bar: 0.42 },
  { name: 'LDL cholesterol', value: '96', unit: 'mg/dL', verdict: 'Optimal', bar: 0.3 },
  { name: 'Vitamin D', value: '18', unit: 'ng/mL', verdict: 'Low', bar: 0.18 },
  { name: 'Ferritin', value: '412', unit: 'ng/mL', verdict: 'High', bar: 0.86 },
];

const verdictTone: Record<string, string> = {
  Optimal: 'bg-[#2F6A3B]/10 text-[#2F6A3B]',
  'In range': 'bg-[#151515]/[0.06] text-[#151515]/60',
  Low: 'bg-[#E0A85A]/20 text-[#8A5A14]',
  High: 'bg-[#EC8C66]/20 text-[#9A3F1F]',
};

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.3 -0.45'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export const ReportCard: React.FC<{ className?: string; upscale?: boolean }> = ({ className, upscale }) => (
  <ScaledFrame width={520} height={560} className={className} upscale={upscale} label="Sample NostaviaOS report: biological age, heart risk and four lab markers, each explained in plain language.">
    <div className="h-full w-full rounded-[10px] bg-white p-5 font-sans text-left text-[#151515] shadow-[0_50px_90px_-50px_rgba(0,0,0,0.35),0_12px_30px_-20px_rgba(0,0,0,0.2)] ring-1 ring-black/[0.04]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-[7px] bg-[#1FB5C9] text-[11px] font-semibold text-white">YL</span>
          <div>
            <p className="text-[14px] font-medium leading-tight">Your Lab</p>
            <p className="text-[11px] text-[#151515]/45">Health report · 23 Oct</p>
          </div>
        </div>
        <span className="text-[11px] text-[#151515]/45">Sample data</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-1.5">
        <div className="aura-forest relative overflow-hidden rounded-[6px] p-4 text-white">
          <span className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: GRAIN }} />
          <p className="relative text-[11.5px] text-white/80">Biological age</p>
          <p className="relative mt-2 flex items-baseline gap-2">
            <span className="text-[40px] font-light leading-none tracking-[-0.05em]">34</span>
            <span className="text-[11.5px] text-white/75">vs 38 real age</span>
          </p>
          <div className="relative mt-4 flex items-center gap-1">
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} className={cn('h-1 w-1 rounded-full', i === 4 ? 'h-2.5 w-2.5 bg-[#F2D27A] shadow-[0_0_10px_rgba(242,210,122,0.9)]' : 'bg-white/60')} />
            ))}
          </div>
        </div>
        <div className="aura-sage relative overflow-hidden rounded-[6px] p-4 text-white">
          <span className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: GRAIN }} />
          <p className="relative text-[11.5px] text-white/80">Heart and metabolic risk</p>
          <p className="relative mt-2 text-[40px] font-light leading-none tracking-[-0.04em]">Low</p>
          <p className="relative mt-3 text-[11px] text-white/80">Driven by LDL, HbA1c and sleep</p>
        </div>
      </div>

      <ul className="mt-3 divide-y divide-[#151515]/[0.07]">
        {markers.map((m) => (
          <li key={m.name} className="grid grid-cols-[1fr_96px_70px] items-center gap-3 py-3">
            <div>
              <p className="text-[13.5px] font-medium text-[#151515]/85">{m.name}</p>
              <div className="relative mt-2 h-px w-full bg-[#151515]/[0.12]">
                <span
                  className={cn('absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-2 w-2 rounded-full', m.verdict === 'High' || m.verdict === 'Low' ? 'bg-[#EC8C66]' : 'bg-[#F2D27A] ring-1 ring-[#C99A2E]/40')}
                  style={{ left: `${m.bar * 100}%` }}
                />
              </div>
            </div>
            <p className="text-right text-[15px] font-light tabular-nums">
              {m.value} <span className="text-[10.5px] text-[#151515]/40">{m.unit}</span>
            </p>
            <span className={cn('rounded-[4px] py-1 text-center text-[10.5px] font-medium', verdictTone[m.verdict])}>{m.verdict}</span>
          </li>
        ))}
      </ul>

      <div className="aura-mist mt-3 rounded-[6px] p-4">
        <p className="text-[11px] font-medium text-[#151515]/50">In plain words</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#151515]/80">Most of your results are in a healthy range. Ferritin is higher than usual and vitamin D is low, so your doctor will go through both with you.</p>
      </div>
    </div>
  </ScaledFrame>
);
