# Nostavia design system: Aura

The site should read as one company in every section. These are the rules that make it so.
Before building anything new, check it against this page.

## 1. One canvas, one sheet

- The page is the warm light canvas (`#F1F1EF`). Alternate sections may use `data-theme="white"`.
- Any box without colour is a **sheet**: the `.sheet` class (white, one hairline border, the tile radius).
  Never use a borderless grey box (`bg-surface`) for content.

## 2. Colour lives in aura, and nowhere else

- Large colour is an **aura tile** (`AuraTile`): a mesh gradient with grain, a small label and ↗ at the top,
  one white hairline drawing, and copy at the bottom.
- Small colour is an **aura chip** (`AuraChip`): a 44px gradient square with a white line icon, 1.3 stroke.
  It is the icon of every content card. Grey icon squares (`IconSquare`) are only for controls, such as the hero's rail.
- The problem section stays colourless on purpose: it shows the world before Nostavia.

## 3. Tones mean something

| Tone | Means |
| --- | --- |
| forest | NostaviaOS, and its apps for your customers |
| ember | Studio, custom builds; NostaviaOS apps for your care team |
| sun | Nostavia Labs, products for people; NostaviaOS packs (sun is also a reading tone in product views) |
| slate | Trust, safety and developers; NostaviaOS apps for developers |
| deep | The closing call to action |
| sun, honey, sage, mist | Readings in product views. Each NostaviaOS app category keeps its tone (`appGroups[].tone` in `src/content/human-os.ts`) |

The **spectrum** (`--spectrum`, `.spectrum`) runs through every tone at once. It is for brand moments only:
the footer wordmark and progress rails.

## 4. Honey marks the reading

Honey yellow (`#F2D27A`) appears only as points on drawings and data, and as short rules
(section labels, the active state). Never as a fill, and never as a dot in front of text.

## 5. One section head

Every section on every page opens with `SectionHead` (`src/components/page/PageKit.tsx`):
index and label over a honey rule, a `t-h2` title whose second half is grey (`*asterisks*`),
and on the right an intro with at most one button and one text link.
On the home page the numbers are counted in `HomePage.tsx`, so a hidden section never leaves a gap.

## 6. Type

Urbanist, light and tight. Sizes:
- the home hero headline is the largest type on the site;
- `t-display` / `t-h1` for inner page heroes only;
- `t-h2` for every section title;
- `t-h3` for card and list titles.

## 7. Shape and rhythm

- One radius for tiles, sheets and chips (`rounded-tile`, 8px); `rounded-panel` (14px) for large frames such as forms.
- Tiles and sheets sit 6px apart (`gap-1.5`), like a dashboard.
- Motion is calm: fades, one-time line draws, slow drift. Nothing races.

## 8. Proof without numbers

No business numbers and no named customers in copy. Credibility comes from the client logo strip
(always shown, every logo), the programmes we belong to, the clinical advisory board, regions served,
trust controls and real product views marked "Sample data".
