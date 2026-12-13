# Forms

Forms is split into Fields and Choices. Fields covers field, input, search, select, searchable select, segment, and upload. Choices covers checkbox, switch, radio, and slider.

## Switch

### When to use

A switch takes effect as soon as it is flipped. It fits settings and other surfaces that are not a form. One thing that is on or off is one switch, not two radios.

### Example

The switch specimen is https://topview-design.vercel.app/#components-controls/controls-switch.

## Field

### Allowed

The label is 14px medium, `#ededed`. Helper text is 14px, `#a1a1a1`. Stack gap is 12px. Input height is 36px and radius is 28px. The border is 1px `#262626`. Fill is `#262626` at 30%. Text is 14px `#ededed`. Placeholder is `#a1a1a1`. The caret is Purple 400 `#9452FF`. Focus uses border `#ededed` and a 3px ring at 50%.

The login field is the live `.field-input`. Fill is `#242424`. The inset bottom is 1px `#343434`. Radius is 3px. Padding is 12px. Text is 16px `#dfdfdf`. Placeholder is `#9c9c9c`. Focus outline is 2px `#614fb3` with offset 2px. Fields are 8px apart.

Three glass fields sit on the module-card wash, with radius 8px. Card A is the locked micro-glass fill at 92% with blur 3px. Banner glass is the arrow fill at 60% with blur 6px, without the circle bevel. Daily is the candidate card at 82%. Focus outline is Purple 400 `#9452FF`.

### Example

The login field class is `.field-input`.

The field specimen is https://topview-design.vercel.app/#components-controls/controls-field.

## Title field

### Allowed

The title is 14px medium, `#ededed`, and sits 12px above the field. Field radius is 8px. Fill is `#242424`. The inset bottom is 1px `#202020`. Padding is 12px. Text is 14px `#fff`. Placeholder is white 40%. The caret is Purple 400 `#9452FF`. Focus outline is 2px Purple 400 `#9452FF`, with offset 2px.

## Native select

### When to use

A select holds a value, status, or option. The choice stays in the field. A dropdown menu holds actions that run on click. Use a select when there are more than five options, the labels are long, or the values are not fixed. The row does not jump.

### Allowed

Height is 36px and width is 160px. Radius is 28px. Border and fill match the input. The browser arrow is removed. The chevron is 16px, `#a1a1a1`, centered, and 14px from the right edge.

### Example

The select specimen is https://topview-design.vercel.app/#components-controls/controls-select.

## Checkbox

### When to use

A checkbox is submitted with the form and needs a save action.

### Allowed

The box is 16×16, with padding 2px and radius 2px. Border is white/70. Checked fill is the current brand primary `#731DFB`, the checked border is transparent, and the check is `hsl(210 40% 98%)`. Disabled opacity is 0.5. BackupCodesPanel pairs the box with a 13px white/70 label and a 10px gap. Activity forms override the checked fill to `#d7b56d` and the radius to 4px.

### Example

The checkbox specimen is https://topview-design.vercel.app/#components-controls/controls-checkbox.

## Radio

### When to use

Use a radio when the person picks one of several values.

### Allowed

The unchecked control is a lucide Circle at 18px, white/20, and hover is white/40. The checked ring and inner disc use the current brand primary `#731DFB`. The ring is 18px, the stroke is 1px, and the gap is 3. The label is 14px medium. Selected text is white. Unselected text is white/70.

### Example

The radio specimen is https://topview-design.vercel.app/#components-controls/controls-radio.

## Segment

### When to use

A segment and a select are both single choice. Use a segment for 2 to 5 short options so every option stays visible.

### Allowed

BoardSegmentedTabs uses 32px pills, a gap of 8px, 13px medium type, and horizontal padding of 12px. Inactive fill is white/3 and inactive text is white/72. Hover is `#3a3a3a` with no fill transition. The selected pill slides in 250ms on `cubic-bezier(0.22, 1, 0.36, 1)`.

### Example

The segment specimen is https://topview-design.vercel.app/#components-controls/controls-segment.

## Search select

### When to use

When the list is long, put a search field at the top of the menu, and show an empty state when nothing matches.

### Allowed

MentionReferenceMenu is 286px wide. The icon is 16px. Row gap is 8px. Padding is 8px 12px. The divider is white/10. The field is 14px. Placeholder is `#8A8A8A`. Empty copy is 12px `#8A8A8A`.

### Example

The search select specimen is on the Select page: https://topview-design.vercel.app/#components-controls/controls-select.
