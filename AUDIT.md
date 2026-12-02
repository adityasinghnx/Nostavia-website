# Human OS audit: old module model to the new app model

Audit taken on 2 December 2026, before any edit, against `main` at `b45b17e`.
Searched: `src/`, `index.html`, `vite.config.ts` (sitemap), `vercel.json`, `public/` (HTML and images), `docs/`, `brand/`, `design/`.
There is no CMS, no MDX, no translation files and no JSON content: all site copy lives in TypeScript under `src/content/` and in components.

The last column says what was done. "Kept" means the file was left alone on purpose.

## 1. Every old mention

### 1.1 Group names (Reports and lab insight, Everyday health, Body systems and life stages, Devices, Care pathways)

| Where | What | Done |
|---|---|---|
| `src/content/human-os.ts` `families[]` | The five families, with ids `reports`, `everyday`, `body`, `devices`, `care`. Source of every group name on the site. | Replaced by `appGroups`, `packs`, `editions`, `blocks` |
| `src/pages/HumanOsPage.tsx` | "Five families of modules" section, one article per family (`id={f.id}`, so `#reports` etc.) | Page rebuilt (sections 4.1 to 4.8) |
| `src/components/home/HumanOsSection.tsx` | Home module explorer: group switch, family list linking to `/human-os#<family>`, side tile with module names | Replaced by the short Human OS block (brief 5.1) |
| `src/components/home/OfferSection.tsx` `FamilyOrbit` | Home "What we offer" Human OS tile: five family names pinned around a globe; aria-label lists the families | Same drawing, now five app names |
| `src/components/layout/Nav.tsx` `HumanOsMenu` | Desktop dropdown: five families linking to `/human-os#<family>`, module names under each | Now app categories, packs and editions with the new anchors |
| `src/pages/LabsPage.tsx` "What powers them" | Five families with numbers and lines | Same layout, rows are now the app categories and packs (data only, per owner) |
| `src/brand/BrandGuide.tsx` lines 163 to 168 | Tone table says ember = "Reports and lab insight", slate = "Devices", sun = "Everyday health", sage = "Care pathways" | Tone meanings updated |
| `docs/website-structure.md` section 4 | Lists the five families | Rewritten for the new model |
| `docs/design-system.md` tone table | "forest: Human OS, the modules" and `familyTone` | Updated |
| `design/vision-video/*` (untracked, not on the site) | Brand film script and HTML mention old module names | Kept, not published on the site; listed as an open question |

### 1.2 Old module names

| Name | Where | Done |
|---|---|---|
| Smart Reports, Biological Age, Disease Risk, Correlation Engine, Digital Twin | `src/content/human-os.ts` | Smart Report; Health Score and Trajectory |
| AI Health Companion, Personalisation Engine | `src/content/human-os.ts` | Companion |
| Food Intelligence, Sleep and Recovery, Performance Intelligence, Cardiovascular | `src/content/human-os.ts` | Metabolic and Food; Performance and Recovery (packs) |
| Women's Health, Mental and Behavioral Health, Medication Intelligence | `src/content/human-os.ts` | Women's Health and Life Stages, Mental Wellbeing (packs); Medication Signals |
| Wearable Telemetry | `src/content/human-os.ts`, shown by `WearableEngine` on `/human-os` | Device Hub |
| Clinical Intake Briefs, Re-Test Recall, AI Voice Agent, Adaptive Protocols, B2B Analytics | `src/content/human-os.ts` | Visit Brief, Re-Test and Care Loop, Front Desk Agent, Programmes, Command Center |
| Smart Reports, Biological Age, Disease Risk, Food Intelligence | `src/components/visuals/HumanOsScene.tsx` (product view; component not mounted on any page, only `darkCard` is imported by `StudioScene`) | Renamed to the new apps |
| Smart Reports | `src/components/hive/BeeRun.tsx` (Hive, hidden behind `FLAGS.SHOW_HIVE`) | Smart Report |

### 1.3 Old framing

| Term | Found | Done |
|---|---|---|
| `7 systems`, `seven systems`, `43 modules` | Nowhere in the site, docs or brand kit | Nothing to remove |
| `Whole-Body Intelligence`, `Health Decoder`, `Person ring`, `Team ring` | Nowhere | Nothing to remove |
| `In your own app`, `In a Studio build` | `src/content/human-os.ts` `usage[]`, shown as the "Use it" chips on the home explorer and as the "Two ways to use it" tiles on `/human-os` | Replaced by the three chips `In your app`, `In our white-label app`, `In a Studio build` per app |
| "modules" as the product noun | `src/content/site.ts` (`ONE_LINER`, `HERO_SUB`, `ABOUT`, flag comment), `src/content/offer.ts` (tag, headline, body), `src/content/company.ts`, `src/content/customers.ts`, `src/content/studio.ts`, `index.html` meta description, `Nav.tsx`, `HumanOsSection.tsx`, `Hero.tsx` (one tile line), `DevelopersSection.tsx`, `DevelopersPage.tsx`, `LabsPage.tsx` | Changed to "apps" (copy only; the home hero layout is untouched) |

### 1.4 Old anchors

| Anchor | Defined by | Linked from | Done |
|---|---|---|---|
| `#reports`, `#everyday`, `#body`, `#devices`, `#care` | `HumanOsPage.tsx` (`id={f.id}`) | `Nav.tsx` dropdown, `HumanOsSection.tsx` family rows | Redirected on `/human-os` to `#app-smart-report`, `#apps`, `#packs`, `#app-device-hub`, `#app-care-loop` (see section 5) |

## 2. Images, illustrations and video

No raster image, video or OG image on the site shows modules. Every Human OS visual is drawn in code.

### 2.1 Code-drawn visuals

| Component | Used on | Shows | Verdict |
|---|---|---|---|
| `OfferSection` `FamilyOrbit` (globe with pins) | `/` What we offer | Five family names around a globe | **update**: app names |
| `HumanOsSection` side aura tile | `/` Human OS | Module names per family | **remove**: replaced by the short block |
| `HumanOsPage` family tiles (`ArcScale`, `Helix`, `Vessel`, `Orb`, `Cone`) | `/human-os` | One drawing per family | **remove**: replaced by one panel per app category |
| `ReportCard` | `/human-os` hero aside | A sample smart report | **remove** from the hero (replaced by the engine drawing). Kept in the repo |
| `WearableEngine` | `/human-os` Devices family | Wearable normalisation detail, labelled "Wearable Telemetry" | **remove** from the page; kept in the repo (open question) |
| `HumanOsScene` | Not mounted | Lab report, body-age dial, "Modules 3/4" card | **update** names; still not mounted |
| `Nav` `HumanOsMenu` with `Vessel` | Every page (desktop menu) | Families and module names | **update** |
| `Hero` `BodyPanel`, `ReadingWall` | `/` hero | Body figure and health readings | **keep** (owner: no hero design change); one tile line now says "apps" |
| `StudioShowcase`, `Blueprint` | `/studio`, `/` | Sample builds | **keep** |
| `FinalCta` with `Vessel`, `Wave` | Every page | Closing drawing | **keep** |
| Labs page drawings | `/labs` | Labs apps | **keep** |

### 2.2 Files in `public/`

| File | Used on | Shows | Verdict |
|---|---|---|---|
| `photos/hero-figure.jpg` | `/` hero | Person, body figure | keep |
| `photos/home-custom-team.jpg` | `/studio` | Team at a whiteboard (alt text present) | keep |
| `photos/industry-labs.jpg`, `industry-clinics.jpg`, `industry-wellness.jpg`, `industry-hospitals.jpg` | `/customers` (decorative, empty alt) | Industry photos | keep |
| `photos/home-frontdesk-staff.jpg`, `home-problem-glucose.jpg`, `home-safety-consult.jpg`, `home-sdk-developer.jpg`, `home-whitelabel-phone.jpg`, `industry-insurers.jpg` | Not used | Photos | keep (unused, no old names) |
| `hero-bg.jpg`, `hero-graphic.jpg`, `labs-bg.jpg`, `clinics-bg.jpg`, `clinics-bg.png`, `payers-bg.jpg`, `platform-bg.jpg`, `wellness-bg.jpg` | Not used (old site) | Backgrounds | remove candidates; left in place, nothing links to them |
| `client_logos/*` (9 used, 8 unused) | `/` and `/customers` logo strip | Client marks | keep (strip always stays) |
| `bees/*.webp` | `/hive` (hidden) | Bee artwork | keep |
| `founders/*` | `/aditya`, `/anushka` | Founder photos | keep |
| `recount/*.jpg`, `logos/trust/*` | `/recount` pages | App screenshots, store badges | keep |
| `logo.png`, favicons | Every page | Logo | keep |
| OG images | None exist: `index.html` uses `twitter:card summary` and no `og:image` | | nothing to update |

## 3. Components that render modules

| Component | Renders | Data from |
|---|---|---|
| `src/pages/HumanOsPage.tsx` | Groups row, five family articles with module cards, usage tiles | `families`, `groups`, `usage`, `HUMAN_OS_SUB` in `src/content/human-os.ts`; `familyTone` from `HumanOsSection` |
| `src/components/home/HumanOsSection.tsx` (`GroupSwitch`, `FamilyModules`) | Tabs, family list, module side panel, "Use it" chips | `familiesIn`, `groups`, `usage` |
| `src/components/home/OfferSection.tsx` (`FamilyOrbit`) | Family pins | `families` |
| `src/components/layout/Nav.tsx` (`HumanOsMenu`) | Family links and module names | `families`, `FLAGS.SHOW_MODULE_NAMES` |
| `src/pages/LabsPage.tsx` | Family rows | `families`, `familyTone` |
| `src/components/visuals/WearableEngine.tsx` | Wearable detail | `wearableEngine` |
| `src/components/visuals/HumanOsScene.tsx` | "Modules" card | local array |

## 4. Metadata, sitemap and structured data

| Item | Before | Done |
|---|---|---|
| `index.html` title | "Nostavia: the superintelligence behind modern healthcare" | Kept |
| `index.html` description and og:description | "Human OS gives you health AI modules…" | "apps" |
| `/human-os` title and description (`useSeo`) | "Human OS: health AI modules", module description | New title; description from the brief |
| Sitemap (`vite.config.ts`) | Route list only, no anchors or names | No change needed |
| Structured data (JSON-LD) | None on the site | Nothing to update |

## 5. Changes after owner review (2 December 2026)

The owner reviewed the first pass and asked for two changes. These override the original brief where they differ.

1. **Edition product screens removed.** The four small UI mock screens (Labs phone, programme, Command Center, SDK card) did not suit the site. Each edition tile now carries one white hairline drawing from the existing set, like every other aura tile. Brief 6.1.4 ("one small product view per edition") is therefore not followed.
2. **Human OS restructured from the Human OS overview** (`Nostavia_Human_OS_Overview.pdf`), so the ideal customer sees what it does before what it contains:
   - Hero: "One engine for health businesses." with the overview's intro (replaces the brief's "Health superintelligence, under your brand.").
   - New: **What it does** (`#what-it-does`), an action flow diagram: your data, Human OS, action under your brand, what happened next, and the loop back.
   - New: **How it fits together** (`#how-it-works`), the overview's stack diagram: editions, packs, apps, console and developer platform on top; the engine underneath; "every app records what happened next" down the side. Then the three principles.
   - **Apps** (`#apps`): the overview's list with "Built for", and a filter by kind of business. Replaces the three tabs and the "Use it" chips. Device Hub is now "Device Hub API"; the SDK sits under the developer platform, not as an app.
   - New: **The engine** (`#engine`), the building blocks with "Gets better at".
   - New: **Getting started** (`#get-started`): leakage audit, 90-day pilot, switch on more.
   - Set up, not built now shows what you set in the console, with examples, and the developer platform.
   - Home: the Human OS section shows the action flow and the four editions instead of four app cards.
   - Internal words in the overview are not used on the site: Outcome Ledger, Composer, kernel, Nostavia Bench. No app or block counts. The later editions (insurer, employer, pharma, public health) are left off.

### 5.1 Trimmed for an enterprise read (same day)

On the owner's second thought ("sufficient information, not overwhelming"), `/human-os` now answers six questions and leaves the detail for the sales conversation:
what it does (action flow), how it fits together (stack diagram and three principles), editions, apps (a clean grid with no numbers or filter), set up not built (one statement), getting started (data review, 90-day pilot, switch on more), and trust.

Removed from the page: the separate packs, engine and settings-table sections, the "gets better at" lines, the industry filter, and the "Coming soon" packs. Packs now appear as one row of the stack diagram (live packs only, anchor `#packs`); the engine appears in the diagram and in the first principle. "Leakage audit" is now "Data review".
