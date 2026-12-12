# Corner action

**Stable registry source since 2026-12-12.** A labelled button finishes a
framed task at its reading end. Copy the HTML and CSS alongside
`@kinra/web/styles`, or use the [manifest](../../registry.json) for individual
imports. Include `base.css` for the reset and reduced motion and `type.css`
for the example's text. The pattern needs no script.

## Compose the foot

Apply `kin-pattern-corner-action` to the frame and
`kin-pattern-corner-action__footer` to its last row. Pad the body separately.
The footer stretches from edge to edge. Give it the frame's available width
even when a parent would otherwise size itself to its contents.

Use direct children in reading and tab order.

1. An optional quiet `kin-pattern-corner-action__key` with
   `data-corner="start"` turns back (Cancel, Back or Decline).
2. An optional ordinary button or caption sits beside the confirmation.
   Group several extras in one wrapping cluster. Below 36rem of footer width
   the middle of a pair moves above both keys. Keep this group short and
   independent of the order of the decision.
3. The final `kin-pattern-corner-action__key` is the confirmation. Use
   `kin-button--primary` for the tint inside a card or surface and the fill
   inside a modal, or `kin-button--danger` for a destructive commitment.
   With nothing to confirm, use a single `kin-button--quiet` Close or Done.

Keys keep the UI type and control feedback of `.kin-button`. Their whole
ground answers a press. Labels wrap, the keys share the taller height, and
keyboard focus draws inside each edge. Use ordinary controls for peers,
navigation and toolbars. A ghost button has no ground to draw a corner.

## Match the frame

The outside bend takes `--kin-pattern-action-radius`, initially the layer
radius, or the panel radius on a raised card, raised surface or dialog.
For another frame set that property to its actual lower radius. For example,
give a square editor both `--kin-pattern-action-radius: 0px` and
`border-radius: var(--kin-pattern-action-radius)`. The opposite inside bend
keeps `--kin-radius-sheet`. The two remaining corners stay square. Both keys
mirror automatically with the frame's direction.

The product owns label, validation, submission, dialog focus and dismissal.
Use a native button with an explicit type. Explain a disabled action nearby.
While busy, block repeat activation, set `aria-busy="true"`, name the work
in the label and announce progress in a separate status. With
`aria-disabled="true"` the product must also suppress activation. Keep safe
area padding inside the key on a phone that reaches the glass.

## Compatibility review

Compared with Design `3715787` on 2026-12-12, two web products use the same
labelled action to finish a framed task.

- **Space** at `ba5b0cf4` marks the ends explicitly in `Decision.svelte`,
  `RenameSession.svelte` and `ModelPicker.svelte`. Its
  `src/styles/corner-actions.css` (decisions 0053 and 0079) supplies mirrored
  bends, inset focus, flexible labels and a narrow row for alternatives.
  Nested toolbars, disabled reasons and phone insets stay local.
- **Relay** at `9b1df892` owns the renamed 0.7 copy in
  `src/lib/styles/corner.css`. Under `src/lib/`, `FactForm.svelte` pairs
  Cancel with Add fact or Keep correction, and `ThreadPage.svelte` ends a
  reply with Post reply beside ordinary alternatives. Both share the outer
  edge, flexible sizing and inset focus. Relay predates the inner bend and
  deliberately restores inset buttons in dialogs. Neither the new curve
  nor flush dialogs are claimed as Relay adoption.
- **Mac** at `868fffa` mirrors the diagonal pair in `KinCornerKeyLook` in
  `KinraMac/Design/KinButton.swift`, using one radius for both turns. This
  native visual precedent does not count as web adoption of either pattern.

The root, footer and key classes, default end, start marker, radius input
and mirrored geometry now follow the [compatibility policy](../../../docs/releasing.md#versioning).
Removing or renaming a part or changing those meanings is breaking. Products
still own their copies. See [adoption](../../../docs/adoption.md#labelled-corner-actions).
