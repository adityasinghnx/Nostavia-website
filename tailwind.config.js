/** @type {import('tailwindcss').Config} */
/* Theme-aware colours read CSS variables set per section by data-theme="canvas" | "white" | "aura" (see index.css). */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        fg: v('fg'),
        surface: v('surface'),
        accent: v('accent'),
        /* Aura design system: a calm light canvas, near-black type, the signature honey yellow for data marks. */
        canvas: {
          DEFAULT: '#F1F1EF',
          50: '#FAFAF9',
          100: '#F1F1EF',
          200: '#E7E7E4',
          300: '#D9D9D5',
        },
        graphite: {
          DEFAULT: '#151515',
          700: '#2A2A28',
          500: '#6B6B67',
          300: '#A3A39E',
        },
        forest: {
          DEFAULT: '#2F6A3B',
          900: '#1F4A28',
          700: '#2F6A3B',
          500: '#5E9A5C',
          300: '#A9C691',
        },
        /* ink and bone: the founder link pages and legacy product views. honey: the signature yellow accent. */
        ink: {
          DEFAULT: '#0B0A08',
          950: '#0B0A08',
          900: '#100E0C',
          850: '#151310',
          800: '#1B1814',
          700: '#26221D',
          600: '#37322B',
        },
        bone: {
          DEFAULT: '#F2EDE3',
          50: '#FAF8F3',
          100: '#F2EDE3',
          200: '#E7E0D2',
          300: '#D3CABA',
        },
        honey: {
          DEFAULT: '#F2D27A',
          200: '#FAEBC2',
          300: '#F6DE9C',
          400: '#F2D27A',
          500: '#E2B758',
          600: '#B98E35',
          700: '#8A6511',
        },
        signal: {
          live: '#4E8F55',
          wait: '#C08A2E',
          alert: '#C4553B',
        },
      },
      fontFamily: {
        sans: ['"Urbanist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        geist: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        site: '1440px',
      },
      borderRadius: {
        tile: '8px',
        panel: '14px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        inout: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulse2: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
        ping2: { '0%': { transform: 'scale(1)', opacity: '0.7' }, '100%': { transform: 'scale(2.6)', opacity: '0' } },
        breathe: { '0%,100%': { transform: 'scale(1)', opacity: '0.9' }, '50%': { transform: 'scale(1.18)', opacity: '0.55' } },
        drift: { '0%,100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-6px,0)' } },
        spin: { to: { transform: 'rotate(360deg)' } },
        glow: { '0%,100%': { opacity: '0.85', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.06)' } },
      },
      animation: {
        marquee: 'marquee 52s linear infinite',
        pulse2: 'pulse2 2.4s ease-in-out infinite',
        ping2: 'ping2 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        breathe: 'breathe 4.8s ease-in-out infinite',
        drift: 'drift 9s ease-in-out infinite',
        'spin-slow': 'spin 80s linear infinite',
        glow: 'glow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
