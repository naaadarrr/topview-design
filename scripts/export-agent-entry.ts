/**
 * Writes the public agent entry from GRAY_ROLES and public/md.
 * Run: node --experimental-strip-types scripts/export-agent-entry.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AGENT_SECTIONS,
  MCP_TOOLS,
  MCP_URL,
  ORIGIN,
  markdownUrl,
  type AgentSectionId,
} from '../agent/sections.ts';
import { GRAY_ROLES, type GrayRoleId } from '../constants/colorRoles.ts';
import { translations } from '../translations.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GRAY_START = '<!-- gray-roles:start -->';
const GRAY_END = '<!-- gray-roles:end -->';

const USE_KEY = {
  background: 'grayWhenBackground',
  surface: 'grayWhenSurface',
  'surface-raised': 'grayWhenSurfaceRaised',
  overlay: 'grayWhenOverlay',
  fill: 'grayWhenFill',
  text: 'grayWhenText',
  'text-secondary': 'grayWhenTextSecondary',
  'text-muted': 'grayWhenTextMuted',
  'border-subtle': 'grayWhenBorderSubtle',
  'border-strong': 'grayWhenBorderStrong',
} as const satisfies Record<GrayRoleId, keyof (typeof translations)['en']['colors']>;

type Side = { value: string; status: 'locked' | 'chosen' };

export type NeutralRole = {
  role: GrayRoleId;
  css: string;
  use: string;
  dark: Side;
  light: Side;
};

export type CatalogSection = {
  id: AgentSectionId;
  title: string;
  hash: string;
  url: string;
  markdown: string;
};

export function neutralRoles(): NeutralRole[] {
  const colors = translations.en.colors;
  return GRAY_ROLES.map((role) => {
    if (role.status === 'pending' || role.dark == null || role.light == null) {
      throw new Error(`${role.id} must have dark and light values`);
    }
    return {
      role: role.id,
      css: role.token,
      use: colors[USE_KEY[role.id]],
      dark: { value: role.dark, status: role.status },
      light: { value: role.light, status: role.status },
    };
  });
}

function grayRolesTable(roles: NeutralRole[]): string {
  const rows = roles
    .map((role) => `| \`${role.role}\` | ${role.use} | \`${role.dark.value}\` | \`${role.light.value}\` |`)
    .join('\n');
  return `| Role | When to use | Dark | Light |\n|---|---|---|---|\n${rows}\n`;
}

function writeIfChanged(filePath: string, contents: string) {
  try {
    if (readFileSync(filePath, 'utf8') === contents) return;
  } catch {
    // The file is not there yet.
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, contents);
}

function fillGrayRoles(md: string, table: string): string {
  const start = md.indexOf(GRAY_START);
  const end = md.indexOf(GRAY_END);
  if (start === -1 || end === -1 || end < start) {
    throw new Error('public/md/color.md must keep gray-roles markers');
  }
  return `${md.slice(0, start + GRAY_START.length)}\n\n${table}\n${md.slice(end)}`;
}

function designMd(): string {
  return `# Topview Design System — rules for agents

Read this file first, then [neutral colors](${ORIGIN}/tokens/neutral.json).
Index: [llms.txt](${ORIGIN}/llms.txt).

## How to use

When building a Topview interface, write color as a role name, for example \`--tv-color-background\`.
Do not add a new raw hex in a component.

The role table is \`tokens/neutral.json\`. It is the same table as the Gray page.
Copy the hex in that table.
Do not fill a role with a nearby gray, a shadcn default, or the docs reading background \`#EFEFEF\`.

## Follow these

1. New UI uses only the role names in the table.
2. Text has three tiers: \`text\`, \`text-secondary\`, \`text-muted\`. Do not use \`ink\` or \`muted\`. Do not add a fourth tier. \`text-disabled\` stays deferred.
3. When the text tier is uncertain, use the more solid tier. Do not default to \`text-muted\`.
4. Hover and focus are not color tokens.
5. A new dark border prefers white alpha. Glass stays out of Gray.
6. Copy the light values in the table. They come from the Ad Studio \`:root\`. Do not replace them with a shadcn default or the docs reading background \`#EFEFEF\`.
7. \`overlay\` is the scrim that dims the page. It is not a menu, and it is not the Overlays component. Do not mix it with \`surface-raised\`.
8. Locked specimens stay out of these roles: micro-glass \`#171717\`, skeleton \`#2A2A2A\`. Menu grounds \`#141414\` and \`#222222\` stay out of \`surface-raised\`.

## Not this round

- Do not change product repositories.
- Do not create Figma variables.
- Do not write \`--tv-color-*\` into \`index.css\`.
- Do not add a user light-theme switch.

## MCP

Remote MCP: ${MCP_URL}
Tools: ${MCP_TOOLS.join(', ')}.
`;
}

function llmsTxt(mdUrls: string[]): string {
  return `Topview Design System

People and agents use the same role names. Do not scrape the page body.

Read in this order.

1. ${ORIGIN}/DESIGN.md
2. ${ORIGIN}/tokens/neutral.json
${mdUrls.map((url, index) => `${index + 3}. ${url}`).join('\n')}

MCP: ${MCP_URL}
Tools: ${MCP_TOOLS.join(', ')}.
`;
}

export function exportAgentEntry() {
  const roles = neutralRoles();
  if (roles.length !== 10) {
    throw new Error(`neutral.json must list 10 roles, got ${roles.length}`);
  }
  const names = roles.map((role) => role.role as string);
  if (names.includes('ink') || names.includes('muted')) {
    throw new Error('ink and muted are not roles');
  }
  if (AGENT_SECTIONS.length !== 12) {
    throw new Error(`expected 12 agent sections, got ${AGENT_SECTIONS.length}`);
  }

  const colorPath = join(ROOT, 'public/md/color.md');
  const filledColor = fillGrayRoles(readFileSync(colorPath, 'utf8'), grayRolesTable(roles));
  const colorBody = filledColor.endsWith('\n') ? filledColor : `${filledColor}\n`;
  writeIfChanged(colorPath, colorBody);

  const sections: CatalogSection[] = AGENT_SECTIONS.map((section) => {
    const filePath = join(ROOT, 'public/md', section.file);
    const markdown = readFileSync(filePath, 'utf8');
    return {
      id: section.id,
      title: section.title,
      hash: section.hash,
      url: markdownUrl(section.id),
      markdown,
    };
  });

  const color = sections.find((section) => section.id === 'color');
  if (!color?.markdown.includes('surface-raised')) {
    throw new Error('Color chapter must include surface-raised');
  }

  const catalog = { sections };
  writeIfChanged(join(ROOT, 'agent/catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`);

  const doc = {
    name: 'topview-neutral',
    version: 'draft',
    updated: '2026-12-09',
    prefix: '--tv-color-',
    notes: [
      'Copy these values. Do not invent a hex.',
      'Do not use the docs reading background #EFEFEF as a product color.',
      'Text uses three tiers: text, text-secondary, text-muted. Do not use ink or muted. text-disabled is deferred.',
      'Hover and focus are not color tokens. Glass is not part of Gray.',
      'overlay is a scrim that dims the page. It is not the Overlays component.',
    ],
    roles,
  };

  const tokensDir = join(ROOT, 'public/tokens');
  mkdirSync(tokensDir, { recursive: true });
  const neutral = `${JSON.stringify(doc, null, 2)}\n`;
  if (neutral.includes('pending')) {
    throw new Error('neutral.json must not contain pending');
  }
  writeIfChanged(join(tokensDir, 'neutral.json'), neutral);

  const design = designMd();
  if (design.includes('Do not build an MCP')) {
    throw new Error('DESIGN.md must not say Do not build an MCP');
  }
  writeIfChanged(join(ROOT, 'public/DESIGN.md'), design);

  const mdUrls = AGENT_SECTIONS.map((section) => markdownUrl(section.id));
  const llms = llmsTxt(mdUrls);
  if (!llms.includes(MCP_URL) || MCP_TOOLS.some((tool) => !llms.includes(tool))) {
    throw new Error('llms.txt must list the MCP URL and tools');
  }
  writeIfChanged(join(ROOT, 'public/llms.txt'), llms);
}

const entry = process.argv[1] ?? '';
if (entry.endsWith('export-agent-entry.ts')) {
  exportAgentEntry();
}
