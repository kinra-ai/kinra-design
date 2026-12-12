# Refresh plan: the corner key

Status: brought back from Kinra Space on 2026-09-30; released in `v0.3.0` on
2026-10-05. On 2026-09-28 Blake chose the corner key, a
composer send control drawn for Kinra Space, as the component to model a
refresh of Kinra's interfaces against, and amended
[`principles.md`](principles.md) to adopt its grammar the same day.
The package now carries Space's shared layer, control, label, and motion roles;
the live edge (2026-11-20) and labelled corner action (2026-12-12) are stable
registry source. The animated square key remains a candidate.
The reference catalog's `/refresh/` page demonstrates them. The original
studies live in [`examples/studies/`](../examples/studies/README.md).

## How it got here

The first study drew the key's icons from the wordmark's block grid, with
stepped growth and grid-only movement. Blake judged it held back by trying to
be too much like the logo. The second kept the idea, a key pinned into the
composer's corner, and executed it with plain line icons, a fill that grows
from the corner and a light that runs while work runs. That version set the
direction: Kinra's identity comes from where things sit, what light means and
how things move, not from repeating the mark.

## The grammar

- **The action lives in the corner.** Wherever a surface's context has one
  primary action (a composer, Kin's question, a dialog's confirmation, a
  search, a card built around one action), that action sits flush in the
  surface's end corner, the lower right in a left-to-right language, sharing
  the edge and outer radius. It pairs with the existing corner mark: state at
  the origin, action at the terminus. A footer's two ends are both corners:
  the way back takes the start corner, quiet, and a footer with nothing to
  confirm ends in its close, quiet (2026-10-04). A surface with neither a
  confirmation nor a close, or with several equal actions, has no corner
  action.
- **Light means something.** A fill means the action can happen now. A light
  running along an edge means work is in flight; when the work ends it closes
  into a ring and fades. Only one thing on a screen is filled with the primary
  colour.
- **A line is a signal, not a divider.** Tone, space and alignment carry
  structure. A line appears only when it says something: focus, running work,
  content scrolled beneath a bar, a drop target.
- **Motion has five verbs.** Bloom grows from an anchor, lift moves toward
  where the thing went, fold changes a control's meaning, trace shows work in
  flight and close ends it. Settled states are still. Since 2026-11-20 motion
  is named by what moves ([`motion.md`](motion.md)): bloom, trace and close
  remain terms, fold is morph, and lift is exit's rule that what the reader
  sent leaves toward where it went.
- **Only controls that change meaning morph.** Their icons are four strokes on
  a 24-unit grid, so any state becomes any other in one movement. Every other
  icon stays a static Phosphor glyph.
- **Every frame is legible.** Colour stays correct in the middle of a
  transition, and reduced motion keeps every meaning without the movement.

## The corner key

The key is the composer's lower end square: 48px by default, flush with the
edge, with the tools row exactly as tall as the key. Its lower outer corner
matches the surface, even when square. The opposite upper corner takes
`--kin-radius-sheet`. The light and inset focus follow both, mirrored in RTL.
A labelled end key has the same shape; the quiet start key mirrors it.

- **Icon.** 44% of the key, 21px at 48px. Four strokes on a 24-unit grid with a
  2.25-unit stroke (about 2px at 48px) and round caps. A hidden stroke has no
  width and waits where it will grow from.
- **Faces.** Send is an arrow; Stop is a solid square 10 units wide with a
  2.5-unit radius; Queue is the arrow under a bar; Run is `>_`; Command is `/`;
  Can't send is `!`; Reconnecting is three dots.
- **Feedback.** The quiet base takes lift. Hover changes tone to lift-hover
  or primary-strong, never the icon's position. A press dims the glyph.
- **Fill.** Only the fill blooms. A clip grows from the pinned corner and lifts
  out of the top. The fill carries its own copy of the icon in the inverse
  ink, clipped with it, so the icon is dark wherever it sits on the fill and
  light wherever it does not.
- **Strokes.** Each stroke is a position node holding a size node, so a stroke
  can travel and change size independently. Between a line icon and the solid
  Stop, strokes first fold into one upright line and then widen, which keeps
  them from smearing into a blob. Only a change of icon interrupts strokes
  that are still moving.
- **Light.** A 2px stroke, 24% of the key's perimeter, one lap every 1.6s,
  shown only while a turn runs or files arrive. When the turn ends it closes
  into a ring over 300ms and fades.

| Motion                        | Duration                     | Easing                       |
| ----------------------------- | ---------------------------- | ---------------------------- |
| Bloom: fill grows from corner | 260ms                        | `cubic-bezier(0.2, 0, 0, 1)` |
| Retract: fill falls back      | 200ms                        | `cubic-bezier(0.4, 0, 1, 1)` |
| Lift: fill leaves through top | 260ms, icon kicks over 340ms | `cubic-bezier(0.4, 0, 1, 1)` |
| Morph between icons           | 320ms, 18ms stagger          | `cubic-bezier(0.4, 0, 0, 1)` |
| Fold to or from Stop          | 400ms, upright line at 45%   | fold, then morph easing      |
| Light lap                     | 1.6s                         | linear                       |

With reduced motion every face changes in place and the light holds still as a
full outline.

## The shell

Historical Space geometry from the September 2026 refresh, not a shared shell
contract or a description of current Space. The shared contract is now
`shell.css`, brought from Kinra Space, Kinra Home and Kinra Relay on
2026-10-12: the [catalog](catalog.md#application-shell-shellcss) describes it,
`/shell/` shows it, and [adoption](adoption.md#moving-to-07-the-application-shell)
maps each product's copy to it. Space still owns its resizable column and the
rest of its interface guide's layout.

- **Panel on a shelf.** The window and sidebar sit on the deepest ground; the
  page is one raised panel inset 8px, with a 12px radius and no border. Radii
  step down inside it: composer and cards 8px, rows 6px. Marks, badges and
  avatars stay square.
- **Sidebar.** 264px open and a 56px rail folded, Space's 3.5rem. Icons keep
  one column in both states, so folding moves only labels. The width moves at
  layer speed (320ms, `cubic-bezier(0.16, 1, 0.3, 1)`); labels fade out in 90ms
  and back in over 140ms after a 140ms delay; session lists fold their height
  with the width; the wordmark crossfades to the K, which sits exactly on the
  wordmark's own K.
- **Selection and work.** The active row takes the page panel's tone, tying the
  selection to the page it opened. A working session carries a short light on
  its row's leading edge; folded into the rail, the light moves to its
  workspace icon.
- **Topbar.** No border. A soft shadow appears only while content is scrolled
  beneath it. The sidebar toggle sits in the topbar, so it stays put while the
  sidebar folds. Search is a field with a ⌘K keycap in its corner.

## Slideovers

- **Kin's panel** floats as a raised card inset 8px from the window, 384px
  wide, with the float shadow and no backdrop. It arrives from the inline end
  at layer speed (380ms, `cubic-bezier(0.16, 1, 0.3, 1)`) and leaves with a fade
  and a 16px drift in 140ms. Its composer spans the card's foot, so its key is
  the card's own corner.
- **The phone drawer** arrives from the inline-start edge in 380ms as a card
  with a rounded trailing edge. The page dims and shifts 28px with it, and the
  drawer leaves faster, in 220ms.

## For Kinra Space

The key replaces `.composer-action` in `Composer.svelte`, and every face
follows from a value the composer already derives, so the native host
contract keeps its `send` and `turn` fields.

| Face         | Shown when                         | Accessible name                   |
| ------------ | ---------------------------------- | --------------------------------- |
| Rest         | nothing to send                    | Send message, unavailable         |
| Send         | `canSend`                          | Send message                      |
| Queue        | `queueing`                         | Queue message                     |
| Run          | `shellLine`                        | Run in the workspace              |
| Command      | `slashRows.length`                 | Run command                       |
| Sending      | `sending`                          | Sending…                          |
| Stop         | `active && connected && !observer` | Stop Kin                          |
| Uploading    | `uploading`                        | unavailable; status line says why |
| Can't send   | `failed` or `!admitted`            | unavailable; status line says why |
| Watching     | `observer`                         | unavailable while watching        |
| Reconnecting | `reconnecting`                     | unavailable; the draft is kept    |

Changes this brings to Space:

- Stop leaves the error colour for a neutral key with a running light, since
  stopping Kin is not a failure.
- The tools row grows from 36px to 48px.
- The light while files arrive shows that work is happening, not how much
  remains; Space has no upload progress today.
- The iPhone app draws a native SwiftUI composer, so the key needs its own
  SwiftUI build there. That port reached the Mac through the page; the
  native Mac key is now a separate implementation.

## Adoption path

1. **Done in Space.** Build `CornerKey.svelte` around the study's engine and
   live with it in a real home.
2. **Done in Space.** Carry the grammar into the sidebar, panels, Home,
   controls, and decisions.
3. **Released in 0.3.** Bring back what proves itself: motion tokens, the corner
   action and the edge light as candidate registry patterns, and the package
   classes brought in line with the amended principles (tone instead of
   dividing borders, radii that step down as layers nest).
4. **Live edge and labelled action promoted.** Promote no candidate to a stable
   contract before a second consumer uses it. Kinra Relay became the live
   edge's on 2026-11-05 (its `f7905ffc`), and it was promoted on 2026-11-20.
   Its framed forms and replies also establish the labelled action.
   The composer still awaits a second web consumer.

## Source brought back

The source is Kinra Space at
`8589b8a5b04f771b5ab0a3b7b4d3fb38d66d2663`, inspected from its clean `dev`
checkout. `src/styles/refresh.css` and the marked shared set in `tokens.css`
provide the package defaults; `layers.css` supplies the dialog treatment.
`cornerKey.ts`, `CornerKey.svelte`, and `corner-key.css` provide the square
and labelled actions; `LiveEdge.svelte` and `live-edge.css` provide the work
light. The product's decision 0053 and Live session follow-ups are the evidence.

The package uses `kin-` roles rather than `space-` aliases. The engine is
framework-free JavaScript that animates caller-owned markup, with declarative
CSS poses for every face, size/corner/direction observation, and live
reduced-motion handling. The copied source includes Space's inset focus and
forced-colour stroke fixes. The original study receives the stroke fix too.
The live edge keeps its own reduced-motion rules instead of depending on
Space's responsive stylesheet.

The second port inspects Space's clean `dev` at
`0550b0e45c601981ebbd768d7d0d2344a9925de3` (2026-10-01), with its 0064/0065
choices and complete polish qualification. It reconciles `refresh.css`, the
marked token block and the related shared grammar into their owning style
entry points: compact/touch controls, paragraph rhythm, full rounded signal
edges, direction-aware disclosures, compact empty states and dialog rhythm,
scrolling and inset focus. `/refresh/` includes specimens for these roles.

This port added evidence from the same consumer, not a second consumer.
Space's routes, typography overrides, resizable shell, safe-area handling,
conversation state, native-host contract, dialog motion and deployment stay
with Space. Space adopts a separately verified exact Design commit and removes
only the rules and aliases that comparison proves redundant. No package
release or consumer deployment is implied.

The candidate refresh follows Space's composer and `corner-actions.css`
at `e5f43233`, checked against `kinra-mac` at `2c7a751`:
`KinraMac/Conversation/ComposerActionButton.swift` and
`KinraMac/Design/KinButton.swift`. The Mac's two bends share a radius;
the web keeps the inner bend independent of the surface. The readiness
flash and arrow rise are retired. The kick as a message leaves stays. At
that review both patterns remained candidates. The native implementation
provides visual evidence only.

On 2026-12-12 the [compatibility review](../registry/patterns/corner-action/README.md#compatibility-review)
confirmed the labelled responsibility in Space and Relay. The paired geometry
is Design's current expression of it. Relay still uses the earlier bend on
inline frames and deliberately keeps dialogs inset.

## Decisions

- **The principles are amended (2026-09-28, Blake).** Blake reopened
  `docs/principles.md` so that the whole system feels cohesive and
  integrated. It now carries soft layers with exact marks, a line as a signal
  rather than a divider, the corner, what light means, and the five motion
  verbs; `docs/composing.md` follows it. Step 3 brings the package classes
  into that grammar in unreleased source.
- **The corner action goes wherever the context calls for it (2026-09-28,
  Blake).** Any surface whose context has one primary action carries it in
  its end corner: composers, Kin's questions, dialogs' confirmations, search
  and command fields, and cards built around one action. A destructive
  confirmation takes the error tone there.
- **Both ends of a footer are corners (2026-10-04, Blake).** Cancel beside a
  flush confirmation read as another design. The way back now mirrors the
  confirmation, quiet and flush in the start corner; a footer with nothing to
  confirm ends in its close, quiet, in the end corner; framed forms and cards
  on a page take the corners too, in the tint; and a phone's dialog rests on
  the screen's foot with its keys reaching the edge. What stands between the
  corners stays an ordinary button. Kinra Space's decision 0079 is the
  evidence, and the labelled corner action carries it.
- **Optional motion modules enter with step 3 (2026-09-30).** The corner key
  carries a framework-free module because its interrupted stroke morphs and
  clipped fill need script. Every face renders from markup and CSS alone;
  the module has no dependencies, automatic initialization, global mutation,
  or network use, and it honors reduced motion. Contract verification imports
  it outside a browser to reject accidental startup work. It remains copied
  candidate source, not a stable component or shared application runtime.
- **Edges by meaning (2026-11-20, Blake).** The second port had given notices
  and toasts the live edge's shape, a line round both leading corners, as a
  still signal. Kinra Relay's polish pass found it reading as a bracket and
  drew every still accent as a short bar set in from the start. Blake kept
  both shapes and gave each one meaning: the line along an edge is work in
  flight, and a still block's tone is the bar, which notices and toasts now
  draw. The live edge is promoted to a stable registry pattern with Space and
  Relay as its consumers. The rule that every small thing is square narrows to
  the square marking state; a switch takes a control's radius.
