# Overlays

Overlays covers dropdown menu, popover, tooltip, dialog, tour, and hover on dark product surfaces.

Product overlays use a solid fill or locked glass. They do not use light frost.

`overlay` in Gray is a scrim that dims the page. It is not this chapter.

## Hover

### When to use

Product hover uses an edge highlight or sheen, plus glow and a bottom highlight.

### Allowed

Hover is a behavior and material rule. It is not a color token, and it is not part of fill. Fill stays the weak fill, including the gray-background hover `#2F2F2F`. Values vary by surface and context.

### Example

Use `.hover-seedance`, `.hover-poster`, `.hover-quickstart`, and `.hf-tile`.

The hover page is https://topview-design.vercel.app/#components-overlays/overlays-hover-card.

The source is https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/hover.css.

### Do not

Do not substitute a brighter gray.

## Dropdown menu

### When to use

A dropdown menu holds actions. Clicking one runs it, so use a menu to tuck toolbar or page-header buttons. It often opens from an icon button beside a primary button.

### Example

The menu specimen is https://topview-design.vercel.app/#components-overlays/overlays-menu.

### Do not

A control that holds a value is a select, not a menu. The choice stays on the trigger.

## Popover

### Allowed

The Board glass popover uses the same `PANEL_OVERLAY_*` set as BoardDropdownMenu. Fill is `#101010` to 65%, then `rgba(16,16,16,0.68)`. Backdrop blur is 40px. The masked edge is 1px, at white 6%, 4%, and 20%. The panel has a bottom glow. Radius is 16px. The shadow is inset 0 -1px 0 white/16 plus 0 16px 40px `rgba(0,0,0,0.55)`. Width is 288px. FilterMenu uses `w-72`. Body padding is 8px. The panel sits 8px below the trigger. Text size is 待定.

### Example

The popover specimen is https://topview-design.vercel.app/#components-overlays/overlays-popover.

## Tooltip

### Allowed

No glass Tooltip exists on origin/develop. Product tooltips differ, so the values stay 待定. Hub uses `#252525` and rounded-md. Radix uses `rgb(30,30,30)` and 10px. Board and Drama V2 use 6px.

### Example

The tooltip specimen is https://topview-design.vercel.app/#components-overlays/overlays-tooltip.

## Dialog

### Allowed

SharedAssetRenameDialog titles use Instrument Sans at 20px, weight 400, `#ffffff`. The overlay is `bg-black/60`. The panel uses the BoardDialogContent defaults `p-6`, `gap-4`, and `shadow-lg`, with `max-w-md`, rounded-panel 16px, border `#232323`, and background `#141414`. The name field uses `PANEL_INPUT_SURFACE_CLASS` at 16px, with a white/4 border, a white/8 fill, and `h-10`. Save uses `PANEL_PRIMARY_BUTTON_CLASS` at `#731DFB`. The dialog has no X. It closes on Cancel, overlay click, and Escape.

Other dialogs differ, and those values stay 待定. `dialog.tsx` uses max-w-lg and 8px. QuickStartDialogShell uses `bg-black/80` with a 24px radius. Other overlays use black/50 to black/80.

### Example

The dialog specimen is https://topview-design.vercel.app/#components-overlays/overlays-dialog.

## Bot memory tour

### Allowed

The step sits bottom-left. Type is 11px medium, at white 35%.

### Example

The tour specimen is https://topview-design.vercel.app/#components-overlays/overlays-tour.
