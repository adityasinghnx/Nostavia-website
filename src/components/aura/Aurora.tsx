import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/cn';

/* ─────────────────────────────────────────────────────────────────────────────
 * Aurora: soft fields of the aura colours drifting slowly behind type, like the
 * gradient tiles opened up to fill a stage. Used by the first-visit loader.
 * Calm by rule: every field takes 16 seconds or more to travel.
 * ──────────────────────────────────────────────────────────────────────────── */

/** Every aura tone, as in the spectrum. */
export const SPECTRUM_FIELDS = ['#2f6a3b', '#8db77a', '#e1c45a', '#ec8c66', '#6a8396'];

/* Where each field starts (percent of the stage), how big it is, and the loop it drifts along. */
const PLACES = [
  { x: 22, y: 30, s: 62, path: { x: [0, 8, -4, 0], y: [0, 6, 10, 0] }, t: 18 },
  { x: 72, y: 26, s: 54, path: { x: [0, -10, -2, 0], y: [0, 8, -4, 0] }, t: 21 },
  { x: 54, y: 62, s: 58, path: { x: [0, 6, -8, 0], y: [0, -8, 2, 0] }, t: 16 },
  { x: 16, y: 78, s: 48, path: { x: [0, 10, 4, 0], y: [0, -6, -10, 0] }, t: 23 },
  { x: 86, y: 74, s: 50, path: { x: [0, -6, -12, 0], y: [0, -10, 0, 0] }, t: 19 },
];

export const Aurora: React.FC<{ colors?: string[]; className?: string; opacity?: number; blur?: number }> = ({ colors = SPECTRUM_FIELDS, className, opacity = 0.7, blur = 70 }) => {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute inset-[-25%]" style={{ filter: `blur(${blur}px)`, opacity }}>
        {colors.map((c, i) => {
          const p = PLACES[i % PLACES.length];
          return (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.s}%`,
                aspectRatio: '1',
                translate: '-50% -50%',
                background: `radial-gradient(circle at 50% 50%, ${c} 0%, ${c}00 68%)`,
              }}
              animate={reduce ? undefined : { x: p.path.x.map((v) => `${v}%`), y: p.path.y.map((v) => `${v}%`) }}
              transition={{ duration: p.t, repeat: Infinity, ease: 'easeInOut' }}
            />
          );
        })}
      </div>
      {/* The same fine grain the aura tiles carry */}
      <div className="aura-grain absolute inset-0" />
    </div>
  );
};
