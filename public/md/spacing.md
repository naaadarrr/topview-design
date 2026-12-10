# Spacing

Spacing sets the scale from 2px to 40px and how space grows from inside an element out to page modules. Tokens `--spacing-01` to `--spacing-08` start at 2px, then use multiples of 4.

`rem` is px ÷ 16. Values come from the product. The variables are in `:root`.

## Scale

| Token | rem | px |
|---|---|---|
| `--spacing-01` | 0.125 | 2 |
| `--spacing-02` | 0.25 | 4 |
| `--spacing-03` | 0.5 | 8 |
| `--spacing-04` | 0.75 | 12 |
| `--spacing-05` | 1 | 16 |
| `--spacing-06` | 1.5 | 24 |
| `--spacing-07` | 2 | 32 |
| `--spacing-08` | 2.5 | 40 |

## Rhythm by nesting

Innermost first. Homepage card padding varies by card, 待定.

| Where | Space |
|---|---|
| Icon and text | `--spacing-03` · 8px |
| Component padding | `--spacing-04` · 12px |
| Items in a group | `--spacing-04` · 12px · 待定, not larger than Component padding |
| Between components | `--spacing-05` · 16px |
| Between sections | 待定 |
| Between page modules | `--spacing-08` · 40px |

## Nested padding

When a container holds another, pad all four sides equally where the layout needs it, and keep the outer padding larger than the inner.

Illustrative pairing on the page: outer panel `--spacing-05` · 16px, inner overlay `--spacing-04` · 12px. Each value is from the product, but the two containers are not one product screen.
