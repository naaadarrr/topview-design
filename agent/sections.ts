export const ORIGIN = 'https://topview-design.vercel.app';
export const LLMS_URL = `${ORIGIN}/llms.txt`;
export const MCP_URL = `${ORIGIN}/mcp`;
export const MCP_TOOLS = ['list_sections', 'get_section', 'search_docs'] as const;

export type AgentSectionId =
  | 'logo'
  | 'color'
  | 'spacing'
  | 'radius'
  | 'typography'
  | 'glass'
  | 'motion'
  | 'forms'
  | 'buttons'
  | 'overlays'
  | 'display'
  | 'toast';

export type AgentSection = {
  id: AgentSectionId;
  title: string;
  /** Human hash, including the leading #. */
  hash: string;
  /** App.tsx activeSection that shows this chapter. */
  pageId: string;
  file: `${AgentSectionId}.md`;
};

export const AGENT_SECTIONS: readonly AgentSection[] = [
  { id: 'logo', title: 'Logo', hash: '#logo', pageId: 'logo', file: 'logo.md' },
  { id: 'color', title: 'Color', hash: '#colors', pageId: 'colors', file: 'color.md' },
  { id: 'spacing', title: 'Spacing', hash: '#spacing', pageId: 'spacing', file: 'spacing.md' },
  { id: 'radius', title: 'Radius', hash: '#radius', pageId: 'radius', file: 'radius.md' },
  { id: 'typography', title: 'Typography', hash: '#typography', pageId: 'typography', file: 'typography.md' },
  { id: 'glass', title: 'Glass', hash: '#glass', pageId: 'glass', file: 'glass.md' },
  { id: 'motion', title: 'Motion', hash: '#motion', pageId: 'motion', file: 'motion.md' },
  { id: 'forms', title: 'Forms', hash: '#components-controls', pageId: 'components-controls', file: 'forms.md' },
  { id: 'buttons', title: 'Buttons', hash: '#components-button', pageId: 'components-button', file: 'buttons.md' },
  { id: 'overlays', title: 'Overlays', hash: '#components-overlays', pageId: 'components-overlays', file: 'overlays.md' },
  { id: 'display', title: 'Display', hash: '#components-display', pageId: 'components-display', file: 'display.md' },
  { id: 'toast', title: 'Toast', hash: '#components-feedback', pageId: 'components-feedback', file: 'toast.md' },
] as const;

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
