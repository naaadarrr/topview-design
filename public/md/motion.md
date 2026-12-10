# Motion

Motion names the duration and ease tokens already in the product.

Ease tokens live in `:root` with the durations.

| Token | Value |
|---|---|
| `--ease-fast` | `cubic-bezier(0.23, 1, 0.32, 1)` |
| `--ease-enter` | `cubic-bezier(0.22, 1, 0.36, 1)` |

## Durations

| Token | Time | Used for |
|---|---|---|
| `--dur-fast` | 160ms | Icon plate, dock row, tab hover |
| `--dur-base` | 200ms | Card edge light |
| `--dur-slow` | 250ms | Popover enter, segment slide |

## By job

| Job | Token | What moves |
|---|---|---|
| Icon plate | `--dur-fast` | Opacity snaps to 1. Scale moves from 0.9 to 1 on `--ease-fast`. |
| Edge light | `--dur-base` | The edge and the drop shadow, on ease. |
| Enter | `--dur-slow` | Fades in from 8px above and scale 0.95, on `--ease-enter`. |
