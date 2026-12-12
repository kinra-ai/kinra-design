---
name: kinra-motion
description: Applies Kinra's motion standard, which ships with @kinra/web, to anything that moves in a Kinra product, and checks it with kinra-check-motion and the product's copy of the motion guard. Use for a transition, an animation, a motion token, a signature or a request to make something move.
argument-hint: "<what should move>"
---

Work on the motion in «$ARGUMENTS», or the motion under discussion. Kinra's
motion standard ships with Design at the version this product pins:
`node_modules/@kinra/web/docs/motion.md`, under the folder whose
`package.json` depends on `@kinra/web`. That is the project's root or a
folder within it, such as `frontend/`; this skill's link in `.kin-go/skills/`
leads into the same package. This skill only routes through it: take every
word, value and rule from that file, never from memory or from general
motion advice, including kin-go's own `motion` skill where they differ. If no
installed copy can be read, say so and stop.

1. **Read the standard.** Read "Read this first", "Should it move?", "Rules",
   "Less motion" and "Checking it" in `motion.md`, and "Motion has a cause"
   in `principles.md` beside it. Read the glossary entry of every term you
   use, with its examples and counterexamples. Say "motion"; "animation" is
   the browser's object.
2. **Read the product's own motion.** Find where it sets `data-kin-motion`,
   whether it moves anything from script through `@kinra/web/motion`, and its
   interface guide's list of its signatures and continuous motions.

3. **Apply it.**
   - Walk "Should it move?" in order and write down the cause, the family
     and the term. When the request is in the "Asked for" table, give its
     answer. When no term fits, nothing moves, or it is a signature of the
     product's own, or the gap goes to Design. Never coin a motion word or a
     token of the product's own for it.
   - Use the term's `--kin-motion-<term>` pair, or `--kin-duration-<term>`
     with its curve token, and its mechanics from the glossary. No literal
     duration, delay or curve; never follow a pair with another curve.
   - Content and place take the register from the nearest `data-kin-motion`,
     which the product sets on its root or a subtree and a component never
     does. Check a component that can sit in either register in both. To
     retime a term for a subtree, set it on an element that carries
     `data-kin-motion`, as "Families and registers" describes.
   - Script takes its timing from `motion(term, element)` in
     `@kinra/web/motion`, read from the element it moves, and `reduced()`
     replaces a media query of the product's own. Never copy Design's numbers
     into a module.
   - Arrivals are from-only and content is whole with every animation
     cancelled. An exit runs to hidden, moves focus and modality when it
     starts, and removes the element on `animationend`. Design's dialogs,
     drawers and popovers already leave; do not add an exit to them.
   - Less motion comes from the register and Design's base styles. Do not add
     a reduced-motion block that only repeats them; give a loop its still
     form.
   - When adapting a pattern, check "Signatures" before carrying over a
     gesture from an older copy.
   - A signature of the product's own is defined once, with a comment that
     begins `signature:` and states the six things "Signatures" lists, and is
     added to the product's interface guide.
   - Never edit anything under `node_modules/@kinra/web`. A new term, value,
     curve or word is a change to Design, which Blake decides: write it up
     with the reason and what it replaces, for Design, and do not work around
     it here.

4. **Check it.**
   - `npx kinra-check-motion --strict` over the product's source folders, as
     its own check runs it where it has one. It exits 0 when clean, 1 with
     problems and 2 when it cannot read.
   - The product's copy of the motion guard, `motion-guard.spec.js`, taken
     from Design at the pinned tag with its adapt block filled in, run with
     the product's own Playwright. Where the product has none, say so and
     offer to add it.
   - The product's own checks and tests.
   - See it move: run the product and capture frames, at full motion and with
     less motion, as kin-go's `motion` skill describes in its supporting file
     `references/frames.md`, read through load_skill, and look at them with
     look_at_images. Design's reference site plays every term on `/motion/`
     to compare against; it is in Design's repository, not in the package.

Report the cause, the term and register, the tokens or signature used, the
checks run with their results, and what you saw in frames. Name anything
judged from source alone, and any change that has to go to Design.
