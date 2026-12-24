# Icons

Icons copied from the product. The grid is 16px. The sizes are xs 14, sm 16, md 18, lg 20, and xl 24.

Page: https://topview-design.vercel.app/#icons.

## Purpose

Icons copied from the product, at the sizes on this page.

## When to use

pending. Use an icon that is already in a group below.

## When not to use

Do not invent an icon.

Don't give individual icon paths a semi-transparent stroke or fill. Where paths overlap, the transparency stacks and the joints look lighter or darker. To soften an icon, set the opacity on the whole SVG, or use the solid color it would appear as over its real background.

## What to use instead

pending.

## States

pending. The page does not show hover, disabled, or error for an icon glyph.

## Accessibility

The size-row and grid glyphs are drawn without a text name. The icon search input `aria-label` is the search placeholder. The No data image has `alt=""`. A naming rule for a standalone icon is pending.

## Sizes

| Name | px |
|---|---|
| xs | 14 |
| sm | 16 |
| md | 18 |
| lg | 20 |
| xl | 24 |

The grid that lists the icons is 16px. A single stroke width for every icon is pending. Each glyph sets its own stroke in the page source.

The No data image in the Empty group is 120×120. It does not use the 16px grid size.

## Groups

Navigation: Search, Chevron left, Chevron right, Chevron down, Arrow up right, Close, Alert close.

Actions: Layout, Filter, Batch, Upload, Check, Wand.

People: User, Volume, Mute, Star.

Content: Sparkles, Image play, Type, Calendar.

Status: Circle, Radio on, Alert info, Alert success, Alert warning, Alert danger, Toast success, Toast error, Toast info, Toast warning.

Empty: No data.

Sidebar: Home, Canvas, AI Marketer, Film Studio, Drama Studio, Motion Studio, Board, Other tools, Image, Video, Audio, Inpaint, Character swap, Face swap, Photo angle, Relight, Virtual try-on, Product photography, Video extend, Motion control, URL to video, Remove watermark, Separate audio, AI Avatar, Product avatar, Design my avatar, Video lip sync, Voiceover, AI Music, Project assets, Character, Environment, Object, API, Plugins, Shared assets, Click to edit, Upscale, Video recast, Clip edit, Video depth, Voice clone, Voice design.

The icon search field is at least `--spacing-08` tall, radius `--radius-pill`, border `--border-subtle`. Focus draws a 2px `#9452FF` outline, offset 2px. Placeholder and size captions are `#8a8a8a`. An empty search says "No matches".

## Light mode

The Icons page does not set `[data-light-ready]`, so the Gray role variables on that page stay the `:root` values. There is no separate icon color palette in the light CSS.

`html.light .site-docs .text-white` sets the page text to `#111111`. Glyphs that use `currentColor` follow that. Size captions stay `#8a8a8a`.

Under `html.light` and a `[data-light-ready]` ancestor elsewhere, `tokens/generated/tokens.css` (imported by `index.css`) switches the `--tv-color-*` variables (and their legacy short-name aliases) to the light hexes in the Color role table. An icon color of its own for that ancestor is pending.

## Example

The icons page is https://topview-design.vercel.app/#icons.
