# Website structure

Working brief for the new site on branch `hive-redesign`.
Sources: *Nostavia: Company Description and Website Source* (23 Oct 2026) for copy and guardrails, with the owner's direction of 24 Oct on positioning, which overrides it where they differ.

## 1. The story

**The products are NostaviaOS and Studio. Hive is how you use them.**

| | What it is | One line |
|---|---|---|
| **NostaviaOS** | Product: one health AI engine with apps | One engine. The apps you switch on |
| **Studio** | Product: custom products | The product you need, built in your brand |
| **Hive** | How you use them | One workspace where AI Bees run the routine work; your team talks, delegates and approves |
| API / SDK Portal | The other way to use NostaviaOS | Add NostaviaOS apps to your own product with the SDK |

"Superintelligence" appears only in the hero headline and page title. It is not a product, a menu item or a page.

## 2. Menu

**NostaviaOS · Studio · Hive · Customers · Developers** [Book a demo]

NostaviaOS has a dropdown that follows the page: what it does, how it fits together, apps, editions, set up, getting started.

## 3. Pages

| Route | What is on it |
|---|---|
| `/` | Hero ("The superintelligence behind modern healthcare.") · What we offer (NostaviaOS and Studio cards with product visuals, the Hive band, the API line) · The problem · NostaviaOS (action flow and the four editions) · Studio (doctor portal and patient app) · Hive (workspace, the Bees, Talk / Delegate / Supervise) · Principles · Who we work with · Closing CTA |
| `/human-os` | Hero with the NostaviaOS 27 version lockup · What's new in NostaviaOS 27 (`#whats-new`) · What it does (`#what-it-does`, action flow diagram) · How it fits together (`#how-it-works`, stack diagram with packs at `#packs`, three principles) · Editions (`#editions`) · Apps (`#apps`, `#app-<slug>`) · Set up, not built, with Works with (`#setup`, `#works-with`) · Getting started (`#get-started`) · Trust (`#trust`) · closing. Enough to decide to talk; detail is for the conversation. |
| `/studio` | Device visual, with "Every Studio build runs on NostaviaOS" · what we build · five steps · promise line |
| `/hive` | Chat-first workspace · meadow group shot of the Bees · Talk / Delegate / Supervise · choose your starting team · you stay in control · a Bee at work · getting started |
| `/customers` | Labs, clinics, health apps, hospitals: what we help with and the Bees that usually start |
| `/developers` | SDK Portal, illustrative code |
| `/demo` | Show us where the time goes |

Old URLs (`/superintelligence`, `/platform`, `/company`, `/security`, `/clinical`, `/human-os/*`, `/industries/*`, `/solutions/*`, `/pricing`) redirect.

## 4. NostaviaOS (2 Dec 2026, from the NostaviaOS overview)

**Renamed 4 Dec 2026:** the product is **NostaviaOS** (the release is **NostaviaOS 27**), formerly Human OS. The `/human-os` URL, its anchors and code names such as `HUMAN_OS_PATH` stay as they are so no link breaks. The brand film in `design/vision-video` still says Human OS 27.

**One engine for health businesses.** NostaviaOS turns the data a business already has into action under its brand (the right patient invited back, the right programme started) and records what happened next. All of it lives in `src/content/human-os.ts`.

- Clients choose an **edition** (Labs, Clinics and longevity, Hospitals, Health and wellness apps), add **packs** and switch on **apps**, then set them up in the **console**. Developers build on the **developer platform**. Underneath, every client runs the same **engine** (Connect, Health Graph, Interpret, Predict, Act, Engage, Measure, Trust).
- Every app records what happened after each action, so value is measured, not promised.
- How a client starts: data review, 90-day pilot, switch on more.
- Naming, like an OS release: the platform is "NostaviaOS" in explanatory sentences; product labels and calls to action carry the version ("NostaviaOS 27"); the first mention on each page is "NostaviaOS 27". The version lockup (`VersionLockup` in `src/components/page/HumanOsKit.tsx`) shows the number in the forest aura, on light surfaces only.
- Internal words never on the site: Outcome Ledger, Composer, kernel, Nostavia Bench. No app counts. The later editions (insurer, employer, pharma, public health) stay off until the founders approve them.
- Old anchors redirect on `/human-os`: `#reports` to `#app-smart-report`, `#everyday` to `#apps`, `#body` to `#packs`, `#devices` to `#app-device-hub`, `#care` to `#app-care-loop`.

## 5. Bee artwork

Seven Bees named only by job: Reports, Re-tests, Patient questions, Bookings, Portal work, Intake briefs, Front desk. Files in `public/bees/` carry job names only. The meadow scene is used as the group shot on `/hive`, with the owner's OK; the README notes it was made with an AI image tool, so check that tool's terms before commercial launch.

## 6. Motion

Calm by rule: the hero honeycomb breathes and parts around the pointer; job labels fade in beside it. No fast travelling dots anywhere. Lines in the problem figure draw once. Everything respects reduced motion.

## 7. Guardrails

No status labels (except "Coming soon" where the founders approve it) or dates, EHR or LIS, app or module counts, prices, customer names or logos, certifications, internal Hive words, Bee character names, comparisons to other AI. Every product view carries "Sample data" (or "Sample brand") inside the image. Nothing implies clinical judgement.

## 8. Open items

1. One-liner (draft in `src/content/site.ts`). The hero headline is "The superintelligence behind modern healthcare." (29 Nov 2026; was "Healthcare’s superintelligence, ready-made or built for you."); "superintelligence" is used in the headline only.
2. Studio name (one constant).
3. Which NostaviaOS apps are live today and which should show "Coming soon" (founders).
4. Demo reply time ("within one working day" is still [TO CONFIRM]).
5. SDK Portal URL: buttons go to the demo form until it exists.
6. Terms page: left out of the footer until drafted.
7. Meadow image: AI-tool licence check before launch.
