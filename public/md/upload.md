# Upload

A place to choose a file, or drop one onto the tile.

The page shows a 32px toolbar icon and a 96px tile, including a dragging frame. Source: `pages/Components/Upload.tsx`, `pages/Components/controls-specimens.css`, and `pages/Components/entry-specimens.css`. Page: https://topview-design.vercel.app/#components-controls/controls-upload.

## Purpose

A place to choose a file, or drop one onto the tile.

## When to use

pending.

## When not to use

pending.

## What to use instead

pending.

## States

The toolbar icon hover shows a 28px surface, `#3a3a3a`, radius `--radius-02` (8px). It scales from 0.9 to 1. Hover and `.is-active` set the icon color to `#fff`. Resting icon color is `--text-muted`.

The tile hover and focus-visible use a dashed border at white 30% and fill white 10%. The label switches to the hover line.

While a file is over the area, `.drop-frame.is-drag` is a 2px dashed `#9452FF` frame with fill `#9452FF` at 10%. The label switches to the drag line. In that state the tile hover returns to the resting tile border and fill.

Error is pending. A disabled upload is pending.

## Accessibility

The toolbar button sets `aria-label` to the upload label. The tile is a `<button>`. A name for the tile, and a keyboard map for the file drop, are pending.

`:focus` on the toolbar icon sets `outline: none`. A focus ring for that icon is pending. The tile uses `:focus-visible` for the hover colors above.

## Specimen

The toolbar frame is 32×32. The glyph is 16px.

The tile is 96×96. Radius is `--radius-04` (12px). The dashed border is 1px white 20%. Fill is white 5%. Text color is white 40%. The glyph is 20px. Gap is `--spacing-02` (4px).

The label is 10px / 12px. The resting label uses `--text-muted`. The hover and drag labels are `#ede9fe`.

The page copy is Upload, Click or drag, and Release to drop.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

From `pages/Components/light-mode.css`:

- The tile border is `--border-strong`, fill is `--surface`, and text is `--text-muted`.
- Hover and focus-visible use border `rgba(0, 0, 0, 0.42)` and fill `--fill`.
- While dragging, the tile hover returns to `--border-strong` and `--surface`.
- The hover and drag labels are `#6819E3`.

A light rule for the 28px toolbar hover surface is pending.

## Example

The upload specimen is https://topview-design.vercel.app/#components-controls/controls-upload.
