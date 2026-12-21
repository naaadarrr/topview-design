# Display

Display covers badge, tag, avatar, card, and tabs. Plugin entry cards and creation results sit under Product examples.

Breadcrumb has its own chapter: [Breadcrumb](https://topview-design.vercel.app/md/breadcrumb.md).

## Badge

### Purpose

A small label for a status or a count.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending. A category or an attribute is a tag.

### States

`.status-badge-live.is-current` uses a 1px outline at white 50%, offset 4px. `:focus-visible` uses a 1px outline at white 70%, offset 4px. In light mode the current outline is `rgba(0, 0, 0, 0.35)` and the focus outline is `--topview-purple`. The HOT and NEW faces have no hover, focus, or disabled rule. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The Badge page renders four `.hf-badge` pills: Purple, Gold, HOT, and NEW. Each is 16px tall, radius `--radius-pill`, padding 0 `--spacing-03` (8px), 12px medium. Fill is a flat 15% and glow is 50%. Purple is Purple 300 `#A873FF`. Gold is Enterprise Gold `#FFD666`. HOT is `#EB0000` and NEW is `#FF0000`.

### Example

The badge specimen is https://topview-design.vercel.app/#components-display/display-badge.

## Tag

### Purpose

A small label for a category or an attribute.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending. A status or a count is a badge.

### States

pending.

### Accessibility

pending.

### Allowed

The Tag page renders `.model-tag`. The border is 1px `#4e4e52`, the fill is transparent, and the radius is `--radius-01` (6px). Padding is 6px by `--spacing-02` (4px). Type is 11px / 14px at white 85%. The row gap is `--spacing-02` (4px).

### Example

The tag specimen is https://topview-design.vercel.app/#components-display/display-tag.

## Avatar

### Purpose

A picture or initials that stands for a person.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending.

### States

The dock row hover fills `#2f2f2f` over 160ms, and the hover lengthens to 320ms. Press moves the row down 1px. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The Avatar page renders `.avatar.is-user` at 24, 32, and 40px. It is a circle (`--radius-pill`) with `linear-gradient(to bottom right, #facc15, #fb923c, #ef4444, #a855f7)` and shadow `0 1px 2px rgb(0 0 0 / 0.05)`. `.dock-row` is 40px tall, radius `--radius-03` (10px), border 1px `--border-strong` (`#232323`), padding 0 `--spacing-03` (8px), with a 24px `.avatar`. `.dock-name` is 14px medium `#e3e3e3`. `.dock-plan` is 12px medium `--text-muted` (`#8A8A8A`). Hover fill is `--fill` (`#2F2F2F`) over `--dur-fast` (160ms) on `--ease-fast`, and the hover lengthens to 320ms. Press moves the row down 1px.

Avatar group stacks 32px circles with a 4px overlap. Each circle has a 2px ring in the stage ground `--background`, and later circles sit on top. The overflow chip is last: 32px, `--surface-raised`, 11px semibold `--text-secondary`.

### Example

The avatar specimen is https://topview-design.vercel.app/#components-display/display-avatar.

## Card

### Purpose

A contained surface for a project, including the hover treatments used on cards.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending.

### States

Rest and hover edges are recorded under Allowed. Disabled and error are pending.

### Accessibility

pending.

### Allowed

BoardCard starts its grid column at 236px. Shell radius is 16px, padding is 4px, and fill is the frost material (`.material-frost`, `#131313` at 82%, blur 24px). The rest state has an inset highlight, a 0 10px 24px shadow, and the resting edge. The resting edge is an inset ring at white/8, a top of `rgba(217, 237, 254, 0.14)`, and a bottom of `rgba(217, 237, 254, 0.12)`. The cover is 4 by 3, with radius 12px and ground `#111214`. An empty board uses the three-cell mosaic at white/3.5 with a 2px gap. The title is 15px semibold Outfit. Meta is 11px medium. The count is white/58 and the rest is white/42. Hover uses an inset ring at white/25, with top and bottom highlights at `rgba(217, 237, 254)`. The shadow lifts to 0 14px 30px over 200ms ease. Poster resting elevation is `--tv-shadow-poster`. Poster hover elevation is `--tv-shadow-md`, documented in Shadow.

### Example

The card specimen is https://topview-design.vercel.app/#components-display/display-card.

## Tabs

### Purpose

A row of views where one view is current.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending. Two to five short options where one stays selected are a segment.

### States

The active trigger is recorded under Allowed. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The Tabs page renders `.voice-tabs` and `.voice-tab`. The row gap is `--spacing-02` (4px). Each tab is a pill, padding 6px `--spacing-04` (12px), 14px / 20px, weight 500, text white 70%, fill transparent. The active tab is `#fff` with black text and shadow `0 1px 2px rgb(0 0 0 / 0.05)`.

The same section renders `.subtool-btn`: height 32px, radius `--radius-02` (8px), padding 0 `--spacing-04` (12px), 14px, weight 500, text `--text-muted`. Hover text is `#fff`. The active fill is `#3d3d3d` with `#fff` text.

It also renders `.home-tab-chip`: height 36px, radius 20px, 13px, weight 500. The face is radius 19px, padding 0 14px, text white 72%, fill white 3%. The active face is `linear-gradient(180deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.08) 100%)`.

### Example

The tab specimen is https://topview-design.vercel.app/#components-display/display-tabs.

The sub-tool switch specimen is https://topview-design.vercel.app/#components-display/display-subtool.

The Home tab specimen is https://topview-design.vercel.app/#components-display/display-home-tabs.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `tokens/generated/tokens.css` (imported by `index.css`) switches the `--tv-color-*` variables (and their legacy short-name aliases) to the light hexes in the Color role table.

Copied from `pages/Components/light-mode.css`:

- Tag border is `--border-strong`. Tag text is `--text-secondary`.
- Avatar size caption is `#737373`. Dock name is `--text`. Avatar group overflow chip fill is `--fill` and text is `--text-secondary`.
- Card title is `--text`. Card meta is `#737373`. The stronger meta is `--text-secondary`. Empty cover is `--fill`. Mosaic cells are `--border-subtle`.
- The active voice tab fill is `--text` and its text is `#FFFFFF`. An inactive voice tab is `--text-muted`. Voice tab focus is `0 0 0 2px var(--surface), 0 0 0 4px rgba(115, 29, 251, 0.5)`.
- Sub-tool hover text is `--text`. The active sub-tool fill is `--fill`, text is `--text`, and the inset rim is `var(--border-subtle)`. The dark `::before` is hidden. The underline is `linear-gradient(to right, transparent, rgba(10, 10, 10, 0.45), transparent)`.
- Home tab chip padding is 0. The face fill is transparent. The active chip shadow is `0 4px 12px -3px rgba(0, 0, 0, 0.14)`. The active face, and the hover fill, are `rgba(207, 207, 207, 0.62)` with `linear-gradient(180deg, rgba(255, 255, 255, 0.72), rgba(255, 255, 255, 0) 50%)` and `inset 0 1px 0 #FFFFFF, inset 0 0 0 1px rgba(168, 168, 168, 0.75)`. The chip edge background is none. An inactive label is `--tv-color-text-muted`. An active label, and an inactive hover label, are `--tv-color-text`. Inactive hover also takes the same `0 4px 12px -3px rgba(0, 0, 0, 0.14)` shadow.
- The display card shell keeps the frost fill (white 76% from `.material-frost`). Its light shadow is `inset 0 0 0 1px var(--border-subtle), 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 20px rgba(0, 0, 0, 0.06)`. Hover uses `--border-strong` and `0 2px 4px rgba(0, 0, 0, 0.05), 0 12px 26px rgba(0, 0, 0, 0.08)`. The dark `::after` shadow is none.
- Status badge ink on a light page is `color-mix(in srgb, var(--badge-ink) 52%, #000)`.

A separate light fill for the HOT and NEW badge faces is pending. Those fills are not given a separate light rule in that file.
