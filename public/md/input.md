# Input area

A multi-line field for writing longer text.

The specimen is `.prompt-surface` in `pages/Components/controls-specimens.css`, on https://topview-design.vercel.app/#components-controls/controls-input.

## Purpose

A multi-line field for writing longer text.

## When to use

pending.

## When not to use

pending.

## What to use instead

pending. A single-line value, including the login email and password, is the Field specimen.

## States

The textarea sets `outline: none`. No separate dark focus chrome is set on `.prompt-surface`. Disabled and error are pending.

The textarea grows with its content in the specimen (`scrollHeight`). `min-height` is 240px, and 192px when the viewport height is at most 900px.

## Accessibility

The specimen textarea has no accessible name. pending.

## Specimen

Width is 416px, max-width 100%. The page comment derives 416px from a 448px column minus 16px padding on each side. The surface has no width token of its own.

Radius is `--radius-05` (16px) on the shell and the textarea.

Border is 1px `rgba(255, 255, 255, 0.04)`. Fill is `rgba(255, 255, 255, 0.08)`.

Padding is `--spacing-03` `--spacing-04` (8px 12px). Type is 14px / 20px. Text is `#fff`. Placeholder is white 40%. The caret is `#9452FF`. Selection is `--topview-purple` with white text.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

From `pages/Components/light-mode.css`:

- Border is `rgba(0, 0, 0, 0.06)`. Fill is `--fill`. The dark bottom glow (`::before`) is hidden.
- Focus keeps that same fill.
- Text is `--text`. Placeholder is `--text-muted`.

## Example

The input specimen is https://topview-design.vercel.app/#components-controls/controls-input.
