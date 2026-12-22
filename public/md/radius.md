# Radius

Radius sets `--radius-00` through `--radius-pill` for corners in the product.

`--radius-00` through `--radius-06` and `--radius-pill` are in `:root`. `--radius-06` is 20px for modals. Sheet stays 待定.

## Scale

| Token | Value | Use |
|---|---|---|
| `--radius-00` | 4px | Tight corner |
| `--radius-01` | 6px | Link / search chip |
| `--radius-02` | 8px | Button / icon / tooltip |
| `--radius-03` | 10px | Dock row |
| `--radius-04` | 12px | Select / cover |
| `--radius-05` | 16px | Panel / toast |
| `--radius-06` | 20px | Modal |
| `--radius-pill` | 9999px | Pill |

## Used by

| Duty | Value | Used |
|---|---|---|
| Icon tile | `--radius-00` · 4px | The spacing page diagram `.space-nest-icon`, 16×16. |
| Tooltip | `--radius-02` · 8px | The tooltip specimen `.tt`. |
| Tab | pill / 8px / 20px | `.voice-tab` is `--radius-pill`. `.subtool-btn` is `--radius-02` (8px). `.home-tab-chip` is `--radius-pill`. |
| Button | `--radius-02` · 8px | The button specimen, except link, which uses `--radius-01` (6px). |
| Icon | `--radius-02` · 8px | The hover icon specimen `.module-icon`, 32×32. |
| Menu item | `--radius-02` · 8px | The dropdown specimen `.tv-menu-item`. |
| Segment option | `--radius-pill` · 9999px | The segment specimen `.home-mode-tab`. |
| Item | `--radius-04` · 12px | The select specimen `.select-trigger`, and the card cover. |
| Segment track | `--radius-pill` · 9999px | The segment specimen `.home-mode-tabs` and `.home-mode-indicator`. |
| Panel | `--radius-05` · 16px | The card shell. |
| Modal | `--radius-06` · 20px | The modal specimen. |
| Pill | `--radius-pill` · 9999px | The switch specimen `.board-switch` and the badge specimen `.hf-badge`. |
| Toast | `--radius-05` · 16px | The toast specimen `.glass-toast`. |
| Sheet | 待定 | No sheet specimen on this site sets one radius. |
