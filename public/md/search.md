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

- Border is transparent. Fill is `--surface`. Background image is none. Backdrop filter is none.
- Resting shadow is `inset 0 1px 0 #FFFFFF, inset 0 -1px 0 var(--border-subtle), 0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 24px rgba(0, 0, 0, 0.07)`.
- Hover and focus keep `--surface` and a transparent border.
- `::before` is `linear-gradient(180deg, var(--surface) 0%, var(--surface) 55%, var(--surface-raised) 100%)`.
- `::after` background is none. Its shadow is `inset 0 0 0 1px var(--border-subtle), inset 0 1px 0 #FFFFFF, inset 0 -1px 0 rgba(209, 213, 220, 0.6)`.
- Text is `--text`. Placeholder, icon, and shortcut text are `--text-muted`.
- The shortcut chip fill is `--surface`, with an inset 1px `--border-subtle` shadow.

## Example

The search specimen is https://topview-design.vercel.app/#components-controls/controls-search.
