import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { customerTypes, type CustomerType } from '../../content/customers';
import { getBee } from '../../content/bees';
import { FLAGS } from '../../content/site';
import { cn } from '../../lib/cn';
import { Label, TextLink } from '../ui/primitives';
import { EASE, Reveal, SplitHeading } from '../ui/motion';
import { BeeAvatar } from '../hive/HiveConsole';
import { PhotoBlur } from '../ui/effects';

export const PanelBody: React.FC<{ c: CustomerType }> = ({ c }) => (
  <>
    <h3 className="text-[clamp(1.4rem,2vw,1.9rem)] leading-[1.05] tracking-[-0.03em] text-white max-w-[20ch]">{c.headline}</h3>
    <ul className="mt-5 flex flex-col gap-2">
      {c.helps.map((h) => (
        <li key={h} className="text-[14px] text-white/80">
          {h}
        </li>
      ))}
    </ul>
    {FLAGS.SHOW_HIVE && (
      <>
        <p className="mt-6 t-label text-white/45">Bees that usually start</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {c.bees.map((id) => (
            <li key={id} className="inline-flex items-center gap-2 rounded-full bg-black/35 backdrop-blur pl-1 pr-3 py-1 text-[12.5px] text-white/85">
              <BeeAvatar id={id} size={24} />
              {getBee(id).job}
            </li>
          ))}
        </ul>
      </>
    )}
  </>
);

export const CustomersSection: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="customers" data-theme="white" aria-labelledby="customers-title" className="relative isolate py-[clamp(4.25rem,10vw,9.5rem)] overflow-hidden">
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <Label index="09">Who we work with</Label>
            <SplitHeading id="customers-title" className="t-h1 mt-6" text="Built for the businesses that keep people healthy." />
          </div>
          <Reveal className="lg:col-span-4 flex flex-col gap-6">
            <p className="text-[16px] leading-relaxed text-fg/60">Diagnostic labs, clinics, wellness and health apps, and hospitals. Different work, the same products.</p>
            <TextLink to="/customers">See what each one gets</TextLink>
          </Reveal>
        </div>

        {/* Wide screens: panels that open on hover */}
        <Reveal className="hidden lg:flex mt-16 h-[620px] gap-1.5">
          {customerTypes.map((c, i) => {
            const open = i === active;
            return (
              <motion.button
                key={c.id}
                type="button"
                layout
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={open}
                aria-label={c.name}
                transition={{ layout: { duration: 0.8, ease: EASE } }}
                className={cn('group relative overflow-hidden rounded-tile text-left', open ? 'flex-[4]' : 'flex-[1]')}
              >
                <img src={c.photo} alt="" loading="lazy" decoding="async" className={cn('photo absolute inset-0 h-full w-full object-cover', open ? 'scale-100' : 'scale-110')} />
                <PhotoBlur src={c.photo} className={open ? 'scale-100' : 'scale-110'} />
                <div className={cn('absolute inset-0 transition-colors duration-700', open ? 'bg-black/5' : 'bg-[#2b3a2e]/35')} />
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent via-35% to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b1a17]/80 via-[#1b1a17]/25 via-45% to-transparent" />
                <span aria-hidden="true" className={cn('absolute left-0 top-0 h-[3px] bg-honey transition-[width] duration-700 ease-out', open ? 'w-full' : 'w-0')} />
                <span className="absolute left-5 top-5 flex items-center gap-2 text-[12px] tabular-nums text-white/85">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {!open && (
                  <span className="absolute inset-x-0 bottom-6 flex justify-center">
                    <span className="text-[17px] tracking-[-0.01em] text-white/85 whitespace-nowrap [writing-mode:vertical-rl] rotate-180">{c.short}</span>
                  </span>
                )}
                <AnimatePresence>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.7, ease: EASE } }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      className="absolute inset-x-0 bottom-0 p-8 min-w-[520px]"
                    >
                      <p className="t-label text-white/75 mb-4">{c.name}</p>
                      <PanelBody c={c} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </Reveal>
      </div>

      {/* Narrow screens: a swipeable row */}
      <div className="lg:hidden mt-12">
        <ul className="flex gap-1.5 overflow-x-auto snap-x snap-mandatory px-[clamp(1rem,4vw,3rem)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {customerTypes.map((c, i) => (
            <li key={c.id} className="snap-start shrink-0 w-[84vw] sm:w-[60vw] relative overflow-hidden rounded-tile min-h-[580px] flex flex-col justify-end">
              <img src={c.photo} alt="" loading="lazy" decoding="async" className="photo absolute inset-0 h-full w-full object-cover" />
              <PhotoBlur src={c.photo} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b1a17]/85 via-[#1b1a17]/35 via-50% to-transparent" />
              <span className="absolute left-5 top-5 text-[12px] tabular-nums text-white/85">{String(i + 1).padStart(2, '0')}</span>
              <div className="relative p-6">
                <p className="t-label text-white/75 mb-3">{c.name}</p>
                <PanelBody c={c} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
