/* ─────────────────────────────────────────────────────────────────────────────
 * Nostavia Labs: health products for people, not businesses (owner, 30 Nov 2026).
 *
 * Hidden behind FLAGS.SHOW_LABS until the first product is ready to show. Off hides
 * the page, the menu and footer links, and the sitemap entry.
 *
 * Always "Nostavia Labs" in full where it is introduced: on its own, "Labs" can read as
 * diagnostic labs, who are customers of NostaviaOS.
 * ──────────────────────────────────────────────────────────────────────────── */

import type { AuraTone } from '../components/aura/kit';
import { RECOUNT_PATH } from './recount';

export const LABS = 'Nostavia Labs';
/** Also in the main menu (`nav` in site.ts). */
export const LABS_PATH = '/labs';
/** Labs' tone in the design system: warm amber, apart from NostaviaOS (forest) and Studio (ember). */
export const LABS_TONE: AuraTone = 'sun';

export const LABS_SUB =
  'Nostavia Labs is where we build health products for people, not businesses. We try ideas quickly, release them small, and keep what helps. Each one runs on NostaviaOS, the same health AI that health businesses use.';

export type LabsProduct = {
  id: string;
  name: string;
  /** Out now, or when it is coming. Labs is the one place on the site that says this. */
  status: string;
  /** One line under the name. */
  line: string;
  body: string;
  /** Where it runs. */
  platform: string;
  /** Its own page on this site, or its store link. Empty while the product has neither. */
  to?: string;
  href?: string;
  tone: AuraTone;
  /** Off keeps a product in the list without showing it. */
  show: boolean;
};

/*
 * TODO(owner): placeholder copy for Nostavia Mobile and Nostavia One, to be replaced with
 * the final words, platforms and store links.
 */
export const labsProducts: LabsProduct[] = [
  {
    id: 'mobile',
    name: 'Nostavia Mobile',
    status: 'Out now',
    line: 'Your health, read and explained, in your pocket.',
    body: 'Bring your reports, sleep and activity into one place, see what changed, and ask about it in plain words.',
    platform: 'iPhone and Android',
    tone: 'sun',
    show: true,
  },
  {
    id: 'one',
    name: 'Nostavia One',
    status: 'Coming this Christmas',
    line: 'One app for everything about your health.',
    body: 'Your records, your plan and your questions together, with answers that come from your own results.',
    platform: 'iPhone and Android',
    tone: 'honey',
    show: true,
  },
  {
    id: 'recount',
    name: 'Recount',
    status: 'In testing',
    line: 'A private voice recorder that writes every word down.',
    body: 'Record a conversation and read it back as text, in English, Hindi or Hinglish. It all happens on your phone, and nothing is uploaded.',
    platform: 'iPhone and Apple Watch',
    to: RECOUNT_PATH,
    tone: 'sage',
    // Recount is in testing and must stay unlinked from the main site until the owner says so.
    show: false,
  },
];

export const labsShown = labsProducts.filter((p) => p.show);
