# 玻璃

人看的页面：https://topview-design.vercel.app/#glass

源码：https://raw.githubusercontent.com/naaadarrr/topview-design/main/registry/material.css

玻璃是一种叫 frost 的材质，分三档，由 index.css 里的 --material-frost-* 令牌控制，通过三个类使用。

- frost-thin 是 `.material-frost-thin`。填充 60%，模糊 12px，饱和 1.3。用于压在图片或媒体上的小控件：图标按钮、轮播箭头、分段控件。
- frost 是 `.material-frost`。填充 82%，模糊 24px，饱和 1.5。用于卡片和 hover 卡片，是默认档。
- frost-thick 是 `.material-frost-thick`。填充 92%，模糊 40px，饱和 1.6。用于浮在内容上、文字必须清晰的面板：悬浮工具条、信息卡片。

暗色底色统一是 #131313（--surface），三档只改透明度。浅色是白色 56%、76%、90%，描边从 #D1D5DC 渐变到 #E5E5E5，文字用 --text。

一个元素只加一个类。类自带 1px 渐变描边（画在 ::after）。自己已经有锁定描边的组件加 `.material-rim-own`，保留自己的描边。

用户要求减少透明，或浏览器不支持 backdrop-filter 时，三档都退回实色并去掉模糊。暗色 #131313，浅色 #FFFFFF。

不要用在 Modal、Dialog、菜单和 Popover 上，它们保留各自的背景。不抄 `.material-plate`，也不抄 toast dock。不新造一种玻璃。

轮播箭头和模块图标保留上下高光条，1px 描边改成上下最亮、两侧渐隐的环。暗色下在 thin 填充上叠一层白色 3%。
