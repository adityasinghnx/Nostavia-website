/* ==========================================================================
   NOSTAVIA BRAND THEME · tailwind.preset.js (Tailwind CSS v3)
   Use with nostavia-theme.css (it holds the aura gradients, sheet, type classes).
     // tailwind.config.js
     module.exports = { presets: [require('./tailwind.preset.js')], content: [...] };
   bg / fg / surface / accent follow the section's data-theme, with opacity:
     text-fg/60, bg-fg/[0.06], border-fg/10 ...
   ========================================================================== */

const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        fg: v('fg'),
        surface: v('surface'),
        accent: v('accent'),
        canvas: { DEFAULT: '#F1F1EF', 50: '#FAFAF9', 100: '#F1F1EF', 200: '#E7E7E4', 300: '#D9D9D5' },
        sheet: '#FCFCFB',
        graphite: { DEFAULT: '#151515', 700: '#2A2A28', 500: '#6B6B67', 300: '#A3A39E' },
        forest: { DEFAULT: '#2F6A3B', 900: '#1F4A28', 700: '#2F6A3B', 500: '#5E9A5C', 300: '#A9C691' },
        honey: {
          DEFAULT: '#F2D27A',
          200: '#FAEBC2',
          300: '#F6DE9C',
          400: '#F2D27A',
          500: '#E2B758',
          600: '#B98E35',
          700: '#8A6511',
        },
        signal: { live: '#4E8F55', wait: '#C08A2E', alert: '#C4553B' },
      },
      fontFamily: {
        sans: ['"Urbanist Variable"', 'Urbanist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', '"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: { site: '1440px' },
      borderRadius: { tile: '8px', button: '10px', panel: '14px' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        inout: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      backgroundImage: {
        spectrum: 'linear-gradient(90deg, #2f6a3b 0%, #8db77a 26%, #e1c45a 50%, #ec8c66 72%, #6a8396 100%)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        breathe: {
          '0%,100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.18)', opacity: '0.55' },
        },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-6px,0)' },
        },
      },
      animation: {
        marquee: 'marquee 52s linear infinite',   // client logo strip
        breathe: 'breathe 4.8s ease-in-out infinite',   // halo behind a honey point
        drift: 'drift 9s ease-in-out infinite',
      },
    },
  },
};
