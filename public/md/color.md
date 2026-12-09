# Color

Brand purple, supporting accents, and Gray roles.

## Brand purple

Primary brand scale. Purple 500 is `#731DFB`, token `--topview-purple`. Purple 400 is the Board slider / switch.

| Name | Hex | Use |
|---|---|---|
| Purple 50 | `#F4EBFF` | Subtle backgrounds |
| Purple 100 | `#E2CCFF` | Disabled states |
| Purple 200 | `#CBA6FF` | Light borders |
| Purple 300 | `#A873FF` | Accent hover |
| Purple 400 | `#9452FF` | Slider / switch / secondary actions |
| Purple 500 | `#731DFB` | Brand primary |
| Purple 600 | `#6819E3` | Primary hover |
| Purple 700 | `#5114B1` | Primary pressed |
| Purple 800 | `#3F0F8A` | Deep accents |
| Purple 900 | `#300C69` | Text overlays |
| Purple 950 | `#1A0638` | Grounding |

Brand purple is only for the primary action. It is not a layer. Official Generate `#4E40F3` and the Board switch / slider `#9452FF` stay separate.

## Supporting colors

Accents the product uses often, outside the purple and gray scales.

| Name | Hex | Use |
|---|---|---|
| Team Sky | `#3D7AE8` | Team plan CTA |
| Credits Lilac | `#D4B5FF` | Credits icon / status text |
| Promo Pink | `#F0B7FF` | Strikethrough / promo |
| Credits Magenta | `#ED1572` | Credits badge |
| Enterprise Gold | `#FFD666` | Enterprise CTA stop |

## Gray roles

Light values come from the Ad Studio `:root`. Copy hexes from this table. Do not invent a gray.

Light background and surface are both `#FFFFFF`. The border separates them.

<!-- gray-roles:start -->

| Role | When to use | Dark | Light |
|---|---|---|---|
| `background` | 页底 | `#101010` | `#FFFFFF` |
| `surface` | 主面板、输入、会话 | `#131313` | `#FFFFFF` |
| `surface-raised` | 菜单、tooltip、抬起的一层 | `#242424` | `#FAFAFA` |
| `overlay` | 压暗整页的蒙层。不是菜单 | `#00000099` | `#00000099` |
| `fill` | 弱填充、图标砖。不是悬停 | `#2F2F2F` | `#F5F5F5` |
| `text` | 正文和主信息。最实的一档 | `#FFFFFF` | `#0A0A0A` |
| `text-secondary` | 仍可读的说明、标签 | `#D4D4D4` | `#171717` |
| `text-muted` | 可忽略的旁注、时间 | `#8A8A8A` | `#737373` |
| `border-subtle` | 低对比分隔。优先白透明 | `#FFFFFF12` | `#E5E5E5` |
| `border-strong` | 更明显的分隔、灰实线 | `#232323` | `#D1D5DC` |

<!-- gray-roles:end -->

Names are `--tv-color-*`. They are not written into `index.css` this round. There is no product light switch. Glass stays out of Gray. `overlay` is not the Overlays component.

Text has three tiers: `text`, `text-secondary`, `text-muted`. Do not use `ink` or `muted`. `text-disabled` stays deferred. When the text tier is uncertain, use the more solid tier.

Hover and focus are not color tokens. Fill stays weak fill, including gray-background hover `#2F2F2F`.

Menu grounds `#141414` and `#222222` stay out of `surface-raised`. Other dialogs use black/50 to /80 and stay unmerged.

Glass is a material, not a layer. It needs content behind it. Without that, use the solid fill of that layer.

A white toast is an inverse layer, not the light theme.

A flyout item divider is not a third border token. Narrow-rail flyout: `#404042`. Home Dock flyout: `#FFFFFF1A` / `bg-white/10`.

Do not use the docs reading background `#EFEFEF` as a product color.

## Gradients

Approved brand and product gradients.

| Name | Use | CSS |
|---|---|---|
| Home Title | Homepage hero title | `linear-gradient(90deg, #AEB4BE 0%, #F2F4F7 28%, #FFFFFF 50%, #F2F4F7 72%, #AEB4BE 100%)` |
| Home Accent | Homepage title hover / highlight | `linear-gradient(150deg, #C9A4FF 0%, #9B4DFF 45%, #731DFB 100%)` |
| Fill Gradient | Primary fill | `linear-gradient(180deg, #731DFB 0%, #A873FF 100%)` |
| Text Gradient | Headings and emphasis | `linear-gradient(90deg, #A873FF 0.04%, #E2CCFF 99.93%)` |
| Business Ribbon | Business plan banner | `linear-gradient(94deg, #A78BFA 0%, #E879F9 35%, #FB7185 65%, #FDE047 100%)` |
| Trial Ribbon | Pro trial banner | `linear-gradient(94deg, #FF7A2F 0%, #FF3B5C 50%, #FF6BB5 100%)` |
| Enterprise CTA | Contact sales button | `linear-gradient(90deg, #FFFFFF 0%, #FFF3D6 50%, #FFD666 100%)` |
| Credits Badge | Credits badge | `radial-gradient(32.86% 208.82% at 50% 45.45%, #F920D1 0%, #ED1572 100%)` |

## Contrast

White on Purple 500 passes AAA (7.08:1). Purple 400 on black passes AA (4.91:1). Purple 500 on white passes AA (6.16:1). On a dark background, Purple 300 is the recommended primary text. Purple 500 and Purple 400 pass AA. Purple 600 fails small text (3.13:1).
