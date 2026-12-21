/** Draft role map. Not locked. Not a contract source.
 *  Only existing verified product colors. Nothing is averaged or invented.
 *  GRAY_RULES is for the agent. The Color page does not render it.
 */

/** Rules an agent applies when wiring a new surface. Copy hexes from GRAY_ROLES. */
export const GRAY_RULES = [
  '新界面只用职责名。色值从 GRAY_ROLES 抄，不新造。',
  '深色边框优先白透明。浅色弱分隔是 gray-200，输入框是 gray-300。',
  '字色只用三档。不确定就用更实的那档。',
  '悬停和焦点不是色。',
] as const;

export type ColorRoleId = 'background' | 'surface' | 'surface-raised' | 'overlay';
export type CrossLayerId =
  | 'text'
  | 'text-secondary'
  | 'text-muted'
  | 'border-subtle'
  | 'border-strong'
  | 'fill';

export type RoleCandidate = {
  hex: string;
  /** Translation key on translations[lang].colors */
  sourceKey: string;
  /** When true, show as 待定 (dashed empty frame). Do not fill the candidate color. */
  pending?: boolean;
};

export type DraftSwatch = {
  id: ColorRoleId | CrossLayerId;
  /** Mapped color value (hex or rgba), or null when the role is 待定. */
  hex: string | null;
  /** Other verified values that were not merged into `hex`. */
  alsoVerified?: RoleCandidate[];
};

/** Stacking roles. The Gray table owns the values. Menu grounds stay unmerged. */
export const COLOR_ROLES: DraftSwatch[] = [
  { id: 'background', hex: '#101010' },
  { id: 'surface', hex: '#131313' },
  {
    id: 'surface-raised',
    hex: '#242424',
    alsoVerified: [
      { hex: '#141414', sourceKey: 'layersOverlayBoardFloat' },
      { hex: '#222222', sourceKey: 'layersOverlayBoardSettings' },
    ],
  },
  { id: 'overlay', hex: '#00000099' },
];

export const COLOR_CROSS_LAYER: DraftSwatch[] = [
  {
    id: 'border-subtle',
    hex: '#FFFFFF12',
  },
  { id: 'border-strong', hex: '#232323' },
  { id: 'fill', hex: '#2F2F2F' },
  { id: 'text', hex: '#FFFFFF' },
  { id: 'text-secondary', hex: '#D4D4D4' },
  { id: 'text-muted', hex: '#8A8A8A' },
];

/** Specimen order. Overlay is the dialog scrim. Border is one type
 *  with two levels. Flyout separators are not a token here.
 */
export const COLOR_FORMAL_BOARD: DraftSwatch[] = [
  ...COLOR_ROLES,
  ...COLOR_CROSS_LAYER,
];

/** Gray page rows. locked is the original decided dark.
 *  chosen is one existing hex picked for a pending duty.
 *  pending has no dark hex. Light is the Ad Studio :root value.
 *  border-strong light is the input stroke, border-gray-300.
 *  Names are --tv-color-*, generated into tokens/generated/tokens.css and imported by index.css.
 */
export type GrayRoleId =
  | 'background'
  | 'surface'
  | 'surface-raised'
  | 'overlay'
  | 'fill'
  | 'text'
  | 'text-secondary'
  | 'text-muted'
  | 'border-subtle'
  | 'border-strong';

export type GrayRoleRow = {
  id: GrayRoleId;
  token: string;
  light: string | null;
} & (
  | { status: 'locked' | 'chosen'; dark: string }
  | { status: 'pending'; dark: null }
);

export const GRAY_ROLES: GrayRoleRow[] = [
  { id: 'background', token: '--tv-color-background', status: 'locked', dark: '#101010', light: '#FFFFFF' },
  { id: 'surface', token: '--tv-color-surface', status: 'locked', dark: '#131313', light: '#FFFFFF' },
  { id: 'surface-raised', token: '--tv-color-surface-raised', status: 'chosen', dark: '#242424', light: '#FAFAFA' },
  { id: 'overlay', token: '--tv-color-overlay', status: 'chosen', dark: '#00000099', light: '#00000099' },
  { id: 'fill', token: '--tv-color-fill', status: 'locked', dark: '#2F2F2F', light: '#F5F5F5' },
  { id: 'text', token: '--tv-color-text', status: 'chosen', dark: '#FFFFFF', light: '#0A0A0A' },
  { id: 'text-secondary', token: '--tv-color-text-secondary', status: 'chosen', dark: '#D4D4D4', light: '#171717' },
  { id: 'text-muted', token: '--tv-color-text-muted', status: 'chosen', dark: '#8A8A8A', light: '#737373' },
  { id: 'border-subtle', token: '--tv-color-border-subtle', status: 'locked', dark: '#FFFFFF12', light: '#E5E5E5' },
  { id: 'border-strong', token: '--tv-color-border-strong', status: 'locked', dark: '#232323', light: '#D1D5DC' },
];

export const COLOR_ROLE_PRIMARY = '#731DFB';

/** Solid black. Not background, not the translucent overlay. */
export const COLOR_BLACK = '#000000';
