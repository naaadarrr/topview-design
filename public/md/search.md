# Search

A search field for finding content. One variant shows the shortcut chip, and one leaves it out.

The specimen is `.search-field` in `pages/Components/controls-specimens.css`, on https://topview-design.vercel.app/#components-controls/controls-search.

## Purpose

A search field for finding content. One variant shows the shortcut chip, and one leaves it out.

## When to use

pending. A long menu with a field at the top is Search select, in the Forms chapter.

## When not to use

pending.

## What to use instead

pending.

## States

Hover and focus keep the resting fill. The dark rule sets hover, `:focus-within`, and `.show-focus` to `--background`.

`.is-disabled` sets opacity 0.5 and `pointer-events: none`. The specimen input can be `disabled`, and then `tabIndex` is -1. Error is pending.

## Accessibility

The input is `type="search"` and its `aria-label` is the placeholder. The shortcut `<kbd>` is `aria-hidden="true"`.

## Specimen

Height is 40px. Width is `min(320px, 100%)`. Radius is `--radius-pill`. Gap is `--spacing-03` (8px).

Padding is `0 var(--spacing-03) 0 var(--spacing-04)`. The variant with no shortcut uses `padding-right: var(--spacing-04)`.

The icon is 16px, white 40%.

The input is 14px / 20px, `#fff`. Placeholder is white 40%. The caret is `#9452FF`. Selection is `--topview-purple` with white text.

Resting fill is `--background`. The `::before` layer is `linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.55) 100%), #181818`. There is no blur.

The shortcut chip is 22px tall, padding `0 5px`, radius `--radius-01` (6px), fill `#1a1a1a`, text `#c8c8c8`, 12px. A symbol glyph inside it is 15px.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `tokens/generated/tokens.css` (imported by `index.css`) switches the `--tv-color-*` variables (and their legacy short-name aliases) to the light hexes in the Color role table.

From `pages/Components/light-mode.css` and `pages/Components/search-field.css`:

- Border is transparent. Fill is translucent white `rgba(255, 255, 255, 0.4)`. Background image is none. Backdrop filter is `--tv-material-frost-thin-filter` (`blur(12px) saturate(1.3)`). With `prefers-reduced-transparency: reduce`, the fill is solid `#FFFFFF` and the blur is off.
- Resting shadow is `0 2px 6px -5px rgba(0, 0, 0, 0.1)`.
- Hover and focus keep the resting fill `rgba(255, 255, 255, 0.4)`, a transparent border, and the resting shadow.
- `::before` sits `1px` inside the edge. It draws white radial highlights along the top and bottom edges, a faint shade toward the sides, and white inset highlights: `radial-gradient(85% 45% at 42% 0, rgba(255, 255, 255, 0.85), transparent 100%)`, `radial-gradient(82% 42% at 55% 100%, rgba(255, 255, 255, 0.85), transparent 100%)`, `radial-gradient(closest-side, transparent 25%, rgba(0, 0, 0, 0.03) 70%, transparent 100%)`, with `inset 0 1px 1px rgba(255, 255, 255, 0.9), inset 0 -1px 2px rgba(255, 255, 255, 0.7)`.
- `::after` is a directional 1px rim cut with a mask (`padding: 1px`): `conic-gradient(rgba(0, 0, 0, 0.07) 0deg, rgba(0, 0, 0, 0.05) 45deg, rgba(0, 0, 0, 0.24) 90deg, rgba(0, 0, 0, 0.11) 120deg, rgba(0, 0, 0, 0.12) 135deg, rgba(0, 0, 0, 0.09) 180deg, rgba(0, 0, 0, 0.05) 225deg, rgba(0, 0, 0, 0.24) 270deg, rgba(0, 0, 0, 0.10) 300deg, rgba(0, 0, 0, 0.10) 315deg, rgba(0, 0, 0, 0.07) 360deg)`. It is darkest on the left and right caps and lightest at the top and bottom centers. Its shadow is none.
- Text is `--text`. Placeholder, icon, and shortcut text are `--text-muted`. The search icon keeps its 16px size, and its stroke width is `1.5` in light mode.
- The shortcut chip fill is `--surface`, with an inset 1px `--border-subtle` shadow.

## Example

The search specimen is https://topview-design.vercel.app/#components-controls/controls-search.
