# Changelog

All notable changes to `@kinra/web` are documented here. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versioning follows
the pre-1.0 discipline in [`docs/releasing.md`](docs/releasing.md). See
[`STATUS.md`](STATUS.md) for current release and adoption state.

## [Unreleased]

### Added

- [Motion words on trial](docs/motion-candidates.md), a page for a word one
  product needs and the standard lacks. Its first is `carry`: one thing, seen
  in two places, goes from the first to the second. It has no token and is not
  a term until a second product needs it.

## [0.10.0] - 2026-12-12

### Changed

- Adopt Kinra Type `v0.3.0` across all five font files. The update adds
  47 characters per style, opens the heavy ellipsis dots and extends Sans
  and Serif kerning. Font URLs and family names stay the same. Check line
  breaks in dense controls and narrow columns.

- Promote the labelled corner action to stable registry source after review
  of Space and Relay. Mirrored keys share the frame's edge, retain the inner
  bend on square surfaces and keep both ends together under long labels.
  [Adoption notes](docs/adoption.md#labelled-corner-actions) cover earlier
  copies.
- Update the candidate composer key with mirrored inner and outer curves,
  quieter hover and press feedback and a glyph kick only on send. Copy its
  markup, styles and script together.

## [0.9.3] - 2026-12-03

Fixes where Kin's motion skill for products looks for the standard.

### Fixed

- Kin's motion skill for products finds the standard in the folder that
  depends on `@kinra/web`, such as `frontend/`, rather than only at the
  project's root, where it told Kin to stop. Kinra Lab's adoption found it.

## [0.9.2] - 2026-12-03

Gives Kin the motion standard in a product: a skill that ships with the
package and that a product links into its own `.kin-go/skills/`.

### Added

- `skills/kinra-motion`, a skill for Kin that routes a product's motion work
  through `docs/motion.md` at the pinned version and checks it with
  `kinra-check-motion` and the product's copy of the guard. A product links it
  into its `.kin-go/skills/`, as the
  [adoption guide](docs/adoption.md#give-kin-the-motion-skill) describes. A
  unit test keeps it, and Design's own workspace skill, citing only sections
  and files that exist.

### Changed

- `docs/brand.md` admits a second reviewed cell rendering of the K: Kinra
  Observatory's desk display may place it at eleven pixel rows, derived from
  the canonical path, beside the live product name. No asset, token or class
  changes.

## [0.9.1] - 2026-11-20

Fixes the shared heads' descriptions, which Kinra Space's adoption of 0.9.0
found standing beside short section titles on a wide page.

### Fixed

- A page or section head's description always stands on its own line beneath
  the title. Its prose measure kept it narrow enough to fit beside a short
  title in a wide head.

## [0.9.0] - 2026-11-20

Motion is named by what moves: a
control, a layer, content, the place or work in flight. "Settle" had come to
mean three things in three products; now every motion word has one meaning,
its mechanics, examples and counterexamples, and checks that hold products to
it. Existing motion tokens keep their values. Graphite's tones now stand a
full step apart, so a plane holds its edge with no line, in a lit room as in a
dark one. For what changes per product, see
[moving to 0.9](docs/adoption.md#moving-to-09-motion-by-what-moves).

### Added

- [`docs/motion.md`](docs/motion.md), the motion standard: seventeen terms in
  five families, each with its mechanics, still form, examples,
  counterexamples and the words it replaces; thirteen rules a reviewer or a
  test can check; signatures; corrections; and retired words.
- A token pair for every term: `--kin-duration-<term>` and
  `--kin-motion-<term>` for control, surface, bloom, morph, layer, popover,
  exit, settle, draw, appear, navigate, trace, sweep, pulse, pass and close,
  and `--kin-duration-stagger`.
- Motion registers: `data-kin-motion="productive"` (the default) or
  `"expressive"` on the document or any subtree sets how content and place
  move. With less motion, content and place are 0ms.
- `kin-fade`, `kin-appear` and `kin-draw`, shared arrivals that run from a
  hidden state only, with `--kin-appear-from` and `--kin-appear-scale`.
- `@kinra/web/motion`, a framework-free reader: `motion(term, element)`,
  `period()`, `stagger()`, `bezier()`, `easing()`, `reduced()` and
  `onReduced()`, read from the element a script moves.
- `kinra-check-motion`, a command that checks a product's CSS and component
  styles against the terms, with `signature:` reasons for timing that belongs
  to the thing itself and a `--strict` mode.
- The candidate [entries pattern](registry/patterns/entries/README.md):
  Observatory's first-sight entries, held until their instrument is seen.
- `tests/browser/motion-guard.spec.js`, a guard for running pages that a
  product reads and adapts.
- `/motion/` in the reference catalog: every term in both registers, the
  curves, real view transitions for navigate, signatures, two context
  specimens and eleven corrections rebuilt from their commits, each measured
  against its rule; and `/motion/calibrate/`, which compares a token with a
  proposed value.
- `scripts/public-tokens.json`: the contract check now fails when a public
  token disappears or appears unlisted.
- The catalog's `/tones/` page: why graphite's steps widened, the ladders
  weighed, every place two tones meet measured before and after, and an
  explorer for the next calibration. `tests/unit/tones.test.js` holds
  `tokens.css` to the ladder in [`docs/catalog.md`](docs/catalog.md#tones).

### Changed

- Graphite's tones stand one step apart, 0.045 in OKLCH lightness, about 5
  L*. They stood about 0.026 apart, and a lit room's veil of light took a
  third of that, so a plane needed a line to hold its edge. The page rose to
  give ground-deep a step below it. On graphite, `--kin-color-ground` moves
  from `#101114` to `#141518`, `--kin-color-ground-deep` from `#0c0d10` to
  `#0b0c0f`, `--kin-color-surface` from `#14171d` to `#1d2026`,
  `--kin-color-surface-raised` from `#1a1d23` to `#282b31`,
  `--kin-color-rule` from `#2a2e36` to `#343840` and `--kin-color-rule-strong`
  from `#3a3f49` to `#444953`. `--kin-color-text-muted` (`#8c9099` to
  `#9b9fa8`) and `--kin-color-control-edge` (`#626975` to `#6d7480`) rise so
  they keep 4.5:1 and 3:1 on the lightest tone. `--kin-surface-card` takes 5.4%
  of the text colour (from 3.5%), and `--kin-surface-well` 26.6% black (from
  22%) and `--kin-surface-well-hover` 34.6% (from 30%). Paper, the hover
  tones and `--kin-color-text-inverse` keep their values.

- Layers leave the way they came, faster. Dialogs, drawers and popovers exit
  at 180ms on the in curve, half their arrival distance, where the browser
  transitions `overlay`; elsewhere, and with less motion, they close at once.
  The shell's drawer closes at the same speed. Arrival keyframes run from a
  hidden state only.
- Controls that changed tone over 120ms on `ease` answer on the control term,
  120ms on standard. A switch's track and thumb and a disclosure's arrow
  answer at 120ms on standard, from 180ms; the thumb's curve was out.
- An indeterminate progress bar sweeps once every 1.6s, from 1.4s; a
  determinate fill follows its work at 180ms, from 320ms. Backdrops fade on
  out, from `ease`.
- Design's loops, toasts and tips take their terms, at their values: the
  spinner on pass, the skeleton on sweep, the running status and live log on
  pulse, the toast on layer and exit, and a tip on popover. A tip now leaves
  as it came, on exit, where the browser transitions `overlay`.
- Components read each term's pair, paired at the root and at every
  `data-kin-motion` boundary, so a scale token such as `--kin-duration-fast`
  overridden on a subtree no longer reaches them; set the term on an element
  that carries `data-kin-motion` instead.
- The live edge names its terms, and marks its band, breath, reconnecting
  blink and gathers as signatures; nothing about it moves differently.
- The candidate corner key keeps its own timings in one `SIGNATURE` object,
  reads its terms from the tokens on the key, and measures again when the
  reduced-motion preference changes.
- The Svelte `Shell`'s `settle()` is `navigated()`.
- The principles amend "Motion has a cause"; composing adds motion as a fourth
  axis.

### Deprecated

- `--kin-duration-retract`, `--kin-duration-lift`, `--kin-duration-fold` and
  `--kin-ease-lift` keep their values: leaving is exit, and a control changing
  meaning is morph.
- `Shell.settle()` still works; call `navigated()`.

## [0.8.0] - 2026-11-20

A line along an edge is work in flight, a bar is a still block's tone, and
the square marks state. The page head, section head and row with actions that
Kinra Space and Kinra Relay each built are shared, spacing has roles and a
check, and an optional Svelte layer writes the markup and carries the
behaviour. For changes to notices, toasts, switches and list rows, see
[shared structure](docs/adoption.md#moving-to-08-shared-structure-and-the-svelte-layer)
and [edges by meaning](docs/adoption.md#moving-to-08-edges-by-meaning).
This release includes all five fonts from Kinra Type `v0.2.1`, its latest tag.

### Added

- `--kin-tone-bar-width` (3px), the width of the bar that carries a still
  block's tone.
- `page.css`: `.kin-page`, `.kin-page-head`, `.kin-section` and
  `.kin-section-head`, the one version of the heads Space and Relay each
  built.
- Row parts of `.kin-list`: a main control (`__main`) beside the trail, both
  lighting the row; `__after`; item `data-tone`; list `data-rules` and
  `data-trail="reveal"`.
- Spacing roles: `--kin-gap-tight`, `-inline`, `-stack`, `-surface`, `-head`
  and `-section`, `--kin-row-pad-block` and `-inline`, `--kin-surface-pad`,
  `--kin-page-inset` and `--kin-page-max`.
- `kinra-check-spacing`, a command that checks a product's CSS and component
  styles against the spacing scale and radii it reads from the tokens, with
  `off-scale:` reasons for deliberate exceptions and a `--strict` mode.
- `.kin-icon`, `.kin-loading` and `.kin-dialog__fields`; a card title may be a
  button that opens the card.
- `@kinra/web/svelte`, an optional Svelte 5 layer: `Shell` and `ShellItem`
  with the shell's whole behaviour list; `Page`, `PageHead`, `Section`,
  `SectionHead`, `List`, `Row`, `Card`, `Empty`, `Loading` and `Skeleton`;
  `Dialog`, `Drawer`, `confirm()` with `ConfirmHost`, `toast()` with
  `Toaster`, and `Notice`; `Button`, `IconButton`, `Badge`, `Chip`, `Status`,
  `Spinner`, `Icon`, `Field`, `Input`, `Select`, `Textarea`, `Check`,
  `Radio`, `Switch`, `Segmented` and `Disclosure`; `Menu` and `ContextMenu`
  with the platform's menu keyboard, disabled reasons and done confirmations,
  the `tip()` attachment and the `place()` helper. Svelte is an optional
  peer.
- Menu parts `.kin-menu__text`, `__reason` and `__check`; a popover
  `.kin-tooltip` arrives from its target's side (`data-side`).

### Changed

- Notices and toasts draw their tone as a bar set in from their start and
  clear of their corners, in place of a line round both leading corners. That
  line was the live edge's shape, which means work in flight, and Kinra
  Relay's polish pass found it reading as a bracket. Forced colours keep the
  bar in Highlight.
- A switch's track takes the control radius (6px) and its thumb nests at 2px.
  The square is kept for marking state; badges and avatars keep 2px corners.
- The live edge registry pattern is stable. Kinra Relay's copy for readings in
  flight joins Kinra Space's sessions, and both keep the candidate's contract.
- The principles, catalog and composing guide say which shape means what; the
  adoption map adds Kinra Thread.
- List rows take the row roles: 8px above and below and 12px at their ends
  (16px in a bounded list), where they took 12px and 8px.
- Cards and notices take their inset from `--kin-surface-pad`; a compact
  card's footer now matches its other parts at 16px.
- Paragraphs inside a notice, empty-state or toast body keep their rhythm
  without margins at the body's edges.
- A menu shortcut reads left to right in either direction, `⌘C` and never
  `C⌘`, and still stands at the item's end right to left.
- The toast region stays in the page as a polite live region, and a toast
  takes no live role of its own: a live element inserted with its words
  already in it is often not read.
- Design's own optical values off the spacing scale each carry an
  `off-scale:` reason, and Design passes its own spacing check.
- `/applications/` writes the shared heads in place of its reference-only
  ones, and the catalog's `/svelte/` pages render the layer.

### Fixed

- The release check selects unit-test files with a glob supported by the
  pinned Node 26 test runner.

## [0.7.1] - 2026-11-14

Refines the existing font assets from Kinra Type 0.2.1. Font names, exported
paths, CSS roles, vertical metrics and coverage stay the same. Sans sample
words average 4.0% narrower, so consumers should check line wrapping.

### Fixed

- The ampersand has a broader upper eye, a cleaner crossing and a longer
  rising arm in all five font styles.
- Kinra Sans upright and italic fit the space beside rounds, diagonals and
  open sides, including accented letters and joined Ĳ/ĳ. Kerning exceptions
  keep ogoneks, slash overhangs and narrow accents clear at heavy weights.
  The word space and tabular figure widths are retained.
- All five font files and `OFL.txt` come from Kinra Type `v0.2.1`; exact
  provenance and file hashes are recorded in `assets/fonts/VENDORED.md`.

- Update the reference site's Astro development dependency from 7.3.5 to
  7.4.12 and refresh affected transitive dependencies, clearing the release
  audit's Astro, fast-uri, undici, Vite and Zod advisories. These development
  tools are excluded from the distributed styles/assets package.
- The shell's contract covers the moment below the breakpoint before
  `data-drawer` arrives. The attribute comes from the product's script, after
  the first paint and after any layout a resize reads before the breakpoint's
  change; until then the sidebar stood beside the page as a column and left
  the page a sliver, and in Kinra Space WebKit kept the heights laid out
  there. The catalog's Layout step and the adoption guide now ask each
  product's stylesheet for the query its `matchMedia` reads, putting a sidebar
  not yet a drawer where a closed drawer waits: fixed past the inline start,
  not hidden, so focus inside it stays for the breakpoint's handler to move.
  The reference demo does so, with a check in both engines; `shell.css` is
  unchanged.
- The brand standard gives the lockup's proportions to a surface that cannot
  use the CSS, as fractions of the K: the name at 0.68, at the heading weight
  and −0.01 em, its capitals half the K; the hairline 0.82 tall; and 0.55 on
  each side of it. It said only "the name … at that text size", which Kinra
  TV's tvOS lockup read as the K's size, setting "TV" as tall as the K.
  `canvas.css` is unchanged.

## [0.7.0] - 2026-10-12

The application shell that Kinra Space, Kinra Home and Kinra Relay each
built, shared as a stable stylesheet. The shell is additive: no existing
class, token, recipe default or registry status changes for it. Three fixes
reach every consumer: reduced motion removes transitions rather than
shortening them, a toolbar's fields stand level with its buttons under a
finger, and drawers keep to the line right to left.

### Added

- `@kinra/web/styles/shell.css`, also in the complete stylesheet: `.kin-shell`
  with `__backdrop`, `__sidebar`, `__head`, `__home`, `__pages`, `__marks`,
  `__foot`, `__item`, `__glyph`, `__badge`, `__label`, `__tip`, `__column`,
  `__panel`, `__bar`, `__fold`, `__menu`, `__crumbs`, `__end` and `__page`.
  The product sets `data-folded`, `data-drawer="closed|open"`,
  `data-scroll="document"`, `data-labels="drawer"` and `data-resizing` on the
  shell, `data-scrolled` on the bar, `data-tip="hidden"` on an item whose tip
  Escape put away, and `inert` on whichever side stands behind; the drawer's
  breakpoint is the product's own. Relay's adoption lessons are part of it: a
  closed drawer is hidden as well as inert, tips step aside while their
  control's popover is open, the open fold draws no pressed fill, and forced
  colours draw the panel, the open drawer, a scrolled bar and the current
  item. Beside the page Escape puts a showing tip away; the panel isolates
  what the page raises, so tips and the drawer stay above it; a window under
  28rem tall scrolls the sidebar to its foot, unless it is a folded rail under
  a pointer that hovers; the drawer is as tall as the shell; and in document
  scroll the bar's controls never move the reader. It mirrors right to left
  and honours safe areas and reduced motion.
- Shell tokens: `--kin-shell-rail`, `--kin-shell-rail-labelled`,
  `--kin-shell-column`, `--kin-shell-bar`, `--kin-shell-inset`,
  `--kin-shell-height`, `--kin-shell-drawer-column`, `--kin-shell-drawer-max`,
  `--kin-shell-shelf`, `--kin-shell-panel`, `--kin-shell-flush` and the
  flow-relative `--kin-shell-safe-top|bottom|start|end`. The optional
  `--kin-shell-current` sets the open item's tone.
- The `kinra.shell` cascade layer, after `kinra.components` in the order
  `base.css` declares.
- The shell's behaviour contract in `docs/catalog.md`, and `/shell/` in the
  reference catalog: every state on both grounds and right to left, framed
  from a full-screen demo that runs a framework-free reference of the
  behaviour. The reference is catalog source, not an export.
- Chromium and WebKit checks for the fold and its chord, tips, the drawer's
  focus, inertness, Escape and backdrop, the scrolled hairline, 320px in both
  directions and scroll models, both grounds, reduced motion, forced colours
  and touch targets.

### Changed

- `docs/adoption.md` maps each consumer's shell classes to the shared ones,
  records Space and Home on 0.6.0 and adds Relay to the adoption map.
  `docs/composing.md` and `docs/principles.md` say when the shell is used and
  why it is shared.

### Fixed

- Under reduced motion `base.css` removes transitions rather than shortening
  them to 0.01ms. A shortened transition held every property's old value for a
  frame, on every element, so focus sent into a panel just shown found it
  still hidden. A change now lands in the frame that makes it. `transitionend`
  no longer fires under reduced motion; an animation a component keeps, such
  as a toast's exit, still ends with its event.
- On touch screens, a toolbar's fields and selects take the same 44px hit
  target as its buttons, so a filter row no longer mixes heights.
- Right to left, a drawer stands at the line's end (or its start, with
  `data-side="start"`) and arrives from that edge, matching the corners and
  edge it already drew; a dialog's close reaches into the header's end corner.
  Both were placed by physical left and right.
- `npm run dev` starts the catalog from its own directory. Astro 7 starts the
  dev server in the background when an agent runs it and passed the relative
  `--root` on from inside that root, so every page answered 404.

## [0.6.0] - 2026-10-11

Application UI, headings and display default to sans. This visual compatibility
change requires deliberate consumer adoption; 0.5.1 does not contain it.

### Changed

- **Visual compatibility:** the application recipe selects Kinra Sans for UI,
  headings and display, including ordinary text in bounded regions. Sizes,
  weights, code and other recipes' defaults are unchanged. The voice axis still
  affects headings/display only. An explicit mono-application override and
  consumer checks are documented in `docs/adoption.md`. This requires a minor
  release, not a patch; no consumer pin changes here.
- The complete CSS entry point loads recipes last so native CSS imports cannot
  reapply root token defaults over a recipe on `html`.

### Added

- Two reference-only application compositions at `/applications/`: a
  top-navigation collection and a navigation region beside a review surface,
  sharing page/section heads. Sample loading, empty and error states reuse
  shared components; no registry candidate or stable shell is introduced.
- Chromium and WebKit browser checks in `npm run verify` for typography scope,
  the mono override and application examples. Development setup now includes
  `npx playwright install chromium webkit`; package consumers need no browser.

### Fixed

- Update only transitive development dependency `source-map-js` from 1.2.1 to
  1.2.2 within its existing parent ranges, resolving indexed source-map denial
  of service (GHSA-68fv-2mgg-jv7q). The vulnerable version was already in the
  0.5.1 lockfile; no runtime dependency or broad tooling upgrade is introduced.
- Adoption guidance identifies Space's 0.5.1 and Home's 0.5.0 pins, separates
  font-release migration notes, explains local CSS override boundaries and
  labels the refresh plan's shell geometry as historical.

## [0.5.1] - 2026-10-10

Kinra Mono draws box drawing, block elements and braille, from Kinra Type
0.2.0. Nothing else changes for consumers.

### Fixed

- Kinra Mono draws box drawing, block elements and braille (U+2500–259F and
  U+2800–28FF), from Kinra Type 0.2.0. Borders, progress bars and spinners in
  the mono voice fill its cells and join their neighbours, where they came
  from a fallback face that did not line up. Kinra Sans and Kinra Serif leave
  these characters out; text in those voices still falls back for them. Every
  font file in `assets/fonts/` now comes from Kinra Type 0.2.0; the outlines
  of Kinra Sans and Kinra Serif are unchanged.

## [0.5.0] - 2026-10-10

Adds Kinra Sans and Kinra Serif, the other two faces of Kinra Type, as the sans
and serif voices. Nothing is removed; consumers keep Inter and the system serif
until they upgrade.

### Added

- `Kinra Sans` and `Kinra Serif`, the other two faces of Kinra Type 0.1.0:
  variable fonts for weights 300 to 800, each with a drawn italic, under SIL
  OFL 1.1, at `assets/fonts/KinraSans[wght].woff2`,
  `KinraSans-Italic[wght].woff2`, `KinraSerif[wght].woff2` and
  `KinraSerif-Italic[wght].woff2` beside the shared `OFL.txt`.
  `src/styles/tokens.css` declares them under the family names `Kinra Sans`
  and `Kinra Serif`.

### Changed

- `--kin-font-sans` names Kinra Sans first and `--kin-font-serif` names
  Kinra Serif first, so prose, `data-kin-voice="sans"` and the editorial
  display draw them where the fonts load. The previous stacks remain their
  fallback. Consumers pinned to an earlier release keep Inter and the system
  serif until they upgrade.

## [0.4.0] - 2026-10-10

Adds Kinra Mono, the first face of Kinra Type, as the monospace voice. Nothing
is removed; consumers keep their system monospace until they upgrade.

### Added

- `Kinra Mono`, the first face of Kinra Type 0.1.0: a variable monospace font
  for weights 300 to 800 under SIL OFL 1.1, at
  `assets/fonts/KinraMono[wght].woff2` with its `OFL.txt`. `src/styles/tokens.css`
  declares it under the family name `Kinra Mono`.
- `.kin-grid[data-rules="between"]` draws the hairline only between cells, at
  any count of columns, with no frame round them; `data-flush` sets the outer
  cells' content on the text's own edge, and `--kin-grid-cell-pad` sets the
  cells' padding across (Kinra Space's Your machine, which redrew the frame
  away by hand).

### Changed

- `--kin-font-mono` names Kinra Mono first, so every monospace role draws it
  where the font loads, and the system stacks remain its fallback. Consumers
  pinned to `v0.3.0` keep their system mono until they upgrade.
- A selected list item or table row is a tint alone. The 2px edge each drew
  at its start contradicted the principle that a line is a signal (focus,
  work in flight, a drop target), never a choice (Kinra Space's third polish
  pass, which draws every choice as a tint).
- Tables, prose tables and a narrow key–value list align their text to the
  start of the line rather than the left, so right-to-left pages read from
  their own edge.
- A keyboard hint is never smaller than the smallest text: inside a caption its
  0.75em came to about 9px, and now it keeps `--kin-text-xs`.

### Fixed

- A closed disclosure inside an open one keeps its arrow pointing down; it
  took its parent's open arrow (Kinra Space's release history).

## [0.3.0] - 2026-10-05

**Breaking:** removed product wordmarks and the Facet mark; use the lockup
and Kinra Space’s appointed wordmark. Existing classes and role tokens remain,
but their defaults change. Read [the 0.3 migration notes](docs/adoption.md#moving-from-02-to-03)
before upgrading. This release keeps the existing font families.

### Added

- Code roles beside `--kin-color-code-string`: `--kin-color-code-keyword` for
  a language's own words and `--kin-color-code-name` for the names a file
  defines and calls, each with values of its own so a signal's retuning never
  recolours code (Kinra Space's 0082, whose editor numbers and colours a
  file's text).

### Changed

- The candidate corner action takes both ends of a footer. The way back
  (Cancel, Back, Decline) stands flush and quiet in the start corner, marked
  `data-corner="start"`, opposite the confirmation; a footer with nothing to
  confirm ends in its close, quiet; and each key grows toward its word so two
  keys always share the bottom edge. The principles and composing guide say
  so, and `/refresh/` shows it (Kinra Space's 0079).
- What floats has an edge of its own tone and a short shadow. A new
  `--kin-float-ring` is the hairline, dark on paper and light on graphite;
  `--kin-shadow-panel`, `-float`, `-overlay` and `-raised` are short, and black
  on graphite, in place of 48–70px blurs tinted the deepest ground, which
  banded on OLED screens and lightened pure black. Toasts and popovers draw the
  edge in their border, a dialog inside, a drawer on the side facing the page;
  tooltips have no shadow. Consumers pinned to an earlier commit are unaffected
  until they upgrade (Kinra Space's 0078).

### Fixed

- Update the reference-catalog tooling to patched Astro and transitive
  dependencies, resolving the seven dependency audit findings.
- The refresh catalog saves from its end corner and cancels from its start
  corner; both actions, the confirmation dialog, and live-edge examples
  remain interactive after the corner-action update.
- Bring back Space's second polish pass: compact controls share padding and
  retain touch targets; paragraphs follow their composition; notices and
  toasts carry the full rounded signal edge; disclosures follow text
  direction; dialog bodies keep one spacing rhythm and unclipped focus.
  Transparent toolbars stay flat in forced colours while their controls keep
  their own edges and focus; toned fields and layers retain their inward
  rest outline and yield to the keyboard's focus ring.

### Added

- Bring back Kinra Space's soft layer, well, quiet control, nested tone,
  radius, shadow, and causal motion roles. Add candidate corner action,
  corner key, and live edge source, including an optional framework-free
  motion module and static CSS faces. `/refresh/` demonstrates their states.
- Add `docs/refresh-plan.md`, the grammar and adoption plan for a refresh modelled on
  Kinra Space's corner key, with reference-only studies in `examples/studies/`
  that the package does not ship.
- Add `assets/wordmark-space.svg`, the Kinra wordmark continued by `.␣` on
  its own grid, as the one appointed product wordmark (Kinra Space, PP-0029).
  `docs/brand.md` records the exception; every other product keeps the
  lockup.
- Add the masthead treatment to `docs/brand.md`: where a surface introduces
  the product at rest, the K leads at the height of the text block beside
  it rather than at one line of interface text, with no hairline. The
  lockup remains the rule for chrome.
- Add a reference-only examples page with a filterable collection and
  inspectors, reading preferences with a live preview, and an interactive
  review checklist. Option cards remain a local experiment.
- Add control-edge, control-radius, and neutral hover roles.

- Resolve every colour role through `light-dark()` and add the paper scheme;
  `data-kin-scheme="light|dark|auto"` switches the ground for a document or
  any bounded subtree.
- Add the serif voice, the `--kin-font-display` role, and
  `data-kin-voice="serif|mono|sans"` for a bounded region.
- Add the `learning` surface recipe.
- Add `type.css` with display, title, headline, subhead, heading, quiet, lede,
  body, caption, label, mono, tabular, and truncate roles.
- Add `navigation.css` with tabs, breadcrumb, pagination, rail navigation,
  toolbar, and steps.
- Add `feedback.css` with progress, meter, spinner, skeleton, toast, keyboard
  hint, and tooltip.
- Add `overlays.css` with native dialog, drawer, popover, and menu treatment.
- Add `data.css` with figure, key-value list, log, code block, avatar, card,
  and list.
- Add chip, switch, range, segmented control, input group, fieldset, notice
  actions, table numeric alignment, selected rows, sticky headers, and the
  panel disclosure variant to `components.css`.
- Add ghost, danger, icon, compact, large, full-width, pressed, and grouped
  button treatments; sunken and plain surfaces; the corner mark on toned
  surfaces; and ledger, labeled, vertical, and brand rules to `canvas.css`.
- Add center, cover, switcher, reel, and bar compositions, fixed grid column
  counts, hairline grids, and region rules to `compositions.css`.
- Add brand gradient, signal tint and edge, layer, control height, measure,
  leading, and motion tokens.
- Add prose treatment for description lists, keyboard hints, marks,
  abbreviations, figures, and captions.
- Add `docs/composing.md`, a guide to choosing axes and elements for a page.
- Add navigation, feedback, data, and overlay pages and a scheme switch to the
  reference catalog.
- Extend the contract check to enforce the `kin-` namespace on every class,
  custom property, keyframe, and cascade layer in shipped styles.
- Add `docs/brand.md`, the settled naming and marking standard, and
  `.kin-lockup`: the K, a hairline, and the product name as text, worn by
  the reference catalog.
- Add framework-independent stack, cluster, grid, split, sidebar, and region
  compositions.
- Add shared badges, notices, form fields, controls, tables, empty states, and
  native disclosure treatment proven across operating surfaces.
- Add opt-in editorial, documentation, operations, and application surface
  recipes.
- Add a checked, source-owned registry with narrative intro, editorial
  feature, and operations region candidate patterns.
- Replace the single reference page with a responsive catalog for foundations,
  compositions, components, patterns, and surface recipes.
- Add the public contract catalog and registry adoption guidance.

### Changed

- Amend `docs/principles.md` for the corner key refresh: soft layers with
  exact marks, a line as a signal rather than a divider, the corner action
  wherever a surface has one primary action, what light means, and five motion
  verbs. The unreleased package now follows that grammar: soft cards and
  surfaces, wells instead of outlined fields, quieter controls, sentence-case
  labels, and signal edges on notices and toasts. Dialog chrome, facts, lists,
  and logs use space instead of dividing rules; tables retain their row rules.
  Migration guidance lives in `docs/adoption.md`.
- The brand standard's terminal clause now draws the K from the asset where
  the terminal offers an image protocol, instead of assuming it can never be
  drawn, and names block and ASCII approximations as redrawings that no
  consumer makes.

- Refine the paper ground and deepen its text roles for tinted selections;
  raise small type to 12/14px and align control corners and sizing.
- Align the catalog navigation, section spacing, specimen descriptions,
  and responsive layouts; link the overview to the working examples.
- Keep disabled button variants stable on hover, preserve select carets on
  focus, reserve caret space in compact selects, and make large figures and
  icon buttons respect their requested size.
- Keep keyboard focus visible inside scrolling tabs and menus, keep
  secondary actions usable within stretched links, and preserve static
  feedback when motion is reduced, including standalone CSS imports.
- Scope voice changes to headings and display type, and let prose follow
  the recipe's leading role.

- Make badges, status markers, avatars, and switch thumbs square, and lead
  the eyebrow with a square mark in sentence case, so the wordmark's block
  geometry is the system's single ornament.
- Bring display, title, and section type down to reading scale, open the
  tracking, and give the editorial recipe a serif display voice; see "Moving
  from 0.2 to the unreleased expansion" in
  [`docs/adoption.md`](docs/adoption.md).
- Open every reference catalog page with a plain title and one sentence
  instead of an eyebrow, statement, and lede, and remove the overview hero.
- Give the unmodified `.kin-button` a neutral lift and hover without an outline.
- Declare the cascade layer order explicitly in `base.css`.
- Promote the narrative intro's evidence list to the shared `.kin-kv` and let
  registry patterns use shared type roles.
- Amend the abstraction principle: generic control vocabulary is shared early
  with two-consumer evidence, because a narrow vocabulary produces sameness.
- Broaden the repository boundary from small public surfaces to Kinra web
  products while preserving consumer ownership of routes, copy, workflows,
  and product-specific composition.
- Reserve numbering for real sequence, progression, reference, or identity
  rather than default section decoration.
- Integrate form-control focus outlines with the control edge so focus remains
  explicit without rendering a second disconnected border.

### Removed

- Remove the facet, flow, learn, outpost, paddock, scope, and spaces
  wordmarks and the Facet mark from `assets/`. Products are marked with the
  lockup; grid letterforms and the gradient are reserved for the K and the
  Kinra wordmark.

## [0.2.0] - 2026-08-16

### Changed

- Consolidate `.kin-canvas`, `.kin-frame`, `.kin-surface`, and `.kin-prose`
  toward the flatter treatment independently proven by Kinra Site and Depot.
  Full migration notes live in the "Moving from 0.1 to 0.2" section of
  [`docs/adoption.md`](docs/adoption.md).
- Add product wordmarks and the facet mark to `assets/`.

## [0.1.0] - 2026-07-28

Initial consumer contract release: role-named tokens, base/canvas/prose
styles, canonical brand assets, and the release and adoption contract
documented in `docs/adoption.md` and `docs/releasing.md`.

[Unreleased]: https://github.com/kinra-ai/kinra-design/compare/v0.10.0...main
[0.10.0]: https://github.com/kinra-ai/kinra-design/compare/v0.9.3...v0.10.0
[0.9.3]: https://github.com/kinra-ai/kinra-design/compare/v0.9.2...v0.9.3
[0.9.2]: https://github.com/kinra-ai/kinra-design/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/kinra-ai/kinra-design/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/kinra-ai/kinra-design/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/kinra-ai/kinra-design/compare/v0.7.1...v0.8.0
[0.7.1]: https://github.com/kinra-ai/kinra-design/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/kinra-ai/kinra-design/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/kinra-ai/kinra-design/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/kinra-ai/kinra-design/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/kinra-ai/kinra-design/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/kinra-ai/kinra-design/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/kinra-ai/kinra-design/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/kinra-ai/kinra-design/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/kinra-ai/kinra-design/releases/tag/v0.1.0
