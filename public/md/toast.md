# Toast

Toast places feedback at the top of the page.

Empty has its own chapter: [Empty](https://topview-design.vercel.app/md/empty.md).

## Toast

### Purpose

A short message that appears at the top of the page.

### When to use

pending. The page places it at the top after the trigger is clicked.

### When not to use

Do not copy the toast dock as glass.

### What to use instead

pending.

### States

Tones are Success, Error, Warning, and Info. The tones stay on the full toast. The rendered `.glass-toast` radius is `--radius-05` (16px).

### Accessibility

pending.

## Allowed

Toast appears at the top of the page.

Tones are Success, Error, Warning, and Info. The tones stay on the full toast.

Toast has three content variants. The full toast has an icon, a title, and a body. Another variant has an icon and a title. A short prompt has no icon and one line of text. It uses the same toast as Success, follows the width of its text, stacks like Success on repeated clicks, and appears at the top of the page. The page shows the three content variants in three separate modules.

The rendered `.glass-toast` radius is `--radius-05` (16px).

A white toast is an inverse layer, not the light theme.

## Example

The alert specimen is https://topview-design.vercel.app/#components-feedback/glass-alert.

## Do not

Do not copy the toast dock as glass.

## Skeleton

### Purpose

A placeholder shown while content is loading.

### When to use

Use a skeleton while a surface is loading.

### When not to use

Do not add a border to the skeleton bars.

### What to use instead

pending. A surface with nothing to show is Empty.

### States

The shimmer holds still under reduced motion. Error is pending.

### Accessibility

pending.

### Allowed

Skeleton is drawn from the content's own layout: a bar for each line of text and a block for each image or control. The fill is white 4.5% (`rgb(255 255 255 / 0.045)`) and the highlight is white 9%. A slow shimmer crosses the bars and holds still under reduced motion. There is no border. Radius is --radius-03. On a light stage (`html.light`) the fill is black 6% (`rgb(0 0 0 / 0.06)`) and the highlight is black 11% (`rgb(0 0 0 / 0.11)`), on a `#FAFAFA` card with a `#E5E5E5` edge.

### Example

Wrap the content in the Skeleton component from the registry. Account loading uses `.skel-account` and `.skel-account-icon` around it.

### Do not

Do not add a border to the skeleton bars.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

Skeleton light fill and highlight are in the Allowed section above. A white toast is an inverse layer, not the light theme. Toast icon colors in light mode, from `pages/Components/light-mode.css`, are success `#15803D`, warning `#B45309`, error `#DC2626`, and info `#1D4ED8`.
