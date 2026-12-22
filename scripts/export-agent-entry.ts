/**
 * Writes the public agent entry from GRAY_ROLES and public/md.
 * Run: node --experimental-strip-types scripts/export-agent-entry.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AGENT_SECTIONS,
  DESIGN_PATH,
  DESIGN_URL,
  LLMS_COMPONENT_IDS,
  LLMS_FOUNDATION_IDS,
  LLMS_RULE_IDS,
  MCP_TOOLS,
  MCP_URL,
  ORIGIN,
  markdownUrl,
  type AgentSectionId,
} from '../agent/sections.ts';
import { GRAY_ROLES, type GrayRoleId } from '../constants/colorRoles.ts';
import { buildTokens } from './build-tokens.ts';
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
  const chapter = (id: AgentSectionId) => markdownUrl(id);
  return `# Topview Design System — rules for agents

The directory for agents is [llms.txt](${ORIGIN}/llms.txt). This file is the rules that directory points to.

## How to use

Use only the roles, sizes, and components named here and in the chapter files.
If a value is missing, mark it pending and stop.
Do not invent a color, size, or control.

## Application workflow

When asked to optimize or audit an existing page, read first. Change the page only when explicitly asked.

1. Inventory what the existing page actually uses: components, colors, spacing, typography, and radius.
2. Map each item to a role or component already named here and in the chapter files.
3. Flag deviations: self-invented colors, sizes, or controls that are not in the spec.
4. Propose minimal changes.
5. If a value is missing, mark it pending and stop.
6. Do not modify the page until explicitly asked.

## Foundations

### Logo

[Logo](${chapter('logo')}) covers the approved horizontal, vertical, and symbol lockups, the Lottie animation, and the favicon sizes.
Do not invent a new lockup or colorway.

### Color

[Color](${chapter('color')}) covers brand purple, supporting accents, Gray roles, approved gradients, and contrast pairs.
Brand purple is only for the highest-priority action. Everyday primary buttons use the high-contrast white fill. Purple 500 is \`#731DFB\`, token \`--topview-purple\`. Official Generate \`#4E40F3\` and the Board switch / slider \`#9452FF\` stay separate.

Write a gray as a role name, for example \`--tv-color-background\`.
The role table is [neutral colors](${ORIGIN}/tokens/neutral.json). It is the same table as the Gray page.
Copy the hex in that table.
Do not fill a role with a nearby gray, a shadcn default, or the docs reading background \`#EFEFEF\`.

1. New UI uses only the role names in the table.
2. Text has three tiers: \`text\`, \`text-secondary\`, \`text-muted\`. Do not use \`ink\` or \`muted\`. Do not add a fourth tier. \`text-disabled\` stays deferred.
3. When the text tier is uncertain, use the more solid tier. Do not default to \`text-muted\`.
4. Hover and focus are not color tokens.
5. A new dark border prefers white alpha. Glass stays out of Gray.
6. Copy the light values in the table. They come from the Ad Studio \`:root\`. Do not replace them with a shadcn default or the docs reading background \`#EFEFEF\`.
7. \`overlay\` is the scrim that dims the page. It is not a menu, and it is not the Overlays component. Do not mix it with \`surface-raised\`.
8. Locked specimens stay out of these roles: micro-glass \`#171717\`, skeleton \`#2A2A2A\`. Menu grounds \`#141414\` and \`#222222\` stay out of \`surface-raised\`.

### Spacing

[Spacing](${chapter('spacing')}) sets \`--spacing-01\` to \`--spacing-08\`: 2px, then multiples of 4, through 40px.
Space grows from inside an element out to page modules.

### Radius

[Radius](${chapter('radius')}) sets \`--radius-00\` through \`--radius-06\` and \`--radius-pill\`.
The tooltip specimen is \`--radius-02\` (8px). Menu item is \`--radius-02\` (8px). Segment track and option are \`--radius-pill\`. The toast specimen is \`--radius-05\` (16px). Switch and badge use \`--radius-pill\`. Sheet stays pending.

### Shadow

[Shadow](${chapter('shadow')}) sets \`--tv-shadow-sm\`, \`--tv-shadow-md\`, and \`--tv-shadow-poster\`.
Poster rest reads \`--tv-shadow-poster\`. Poster hover reads \`--tv-shadow-md\`. Light Poster rest fill is solid \`#FFFFFF\`. Light Poster hover fill is \`#FFFFFF\` with a wash to \`#F2F2F2\`.
Do not invent a heavier drop.

### Typography

[Typography](${chapter('typography')}) sets Darker Grotesque for titles and Instrument Sans for the text-style table.
The product body defaults to Inter. Board and Canvas use the system font.
13, 11, and 10 are still in the product. They are not type roles yet.

### Glass

[Glass](${chapter('glass')}) is a material, not a layer. It needs content behind it.
Pick one frost tier: \`.material-frost-thin\` for small controls over images or media, \`.material-frost\` for cards (the default), \`.material-frost-thick\` for floating panels that must keep text readable.
Use the \`--material-frost-*\` tokens. Modal, Dialog, menus, and Popover keep their own backgrounds and do not take a tier.
The circular glass arrow is banner-only. Do not reuse it as a general control.

### Motion

[Motion](${chapter('motion')}) names \`--dur-fast\` 160ms, \`--dur-base\` 200ms, and \`--dur-slow\` 250ms, plus \`--ease-fast\` and \`--ease-enter\`.
Do not invent a duration or easing.

## Components

### Forms

[Forms](${chapter('forms')}) covers field, title field, select, search select, segment, switch, checkbox, and radio.
A switch takes effect as soon as it is flipped.
[Input area](${chapter('input')}), [Search](${chapter('search')}), [Upload](${chapter('upload')}), and [Slider](${chapter('slider')}) are separate chapters.

### Buttons

[Buttons](${chapter('buttons')}) lists 7 variants: primary, white, neutral, outline, ghost, danger, and link.
All variants use Instrument Sans. The face is \`--tv-font-sans\`, with fallbacks \`"Instrument Sans", ui-sans-serif, system-ui, sans-serif\`.
The unsized primary specimen is 39px tall. Sized primary heights are 28, 32, 36, 40, and 48. The 28px size uses padding 0 8px (--spacing-03), type 12px / 16px, and weight 500.
Radius is 8px (\`--radius-02\`) on those sizes and on white, neutral, outline, ghost, and danger.
Link uses \`--radius-01\`, which is 6px.
Everyday primary actions use the high-contrast white fill \`cta-white\`: white fill with dark text in dark mode, \`#0A0A0A\` fill with \`#FFFFFF\` text in light mode.
The brand purple fill \`cta-primary\` (\`#731DFB\`) is only for a truly important, core conversion, or highest-priority action. Do not put it on every page or every module's main button.
Copy the dark and light rules in the Buttons chapter and in \`registry/button.css\`.
Do not invent a new variant, height, or radius.

### Overlays

[Overlays](${chapter('overlays')}) covers dropdown menu, popover, tooltip, dialog, tour, and hover.
Product overlays use a solid fill or their own locked glass. They do not take the frost material tiers.
Hover is not a color token.
[Modal](${chapter('modal')}) is a separate chapter.

### Display

[Display](${chapter('display')}) covers badge, tag, avatar, card, and tab specs already in the product.
Do not invent a badge, tag, or card.
[Breadcrumb](${chapter('breadcrumb')}) is a separate chapter.

### Toast

[Toast](${chapter('toast')}) places feedback at the top of the page.
Tones are Success, Error, Warning, and Info.
Skeleton is drawn from the content's own layout: a bar for each line of text, a block for each image or control. Fill white 4.5%, highlight white 9%, slow shimmer that holds still under reduced motion. No border. Radius is --radius-03. On a light stage the fill is \`--border-subtle\` (\`#E5E5E5\`) and the highlight is \`#D6D6D6\`.
Do not copy the toast dock as glass.
[Empty](${chapter('empty')}) is a separate chapter.

### Icons

[Icons](${chapter('icons')}) lists the sizes on the Icons page. Do not invent an icon.

### Rules

[Rules](${chapter('rules')}) copies \`whenToUse\`, \`never\`, and \`notFor\` from the contract so an agent can read them.
It also records button usage: everyday primary actions use \`cta-white\`; brand purple \`cta-primary\` stays for the highest-priority action.
The Rules page stays hidden. This file does not change the contract.

## Files on this site

Read these published files. \`/agents/*.md\` is not a second spec. Each of those files points at one chapter here.

- ${ORIGIN}/llms.txt
- ${DESIGN_URL}
- ${ORIGIN}/tokens/neutral.json
- ${ORIGIN}/md/*.md
- ${ORIGIN}/.well-known/skills/topview-design-system/SKILL.md

## Not this round

- Do not change product repositories.
- Do not create Figma variables.
- \`--tv-*\` tokens are generated from \`tokens/foundation.tokens.json\` into \`tokens/generated/tokens.css\`, which \`index.css\` imports. The older short names stay as compatibility aliases.
- Do not add a user light-theme switch.

## MCP

Optional MCP: ${MCP_URL}
Tools: ${MCP_TOOLS.join(', ')}.
`;
}

type Bilingual = { en?: string; zh?: string };

function englishLines(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (item && typeof item === 'object' ? (item as Bilingual).en : undefined))
    .filter((line): line is string => Boolean(line));
}

function rulesMd(): string {
  const contract = JSON.parse(readFileSync(join(ROOT, 'contracts/locked-system.json'), 'utf8')) as {
    reviewNote?: Bilingual;
    locks: {
      id: string;
      status: string;
      title: Bilingual;
      whenToUse?: Bilingual;
      never?: unknown;
      page?: { usage?: { notFor?: unknown } };
    }[];
    productLocksNotOnSite?: {
      id: string;
      status: string;
      title: Bilingual;
      never?: unknown;
    }[];
  };
  const blocks: string[] = [
    '# Rules',
    '',
    `From the contract: ${contract.reviewNote?.en ?? ''}`,
    '',
    'This chapter copies `whenToUse`, `never`, and `notFor` so an agent can read them. The Rules page stays hidden. This chapter does not change the contract. The contract stores the same sentences in Chinese.',
    '',
    '## Button usage',
    '',
    'Status: `chosen`. Id: `button-usage`. This entry is a site rule. It is not a contract lock.',
    '',
    '### When to use',
    '',
    'Everyday primary actions use the high-contrast neutral button `cta-white`: white fill with dark text in dark mode, and `#0A0A0A` fill with `#FFFFFF` text in light mode. This keeps the interface restrained and stops the control from competing with content.',
    '',
    '### Never',
    '',
    '- Do not use the brand purple button `cta-primary` (`#731DFB`) as the default main button on every page or every module.',
    '',
    '### Not for',
    '',
    '- Brand purple `cta-primary` is only for a truly important, core conversion, or highest-priority action.',
    '',
  ];
  for (const lock of contract.locks) {
    blocks.push(`## ${lock.title.en ?? lock.id}`, '');
    blocks.push(`Status: \`${lock.status}\`. Id: \`${lock.id}\`.`, '');
    blocks.push('### When to use', '', lock.whenToUse?.en ?? 'pending', '');
    blocks.push('### Never', '');
    const never = englishLines(lock.never);
    blocks.push(...(never.length ? never.map((line) => `- ${line}`) : ['- pending']), '');
    blocks.push('### Not for', '');
    const notFor = englishLines(lock.page?.usage?.notFor);
    blocks.push(...(notFor.length ? notFor.map((line) => `- ${line}`) : ['- pending']), '');
  }
  for (const lock of contract.productLocksNotOnSite ?? []) {
    blocks.push(`## ${lock.title.en ?? lock.id}`, '');
    blocks.push(
      `Status: \`${lock.status}\`. Id: \`${lock.id}\`. This entry has \`never\`. It has no \`whenToUse\` or \`notFor\`.`,
      '',
    );
    blocks.push('### When to use', '', 'pending', '');
    blocks.push('### Never', '');
    const never = englishLines(lock.never);
    blocks.push(...(never.length ? never.map((line) => `- ${line}`) : ['- pending']), '');
    blocks.push('### Not for', '', 'pending', '');
  }
  return `${blocks.join('\n').replace(/\n{3,}/g, '\n\n')}\n`;
}

function llmsTxt(): string {
  const byId = new Map(AGENT_SECTIONS.map((section) => [section.id, section]));
  const line = (id: AgentSectionId) => {
    const section = byId.get(id);
    if (!section) throw new Error(`missing section ${id}`);
    return `- [${section.title}](${markdownUrl(section.id)}): ${section.summary}`;
  };
  const listed = [...LLMS_FOUNDATION_IDS, ...LLMS_COMPONENT_IDS, ...LLMS_RULE_IDS];
  if (listed.length !== AGENT_SECTIONS.length || new Set(listed).size !== listed.length) {
    throw new Error('llms groups must list each section once');
  }
  return `Topview Design System

This file is the directory for agents.

People and agents use the same role names. Do not scrape the page body.

Read in this order.

1. ${DESIGN_URL}
2. ${ORIGIN}/tokens/neutral.json
3. ${ORIGIN}/tokens/tokens.json

## Foundations

${LLMS_FOUNDATION_IDS.map(line).join('\n')}

## Components

${LLMS_COMPONENT_IDS.map(line).join('\n')}

## Rules

${LLMS_RULE_IDS.map(line).join('\n')}

## Tokens

- [Foundation tokens](${ORIGIN}/tokens/tokens.json): every Foundation token with its --tv-* name, older name, dark and light values, whenToUse, notFor, and status.
- [Token CSS](${ORIGIN}/tokens/tokens.css): the --tv-* variables. Dark is :root. Light overrides are under html.light.
- [Tailwind theme](${ORIGIN}/tokens/tailwind-theme.css): Tailwind v4 @theme mapping to the --tv-* variables.
- [Neutral roles](${ORIGIN}/tokens/neutral.json): the Gray role table.

## Aliases

These addresses are not a second spec. Each file points at the chapter to read.

- [Agent directory alias](${ORIGIN}/agents/topview.md): points at this file.
- [Button alias](${ORIGIN}/agents/button.md): points at Buttons.
- [Glass alias](${ORIGIN}/agents/glass.md): points at Glass.
- [Hover alias](${ORIGIN}/agents/hover.md): points at Overlays.
- [Type alias](${ORIGIN}/agents/type.md): points at Typography.

Optional MCP: ${MCP_URL}
Tools: ${MCP_TOOLS.join(', ')}.
`;
}

export function exportAgentEntry() {
  // Keep the generated Foundation token files in sync with tokens/foundation.tokens.json.
  buildTokens(false);
  const roles = neutralRoles();
  if (roles.length !== 10) {
    throw new Error(`neutral.json must list 10 roles, got ${roles.length}`);
  }
  const names = roles.map((role) => role.role as string);
  if (names.includes('ink') || names.includes('muted')) {
    throw new Error('ink and muted are not roles');
  }
  const colorPath = join(ROOT, 'public/md/color.md');
  const filledColor = fillGrayRoles(readFileSync(colorPath, 'utf8'), grayRolesTable(roles));
  const colorBody = filledColor.endsWith('\n') ? filledColor : `${filledColor}\n`;
  writeIfChanged(colorPath, colorBody);
  writeIfChanged(join(ROOT, 'public/md/rules.md'), rulesMd());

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
    throw new Error('design.md must not say Do not build an MCP');
  }
  writeIfChanged(join(ROOT, 'public', DESIGN_PATH.slice(1)), design);

  const llms = llmsTxt();
  if (!llms.includes(MCP_URL) || MCP_TOOLS.some((tool) => !llms.includes(tool))) {
    throw new Error('llms.txt must list the MCP URL and tools');
  }
  writeIfChanged(join(ROOT, 'public/llms.txt'), llms);
}

const entry = process.argv[1] ?? '';
if (entry.endsWith('export-agent-entry.ts')) {
  exportAgentEntry();
}
