# Toast

Toast places feedback at the top of the page. Empty sits on this Feedback page after Skeleton.

## Allowed

Toast appears at the top of the page.

Tones are Success, Error, Warning, and Info. The tones stay on the full toast.

Toast has three content variants. The full toast has an icon, a title, and a body. Another variant has an icon and a title. A short prompt has no icon and one line of text. It uses the same toast as Success, follows the width of its text, stacks like Success on repeated clicks, and appears at the top of the page. The page shows the three content variants in three separate modules.

Radius for toast stays 待定. Locked Alert D is 16px. Several product UIs use 18px with no Board token.

A white toast is an inverse layer, not the light theme.

## Example

The alert specimen is https://topview-design.vercel.app/#components-feedback/glass-alert.

## Do not

Do not copy the toast dock as glass.

## Skeleton

### When to use

Use a skeleton while a surface is loading.

### Allowed

Skeleton is drawn from the content's own layout: a bar for each line of text and a block for each image or control. The fill is white 4.5% (`rgb(255 255 255 / 0.045)`) and the highlight is white 9%. A slow shimmer crosses the bars and holds still under reduced motion. There is no border. Radius is --radius-03. On a light stage (`html.light`) the fill is black 6% (`rgb(0 0 0 / 0.06)`) and the highlight is black 11% (`rgb(0 0 0 / 0.11)`), on a `#FAFAFA` card with a `#E5E5E5` edge.

### Example

Wrap the content in the Skeleton component from the registry. Account loading uses `.skel-account` and `.skel-account-icon` around it.

### Do not

Do not add a border to the skeleton bars.
