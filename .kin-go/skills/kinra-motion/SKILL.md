---
name: kinra-motion
description: Applies Kinra's motion standard (docs/motion.md) to anything that moves in Design, or changes the standard itself, and checks the result with the motion check, the guard and the /motion/ lab. Use for a transition, an animation, a motion token, a signature or the lab.
argument-hint: "<what should move, or the change to the standard>"
---

Work on the motion in «$ARGUMENTS», or the motion under discussion.
`docs/motion.md` is the standard and this skill only routes through it: read
it, and take every word, value and rule from it, never from memory or from
general motion advice, including kin-go's own `motion` skill where they
differ. Products get their own version, `skills/kinra-motion`, which ships
in the package: a change here that applies to products too belongs in both.

1. **Read the standard.** Read "Read this first", "Should it move?", "Rules"
   and "Less motion" in `docs/motion.md`, and `docs/principles.md`'s "Motion
   has a cause". Read the glossary entry of every term you use, with its
   examples and counterexamples. Say "motion"; "animation" is the browser's
   object.
2. **Choose the path.** Applying the standard to a style, a component, a
   registry pattern, the Svelte layer or the reference site is step 3. A new
   term, a changed value or curve, a deprecation, a new signature of
   Design's own, or a correction is a change to the design system: step 4.

3. **Apply it.**
   - Walk "Should it move?" in order and write down the cause, the family
     and the term. When the request is in the "Asked for" table, give its
     answer. When no term fits, nothing moves, or it is a signature, or the
     gap goes to Blake as a change to the standard.
   - Use the term's `--kin-motion-<term>` pair, or `--kin-duration-<term>`
     with its curve token, and its mechanics from the glossary. No literal
     duration, delay or curve; never follow a pair with another curve.
   - Content and place take the register from the nearest `data-kin-motion`,
     which a page or product sets and a component never does. Check a
     component that can sit in either register in both.
   - Script takes its timing from `motion(term, element)` in `src/motion/`,
     read from the element it moves, never from the root and never copied
     into a module.
   - Arrivals are from-only and content is whole with every animation
     cancelled. An exit runs to hidden, moves focus and modality when it
     starts, and removes the element on `animationend`.
   - Less motion comes from the register and `base.css`. Do not add a
     reduced-motion block that only repeats them; give a loop its still form.
   - When adapting a pattern, check "Signatures" before carrying over a
     gesture from an older copy.
   - A signature is defined once, with a comment that begins `signature:`
     and states the six things "Signatures" lists.

4. **Change the standard.** The vocabulary, the registers and their
   calibration are Blake's decisions: propose the change with the reason and
   what it replaces, and wait for him before writing it.
   - A value or curve changes in `src/styles/tokens.css` and in the
     standard's tables together; the tables are tested against the tokens.
   - A token added or renamed goes into `scripts/public-tokens.json` in the
     same change. A deprecated token keeps its value for at least one minor
     release, and the deprecated table keeps its markers and columns, which
     `kinra-check-motion` reads.
   - A correction is added only when no entry already teaches its rule. A
     retired word goes in "Words we retired". Record Blake's decision under
     "Decisions" with its date.
   - Calibrate by eye on `/motion/calibrate/` before a value is proposed.

5. **Check it.**
   - `npm run check:motion`, which runs the check with `--strict` over
     `src/styles` and `registry`, then `npm run check` (or
     `npm run verify` for anything beyond documentation).
   - The motion browser tests, which serve the built reference site:
     `npm run build:reference`, then `npx playwright test motion`.
   - Replay it on `/motion/` in the reference site (`npm run dev`) at a tenth
     of its speed, in both registers and with less motion. Where you cannot
     watch, capture frames as kin-go's `motion` skill describes in its
     supporting file `references/frames.md`, read through load_skill, and
     look at them with look_at_images.

Report the cause, the term and register, the tokens or signature used, the
checks run with their results, and what you watched or captured, at what
speed. Name anything judged from source alone. Releasing or pushing needs
Blake's approval.
