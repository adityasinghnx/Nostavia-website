import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { useSeo } from '../lib/useSeo';
import { newRefId, submitLead } from '../lib/leads';
import { CALENDAR_URL, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, FLAGS } from '../content/site';
import { Button, Label } from '../components/ui/primitives';
import { EASE, Reveal, SplitHeading } from '../components/ui/motion';
import { cn } from '../lib/cn';

const types = ['Lab', 'Clinic', 'Health app', 'Hospital', 'Insurer', 'Other'];
const regions = ['India', 'UAE and GCC', 'Europe and UK', 'USA and Canada', 'Australia and New Zealand', 'Elsewhere'];
const sizes = ['1–50 people', '51–500', '501–5,000', '5,000+'];

const securityExpect = [
  { title: 'You tell us what you need', body: 'A questionnaire, our data-processing agreement, or questions of your own.' },
  { title: 'We answer it', body: 'Answers come from the people who built the platform.' },
  { title: 'You get the documents', body: 'Everything your procurement team needs to sign off.' },
];

const expect = [
  { title: 'We listen', body: 'Your business, your problem, and what it costs you.' },
  { title: 'We show you', body: FLAGS.SHOW_HIVE ? 'Human OS, Studio and Hive on work like yours, with sample data.' : 'Human OS and Studio on work like yours, with sample data.' },
  { title: 'You get a plan', body: 'What it would take on first, and how your people stay in charge.' },
];

/* Reply time is still to be confirmed by Aditya; this line is the copy from the website source. */
const THANKS = 'Thank you. We will reply within one working day.';

const selectField = 'appearance-none pr-10 [&>option]:bg-white';

const field =
  'w-full h-12 rounded-[8px] border border-fg/[0.1] bg-white px-4 text-[15px] text-fg placeholder:text-fg/30 transition-[border-color,box-shadow] focus:outline-none focus:border-fg/35 focus:shadow-[0_0_0_4px_rgba(242,210,122,0.35)] aria-[invalid=true]:border-signal-alert/70';

const required = [
  { id: 'name', label: 'Name', type: 'text', auto: 'name', error: 'Please add your name.' },
  { id: 'email', label: 'Work email', type: 'email', auto: 'email', error: 'Please add a valid work email.' },
  { id: 'organisation', label: 'Organisation', type: 'text', auto: 'organization', error: 'Please add your organisation.' },
] as const;

const DemoPage: React.FC = () => {
  const [params] = useSearchParams();
  const interest = params.get('interest') ?? '';
  const security = interest === 'security';
  // A security review is a written enquiry like sales: no calendar step afterwards.
  const sales = interest === 'sales' || security;
  const label = security ? 'Security review' : sales ? 'Contact sales' : 'Book a demo';
  useSeo({
    title: `${label} | Nostavia`,
    description: FLAGS.SHOW_HIVE ? 'Show us where the time goes. We will show you what Nostavia Human OS 27, a Studio build and your Bees would do about it.' : 'Show us where the time goes. We will show you what Nostavia Human OS 27 and a Studio build would do about it.',
    path: '/demo',
  });

  const [type, setType] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [ref, setRef] = useState('');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries(['name', 'email', 'organisation', 'region', 'size', 'phone', 'country', 'neverGetsTo'].map((k) => [k, String(data.get(k) ?? '').trim()]));
    const next: Record<string, string> = {};
    required.forEach((f) => {
      const ok = f.id === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) : !!values[f.id];
      if (!ok) next[f.id] = f.error;
    });
    if (values.phone.replace(/\D/g, '').length < 7) next.phone = 'Please add a phone number we can reach you on.';
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    const id = newRefId();
    setState('sending');
    // The requests use keepalive, so they finish even after we leave for the calendar.
    // Wait at most ~1.2s for them so a slow form service never holds the visitor up.
    const sent = submitLead(`${security ? 'Security review' : sales ? 'Sales enquiry' : 'Demo request'} ${id}: ${values.organisation}`, { ref: id, ...values, type, interest, source: security ? 'Website security review' : sales ? 'Website contact sales' : 'Website demo page' });
    await Promise.race([sent, new Promise((r) => setTimeout(r, 1200))]);
    setRef(id);
    setState('done');
    // A demo request goes straight on to booking a time. Same tab, so no pop-up blocker can stop it.
    if (!sales) setTimeout(() => window.location.assign(CALENDAR_URL), 900);
  };

  return (
    <section data-theme="canvas" aria-labelledby="page-title" className="relative isolate overflow-hidden pt-36 md:pt-44 pb-[clamp(5rem,10vw,9rem)]">
      <div className="wrap relative grid lg:grid-cols-12 gap-14 lg:gap-10">
        <div className="lg:col-span-5">
          <Label>{label}</Label>
          <SplitHeading key={interest} id="page-title" as="h1" trigger="mount" delay={0.1} className="t-h1 mt-7 max-w-[11ch]" text={security ? 'Request a *security review.*' : sales ? 'Talk to *our team.*' : 'Show us where *the time goes.*'} />
          <Reveal delay={0.4}>
            <p className="mt-8 t-lead text-fg/60 max-w-[40ch]">
              {security
                ? 'Send us your security questionnaire or ask for our data-processing agreement. Tell us about your organisation and the people who built the platform will reply.'
                : sales
                ? 'Rolling out across sites, regions or a whole network? Tell us about your organisation and the right person on our team will reply.'
                : `Tell us where your team loses the most time. We will show you what Human OS${FLAGS.SHOW_HIVE ? ', a Studio build and your Bees' : ' and a Studio build'} would do about it.`}
            </p>
            <ol className="mt-12 border-t border-fg/10">
              {(security ? securityExpect : expect).map((x, i) => (
                <li key={x.title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-5 border-b border-fg/10">
                  <span className="text-[12px] tabular-nums text-fg/40 pt-1">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="text-[17px] tracking-[-0.01em]">{x.title}</p>
                    <p className="mt-1 text-[14.5px] text-fg/55">{x.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-[14.5px] text-fg/55 leading-relaxed">
              Prefer to talk now? Call{' '}
              <a href={CONTACT_PHONE_HREF} className="text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-accent">
                {CONTACT_PHONE}
              </a>{' '}
              or{' '}
              <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-accent">
                pick a time<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.3}>
          <div className="sheet !rounded-panel p-6 sm:p-9 shadow-[0_40px_80px_-50px_rgba(0,0,0,0.3)]">
            <AnimatePresence mode="wait">
              {state === 'done' ? (
                <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="py-10 flex flex-col items-start gap-6" role="status">
                  <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-honey text-graphite shadow-[0_0_24px_rgba(242,210,122,0.6)]">
                    <Check className="w-5 h-5" />
                  </span>
                  <h2 className="t-h2">{sales ? THANKS : 'Thank you. Now pick a time.'}</h2>
                  <p className="text-fg/60">
                    {sales ? (
                      <>
                        Your reference is <span className="font-mono text-fg">{ref}</span>. Anything urgent:{' '}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-fg underline decoration-fg/30 underline-offset-4">
                          {CONTACT_EMAIL}
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        Your reference is <span className="font-mono text-fg">{ref}</span>. Taking you to our calendar now.
                      </>
                    )}
                  </p>
                  {sales ? (
                    <Button href={CALENDAR_URL} variant="secondary">
                      Pick a time now
                    </Button>
                  ) : (
                    <a href={CALENDAR_URL} className="text-[14.5px] text-fg/55 underline decoration-fg/30 underline-offset-4 hover:decoration-accent">
                      Not moving? Open the calendar
                    </a>
                  )}
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-5" aria-describedby="form-note">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {required.map((f) => (
                      <div key={f.id} className={cn('flex flex-col gap-2', f.id === 'organisation' && 'sm:col-span-2')}>
                        <label htmlFor={f.id} className="text-[13.5px] text-fg/70">
                          {f.label}
                        </label>
                        <input id={f.id} name={f.id} type={f.type} autoComplete={f.auto} aria-invalid={!!errors[f.id]} aria-describedby={errors[f.id] ? `${f.id}-error` : undefined} className={field} />
                        {errors[f.id] && (
                          <p id={`${f.id}-error`} className="text-[12.5px] text-signal-alert">
                            {errors[f.id]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <fieldset className="flex flex-col gap-3">
                    <legend className="text-[13.5px] text-fg/70 mb-2">Type</legend>
                    <div className="flex flex-wrap gap-2">
                      {types.map((t) => {
                        const on = type === t;
                        return (
                          <label key={t} className={cn('cursor-pointer select-none inline-flex items-center gap-2 h-10 px-4 rounded-[8px] border text-[14px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent', on ? 'border-fg bg-fg text-bg' : 'border-fg/[0.1] bg-white text-fg/70 hover:border-fg/30')}>
                            <input type="radio" name="type" value={t} className="sr-only" checked={on} onChange={() => setType(t)} />
                            {on && <Check className="w-3.5 h-3.5" />}
                            {t}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="region" className="text-[13.5px] text-fg/70">
                        Region
                      </label>
                      <div className="relative">
                        <select id="region" name="region" defaultValue="" className={cn(field, selectField)}>
                          <option value="" disabled>
                            Choose a region
                          </option>
                          {regions.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-fg/40" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="size" className="text-[13.5px] text-fg/70">
                        Organisation size
                      </label>
                      <div className="relative">
                        <select id="size" name="size" defaultValue="" className={cn(field, selectField)}>
                          <option value="" disabled>
                            Choose a size
                          </option>
                          {sizes.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-fg/40" />
                      </div>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-[13.5px] text-fg/70">
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-required="true" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} className={field} />
                      {errors.phone && (
                        <p id="phone-error" className="text-[12.5px] text-signal-alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="country" className="text-[13.5px] text-fg/70">
                        Country
                      </label>
                      <input id="country" name="country" type="text" autoComplete="country-name" className={field} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="neverGetsTo" className="text-[13.5px] text-fg/70">
                      {security ? 'What does your review need?' : 'What is the one thing your team never gets to?'}
                    </label>
                    <textarea id="neverGetsTo" name="neverGetsTo" rows={4} className={cn(field, 'h-auto py-3 resize-none')} />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p id="form-note" className="text-[12.5px] text-fg/40 max-w-[34ch]">
                      We only use these details to reply to you.
                    </p>
                    <Button type="submit" size="lg" disabled={state === 'sending'}>
                      {state === 'sending' ? 'Sending' : security ? 'Request a review' : sales ? 'Contact sales' : 'Book a demo'}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DemoPage;
