# 色彩页只留一份职责合同，overlay 只表示弹窗遮罩

Written against: `d6a75e8` on `feature/color-optimization`，加上未提交的 Gray 职责改动。

## Evidence chain

- Surface: `http://localhost:3030/#colors` 的 Layers 与 Gray。源文件 `pages/Colors.tsx`、`translations.ts`、`constants/colorRoles.ts`。
- Problem: Layers 写 overlay 是 “Floating layers (dialogs, menus).”，并挂 `#141414`、`#222222`。Gray 写「压暗整页的蒙层。不是菜单」，值是 `rgba(0, 0, 0, 0.6)`。同一页两个可复制的 overlay。
- Design evidence: `translations.ts` 的 `grayWhenOverlay`、`layersDutyOverlay`。Dialog 说明里的遮罩是 `bg-black/60`。`GRAY_ROLES` 里 overlay 的 status 是 `chosen`。
- Owner: `GRAY_ROLES` 是职责和深色值的唯一来源。Layers 嵌套标本只展示，不再另列 hex。
- Scope and affected surfaces: `pages/Colors.tsx` 的 `#colors-layers`，`translations.ts` 的 layers 文案（en 与 zh 两套），`constants/colorRoles.ts` 的 `COLOR_ROLES` overlay `alsoVerified`。
- Uncertainty: `#141414`、`#222222` 仍是已记录的菜单底。挪走时不要删掉这两条记录，不要并进 surface-raised 的选用值 `#242424`。

## Design decision

职责表只留 Gray 那一张。Layers 只保留嵌套标本，标本上的 overlay 用 `GRAY_ROLES` 的 `rgba(0, 0, 0, 0.6)`，文案与「压暗整页的蒙层。不是菜单」一致。菜单底改记在 surface-raised 的未合并记录里，或留在 Merge draft，不再叫 overlay。

## Reuse

- `GRAY_ROLES`、`grayDark`、`GrayOverlayPair`
- Exemplar: `pages/Colors.tsx` 里的 `GrayOverlayPair` 和 Gray 职责表

不新增 token，不把 `--tv-color-*` 写进 `index.css`。

## Changes

1. `pages/Colors.tsx` 的 `#colors-layers`
   - Change: 删掉 On the layer 那套独立 hex 列表。嵌套标本的字、底、遮罩从 `GRAY_ROLES` 读取。overlay 层画半透明遮罩，不画实色菜单板。
   - Preserve: background、surface、surface-raised、fill、两条边、三档字的已有深色。Merge draft 整段保留。
   - Verify: 页上 overlay 只出现一个可复制的值，`rgba(0, 0, 0, 0.6)`。搜不到 “Floating layers (dialogs, menus)”。
2. `translations.ts`（en 与 zh）
   - Change: Layers 不再给 overlay 第二套职责句。菜单底的说明改挂到 surface-raised 的未合并注记。
   - Preserve: Gray 的「能 / 不能」、已锁、选用、待定。
   - Verify: 两套语言都不再把 overlay 说成菜单。
3. `constants/colorRoles.ts`
   - Change: `COLOR_ROLES` 的 overlay 不再把 `#141414`、`#222222` 放在 overlay 的 `alsoVerified`。这两条改到 surface-raised 的未合并记录，hex 仍是原值。
   - Preserve: `GRAY_ROLES` 的 locked 与 chosen 色值。浅色列继续是 `null`。
   - Verify: overlay 行的 dark 仍是 `rgba(0, 0, 0, 0.6)`。

## Scope

- Inherit: Layers 标本、Gray 表、给工程折叠。
- Verify: `#colors-layers`、`#colors-gray`，桌面与 390px，深色与浅色。
- Exclude: 不改 `index.css` 变量，不改 `homepageGrays.ts` 的分类，不改 Dialog 组件页正文，不合并 `#1C1C1C`、`#1A1A1A`。

## Validation

- Product: 设计师在 Layers 看到的遮罩和 Gray 表是同一个值。点复制只得到 `rgba(0, 0, 0, 0.6)`。
- Interface: 深色、浅色、390px。标本里菜单字样不再盖在 overlay 上。
- System: 职责 hex 只从 `GRAY_ROLES` 来。
- Repository: 在页面上搜 `Floating layers` 与 `#222222` 的 overlay 标注，两者都不应再出现在 overlay 名下。

## Stop conditions

- Stop if 菜单底被并进 `#242424`，或有人要新写一个遮罩色。`black/50` 到 `black/80` 继续不并。

## Design documentation

- After acceptance and validation: 不改 `contracts/DESIGN.md`。这页仍是草案，不是锁定合同。
