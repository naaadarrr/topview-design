# Buttons

Actions used on the main path, grouped by role.

The specimen source is `pages/Components/button-inventory.css` and `registry/button.css`. The page at https://topview-design.vercel.app/#components-button shows the same classes. This chapter follows that source.

## Purpose

Button styles in use on the main path, grouped by role.

## When to use

pending. The page groups the styles by role and does not say which variant to pick.

## When not to use

Do not invent a new variant, height, or radius.

## What to use instead

pending.

## States

Recorded from the specimen CSS. In light mode, under `html.light .buttonInventory[data-light-ready]`, `.product-button:disabled`, `.product-cta:disabled`, and `.cancel-board:disabled` use opacity 0.4 and `cursor: not-allowed`. A dark-mode disabled rule is not set on these classes. A loading rule is not set on these classes.

`prefers-reduced-motion: reduce` removes the transitions on `.product-cta`, `.danger-board`, `.neutral-board`, `.auth-link`, and `.cancel-board`.

## Accessibility

The specimen controls are native `<button type="button">` elements. The visible label is the word Button. A name and a keyboard map beyond the native button are pending. The light-mode disabled style is recorded under States.

Focus rules that exist in the specimen:

- `.product-cta:focus-visible` uses a 2px outline at white 70%, offset 2px. In light mode that outline color is `--topview-purple`.
- `.danger-board:focus-visible` uses a 2px `#141414` ring and a 4px `#f87171` ring. In light mode the inner ring is `--surface` and the outer ring is `--tv-danger-ink` (`#DC2626`).
- `.neutral-board:focus-visible` and `.ghost-board:focus-visible` in light mode use a 2px `--topview-purple` outline, offset 2px.
- `.cancel-board:focus-visible` uses `0 0 0 2px var(--text-muted, #8A8A8A)`. In light mode it is `0 0 0 2px var(--topview-purple)`.
- `.auth-link` has no focus-visible rule. `.product-button` sets `outline: none`. A link focus ring is pending.

## Variants

The 7 variants are primary, white, neutral, outline, ghost, danger, and link. The first row of the page renders each one without a size class.

| Variant | Class | Radius | Height in the source |
|---|---|---|---|
| primary | `.product-cta.cta-primary` | `--radius-02` (8px), from `.product-cta` | 39px when no size class is set. Size classes below override it. |
| white | `.product-cta.cta-white` | `--radius-02` (8px) | No fixed height. Padding is 10px 20px. Font is 16px. |
| neutral | `.product-button.neutral-board` | `--radius-02` (8px) | No fixed height. Padding is 8px 16px. Font is 14px / 20px. |
| outline | `.cancel-board` | `--radius-02` (8px) | No fixed height. Padding is 8px 16px. Font is 14px / 20px. |
| ghost | `.product-button.ghost-board` | `--radius-02` (8px) | 36px. |
| danger | `.product-button.danger-board` | `--radius-02` (8px) | No fixed height. Padding is 8px 16px. Font is 14px / 20px, weight 500. |
| link | `.product-button.auth-link` | `--radius-01` (6px) | `height: auto`. Font is 13px, weight 500, line-height 1.5. |

`--radius-01` is 6px and `--radius-02` is 8px in `index.css`.

The sized primary rows on the page are separate from the first row. Their labels are `28 / 8`, `32 / 8`, `36 / 8`, `40 / 8`, and `48 / 8`.

| Size class | Height | Padding | Type |
|---|---|---|---|
| `.size-h28` | 28px | 0 `--spacing-03` (8px) | 12px / 16px, weight 500 |
| `.size-h32` | 32px | 0 `--spacing-05` (16px) | 16px, weight 600 |
| `.size-h36` | 36px | 0 `--spacing-05` (16px) | 16px, weight 600 |
| `.size-h40` | 40px | 0 `--spacing-05` (16px) | 16px, weight 600 |
| `.size-h48` | 48px | 0 `--spacing-05` (16px) | 16px, weight 600 |

`.size-h28` is the extra-small tier: height 28px, width follows the label (`max-content`), side padding `--spacing-03` (8px), radius `--radius-02` (8px), type 12px / 16px, weight 500. The 32, 36, 40, and 48 rows keep the primary padding and 16px type.

`registry/button.tsx` maps `xs` / `sm` / `md` / `lg` / `xl` to those five classes. `size` is optional. When it is omitted, primary stays 39px.

The white button uses `rgba(255, 255, 255, 0.86)` and `backdrop-filter: blur(4px)`.

### Primary

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Hover sets the fill to `linear-gradient(180deg, var(--topview-purple) 0%, #9452FF 100%)`. Resting fill is `--topview-purple`. The inset top is `#a873ff` and the inset bottom is `#6317e3`.

### White

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Hover fill is `#fff`. Active fill returns to `rgba(255, 255, 255, 0.86)`. The inset bottom is `#c4c4c4`.

The source sets no fixed height. A measured 40px or 42px is not a spec value.

### Neutral

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Dark hover fill is `--fill` (`#2F2F2F`).

### Outline

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Dark hover fill is `rgba(255, 255, 255, 0.04)`.

### Ghost

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Dark hover fill is `rgba(255, 255, 255, 0.05)`.

### Danger

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Resting fill is `#dc2626`. Hover is `#ef4444`. Active returns to `#dc2626`.

### Link

Purpose, when to use, when not to use, and what to use instead are pending for this variant.

Hover adds an underline. Radius is 6px, not 8px.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

Button light values are copied from `pages/Components/button-inventory.css` and `pages/Components/light-mode.css`. Primary purple and danger red keep their fills.

- White inverts to `--text` with `#FFFFFF` text. Hover is `--text-secondary`. The inset bottom is `#000000`.
- Neutral fill is `#EFEFEF`, which is not one of the ten Gray roles. Hover is `#E6E6E6`. Active is `#DDDDDD`. Text is `--text`.
- Ghost text is `--text`. Hover fill is `rgba(0, 0, 0, 0.05)`.
- Outline text is `--text`. Hover fill is `rgba(0, 0, 0, 0.04)`.
- Link text is `--text`.
- Danger text is `#FFFFFF`.

## Example

The button page is https://topview-design.vercel.app/#components-button.

The source files are https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/button.tsx and https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/button.css.

## Do not

Do not invent a new variant, height, or radius.
