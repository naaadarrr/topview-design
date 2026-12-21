/* Decided foundation tokens. The same names and values are in index.css :root.
   Color roles surface-raised, overlay, text, text-secondary and text-muted are
   CSS variables in index.css :root. Pending radius duties (menu item, toast,
   sheet) are not variables. */

export const SPACING_SCALE = [
  { token: '--spacing-01', px: 2 },
  { token: '--spacing-02', px: 4 },
  { token: '--spacing-03', px: 8 },
  { token: '--spacing-04', px: 12 },
  { token: '--spacing-05', px: 16 },
  { token: '--spacing-06', px: 24 },
  { token: '--spacing-07', px: 32 },
  { token: '--spacing-08', px: 40 },
] as const;

export const DURATION_SCALE = [
  { token: '--dur-fast', ms: 160 },
  { token: '--dur-base', ms: 200 },
  { token: '--dur-slow', ms: 250 },
] as const;

export const EASE_SCALE = [
  { token: '--ease-fast', value: 'cubic-bezier(0.23, 1, 0.32, 1)' },
  { token: '--ease-enter', value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
] as const;

export const SHADOW_SCALE = [
  {
    token: '--shadow-sm',
    tv: '--tv-shadow-sm',
    dark: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 2px 8px 0 rgba(0, 0, 0, 0.36)',
    light: '0 1px 2px 0 rgba(0, 0, 0, 0.05), inset 0 0 0 1px rgba(0, 0, 0, 0.08)',
  },
  {
    token: '--shadow-md',
    tv: '--tv-shadow-md',
    dark: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 2px 8px 0 rgba(0, 0, 0, 0.42)',
    light: '0 4px 12px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.05)',
  },
  {
    token: '--shadow-poster',
    tv: '--tv-shadow-poster',
    dark: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 2px 8px 0 rgba(0, 0, 0, 0.36)',
    light: '0 1px 2px 0 rgba(0, 0, 0, 0.05), inset 0 0 0 1px rgba(0, 0, 0, 0.08)',
  },
] as const;

export const RADIUS_SCALE = [
  { token: '--radius-00', px: 4 },
  { token: '--radius-01', px: 6 },
  { token: '--radius-02', px: 8 },
  { token: '--radius-03', px: 10 },
  { token: '--radius-04', px: 12 },
  { token: '--radius-05', px: 16 },
  { token: '--radius-06', px: 20 },
  { token: '--radius-pill', px: 9999 },
] as const;

/* Material: frost. Same names and values as index.css (dark in :root, light in html.light). */
export const MATERIAL_FROST = {
  dark: {
    '--material-frost-thin-bg': 'rgb(19 19 19 / 0.6)',
    '--material-frost-bg': 'rgb(19 19 19 / 0.82)',
    '--material-frost-thick-bg': 'rgb(19 19 19 / 0.92)',
    '--material-frost-edge': 'linear-gradient(180deg, rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.05))',
    '--material-frost-highlight': 'inset 0 1px 0 rgb(255 255 255 / 0.08)',
    '--material-frost-text': '#FFFFFF',
    '--material-frost-solid': '#131313',
  },
  light: {
    '--material-frost-thin-bg': 'rgb(255 255 255 / 0.56)',
    '--material-frost-bg': 'rgb(255 255 255 / 0.76)',
    '--material-frost-thick-bg': 'rgb(255 255 255 / 0.9)',
    '--material-frost-edge': 'linear-gradient(180deg, #D1D5DC, #E5E5E5)',
    '--material-frost-highlight': 'inset 0 1px 0 rgb(255 255 255 / 0.9)',
    '--material-frost-text': '#0A0A0A',
    '--material-frost-solid': '#FFFFFF',
  },
  filter: {
    '--material-frost-thin-filter': 'blur(12px) saturate(1.3)',
    '--material-frost-filter': 'blur(24px) saturate(1.5)',
    '--material-frost-thick-filter': 'blur(40px) saturate(1.6)',
  },
} as const;

export function spacingPx(token: (typeof SPACING_SCALE)[number]['token']): number {
  const row = SPACING_SCALE.find((item) => item.token === token);
  if (!row) throw new Error(token);
  return row.px;
}

export function radiusPx(token: (typeof RADIUS_SCALE)[number]['token']): number {
  const row = RADIUS_SCALE.find((item) => item.token === token);
  if (!row) throw new Error(token);
  return row.px;
}
