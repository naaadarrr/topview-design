# Modal

A spacious overlay for browsing, filtering, and selecting rich items.

The shell is `registry/modal.css`. The specimen content is `pages/Components/ModalSpecimen.tsx` and `pages/Components/overlays-specimens.css`. Page: https://topview-design.vercel.app/#components-overlays/overlays-modal.

Do not use a frost tier on a Modal. That rule is in the Glass chapter.

## Purpose

A spacious overlay for browsing, filtering, and selecting rich items.

## When to use

Use a modal for this wide overlay: a title, a close icon, and a list. One variant has no footer and applies the choice on click. Another has a footer with Cancel and Apply. A third has that footer with one Apply button on the right.

## When not to use

Use a dialog for a short confirmation or input.

## What to use instead

A short confirmation or input uses Dialog. See the Overlays chapter.

## States

The close control is transparent, then white 10% on hover, with text white 70%. Rows hover and the selected row use `--fill`.

The panel enters over `--dur-slow` (250ms) on `--ease-enter`. `prefers-reduced-motion: reduce` drops the panel and backdrop animation and the close transition.

Disabled and error are pending.

The specimen stage sets the backdrop to transparent so the stage is not dimmed. The component backdrop is `--overlay`.

## Accessibility

The panel is `role="dialog"` and `aria-modal="true"`, labelled by the title. The close button `aria-label` is the close label. The backdrop and Escape call close. Both default to on. Focus moves into the panel when `autoFocus` is true, which is the component default. The specimen turns that on after the modal is reopened.

Rows are `role="radio"` with `aria-checked`, inside `role="radiogroup"`. The row focus outline is 2px white 60%, offset 2px. In light mode that outline is `--topview-purple`.

## Specimen

Width is `min(var(--tv-modal-width, 540px), 100%)`. Radius is `--radius-06` (20px).

The scrim in the component is `--overlay`. Outer padding is `--spacing-06` (24px).

Header, body, and footer padding use `--spacing-05` (16px). The title is 16px / 22px, weight 600, `--text`.

The close control is 28×28. The icon is 16px. Radius on the close control is `--radius-pill`.

The row radius is `--radius-04` (12px). Row gap inside the row is `--spacing-04` (12px). List gap is `--spacing-02` (4px). The icon well is `--spacing-08` (40px), radius `--radius-02` (8px), fill `--surface`, border `--border-subtle`.

The row title is 14px / 20px, weight 600. Tags and body are 12px / 16px. Tags use `--text-secondary`. Body uses `--text-muted`.

Footer actions are `--spacing-07` (32px) tall. Cancel uses the neutral button. Apply uses the white button. The gap is `--spacing-03` (8px).

The page shows three types. No footer applies the choice on click. Cancel and Apply keeps the choice on the left and both buttons on the right. One button keeps that footer and that Apply button, with no Cancel.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

From `pages/Components/light-mode.css`:

- The panel fill is `--surface`. Text is `--text`. The dark bottom glow is hidden.
- The panel shadow is `0 1px 2px rgba(0, 0, 0, 0.06), 0 20px 48px -8px rgba(0, 0, 0, 0.16)`.
- The 1px edge (`::after`) is `--border-subtle`.
- The close icon is `--text-muted`. Hover fill is `rgba(0, 0, 0, 0.06)` and the icon is `--text`.
- Hovered and selected row body text is `color-mix(in srgb, var(--text-muted) 70%, var(--text))`.

## Example

The modal specimen is https://topview-design.vercel.app/#components-overlays/overlays-modal.

The source is https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/modal.tsx and https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/modal.css.
