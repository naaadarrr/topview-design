# Breadcrumb

A path back through the folders above the current one.

The specimen is `.crumb` in `pages/Components/entry-specimens.css` and `pages/Components/Breadcrumb.tsx`. Page: https://topview-design.vercel.app/#components-display/display-breadcrumb.

The page line says ancestors are `#8A8A8A` and the open folder is white. `#8A8A8A` is the dark `text-muted` role. The ancestor color in CSS is `var(--text-muted)`.

## Purpose

A path back through the folders above the current one.

## When to use

pending.

## When not to use

pending.

## What to use instead

pending.

## States

Ancestor buttons hover to `#ffffff` in dark. The open folder stays `#ffffff`. Disabled and error are pending.

## Accessibility

The specimen is a `<nav>` with `aria-label` set to the folders label. The separator is `aria-hidden="true"`. The open folder is a button with `aria-current="page"`.

## Specimen

Type is 14px / 20px. Gap is `--spacing-03` (8px). The separator is `/`.

An ancestor is at most 96px wide. The open folder is at most 192px wide. Both truncate with an ellipsis.

## Light mode

Under `html.light` and a `[data-light-ready]` ancestor, `index.css` sets `--background`, `--surface`, `--surface-raised`, `--fill`, `--text`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--border-strong`, and `--overlay` to the light hexes in the Color role table. The `--tv-color-*` names in that table are not written into `index.css`. This chapter does not rename either set.

Ancestors use `--text-muted`, so they follow that role. From `pages/Components/light-mode.css`, the hovered button and the open folder use `--text`.

## Example

The breadcrumb specimen is https://topview-design.vercel.app/#components-display/display-breadcrumb.
