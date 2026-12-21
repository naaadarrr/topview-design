# 窄屏能跳到色彩各节，紫色阶能直接点名复制

Written against: `d6a75e8` on `feature/color-optimization`，加上未提交的色彩页改动。

## Evidence chain

- Surface: `http://localhost:3030/#colors`，视口宽 390px，以及 Brand Purple 色阶。
- Problem: `aside` 在 `lg` 以下是 `hidden`，窄屏没有 Purple 到 Incorrect 的入口。紫色阶 11 格是 `div`，默认不显示档名或 hex，键盘到不了。
- Design evidence: `constants.tsx` 里 Color 的子项 id：`colors-purple`、`colors-supporting`、`colors-layers`、`colors-gray`、`colors-gradients`、`colors-accessibility`、`colors-incorrect`。页内 section 已有对应 id。
- Owner: `pages/Colors.tsx` 的色阶渲染，以及 Color 页顶部。侧栏组件不要为了这一页改成全局抽屉，除非同一侧栏在别的基础页也消失。
- Scope and affected surfaces: Color 页。桌面侧栏保持原样。
- Uncertainty: 色阶数据里的档名以 `pages/Colors.tsx` 现有 scale 为准，不要发明 Purple 400 的新 hex。

## Design decision

窄屏在 Color 标题下加一排已有锚点，链到现成 section id。紫色阶的每一格改成 `button`，默认写出档名，点击复制现有 hex，并有可见的 focus 环。

## Reuse

- 现有 section id 与 `copyToClipboard`
- Exemplar: Supporting 色卡的复制按钮

不新增颜色。字号不小于 12px。

## Changes

1. `pages/Colors.tsx` 的 Color 页头
   - Change: `lg` 以下显示一排文字锚点。Purple、Supporting、Layers、Gray、Gradients、Accessibility、Incorrect。点了滚动到对应 section。滚动容器是 `main`。
   - Preserve: `lg` 及以上的侧栏。
   - Verify: 390px 下能从页头点到 `#colors-gray`，页面没有横向溢出。
2. `pages/Colors.tsx` 的 Brand Purple 色阶
   - Change: 每格是 `button`。默认可见档名。`aria-label` 含 hex。点击复制该格现有 hex。`focus-visible` 有轮廓。
   - Preserve: 色值、色阶顺序、桌面上的整条色带。
   - Verify: 键盘能聚焦到 Purple 400 所在格并复制它现在的 hex。

## Scope

- Inherit: 只这一页的色阶和页头。
- Verify: 桌面色带没有被锚点挤乱。复制反馈仍是短时的 Copied。
- Exclude: 不改 Supporting、Gradients 的卡片。不新增搜索。

## Validation

- Product: 手机上能跳到 Gray。能在不靠 hover 的情况下拷到某一档紫。
- Interface: 390px 与桌面，深色与浅色。
- System: 锚点只用现成 id。
- Repository: 390px 下 `document` 或 `main` 没有横向滚动。键盘 Tab 能进到色阶按钮。

## Stop conditions

- Stop if 色阶按钮要改某个紫的 hex。档名可以显示，值不能改。

## Design documentation

- After acceptance and validation: none。
