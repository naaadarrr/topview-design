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

Skeleton is drawn from the content's own layout: a bar for each line of text and a block for each image or control. The fill is white 4.5% (`rgb(255 255 255 / 0.045)`) and the highlight is white 9%. A slow shimmer crosses the bars and holds still under reduced motion. There is no border. Radius is --radius-03. On a light stage (`html.light`) the fill is `--border-subtle` (`#E5E5E5`) and the highlight is `#D6D6D6`, on a `#FFFFFF` card with a `#E5E5E5` edge. `registry/skeleton.css` copies those light values.

### Example

Wrap the content in the Skeleton component from the registry. Account loading uses `.skel-account` and `.skel-account-icon` around it.

### Do not

Do not add a border to the skeleton bars.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `tokens/generated/tokens.css` (imported by `index.css`) switches the `--tv-color-*` variables (and their legacy short-name aliases) to the light hexes in the Color role table.

Skeleton light fill and highlight are in the Allowed section above. `.skel-figure figcaption` is `--text-muted`. `.skel-dock` and `.skel-account` fill is `--surface` with an inset `--border-subtle` rim. `.skel-icon` and `.skel-line` fill is `--border-subtle`.

A white toast is an inverse layer, not the light theme. Light toast fill is `--surface`, text is `--text`, and shadow is `0 0 0 1px var(--border-subtle), 0 1px 2px rgba(0, 0, 0, 0.06), 0 10px 28px -4px rgba(0, 0, 0, 0.10)`. Title is `--text`. Body is `--text-muted`. The dark frost (`::before`) is hidden. Toast trigger light rules match the overlay trigger: `--text`, black rim, hover `rgba(0, 0, 0, 0.04)`, focus `--topview-purple`. Toast icon colors in light mode, from `pages/Components/light-mode.css`, are success `#15803D`, warning `#B45309`, error `#DC2626`, and info `#1D4ED8`.
