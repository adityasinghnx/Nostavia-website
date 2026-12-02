/* ─────────────────────────────────────────────────────────────────────────────
 * Site-wide content and switches. Brief: docs/website-structure.md.
 *
 * Positioning (owner, 23 Oct 2026; Human OS model updated 2 Dec 2026): the products are Human OS (one health AI engine with apps you switch on) and
 * Studio (custom products). Hive is how you use them, with AI Bees doing the
 * routine work; Human OS can also be used inside your own app through the API.
 *
 * Never on the site: dates, EHR, LIS, app or module counts, prices,
 * customer names, certifications, internal Hive words, Bee names, comparisons
 * to other AI products. Nothing implies clinical judgement.
 * ──────────────────────────────────────────────────────────────────────────── */

export const SITE_ORIGIN = 'https://nostaviahealth.com';

/** Working name, not final. Renaming here renames the menu, headings and copy. */
export const STUDIO = 'Studio';
export const STUDIO_PATH = '/studio';

export const FLAGS = {
  /** Client logo strip under the hero. The owner wants these shown (21 Nov 2026). */
  SHOW_CLIENT_LOGOS: true,
  /** Hive and its Bees, kept but not revealed yet (owner, 24 Oct 2026). Off hides the menu item, page, home sections and every mention. */
  SHOW_HIVE: false,
  /** Nostavia Labs, the consumer products. Shown from 30 Nov 2026 (owner). Off hides the page, its menu and footer links, and the sitemap entry. */
  SHOW_LABS: true,
};

/** Draft one-liner, awaiting approval. */
export const ONE_LINER = FLAGS.SHOW_HIVE
  ? 'Nostavia makes health AI for labs, clinics, hospitals and health apps: Nostavia Human OS 27, one engine with apps you switch on, custom products from Studio, and Hive, where AI Bees run the routine work while your people stay in charge.'
  : 'Nostavia makes health AI for labs, clinics, hospitals and health apps: Nostavia Human OS 27, one engine with apps you switch on, and custom products from Studio.';

/** Hero headline, set by Aditya on 24 Oct 2026. "Superintelligence" appears only in main headlines (this one and the Human OS page title), never as a product or menu item. */
export const HERO_HEADLINE = 'The superintelligence *behind modern healthcare.*';

export const HERO_SUB = FLAGS.SHOW_HIVE
  ? 'Human OS turns your lab reports, wearables and calls into the next step, under your brand: the right patient invited back, the right programme started, and a record of what happened. Studio builds anything else you need. In Hive, AI Bees run the routine work.'
  : 'Human OS turns your lab reports, wearables and calls into the next step, under your brand: the right patient invited back, the right programme started, and a record of what happened. Studio builds anything else you need.';

export const nav = [
  { label: 'Nostavia Human OS 27', to: '/human-os' },
  { label: STUDIO, to: STUDIO_PATH },
  { label: 'Labs', to: '/labs' },
  { label: 'Hive', to: '/hive' },
  { label: 'Customers', to: '/customers' },
  { label: 'Developers', to: '/developers' },
  { label: 'Company', to: '/about' },
].filter((l) => (FLAGS.SHOW_HIVE || l.to !== '/hive') && (FLAGS.SHOW_LABS || l.to !== '/labs'));

export const CONTACT_EMAIL = 'contact@nostaviahealth.com';
export const CONTACT_PHONE = '+91 95983 20559';
export const CONTACT_PHONE_HREF = 'tel:+919598320559';
export const CALENDAR_URL = 'https://calendar.app.google/np2snENvPSkgY28j6';

/** The Experience Portal: visitors try Nostavia's health AI on their own data, with no account. */
export const PORTAL_URL = 'https://try.nostaviahealth.com';
/** A portal link tagged with where on the site it was clicked. Opens in the same tab. */
export const portalLink = (medium: 'header' | 'hero' | 'footer' | 'human-os') =>
  `${PORTAL_URL}?utm_source=website&utm_medium=${medium}&utm_campaign=portal`;
export const LINKEDIN_URL = 'https://lnkd.in/p/dBqTFF95';

export const company = {
  legal: 'Nostavia Technologies Pvt. Ltd.',
  hq: 'Lucknow, India',
};

/**
 * Regions we serve (Aditya, 21 Nov 2026). Shown as live clocks in the footer.
 * These are regions served, not offices: add a city or office only once it exists.
 */
export const REGIONS = [
  { name: 'India', tz: 'Asia/Kolkata', zone: 'IST' },
  { name: 'UAE', tz: 'Asia/Dubai', zone: 'GST' },
  { name: 'Europe', tz: 'Europe/London', zone: 'GMT' },
  { name: 'USA', tz: 'America/New_York', zone: 'ET' },
  { name: 'Australia', tz: 'Australia/Sydney', zone: 'AET' },
] as const;

export const REGIONS_LINE = 'Serving health businesses across India, the UAE, Europe, the USA and Australia.';

/** Programmes Nostavia is a member of (company description, July 2026). Names only, set as type: no partner logos without each programme's brand approval. */
export const programmes = [
  { org: 'Google', programme: 'for Startups' },
  { org: 'NVIDIA', programme: 'Inception' },
  { org: 'Microsoft', programme: 'for Startups' },
  { org: 'ElevenLabs', programme: 'Grants' },
];

export const ABOUT = FLAGS.SHOW_HIVE
  ? 'Nostavia Technologies Pvt. Ltd. makes health AI for health businesses: apps you switch on in Human OS, custom products from Studio, and Hive, where AI Bees run the routine work while your people stay in charge.'
  : 'Nostavia Technologies Pvt. Ltd. makes health AI for health businesses: apps you switch on in Human OS, and custom products from Studio, while your people stay in charge.';

/** Safety line used under any section that describes what Nostavia does. */
export const SAFETY_LINE = 'Nostavia supports your team’s work. It does not make clinical decisions; clinicians do.';

/*
 * Client marks shown in the strip under the hero. Set `permitted: false` to hide one.
 */
const allClientLogos = [
  { name: '360 ATHLETIX', src: '/client_logos/X logo black.png 1.png', h: 34, permitted: true },
  { name: 'ClinicX', src: '/client_logos/clinicx_clean.png', h: 30, permitted: true },
  { name: 'Kiosk Health', src: '/client_logos/kiosk_health_clean.png', h: 34, permitted: true },
  { name: 'Live 360', src: '/client_logos/snksn-removebg-preview 1.png', h: 38, permitted: true },
  { name: 'Atmaram Healthcare', src: '/client_logos/atmaram_healthcare.png', h: 37, permitted: true },
  { name: 'Aging Tachometer', src: '/client_logos/aging_tachometer.png', h: 24, permitted: true },
  { name: 'Zyndio', src: '/client_logos/zyndio.png', h: 32, permitted: true },
  { name: 'ETLAWM', src: '/client_logos/Screenshot_2025-11-06_at_6.15.42_PM-removebg-preview 1.png', h: 26, permitted: true },
  { name: 'Ashwam', src: '/client_logos/ashwam.png', h: 34, permitted: true },
];

export const clientLogos = allClientLogos.filter((l) => l.permitted);
