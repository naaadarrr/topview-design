# Overlays

Overlays covers dropdown menu, popover, tooltip, dialog, tour, and hover.

Modal has its own chapter: [Modal](https://topview-design.vercel.app/md/modal.md).

Product overlays use a solid fill or their own locked glass. They do not take the frost material tiers.

`overlay` in Gray is a scrim that dims the page. It is not this chapter.

## Hover

### Purpose

pending.

### When to use

Product hover uses an edge highlight or sheen, plus glow and a bottom highlight.

### When not to use

Do not substitute a brighter gray.

### What to use instead

pending.

### States

Values vary by surface and context. Disabled and error are pending. Light fills are under Light mode.

### Accessibility

The specimen buttons use the type name as `aria-label`: Frost, Poster, Flat, and Glass. A keyboard map is pending.

### Allowed

Hover is a behavior and material rule. It is not a color token, and it is not part of fill. Fill stays the weak fill, including the gray-background hover `#2F2F2F`. Values vary by surface and context.

### Example

Four cards, named by type: Frost (`.hover-seedance`), Poster (`.hover-poster`), Flat (`.hover-quickstart`), and Glass (`.hf-tile`).

Frost takes its fill and blur from `.material-frost` (copy registry/material.css too). Glass, Poster, and Flat do not use the material.

Poster resting elevation is `--tv-shadow-poster`. Dark is `inset 0 1px 0 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 2px 8px 0 rgba(0, 0, 0, 0.36)`. Light is `0 1px 2px 0 rgba(0, 0, 0, 0.05), inset 0 0 0 1px rgba(0, 0, 0, 0.08)`. Light fill is `#FFFFFF`. Poster hover elevation is `--tv-shadow-md`. Dark hover is `inset 0 1px 0 0 rgba(255, 255, 255, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 2px 8px 0 rgba(0, 0, 0, 0.42)`. Light hover is `0 4px 12px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.05)`.

The hover page is https://topview-design.vercel.app/#components-overlays/overlays-hover-card.

The source is https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/hover.css.

### Do not

Do not substitute a brighter gray.

## Dropdown menu

### Purpose

A menu of actions opened from a trigger, including nested submenus and a dots menu for quick actions.

### When to use

A dropdown menu holds actions. Clicking one runs it, so use a menu to tuck toolbar or page-header buttons. It often opens from an icon button beside a primary button.

### When not to use

A control that holds a value is a select, not a menu. The choice stays on the trigger. Do not open submenus on pointer enter alone with no click path, and do not stack placeholder labels such as "Item" or "Option" in a menu.

### What to use instead

A value stays in a select.

### States

A submenu opens on hover and also on click, and it closes when the pointer enters a row of the parent level. Esc or an outside click closes the panel. `.tv-menu-item:disabled` sets `cursor: not-allowed`, opacity 0.4, and a transparent background. An error item style is pending.

### Accessibility

The dots trigger uses aria-label "More actions". Esc closes the panel. A fuller keyboard map is pending.

### Example

The menu specimens are https://topview-design.vercel.app/#components-overlays/overlays-menu. The page has four stacked modules, 8px apart, each collapsed by default with its trigger centered.

1. **Select.** A control that holds a value. The choice stays on the trigger.
2. **Project menu (submenus).** A text trigger, "Actions", opens the first level: Duplicate, Export, Move to, a separator, and Delete in the danger tone. Export opens 1080p MP4 and 4K MP4 as radio rows with a check, and More formats, which opens GIF and Audio only. Move to opens Campaigns, Brand kit, and Archive. A submenu opens to the right of its row, top-aligned with it, 12px clear of the parent panel. It opens on hover and also on click, and it closes when the pointer enters a row of the parent level. There is no separate Submenu page: submenus live in the dropdown menu.
3. **Dots menu.** An icon button with three horizontal dots (32px frame, aria-label "More actions") opens quick actions for a card or a project row: Rename, Duplicate, Copy link, a separator, and Delete in the danger tone. The menu is right-aligned to the button.
4. **Labeled menu.** A text trigger opens a menu with section titles (.tv-menu-heading) above groups of actions. The specimen uses Recent and Organize as titles, then a danger Delete after a separator. Titles are not action rows: 12px / 16px, weight 500, --text-muted, with 4px 8px padding (8px top on the first title). Add them with type: "label" on a registry menu item.

Every panel uses the Board glass panel from the registry (registry/dropdown-menu): 192px wide, radius 16px, 8px body padding, 8px item radius, 16px icons, and Esc or an outside click closes it. Menu items use Instrument Sans. The face is `--tv-font-sans`, with fallbacks `"Instrument Sans", ui-sans-serif, system-ui, sans-serif`.

### Do not

A control that holds a value is a select, not a menu. The choice stays on the trigger. Do not open submenus on pointer enter alone with no click path, and do not stack placeholder labels such as "Item" or "Option" in a menu.

## Popover

### Purpose

A small panel that opens from its trigger.

### When to use

pending.

### When not to use

pending. Do not use a frost tier. Popover keeps its own background.

### What to use instead

pending.

### States

The Popover page renders the share panel. It has no disabled control. `.share-copy:hover` sets the color to `#ededed` and the fill to white 6%.

### Accessibility

pending. The registry description says the panel closes on Escape or an outside click.

### Allowed

The Board glass popover uses the same `PANEL_OVERLAY_*` set as BoardDropdownMenu. Fill is `#101010` to 65%, then `rgba(16,16,16,0.68)`. Backdrop blur is 40px. The masked edge is 1px, at white 6%, 4%, and 20%. The panel has a bottom glow. Radius is 16px. The shadow is inset 0 -1px 0 white/16 plus 0 16px 40px `rgba(0,0,0,0.55)`. Width is 288px (`18rem`). Body padding is 8px. The panel sits 8px below the trigger. `.share-title` is 14px / 20px, weight 600, `#fff`. `.share-desc` is 14px / 20px, `rgba(237, 237, 237, 0.55)`. The link input is 14px / 20px, `#ededed`. `.share-copy` is 13px / 20px.

### Example

The popover specimen is https://topview-design.vercel.app/#components-overlays/overlays-popover.

## Tooltip

### Purpose

A short label, or a longer plain-text note, from an info icon.

### When to use

The short label appears when its icon is hovered. It can appear above, below, to the left, or to the right. The longer note is the same tooltip. Hover or keyboard focus on the info icon opens it. The pointer can move into the note and it stays open. Escape closes it. A touch tap opens it.

### When not to use

pending.

### What to use instead

pending.

### States

The tooltip is hidden until `.tt-wrap` is hovered or focused, then opacity becomes 1. Escape closes the longer note until the pointer leaves and focus leaves. Disabled and error are pending.

### Accessibility

The longer note opens on keyboard focus and closes on Escape. Disabled and error are pending.

### Allowed

The Tooltip page renders `.tt`. The short label is one line and 30px tall. Padding is 6px 10px. Radius is `--radius-02` (8px). Type is 12px / 16px, weight 500, at white 92%. Fill is `rgba(31, 31, 38, 0.72)`, with `blur(16px) saturate(1.2)`. It sits 8px from the icon. It can appear above, below, to the left, or to the right.

The longer note keeps that background, highlight, radius, type, and padding. The bubble grows in height. The text wraps. The maximum width is 256px. It is two paragraphs of plain text, with no title, link, or button.

### Example

The tooltip specimen is https://topview-design.vercel.app/#components-overlays/overlays-tooltip.

## Dialog

### Purpose

A panel that asks for confirmation, or for a short input, before continuing.

### When to use

Use a dialog for a short confirmation or input.

### When not to use

pending. A wide list for browsing and selecting is a modal, not this dialog.

### What to use instead

That wide overlay is Modal.

### States

Confirmation variants have no top-right close control. The form variant closes on Cancel, overlay click, and Escape. `.tv-dialog-action:disabled` and its hover use background `rgba(255, 255, 255, 0.86)`, opacity 0.4, and `cursor: default`. `.product-button.tv-dialog-action:disabled` and its hover use background `--surface-raised` (`#242424`). `.danger-board.tv-dialog-action:disabled` and its hover use background `#dc2626`. Error is pending.

### Accessibility

The form variant closes on Escape. `.tv-dialog-input:focus` uses a 2px `#9452ff` outline, offset 2px. A name for the dialog is pending.

Generic variants only.

### Allowed

Dialog titles use Instrument Sans at 16px / 22px / weight 600, `#ffffff`. The scrim is `bg-black/60`. The panel uses padding 24px on all sides, radius 16px, and 24px between content and footer actions. Footer buttons are 32px tall. Confirmation variants have no top-right close control. The form variant closes on Cancel, overlay click, and Escape.

Specimens: footer actions, destructive confirmation, and form.

### Example

The dialog specimen is https://topview-design.vercel.app/#components-overlays/overlays-dialog.

## Tour

### Purpose

A short guided step that points at one part of the interface.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending.

### States

`.guide-close` is 28×28, the same hit area as `.tv-modal-close`. `.guide-close:hover` sets the color to white 90% and the fill to white 10%. `.guide-back` is 28px tall. `.guide-back:hover` sets the text to white 90%. Next and Got it are the Button component at `size="xs"` (`.product-cta.cta-primary.size-h28`): height 28px, padding 0 `--spacing-03` (8px), radius `--radius-02` (8px), type 12px / 16px, weight 500. Continue and Done are the same Button at `size="md"` (`.size-h36`): height 36px, padding 0 `--spacing-05`, radius `--radius-02` (8px), type 16px weight 600. `.tour-ink` only replaces the purple fill: dark `#ffffff` with text `--background`, light `--text` with text `#FFFFFF` and an inset top of `rgba(255, 255, 255, 0.32)`. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The step sits bottom-left. Type is 11px medium, at white 35%.

### Example

The tour specimen is https://topview-design.vercel.app/#components-overlays/overlays-tour.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `tokens/generated/tokens.css` (imported by `index.css`) switches the `--tv-color-*` variables (and their legacy short-name aliases) to the light hexes in the Color role table.

Copied from `pages/Components/light-mode.css`. Class names below are style hooks. The visible type names stay Frost, Poster, Flat, and Glass.

These values are also copied into `registry/hover.css`, `registry/popover.css`, `registry/dropdown-menu.css`, `registry/dialog.css`, `registry/modal.css`, and `registry/button.css`.

- Frost (`.hover-seedance`) resting fill is `rgba(238, 238, 238, 0.76)`. Resting shadow is `inset 0 1px 0 #FFFFFF, inset 0 -1px 0 rgba(0, 0, 0, 0.10), 0 1px 0 rgba(0, 0, 0, 0.04)`. Hover filter is none. Hover shadow is `inset 0 1px 0 #FFFFFF, inset 0 -1px 0 rgba(0, 0, 0, 0.16), 0 1px 0 rgba(0, 0, 0, 0.06)`.
- Poster (`.hover-poster`) resting fill is `#FFFFFF`. The art is solid `#FFFFFF`; a gradient overlay from `#FFFFFF` at the top to `#F2F2F2` at the bottom sits at opacity 0. Resting elevation is `--tv-shadow-poster`: `0 1px 2px 0 rgba(0, 0, 0, 0.05), inset 0 0 0 1px rgba(0, 0, 0, 0.08)`. The edge is `inset 0 0 0 1px rgba(0, 0, 0, 0.08)`. Hover keeps fill `#FFFFFF` and fades the gradient overlay in to opacity 1. Hover shadow is `--tv-shadow-md`: `0 4px 12px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.05)`. Hover edge is `inset 0 0 0 1px rgba(0, 0, 0, 0.14)`.
- Flat (`.hover-quickstart`) resting fill is `--fill` (`#F5F5F5`). Resting shadow is none. The edge is `inset 0 0 0 1px var(--border-subtle)`. Hover keeps the `--fill` fill, hides the glow and floor, lifts `0 2px 6px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)`, and darkens the rim to `--border-strong`.
- Glass (`.hf-tile`) resting fill is `rgba(207, 207, 207, 0.62)`, with `blur(6px) saturate(1.2)`. The sheen dies at 50%. Specular edges are white. Hover filter is `brightness(1.08)`.
- Overlay and toast triggers use `--text`. Their rim is black 20% / 14%. Hover fill is `rgba(0, 0, 0, 0.04)`. Focus ring is `--topview-purple`.
- Popover and modal panels use `--surface`. The popover stage uses `--surface-raised`. Popover shadow is `0 1px 2px rgba(0, 0, 0, 0.06), 0 12px 32px -4px rgba(0, 0, 0, 0.10)`. The dark bottom glow is hidden. The 1px edge is `--border-subtle`. Share title is `--text`. Share description is `#737373`. Share link fill is `--fill` with an inset `--border-subtle` rim. Share copy is `--text-muted`, and hover is `--text` on `rgba(0, 0, 0, 0.06)`.
- Dialog panel fill is `rgba(255, 255, 255, 0.94)`. Description text is `#737373`. The dark rim (`::before`) is hidden. Shadow is `0 0 0 1px var(--border-subtle), 0 1px 2px rgba(0, 0, 0, 0.06), 0 20px 48px -8px rgba(0, 0, 0, 0.16)`.
- Menu panel fill is `--surface`. The dark glow is hidden. Shadow is `0 1px 2px rgba(0, 0, 0, 0.06), 0 12px 32px -4px rgba(0, 0, 0, 0.10)`. The edge is `--border-subtle`. Item text is `--text`. Hover, focus, selected, expanded, and checked fill is `--fill`. Danger item text is `--tv-danger-ink` (`#DC2626`). Danger hover fill is `rgba(220, 38, 38, 0.08)`. Heading text is `--text-muted`.
- Tooltip `.tt` is `--text` fill, `#FFFFFF` text, and shadow `0 4px 12px rgba(0, 0, 0, 0.14)`. Backdrop filter is none. The longer note keeps that inverted bubble.
- Tour `.guide-bubble` uses `drop-shadow(0 1px 2px rgba(0, 0, 0, 0.06))` and `drop-shadow(0 10px 24px rgba(0, 0, 0, 0.10))`. `--guide-bubble-bg` is `rgb(255 255 255 / 0.94)` and `--guide-bubble-bg-solid` is `rgb(255 255 255 / 0.96)`. `.guide-surface` shadow is none. The stroke stops are `#D1D5DC`, and the first and last stops are `rgba(0, 0, 0, 0.14)`. `.guide-stroke-layer` color and stroke are `--border-strong`. Title is `#6819E3`. Body, step, close, and back are `--text-muted`. Highlight is `--text`. Close hover is `rgba(0, 0, 0, 0.06)` with text `--text`, on the 28×28 target. Back hover is `--text`. Close and tour-ink focus outlines are `--topview-purple`. Next, Got it, Continue, and Done use `.tour-ink` on the Button: fill `--text`, text `#FFFFFF`, and an inset top of `rgba(255, 255, 255, 0.32)`. Next and Got it stay 28px. Continue and Done stay 36px. `.cover-tour` fill is `--surface`, border `--border-subtle`, shadow `0 1px 2px rgba(0, 0, 0, 0.06), 0 12px 32px -4px rgba(0, 0, 0, 0.10)`. Cover fill is `--surface-raised`. Title is `--text`. Body is `--text-muted`. Dots are `--border-strong`, hover `--text-muted`, active `--text`. Dot focus outline is `--topview-purple`. Cover-tour close matches the modal close light colors.
