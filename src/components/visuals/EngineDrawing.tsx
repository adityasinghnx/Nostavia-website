import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from '../ui/motion';
import { ScaledFrame } from './ScaledFrame';

/* ─────────────────────────────────────────────────────────────────────────────
 * The Human OS hero drawing: the engine as stacked hairline layers, with app
 * names set around it as text. Their lines meet at one honey point above the
 * engine. Motion: the lines draw once, the layers drift slowly. Drawn at a
 * fixed size and scaled to its tile.
 * ──────────────────────────────────────────────────────────────────────────── */

const W = 440;
const H = 400;
const HONEY = '#F2D27A';
const STROKE = 'rgba(255,255,255,0.8)';
const FAINT = 'rgba(255,255,255,0.38)';

const CX = W / 2;
/** Where the apps meet the engine. */
const JX = CX;
const JY = 178;

/* The layers, top to bottom. */
const LAYERS = [222, 254, 286, 318];
const RX = 112;
const RY = 30;

const ellipse = (cy: number, rx = RX, ry = RY) => `M${CX - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`;

/* App names, with the point each line starts from. */
const labels: { name: string; x: number; y: number; side: 'left' | 'right' }[] = [
  { name: 'Smart Report', x: 168, y: 46, side: 'left' },
  { name: 'Companion', x: 118, y: 104, side: 'left' },
  { name: 'Visit Brief', x: 96, y: 162, side: 'left' },
  { name: 'Re-Test and Care Loop', x: 272, y: 46, side: 'right' },
  { name: 'Front Desk Agent', x: 322, y: 104, side: 'right' },
  { name: 'Command Center', x: 330, y: 162, side: 'right' },
];

const line = (x: number, y: number) => {
  const cx = (x + JX) / 2;
  return `M${x} ${y}C${cx} ${y} ${JX} ${(y + JY) / 2} ${JX} ${JY}`;
};

export const ENGINE_ALT =
  'Line drawing of Human OS as one engine of stacked layers, with apps around it: Smart Report, Companion, Visit Brief, Re-Test and Care Loop, Front Desk Agent and Command Center. Their lines meet the engine at one point.';

export const EngineDrawing: React.FC<{ className?: string }> = ({ className }) => {
  const reduce = useReducedMotion();
  const draw = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 1.8, delay, ease: EASE },
        };
  const drift = (i: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -3 - i, 0] },
          transition: { duration: 9 + i * 1.5, repeat: Infinity, ease: 'easeInOut' as const, delay: 2 + i * 0.6 },
        };

  return (
    <ScaledFrame width={W} height={H} label={ENGINE_ALT} className={className}>
      <div className="relative h-full w-full">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" fill="none">
          {/* The engine: layers drift a little, each at its own pace */}
          {LAYERS.slice()
            .reverse()
            .map((cy, ri) => {
              const i = LAYERS.length - 1 - ri;
              return (
                <motion.g key={cy} {...drift(i)}>
                  <motion.path d={ellipse(cy)} stroke={i === 0 ? STROKE : FAINT} strokeWidth={i === 0 ? 1 : 0.9} {...draw(0.2 + i * 0.15)} />
                  {i === 0 && <motion.path d={ellipse(cy, RX * 0.62, RY * 0.62)} stroke={FAINT} strokeWidth={0.8} {...draw(0.5)} />}
                  {i === 0 && <motion.path d={ellipse(cy, RX * 0.28, RY * 0.28)} stroke={FAINT} strokeWidth={0.8} {...draw(0.65)} />}
                </motion.g>
              );
            })}
          {/* Sides of the stack */}
          <motion.path d={`M${CX - RX} ${LAYERS[0]}V${LAYERS[LAYERS.length - 1]}M${CX + RX} ${LAYERS[0]}V${LAYERS[LAYERS.length - 1]}`} stroke={FAINT} strokeWidth={0.8} {...draw(0.3)} />

          {/* From the meeting point down into the engine */}
          <motion.path d={`M${JX} ${JY}V${LAYERS[0]}`} stroke={STROKE} strokeWidth={0.9} {...draw(1.1)} />

          {/* App lines */}
          {labels.map((l, i) => (
            <motion.path key={l.name} d={line(l.x, l.y)} stroke={STROKE} strokeWidth={0.8} strokeLinecap="round" {...draw(0.6 + i * 0.1)} />
          ))}

          {/* The one honey point */}
          <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.6 }}>
            <circle cx={JX} cy={JY} r={12} fill={HONEY} opacity={0.25} />
            <circle cx={JX} cy={JY} r={4.6} fill={HONEY} stroke="rgba(255,255,255,0.95)" strokeWidth={1.2} />
          </motion.g>
        </svg>

        {labels.map((l, i) => (
          <motion.p
            key={l.name}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 + i * 0.1, ease: EASE }}
            className="absolute -translate-y-1/2 whitespace-nowrap text-[14px] leading-none tracking-[-0.005em] text-white"
            style={l.side === 'left' ? { right: W - l.x + 8, top: l.y } : { left: l.x + 8, top: l.y }}
          >
            {l.name}
          </motion.p>
        ))}
        <p className="absolute inset-x-0 bottom-0 text-center text-[13px] text-white/75">Human OS</p>
      </div>
    </ScaledFrame>
  );
};
