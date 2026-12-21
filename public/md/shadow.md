# Shadow

Shadow sets the restrained elevation tokens `--tv-shadow-sm` and `--tv-shadow-poster`.

Dark is the default in `:root`. Light values apply under `html.light [data-light-ready]`. The older names `--shadow-sm` and `--shadow-poster` stay as aliases.

## Scale

| Token | Dark | Light | Use |
|---|---|---|---|
| `--tv-shadow-sm` | `inset 0 1px 0 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 2px 8px 0 rgba(0, 0, 0, 0.36)` | `0 1px 2px 0 rgba(0, 0, 0, 0.05), inset 0 0 0 1px rgba(0, 0, 0, 0.08)` | Restrained card elevation |
| `--tv-shadow-poster` | same as `--tv-shadow-sm` | same as `--tv-shadow-sm` | Poster material card |

## Poster

The Poster hover card (`.hover-poster`) reads `--tv-shadow-poster`.

- Light fill is `#FFFFFF`.
- Light shadow is the light value of `--tv-shadow-poster`.
- Light hover fill is `#FFFFFF`. Light hover shadow is `0 4px 12px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.05)`.
- Dark shadow is the dark value of `--tv-shadow-poster`.
- Frost, Flat, and Glass keep their own edges.

Do not invent a heavier drop for Poster.
