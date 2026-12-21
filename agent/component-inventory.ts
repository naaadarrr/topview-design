/**
 * Single source for Overview health metrics and the component directory.
 * Counts come from sidebar entries, the published registry, chapter markdown,
 * the agent catalog, and the token catalog. Nothing here is a hardcoded total.
 */

export const GUIDANCE_SECTIONS = [
  'Purpose',
  'When to use',
  'When not to use',
  'What to use instead',
  'States',
  'Accessibility',
] as const;

export type GuidanceSection = (typeof GUIDANCE_SECTIONS)[number];

export type ComponentDocMap = {
  file: string;
  /** `##` heading inside a shared chapter. `null` means the six sections are top-level `##` headings. */
  heading: string | null;
};

/** Sidebar component id → markdown chapter and optional subsection. Headings match public/md. */
export const COMPONENT_DOC_MAP: Record<string, ComponentDocMap> = {
  'nav-components-button': { file: 'buttons.md', heading: null },
  'nav-controls-field': { file: 'forms.md', heading: 'Field' },
  'nav-controls-input': { file: 'input.md', heading: null },
  'nav-controls-search': { file: 'search.md', heading: null },
  'nav-controls-select': { file: 'forms.md', heading: 'Native select' },
  'nav-controls-upload': { file: 'upload.md', heading: null },
  'nav-controls-segment': { file: 'forms.md', heading: 'Segment' },
  'nav-controls-checkbox': { file: 'forms.md', heading: 'Checkbox' },
  'nav-controls-switch': { file: 'forms.md', heading: 'Switch' },
  'nav-controls-radio': { file: 'forms.md', heading: 'Radio' },
  'nav-controls-slider': { file: 'slider.md', heading: null },
  'nav-display-badge': { file: 'display.md', heading: 'Badge' },
  'nav-display-tag': { file: 'display.md', heading: 'Tag' },
  'nav-display-avatar': { file: 'display.md', heading: 'Avatar' },
  'nav-display-card': { file: 'display.md', heading: 'Card' },
  'nav-display-tabs': { file: 'display.md', heading: 'Tabs' },
  'nav-display-breadcrumb': { file: 'breadcrumb.md', heading: null },
  'nav-overlays-popover': { file: 'overlays.md', heading: 'Popover' },
  'nav-overlays-tooltip': { file: 'overlays.md', heading: 'Tooltip' },
  'nav-overlays-tour': { file: 'overlays.md', heading: 'Tour' },
  'nav-overlays-dialog': { file: 'overlays.md', heading: 'Dialog' },
  'nav-overlays-modal': { file: 'modal.md', heading: null },
  'nav-overlays-menu': { file: 'overlays.md', heading: 'Dropdown menu' },
  'nav-feedback-toast': { file: 'toast.md', heading: 'Toast' },
  'nav-feedback-skeleton': { file: 'toast.md', heading: 'Skeleton' },
  'nav-feedback-empty': { file: 'empty.md', heading: null },
};

export type SidebarNavEntry = {
  id: string;
  label: string;
  heading?: boolean;
  section?: string;
  subId?: string;
  group?: boolean;
  children?: SidebarNavEntry[];
};

export type RegistryItem = {
  name: string;
  title?: string;
};

export type TokenCatalogEntry = {
  name: string;
  group: string;
  status?: string;
};

export type InventorySources = {
  sidebarEntries: readonly SidebarNavEntry[];
  registryItems: readonly RegistryItem[];
  markdownByFile: Record<string, string>;
  tokens: readonly TokenCatalogEntry[];
  agentChapterCount: number;
  navPages: readonly SidebarNavEntry[];
};

export type ComponentRecord = {
  id: string;
  label: string;
  group: string;
  hash: string;
  section: string;
  subId?: string;
  descriptionKey: string;
  installable: boolean;
  registryName: string | null;
  docsRecorded: number;
  docsPending: number;
  docsTotal: number;
  pendingSections: GuidanceSection[];
  recordedSections: GuidanceSection[];
};

export type TokenBreakdown = {
  total: number;
  locked: number;
  chosen: number;
  primitives: number;
  draft: number;
};

export type ComponentInventory = {
  components: ComponentRecord[];
  componentCount: number;
  registryCount: number;
  specimenCount: number;
  guidanceRecorded: number;
  guidancePending: number;
  guidanceTotal: number;
  foundationsCount: number;
  foundationsGroupCount: number;
  componentsGroupCount: number;
  agentChapterCount: number;
  tokens: TokenBreakdown;
};

const PENDING_RE = /pending/i;

export function componentHash(entry: SidebarNavEntry): string {
  const section = entry.section ?? entry.id;
  return entry.subId ? `#${section}/${entry.subId}` : `#${section}`;
}

export function descriptionKey(entry: SidebarNavEntry): string {
  return entry.subId ?? entry.section ?? entry.id;
}

function normalizeName(value: string): string {
  return value.trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ');
}

export function matchRegistryItem(
  item: RegistryItem,
  components: readonly SidebarNavEntry[],
): SidebarNavEntry | undefined {
  const keys = [item.title, item.name].filter((value): value is string => Boolean(value)).map(normalizeName);
  return components.find((entry) => keys.includes(normalizeName(entry.label)));
}

function headingLine(level: 2 | 3, title: string): string {
  return `${'#'.repeat(level)} ${title}`;
}

function sliceUntilNextHeading(lines: string[], start: number, stopAtLevel: 2 | 3): string {
  const end = lines.findIndex((line, index) => {
    if (index < start) return false;
    if (stopAtLevel === 2) return line.startsWith('## ');
    return line.startsWith('## ') || line.startsWith('### ');
  });
  return lines.slice(start, end === -1 ? lines.length : end).join('\n');
}

export function extractDocScope(markdown: string, heading: string | null): string | null {
  if (!heading) return markdown;
  const lines = markdown.split(/\r?\n/);
  const marker = headingLine(2, heading);
  const start = lines.findIndex((line) => line.trim() === marker);
  if (start === -1) return null;
  return sliceUntilNextHeading(lines, start + 1, 2);
}

export function extractGuidanceBody(
  scope: string,
  section: GuidanceSection,
  nested: boolean,
): string | null {
  const lines = scope.split(/\r?\n/);
  const marker = headingLine(nested ? 3 : 2, section);
  const start = lines.findIndex((line) => line.trim() === marker);
  if (start === -1) return null;
  return sliceUntilNextHeading(lines, start + 1, nested ? 3 : 2);
}

export function sectionIsRecorded(body: string | null): boolean {
  if (body == null) return false;
  return !PENDING_RE.test(body);
}

export function measureGuidance(
  markdown: string,
  map: ComponentDocMap,
): { recorded: GuidanceSection[]; pending: GuidanceSection[] } {
  const scope = extractDocScope(markdown, map.heading);
  const nested = map.heading != null;
  const recorded: GuidanceSection[] = [];
  const pending: GuidanceSection[] = [];
  for (const section of GUIDANCE_SECTIONS) {
    const body = scope == null ? null : extractGuidanceBody(scope, section, nested);
    if (sectionIsRecorded(body)) recorded.push(section);
    else pending.push(section);
  }
  return { recorded, pending };
}

export function countFoundations(navPages: readonly SidebarNavEntry[]): {
  foundationsCount: number;
  foundationsGroupCount: number;
  componentsGroupCount: number;
} {
  const logo = navPages.some((item) => item.id === 'logo') ? 1 : 0;
  const foundations = navPages.find((item) => item.id === 'foundations');
  const components = navPages.find((item) => item.id === 'components');
  const foundationsGroupCount = (foundations?.children ?? []).filter((child) => !child.heading).length;
  const componentsGroupCount = (components?.children ?? []).filter((child) => !child.heading).length;
  return {
    foundationsCount: logo + foundationsGroupCount,
    foundationsGroupCount,
    componentsGroupCount,
  };
}

export function countTokens(tokens: readonly TokenCatalogEntry[]): TokenBreakdown {
  let locked = 0;
  let chosen = 0;
  let primitives = 0;
  let draft = 0;
  for (const token of tokens) {
    if (token.group === 'primitive') {
      primitives += 1;
      continue;
    }
    if (token.status === 'locked') locked += 1;
    else if (token.status === 'chosen') chosen += 1;
    else if (token.status === 'draft') draft += 1;
  }
  return { total: tokens.length, locked, chosen, primitives, draft };
}

export function sidebarComponents(entries: readonly SidebarNavEntry[]): SidebarNavEntry[] {
  return entries.filter((entry) => !entry.heading);
}

export function groupLabelFor(
  entries: readonly SidebarNavEntry[],
  componentId: string,
): string {
  let current = 'Components';
  for (const entry of entries) {
    if (entry.heading) {
      current = entry.label;
      continue;
    }
    if (entry.id === componentId) return current;
  }
  return current;
}

export function buildComponentInventory(sources: InventorySources): ComponentInventory {
  const listed = sidebarComponents(sources.sidebarEntries);
  const markdownByFile = sources.markdownByFile;
  const registryMatches = new Map<string, RegistryItem>();

  for (const item of sources.registryItems) {
    const match = matchRegistryItem(item, listed);
    if (match) registryMatches.set(match.id, item);
  }

  const components: ComponentRecord[] = listed.map((entry) => {
    const map = COMPONENT_DOC_MAP[entry.id];
    const markdown = map ? markdownByFile[map.file] ?? '' : '';
    const guidance = map ? measureGuidance(markdown, map) : { recorded: [], pending: [...GUIDANCE_SECTIONS] };
    const registry = registryMatches.get(entry.id) ?? null;
    return {
      id: entry.id,
      label: entry.label,
      group: groupLabelFor(sources.sidebarEntries, entry.id),
      hash: componentHash(entry),
      section: entry.section ?? entry.id,
      subId: entry.subId,
      descriptionKey: descriptionKey(entry),
      installable: Boolean(registry),
      registryName: registry?.name ?? null,
      docsRecorded: guidance.recorded.length,
      docsPending: guidance.pending.length,
      docsTotal: GUIDANCE_SECTIONS.length,
      pendingSections: guidance.pending,
      recordedSections: guidance.recorded,
    };
  });

  const registryCount = components.filter((item) => item.installable).length;
  const specimenCount = components.length - registryCount;
  const guidanceRecorded = components.reduce((sum, item) => sum + item.docsRecorded, 0);
  const guidancePending = components.reduce((sum, item) => sum + item.docsPending, 0);
  const navCounts = countFoundations(sources.navPages);

  return {
    components,
    componentCount: components.length,
    registryCount,
    specimenCount,
    guidanceRecorded,
    guidancePending,
    guidanceTotal: guidanceRecorded + guidancePending,
    foundationsCount: navCounts.foundationsCount,
    foundationsGroupCount: navCounts.foundationsGroupCount,
    componentsGroupCount: navCounts.componentsGroupCount,
    agentChapterCount: sources.agentChapterCount,
    tokens: countTokens(sources.tokens),
  };
}

export function parseComponentSidebarEntries(source: string): SidebarNavEntry[] {
  const block = source.match(/export const COMPONENT_SIDEBAR_ENTRIES: NavItem\[] = \[([\s\S]*?)\];/);
  if (!block) throw new Error('COMPONENT_SIDEBAR_ENTRIES is missing');
  const entries: SidebarNavEntry[] = [];
  const lineRe =
    /component(Entry|Heading)\(\s*'([^']+)'\s*,\s*'([^']+)'(?:\s*,\s*'([^']+)')?(?:\s*,\s*'([^']+)')?\s*\)/g;
  for (const match of block[1].matchAll(lineRe)) {
    if (match[1] === 'Heading') {
      entries.push({ id: match[2], label: match[3], heading: true });
      continue;
    }
    entries.push({
      id: match[2],
      label: match[3],
      section: match[4],
      ...(match[5] ? { subId: match[5] } : {}),
    });
  }
  return entries;
}

export function parseNavPagesForCounts(source: string): SidebarNavEntry[] {
  const hasLogo = /id:\s*'logo'/.test(source) && /path:\s*'\/logo'/.test(source);
  const foundationsBlock = source.match(/id:\s*'foundations'[\s\S]*?children:\s*\[([\s\S]*?)\]/);
  const foundationChildren: SidebarNavEntry[] = [];
  if (foundationsBlock) {
    for (const match of foundationsBlock[1].matchAll(/id:\s*'([^']+)'/g)) {
      foundationChildren.push({ id: match[1], label: match[1] });
    }
  }
  const pages: SidebarNavEntry[] = [];
  if (hasLogo) pages.push({ id: 'logo', label: 'Logo' });
  pages.push({
    id: 'foundations',
    label: 'Foundations',
    group: true,
    children: foundationChildren,
  });
  pages.push({
    id: 'components',
    label: 'Components',
    group: true,
    children: parseComponentSidebarEntries(source),
  });
  return pages;
}

type RawMarkdownModules = Record<string, string>;

/** Vite `?raw` markdown map. Call only from the browser bundle. */
export function loadViteMarkdown(): Record<string, string> {
  const modules = import.meta.glob('../public/md/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  }) as RawMarkdownModules;
  const markdownByFile: Record<string, string> = {};
  for (const [path, body] of Object.entries(modules)) {
    const file = path.split('/').pop();
    if (file) markdownByFile[file] = body;
  }
  return markdownByFile;
}

export function assembleBrowserInventory(input: {
  sidebarEntries: readonly SidebarNavEntry[];
  registryItems: readonly RegistryItem[];
  tokens: readonly TokenCatalogEntry[];
  agentChapterCount: number;
  navPages: readonly SidebarNavEntry[];
}): ComponentInventory {
  return buildComponentInventory({
    ...input,
    markdownByFile: loadViteMarkdown(),
  });
}
