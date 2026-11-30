import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { cn } from '../../lib/cn';
import { EASE } from './motion';
import { Wordmark } from './marks';
import { Aurora } from '../aura/Aurora';

/* ── Magnetic pull towards the pointer. Fine pointers only. ── */

export const Magnetic: React.FC<{ children: React.ReactNode; strength?: number; className?: string }> = ({ children, strength = 0.28, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.6 });
  const [fine, setFine] = useState(false);

  useEffect(() => setFine(window.matchMedia('(pointer: fine)').matches), []);

  if (reduce || !fine) return <div className={cn('inline-flex', className)}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={cn('inline-flex', className)}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
};

/* ── Photos arrive out of focus and settle sharp ── */

export const BlurIn: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { filter: 'blur(18px)', opacity: 0.4, scale: 1.04 }}
      whileInView={{ filter: 'blur(0px)', opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

/* ── First-visit intro: the aura colours bloom, the wordmark settles, a spectrum rail fills, then the curtain lifts. ── */

const INTRO_KEY = 'nostavia-intro-seen';

const shouldPlayIntro = (() => {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.location.pathname !== '/') return false;
    return !window.sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
})();

/** When the curtain starts to lift, and how long it takes, in seconds. */
const LIFT = { at: 1.2, for: 0.8 };

/** Seconds the hero should wait so its entrance plays after the intro. */
export const INTRO_DELAY = shouldPlayIntro ? LIFT.at + 0.3 : 0;

export const Intro: React.FC = () => {
  const [show, setShow] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!show) return;
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // Storage can be unavailable; the intro then simply plays again next visit.
    }
    const t = window.setTimeout(() => setShow(false), (LIFT.at + LIFT.for) * 1000 + 50);
    return () => window.clearTimeout(t);
  }, [show]);

  if (!show) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-canvas pointer-events-none"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ delay: LIFT.at, duration: LIFT.for, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
        <Aurora opacity={0.62} blur={90} />
      </motion.div>
      <motion.div
        className="relative flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.15, duration: 0.8, ease: EASE }}
      >
        <Wordmark tone="dark" className="h-[26px] sm:h-[30px]" />
        <span className="relative h-[2px] w-[140px] overflow-hidden rounded-full bg-fg/10">
          <motion.span
            className="spectrum absolute inset-0 origin-left rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          />
        </span>
      </motion.div>
    </motion.div>
  );
};

/* ── Progressive blur rising from the bottom of a photo, so text laid over it stays readable.
 *    Blurred copies of the photo itself rather than backdrop-filter, so the blur moves, scales
 *    and appears in the same frame as the photo. Pass the photo's own classes to keep them aligned. ── */

const blurLayers = [
  { blur: 8, mask: 'linear-gradient(to top, #000 30%, transparent 65%)' },
  { blur: 22, mask: 'linear-gradient(to top, #000 10%, transparent 40%)' },
];

export const PhotoBlur: React.FC<{ src: string; className?: string }> = ({ src, className }) => (
  <>
    {blurLayers.map(({ blur, mask }) => (
      <div key={blur} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ maskImage: mask, WebkitMaskImage: mask }}>
        <img src={src} alt="" loading="lazy" decoding="async" className={cn('photo absolute inset-0 h-full w-full object-cover', className)} style={{ filter: `var(--photo-filter) blur(${blur}px)` }} />
      </div>
    ))}
  </>
);
