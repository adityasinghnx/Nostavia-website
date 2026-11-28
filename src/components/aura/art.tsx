import React, { createContext, useContext, useRef } from 'react';
import { motion, useInView, useReducedMotion, useTime, useTransform, type MotionValue } from 'motion/react';
import { cn } from '../../lib/cn';
import { EASE } from '../ui/motion';

/* ─────────────────────────────────────────────────────────────────────────────
 * Hairline drawings for the aura tiles: white strokes on a gradient, each a
 * reading drawn as a shape. Motion is slow and continuous (a globe turning, a
 * braid drifting), or a single draw-in when the tile arrives. Nothing races.
 * Every drawing is decorative: wrap it with a text alternative where it matters.
 * ──────────────────────────────────────────────────────────────────────────── */

const HONEY = '#F2D27A';
const STROKE = 'rgba(255,255,255,0.78)';
const FAINT = 'rgba(255,255,255,0.4)';

const f = (n: number) => n.toFixed(1);

/** Inside this, every drawing is drawn complete and still: for print and stills (the brand guide). */
export const StillArt = createContext(false);

/** Runs `render(time)` with a live clock while the drawing is on screen; a still frame otherwise. */
const Live: React.FC<{ children: (time: MotionValue<number> | null) => React.ReactNode; className?: string }> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '120px' });
  const reduce = useReducedMotion();
  const still = useContext(StillArt);
  return (
    <div ref={ref} className={cn('pointer-events-none', className)} aria-hidden="true">
      {inView && !reduce && !still ? <Clocked render={children} /> : children(null)}
    </div>
  );
};

const Clocked: React.FC<{ render: (time: MotionValue<number>) => React.ReactNode }> = ({ render }) => {
  const time = useTime();
  return <>{render(time)}</>;
};

type StrokeProps = { fill?: string; stroke?: string; strokeWidth?: string | number; opacity?: number; vectorEffect?: 'non-scaling-stroke' };

/** A path whose `d` follows the clock, without re-rendering React. */
const TimedPath: React.FC<{ time: MotionValue<number> | null; d: (t: number) => string } & StrokeProps> = ({ time, d, ...rest }) =>
  time ? <TimedPathInner time={time} d={d} {...rest} /> : <path d={d(0)} {...rest} />;

const TimedPathInner: React.FC<{ time: MotionValue<number>; d: (t: number) => string } & StrokeProps> = ({ time, d, ...rest }) => {
  const dv = useTransform(time, (ms) => d(ms / 1000));
  return <motion.path d={dv} {...rest} />;
};

const ellipsePath = (cx: number, cy: number, rx: number, ry: number) =>
  `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(rx * 2)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-rx * 2)} 0`;

/* ── Lime point with a soft glow. ── */
export const HoneyPoint: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 5 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.6} fill={HONEY} opacity="0.25" />
    <circle cx={x} cy={y} r={r} fill={HONEY} stroke="rgba(255,255,255,0.95)" strokeWidth="1.2" />
  </g>
);

/* ── Globe: latitude rings and turning meridians ── */

/*
 * A true wireframe sphere, projected orthographically: tilted towards the viewer and turning on its
 * axis. Lines on the near side are bright, lines on the far side faint, so the turn reads as a turn.
 */
const GLOBE_TILT = 0.32;
const GLOBE_SPIN = 0.16;
const GLOBE_STEPS = 72;
const globeMeridians = 6;
const BACK = 'rgba(255,255,255,0.2)';

type Pt = readonly [x: number, y: number, depth: number];

const project = (cx: number, cy: number, R: number, lat: number, lon: number): Pt => {
  const x = R * Math.cos(lat) * Math.sin(lon);
  const y = R * Math.sin(lat);
  const z = R * Math.cos(lat) * Math.cos(lon);
  return [cx + x, cy + y * Math.cos(GLOBE_TILT) + z * Math.sin(GLOBE_TILT), z * Math.cos(GLOBE_TILT) - y * Math.sin(GLOBE_TILT)];
};

/** The near or far part of a line, as one path; each step is judged at its midpoint so the halves meet with no gap. */
const face = (pts: Pt[], near: boolean) => {
  let d = '';
  let pen = false;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if ((a[2] + b[2] >= 0) === near) {
      if (!pen) d += `M${f(a[0])} ${f(a[1])}`;
      d += `L${f(b[0])} ${f(b[1])}`;
      pen = true;
    } else pen = false;
  }
  return d;
};

/** Line `i` of a globe: latitude rings first, then meridians (great circles through the poles). */
const globeLine = (i: number, near: boolean, cx: number, cy: number, R: number, t: number, lats: number) => {
  const pts: Pt[] = [];
  if (i < lats - 1) {
    const lat = -Math.PI / 2 + ((i + 1) * Math.PI) / lats;
    for (let s = 0; s <= GLOBE_STEPS; s++) pts.push(project(cx, cy, R, lat, (s / GLOBE_STEPS) * Math.PI * 2));
  } else {
    const k = i - (lats - 1);
    const lon = (k * Math.PI) / globeMeridians + t * GLOBE_SPIN;
    for (let s = 0; s <= GLOBE_STEPS; s++) {
      const u = (s / GLOBE_STEPS) * Math.PI * 2;
      // Down one side from pole to pole, and back up the other.
      pts.push(u <= Math.PI ? project(cx, cy, R, u - Math.PI / 2, lon) : project(cx, cy, R, Math.PI * 1.5 - u, lon + Math.PI));
    }
  }
  return face(pts, near);
};


/** The sphere's lines for an SVG: outline, then each line's far and near halves. */
const GlobeLines: React.FC<{ time: MotionValue<number> | null; cx: number; cy: number; R: number; lats?: number; offset?: number }> = ({ time, cx, cy, R, lats = 9, offset = 0 }) => {
  const count = lats - 1 + globeMeridians;
  return (
    <g fill="none" strokeWidth="0.8">
      {Array.from({ length: count }, (_, i) => (
        <TimedPath key={`b${i}`} time={time} d={(t) => globeLine(i, false, cx, cy, R, t + offset, lats)} stroke={BACK} />
      ))}
      <circle cx={cx} cy={cy} r={R} stroke={STROKE} />
      {Array.from({ length: count }, (_, i) => (
        <TimedPath key={`f${i}`} time={time} d={(t) => globeLine(i, true, cx, cy, R, t + offset, lats)} stroke={STROKE} />
      ))}
    </g>
  );
};

/** Two globes touching at a honey point: the heart-age figure. */
export const Vessel: React.FC<{ className?: string }> = ({ className }) => (
  <Live className={className}>
    {(time) => (
      <svg viewBox="0 0 240 400" className="h-full w-full overflow-visible">
        <GlobeLines time={time} cx={120} cy={110} R={88} />
        <GlobeLines time={time} cx={120} cy={290} R={88} offset={4} />
        <HoneyPoint x={120} y={200} r={5.5} />
      </svg>
    )}
  </Live>
);

/** A single turning globe. */
export const Globe: React.FC<{ className?: string; dot?: boolean }> = ({ className, dot = true }) => (
  <Live className={className}>
    {(time) => (
      <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible">
        <GlobeLines time={time} cx={120} cy={120} R={100} />
        {dot && <HoneyPoint x={120} y={120} r={5} />}
      </svg>
    )}
  </Live>
);

/* ── Helix: a braid of strands from a white point to a honey one ── */

const helixPath = (k: number, n: number, w: number, h: number, t: number) => {
  const amp = h * 0.42 * (0.55 + (0.45 * k) / (n - 1));
  const phase = k * 0.55 + t * 0.35;
  const pts: string[] = [];
  for (let i = 0; i <= 90; i++) {
    const x = i / 90;
    const env = Math.pow(Math.sin(Math.PI * x), 0.85);
    const y = h / 2 + amp * env * Math.sin(Math.PI * 2 * 1.75 * x + phase) * (k % 2 ? 1 : -1);
    pts.push(`${i ? 'L' : 'M'}${f(x * w)} ${f(y)}`);
  }
  return pts.join('');
};

export const Helix: React.FC<{ className?: string; strands?: number }> = ({ className, strands = 5 }) => (
  <Live className={className}>
    {(time) => (
      <svg viewBox="0 0 320 120" className="h-full w-full overflow-visible">
        <line x1="0" y1="60" x2="320" y2="60" stroke={FAINT} strokeWidth="0.6" />
        {Array.from({ length: strands }, (_, k) => (
          <TimedPath key={k} time={time} d={(t) => helixPath(k, strands, 320, 120, t)} fill="none" stroke={STROKE} strokeWidth="0.9" />
        ))}
        <circle cx="0" cy="60" r="4" fill="#fff" />
        <HoneyPoint x={320} y={60} r={4.5} />
      </svg>
    )}
  </Live>
);

/* ── Arcs over a scale: where a reading sits, from optimal to high ── */

export const ArcScale: React.FC<{ className?: string; labels?: string[] }> = ({ className, labels = ['Optimal', 'Mid', 'Moderate', 'High'] }) => {
  const still = useContext(StillArt);
  const reduce = useReducedMotion() || still;
  const B = 150;
  const xs = Array.from({ length: 11 }, (_, i) => 12 + i * 29.6);
  const big = [0, 4, 7, 10];
  const arcs = [4, 7, 10];
  return (
    <div className={cn('pointer-events-none', className)} aria-hidden="true">
      <svg viewBox="0 0 320 196" className="h-full w-full overflow-visible">
        {arcs.map((ai, n) => {
          const x0 = xs[0];
          const x1 = xs[ai];
          const h = 58 + n * 30;
          const d = `M${x0} ${B} C${f(x0 + (x1 - x0) * 0.04)} ${f(B - h * 1.25)} ${f(x1 + (x1 - x0) * 0.1)} ${f(B - h * 1.18)} ${x1} ${B}`;
          return (
            <motion.path
              key={ai}
              d={d}
              fill="none"
              stroke={STROKE}
              strokeWidth="0.9"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, delay: 0.2 + n * 0.25, ease: EASE }}
            />
          );
        })}
        {[2, 5, 8].map((ai, n) => (
          <path key={`g${ai}`} d={`M${xs[ai]} ${B} C${f(xs[ai] - 4)} ${f(B - 40 - n * 14)} ${f(xs[ai] + 18)} ${f(B - 44 - n * 14)} ${f(xs[ai] + 22)} ${B}`} fill="none" stroke={FAINT} strokeWidth="0.6" />
        ))}
        {xs.map((x, i) =>
          i === 0 ? <HoneyPoint key={i} x={x} y={B} r={5} /> : <circle key={i} cx={x} cy={B} r={big.includes(i) ? 4.2 : 1.6} fill="#fff" opacity={big.includes(i) ? 0.95 : 0.7} />,
        )}
        {labels.map((l, i) => (
          <text key={i} x={xs[big[i]] + (i === 0 ? -4 : i === labels.length - 1 ? 4 : 0)} y={B + 34} textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'} fontSize={i === 0 ? 17 : 12.5} fill={i === 0 ? '#fff' : 'rgba(255,255,255,0.62)'} style={{ fontFamily: 'inherit', fontWeight: 400 }}>
            {l}
          </text>
        ))}
      </svg>
    </div>
  );
};

/* ── Orb: tilted rings round a honey core ── */

export const Orb: React.FC<{ className?: string; rings?: number }> = ({ className, rings = 6 }) => (
  <div className={cn('pointer-events-none', className)} aria-hidden="true">
    <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible">
      <g className="origin-center animate-spin-slow" style={{ transformBox: 'fill-box' }}>
        {Array.from({ length: rings }, (_, i) => (
          <ellipse key={i} cx="120" cy="120" rx="98" ry={34 + (i % 3) * 8} fill="none" stroke={i % 2 ? FAINT : STROKE} strokeWidth="0.85" transform={`rotate(${(i * 180) / rings} 120 120)`} />
        ))}
      </g>
      <HoneyPoint x={120} y={128} r={5.5} />
    </svg>
  </div>
);

/* ── Cone: rings narrowing to a honey point, gently breathing ── */

const coneRing = (i: number, n: number, t: number) => {
  const p = i / (n - 1);
  const rx = (1 - p) * 96 + 6;
  const y = 30 + Math.pow(p, 0.9) * 190 + Math.sin(t * 0.6 + i * 0.7) * 1.6;
  return ellipsePath(120, y, rx * (1 + 0.03 * Math.sin(t * 0.5 + i)), rx * 0.2);
};

export const Cone: React.FC<{ className?: string; rings?: number }> = ({ className, rings = 9 }) => (
  <Live className={className}>
    {(time) => (
      <svg viewBox="0 0 240 250" className="h-full w-full overflow-visible">
        <line x1="120" y1="6" x2="120" y2="232" stroke={FAINT} strokeWidth="0.7" />
        {Array.from({ length: rings }, (_, i) => (
          <TimedPath key={i} time={time} d={(t) => coneRing(i, rings, t)} fill="none" stroke={STROKE} strokeWidth="0.85" />
        ))}
        <HoneyPoint x={120} y={236} r={4.5} />
      </svg>
    )}
  </Live>
);

/* ── Ripple: concentric rings, for quiet panels ── */

export const Ripple: React.FC<{ className?: string; rings?: number; dark?: boolean }> = ({ className, rings = 7, dark }) => (
  <div className={cn('pointer-events-none', className)} aria-hidden="true">
    <svg viewBox="0 0 240 240" className="h-full w-full overflow-visible">
      {Array.from({ length: rings }, (_, i) => (
        <circle key={i} cx="120" cy="120" r={18 + i * 15} fill="none" stroke={dark ? 'rgba(21,21,21,0.14)' : i % 2 ? FAINT : STROKE} strokeWidth="0.8" />
      ))}
      <HoneyPoint x={120} y={120} r={5} />
    </svg>
  </div>
);

/* ── Wave: one slow line for strips and footers ── */

const wavePath = (w: number, h: number, t: number, k: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = i / 80;
    const y = h / 2 + Math.sin(x * Math.PI * 2 * 1.2 + t * 0.4 + k) * h * 0.32 * Math.sin(Math.PI * x);
    pts.push(`${i ? 'L' : 'M'}${f(x * w)} ${f(y)}`);
  }
  return pts.join('');
};

export const Wave: React.FC<{ className?: string; lines?: number; color?: string }> = ({ className, lines = 3, color = STROKE }) => (
  <Live className={className}>
    {(time) => (
      <svg viewBox="0 0 600 80" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        {Array.from({ length: lines }, (_, k) => (
          <TimedPath key={k} time={time} d={(t) => wavePath(600, 80, t, k * 0.9)} fill="none" stroke={color} strokeWidth="0.9" vectorEffect="non-scaling-stroke" opacity={1 - k * 0.25} />
        ))}
      </svg>
    )}
  </Live>
);

/* ── Blueprint: the things Studio builds, drawn as hairlines. A portal behind, an app in front. ── */

const Draw: React.FC<{ d: string; delay?: number; faint?: boolean; width?: number }> = ({ d, delay = 0, faint, width = 0.9 }) => {
  const still = useContext(StillArt);
  const reduce = useReducedMotion() || still;
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={faint ? FAINT : STROKE}
      strokeWidth={width}
      strokeLinecap="round"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.8, delay, ease: EASE }}
    />
  );
};

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

export const Blueprint: React.FC<{ className?: string }> = ({ className }) => {
  // Portal (browser) behind
  const px = 20, py = 30, pw = 330, ph = 220;
  const chart = Array.from({ length: 24 }, (_, i) => {
    const x = px + 120 + i * 8.4;
    const y = py + 150 - (Math.sin(i * 0.45) * 18 + i * 1.6);
    return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`;
  }).join('');
  // Phone in front
  const fx = 250, fy = 70, fw = 132, fh = 260;
  return (
    <div className={cn('pointer-events-none', className)} aria-hidden="true">
      <svg viewBox="0 0 400 350" className="h-full w-full overflow-visible">
        <Draw d={rr(px, py, pw, ph, 10)} />
        <Draw d={`M${px} ${py + 24}H${px + pw}`} faint delay={0.2} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={px + 14 + i * 10} cy={py + 12} r="2.2" fill="rgba(255,255,255,0.6)" />
        ))}
        <Draw d={`M${px + 96} ${py + 24}V${py + ph}`} faint delay={0.3} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Draw key={i} d={`M${px + 14} ${py + 46 + i * 20}H${px + (i === 1 ? 82 : 66)}`} faint delay={0.35 + i * 0.05} width={i === 1 ? 1.6 : 0.9} />
        ))}
        <Draw d={chart} delay={0.6} />
        <Draw d={`M${px + 120} ${py + 172}H${px + pw - 16}`} faint delay={0.5} />
        <Draw d={rr(px + 120, py + 44, 80, 30, 5)} faint delay={0.55} />
        <Draw d={rr(px + 210, py + 44, 104, 30, 5)} faint delay={0.6} />

        {/* The phone */}
        <path d={rr(fx, fy, fw, fh, 22)} fill="rgba(255,255,255,0.08)" />
        <Draw d={rr(fx, fy, fw, fh, 22)} delay={0.4} width={1.1} />
        <Draw d={rr(fx + 46, fy + 9, 40, 9, 4.5)} faint delay={0.6} />
        <Draw d={ellipsePath(fx + fw / 2, fy + 92, 36, 36)} delay={0.8} />
        <Draw d={ellipsePath(fx + fw / 2, fy + 92, 36, 11)} faint delay={0.9} />
        <Draw d={ellipsePath(fx + fw / 2, fy + 92, 14, 36)} faint delay={0.95} />
        {[0, 1, 2].map((i) => (
          <Draw key={i} d={rr(fx + 14, fy + 150 + i * 30, fw - 28, 22, 6)} faint delay={1 + i * 0.08} />
        ))}
        <Draw d={rr(fx + 14, fy + fh - 30, fw - 28, 18, 9)} delay={1.25} />
        <HoneyPoint x={fx + fw / 2} y={fy + 92} r={4.5} />
      </svg>
    </div>
  );
};
