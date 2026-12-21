# Global Canvas Loading Overlay — 迁移复用指南

> 单文件、零外部 CSS 依赖的全屏 Loading 组件，可直接复制到其他 React 项目。

## 源文件（唯一需要复制的文件）

```
packages/widget/src/collaborativeCanvas/components/GlobalCanvasLoadingOverlay.tsx
```

该文件已内聚：

| 内容 | 说明 |
| --- | --- |
| `LOGO_DOTS` | 3028 个归一化坐标点（来自 `Symbol_White-animated.html`） |
| Canvas 动画 | 高斯波传播 + 鼠标 liquid trail |
| 首帧同步 | `useLayoutEffect` 同步绘制，logo 与文字同时出现 |
| 样式 | 全部 inline style，无需额外 CSS |
| 默认参数 | `DEFAULT_CANVAS_LOADING_ANIMATION_PARAMS` |

**依赖**：仅需 `react` / `react-dom`（React 18+）。

---

## 快速接入

### 1. 复制文件

将 `GlobalCanvasLoadingOverlay.tsx` 放到目标项目的组件目录，例如：

```
src/components/GlobalCanvasLoadingOverlay.tsx
```

### 2. 挂载到页面容器

父容器需 `position: relative`（或 `absolute`/`fixed` 全屏层），overlay 使用 `position: absolute; inset: 0` 覆盖其内部。

```tsx
import { GlobalCanvasLoadingOverlay } from '@/components/GlobalCanvasLoadingOverlay';

export function AppShell({ ready }: { ready: boolean }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      {/* 你的主内容 */}
      <MainContent />

      <GlobalCanvasLoadingOverlay visible={!ready} />
    </div>
  );
}
```

### 3. 控制 `visible`

`visible={true}` → 显示黑色全屏 loading；`visible={false}` → 500ms 淡出（组件仍挂载，便于平滑过渡）。

---

## Props API

```tsx
interface GlobalCanvasLoadingOverlayProps {
  /** false 时淡出隐藏 */
  visible: boolean;
  /** 默认 "Loading..." */
  text?: string;
  className?: string;
  /** Logo 边长 px，默认 80 */
  logoSize?: number;
  /** Logo 与文字间距 px，默认 24 */
  textGap?: number;
  /** 覆盖动画参数（见下表） */
  animationParams?: Partial<CanvasLoadingAnimationParams>;
}
```

---

## 动画参数（当前生产默认值）

```tsx
import {
  DEFAULT_CANVAS_LOADING_ANIMATION_PARAMS,
  type CanvasLoadingAnimationParams,
} from '@/components/GlobalCanvasLoadingOverlay';

const custom: Partial<CanvasLoadingAnimationParams> = {
  dotSize: 7.5,
  speed: 1.1,
  restOpacity: 0.32,
  wavelength: 0.52,
  sharpness: 0.41,
  trailRadius: 0.12,
  trailScaleGain: 1.2,
  trailPush: 0.02,
  trailLifeMs: 100,
};
```

| 字段 | 含义 |
| --- | --- |
| `dotSize` | 圆点基准半径 |
| `speed` | 波传播速度 |
| `wavelength` / `sharpness` | 波峰宽度与锐度 |
| `restOpacity` | 静止态透明度 |
| `trailRadius` | 鼠标轨迹影响半径（归一化 0–1） |
| `trailScaleGain` | 轨迹缩放增益 |
| `trailPush` | 轨迹位移推力 |
| `trailLifeMs` | 轨迹样本存活时间 ms |

---

## 在本仓库（topview-canvas）中的用法

```tsx
// packages/widget/src/collaborativeCanvas/CollaborativeCanvasView.tsx
const showLoadingOverlay = !canvasReady || loadingPreviewForced;

<GlobalCanvasLoadingOverlay visible={showLoadingOverlay} />
```

`canvasReady` 由 `CollaborativeCanvas.tsx` 管理：需等待 `syncStateReceived`（服务端 `sync_state`）+ 初始媒体加载完成后才置 `true`，避免 onboarding 空态闪现。

开发预览（强制保持 loading）：

```
/canvas/default?forceLogin=false&loadingPreview=1
```

---

## 无障碍与性能

- Overlay 带 `aria-busy={visible}`、`aria-live="polite"`
- Logo canvas 带 `aria-hidden`（装饰性动画）
- 尊重 `prefers-reduced-motion: reduce`：关闭鼠标轨迹，仅保留波传播
- `devicePixelRatio` 上限 2，避免高分屏过度绘制

---

## 替换 Logo 形状

1. 准备 SVG / HTML 点阵源（参考 `_docs/assets/Symbol_White-animated.html`）
2. 提取归一化 `[x, y]` 坐标数组（0–1 范围）
3. 替换 `GlobalCanvasLoadingOverlay.tsx` 内 `LOGO_DOTS` 常量
4. 按视觉效果微调 `DEFAULT_CANVAS_LOADING_ANIMATION_PARAMS`

---

## 迁移检查清单

- [ ] 已复制 `GlobalCanvasLoadingOverlay.tsx` 单文件
- [ ] 父容器有定位上下文（`relative` / `absolute` / `fixed`）
- [ ] `visible` 与业务 ready 状态绑定
- [ ] 目标项目已安装 React 18+
- [ ] （可选）覆盖 `text` / `animationParams` / `logoSize`
- [ ] 本地验证：刷新时 logo 与文字同时出现、鼠标划过有 liquid trail

---

## 文件变更记录（本分支）

| 变更 | 说明 |
| --- | --- |
| 新增 | `GlobalCanvasLoadingOverlay.tsx` |
| 删除 | `CanvasLoadingLogo.tsx`、`logoDotsData.ts` |
| 删除 CSS | `styles.css` 中 `.tc-canvas-loading-*`（样式已内聚到组件） |
| 引用 | `CollaborativeCanvasView.tsx` 改为使用 `GlobalCanvasLoadingOverlay` |
