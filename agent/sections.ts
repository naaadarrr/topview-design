export const ORIGIN = 'https://topview-design.vercel.app';
export const DESIGN_PATH = '/design.md';
export const DESIGN_URL = `${ORIGIN}${DESIGN_PATH}`;
export const LLMS_URL = `${ORIGIN}/llms.txt`;
export const MCP_URL = `${ORIGIN}/mcp`;
export const MCP_TOOLS = ['list_sections', 'get_section', 'search_docs'] as const;

export type AgentSectionId =
  | 'logo'
  | 'color'
  | 'spacing'
  | 'radius'
  | 'shadow'
  | 'typography'
  | 'glass'
  | 'motion'
  | 'icons'
  | 'forms'
  | 'input'
  | 'search'
  | 'upload'
  | 'slider'
  | 'buttons'
  | 'overlays'
  | 'modal'
  | 'display'
  | 'breadcrumb'
  | 'toast'
  | 'empty'
  | 'rules';

export type AgentSection = {
  id: AgentSectionId;
  title: string;
  summary: string;
  /** Human hash, including the leading #. */
  hash: string;
  /** App.tsx activeSection that shows this chapter. */
  pageId: string;
  file: `${AgentSectionId}.md`;
};

export const AGENT_SECTIONS: readonly AgentSection[] = [
  {
    id: 'logo',
    title: 'Logo',
    summary:
      'Logo covers the approved horizontal, vertical, and symbol lockups, the Lottie animation, and the favicon sizes.',
    hash: '#logo',
    pageId: 'logo',
    file: 'logo.md',
  },
  {
    id: 'color',
    title: 'Color',
    summary:
      'Color covers brand purple, supporting accents, Gray roles, approved gradients, and contrast pairs.',
    hash: '#colors',
    pageId: 'colors',
    file: 'color.md',
  },
  {
    id: 'spacing',
    title: 'Spacing',
    summary:
      'Spacing sets the scale from 2px to 40px and how space grows from inside an element out to page modules.',
    hash: '#spacing',
    pageId: 'spacing',
    file: 'spacing.md',
  },
  {
    id: 'radius',
    title: 'Radius',
    summary: 'Radius sets `--radius-00` through `--radius-pill` for corners in the product.',
    hash: '#radius',
    pageId: 'radius',
    file: 'radius.md',
  },
  {
    id: 'shadow',
    title: 'Shadow',
    summary: 'Shadow sets `--tv-shadow-sm`, `--tv-shadow-md`, and `--tv-shadow-poster` for restrained card elevation.',
    hash: '#shadow',
    pageId: 'shadow',
    file: 'shadow.md',
  },
  {
    id: 'typography',
    title: 'Typography',
    summary:
      'Typography sets Darker Grotesque for titles, Instrument Sans for body, and the six text styles on this page.',
    hash: '#typography',
    pageId: 'typography',
    file: 'typography.md',
  },
  {
    id: 'glass',
    title: 'Glass',
    summary:
      'Glass sets the three frost material tiers, their --material-frost-* tokens, the classes, and where each tier is used.',
    hash: '#glass',
    pageId: 'glass',
    file: 'glass.md',
  },
  {
    id: 'motion',
    title: 'Motion',
    summary: 'Motion names the duration and ease tokens already in the product.',
    hash: '#motion',
    pageId: 'motion',
    file: 'motion.md',
  },
  {
    id: 'forms',
    title: 'Forms',
    summary:
      'Forms covers field, title field, select, search select, segment, switch, checkbox, and radio. Input area, search, upload, and slider have their own chapters.',
    hash: '#components-controls',
    pageId: 'components-controls',
    file: 'forms.md',
  },
  {
    id: 'buttons',
    title: 'Buttons',
    summary:
      'Buttons lists the 7 variants. The unsized primary is 39px. Sized primary heights are 28, 32, 36, 40, and 48. The 28px size uses 12px type and 8px side padding. Link radius is 6px. The other variants use 8px.',
    hash: '#components-button',
    pageId: 'components-button',
    file: 'buttons.md',
  },
  {
    id: 'overlays',
    title: 'Overlays',
    summary:
      'Overlays covers dropdown menu, popover, tooltip, dialog, tour, and hover. Modal has its own chapter.',
    hash: '#components-overlays',
    pageId: 'components-overlays',
    file: 'overlays.md',
  },
  {
    id: 'display',
    title: 'Display',
    summary:
      'Display covers badge, tag, avatar, card, and tab specs already in the product. Breadcrumb has its own chapter.',
    hash: '#components-display',
    pageId: 'components-display',
    file: 'display.md',
  },
  {
    id: 'toast',
    title: 'Toast',
    summary:
      'Toast places feedback at the top of the page. Skeleton is drawn from the content\'s own layout with a white 4.5% fill and a slow shimmer. Empty has its own chapter.',
    hash: '#components-feedback',
    pageId: 'components-feedback',
    file: 'toast.md',
  },
  {
    id: 'icons',
    title: 'Icons',
    summary:
      'Icons lists the five sizes xs 14, sm 16, md 18, lg 20, and xl 24, on a 16px grid, grouped by use. The No data image is 120px.',
    hash: '#icons',
    pageId: 'icons',
    file: 'icons.md',
  },
  {
    id: 'input',
    title: 'Input area',
    summary:
      'Input area is the multi-line prompt surface: 416px wide, 16px radius, textarea min-height 240px.',
    hash: '#components-controls/controls-input',
    pageId: 'components-controls',
    file: 'input.md',
  },
  {
    id: 'search',
    title: 'Search',
    summary:
      'Search is a 40px pill field. One variant shows the shortcut chip. The other leaves it out.',
    hash: '#components-controls/controls-search',
    pageId: 'components-controls',
    file: 'search.md',
  },
  {
    id: 'upload',
    title: 'Upload',
    summary: 'Upload is a 32px toolbar icon and a 96px drop tile.',
    hash: '#components-controls/controls-upload',
    pageId: 'components-controls',
    file: 'upload.md',
  },
  {
    id: 'slider',
    title: 'Slider',
    summary: 'Slider sets a value on a range. The page shows a medium track, a ticked track, and a small track.',
    hash: '#components-controls/controls-slider',
    pageId: 'components-controls',
    file: 'slider.md',
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    summary: 'Breadcrumb is the folder path: 14px, ancestors muted, the open folder white, separator /.',
    hash: '#components-display/display-breadcrumb',
    pageId: 'components-display',
    file: 'breadcrumb.md',
  },
  {
    id: 'modal',
    title: 'Modal',
    summary:
      'Modal is a 540px overlay with 20px radius, a title, and a close icon. One variant applies on click. Another has Cancel and Apply. A third has one Apply button.',
    hash: '#components-overlays/overlays-modal',
    pageId: 'components-overlays',
    file: 'modal.md',
  },
  {
    id: 'empty',
    title: 'Empty',
    summary: 'Empty is a 56px tile with a 24px folder glyph and a line under it.',
    hash: '#components-feedback/feedback-empty',
    pageId: 'components-feedback',
    file: 'empty.md',
  },
  {
    id: 'rules',
    title: 'Rules',
    summary:
      'Rules copies whenToUse, never, and notFor from the contract, and records everyday white primary buttons with restrained brand purple. The Rules page stays hidden. This file does not change the contract.',
    hash: '#components-rules',
    pageId: 'components-rules',
    file: 'rules.md',
  },
] as const;

/** Reading order for llms.txt. Every section id appears once. */
export const LLMS_FOUNDATION_IDS: readonly AgentSectionId[] = [
  'logo',
  'color',
  'spacing',
  'radius',
  'shadow',
  'typography',
  'glass',
  'motion',
  'icons',
];

export const LLMS_COMPONENT_IDS: readonly AgentSectionId[] = [
  'forms',
  'input',
  'search',
  'upload',
  'slider',
  'buttons',
  'overlays',
  'modal',
  'display',
  'breadcrumb',
  'toast',
  'empty',
];

export const LLMS_RULE_IDS: readonly AgentSectionId[] = ['rules'];

export function markdownPath(id: AgentSectionId): string {
  return `/md/${id}.md`;
}

export function markdownUrl(id: AgentSectionId): string {
  return `${ORIGIN}${markdownPath(id)}`;
}

export function pageUrl(hash: string): string {
  return `${ORIGIN}/${hash}`;
}

export function sectionByPageId(pageId: string): AgentSection | undefined {
  return AGENT_SECTIONS.find((section) => section.pageId === pageId);
}

export function sectionByIdOrTitle(value: string): AgentSection | undefined {
  const needle = value.trim().toLowerCase();
  if (!needle) return undefined;
  return AGENT_SECTIONS.find(
    (section) => section.id === needle || section.title.toLowerCase() === needle,
  );
}
