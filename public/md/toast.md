# Toast

Toast places feedback at the top of the page and keeps the two skeleton fills separate.

## Allowed

Toast appears at the top of the page.

Tones are Success, Error, Warning, and Info. The page shows a title-only card next to the two-line card.

A short prompt is a single line with no icon. It uses the same toast as Success and appears at the top of the page.

Radius for toast stays 待定. Locked Alert D is 16px. Several product UIs use 18px with no Board token.

A white toast is an inverse layer, not the light theme.

## Example

The alert specimen is https://topview-design.vercel.app/#components-feedback/glass-alert.

## Do not

Do not copy the toast dock as glass.

## Skeleton

### When to use

Use a skeleton while a surface is loading. The two fills stay separate.

### Allowed

Dock chrome uses fill `#2a2a2a`, border `#232323`, and radius 10. It pulses. The specimen dock is 244px wide and shows 4 rows in the first section. The icon is 24px with radius 8. The line is 14px tall with radius 10. `.skel-pulse` runs for 2s on `cubic-bezier(0.4, 0, 0.6, 1)` and fades to opacity 0.5. The pulse stops when `prefers-reduced-motion` is reduce.

Account loading uses `rgba(255, 255, 255, 0.045)`. It has no border and no pulse. The icon is 40px and the bar is 40px tall. Both use radius 10.

### Example

Dock chrome uses `.skel-dock`, `.skel-icon`, `.skel-line`, and `.skel-pulse`.

Account loading uses `.skel-account`, `.skel-account-icon`, and `.skel-account-bar`.

### Do not

Do not average the two fills. Do not describe a third family.
