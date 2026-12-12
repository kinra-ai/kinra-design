# Public design catalog

The package separates durable responsibilities from copy-owned composition.
Every public custom property and class uses the `kin-` namespace. All CSS
entry points are framework-independent and safe to bundle at build time.

The rendered reference catalog demonstrates the current contract:

```bash
npm run dev
```

## Entry points

| Entry point                          | Provides                                                  |
| ------------------------------------ | --------------------------------------------------------- |
| `@kinra/web/styles`                  | complete opinionated system                               |
| `@kinra/web/styles/tokens.css`       | custom properties and the scheme switch                   |
| `@kinra/web/styles/base.css`         | tokens, reset, layer order, and global defaults           |
| `@kinra/web/styles/canvas.css`       | quiet canvas, frame, surfaces, rules, buttons, and status |
| `@kinra/web/styles/type.css`         | typographic roles as classes                              |
| `@kinra/web/styles/compositions.css` | opt-in layout relationships                               |
| `@kinra/web/styles/components.css`   | controls, labels, notices, fields, tables, and states     |
| `@kinra/web/styles/navigation.css`   | tabs, breadcrumbs, pagination, rails, toolbars, and steps |
| `@kinra/web/styles/feedback.css`     | progress, meters, spinners, skeletons, toasts, and hints  |
| `@kinra/web/styles/overlays.css`     | dialogs, drawers, popovers, and menus                     |
| `@kinra/web/styles/data.css`         | figures, key-value lists, logs, code, avatars, cards      |
| `@kinra/web/styles/page.css`         | the page, its head, sections and section heads            |
| `@kinra/web/styles/recipes.css`      | opt-in surface, scheme, and voice role adjustments        |
| `@kinra/web/styles/prose.css`        | scoped long-form typography                               |
| `@kinra/web/styles/shell.css`        | the application shell: rail, column, panel, bar, drawer   |
| `@kinra/web/registry`                | source registry manifest                                  |
| `@kinra/web/svelte`                  | optional Svelte 5 components; see [svelte.md](svelte.md)  |

Every entry point imports `tokens.css` and can be used alone. `base.css`
declares the cascade layer order `kinra.reset, kinra.base, kinra.type,
kinra.compositions, kinra.components, kinra.shell, kinra.prose`; a consumer
that skips `base.css` receives layers in import order instead.

The package also installs one command, `kinra-check-spacing`, which checks a
product's CSS and component styles against the spacing scale and radii it
reads from these tokens ([composing](composing.md#space-by-role)).

## Foundations

Tokens cover semantic colour on two grounds, brand, signal tints and edges,
three typographic voices, a twelve-step spacing scale and the roles that name
its steps by job, causal motion, shape
and depth, named layers, controls, reading measures, shell measures, and
responsive region spacing. Consumers override roles rather than copying
values:

```css
.product-reader {
  --kin-font-prose: var(--kin-font-mono);
  --kin-measure-prose: 42rem;
}
```

Small UI text uses 12px and 14px roles at the default root size. Controls use
`--kin-control-radius` (6px), a switch's track included; badges and avatars
keep `--kin-radius-mark`.
Fields and segmented tracks use `--kin-surface-well` and `--kin-surface-well-hover`.
Quiet controls use `--kin-surface-lift` and `--kin-surface-lift-hover`; neutral
hover remains available as `--kin-surface-hover`. Lines remain for focus,
invalid fields, selected tabs, table rows, and explicit comparison grids.
`--kin-color-control-edge` remains available to consumers that need an edge.
Code views colour by role: `--kin-color-code-string` for strings,
`--kin-color-code-keyword` for the language's own words, and
`--kin-color-code-name` for the names a file defines and calls. Comments and
punctuation take `--kin-color-text-muted`, and everything else the text's own
tones; each role holds 4.5:1 on `--kin-color-ground-deep` and
`--kin-color-surface` in both schemes.
Compact buttons, list-row trailing actions, toast actions and toolbar controls
share 36px geometry, 12px type and 4px by 12px padding. Under a coarse pointer
they and menu rows keep the 44px `--kin-hit-target`; the application and
operations recipes raise their default controls to the same target. Touch text
inputs use at least 16px to avoid focus zoom. A consumer may keep product
chrome compact where its own interaction contract calls for it.

### Tones

Graphite separates planes by tone alone, so the step between two tones is all
that holds a plane's edge. Its tones stand one step apart, 0.045 in OKLCH
lightness, about 5 L*: `--kin-color-ground-deep` one step below the page,
`--kin-color-surface` one above it and `--kin-color-surface-raised` two. A
card stands one step over the plane beneath it and a well at least 0.8 of a
step below, so two planes that meet with no line are never less than 0.8 of a
step apart. Muted text holds 4.5:1 on the lightest tone, a row under the
pointer on a raised layer; the control edge holds 3:1 on a card and a raised
layer; and code's colours 4.5:1 on `--kin-color-ground-deep` and
`--kin-color-surface`. Paper keeps its own values. `tests/unit/tones.test.js`
holds `tokens.css` to this table and the table to these rules. The catalog's
`/tones/` page shows why the steps widened on 2026-11-20 and measures every
place two tones meet.

<!-- tones:graphite -->

| Token                        | Graphite  | OKLCH lightness |
| ---------------------------- | --------- | --------------- |
| `--kin-color-ground-deep`    | `#0b0c0f` | 0.155           |
| `--kin-color-ground`         | `#141518` | 0.196           |
| `--kin-color-surface`        | `#1d2026` | 0.243           |
| `--kin-color-surface-raised` | `#282b31` | 0.289           |
| `--kin-color-rule`           | `#343840` | 0.340           |
| `--kin-color-rule-strong`    | `#444953` | 0.405           |
| `--kin-color-control-edge`   | `#6d7480` | 0.557           |
| `--kin-color-text-muted`     | `#9b9fa8` | 0.702           |

| Layer                      | Graphite       | Steps from its plane |
| -------------------------- | -------------- | -------------------- |
| `--kin-surface-card`       | text at 5.4%   | +1.00 over a panel   |
| `--kin-surface-hover`      | text at 6%     | +0.97 over a card    |
| `--kin-surface-well`       | black at 26.6% | −0.85 under a panel  |
| `--kin-surface-well-hover` | black at 34.6% | −1.06 under a panel  |

<!-- /tones:graphite -->

### Layers

`--kin-radius-panel`, `--kin-radius-layer`, and `--kin-radius-row` step down
through a page (12px), its cards (8px), and their rows (6px).
`--kin-radius-sheet` is 16px for the free corners of a sheet.
`--kin-radius-mark` keeps marks at 2px; `--kin-edge-width` is the 2px line of
the [live edge](../registry/patterns/live-edge/README.md), kept for work in
flight. `--kin-tone-bar-width` (3px) is the bar that carries a still block's
tone: set `--kin-space-1` in from the block's start and `--kin-space-2` from
its top and bottom, with round ends, as notices and toasts draw it.
`--kin-tint-primary-hover` deepens a tinted confirmation under
the pointer. `--kin-backdrop` resolves on the root so an overlay's local depth
does not lighten the backdrop.
Cards and ordinary surfaces use `--kin-surface-card`; paper keeps a faint
`--kin-surface-card-ring` so a white card remains distinguishable from the
panel. Nested cards return to `--kin-surface-nested`, which consumers can
set to their page's tone. `--kin-surface-step` provides a quiet tonal step.
What floats has an edge: `--kin-float-ring` is its hairline, dark on paper
and light on graphite. Its shadows are short, a contact line and a small fall,
black on graphite so they never lighten the ground: `--kin-shadow-panel` for
a layer whose own border draws the edge (toasts and popovers),
`--kin-shadow-overlay` for one with no border (the ring and the panel's fall),
`--kin-shadow-float` for a modal layer over its backdrop, whose edge the
dialog paints inside and a drawer only on the side facing the page, and
`--kin-shadow-raised` for a composer over scrolling content, whose frame draws
its edge. Tooltips, chips in the text's own colour, take neither. Ordinary
cards have no elevation shadow.

### Motion

[`motion.md`](motion.md) owns what each term means, how it moves and its
values; this list names the contract. Every term is `--kin-duration-<term>`
and `--kin-motion-<term>`, a duration and curve ready for `transition` or
`animation`:

| Family         | Terms                                      | Register   |
| -------------- | ------------------------------------------ | ---------- |
| Controls       | `control`, `surface`, `bloom`, `morph`     | fixed      |
| Layers         | `layer`, `popover`, `exit`                 | fixed      |
| Content        | `settle`, `draw`, `appear`, `stagger`      | registered |
| Place          | `navigate`                                 | registered |
| Work in flight | `trace`, `sweep`, `pulse`, `pass`, `close` | fixed      |

Stagger is `--kin-duration-stagger` alone, a step between members. The curves
are `--kin-ease-out`, `-in`, `-standard`, `-bloom` and `-morph`, and the scale
the terms draw from is `--kin-duration-fast`, `-normal`, `-slow` and
`-deliberate`. `kin-fade`, `kin-appear` and `kin-draw` are shared arrivals
that run from a hidden state only; `--kin-appear-from` and
`--kin-appear-scale` set where an appearance rises and grows from.
`--kin-duration-retract`, `-lift`, `-fold` and `--kin-ease-lift` are
deprecated and keep their values.

| `data-kin-motion` | Content and place                                             |
| ----------------- | ------------------------------------------------------------- |
| `productive`      | the default: a value lands and data is simply there           |
| `expressive`      | values settle, traces draw when first seen, places transition |

Set it on the document or any bounded subtree, as a scheme is set; the
nearest one decides. A product changes a registered term only on an element
that carries `data-kin-motion`, inside
`@media (prefers-reduced-motion: no-preference)`.

Under reduced motion content and place are 0ms, and `base.css` removes every
transition and runs each animation that remains once, at once. A change lands
in the frame that makes it, so focus sent into a panel just shown arrives,
and `transitionend` does not fire. An animation a component keeps, such as a
toast's exit, still ends with its event; the arrivals of dialogs, drawers,
popovers and toasts are removed and send none.

Script reads a term through `@kinra/web/motion`: `motion(term, element)`
gives its milliseconds, its CSS curve and a progress function, read from the
element it moves and 0ms with less motion; `period(loop)` gives a loop's
period, never 0; `stagger()`, `reduced()` and `onReduced()` complete it, and
`bezier()` and `easing()` turn a curve into a function. `kinra-check-motion`
checks a product's styles against the terms. The
[entries pattern](../registry/patterns/entries/README.md) is a candidate for
first-sight entries in an expressive subtree.

### Scheme

Every colour role resolves through `light-dark()`. The default scheme is
graphite. Set `data-kin-scheme` on the document or any bounded subtree:

| Value   | Ground                            |
| ------- | --------------------------------- |
| `dark`  | graphite, the default             |
| `light` | paper                             |
| `auto`  | follow the reader's OS preference |

A subtree that changes scheme re-establishes its own ground and ink, so a
paper panel can sit inside a graphite page. Signal colours deepen on paper to
hold 4.5:1 contrast; no role is renamed.

### Voice

`--kin-font-ui`, `--kin-font-heading`, `--kin-font-display`, `--kin-font-prose`,
and `--kin-font-code` are roles. `--kin-font-mono`, `--kin-font-sans`, and
`--kin-font-serif` are the voices they draw from. The editorial recipe gives
display type the serif voice; `data-kin-voice` changes it for any region.

### The mark

Kinra's only ornament is a small square derived from the wordmark's block
letterforms. It appears in the eyebrow, the status marker, the corner mark on
a toned surface or card, the ledger tick on a rule, the spinner, and the log
marker. The square says "state lives here"; colour names the state. The K,
the wordmark, and the product lockup are specified in [`brand.md`](brand.md).

### Foundational classes

- `.kin-canvas` and `.kin-frame`; `.kin-frame` accepts
  `data-measure="content|prose|narrow"`.
- `.kin-surface`, `.kin-surface--raised`, `.kin-surface--sunken`, and
  `.kin-surface--plain`; `data-tone="primary|reason|success|warning|error"`
  adds the corner mark.
- `.kin-eyebrow` with an optional `data-tone="reason|muted"` and
  `data-case="upper"`.
- `.kin-rule` on an `hr`, with `data-tone="primary|reason|brand"`,
  `data-tick="none"`, `.kin-rule--labeled` (wrap a `span`), and
  `.kin-rule--vertical`.
- `.kin-button` with `--primary`, `--quiet`, `--ghost`, `--danger`, and
  `--icon` modifiers; `data-size="compact|large"`; `data-width="full"`;
  `aria-pressed` and `aria-expanded` render the pressed state.
- `.kin-button-group` joins sibling buttons.
- `.kin-status` with `data-state="reason|running|success|warning|error"`.
- `.kin-lockup` around `mark.svg` and a `span` holding the product name: the
  K, a hairline, and the name as text; `--kin-lockup-size` scales it.
- `.kin-prose` and `.kin-sr-only`.

## Type roles

Type roles set voice, size, weight, tracking, and measure. They start with
zero margin so the surrounding composition owns rhythm.

| Class           | Role                                          |
| --------------- | --------------------------------------------- |
| `.kin-display`  | the page statement, in the display voice      |
| `.kin-title`    | a page or article title, in the display voice |
| `.kin-headline` | a section statement, in the heading voice     |
| `.kin-subhead`  | a subsection heading                          |
| `.kin-heading`  | a component or group heading                  |
| `.kin-quiet`    | the muted second voice inside a statement     |
| `.kin-lede`     | the opening paragraph                         |
| `.kin-body`     | prose paragraph; `data-size="sm"`             |
| `.kin-caption`  | a quiet explanation                           |
| `.kin-label`    | a muted sentence-case group label             |
| `.kin-mono`     | mono voice on any element                     |
| `.kin-tabular`  | tabular figures                               |
| `.kin-truncate` | single-line truncation                        |

`.kin-display`, `.kin-title`, and `.kin-headline` carry a measure from
`--kin-measure-display`, `--kin-measure-title`, and `--kin-measure-headline`;
`data-measure="none"` removes it. `data-kin-align="center"` on a container
centres its statement.

## Compositions

Compositions establish spatial relationships and collapse without changing
source order.

| Class           | Responsibility                                   | Options                                                                                           |
| --------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `.kin-region`   | responsive vertical region space                 | `--kin-region-space`, `data-space`, `data-rule`                                                   |
| `.kin-stack`    | vertical rhythm                                  | `data-space`, `data-split="last"`                                                                 |
| `.kin-cluster`  | wrapping peer row                                | `data-space`, `data-align`, `data-justify`, `data-wrap`                                           |
| `.kin-grid`     | auto-fitting fluid grid                          | `data-space`, `--kin-grid-min`, `data-columns`, `data-rules`, `data-flush`, `--kin-grid-cell-pad` |
| `.kin-split`    | two peer regions                                 | `data-space`, `data-ratio`, `data-align`                                                          |
| `.kin-sidebar`  | bounded rail plus flexible region                | `data-space`, `data-side`, `--kin-sidebar-size`                                                   |
| `.kin-center`   | a centred bounded measure                        | `data-measure`, `data-text`, `--kin-center-measure`                                               |
| `.kin-cover`    | a minimum-height region with one principal child | `[data-principal]`, `--kin-cover-min`                                                             |
| `.kin-switcher` | a row that becomes a column when it cannot fit   | `--kin-switch-at`                                                                                 |
| `.kin-reel`     | a horizontal scrolling, snapping row             | `--kin-reel-item`                                                                                 |
| `.kin-bar`      | start, centre, and end slots                     | `data-slot`, `data-rule`, `data-collapse`, `--kin-bar-height`                                     |

`data-space` accepts `tight`, `compact`, `loose`, or `none`; omitting it uses
the composition's ordinary default. `data-ratio` accepts `lead`, `trail`, or
`golden`. `data-columns` accepts `2`, `3`, or `4` and collapses on narrow
screens. `data-rules` separates grid cells with the hairline instead of open
space; `data-rules="deep"` gives cells the deep ground; `data-rules="between"`
draws the hairline only between cells, never round them, at any count of
columns, padding each cell by `--kin-grid-cell-pad` across (1rem by default),
and `data-flush` sets its outer cells' content on the text's own edge. Split, sidebar, and
fixed column counts collapse to one column at `48rem` while preserving DOM
order.

## Components

Paragraphs in a notice, toast, field, empty state or shared stack, cluster and
grid have zero margins; the composition's gap owns their rhythm. Sentence-case
labels, statuses, spinners, tabs and breadcrumbs use normal tracking.

Components expect semantic HTML. Class names do not replace labels, headings,
table scope, descriptions, roles, or native control behavior.

### Controls and labels (`components.css`)

- `.kin-badge` labels taxonomy or bounded state; `data-tone`,
  `data-variant="solid"`, `data-numeric`.
- `.kin-icon` sizes a product's glyph to 20px, `data-size="sm|lg"` 16px or
  24px; `data-along` mirrors a glyph that points along the line right to
  left. It is decoration: the control around it carries the name.
- `.kin-chip` is an interactive tag for filters, selections, or removal;
  `aria-pressed` renders selection and `.kin-chip__remove` holds the button.
- `.kin-notice`, `__title`, `__body`, and `__actions`; `data-tone`,
  `data-density="compact"`. Its tone is a bar set in from its start, clear
  of its corners; `--kin-notice-radius` defaults to the layer radius and steps
  down inside a card or surface. Direct buttons keep their own width. A
  notice about work still running carries the live edge instead.
- `.kin-field`, `__label`, `__hint`, `__error`, `__required`, and
  `__optional`; `data-layout="inline"`.
- `.kin-fieldset` and `__legend`; `data-variant="bounded"`.
- `.kin-input`, `.kin-select`, and `.kin-textarea` provide focus, invalid,
  disabled, and touch-target treatment; `data-size="compact"`.
- `.kin-input-group` joins `__affix` spans, controls, and buttons into one
  control.
- `.kin-check` wraps a native checkbox or radio and its label, with an
  optional `__hint`.
- `.kin-switch` wraps a native checkbox carrying `role="switch"`.
- `.kin-range` styles a native range input.
- `.kin-segmented` holds labels with radios, or buttons with `aria-pressed`,
  as one choice among peers; `data-width="full"`.
- `.kin-table-wrap` contains horizontal overflow and accepts `data-sticky`;
  `.kin-table` keeps native semantics and accepts `data-density="compact"`,
  `data-min="none"`, cell `data-align="numeric|center"`, cell
  `data-emphasis`, and row `aria-selected`.
- `.kin-empty`, `__title`, and `__body`; `data-align="center"`. With a direct
  title it is a full empty shape; without one it is a compact muted sentence,
  taking only a list row's padding when placed in a list.
- `.kin-disclosure` styles native `details` and `summary`, with content in
  `__body`; `data-variant="panel"`.

### Navigation (`navigation.css`)

- `.kin-tabs` with `__tab` and `__panel`; tabs may be buttons in a `tablist`
  with `aria-selected`, or links with `aria-current`.
  `data-variant="boxed|rail"`.
- `.kin-breadcrumb` styles a labeled `nav` holding an `ol`; the current page
  carries `aria-current="page"`. Override `--kin-breadcrumb-separator`.
- `.kin-pagination` styles a labeled `nav` holding a `ul`; `__gap` and
  `__summary`.
- `.kin-nav` styles a vertical list of links or buttons; `__group`, `__trail`,
  nested lists, `aria-current`, and `data-density="compact"`.
- `.kin-toolbar` with `__group`, `__title`; groups accept `data-grow` and
  `data-end`; `data-variant="bare|bottom"`, `data-wrap="none"`.
- `.kin-steps` with `__step`, `__index`, `__title`, and `__body`; the index is
  document text, `aria-current="step"` marks position, `data-state`
  accepts `done|current|error`, and `data-orientation="horizontal"`.

### Feedback (`feedback.css`)

- `.kin-progress` styles a native `progress`; with no value it sweeps.
  `data-tone`, `data-size="thin"`. `.kin-progress-group` with `__label` and
  `__value` shows the figure.
- `.kin-meter` styles a native `meter`; `data-tone="neutral"`.
- `.kin-spinner` renders three stepping marks beside its words; give it
  `role="status"`. `data-size="large"`, `data-tone="reason|muted"`.
- `.kin-skeleton` with `data-shape="text|heading|square|block"` and
  `--kin-skeleton-width`; mark the group `aria-busy`.
- `.kin-loading` lays skeletons out as `data-shape="lines|rows|cards"`, the
  shape of what is on its way; show it only after a read has taken long
  enough to notice.
- `.kin-toast-region` is a fixed region with `data-placement`; `.kin-toast`
  holds `__title`, `__body`, and `__actions`, takes `data-tone`, and animates
  out when `data-leaving` is set. Its tone is the notice's bar. Put the region
  in the page before the first toast, named and `aria-live="polite"`, so each
  arrival is read: a live element inserted with its words already in it is
  often not.
- `.kin-kbd` styles a `kbd`.
- `.kin-tooltip` with `__hint` styles a `role="tooltip"` element the consumer
  positions. As a `[popover]` it loses the browser's popover box and arrives
  from its target's side; `data-side="below"` turns that arrival.

### Overlays (`overlays.css`)

- `.kin-dialog` on a native `dialog` with `__header`, `__title`, `__close`,
  `__body`, and `__footer`; `data-size="narrow|wide"`,
  footer `data-justify="between"`. Header and footer stay fixed around the
  scrolling body; body children use one 1rem rhythm, including `kin-stack`.
  Header icons are compact, footer actions use the default control height,
  and body/footer focus rings sit inside their edges. A form body may wrap its
  fields in a `fieldset.kin-dialog__fields`, disabled while work is in
  flight; the fields keep the body's rhythm. Consumers own focus placement and dismissal.
- `.kin-drawer` on a native `dialog` anchored to an edge: the line's end by
  default, or `data-side="start|bottom"`, mirrored right to left;
  `--kin-drawer-width`. It reuses the dialog parts.
- `.kin-popover` on any `[popover]` element; `__title`, `__body`,
  `data-padding="none"`, `--kin-popover-width`.
- `.kin-menu` with `__item`, `__shortcut`, `__separator`, and `__label`; items
  take `data-tone="error"`, `aria-checked`, and `aria-disabled`. An item that
  says why it is unavailable wraps its words in `__text` with a `__reason`
  beneath them, and stays legible; `__check` marks the chosen item or a done
  action at the item's end. A shortcut reads left to right in either
  direction.

Dialogs, drawers and popovers arrive on the layer or popover term and leave on
exit, the way they came at half the distance, where the browser transitions
`overlay`; elsewhere, and with less motion, they close at once. Open dialogs
and drawers with `showModal()`. Modality and focus move when the close
starts, and a leaving layer is inert and passes the pointer. Nothing but
`display` may hang on `[open]` or `:popover-open`: layout keyed on the open
state would change while the layer leaves. A product that animates its own
exit for these classes removes it, so nothing leaves twice. A layer closed
before its arrival has finished goes at once, as it did in 0.8.

### Data (`data.css`)

- `.kin-figure` with `__label`, `__value`, `__delta`, and `__note`;
  `data-size`, `data-tone`, delta `data-trend="up|down|flat"` and
  `data-good="down"`.
- `.kin-kv` on a `dl` of `div` groups; `data-layout="stacked|grid"`,
  `data-density="compact"`, `data-rule="none"`, `--kin-kv-key`, and
  `dd[data-align="numeric"]`.
- `.kin-log` on an `ol` with `__entry`, `__time`, `__marker`, `__body`,
  `__title`, `__detail`, and `__actor`; entry `data-tone`, `data-live`, and
  list `data-time="none"`.
- `.kin-code` on a `figure` with `__header`, `__title`, `__actions`, and
  optional `__line` spans carrying `data-highlight`; `data-wrap`.
- `.kin-avatar` with `data-size="sm|lg"` and `data-tone`; `.kin-avatar-group`.
- `.kin-card` with `__header`, `__title`, `__meta`, `__body`, `__text`,
  `__footer`, and `__media`; `data-tone`, `data-variant="raised|plain"`,
  `data-link`, `data-density="compact"`.
- `.kin-list` on a `ul` with `__item`, `__lead`, `__body`, `__title`, `__meta`,
  and `__trail`; `data-variant="bounded|bare"`, `data-density="compact"`,
  `data-wrap`, item `data-link` and `aria-selected`. A row that opens puts
  its lead and body in `__main`, a link or button, beside its `__trail`, never
  around it; either lights the whole row, `aria-current` on `__main` tints the
  open row, and `__after` holds what the row opens, beneath it. Item
  `data-tone` draws the still tone bar at its start. List `data-rules` divides
  rows with hairlines and fills a lit row square to its edges;
  `data-trail="reveal"` keeps trails hidden, in their room, until their row is
  pointed at or focused, and always shows them on touch.

### Page anatomy (`page.css`)

Kinra Space and Kinra Relay each built a page head and a section head, under
the same names and to different rules; these are the one version.

- `.kin-page` holds the work in an application's panel at
  `--kin-page-inset`, up to `--kin-page-max`; a page head first in it stands
  20px above the work.
- `.kin-page-head` with `__lead` (a glyph or face), `__title` (the page's
  heading), `__summary` (a quiet count or state beside it), `__actions` (at the
  end of the title's line, or of the next when it wraps; one primary at most)
  and `__description` (one line beneath). Parts wrap by room and keep DOM
  order.
- `.kin-section` is an open group of the page: its head 16px above its
  content, `--kin-gap-section` after the section before it.
- `.kin-section-head` with `__title`, `__summary`, `__actions` (compact, with
  the touch target on a coarse pointer) and `__description`; `data-tone` puts
  the group's state square beside its name.

Consumers remain responsible for validation logic, table column priorities,
tab selection and keyboard movement, menu focus management, popover
positioning, toast lifetimes, asynchronous state, and product-specific
behavior. A Svelte product takes the shared parts of that behaviour, such as
dialog focus, confirmation, toast timing and the shell, from the
[Svelte layer](svelte.md).

The `/examples/` reference page composes these primitives into a filterable
collection with inspectors, a preferences form with a live reading preview,
and a review checklist with a confirmation dialog. Its option cards and
compositions are reference-only experiments, not exported components or
registry candidates. They have no consumer evidence yet.

## Application shell (`shell.css`)

Kinra Space, Kinra Home and Kinra Relay each built the same frame, so it is
shared. The window is the shelf, a sidebar stands on it, and the page is one
raised panel inset from the shelf, with a bar above the page that scrolls
beneath it. The sidebar is a rail of the product's pages beside a column of
its work. Folded, the rail stays as it is and the column goes. Below a
breakpoint the product chooses, the sidebar is a drawer from the inline start
over a flush page. The stylesheet draws every state; the product sets the
state, writes the behaviour below and fills the shell. `/shell/` shows each
state on both grounds and right to left, running the reference behaviour.

<!-- prettier-ignore -->
```html
<div class="kin-shell" data-folded>
  <div class="kin-shell__backdrop" aria-hidden="true"></div>
  <aside class="kin-shell__sidebar" id="navigation" aria-label="Navigation">
    <div class="kin-shell__head"><a class="kin-shell__home" href="/">…</a></div>
    <nav class="kin-shell__pages" aria-label="Pages"><ul>…</ul></nav>
    <nav class="kin-shell__marks" aria-label="Pinned"><ul>…</ul></nav>
    <div class="kin-shell__column">…</div>
    <div class="kin-shell__foot">…</div>
  </aside>
  <div class="kin-shell__panel">
    <header class="kin-shell__bar">
      <button class="kin-button kin-button--ghost kin-button--icon kin-shell__fold">…</button>
      <button class="kin-button kin-button--ghost kin-button--icon kin-shell__menu">…</button>
      <nav class="kin-breadcrumb kin-shell__crumbs" aria-label="Where you are">…</nav>
      <div class="kin-shell__end">…</div>
    </header>
    <main class="kin-shell__page" id="main" tabindex="-1">…</main>
  </div>
</div>
```

- `.kin-shell` is the window, on the shelf, `--kin-shell-height` tall.
- `.kin-shell__sidebar` holds the rail's rows down its own track and the column
  beside them. Nothing in it clips, so tips reach over the column and the page,
  except in a window under 28rem tall: there the sidebar scrolls to reach its
  foot, unless it is a folded rail under a pointer that hovers. A product whose
  rail needs more height applies the same rule from its own height.
- `.kin-shell__head` is the bar's own height and level with it. It holds
  `.kin-shell__home`, the K: the way home, without a fill under the pointer.
- `.kin-shell__pages` holds the primary pages. `.kin-shell__marks` holds the
  places the folded rail keeps; it shows only while folded and never scrolls,
  so the product shows as many as fit. `.kin-shell__foot` ends the rail, with
  controls such as the scheme and the account.
- `.kin-shell__item` is a rail control, a square in the track.
  `aria-current="page"` or `"true"` gives it the panel's tone, as it does a
  current `.kin-nav` row in the column.
- `.kin-shell__glyph` holds an item's icon, avatar or mark. A
  `.kin-shell__badge` count, muted unless `data-tone` names
  `primary|reason|success|warning|error`, or a `.kin-status` mark sits on its
  top end corner. A count repeats what the item's name says: hide it with
  `aria-hidden="true"` and say it in the name.
- `.kin-shell__label` is an item's visible name, shown beneath its glyph only
  in a labelled drawer.
- `.kin-shell__tip`, with `.kin-tooltip`, names an item beside it under a
  pointer that hovers and under the keyboard, above the column and the page.
  It never takes the pointer, so a click passes through it to the fold, the
  column or the page. It steps aside while its control is
  `aria-expanded="true"`, and while the product has put it away with
  `data-tip="hidden"` on the control. In the drawer the K, which stands
  under the pointer that opened it, names itself only to the keyboard.
- `.kin-shell__column` is the product's work; its own lists scroll.
- `.kin-shell__panel` is the raised page and binds `--kin-surface-nested` to
  its tone. It isolates whatever the page raises, so tips, the drawer and its
  backdrop stay above it; what must stand above the shell, such as toasts,
  belongs outside it or in the top layer. `.kin-shell__bar` is the bar over the page. `.kin-shell__fold`
  folds the sidebar beside the page and draws no pressed fill while open;
  `.kin-shell__menu` opens the drawer. `.kin-shell__crumbs`, on a
  `.kin-breadcrumb`, keeps one line, and a bar under 36rem keeps only the
  current page. `.kin-shell__end` ends the bar. `.kin-shell__page` scrolls
  inside the panel.
- `.kin-shell__backdrop` dims the page behind an open drawer.

The product sets the state:

| Attribute                       | Effect                                                               |
| ------------------------------- | -------------------------------------------------------------------- |
| `data-folded`                   | the rail alone beside the page; the drawer ignores it                |
| `data-drawer="closed\|open"`    | the drawer layout, from the product's own breakpoint                 |
| `data-scroll="document"`        | as a drawer, the page scrolls with the document under a sticky bar   |
| `data-labels="drawer"`          | as a drawer, items carrying a label show it, on a wider rail         |
| `data-resizing`                 | no transitions while the shell comes to rest after a change of shape |
| `data-scrolled` on the bar      | the hairline: the page is scrolled beneath the bar                   |
| `data-tip="hidden"` on an item  | its tip, put away by Escape                                          |
| `inert` on the sidebar or panel | the closed drawer, or the page behind an open one                    |

Its measures and tones are custom properties, set on `:root` or the shell:

| Property                                   | Default                                             |
| ------------------------------------------ | --------------------------------------------------- |
| `--kin-shell-rail`                         | `3.5rem`                                            |
| `--kin-shell-rail-labelled`                | `4.5rem`, a labelled drawer's rail                  |
| `--kin-shell-column`                       | `17rem`; a product that resizes the column sets it  |
| `--kin-shell-bar`                          | `3.5rem`                                            |
| `--kin-shell-inset`                        | `--kin-space-2`, the panel's inset from the shelf   |
| `--kin-shell-height`                       | `100dvh`                                            |
| `--kin-shell-drawer-column`                | `17rem`                                             |
| `--kin-shell-drawer-max`                   | `85vw`                                              |
| `--kin-shell-shelf`                        | `--kin-color-ground-deep`                           |
| `--kin-shell-panel`                        | `--kin-color-surface`, the inset panel              |
| `--kin-shell-flush`                        | `--kin-color-ground`, the page in the drawer layout |
| `--kin-shell-current`                      | unset: the open item takes `--kin-shell-panel`      |
| `--kin-shell-safe-top\|bottom\|start\|end` | the safe-area insets, named by the flow             |

A column's first row `--kin-shell-bar` tall stands level with the K and the
bar. The bar is a container named `kin-shell-bar` and the page one named
`kin-shell-page`, so what each holds can answer its own width. The rules live
in the `kinra.shell` layer, after `kinra.components`, so the shell restyles
navigation, buttons and breadcrumbs inside itself while product CSS still
wins. `.kin-sidebar` remains the unrelated two-column composition.

When the page scrolls with the document, the document's scroll padding keeps
what focus, a caret or an address brings into view below the bar. The bar's
own controls reach back over that padding, so focusing them never moves the
reader; the product focuses them with `preventScroll` as well.

With motion, the width moves at layer speed and the drawer arrives at it and leaves at exit speed, the column fades
as the rail closes over it, a tip waits a moment before naming its item, and
a closed drawer hides once it has left. Under reduced motion every state is
the same and nothing travels; a closed drawer is not displayed. In forced
colours the inset panel, the open drawer, a scrolled bar and the current item
draw their edges, and the fold at rest draws none.

### Behaviour each product writes

The product moves the shell between its states, in its own framework, where
its state already lives. The catalog runs a framework-free reference of this
list, `examples/reference/src/scripts/shell.ts`, to read rather than import.
A Svelte product uses `Shell` from the [Svelte layer](svelte.md) instead,
which carries every item below and writes the Layout guard for its own
breakpoint.

- **Layout.** Set `data-drawer` from your own breakpoint's `matchMedia`,
  `closed` or `open`; leave it off beside the page. The page lays out before
  the attribute arrives, at its first paint and wherever a resize reads layout
  before the query's change, so give your stylesheet the same query: below it,
  `.kin-shell:not([data-drawer]) > .kin-shell__sidebar` waits where a closed
  drawer does, fixed past the inline start. Otherwise the sidebar stands
  beside the page as a column there and leaves the page a sliver.
- **Fold.** The bar's fold control and the chord toggle `data-folded` beside
  the page. Name the control by what it will do (Collapse sidebar, Expand
  sidebar), set `aria-expanded` and `aria-controls`, and remember the fold
  wherever the product keeps preferences. The drawer ignores the fold and
  keeps it.
- **Chord.** ⌘B on a Mac and Ctrl+B elsewhere, never both, never with Alt or
  Shift, never a held key's repeats. It yields to an open modal and to rich
  text. As a drawer, it opens and closes the drawer.
- **Focus.** A change that hides what holds focus hands it to the fold or the
  menu, whichever shows: folding hides the column, unfolding the marks, the
  drawer layout the fold. Opening the drawer focuses its current item, else
  its first, never a mark, which the drawer hides. Focus sent to the bar's
  controls uses `preventScroll`.
- **Inert.** A closed drawer is `inert`; the panel is `inert` while the drawer
  is open.
- **Escape.** A popover that Escape closes, or a modal, closes first; a manual
  popover, such as a toast, does not hold it. An open drawer closes next, its
  tips with it, and focus returns to the drawer's control, as it does when the
  backdrop closes the drawer.
- **Tips.** Beside the page, Escape puts away a tip that is showing without
  moving focus or the pointer: set `data-tip="hidden"` on its item until the
  pointer or focus leaves the item. The key itself makes focus visible, so a
  focused item's tip counts.
- **Links.** Following a link in the drawer closes it, and the destination
  takes focus.
- **Breakpoint.** Crossing it closes the drawer, moves focus out of whatever
  the new layout hides, and sets `data-resizing` for the one reflow.
- **Hairline.** Set `data-scrolled` on the bar while the page's scroller is
  scrolled at all, and measure again after navigation.
- **Scroller.** Sticky offsets and off-screen checks measure the scroller the
  page actually moves in: the page in its panel, or the document.
- **Popovers.** A rail control's popover opens beside it, toward the page, in
  either direction. Author its `display` only under `:popover-open`.

Routes, the column's contents, which marks the rail keeps, the foot's
controls, the crumbs' words, the bar's end, gestures, native-host handling and
page padding stay with the product. [Adoption](adoption.md#moving-to-07-the-application-shell)
maps each consumer's classes to these.

## Surface recipes

Apply `data-kin-surface` to a document or bounded subtree. A recipe tunes
role values; the application recipe also applies its UI font to ordinary text
at its boundary. It does not create a page shell; that is the
[application shell](#application-shell-shellcss).

| Value           | Bias                                                      |
| --------------- | --------------------------------------------------------- |
| `editorial`     | generous rhythm, long-form measure, serif display voice   |
| `documentation` | wider shell, denser navigation, readable prose            |
| `learning`      | mono prose, focused measure, sequential reading           |
| `operations`    | compact controls and data-dense working measure           |
| `application`   | sans UI, headings and display; broad product-owned canvas |

`data-kin-voice="serif|mono|sans"` changes only the display and heading voice
for a bounded region. `data-kin-scheme` changes only the ground. All three
axes compose. Application typography changes in 0.6.0; see the
[migration and mono override](adoption.md#moving-to-06-application-typography).
The `/applications/` examples demonstrate page/section heads, top navigation
and pane-based work with reference-only layout. A product whose pages and work
stand in a sidebar uses the [application shell](#application-shell-shellcss).

A consumer may override any recipe role it can own safely. Product-specific
navigation, editors, grids, and immersive canvases remain local.

## Registry patterns

The exported manifest and pattern source live in [`../registry`](../registry).
The labelled corner action and live edge are stable source shared by Space
and Relay. The animated square corner key remains a candidate with Space's
evidence, alongside the candidate narrative intro, editorial feature,
operations region and entries patterns. See `/refresh/` for states and motion.
Read [`registry/README.md`](../registry/README.md) before copying one. Registry
classes use `kin-pattern-` only in canonical source; a consumer should rename
them when product-specific behavior or composition enters.

Patterns may include an optional, dependency-free JavaScript module when
motion cannot be expressed in CSS. Every state must render from HTML and CSS
alone, loading a module must not initialize a browser surface, and the module
must honor reduced motion without changing product state. These modules are
copied source, not a shared application runtime.

### Labelled corner actions

Copy [corner-action](../registry/patterns/corner-action/README.md) for
a [framed decision](composing.md#put-the-one-action-in-the-corner). It is
opt-in source outside the complete stylesheet. The stable parts are
`.kin-pattern-corner-action` on the frame, `__footer` on its flush last row,
and `__key` on each corner button. The end is implicit on a marked key.
Use `data-corner="start"` for the quiet mirror. An unmarked button stays
ordinary regardless of position.

The lower outside corner takes `--kin-pattern-action-radius` (layer by
default, panel on raised cards, raised surfaces and dialogs). Set it to
`0px` on a square frame. The diagonal inside corner always takes
`--kin-radius-sheet`. The other two stay square. The row grows from
`--kin-control-height-large` with its labels. A middle action moves above
the pair below 36rem of row width. All of this follows direction.

See `/examples/` for a framed form, a quiet inspector close and a modal
decision, and `/overlays/` for a destructive confirmation beside an inset form.
[Earlier copies](adoption.md#labelled-corner-actions) stay with their owners.

## Compatibility

Adding a class, token, recipe, or registry item is additive. Renaming or
removing a stable registry part, class, token, data value, asset, or export
is breaking under the repository's pre-1.0 release rules. Candidate registry source may change
before promotion, and its status makes that instability explicit.

Colour roles now resolve through `light-dark()`, and every entry point relies
on `color-mix()` and cascade layers. Consumers target browsers released from
mid-2024 onward.
