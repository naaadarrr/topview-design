# Forms

Forms is split into Fields and Choices. Fields covers field, title field, and select. Choices covers checkbox, switch, radio, and segment. Search select sits on the Select page.

Input area, search, upload, and slider have their own chapters: [Input area](https://topview-design.vercel.app/md/input.md), [Search](https://topview-design.vercel.app/md/search.md), [Upload](https://topview-design.vercel.app/md/upload.md), and [Slider](https://topview-design.vercel.app/md/slider.md).

## Switch

### Purpose

A control that turns one setting on or off right away.

### When to use

A switch takes effect as soon as it is flipped. It fits settings and other surfaces that are not a form. One thing that is on or off is one switch, not two radios.

### When not to use

Do not split one on/off thing into two radios.

### What to use instead

A choice of one value from several is a radio. See Radio.

### States

Light checked fill is `#9452ff`. The light focus ring is `0 0 0 2px var(--surface), 0 0 0 4px rgba(148, 82, 255, 0.5)`. The light track is `--border-strong`. `.board-switch:disabled` and `.board-switch.is-disabled` set `pointer-events: none`, `cursor: not-allowed`, and opacity 0.5. Error is pending.

### Accessibility

The specimen is a button with `role="switch"`, `aria-checked`, and `aria-label`. A keyboard map beyond the native button is pending.

### Example

The switch specimen is https://topview-design.vercel.app/#components-controls/controls-switch.

## Field

### Purpose

A text field for entering a value, including the login email and password.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending. Longer text is Input area.

### States

Focus is recorded under Allowed. Disabled and error are pending.

### Accessibility

The login email specimen sets `aria-label` to Email. The password specimen has show and hide labels. A name for every field is pending.

### Allowed

The Field page renders `.login-input`. Radius is `--radius-02` (8px). Padding is `--spacing-04` (12px). Text is 14px / 20px, weight 400, `#fff`. Fill is `--surface-raised` (`#242424`). The inset bottom is 1px `#202020`. Placeholder is white 40%. The caret is Purple 400 `#9452FF`. Focus outline is 2px solid `var(--topview-purple)` (`#731DFB`), offset 2px.

The email and password fields sit in `.login-fields`, `--spacing-03` (8px) apart. The password field adds right padding `--spacing-08` (40px) for the show and hide control.

A second field on the same page puts `.form-field-label` `--spacing-04` (12px) above the input. The label is 14px / 20px, weight 500, `#ededed`.

### Example

The field specimen uses `.login-input`.

The field specimen is https://topview-design.vercel.app/#components-controls/controls-field.

## Title field

### Purpose

pending.

### When to use

pending.

### When not to use

pending.

### What to use instead

pending.

### States

Focus is recorded under Allowed. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The title is 14px medium, `#ededed`, and sits 12px above the field. Field radius is 8px. Fill is `#242424`. The inset bottom is 1px `#202020`. Padding is 12px. Text is 14px `#fff`. Placeholder is white 40%. The caret is Purple 400 `#9452FF`. Focus outline is 2px solid `var(--topview-purple)` (`#731DFB`), with offset 2px.

## Native select

### Purpose

A control for choosing one value from a list.

### When to use

A select holds a value, status, or option. The choice stays in the field. A dropdown menu holds actions that run on click. Use a select when there are more than five options, the labels are long, or the values are not fixed. The row does not jump.

### When not to use

Do not use a select for actions that run on click. That is a dropdown menu.

### What to use instead

Actions belong in a dropdown menu. Two to five short options that should all stay visible are a segment.

### States

`.select-trigger:hover` and `.show-hover` use background `rgba(255, 255, 255, 0.1)`. Open, `[data-state='open']` and `.show-open`, uses background `rgba(255, 255, 255, 0.12)`. `:active` scales to 0.96. The open chevron rotates 180deg. `.select-item:hover`, `:focus`, `.is-active`, and `.show-hover` use background `rgba(255, 255, 255, 0.1)` and color `#fff`. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The Select page renders `.select-trigger`, not a browser select. Width is 12rem. Padding is 6px `--spacing-04` (12px). Radius is `--radius-04` (12px). Border is 1px `rgba(255, 255, 255, 0.04)`. Fill is `rgba(255, 255, 255, 0.08)`. Text is 14px / 20px `#fff`. The chevron is 16px, white 40%.

### Example

The select specimen is https://topview-design.vercel.app/#components-controls/controls-select.

## Checkbox

### Purpose

A control for selecting an option, including several at once.

### When to use

A checkbox is submitted with the form and needs a save action.

### When not to use

pending.

### What to use instead

pending. A setting that takes effect as soon as it is flipped is a switch.

### States

Disabled opacity is 0.5, recorded under Allowed. Error is pending.

In light mode the box border is `--text-muted` and the fill is `--surface`. Checked fill is `--topview-purple` and the border is transparent. The light focus ring is `0 0 0 2px var(--surface), 0 0 0 4px rgba(115, 29, 251, 0.5)`.

### Accessibility

pending.

### Allowed

The Checkbox page renders `.form-checkbox` in `.choice-row`. The box is 16×16, with padding 2px and radius 2px. Border is white/70. Checked fill is the current brand primary `#731DFB`, the checked border is transparent, and the check is `hsl(210 40% 98%)`. Disabled opacity is 0.5. The label row gap is `--spacing-03` (8px). The label is 13px, white 70%.

### Example

The checkbox specimen is https://topview-design.vercel.app/#components-controls/controls-checkbox.

## Radio

### Purpose

A control for picking one option from a set.

### When to use

Use a radio when the person picks one of several values.

### When not to use

pending.

### What to use instead

One on/off thing is a switch, not two radios.

### States

Hover on the unchecked mark is white/40, recorded under Allowed. Disabled and error are pending.

In light mode the unselected mark is `--text-muted`, hover is `--text`, and the selected mark is `--topview-purple`. Unselected option text is `--text-secondary`. Selected option text is `--text`.

### Accessibility

pending.

### Allowed

The unchecked control is a lucide Circle at 18px, white/20, and hover is white/40. The checked ring and inner disc use the current brand primary `#731DFB`. The ring is 18px, the stroke is 1px, and the gap is 3. The label is 14px medium. Selected text is white. Unselected text is white/70.

### Example

The radio specimen is https://topview-design.vercel.app/#components-controls/controls-radio.

## Segment

### Purpose

A row of short options where one option stays selected.

### When to use

A segment and a select are both single choice. Use a segment for 2 to 5 short options so every option stays visible.

### When not to use

Do not use a segment when there are more than five options, the labels are long, or the values are not fixed.

### What to use instead

That longer list is a select.

### States

The Segment page renders `.home-mode-tab`. An inactive `.home-mode-tab:not(.is-active):hover` sets the color to `rgba(255, 255, 255, 0.9)`. The color transition is `var(--dur-base)` on ease. `:focus-visible` uses a 2px outline at white 40%, offset 2px. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The Segment page renders `.home-mode-tabs`, `.home-mode-indicator`, `.home-mode-edge`, and `.home-mode-tab`. The track is 40px tall, radius `--radius-pill`, padding 2px. The track fill is `linear-gradient(180deg, #26262a 0%, #1e1e21 50%, #232326 100%)`. Each option is 36px tall, follows the label width, padding 0 20px, 13px / 16px, weight 500. Inactive text is white 60%. Selected text is `#fff`. The selected pill fill is `linear-gradient(180deg, #3a3a3f 0%, #2c2c30 50%, #333337 100%)`, with shadow `0 6px 18px rgba(0, 0, 0, 0.25)`. It slides on `left` and `width` in 420ms on `--ease-fast`.

### Example

The segment specimen is https://topview-design.vercel.app/#components-controls/controls-segment.

## Search select

### Purpose

pending.

### When to use

When the list is long, put a search field at the top of the menu, and show an empty state when nothing matches.

### When not to use

pending.

### What to use instead

pending. A page search field is the Search chapter.

### States

The empty state is recorded under Allowed. Disabled and error are pending.

### Accessibility

pending.

### Allowed

The Select page renders `.select-menu.is-search` and `.select-search`. The menu is 286px wide. The icon is 16px. The field gap is `--spacing-03` (8px). Padding is `--spacing-03` `--spacing-04` (8px 12px). The divider is white 10%. The field is 14px. Placeholder and empty copy use `--text-muted` (`#8A8A8A`). Empty type is 12px.

### Example

The search select specimen is on the Select page: https://topview-design.vercel.app/#components-controls/controls-select.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `tokens/generated/tokens.css` (imported by `index.css`) switches the `--tv-color-*` variables (and their legacy short-name aliases) to the light hexes in the Color role table.

Switch, checkbox, and radio light values are in those sections. They are copied from `pages/Components/light-mode.css`.

Field `.login-input`, under `html.light .controlsSpecimens [data-light-ready]`, uses fill `--fill`, text `--text`, and `box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06)`. Hover and focus keep that fill and that shadow. Placeholder is `--text-muted`. `.form-field-label` is `--text`. The password toggle is `--text-secondary`. `.text-input` and `.note-area` are not rendered on the Field page.

Native select `.select-trigger` uses border `--border-strong`, fill `--surface`, and text `--text`. Hover and open use fill `--fill`. The chevron is `--text-muted`. `.select-label` is `--text-muted`. `.select-menu` fill is `--surface`, with shadow `0 1px 2px rgba(0, 0, 0, 0.06), 0 12px 32px -4px rgba(0, 0, 0, 0.10)`. Its edge is `--border-subtle`. Items use text `--text`, and hover, focus, and the active item use fill `--fill`.

Search select `.select-search` uses a `--border-subtle` bottom border. Its icon is `--text-muted` and its input text is `--text`.

The title field specimen is the labeled field on the Field page: `.form-field-label` above `.login-input`. There is no separate title-field class. Its light values are the `.login-input` and `.form-field-label` values above.

The Segment specimen renders `.home-mode-tabs`, `.home-mode-indicator`, `.home-mode-edge`, and `.home-mode-tab`. In light mode `.home-mode-tabs` uses background `--fill` and `box-shadow: inset 0 1px 2.5px rgba(0, 0, 0, 0.06), inset 0 0 1px rgba(0, 0, 0, 0.04)`. The track keeps a light top recess and has no hard outer rim. The track stroke `.home-mode-edge.is-soft` is off (`background: none`, `opacity: 0`, no mask). `.home-mode-indicator` uses background `#FFFFFF`, `border: 1px solid transparent`, and shadow `0 0 0 0.5px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05)`. The selected pill `.home-mode-edge` is off the same way, so no gradient rim sits on the white block. `.home-mode-tab` color is `--text-muted`. `.home-mode-tab.is-active` and `.home-mode-tab:not(.is-active):hover` use color `--text`. `.home-mode-tab:focus-visible` uses `outline: none` and `box-shadow: inset 0 0 0 2px var(--topview-purple)`.

`.home-entry-tab` is `--text-muted`. Inactive hover is `--text-secondary`. Active, and active hover, are `--text`.

`.choice-row` is `--text-secondary`. `.radio-field-label` is `--text-muted`. Switch thumb shadow is `0 1px 3px rgba(0, 0, 0, 0.2)`.
