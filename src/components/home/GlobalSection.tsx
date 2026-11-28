import React, { useEffect, useState } from 'react';
import { REGIONS } from '../../content/site';
import { Label } from '../ui/primitives';
import { Reveal, SplitHeading } from '../ui/motion';
import { cn } from '../../lib/cn';

/** Working hours shaded on each day line. */
const OPEN = 9;
const CLOSE = 18;

const formatters = REGIONS.map((r) => new Intl.DateTimeFormat('en-GB', { timeZone: r.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }));

const read = () =>
  formatters.map((f) => {
    const parts = f.formatToParts(new Date());
    const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
    const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    return { label: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`, minutes: h * 60 + m, open: h >= OPEN && h < CLOSE };
  });

const ticks = ['00', '06', '12', '18', '24'];

/* Home: the regions we serve, each as a 24-hour line with its working day and the time now. */
export const GlobalSection: React.FC<{ index?: string; theme?: 'canvas' | 'white' }> = ({ index = '08', theme = 'canvas' }) => {
  const [now, setNow] = useState(read);
  useEffect(() => {
    const t = window.setInterval(() => setNow(read()), 30000);
    return () => window.clearInterval(t);
  }, []);
  const openCount = now.filter((n) => n.open).length;

  return (
    <section id="global" data-theme={theme} aria-labelledby="global-title" className="relative isolate py-[clamp(4.25rem,10vw,9.5rem)]">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14 md:mb-20">
          <div className="lg:col-span-7">
            <Label index={index}>Global</Label>
            <SplitHeading id="global-title" className="t-h1 mt-6 max-w-[12ch]" text="One platform, *five regions.*" />
          </div>
          <Reveal className="lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-fg/60 text-pretty">
              Health businesses across India, the UAE, Europe, the USA and Australia work with Nostavia. Wherever you are, your data stays in the region you work in.
            </p>
          </Reveal>
        </div>

        <Reveal>
          {/* Hour scale, aligned with the day lines below */}
          <div aria-hidden="true" className="hidden md:grid grid-cols-[11rem_1fr_11rem] gap-8 px-6 pb-3">
            <span />
            <div className="relative h-4">
              {ticks.map((t, i) => (
                <span key={t} className="absolute top-0 -translate-x-1/2 text-[11.5px] tabular-nums text-fg/35" style={{ left: `${(i / (ticks.length - 1)) * 100}%` }}>
                  {t}
                </span>
              ))}
            </div>
            <span />
          </div>

          <ul className="flex flex-col gap-1.5">
            {REGIONS.map((r, i) => {
              const n = now[i];
              return (
                <li key={r.name} className="grid grid-cols-[1fr_auto] md:grid-cols-[11rem_1fr_11rem] items-center gap-x-8 gap-y-4 rounded-tile bg-surface px-5 py-5 md:px-6">
                  <p className="text-[clamp(1.3rem,2vw,1.75rem)] leading-none tracking-[-0.025em] font-[400]">{r.name}</p>

                  {/* The day as a strip: the working day in colour, a honey mark at the time now */}
                  <div aria-hidden="true" className="col-span-2 md:col-span-1 row-start-2 md:row-start-auto relative h-11 rounded-[6px] bg-fg/[0.045]">
                    <div
                      className="absolute inset-y-0 rounded-[6px] bg-[linear-gradient(90deg,#3f7c46_0%,#7fae6f_30%,#bccf95_62%,#e0d48e_100%)]"
                      style={{ left: `${(OPEN / 24) * 100}%`, width: `${((CLOSE - OPEN) / 24) * 100}%` }}
                    />
                    {Array.from({ length: 23 }, (_, h) => (
                      <span key={h} className={cn('absolute bottom-1.5 w-px', (h + 1) % 6 === 0 ? 'h-3' : 'h-1.5', h + 1 > OPEN && h + 1 < CLOSE ? 'bg-white/55' : 'bg-fg/15')} style={{ left: `${((h + 1) / 24) * 100}%` }} />
                    ))}
                    <div className="absolute inset-y-0 -translate-x-1/2 transition-[left] duration-1000 ease-out" style={{ left: `${(n.minutes / 1440) * 100}%` }}>
                      <span className="absolute inset-y-1 left-1/2 w-px -translate-x-1/2 bg-fg/60" />
                      <span className={cn('absolute -top-1.5 left-1/2 -translate-x-1/2 block h-3 w-3 rounded-full', n.open ? 'honey-dot !h-3 !w-3' : 'bg-fg/40 ring-4 ring-fg/[0.06]')} />
                    </div>
                  </div>

                  <p className="text-right md:text-left flex flex-col md:flex-row md:items-baseline md:justify-end gap-1 md:gap-3">
                    <span className="text-[15px] font-medium tabular-nums text-fg/85">
                      {n.label} <span className="font-normal text-fg/40">{r.zone}</span>
                    </span>
                    <span className={cn('text-[12.5px] whitespace-nowrap', n.open ? 'text-accent' : 'text-fg/40')}>{n.open ? 'Working day' : 'After hours'}</span>
                  </p>
                </li>
              );
            })}
          </ul>

          <p className="mt-6 text-[13.5px] text-fg/45">
            {openCount > 0 ? `Right now it is the working day in ${openCount === 1 ? 'one' : openCount === 2 ? 'two' : openCount === 3 ? 'three' : openCount === 4 ? 'four' : 'all five'} of our regions.` : 'Right now every region is after hours.'}
          </p>
        </Reveal>
      </div>
    </section>
  );
};
