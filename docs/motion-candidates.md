# Motion words on trial

Words a product has needed and [the motion standard](motion.md) does not have
yet. A word here is not a term. It has no token, no other product should use
it, and it may change or go without a release. It joins the standard once a
second product needs it for the same thing, or leaves if one of the terms
turns out to say it.

A product that uses one says so in its own interface guide and takes its
timing from the term named here, so `kinra-check-motion` still passes.

## carry

Offered on 22 December 2026. One product uses it, on the web and in its
native app.

- **Meaning.** One thing is seen in two places, and goes from the first to
  the second.
- **Mechanics.** The second place is filled at once and holds its room, unseen
  for the length of the crossing. A copy starts at the first place's size and
  position, faint, and lands at the second's, solid by six tenths of the way.
  It moves by `translate` and `scale`, takes no pointer and is
  `aria-hidden="true"`. If the second place moves on the way, the copy goes to
  where it is now. It ends on a clock rather than on `animationend`, and then
  the thing itself is there.
- **Timing.** `--kin-motion-morph`, 320ms, in both registers.
- **Less motion.** The thing is in its second place at once.
- **Examples.** Something pointed at in a picture becoming its chip in the
  message being written. A card's picture becoming the full view it opens.
- **Counterexamples.** Something new arriving: appear. An icon changing:
  morph. A row moving within its list: surface. A whole page giving way to
  another: navigate. Two things that only look alike, which are two things.
- **Replaces.** Nothing.

### Why no term says it

| Term     | What it leaves out                                                                         |
| -------- | ------------------------------------------------------------------------------------------ |
| surface  | The thing stays the same element in the same place on the page. Here it changes both.      |
| morph    | A control's meaning changes where it stands. Here nothing changes meaning, only place.     |
| appear   | The content is new. Here the reader has just seen it, and where it came from is the point. |
| navigate | The reader moves. Here the thing does, and the page around it may stay.                    |

Navigate's zoom is the nearest: it opens something from where it was touched.
It is for the whole view, though, and a productive product has none.

### Rules it must keep

- **Caused** (2). Only the reader's own act sends something across.
- **Values never wait** (6). Focus, the draft and what a screen reader says
  have all changed before the copy leaves.
- **Interruptible** (12). A second crossing starts from where the thing is
  now, and never brings the first one back.
- **One thing moves per cause** (13). The first place does not also fade, and
  nothing follows the copy.

A window that is covered, or a tab that is hidden, may never draw a frame. The
second place is already right then, so a crossing nobody saw loses nothing.

### Open before it could be a term

- **Its family.** It is neither a control answering nor the reader moving. If
  it is Place, it should be 0ms in the productive register, and its one user
  needs it there. If it is Controls, it is fixed at 320ms, which fits how it
  is used now.
- **Its curve.** Morph starts gently, which suits a stroke that turns. A thing
  leaving a fingertip may want `out`. Compare both on `/motion/` at a tenth of
  the speed.
- **Distance.** Nobody has judged 320ms by eye across a large display. A long
  crossing may need a limit.
- **A shared helper.** The browser's view transitions do much of this, but
  their layer covers the page until they end. The one user has a small helper
  of its own instead. A second user should decide whether Design ships one.
