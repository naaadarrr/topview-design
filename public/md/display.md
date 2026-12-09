# Display

Badges, tags, tabs, avatars, and cards.

## Badge

ModelSelector/Badges.tsx, HOT and NEW. 1px wrapper, radius 8px; face px 6, radius 8px, 10px semibold white, line-height 14px. HOT `#eb0000` → `#95008a` → `#3300fc`; NEW `#FF0000`.

Status badge: 16px pill, 12px medium, 8px pad, flat 15% fill and 50% glow. Purple is Purple 300 `#A873FF`. Gold is Enterprise Gold `#FFD666`. HOT is `#EB0000` and NEW is `#FF0000`.

## Tag

ModelSelector/Tags.tsx: 1px `#4e4e52` border, transparent, radius 5px, px 6, py 4, 11px white/85, line-height 14px, gap 4.

## Avatar

Sidebar/UserAvatar.tsx with no photo: circle, `shadow-sm`, gradient yellow-400 → orange-400 → red-500 → purple-500. md is 24px, lg is 32px, and the ui/avatar default is 40px, same gradient. The dock row in AppSidebar is 40px tall, radius 10px, border `#232323`, padding 8px, with a 24px photo. Name is 14px medium `#e3e3e3`. Plan is 12px medium `#8A8A8A`. Hover fills `#2f2f2f` over 160ms, `cubic-bezier(0.23, 1, 0.32, 1)`, and lengthens to 320ms; press moves down 1px.

## Card

BoardCard. The grid column starts at 236px. Shell radius 16px, padding 4px, fill `#101010`. Rest matches the Film Studio poster: inset highlight, 0 10px 24px shadow, and the resting edge (inset ring white/8, top `rgba(217, 237, 254, 0.14)`, bottom `rgba(217, 237, 254, 0.12)`). Cover is 4/3, radius 12px, ground `#111214`. An empty board uses the three-cell mosaic at white/3.5 with a 2px gap. Title is 15px semibold Outfit. Meta is 11px medium: the count is white/58, the rest white/42. Hover uses the Film Studio poster edge: inset ring white/25, top and bottom `rgba(217, 237, 254)` highlights, and the shadow lifts to 0 14px 30px, over 200ms ease.

Model row: the menu is up to 540px wide. Radius 12px, gap 12px, padding 12×10. The icon well is 40px, radius 12px, border white/5, fill white/8. Name is 14px semibold. Selected fill is `#333333` with a 16px check. The resting row is transparent and hovers to `#1a1a1a`.

## Tabs

ui/tabs.tsx in the Board VoiceoverDialog. List: h-9, radius 12px, white/5, padding 4. Trigger: radius 8px, px 12, py 6, 14px medium, white/70; active white with black text and `shadow-sm`.

The page also shows a sub-tool switch and Home tabs (Cinematic Suite / Film Skills). Copy the specimen.
