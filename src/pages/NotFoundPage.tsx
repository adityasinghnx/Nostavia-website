import React from 'react';
import { useSeo } from '../lib/useSeo';
import { FLAGS, nav } from '../content/site';
import { Button, TextLink } from '../components/ui/primitives';
import { Reveal, SplitHeading } from '../components/ui/motion';
import { AuraTile, Reading, TileHead } from '../components/aura/kit';
import { Globe } from '../components/aura/art';

const NotFoundPage: React.FC = () => {
  useSeo({ title: 'Page not found | Nostavia', description: 'This page does not exist.', path: '/404' });

  return (
    <section data-theme="canvas" aria-labelledby="page-title" className="relative isolate min-h-[100svh] flex items-center">
      <div className="wrap grid lg:grid-cols-12 gap-12 items-center pt-32 pb-20">
        <div className="lg:col-span-7">
          <p className="t-label text-fg/45">404</p>
          <SplitHeading id="page-title" as="h1" trigger="mount" className="t-display mt-6 max-w-[10ch]" text="This cell is *empty.*" />
          <p className="mt-8 t-lead text-fg/60 max-w-[40ch]">The page you were looking for has moved or never existed.{FLAGS.SHOW_HIVE && ' Every Bee is accounted for, though.'}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/" size="lg">
              Back to home
            </Button>
            {nav.slice(0, 3).map((n) => (
              <TextLink key={n.to} to={n.to}>
                {n.label}
              </TextLink>
            ))}
          </div>
        </div>
        <Reveal className="lg:col-span-5" delay={0.2}>
          <AuraTile tone="slate" className="flex h-[440px] flex-col p-6">
            <TileHead label="Page" aside={<span>Not found</span>} />
            <Reading value="404" size="lg" className="mt-2" />
            <Globe className="mx-auto mt-auto h-[240px] w-[240px]" />
          </AuraTile>
        </Reveal>
      </div>
    </section>
  );
};

export default NotFoundPage;
