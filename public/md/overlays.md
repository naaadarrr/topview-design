# Overlays

Dropdown menu, popover, tooltip, tour, hover card, and dialog. Product overlays are dark: solid fill or locked glass, not light frost.

`overlay` in Gray is a scrim that dims the page. It is not this chapter.

## Hover

Product hover uses an edge highlight or sheen, plus glow and a bottom highlight. Do not substitute a brighter gray.

This is a behavior and material rule, not a color token, and not part of fill. Fill stays weak fill, including gray-background hover `#2F2F2F`. Values vary by surface and context.

## Dropdown menu

A dropdown menu holds actions. Clicking one runs it, so it is used to tuck toolbar or page-header buttons. It often opens from an icon button beside a primary button.

A control that holds a value is a select, not a menu. The choice stays on the trigger.

## Popover

Board glass popover, the same `PANEL_OVERLAY_*` set as BoardDropdownMenu. Fill `#101010` to 65%, then `rgba(16,16,16,0.68)`; backdrop blur 40px; 1px masked edge (white 6% / 4% / 20%); bottom glow; radius 16px; shadow inset 0 -1px 0 white/16 plus 0 16px 40px `rgba(0,0,0,0.55)`. Width 288px (`w-72`, FilterMenu), body padding 8px, 8px below the trigger. Text size 待定.

## Tooltip

No glass Tooltip exists on origin/develop. Product tooltips differ (Hub `#252525` rounded-md, Radix `rgb(30,30,30)` 10px, Board and Drama V2 6px), so values stay 待定.

## Dialog

SharedAssetRenameDialog. Title is Instrument Sans 20px, weight 400, `#ffffff`. Overlay `bg-black/60`. Panel: BoardDialogContent defaults (`p-6`, `gap-4`, `shadow-lg`) with `max-w-md`, rounded-panel 16px, border `#232323`, bg `#141414`. Name field `PANEL_INPUT_SURFACE_CLASS` (16px, white/4 border, white/8 fill, h-10); Save `PANEL_PRIMARY_BUTTON_CLASS` `#731DFB`. No X. Closes on Cancel, overlay click, and Escape. Other dialogs differ (`dialog.tsx` max-w-lg 8px, QuickStartDialogShell `bg-black/80` with 24px radius, other overlays black/50 to /80), 待定.

## Bot memory tour

Step sits bottom-left. 11px, medium, white 35%.
