# Forms

Field, title field, select, search, segment, switch, checkbox, radio, and slider.

## When to use

- A switch takes effect as soon as it is flipped. It fits settings and other surfaces that are not a form. One thing that is on or off is one switch, not two radios.
- A checkbox is submitted with the form and needs a save action.
- Use a radio when the person picks one of several values.
- A select holds a value, status, or option. The choice stays in the field. A dropdown menu holds actions that run on click. Use a select when there are more than five options, the labels are long, or the values are not fixed, so the row does not jump.
- A segment and a select are both single choice. Use a segment for 2–5 short options so every option stays visible.
- When the list is long, put a search field at the top of the menu and an empty state for no matches.

## Field

Label 14px medium, `#ededed`. Helper 14px, `#a1a1a1`. Stack gap 12px. Input height 36px, radius 28px, 1px border `#262626`, fill `#262626` at 30%, text 14px `#ededed`, placeholder `#a1a1a1`. Caret Purple 400 `#9452FF`. Focus border `#ededed` and a 3px ring at 50%.

Login field is the live `.field-input`: fill `#242424`, inset bottom 1px `#343434`, radius 3px, padding 12px, 16px `#dfdfdf`, placeholder `#9c9c9c`, focus outline 2px `#614fb3` offset 2px. Fields are 8px apart.

Three glass fields sit on the module-card wash, radius 8px. Card A is the locked micro-glass fill at 92% with blur 3px. Banner glass is the arrow fill at 60% with blur 6px, without the circle bevel. Daily is the candidate card at 82%. Focus outline is Purple 400 `#9452FF`.

## Title field

Title 14px medium, `#ededed`, 12px above the field. Field radius 8px, fill `#242424`, inset bottom 1px `#202020`, padding 12px, text 14px `#fff`, placeholder white 40%. Caret Purple 400 `#9452FF`. Focus outline 2px Purple 400 `#9452FF`, offset 2px.

## Native select

Height 36px, width 160px, radius 28px, same border and fill as the input. The browser arrow is removed. Chevron is 16px, `#a1a1a1`, centered, 14px from the right edge.

## Checkbox

16×16, padding 2px, radius 2px, border white/70. Checked fill is the current brand primary `#731DFB`, border transparent, check `hsl(210 40% 98%)`. Disabled opacity 0.5. BackupCodesPanel pairs it with a 13px white/70 label, gap 10px. Activity forms override the checked fill to `#d7b56d` and the radius to 4px.

## Radio

Unchecked is a lucide Circle at 18px, white/20, hover white/40. Checked ring and inner disc use the current brand primary `#731DFB`: 18px, 1px ring, gap 3. Label 14px medium; selected white, unselected white/70.

## Segment

BoardSegmentedTabs: 32px pills, gap 8px, 13px medium, horizontal padding 12px. Inactive fill white/3, text white/72; hover `#3a3a3a` with no fill transition. The selected pill slides in 250ms, `cubic-bezier(0.22, 1, 0.36, 1)`.

## Search select

MentionReferenceMenu: width 286px, 16px icon, row gap 8px, padding 8px 12px, divider white/10, field 14px, placeholder `#8A8A8A`. Empty copy is 12px `#8A8A8A`.
