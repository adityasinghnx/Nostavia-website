/* ─────────────────────────────────────────────────────────────────────────────
 * NostaviaOS (2 Dec 2026), from the NostaviaOS overview. One engine for health
 * businesses: data in, action under the client's brand, and a record of what
 * happened next. Clients choose an edition, add packs, switch on apps and set
 * them up in the console. The engine underneath is the same for every client.
 *
 * Internal words never on the site: Outcome Ledger, Composer, kernel, Atlas,
 * Nostavia Bench, crown jewels. Also never: prices or fees, projections, app
 * counts, customer names, clinical claims, the later editions (insurer,
 * employer, pharma, public health) unless the founders approve them.
 * Nostavia never diagnoses, prescribes or sets doses.
 * ──────────────────────────────────────────────────────────────────────────── */

import type { AuraTone } from '../components/aura/kit';

export const HUMAN_OS_PATH = '/human-os';

/* Launch, 25 Dec 2026: the product's full name on its first mention on every page (navigation,
   page titles and meta). After that, "NostaviaOS" on its own is fine. */
export const HUMAN_OS_VERSION = '27';
export const PRODUCT_NAME = `NostaviaOS ${HUMAN_OS_VERSION}`;
export const LAUNCH_BANNER = `Introducing ${PRODUCT_NAME}`;

/** App status tags. A "Coming in 2027" app is never described as available. */
export const LIVE_TAG = 'Live';
export const COMING_TAG = 'Coming in 2027';

export const HUMAN_OS_TITLE = 'One engine for *health businesses.*';

export const HUMAN_OS_INTRO =
  'Labs, clinics, hospitals and health apps sit on more health data than ever. NostaviaOS turns it into action: the right patient invited back, the right programme started, and a record of what happened next. All under your brand.';

export const HUMAN_OS_DESCRIPTION =
  'NostaviaOS 27 is one health AI engine with apps you switch on: smart reports, re-test reminders, a health companion, front-desk agents and more, all under your brand.';

/* ── What it does: the loop, from data to a recorded result ── */

export const flow = {
  data: { title: 'Your data', items: ['Lab reports', 'Wearables', 'Records', 'Meal photos', 'Calls'] },
  engine: { title: 'NostaviaOS', items: ['Understands it', 'Sees what is coming', 'Decides the next step'] },
  action: { title: 'Action, under your brand', items: ['The right patient invited back', 'The right programme started', 'A brief before every visit'] },
  result: { title: 'What happened next', items: ['Re-test booked', 'Result recorded', 'Shown to your leadership'] },
  loop: 'Every app records what happened after each action, so value is measured, not promised.',
};

/* ── The three things that are always true ── */

export const principles = [
  { title: 'One engine, every client', body: 'Every client runs the same engine, so an improvement made for one reaches all of them. What changes is the edition, the apps and the settings.' },
  { title: 'Your brand, not ours', body: 'Reports, apps, agents and messages all carry your name. Your patients never need to see ours.' },
  { title: 'Results you can see', body: 'Every app records what happened after each action, so value is measured, not promised.' },
];

/* ── Apps ── */

export type Industry = 'labs' | 'clinics' | 'hospitals' | 'apps';

export const industries: { id: Industry; name: string }[] = [
  { id: 'labs', name: 'Labs' },
  { id: 'clinics', name: 'Clinics' },
  { id: 'hospitals', name: 'Hospitals' },
  { id: 'apps', name: 'Health apps' },
];

export type AppSlug =
  | 'smart-report'
  | 'care-loop'
  | 'health-score'
  | 'companion'
  | 'programmes'
  | 'chronic-care'
  | 'front-desk'
  | 'visit-brief'
  | 'discharge'
  | 'medication'
  | 'command-center'
  | 'device-hub';

export interface HumanOsApp {
  slug: AppSlug;
  name: string;
  body: string;
  /** Who it is built for, in words. */
  builtFor: string;
  /** The same, for the industry filter. */
  industries: Industry[];
  /** Live now, or coming in 2027. */
  status: 'live' | 'soon';
}

export const apps: HumanOsApp[] = [
  { slug: 'smart-report', name: 'Smart Report', body: 'A report in your brand and your patients’ language, with personal ranges, trends and next steps.', builtFor: 'Labs, test brands, clinics', industries: ['labs', 'clinics'], status: 'live' },
  { slug: 'care-loop', name: 'Re-Test and Care Loop', body: 'Finds who is due, invites them back under your brand, books them and tracks the result.', builtFor: 'Labs, clinics, hospitals', industries: ['labs', 'clinics', 'hospitals'], status: 'live' },
  { slug: 'health-score', name: 'Health Score and Trajectory', body: 'One living score, biological age, and where health is heading.', builtFor: 'Health apps, longevity clinics', industries: ['apps', 'clinics'], status: 'live' },
  { slug: 'companion', name: 'Companion', body: 'A chat and voice guide that answers only from the member’s own data and your protocols.', builtFor: 'Health apps, labs, clinics', industries: ['apps', 'labs', 'clinics'], status: 'live' },
  { slug: 'programmes', name: 'Programmes', body: 'Preventive and longevity programmes, overseen by your clinicians.', builtFor: 'Longevity clinics, hospitals', industries: ['clinics', 'hospitals'], status: 'live' },
  { slug: 'chronic-care', name: 'Chronic Care', body: 'Pathways for diabetes, blood pressure, cholesterol, thyroid and PCOS, with alerts to your team.', builtFor: 'Hospitals, clinics', industries: ['hospitals', 'clinics'], status: 'soon' },
  { slug: 'front-desk', name: 'Front Desk Agent', body: 'Bookings, reminders and answers on voice and WhatsApp, in local languages. Urgent calls go straight to your team.', builtFor: 'Clinics, hospitals, labs', industries: ['clinics', 'hospitals', 'labs'], status: 'live' },
  { slug: 'visit-brief', name: 'Visit Brief', body: 'A one-page summary of reports and history before each consultation.', builtFor: 'Clinics, hospitals', industries: ['clinics', 'hospitals'], status: 'live' },
  { slug: 'discharge', name: 'Discharge to Recovery', body: 'Check-ins after a patient goes home, with alerts to your team when something changes.', builtFor: 'Hospitals', industries: ['hospitals'], status: 'soon' },
  { slug: 'medication', name: 'Medication Signals', body: 'Interaction and adherence signals for your clinicians to review. It never sets doses.', builtFor: 'Hospitals, clinics, pharmacies', industries: ['hospitals', 'clinics'], status: 'soon' },
  { slug: 'command-center', name: 'Command Center', body: 'Population, revenue and outcome dashboards for your leadership.', builtFor: 'Leadership, in every business', industries: ['labs', 'clinics', 'hospitals', 'apps'], status: 'soon' },
  { slug: 'device-hub', name: 'Device Hub API', body: 'Clean wearable and glucose data in one format, for your developers.', builtFor: 'Health apps, device makers', industries: ['apps'], status: 'live' },
];

export const getApp = (slug: AppSlug) => apps.find((a) => a.slug === slug)!;
/** True for an app, named as on the site, that is coming in 2027 rather than live. */
export const isComing = (name: string) => apps.some((a) => a.status === 'soon' && a.name === name);
export const appAnchor = (slug: AppSlug) => `app-${slug}`;
export const appLink = (slug: AppSlug) => `${HUMAN_OS_PATH}#${appAnchor(slug)}`;

/* ── Packs ── */

export interface Pack {
  name: string;
  body: string;
  soon?: boolean;
}

export const PACKS_TONE: AuraTone = 'sun';

export const packs: Pack[] = [
  { name: 'Women’s Health and Life Stages', body: 'Cycle phases and hormonal health, with guidance adapted to each phase.' },
  { name: 'Mental Wellbeing', body: 'Stress resilience, mood and mindfulness.' },
  { name: 'Metabolic and Food', body: 'Turns a meal photo into its items and shows its likely effect on blood sugar.' },
  { name: 'Performance and Recovery', body: 'Sleep, recovery, heart rate variability and readiness for the day.' },
  { name: 'Cardiometabolic Risk', body: 'Heart and metabolic risk tuned for South Asian and Gulf populations.', soon: true },
  { name: 'Healthy Ageing', body: 'Longevity programmes aligned with the new Dubai longevity rules.', soon: true },
];

/* ── Editions: a ready set of apps for each industry ── */

export type EditionId = Industry;

export interface Edition {
  id: EditionId;
  name: string;
  tone: AuraTone;
  comesWith: string[];
  addOns: string[];
  /** The matching industry section, on /customers. */
  link: { to: string; label: string };
}

export const editions: Edition[] = [
  {
    id: 'labs',
    name: 'Labs',
    tone: 'forest',
    comesWith: ['Smart Report', 'Re-Test and Care Loop', 'Command Center'],
    addOns: ['Companion', 'Health Score', 'Front Desk Agent', 'Metabolic and Food'],
    link: { to: '/customers#labs', label: 'For diagnostic labs' },
  },
  {
    id: 'clinics',
    name: 'Clinics and longevity',
    tone: 'sun',
    comesWith: ['Programmes', 'Visit Brief', 'Front Desk Agent'],
    addOns: ['Health Score', 'Companion', 'Healthy Ageing', 'Women’s Health and Life Stages'],
    link: { to: '/customers#clinics', label: 'For clinics' },
  },
  {
    id: 'hospitals',
    name: 'Hospitals',
    tone: 'ember',
    comesWith: ['Front Desk Agent', 'Discharge to Recovery', 'Chronic Care', 'Programmes', 'Command Center'],
    addOns: ['Visit Brief', 'Medication Signals'],
    link: { to: '/customers#hospitals', label: 'For hospitals' },
  },
  {
    id: 'apps',
    name: 'Health and wellness apps',
    tone: 'slate',
    comesWith: ['Device Hub API', 'Smart Report in your app', 'Companion in your app'],
    addOns: ['Health Score', 'Packs'],
    link: { to: '/customers#apps', label: 'For health apps' },
  },
];

export const getEdition = (id: EditionId) => editions.find((e) => e.id === id)!;

/* ── The engine: the building blocks under every app ── */

export const blocks = [
  { title: 'Connect', short: 'Data in', body: 'Lab PDFs, wearables, records, food photos, vitals and voice.', better: 'Reading thousands of report formats' },
  { title: 'Health Graph', short: 'One record per person', body: 'One lifelong, consented record per person, with its sources.', better: 'A richer dictionary of tests and records' },
  { title: 'Interpret', short: 'Meaning', body: 'The right ranges and plain language for this person.', better: 'Ranges that fit local populations' },
  { title: 'Predict', short: 'What is coming', body: 'Health score, biological age, risk and trajectory.', better: 'Models trained on real outcomes' },
  { title: 'Act', short: 'Insight into action', body: 'Recalls, protocols and agents, with a queue for clinician approval.', better: 'Protocols with proven results' },
  { title: 'Engage', short: 'Under your brand', body: 'White-label app, SDK screens, companion and console.', better: 'What keeps people coming back' },
  { title: 'Measure', short: 'Prove the result', body: 'A record of what happened after every action, and what it was worth.', better: 'The record of what works' },
  { title: 'Trust', short: 'Safe and compliant', body: 'Consent, safety, data residency, audits and AI testing.', better: 'Its safety record' },
];

/* ── What's new in NostaviaOS 27 (founders to confirm each item counts as new in this release) ── */

export const whatsNew = {
  intro: 'NostaviaOS 27 makes everything the platform does an app on one engine: ready for your industry, set up without code, and measured after every action.',
  lead: { title: 'Apps, on one engine', body: 'Every capability is now an app you switch on. Start with one and add more from your console, with no new build.' },
  tiles: [
    { title: 'Editions', body: 'A ready set of apps for labs, clinics and longevity, hospitals, and health apps.' },
    { title: 'The console', body: 'Your brand, programmes, outreach messages and dashboards, as settings rather than code.' },
    { title: 'A record of results', body: 'Every app records what happened after each action, so value is measured, not promised.' },
  ],
  also: [
    { name: 'Health Score and Trajectory', body: 'One living score, biological age, and where health is heading.' },
    { name: 'Companion', body: 'Answers only from a member’s own data and your protocols.' },
    { name: 'Front Desk Agent', body: 'Bookings and reminders on voice and WhatsApp, in local languages.' },
    { name: 'Packs', body: 'Women’s health, mental wellbeing, metabolic and food, and performance and recovery.' },
  ],
};

/* ── Works with: where data comes from, where people are reached, what developers build on. Types only, no vendor names. ── */

export const worksWith = [
  { title: 'Brings in', items: ['Lab reports and PDFs', 'Health records', 'Wearables and glucose monitors', 'Meal photos', 'Calls and voice'] },
  { title: 'Reaches people on', items: ['Your own app', 'Our white-label app', 'WhatsApp', 'Voice calls', 'SMS'] },
  { title: 'Builds on', items: ['The NostaviaOS SDK', 'APIs', 'A developer sandbox', 'Your console'] },
];

/* ── Getting started ── */

export const steps = [
  { title: 'Data review', body: 'We look at your data with you and find the overdue re-tests and abnormal results with no follow-up.' },
  { title: '90-day pilot', body: 'Smart Report and Re-Test and Care Loop, measured against one number agreed up front.' },
  { title: 'Switch on more', body: 'Each new app is a switch in your console, with the expected return worked out from your data.' },
];

export const trustPoints = [
  'Consent on every piece of data.',
  'Each partner’s data kept apart.',
  'Your data stays in your region, and is returned to you if you leave.',
  'Every AI change is tested and reviewed by clinicians before release.',
];

/** Old /human-os anchors, and where they lead now. */
export const legacyAnchors: Record<string, string> = {
  reports: 'app-smart-report',
  everyday: 'apps',
  body: 'packs',
  devices: 'app-device-hub',
  care: 'app-care-loop',
  'apps-customers': 'apps',
  'apps-team': 'apps',
  'apps-developers': 'app-device-hub',
};

/* ─────────────────────────────────────────────────────────────────────────────
 * Normalisation Engine, the detail behind Device Hub. Not shown on the page at present.
 * Customer-safe facts only, from the engine's Complete Guide (Part 1). The
 * guide itself is internal: never put keys, cloud account details, licence
 * terms, client names, brand names or its "Honest limits" on the site.
 * ──────────────────────────────────────────────────────────────────────────── */

export const wearableEngine = {
  name: 'Normalisation Engine',
  title: 'One clean record from every ring, watch and phone.',
  body: 'Every brand measures the body a little differently, and devices change over time. Stitch the data together and you get jumps that look like changes in health but are really changes in the device. The engine turns it into one continuous series per signal.',
  signals: ['Heart rate variability', 'Resting heart rate', 'Sleep', 'Steps', 'Temperature', 'Cycle entries'],
  handles: [
    { problem: 'A member replaces their ring, and the new one reads higher', answer: 'Spots the device change, aligns the new ring to the old one’s scale and marks the nights while it calibrates.' },
    { problem: 'A firmware update shifts a reading', answer: 'Corrects it only when a second device confirms the shift. Otherwise it flags it and never invents a correction.' },
    { problem: 'The same data arrives twice', answer: 'Uses one copy and marks the other, so nothing is counted twice.' },
    { problem: 'Travel across time zones, or a clock change', answer: 'Dates every night to the day the person woke up, in local time, and flags the travel days.' },
    { problem: 'The device was not worn', answer: 'The day still gets a row, with an empty value and the reason.' },
    { problem: 'A brand corrects old data, or it arrives late', answer: 'Adds a new revision, overwrites nothing and tells your systems.' },
    { problem: 'Junk entries in period-tracking apps', answer: 'Keeps and flags them. Nothing is dropped silently.' },
  ],
  facts: [
    { title: 'Runs in your own cloud', body: 'A sealed, signed program your cloud starts each night and when new data arrives. It runs for a few minutes, then stops.' },
    { title: 'Health data stays with you', body: 'Member data never leaves your cloud and never reaches Nostavia. The engine has no internet access at all.' },
    { title: 'Every value can be traced', body: 'Each value says how far it can be trusted and links back to the exact raw record it came from.' },
    { title: 'Written back to your storage', body: 'Clean tables, change events and full lineage, in one record format your team can build on.' },
  ],
  scope: 'It produces measurements only. It does not diagnose, predict cycle phase or fertility, or set personal baselines.',
};
