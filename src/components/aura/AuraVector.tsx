import React, { useId } from 'react';
import { auraLayers } from './auraLayers';

/**
 * An aura gradient drawn as SVG instead of CSS. Same layers as the .aura-* classes, but PDF
 * printers keep it as a vector, so it prints without seams and stays small. Used in still mode.
 */
export const AuraVector: React.FC<{ tone: string }> = ({ tone }) => {
  const uid = useId().replace(/:/g, '');
  const def = auraLayers[tone];
  if (!def) return null;
  // CSS lists the top layer first; SVG paints the bottom layer first.
  const layers = [...def.layers].reverse();
  return (
    <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1 1" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}>
      <defs>
        {layers.map((l, i) =>
          l.k === 'r' ? (
            <radialGradient
              key={i}
              id={`${uid}-${i}`}
              gradientUnits="userSpaceOnUse"
              cx={l.cx}
              cy={l.cy}
              r={l.rx}
              gradientTransform={`translate(${l.cx} ${l.cy}) scale(1 ${l.ry / l.rx}) translate(${-l.cx} ${-l.cy})`}
            >
              {l.s.map(([o, c, a], j) => (
                <stop key={j} offset={o} stopColor={c} stopOpacity={a} />
              ))}
            </radialGradient>
          ) : (
            <linearGradient
              key={i}
              id={`${uid}-${i}`}
              gradientUnits="userSpaceOnUse"
              x1={0.5 - Math.sin((l.a * Math.PI) / 180) / 2}
              y1={0.5 + Math.cos((l.a * Math.PI) / 180) / 2}
              x2={0.5 + Math.sin((l.a * Math.PI) / 180) / 2}
              y2={0.5 - Math.cos((l.a * Math.PI) / 180) / 2}
            >
              {l.s.map(([o, c, a], j) => (
                <stop key={j} offset={o} stopColor={c} stopOpacity={a} />
              ))}
            </linearGradient>
          ),
        )}
      </defs>
      <rect width="1" height="1" fill={def.base} />
      {layers.map((_, i) => (
        <rect key={i} width="1" height="1" fill={`url(#${uid}-${i})`} />
      ))}
    </svg>
  );
};
