import React, { useId } from 'react';
import { cn } from '../../lib/cn';

/* ─────────────────────────────────────────────────────────────────────────────
 * A person in profile, seen through frosted glass: the face is clear, the
 * shoulders soften and dissolve into the page. Without `photo` it is drawn (an SVG
 * that carries no likeness); with `photo` it uses a photograph (a profile on a light
 * backdrop works best). Facing right.
 * ──────────────────────────────────────────────────────────────────────────── */

const BODY =
  'M300 70 C352 70 392 100 402 150 C408 178 410 196 405 210 C402 216 398 220 398 226 C404 246 424 268 440 287 C444 293 440 300 430 302 C421 304 414 304 410 308 C412 314 418 320 417 326 C415 331 409 333 407 336 C413 339 415 348 409 353 C404 357 400 361 401 368 C402 376 409 384 405 393 C401 402 392 406 380 408 C362 411 348 414 338 424 C334 460 338 510 348 556 C372 600 428 646 470 700 C490 726 504 752 512 780 L20 780 C30 720 52 660 96 626 C138 594 186 576 214 556 C226 546 230 532 228 512 C226 486 222 462 214 440 C196 418 170 380 160 330 C150 270 160 196 196 140 C226 96 262 72 300 70 Z';

const EAR = 'M236 238 C222 240 216 258 219 278 C222 298 232 310 245 308 C253 306 255 296 251 284 C247 270 249 246 236 238 Z';

export type FigurePhoto = {
  src: string;
  alt: string;
  /** Mirror so the person faces right, towards the readings. */
  flip?: boolean;
  /** CSS object-position inside the figure box. */
  position?: string;
  /** Scale inside the box; below 1 shows more of the photo (the backdrop is whitened, so edges vanish). */
  zoom?: number;
  /** Nudges, in percent of the box: x to the side, y up (negative) or down. */
  shiftX?: number;
  shiftY?: number;
};

/* The photograph, frosted: a clear copy for the head and upper body, a blurred copy for the lower
   edge, both lifted to the page's white in a warm black and white, and feathered at the edges so the
   studio backdrop disappears. */
const PHOTO_FILTER = 'grayscale(1) brightness(1.14) contrast(1.1) sepia(0.2)';
const mask = (m: string): React.CSSProperties => ({ maskImage: m, WebkitMaskImage: m });

const FrostedPhoto: React.FC<{ photo: FigurePhoto; className?: string }> = ({ photo, className }) => {
  const { src, alt, flip, position = '50% 0%', zoom = 1, shiftX = 0, shiftY = 0 } = photo;
  const transform = `translate(${shiftX}%, ${shiftY}%) ${flip ? 'scaleX(-1) ' : ''}scale(${zoom})`;
  const img = 'absolute inset-0 h-full w-full object-cover origin-[50%_0%] mix-blend-multiply';
  return (
    <div className={cn('relative bg-[rgb(250,250,249)]', className)} style={mask('radial-gradient(60% 64% at 50% 42%, #000 64%, transparent 100%)')}>
      {/* The signature honey, as warm light behind the head. The photo multiplies over it. */}
      <div aria-hidden="true" className="absolute inset-0 animate-glow" style={{ background: 'radial-gradient(40% 23% at 56% 30%, rgba(242,210,122,0.7) 0%, rgba(242,210,122,0.26) 50%, rgba(242,210,122,0) 92%)' }} />
      <img src={src} alt={alt} decoding="async" className={img} style={{ objectPosition: position, transform, filter: PHOTO_FILTER, ...mask('linear-gradient(to bottom, #000 64%, transparent 84%)') }} />
      <img src={src} alt="" aria-hidden="true" decoding="async" className={img} style={{ objectPosition: position, transform, filter: `${PHOTO_FILTER} blur(14px)`, ...mask('linear-gradient(to bottom, transparent 60%, #000 78%)') }} />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(250,250,249,0) 70%, rgba(250,250,249,0.5) 86%, rgb(250,250,249) 98%), linear-gradient(to right, rgb(250,250,249) 0%, rgba(250,250,249,0) 12%, rgba(250,250,249,0) 88%, rgb(250,250,249) 100%)' }} />
    </div>
  );
};

export const FrostedFigure: React.FC<{ className?: string; photo?: FigurePhoto }> = ({ className, photo }) => {
  const id = useId().replace(/:/g, '');
  if (photo) return <FrostedPhoto photo={photo} className={className} />;
  return (
    <div className={cn('relative', className)} aria-hidden="true">
      <svg viewBox="0 0 560 780" className="h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d1512" />
            <stop offset="0.3" stopColor="#2a1f1a" />
            <stop offset="0.46" stopColor="#3a2c26" />
            <stop offset="0.56" stopColor="#5d4f48" />
            <stop offset="0.68" stopColor="#9a918b" />
            <stop offset="1" stopColor="#d9d6d2" />
          </linearGradient>
          <linearGradient id={`${id}-frostFill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2d27" />
            <stop offset="0.44" stopColor="#4b3d36" />
            <stop offset="0.56" stopColor="#6f645e" />
            <stop offset="0.7" stopColor="#958c86" />
            <stop offset="0.86" stopColor="#bdb7b2" />
            <stop offset="1" stopColor="#dcd9d5" />
          </linearGradient>
          <radialGradient id={`${id}-light`} gradientUnits="userSpaceOnUse" cx="372" cy="250" r="120">
            <stop offset="0" stopColor="#d4ad94" stopOpacity="0.34" />
            <stop offset="0.55" stopColor="#8f6c58" stopOpacity="0.12" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-crown`} gradientUnits="userSpaceOnUse" cx="320" cy="96" r="120">
            <stop offset="0" stopColor="#a58571" stopOpacity="0.32" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-shade`} gradientUnits="userSpaceOnUse" cx="200" cy="300" r="140">
            <stop offset="0" stopColor="#0d0907" stopOpacity="0.45" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-glow`}>
            <stop offset="0" stopColor="#F2D27A" stopOpacity="0.7" />
            <stop offset="0.55" stopColor="#F2D27A" stopOpacity="0.25" />
            <stop offset="1" stopColor="#F2D27A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-veilTop`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.53" stopColor="#fff" />
            <stop offset="0.68" stopColor="#000" />
          </linearGradient>
          <linearGradient id={`${id}-veilBottom`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.48" stopColor="#000" />
            <stop offset="0.6" stopColor="#fff" />
          </linearGradient>
          <linearGradient id={`${id}-mist`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgb(250,250,249)" stopOpacity="0" />
            <stop offset="0.5" stopColor="rgb(250,250,249)" stopOpacity="0.25" />
            <stop offset="0.85" stopColor="rgb(250,250,249)" stopOpacity="0.8" />
            <stop offset="1" stopColor="rgb(250,250,249)" stopOpacity="1" />
          </linearGradient>
          <mask id={`${id}-top`} maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="780">
            <rect width="560" height="780" fill={`url(#${id}-veilTop)`} />
          </mask>
          <mask id={`${id}-bottom`} maskUnits="userSpaceOnUse" x="0" y="0" width="560" height="780">
            <rect width="560" height="780" fill={`url(#${id}-veilBottom)`} />
          </mask>
          <filter id={`${id}-soft`} x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>
          <filter id={`${id}-frost`} x="-30%" y="-20%" width="160%" height="140%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <filter id={`${id}-ear`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* Warm honey light behind the head */}
        <ellipse cx="330" cy="230" rx="230" ry="190" fill={`url(#${id}-glow)`} className="animate-glow" style={{ transformOrigin: '330px 230px' }} />

        {/* Behind the glass: the whole figure, softened and pale */}
        <g filter={`url(#${id}-frost)`} mask={`url(#${id}-bottom)`}>
          <path d={BODY} fill={`url(#${id}-frostFill)`} />
        </g>

        {/* The face and head, clear */}
        <g filter={`url(#${id}-soft)`} mask={`url(#${id}-top)`}>
          <path d={BODY} fill={`url(#${id}-skin)`} />
          <path d={BODY} fill={`url(#${id}-shade)`} />
          <path d={BODY} fill={`url(#${id}-light)`} />
          <path d={BODY} fill={`url(#${id}-crown)`} />
          <path d={EAR} fill="#7d5f50" opacity="0.28" filter={`url(#${id}-ear)`} />
          {/* Closed eye: a short soft line */}
          <path d="M370 222 C378 227 388 228 395 225" fill="none" stroke="#0e0907" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Mist rising over the shoulders */}
        <rect y="400" width="560" height="380" fill={`url(#${id}-mist)`} />
      </svg>
    </div>
  );
};
