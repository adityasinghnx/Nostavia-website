/* ─────────────────────────────────────────────────────────────────────────────
 * What we offer. Two products, NostaviaOS (one engine, apps you switch on) and Studio (custom builds on NostaviaOS). Hive is how you use them;
 * NostaviaOS can also be used inside your own app through the API.
 * ──────────────────────────────────────────────────────────────────────────── */

import { FLAGS, STUDIO, STUDIO_PATH } from './site';

export const products = [
  {
    id: 'human-os',
    name: 'NostaviaOS 27',
    tag: 'Apps',
    to: '/human-os',
    headline: 'One engine. The apps you switch on.',
    body: 'Apps that explain lab reports, score health, bring people back for re-tests and answer the front desk, all on one engine and under your brand.',
  },
  {
    id: 'studio',
    name: STUDIO,
    tag: 'Custom builds',
    to: STUDIO_PATH,
    headline: 'The product you need, built in your brand.',
    body: 'When what you need does not exist yet, we build it with you: apps, doctor portals, web products and voice assistants, all running on NostaviaOS.',
  },
] as const;

export const ways = [
  {
    id: 'hive',
    name: 'Hive',
    to: '/hive',
    headline: 'Run it all in Hive.',
    body: 'One chat-first workspace where AI Bees run the routine work across your systems. Your team talks, delegates and approves.',
  },
  {
    id: 'api',
    name: 'Your own product',
    to: '/developers',
    headline: 'Or build it into your app.',
    body: 'Call NostaviaOS from your own app through our API. Keys, docs and usage in the SDK Portal.',
  },
] as const;

export const problems = {
  heading: 'Your team is the glue between a dozen systems.',
  items: [
    'Reports re-typed from one system into another.',
    'Patients who never come back for their re-test.',
    'Calls missed at the front desk, follow-ups that slip.',
    'Lab reports patients cannot understand.',
    'AI tools your privacy rules will not allow.',
  ],
  /** Labels for the "glue" illustration. Generic system types, no vendor names. */
  systems: ['Lab system', 'Client portals', 'WhatsApp', 'Email', 'Phone', 'Insurer portals', 'Spreadsheets', 'Hospital software', 'Billing', 'Booking appointments'],
};

export const principles = [
  { title: 'People stay in charge', body: 'Nothing important happens without a person’s yes.' },
  { title: 'Never clinical judgement', body: 'It never diagnoses, prescribes or sets doses. Clinical signals go straight to a clinician.' },
  { title: 'Private by design', body: 'Built to keep your data in your region, separate from every other customer’s, with outside AI services off unless you turn them on.' },
  { title: 'Your brand, your patients', body: 'We work under your name when you want us to. The relationship with your patients stays yours.' },
];

export const CLOSING = {
  title: 'Tell us where your team loses *the most time.*',
  body: FLAGS.SHOW_HIVE ? 'We will show you what NostaviaOS, a Studio build and your Bees would do about it.' : 'We will show you what NostaviaOS and a Studio build would do about it.',
};
