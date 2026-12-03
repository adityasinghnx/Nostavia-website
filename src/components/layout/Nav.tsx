import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { nav, portalLink, CONTACT_EMAIL } from '../../content/site';
import { apps, editions, HUMAN_OS_PATH, LAUNCH_BANNER, steps } from '../../content/human-os';
import { ABOUT_PATH, companyMenu } from '../../content/company';
import { useLenis } from '../../lib/smooth-scroll';
import { cn } from '../../lib/cn';
import { Arrow, Button } from '../ui/primitives';
import { HiveMark, Wordmark } from '../ui/marks';
import { Vessel } from '../aura/art';
import { EASE } from '../ui/motion';

/* The NostaviaOS dropdown, in the order of the page. */
const humanOsMenu = [
  { anchor: 'whats-new', name: 'What’s new in NostaviaOS 27', line: 'Apps on one engine, editions, the console and a record of results.' },
  { anchor: 'what-it-does', name: 'What it does', line: 'Your data turned into action under your brand, and a record of what happened next.' },
  { anchor: 'how-it-works', name: 'How it fits together', line: 'Editions and apps on top. One engine underneath.' },
  { anchor: 'editions', name: 'Editions', line: editions.map((e) => e.name).join(', ') },
  { anchor: 'apps', name: 'Apps', line: apps.slice(0, 4).map((a) => a.name).join(', ') + ' and more' },
  { anchor: 'get-started', name: 'Getting started', line: steps.map((s) => s.title).join(', ') },
];

/** Pages that show the launch banner above the menu bar. Each adds BANNER_SPACE at its top. */
export const LAUNCH_BANNER_PATHS = ['/', HUMAN_OS_PATH];

/** The slim launch banner: an aura strip, the words, and the house arrow after them. */
const LaunchBanner: React.FC = () => (
  <Link to={`${HUMAN_OS_PATH}#whats-new`} data-theme="aura" className="aura aura-forest group flex h-9 items-center justify-center gap-2 px-4 text-[13.5px] tracking-[-0.005em]">
    <span className="relative z-[1]">{LAUNCH_BANNER}</span>
    <Arrow diagonal className="relative z-[1] h-3.5 w-3.5 opacity-80 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </Link>
);

const HumanOsMenu: React.FC<{ onNavigate: () => void; withBanner?: boolean }> = ({ onNavigate, withBanner }) => (
  <motion.div
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
    transition={{ duration: 0.45, ease: EASE }}
    style={{ x: '-50%' }}
    className={cn('fixed left-1/2 pt-3 w-[min(920px,calc(100vw-2rem))]', withBanner ? 'top-[92px]' : 'top-[56px]')}
  >
    <div data-theme="white" className="rounded-[12px] border border-fg/[0.06] !bg-white/95 backdrop-blur-xl shadow-[0_40px_80px_-36px_rgba(0,0,0,0.28),0_10px_30px_-18px_rgba(0,0,0,0.16)] p-1.5 grid grid-cols-[1fr_2.4fr] gap-1.5">
      <Link
        to={HUMAN_OS_PATH}
        onClick={onNavigate}
        data-theme="aura"
        className="aura aura-forest group rounded-tile p-5 flex flex-col justify-between min-h-[250px]"
      >
        <Vessel className="!absolute right-4 bottom-4 h-[110px] w-[66px] opacity-80" />
        <div>
          <p className="t-label text-fg/75">NostaviaOS 27</p>
          <p className="mt-3 text-[23px] leading-tight tracking-[-0.025em]">
            Health AI <span className="em">you switch on</span>
          </p>
          <p className="mt-2 text-[13.5px] text-fg/80 leading-relaxed max-w-[24ch]">One engine for health businesses. Switch on the apps you need, under your brand.</p>
        </div>
        <span className="inline-flex items-center gap-2 text-[13.5px] text-fg">
          Explore NostaviaOS 27 <Arrow diagonal className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>
      <ul className="grid grid-cols-2 gap-1 p-2">
        {humanOsMenu.map((f, i) => (
          <li key={f.anchor}>
            <Link to={`${HUMAN_OS_PATH}#${f.anchor}`} onClick={onNavigate} className="group flex h-full flex-col rounded-[8px] px-3 py-2.5 hover:bg-fg/[0.04] transition-colors">
              <span className="flex items-baseline gap-2.5">
                <span className="text-[11px] tabular-nums text-fg/35">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[14.5px] font-medium text-fg/90 group-hover:text-fg">{f.name}</span>
              </span>
              <span className="mt-1 pl-[1.6rem] text-[12.5px] text-fg/45 leading-snug">{f.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const CompanyMenu: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => (
  <motion.div
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
    transition={{ duration: 0.45, ease: EASE }}
    style={{ x: '-50%' }}
    className="absolute left-1/2 top-full pt-3 w-[300px]"
  >
    <ul data-theme="white" className="rounded-[12px] border border-fg/[0.06] !bg-white/95 backdrop-blur-xl shadow-[0_40px_80px_-36px_rgba(0,0,0,0.28),0_10px_30px_-18px_rgba(0,0,0,0.16)] p-1.5">
      {companyMenu.map((m) => (
        <li key={m.to}>
          <Link to={m.to} onClick={onNavigate} className="group flex flex-col rounded-[8px] px-4 py-3 hover:bg-fg/[0.04] transition-colors">
            <span className="text-[14.5px] font-medium text-fg/90 group-hover:text-fg">{m.label}</span>
            <span className="mt-0.5 text-[12.5px] text-fg/45 leading-snug">{m.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  </motion.div>
);

const MENUS: Record<string, 'human-os' | 'company'> = { [HUMAN_OS_PATH]: 'human-os', [ABOUT_PATH]: 'company' };
const COMPANY_PATHS = ['/about', '/careers', '/trust'];

export const Nav: React.FC = () => {
  const location = useLocation();
  const lenis = useLenis();
  const bar = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<'human-os' | 'company' | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const banner = LAUNCH_BANNER_PATHS.includes(location.pathname) && !open;

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 520);
        last = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const settle = window.setTimeout(update, 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
    };
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
    setHidden(false);
  }, [location.pathname]);

  // Lock the page behind the mobile menu
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lenis]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[8px] focus:bg-fg focus:text-bg focus:px-4 focus:py-2 focus:text-sm">
        Skip to content
      </a>
      <header
        ref={bar}
        data-theme="canvas"
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out border-b',
          scrolled && !open ? 'bg-canvas/75 backdrop-blur-xl backdrop-saturate-150 border-fg/[0.06]' : 'bg-transparent border-transparent',
          hidden && !open && !menu ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        {banner && <LaunchBanner />}
        <div className="wrap h-[68px] flex items-center justify-between gap-6">
          <Link to="/" aria-label="Nostavia home" className="relative z-[2] shrink-0">
            <Wordmark tone="dark" className="h-[20px] sm:h-[21px]" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block absolute left-1/2 -translate-x-[calc(50%+24px)]">
            <ul className="flex items-center" onMouseLeave={() => setHover(null)}>
              {nav.map((item) => {
                const itemMenu = MENUS[item.to] ?? null;
                const hasMenu = itemMenu !== null;
                const active = item.to === ABOUT_PATH ? COMPANY_PATHS.some((p) => location.pathname.startsWith(p)) : location.pathname.startsWith(item.to);
                return (
                  <li
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => {
                      setHover(item.to);
                      setMenu(itemMenu);
                    }}
                    onMouseLeave={() => hasMenu && setMenu(null)}
                    onFocus={() => setMenu(itemMenu)}
                    onBlur={(e) => hasMenu && !e.currentTarget.contains(e.relatedTarget as Node) && setMenu(null)}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        cn(
                          'relative z-[1] flex items-center gap-1.5 px-2.5 xl:px-3.5 h-9 rounded-[8px] text-[14.5px] font-medium tracking-[-0.005em] transition-colors duration-300',
                          isActive || active ? 'text-fg' : 'text-fg/60 hover:text-fg',
                        )
                      }
                    >
                      {item.to === '/hive' && <HiveMark className="w-3.5 h-3.5 text-accent" />}
                      {item.label}
                      {active && (
                        <span aria-hidden="true" className="absolute left-1/2 bottom-0.5 h-[2px] w-4 -translate-x-1/2 rounded-full bg-honey-500" />
                      )}
                    </NavLink>
                    {hover === item.to && (
                      <motion.span layoutId="nav-hover" aria-hidden="true" transition={{ type: 'spring', stiffness: 420, damping: 36 }} className="absolute inset-0 rounded-[8px] bg-fg/[0.05]" />
                    )}
                    <AnimatePresence>
                      {menu === 'human-os' && itemMenu === 'human-os' && <HumanOsMenu onNavigate={() => setMenu(null)} withBanner={banner} />}
                      {menu === 'company' && itemMenu === 'company' && <CompanyMenu onNavigate={() => setMenu(null)} />}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 relative z-[2]">
            {/* Shortened between lg and xl so it clears the centred menu; the full name stays for screen readers. */}
            <Button href={portalLink('header')} newTab={false} size="sm" variant="secondary" label="Try it on your data" className="hidden sm:inline-flex">
              <span className="lg:max-xl:hidden">Try it on your data</span>
              <span className="hidden lg:max-xl:inline">Try it</span>
            </Button>
            <Button to="/demo" size="sm" className="hidden sm:inline-flex">
              Book a demo
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="lg:hidden relative h-10 w-10 -mr-1 grid place-items-center rounded-[8px] bg-fg/[0.05]"
            >
              <span className={cn('absolute h-px w-5 bg-fg transition-transform duration-500 ease-out', open ? 'rotate-45' : '-translate-y-[4px]')} />
              <span className={cn('absolute h-px w-5 bg-fg transition-transform duration-500 ease-out', open ? '-rotate-45' : 'translate-y-[4px]')} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-theme="canvas"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.5, ease: EASE } }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col pt-[88px] pb-8"
          >
            <nav aria-label="Mobile" className="wrap flex-1">
              <ul className="border-t border-fg/10">
                {[{ label: 'Home', to: '/' }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease: EASE }}
                    className="border-b border-fg/10"
                  >
                    <Link to={item.to} className="flex items-center justify-between py-4 text-[30px] font-[400] leading-none tracking-[-0.03em]">
                      {item.label}
                      <Arrow diagonal className="w-5 h-5 text-fg/35" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="wrap flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Button to="/demo" size="lg" className="w-full">
                  Book a demo
                </Button>
                <Button href={portalLink('header')} newTab={false} size="lg" variant="secondary" className="w-full">
                  Try it on your data
                </Button>
              </div>
              <Link to="/demo?interest=sales" className="text-center text-[15px] text-fg/75">
                Contact sales
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-center text-sm text-fg/55">
                {CONTACT_EMAIL}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
