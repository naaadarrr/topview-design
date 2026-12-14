# Slider

A control for setting a value along a range.

The specimen is `.board-slider` in `pages/Components/controls-specimens.css` and `BoardSlider` in `pages/Components/Controls.tsx`. The page shows three tracks: medium, medium with ticks, and small. Page: https://topview-design.vercel.app/#components-controls/controls-slider.

The specimen range is 1 to 4. That range is the sample, not a product limit. A minimum, maximum, or step other than those is pending.

## Purpose

A control for setting a value along a range.

## When to use

pending.

## When not to use

pending.

## What to use instead

pending.

## States

`.is-disabled` sets the thumb to opacity 0.5 and `pointer-events: none`, and the root `tabIndex` to -1. The page does not show a disabled track. Error is pending.

The current tick is weight 500 and `#fff`. Other ticks are white 40%.

## Accessibility

The root has `role="slider"`, `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`. Arrow Right and Arrow Up add 1, clamped to the max. Arrow Left and Arrow Down subtract 1, clamped to the min. An accessible name is pending.

## Specimen

| | Medium | Small |
|---|---|---|
| Root height | 16px | 12px |
| Track height | 4px | 2px |
| Thumb | 16px | 12px |

Track radius is `--radius-pill`. Track fill is `rgba(255, 255, 255, 0.15)`. Range fill is `#9452ff`. Thumb fill is `#fff`, radius `--radius-pill`.

Ticks are 11px / 16px, 4px under the track (`--spacing-02`).

The track width is 100%, max-width 320px.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

From `pages/Components/light-mode.css`:

- Track fill is `rgba(0, 0, 0, 0.1)`.
- Thumb shadow is `0 0 0 1px var(--border-strong), 0 1px 3px rgba(0, 0, 0, 0.15)`.
- Tick color is `#737373`. The current tick is `--text`.
- The range fill has no separate light rule, so it stays `#9452ff`.

## Example

The slider specimen is https://topview-design.vercel.app/#components-controls/controls-slider.
