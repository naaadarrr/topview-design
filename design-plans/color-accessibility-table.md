# 对比度从三张海报改成一张可扫的表

Written against: `d6a75e8` on `feature/color-optimization`，加上未提交的色彩页改动。

## Evidence chain

- Surface: `http://localhost:3030/#colors` 的 `#colors-accessibility`。
- Problem: 三张大海报只写 Text。Pass 状态约 10px。哪一档适合正文只在 hover 时出现。这节不能用来选配对。
- Design evidence: 页上已有的对比数字和推荐关系。检测器 `undersized-ui-text` 打在 `Pass, AAA (7.08:1)` 这类字符串上。失败配对（例如浅紫字在紫底上）是故意展示的，表里保留，不要为了检测器改色。
- Owner: `pages/Colors.tsx` 的 Accessibility 段，以及 `translations.ts` 里对应文案。
- Scope and affected surfaces: 只这一节。Incorrect Examples 不并进来。
- Uncertainty: 表的每一行必须来自这一节已经写出的配对。没有写出的比率不要现算后当成新规范。若某条只有海报、没有比率，标「页上未写比率」，不要编一个。

## Design decision

用一张表替换三张海报。列是底、字、比率、结果、用于什么。推荐用于正文的那一行一直显示，不依赖 hover。状态字不小于 12px。

## Reuse

- Gray 职责表的四列表格排法，`pages/Colors.tsx` 里 `GRAY_ROLE_GRID` 那一段
- 这一节现有的 hex 和比率文案

不新增品牌色。不把失败示例改成通过。

## Changes

1. `pages/Colors.tsx` 的 Accessibility
   - Change: 海报改成表。每一行能看出底和字。结果用 Pass 或 Fail 的文字，不靠角标颜色单独传达。推荐行有一句常驻说明，例如现有的 primary text 那条。
   - Preserve: 已写出的比率和「不要这样配」的失败例。
   - Verify: 不 hover 也能读到推荐配对。最小字号 12px。浅色主题下表内文字对比足够读。
2. `translations.ts`（en 与 zh）
   - Change: 表头和推荐句两种语言都有。跟 Gray 职责表一样，读者语言是中文时不留下只有英文的表头。
   - Preserve: 比率数字原样。
   - Verify: 切换语言后列名还在，数字不变。

## Scope

- Inherit: `#colors-accessibility`。
- Verify: 深色、浅色、390px 下列不重叠、不横向溢出。
- Exclude: 不改 Incorrect Examples 的渐变对比。不改 Gray 的字色选用值。

## Validation

- Product: 一个人能在这一节指出「正文用哪一档配哪一个底」，不用把鼠标停在色块上。
- Interface: 桌面与 390px，深色与浅色。
- System: 表的结构和 Gray 职责表同类，不另做一套卡片。
- Repository: 这一节不再出现 10px 的 Pass 标签。

## Stop conditions

- Stop if 为了填表需要新算一条页上没有的 WCAG 比率并把它写成规范。先留空。

## Design documentation

- After acceptance and validation: none。对比标准仍以页上已有句子为准。
