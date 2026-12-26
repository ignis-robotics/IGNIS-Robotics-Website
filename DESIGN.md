# Design

<!-- impeccable:design-schema 1 -->

```
direction: obsidian
who:       sponsors and prospective sponsors on desktop; students and parents on a phone
job:       show the team is credible, then get the reader to the prospectus or the inbox
surface:   reading page and document
limits:    brand mark stays on #0025FF; prospectus must print; no invented facts
```

Obsidian: near-black canvas, white type, 1px hairlines, pill actions, and rounded
panels. The team's blue lives only inside the crest tile and one 6px build-season dot.
Everything else is monochrome. The page still reads as a document about a build team,
not a product landing page.

## Palette

| Token | Value | Use |
|---|---|---|
| `--canvas` | `#08090a` | page background |
| `--panel` | `#0f1011` | hairlines panels, table wraps, facts |
| `--raised` | `#17181b` | active season cell, hovered controls |
| `--plate` | `#000000` | image wells and sponsor logo plates |
| `--text` | `#f7f8f8` | headings, primary copy (18.7:1 on canvas) |
| `--muted` | `#8a8f98` | body copy, metadata (6.1:1 on canvas, 5.9:1 on panel) |
| `--faint` | `#62666d` | non-essential marks only: dashes, window tag |
| `--line` | `rgba(255,255,255,.08)` | default hairline |
| `--line-strong` | `rgba(255,255,255,.14)` | panel edges, table headers |
| `--line-hard` | `rgba(255,255,255,.22)` | highlighted panel borders |
| `--edge` | `#5f6267` | secondary pill border (~3:1 on canvas) |
| `--accent` | `#f7f8f8` | primary pill fill |
| `--accent-ink` | `#08090a` | text on primary pill |
| `--blue` | `#0025ff` | crest tile only |
| `--dot` | `#6d8bff` | the single 6px build-season dot |

No chromatic UI accent. Blue never appears as text, link, number, focus ring, or
border. The throwaway accent budget is one 6px status dot.

## Type

Three families in one Google Fonts request.

- **Inter Tight** 600 for display headings and stat values. Tracking tightens with
  size: `-0.035em` on h2, `-0.04em` on h1, hero, page heads, and stat values.
- **Inter** 400/500/600 for body, labels, and controls. Body is `1rem/1.55`,
  measure caps at 64ch. Paragraphs use `text-wrap: pretty`; headings `balance`.
- **JetBrains Mono** 400/500 for tiny labels only: dates, team numbers, table
  headers, field labels, window chrome. Never for prose.

Scale: hero h1 `clamp(2.5rem, 5.2vw, 4.5rem)`, page h1 `clamp(2.5rem, 5.6vw, 4.5rem)`,
h2 `clamp(1.75rem, 3.1vw, 2.75rem)`, body 16px, mono labels 10 to 11px uppercase with
`.09em` tracking. Sentence case for all headings. Numbers that compare use
`font-variant-numeric: tabular-nums`.

## Shape and space

- Pill actions at `999px`; panels at 14px; inner elements at 10px; logo tile at 9px.
- Panels are 1px hairlines on `--panel` or `--plate`. No coloured gradients, no
  glass, no backdrop blur, no heavy shadows. The hero window keeps a faint inset top
  highlight and a soft dark ambient.
- One white radial glow sits behind the hero window only. No other section glows.
- Content sits on a 1240px column with `clamp(1.25rem, 4.5vw, 3.5rem)` gutters.
  Sections are separated by a 1px hairline inset to the content column and
  `clamp(3.5rem, 6.5vw, 6rem)` of vertical padding.
- Space is the grouping tool first. Panels wrap lists and tables only when the border
  makes the data easier to scan.

## Components

- **Pill action** (`.action`) — the only button primitive. `<a>`, `<Link>`, and
  `<button>` share one style. Primary is white fill with dark ink; secondary is
  `--panel` with a visible border. Minimum height 44px. Stacked groups use
  `.actions--stack`; rows wrap with 12px gaps. Hover shifts background or border,
  press scales to 0.97, arrow translates 2px.
- **Hero window** (`.hero-figure`) — the CAD render inside a rounded app frame: three
  outlined dots and a mono label in the top bar, image on a black well, mono caption
  bar below. Soft white glow behind the frame.
- **Figure** (`.split-media`, `.plate`) — image in a 14px panel with a hairline and a
  mono caption below. Captions name the image.
- **Season track** (`.season-track`) — one panel with four divided columns. The build
  season cell is raised and carries the 6px blue dot.
- **Facts panel** (`.facts`, `.fact`) — definition list inside a rounded panel, two
  columns per row, hairline dividers.
- **Document** (`.doc-*`) — the prospectus: cover, four-field meta strip, numbered
  sections, panel-wrapped tables, stats panel, logo band, steps panel, and a title
  block carrying team, fiscal sponsor, EIN, and season.
- **Sponsor tiers** (`.tiers`, `.tier`) — one rounded panel per tier. The tier name
  sits in the left column; logos sit on a black plate sized by per-logo `--logo-h`
  times per-tier `--logo-scale` (Title 2.3×, Core 1.3×, Gold 1.1×, Supporter 0.72×),
  with row padding falling along the same ladder. The Title panel has a stronger
  border and near-black `#111214` fill.

## Motion

120 to 180ms, opacity and a 2px rise. The hero headline, lede, actions, and window
rise in once on load, staggered by 40ms. Hover and press transitions run at 100 to
120ms on colour, border, transform, and opacity only. No bounce, no parallax, no
clip-path sweep. Under `prefers-reduced-motion`, hero animations are removed and
transitions collapse to near-zero while every state change stays visible.

## Print

`@media print` flips the prospectus to ink on paper: hides the masthead, colophon,
and `.no-print` action rows; strips panel backgrounds, radii, and shadows; sets
tables to full width. The logo band and each sponsor tier's logo field stay dark
because every sponsor logo is white. The title block stays together on the last
page.

## Do not regress

- Do not add a second chromatic accent or use blue as text, link, number, or focus
  ring. The crest tile and the one 6px dot are the whole budget.
- Do not add gradients, glow, or glass to another section.
- Do not put a mono uppercase label above a heading. Mono labels sit beside or under
  content, never as an eyebrow.
- Do not flatten the sponsor tier ladder. Rank is carried by logo size, type size,
  and row padding together.
- Do not set display type in all caps or below `-0.04em` tracking.
- Do not remove the print styles or the dark print plates behind white logos.
- Do not drop focus rings, reduce pill hit targets below 44px, or remove the
  reduced-motion override.
