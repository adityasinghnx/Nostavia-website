import React, { Suspense, lazy, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { SmoothScroll, scrollToTop, useLenis } from './lib/smooth-scroll';
import { FLAGS, STUDIO_PATH } from './content/site';
import { LABS_PATH } from './content/labs';
import { founderBySlug } from './content/founders';
import { HomePage } from './pages/HomePage';
import { Intro } from './components/ui/effects';

const HivePage = lazy(() => import('./pages/HivePage'));
const HumanOsPage = lazy(() => import('./pages/HumanOsPage'));
const StudioPage = lazy(() => import('./pages/StudioPage'));
const CustomersPage = lazy(() => import('./pages/CustomersPage'));
const DevelopersPage = lazy(() => import('./pages/DevelopersPage'));
const DemoPage = lazy(() => import('./pages/DemoPage'));
const TrustPage = lazy(() => import('./pages/TrustPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const LabsPage = lazy(() => import('./pages/LabsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
/* Recount: reachable by URL only. Not in the nav, footer or sitemap. */
const RecountPage = lazy(() => import('./pages/RecountPage'));
const RecountDocPage = lazy(() => import('./pages/RecountDocPage'));
/* Founder link pages (/aditya, /anushka): URL or QR only, and outside the site shell (no nav or footer). */
const FounderPage = lazy(() => import('./pages/FounderPage'));

/* Old routes. Mirrored as 301s in vercel.json. */
/* While Hive is hidden, its page and old links lead home. */
const HIVE = FLAGS.SHOW_HIVE ? '/hive' : '/';

const redirects: [string, string][] = [
  ['/superintelligence', '/'],
  ['/platform', '/'],
  ['/human-os/*', '/human-os'],
  ['/company', '/about'],
  ['/security', '/trust'],
  ['/industries/*', '/customers'],
  ['/solutions/engineering', STUDIO_PATH],
  ['/solutions/supplements', STUDIO_PATH],
  ['/solutions/gravity', '/developers'],
  ['/solutions/front-desk', HIVE],
  ['/solutions/ai-agents', HIVE],
  ['/solutions/voice-agents', HIVE],
  ['/solutions/hospitals', '/customers'],
  ['/solutions/hospitals-front-door', '/customers'],
  ['/solutions/*', '/human-os'],
  ['/pricing', '/demo'],
  ['/clinical', '/trust#clinical'],
];

/** Scrolls to a #hash target once a page has mounted. */
const HashScroll: React.FC = () => {
  const { hash, pathname } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -80 });
      else el.scrollIntoView();
    }, 120);
    return () => window.clearTimeout(t);
  }, [hash, pathname, lenis]);
  return null;
};

const Shell: React.FC = () => {
  const location = useLocation();
  const lenis = useLenis();

  return (
    <>
      <Nav />
      <HashScroll />
      <main id="main" data-theme="canvas" className="relative min-h-screen">
        <AnimatePresence mode="wait" onExitComplete={() => scrollToTop(lenis)}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } }}
          >
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/hive" element={FLAGS.SHOW_HIVE ? <HivePage /> : <Navigate to="/" replace />} />
                <Route path="/human-os" element={<HumanOsPage />} />
                <Route path={STUDIO_PATH} element={<StudioPage />} />
                <Route path="/customers" element={<CustomersPage />} />
                <Route path="/developers" element={<DevelopersPage />} />
                <Route path="/demo" element={<DemoPage />} />
                <Route path="/trust" element={<TrustPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path={LABS_PATH} element={FLAGS.SHOW_LABS ? <LabsPage /> : <Navigate to="/" replace />} />
                <Route path="/recount" element={<RecountPage />} />
                <Route path="/recount/privacy" element={<RecountDocPage kind="privacy" />} />
                <Route path="/recount/terms" element={<RecountDocPage kind="terms" />} />
                <Route path="/recount/support" element={<RecountDocPage kind="support" />} />
                {redirects.map(([from, to]) => (
                  <Route key={from} path={from} element={<Navigate to={to} replace />} />
                ))}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Intro />
    </>
  );
};

const App: React.FC = () => {
  const { pathname } = useLocation();
  /* Forgiving match: /Aditya and /aditya/ work too. */
  const founder = founderBySlug(pathname.replace(/^\/+|\/+$/g, '').toLowerCase());

  if (founder) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-ink" aria-busy="true" />}>
        <FounderPage key={founder.slug} founder={founder} />
      </Suspense>
    );
  }

  return (
    <SmoothScroll>
      <Shell />
    </SmoothScroll>
  );
};

export default App;
