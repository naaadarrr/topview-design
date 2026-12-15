# Empty

The state shown when there is nothing to display.

The specimen is `.empty-nodata` in `pages/Components/entry-specimens.css` and `pages/Components/EmptyState.tsx`. Page: https://topview-design.vercel.app/#components-feedback/feedback-empty.

The page line says a 56px rounded tile with a folder icon, then the line under it.

## Purpose

The state shown when there is nothing to display.

## When to use

pending.

## When not to use

pending.

## What to use instead

pending. A surface that is still loading is Skeleton, in the Toast chapter.

## States

Hover, focus, disabled, and error are pending. The specimen is a static tile and a line.

## Accessibility

The tile is `aria-hidden="true"`. The line is text. A name for the empty region is pending.

## Specimen

The tile is 56×56. Radius is `--radius-05` (16px).

The folder glyph is 24px, white 55%, stroke 1.5.

The line is 14px / 20px, weight 400, `rgba(255, 255, 255, 0.30)`, `--spacing-05` (16px) under the tile.

The page copy is "No results available".

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

From `pages/Components/light-mode.css`:

- The tile fill is `--border-subtle`. The dark sheen and the gradient edge are hidden.
- The shadow is `inset 0 0 0 1px var(--border-strong), 0 1px 2px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(0, 0, 0, 0.06)`.
- The glyph and the line are `#737373`.

## Example

The empty specimen is https://topview-design.vercel.app/#components-feedback/feedback-empty.
