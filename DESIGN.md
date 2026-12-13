# Design

<!-- impeccable:design-schema 1 -->

Near-black monochrome with one electric blue. The page is a document about a build
team, not a product landing page. Structure comes from hairlines and type scale, never
from containers.

## Palette

| Token | Value | Use |
|---|---|---|
| `--void` | `#060606` | page background |
| `--plate` | `#000000` | logo fields, render viewport |
| `--plate-2` | `#0e0e0e` | one raised row (the team-supporter row) |
| `--text` | `#f4f3f1` | headings, primary copy (18:1) |
| `--text-2` | `#a5a3a0` | body copy (8:1) |
| `--text-3` | `#87857f` | mono metadata, captions (5.4:1) |
| `--rule` | `rgba(244,243,241,.13)` | default hairline |
| `--rule-hard` | `rgba(244,243,241,.28)` | top of a group, table headers |
| `--signal` | `#0025ff` | the team's blue. Fills only — never text on dark (2.6:1) |
| `--signal-lit` | `#6d8bff` | blue as text: links, numbers, focus (6.5:1) |

Blue means one thing: this is live, active, or the number that matters. It appears in
the logo chip, the active nav underline, inline links, the focus ring, the email
underline, the build-season marker, the stat values, the document section numbers, and
the featured sponsorship tier. Nothing else is coloured.

## Type

Two families, both from Google Fonts, loaded in one request.

- **Archivo**, variable, `wght 400–800`, `wdth 100–125`. Body at `wdth 100`; headings at
  `wdth 112` via `font-variation-settings`. One family, two voices.
- **IBM Plex Mono** for data only: dates, team numbers, money, table headers, document
  field labels. Never for prose.

Scale: h1 `clamp(2.5rem, 6.4vw, 5.5rem)` on page heads, `clamp(2.4rem, 4.7vw, 4.25rem)`
in the home hero, h2 `clamp(1.5rem, 2.6vw, 2.75rem)`, body `1.0625rem/1.55`. Display
tracking stops at `-0.04em`. Body measure caps at 64ch.

Sentence case everywhere except mono metadata. No all-caps display headings.

## Structure

- No cards. No rounded corners (radius is 0 across the system). No box shadows.
  No glass or backdrop blur.
- Sections are separated by a 1px rule at the content width and `--band`
  (`clamp(3rem, 6vw, 5.5rem)`) of vertical padding.
- Content sits on a single 1360px column with `clamp(1.25rem, 4.5vw, 4rem)` gutters.
  Nothing is centred inside its own box.
- No kicker or eyebrow above a heading, anywhere. Document section numbers sit inline
  with the heading text, not above it.

## Components

- **Action row** (`.action`) — the only action primitive. Full-width text label, arrow
  at the right, hairline underneath, padding-left shift on hover. Rendered as `<a>`,
  `<Link>`, or `<button>`; all three share the style, so a print button is not a
  foreign object.
- **Figure** (`.hero-figure`, `.split-media`, `.plate`) — image with a hairline border
  and a mono caption underneath. Captions state what the image is, not what it means.
- **Season track** — four columns of month / phase / one sentence, separated by
  vertical hairlines. The build-season column's top rule is blue.
- **Facts list** (`.facts`, `.fact`) — definition list laid out as a two-column table
  with hairlines. Used for curriculum, funding, and competition facts.
- **Document** (`.doc-*`) — the prospectus: cover, four-field meta strip, numbered
  sections, tables, and a title block at the end carrying team, fiscal sponsor, EIN,
  and season.
- **Logo field** (`.tier`) — one black plate per tier. The tier name sits in a left
  column; logos are sized by a per-logo `--logo-h` times a per-tier `--logo-scale`
  (Title 2.3×, Core 1.3×, Gold 1.1×, Supporter 0.72×) so the ladder reads before any logo
  is examined. The Title plate carries the 2px blue rule the build-season column uses.

## Motion

One authored moment per page: the home hero reveals the CAD render with a `clip-path`
sweep and raises the headline 14px on load, staggered by 100ms. Everything else is a
hover transition on transform or border colour. All of it collapses under
`prefers-reduced-motion`.

## Print

`@media print` flips the prospectus to ink on paper, hides the masthead, colophon, and
action rows, and forces the logo band and each sponsor tier's logo field to stay dark
because every sponsor logo is white. Keep the title block on the last page.

## Do not regress

- Do not add a card, a rounded corner, or a shadow to solve a grouping problem.
- Do not put a mono uppercase label above a heading.
- Do not use `#0025ff` for text on the dark background.
- Do not add a second accent hue. Tier levels are not a colour scale.
- Do not flatten the sponsor tier ladder. Rank is carried by logo size, type size, and
  row padding together; changing one without the others breaks the read.
- Do not set display type in all caps or below `-0.04em` tracking.
