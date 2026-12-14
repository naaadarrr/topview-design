# Glass

Glass is a material family named frost. It has three tiers, set by the --material-frost-* tokens and used through three classes.

## Materials

### When to use

Glass is a material, not a layer. It needs content behind it. Without that, use the solid fill of that layer.

Use it on cards, and on small controls that sit over content. Pick one tier.

### Tiers

| Tier | Class | Dark fill | Blur and saturate | Use |
|---|---|---|---|---|
| frost-thin | `.material-frost-thin` | #131313 at 60% | 12px, 1.3 | Small controls over images or media: icon buttons, carousel arrows, segmented controls. |
| frost | `.material-frost` | #131313 at 82% | 24px, 1.5 | Cards and hover cards. This is the default tier. |
| frost-thick | `.material-frost-thick` | #131313 at 92% | 40px, 1.6 | Floating panels that must keep text readable: toolbars, info cards. |

The base is one color, #131313 (`--surface`). Only the opacity changes between tiers. Blur and saturate grow with the tier.

In light mode the fill is white at 56%, 76%, and 90%. The edge runs from #D1D5DC to #E5E5E5. Text is `--text`.

### Tokens

Foundation tokens live in index.css, dark in `:root` and light in `html.light`.

- `--material-frost-thin-bg`, `--material-frost-bg`, `--material-frost-thick-bg`: the fill of each tier.
- `--material-frost-thin-filter`, `--material-frost-filter`, `--material-frost-thick-filter`: blur and saturate of each tier.
- `--material-frost-edge`: the 1px gradient edge. Dark is white 12% at the top and white 5% at the bottom.
- `--material-frost-highlight`: the inner top highlight, `inset 0 1px 0` at white 8% in dark.
- `--material-frost-text`: the text color, the same as `--text`.
- `--material-frost-solid`: the solid fill for the fallback. It is #131313 in dark and #FFFFFF in light.

### Use

Add one class to the element: `.material-frost-thin`, `.material-frost`, or `.material-frost-thick`. The class sets the fill, the blur (`backdrop-filter` and `-webkit-backdrop-filter`), the highlight, and the 1px edge. The edge is drawn on `::after`.

A component that owns a locked edge on `::after` adds `.material-rim-own` and keeps its own edge. The board card and the Frost hover card (`.hover-seedance`) do this.

The carousel arrow and the module icon keep their top and bottom highlight bars. Their 1px edge is a ring that is brightest at the top and bottom and fades at the sides. In dark mode a white 3% layer sits on the thin fill. These belong to the arrow and the icon only.

### Fallback

When the user asks for less transparency (`prefers-reduced-transparency: reduce`), and when the browser has no `backdrop-filter`, every tier falls back to the solid fill and drops the blur. Dark is #131313. Light is #FFFFFF.

### Where it is used

- `.arrow-final` and `.module-icon`: frost-thin.
- The board card on the Display page: frost.
- Frost hover card (`.hover-seedance`): frost. Glass (`.hf-tile`), Poster (`.hover-poster`), and Flat (`.hover-quickstart`) do not use it.

### Example

The source is https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/material.css.

The page is https://topview-design.vercel.app/#glass.

### Do not

Do not use a frost tier on a Modal, Dialog, menu, or Popover. They keep their own backgrounds.

Do not copy `.material-plate` or the toast dock. Do not invent a new glass.

The circular glass arrow is banner-only. Do not reuse it as a general control.
