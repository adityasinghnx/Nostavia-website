import React, { useEffect, useState } from 'react';
import { REGIONS } from '../../content/site';
import { cn } from '../../lib/cn';

const formatters = REGIONS.map((r) => new Intl.DateTimeFormat('en-GB', { timeZone: r.tz, hour: '2-digit', minute: '2-digit', hour12: false }));
const now = () => formatters.map((f) => f.format(new Date()));

/** Live time in every region we serve. */
export const RegionClocks: React.FC<{ className?: string }> = ({ className }) => {
  const [times, setTimes] = useState(now);
  useEffect(() => {
    const t = window.setInterval(() => setTimes(now()), 15000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <ul className={cn('grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5', className)}>
      {REGIONS.map((r, i) => (
        <li key={r.name} className="rounded-tile bg-surface px-5 py-5 flex flex-col gap-3">
          <span className="flex items-center gap-2 text-[15px] font-medium tracking-[-0.01em] text-fg/85">
            {r.name}
          </span>
          <span className="text-[13.5px] text-fg/50 tabular-nums">
            {times[i]} <span className="text-fg/30">{r.zone}</span>
          </span>
        </li>
      ))}
    </ul>
  );
};
