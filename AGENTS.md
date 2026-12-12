# Kinra design

Kind: product · Lifecycle: active · Versioning: semver
Deviations: none.

Start with the portfolio's [session context](../../CONVENTIONS.md#session-context);
consult the relevant sections as the work requires.

Kinra's shared, framework-light design system for web products and public
surfaces.
The package is consumed at build time; deployed sites remain self-contained.
Real consumers pin an exact release or commit. See `STATUS.md` and
`docs/adoption.md` for the current release and adoption map; each owner's
lockfile or vendored manifest remains authoritative. Retired Kinra OS and
Depot retain historical pins but are no longer current consumers.

## Start here

1. Read `STATUS.md` for current release and adoption state.
2. Read `README.md`, `docs/principles.md`, and `docs/catalog.md` before changing
   a public token, class, recipe, or registry status. Read `docs/brand.md`
   before changing a brand asset or how a product is named or marked. Read
   `docs/adoption.md` or `docs/releasing.md` when changing the consumer or
   release contract. Read `docs/motion.md` before adding or changing anything
   that moves: a transition, an animation, a motion token or register, or the
   `/motion/` lab. Read `docs/refresh-plan.md` before extending the corner
   key refresh.
3. Run `npm run verify` before handing off a change (`npm run check` alone
   for a docs-only change). Verification includes local-only Chromium and
   WebKit browser checks. In a sandboxed macOS agent session, use
   `npm run verify:docker` with Docker access. It runs the same verification
   offline in Linux and avoids blocked native browser launches. See README
   for focused reviews, screenshots and traces. A filtered run covers only
   the selected browser tests.

Tool selection is `mise.toml` plus `mise.lock`: Node 26 and npm 11.17.0.
`package.json` retains the native compatibility and `devEngines` contract,
`package-lock.json` remains dependency truth, and npm scripts remain the
command surface. Run `mise install`, `npm ci` and
`npx playwright install chromium webkit` on a fresh mise workstation;
see `README.md` for development and browser setup.

## Canonical Git and public distribution

GitHub is canonical and the **public distribution**, including incoming
fork/bot PRs. Keep exact public package URLs and immutable tags; no private
credential may become a consumer installation requirement.

## Boundaries

- This repository owns role-named tokens, brand assets, low-level styles,
  layout compositions, generic components, surface recipes, candidate pattern
  source, and compatibility adapters.
- Consumer repositories own routes, copy, product claims, content, analytics,
  deployment configuration, and release artifacts.
- Add a stable shared component after two real consumers demonstrate the same
  responsibility. One real consumer may contribute a clearly marked candidate
  registry pattern; copying it transfers ownership of the local result.
- Keep the CSS entry points framework-independent. Astro may provide the
  reference site and optional components, but tokens and base styles must not
  require an Astro runtime.
- `src/svelte/` is the optional Svelte 5 layer (`docs/svelte.md`), approved by
  Blake on 2026-11-20. It writes the catalog's markup and carries shared
  behaviour; it adds no styles, names no class outside `kin-`, imports only
  Svelte, and ships source with a hand-written `.d.ts` beside every helper.
  Svelte stays an optional peer. A change to a component's markup is a change
  to the CSS contract it writes: update the catalog with it.
- `tools/` holds commands consumers run from their own checks:
  `kinra-check-spacing` and `kinra-check-motion`. They run on Node alone, with
  no dependency, since a consumer installs Design without its development
  tools. `kinra-check-motion` reads `docs/motion.md`'s deprecated table, so its
  markers and columns stay.
- `skills/` holds Kin's skills for products, which link them from the
  installed package; `.kin-go/skills/` holds Design's own. Both route through
  `docs/motion.md` and hold no value of their own: a change to a section they
  cite updates them in the same change, as `tests/unit/skills.test.js` checks.
- `src/motion/` is `@kinra/web/motion`, the framework-free reader of the
  motion terms. It reads every duration and curve from the computed tokens of
  the element it moves and holds no number of its own. It does no work on
  import and ships source with a hand-written `motion.d.ts`;
  `scripts/check-contract.mjs` imports it in Node and checks its types against
  the tokens. A token added or renamed in `tokens.css` is added to
  `scripts/public-tokens.json` in the same change.
- Use `kin-` for custom properties and public class names. Avoid unscoped
  component selectors.
- Name colour by role, not hue. Colour is information and should remain
  reserved for signal, reasoning, success, warning, and failure.
- Motion is named by what moves and timed by tokens (`docs/motion.md`): it
  explains causality, progress, or spatial change, settled state is still,
  and with less motion every meaning stays.
- `build:reference` is intentionally not named `build`. npm treats a Git
  dependency with a `build`, `prepare`, `prepack`, or install lifecycle script
  as source that must be rebuilt during installation. Do not add one of those
  scripts without reviewing that consumer cost.
- Released tags are immutable and match the version in `package.json`.
  Consumers pin an exact tag and upgrade deliberately; never make `main` or a
  floating range their production dependency.
- Do not publish or push without explicit approval.
