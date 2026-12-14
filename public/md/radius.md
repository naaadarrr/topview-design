# Radius

Radius sets `--radius-00` through `--radius-pill` for corners in the product.

`--radius-00` through `--radius-06` and `--radius-pill` are in `:root`. `--radius-06` is 20px for modals. The toast specimen is `--radius-05` (16px). Menu item, pill, and sheet stay 待定.

## Scale

| Token | Value | Use |
|---|---|---|
| `--radius-00` | 4px | Tight corner |
| `--radius-01` | 6px | Tab |
| `--radius-02` | 8px | Button / icon / tooltip |
| `--radius-03` | 10px | Segment option |
| `--radius-04` | 12px | Item / track |
| `--radius-05` | 16px | Panel / toast |
| `--radius-06` | 20px | Modal |
| `--radius-pill` | 9999px | Pill |

## Used by

| Duty | Value | Used |
|---|---|---|
| Icon tile | `--radius-00` · 4px | Alert B icon tile 36×36 and close 28×28. |
| Tooltip | `--radius-02` · 8px | The tooltip specimen `.tt`. |
| Tab | `--radius-01` · 6px | Board `--panel-tab-radius`, ToolTab. |
| Button | `--radius-02` · 8px | Board `--panel-button-radius`; Generate `rounded-lg`. |
| Icon | `--radius-02` · 8px | Community / Film Studio hover icons, 32×32. |
| Menu item | 待定 | Board `--panel-menu-item-radius` is 8px in global.css and 10px in the Tailwind fallback. |
| Segment option | `--radius-03` · 10px | Board `--panel-segment-item-radius`. |
| Item | `--radius-04` · 12px | Board `--panel-item-radius`, model list items. |
| Segment track | `--radius-04` · 12px | Board `--panel-segment-radius`. |
| Panel | `--radius-05` · 16px | Board `--panel-radius` (triggers and overlays); homepage cards `rounded-[16px]`. |
| Modal | `--radius-06` · 20px | Plugin modal radius 20px, and MCP result cards 20px. |
| Pill | 待定 | Switches, chips, and badges use full or 50px pills. No single token. |
| Toast | `--radius-05` · 16px | The toast specimen `.glass-toast`. |
| Sheet | 待定 | Some Film Studio shells and dialogs use 24px; no Board token. |
