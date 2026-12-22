# Topview Design System — rules for agents

The directory for agents is [llms.txt](https://topview-design.vercel.app/llms.txt). This file is the rules that directory points to.

## How to use

Use only the roles, sizes, and components named here and in the chapter files.
If a value is missing, mark it pending and stop.
Do not invent a color, size, or control.

## Application workflow

When asked to optimize or audit an existing page, read first. Change the page only when explicitly asked.

1. Inventory what the existing page actually uses: components, colors, spacing, typography, and radius.
2. Map each item to a role or component already named here and in the chapter files.
3. Flag deviations: self-invented colors, sizes, or controls that are not in the spec.
4. Propose minimal changes.
5. If a value is missing, mark it pending and stop.
6. Do not modify the page until explicitly asked.

## Foundations

### Logo

[Logo](https://topview-design.vercel.app/md/logo.md) covers the approved horizontal, vertical, and symbol lockups, the Lottie animation, and the favicon sizes.
Do not invent a new lockup or colorway.

### Color

[Color](https://topview-design.vercel.app/md/color.md) covers brand purple, supporting accents, Gray roles, approved gradients, and contrast pairs.
Brand purple is only for the highest-priority action. Everyday primary buttons use the high-contrast white fill. Purple 500 is `#731DFB`, token `--topview-purple`. Official Generate `#4E40F3` and the Board switch / slider `#9452FF` stay separate.

Write a gray as a role name, for example `--tv-color-background`.
The role table is [neutral colors](https://topview-design.vercel.app/tokens/neutral.json). It is the same table as the Gray page.
Copy the hex in that table.
Do not fill a role with a nearby gray, a shadcn default, or the docs reading background `#EFEFEF`.

1. New UI uses only the role names in the table.
2. Text has three tiers: `text`, `text-secondary`, `text-muted`. Do not use `ink` or `muted`. Do not add a fourth tier. `text-disabled` stays deferred.
3. When the text tier is uncertain, use the more solid tier. Do not default to `text-muted`.
4. Hover and focus are not color tokens.
5. A new dark border prefers white alpha. Glass stays out of Gray.
6. Copy the light values in the table. They come from the Ad Studio `:root`. Do not replace them with a shadcn default or the docs reading background `#EFEFEF`.
7. `overlay` is the scrim that dims the page. It is not a menu, and it is not the Overlays component. Do not mix it with `surface-raised`.
8. Locked specimens stay out of these roles: micro-glass `#171717`, skeleton `#2A2A2A`. Menu grounds `#141414` and `#222222` stay out of `surface-raised`.

### Spacing

[Spacing](https://topview-design.vercel.app/md/spacing.md) sets `--spacing-01` to `--spacing-08`: 2px, then multiples of 4, through 40px.
Space grows from inside an element out to page modules.

### Radius

[Radius](https://topview-design.vercel.app/md/radius.md) sets `--radius-00` through `--radius-06` and `--radius-pill`.
The tooltip specimen is `--radius-02` (8px). Menu item is `--radius-02` (8px). Segment track and option are `--radius-pill`. The toast specimen is `--radius-05` (16px). Switch and badge use `--radius-pill`. Sheet stays pending.

### Shadow

[Shadow](https://topview-design.vercel.app/md/shadow.md) sets `--tv-shadow-sm`, `--tv-shadow-md`, and `--tv-shadow-poster`.
Poster rest reads `--tv-shadow-poster`. Poster hover reads `--tv-shadow-md`. Light Poster rest fill is solid `#FFFFFF`. Light Poster hover fill is `#FFFFFF` with a wash to `#F2F2F2`.
Do not invent a heavier drop.

### Typography

[Typography](https://topview-design.vercel.app/md/typography.md) sets Darker Grotesque for titles and Instrument Sans for the text-style table.
The product body defaults to Inter. Board and Canvas use the system font.
13, 11, and 10 are still in the product. They are not type roles yet.

### Glass

[Glass](https://topview-design.vercel.app/md/glass.md) is a material, not a layer. It needs content behind it.
Pick one frost tier: `.material-frost-thin` for small controls over images or media, `.material-frost` for cards (the default), `.material-frost-thick` for floating panels that must keep text readable.
Use the `--material-frost-*` tokens. Modal, Dialog, menus, and Popover keep their own backgrounds and do not take a tier.
The circular glass arrow is banner-only. Do not reuse it as a general control.

### Motion

[Motion](https://topview-design.vercel.app/md/motion.md) names `--dur-fast` 160ms, `--dur-base` 200ms, and `--dur-slow` 250ms, plus `--ease-fast` and `--ease-enter`.
Do not invent a duration or easing.

## Components

### Forms

[Forms](https://topview-design.vercel.app/md/forms.md) covers field, title field, select, search select, segment, switch, checkbox, and radio.
A switch takes effect as soon as it is flipped.
[Input area](https://topview-design.vercel.app/md/input.md), [Search](https://topview-design.vercel.app/md/search.md), [Upload](https://topview-design.vercel.app/md/upload.md), and [Slider](https://topview-design.vercel.app/md/slider.md) are separate chapters.

### Buttons

[Buttons](https://topview-design.vercel.app/md/buttons.md) lists 7 variants: primary, white, neutral, outline, ghost, danger, and link.
All variants use Instrument Sans. The face is `--tv-font-sans`, with fallbacks `"Instrument Sans", ui-sans-serif, system-ui, sans-serif`.
The unsized primary specimen is 39px tall. Sized primary heights are 28, 32, 36, 40, and 48. The 28px size uses padding 0 8px (--spacing-03), type 12px / 16px, and weight 500.
Radius is 8px (`--radius-02`) on those sizes and on white, neutral, outline, ghost, and danger.
Link uses `--radius-01`, which is 6px.
Everyday primary actions use the high-contrast white fill `cta-white`: white fill with dark text in dark mode, `#0A0A0A` fill with `#FFFFFF` text in light mode.
The brand purple fill `cta-primary` (`#731DFB`) is only for a truly important, core conversion, or highest-priority action. Do not put it on every page or every module's main button.
Copy the dark and light rules in the Buttons chapter and in `registry/button.css`.
Do not invent a new variant, height, or radius.

### Overlays

[Overlays](https://topview-design.vercel.app/md/overlays.md) covers dropdown menu, popover, tooltip, dialog, tour, and hover.
Product overlays use a solid fill or their own locked glass. They do not take the frost material tiers.
Hover is not a color token.
[Modal](https://topview-design.vercel.app/md/modal.md) is a separate chapter.

### Display

[Display](https://topview-design.vercel.app/md/display.md) covers badge, tag, avatar, card, and tab specs already in the product.
Do not invent a badge, tag, or card.
[Breadcrumb](https://topview-design.vercel.app/md/breadcrumb.md) is a separate chapter.

### Toast

[Toast](https://topview-design.vercel.app/md/toast.md) places feedback at the top of the page.
Tones are Success, Error, Warning, and Info.
Skeleton is drawn from the content's own layout: a bar for each line of text, a block for each image or control. Fill white 4.5%, highlight white 9%, slow shimmer that holds still under reduced motion. No border. Radius is --radius-03. On a light stage the fill is `--border-subtle` (`#E5E5E5`) and the highlight is `#D6D6D6`.
Do not copy the toast dock as glass.
[Empty](https://topview-design.vercel.app/md/empty.md) is a separate chapter.

### Icons

[Icons](https://topview-design.vercel.app/md/icons.md) lists the sizes on the Icons page. Do not invent an icon.

### Rules

[Rules](https://topview-design.vercel.app/md/rules.md) copies `whenToUse`, `never`, and `notFor` from the contract so an agent can read them.
It also records button usage: everyday primary actions use `cta-white`; brand purple `cta-primary` stays for the highest-priority action.
The Rules page stays hidden. This file does not change the contract.

## Files on this site

Read these published files. `/agents/*.md` is not a second spec. Each of those files points at one chapter here.

- https://topview-design.vercel.app/llms.txt
- https://topview-design.vercel.app/design.md
- https://topview-design.vercel.app/tokens/neutral.json
- https://topview-design.vercel.app/md/*.md
- https://topview-design.vercel.app/.well-known/skills/topview-design-system/SKILL.md

## Not this round

- Do not change product repositories.
- Do not create Figma variables.
- `--tv-*` tokens are generated from `tokens/foundation.tokens.json` into `tokens/generated/tokens.css`, which `index.css` imports. The older short names stay as compatibility aliases.
- Do not add a user light-theme switch.

## MCP

Optional MCP: https://topview-design.vercel.app/mcp
Tools: list_sections, get_section, search_docs.
