# Topview design system

kind: system-index
version: 1
last-updated: 2026-12-01
install-base: `https://topview-design.vercel.app/agents/<name>.md`
human: https://topview-design.vercel.app/#start

Use this note to write a proposal. This is not production code.

Write three things first: user value, scene, and the outcome you expect. Stop if any of the three is missing.

Then use only the pages named below. If a component is missing, say so. Do not invent sizes, colors, or controls. Describe the interface with component names. Do not paste source.

## Priority order

When rules conflict, the earlier item wins.

1. Accessibility and keyboard behaviour.
2. The locked contract at `contracts/locked-system.json`. If this note or a page disagrees with it, the JSON wins. The contract is still `draft-for-shawn-review`.
3. Foundation tokens by role. Never a raw size or color when a token exists. If a value is missing, mark it pending and stop.
4. The specimens and written notes named below. Do not rebuild a component, and do not invent a size, color, or control.
5. The recorded signatures: glass is a material; the circular glass arrow is banner-only; brand purple is the Topview Purple on the color page.

## Written rules

These four have their own notes. Use only the variants, sizes, and class names they name.

- Buttons: https://topview-design.vercel.app/agents/button.md
- Glass: https://topview-design.vercel.app/agents/glass.md
- Hover: https://topview-design.vercel.app/agents/hover.md
- Type: https://topview-design.vercel.app/agents/type.md

## Components

Use the specimen in that section of the site. Do not invent one.

### Forms

Page: https://topview-design.vercel.app/#components-controls

- Field: https://topview-design.vercel.app/#components-controls/controls-field
- Input: https://topview-design.vercel.app/#components-controls/controls-input
- Search: https://topview-design.vercel.app/#components-controls/controls-search
- Select: https://topview-design.vercel.app/#components-controls/controls-select
- Segment: https://topview-design.vercel.app/#components-controls/controls-segment
- Search select: https://topview-design.vercel.app/#components-controls/controls-search-select
- Checkbox: https://topview-design.vercel.app/#components-controls/controls-checkbox
- Switch: https://topview-design.vercel.app/#components-controls/controls-switch
- Radio: https://topview-design.vercel.app/#components-controls/controls-radio
- Slider: https://topview-design.vercel.app/#components-controls/controls-slider
- Toolbar: https://topview-design.vercel.app/#components-controls/controls-toolbar

### Overlays

Page: https://topview-design.vercel.app/#components-overlays

- Popover: https://topview-design.vercel.app/#components-overlays/overlays-popover
- Tooltip: https://topview-design.vercel.app/#components-overlays/overlays-tooltip
- Bot memory tour: https://topview-design.vercel.app/#components-overlays/overlays-tour
- Hover card: https://topview-design.vercel.app/#components-overlays/overlays-hover-card. Rules: https://topview-design.vercel.app/agents/hover.md
- Dialog: https://topview-design.vercel.app/#components-overlays/overlays-dialog
- Dropdown menu: https://topview-design.vercel.app/#components-overlays/overlays-menu

### Display

Page: https://topview-design.vercel.app/#components-display

- Badge: https://topview-design.vercel.app/#components-display/display-badge
- Tag: https://topview-design.vercel.app/#components-display/display-tag
- Avatar: https://topview-design.vercel.app/#components-display/display-avatar
- Content card: https://topview-design.vercel.app/#components-display/display-card
- Tab: https://topview-design.vercel.app/#components-display/display-tabs
- Subtool switch: https://topview-design.vercel.app/#components-display/display-subtool
- Home tab: https://topview-design.vercel.app/#components-display/display-home-tabs

### Feedback

- Alert: https://topview-design.vercel.app/#components-feedback/glass-alert

## Color

Brand purple is the Topview Purple on the color page. Do not invent another purple. Page: https://topview-design.vercel.app/#colors

## Do not use

- 13, 11, and 10 are still in the product. They are not type roles yet.
- Seven marketing faces stay out of the product UI: Saira Extra Condensed, Archivo Black, Bebas Neue, League Gothic, Google Sans Flex, Lexend Deca, Montserrat.
