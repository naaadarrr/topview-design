# 浅色阅读时 Layers 标本上的字保持白色

Written against: `d6a75e8` on `feature/color-optimization`，加上未提交的色彩页改动。

## Evidence chain

- Surface: `http://localhost:3030/#colors`，主题为 light 时的 `#colors-layers`。
- Problem: 标本底是 `rgb(16, 16, 16)`，`background` 标签的计算色是 `rgba(17, 17, 17, 0.7)`。字和底几乎同色。
- Design evidence: `index.css` 里 `html.light .site-docs .stage .text-white\/70` 会把标本内的浅字还原成白。Layers 外壳用的是行内 `background`，没有 `stage`，也不匹配 `[style*="background-color"]`。Gray 小壳已经有 `stage`。
- Owner: `pages/Colors.tsx` 的 Layers 嵌套容器。已有类名 `stage`。
- Scope and affected surfaces: `#colors-layers` 的深色标本。浅色只影响文档底和正文，不把产品标本改成浅色底。
- Uncertainty: none。已在 light 主题下量过计算色。

## Design decision

Layers 的深色嵌套标本加上 `stage`。沿用 Gray 小壳的做法。不新写一套浅色重映射。

## Reuse

- 类 `stage`
- Exemplar: `pages/Colors.tsx` 的 `GrayStackSample` 根节点 `className="stage ..."`
- `index.css` 约 128–165 行的 light 例外

## Changes

1. `pages/Colors.tsx` 的 Layers 嵌套外壳（现为 `rounded-[24px]`、行内 `background` 的那一层，以及里面的 surface / raised 层）
   - Change: 根标本加 `stage`。标本内的 `text-white` 与 `text-white/70` 因此在浅色主题下回到白字。
   - Preserve: 深色主题外观。文档正文在浅色下仍是 `#111` 配 `#EFEFEF`。
   - Verify: light 主题下，标本内 `background` 的计算色是白色或 `rgba(255,255,255,0.7)`，底仍是 `#101010`。

## Scope

- Inherit: 所有放进这个标本的职责标签。
- Verify: Gray 小壳在 light 下字仍是白的。文档标题在 light 下仍是深字。
- Exclude: 不把浅色列的待定填上。不改产品色值。

## Validation

- Product: 切到浅色后，Layers 标本上的职责名可读。
- Interface: 深色、浅色、桌面、390px。
- System: 只复用 `stage`，不新增类。
- Repository: 浏览器里读计算色，不靠截图猜。

## Stop conditions

- Stop if 加上 `stage` 后，文档区的正文也被改成白字。那说明选择器打宽了，先撤回。

## Design documentation

- After acceptance and validation: none。
