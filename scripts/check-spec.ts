/**
 * Checks that chapter markdown, the agent directory, and the published registry
 * follow the specimen source. Does not change contracts/locked-system.json.
 * Run: node --experimental-strip-types scripts/check-spec.ts
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AGENT_SECTIONS } from '../agent/sections.ts';
import {
  COMPONENT_DOC_MAP,
  GUIDANCE_SECTIONS,
  buildComponentInventory,
  extractDocScope,
  extractGuidanceBody,
  matchRegistryItem,
  parseComponentSidebarEntries,
  parseNavPagesForCounts,
  sidebarComponents,
} from '../agent/component-inventory.ts';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');

function read(path: string): string {
  return readFileSync(join(ROOT, path), 'utf8');
}

function mustInclude(label: string, body: string, needles: string[]) {
  for (const needle of needles) {
    if (!body.includes(needle)) {
      throw new Error(`${label} is missing ${JSON.stringify(needle)}`);
    }
  }
}

function mustExclude(label: string, body: string, needles: string[]) {
  for (const needle of needles) {
    if (body.includes(needle)) {
      throw new Error(`${label} still contains ${JSON.stringify(needle)}`);
    }
  }
}

const buttons = read('public/md/buttons.md');
const inventory = read('pages/Components/button-inventory.css');
const buttonCss = read('registry/button.css');
const indexCss = read('index.css');

if (!inventory.includes('height: 39px') || !buttonCss.includes('height: 39px')) {
  throw new Error('primary specimen is no longer 39px; do not keep the docs claim');
}
const generatedTokensCss = read('tokens/generated/tokens.css');
if (!/@import ['"](?:\.\/|\/)?tokens\/generated\/tokens\.css['"];/.test(indexCss)) {
  throw new Error('index.css no longer imports tokens/generated/tokens.css');
}
if (!generatedTokensCss.includes('--tv-radius-01: 6px;')) {
  throw new Error('--tv-radius-01 is no longer 6px');
}
if (!generatedTokensCss.includes('--radius-01: var(--tv-radius-01);')) {
  throw new Error('--radius-01 is no longer an alias of --tv-radius-01');
}
if (!inventory.includes('border-radius: var(--radius-01)') || !buttonCss.includes('border-radius: var(--radius-01)')) {
  throw new Error('link specimen no longer uses --radius-01');
}
mustInclude('buttons.md', buttons, ['39px', '6px', '32', '36', '40', '48', '--radius-02', 'pending']);
mustExclude('buttons.md', buttons, ['Radius stays 8px on every size']);

const catalog = JSON.parse(read('agent/catalog.json')) as {
  sections: { id: string; markdown: string }[];
};
if (catalog.sections.length !== AGENT_SECTIONS.length) {
  throw new Error(`catalog has ${catalog.sections.length} sections`);
}
for (const section of AGENT_SECTIONS) {
  const file = read(`public/md/${section.file}`);
  const entry = catalog.sections.find((item) => item.id === section.id);
  if (!entry) throw new Error(`catalog missing ${section.id}`);
  if (entry.markdown !== file) {
    throw new Error(`catalog markdown for ${section.id} does not match public/md/${section.file}`);
  }
}

const llms = read('public/llms.txt');
const design = read('public/design.md');
mustInclude('llms.txt', llms, [
  '## Aliases',
  'not a second spec',
  ...AGENT_SECTIONS.map((section) => `/md/${section.file}`),
]);
mustInclude('design.md', design, ['## Application workflow', '39px', 'whenToUse', '/.well-known/skills/topview-design-system/SKILL.md']);
mustExclude('design.md', design, ['#3643FF', 'Outfit (Brand)']);

const readme = read('README.md');
mustInclude('README.md', readme, ['Darker Grotesque', 'Instrument Sans', '#731DFB']);
mustExclude('README.md', readme, ['#3643FF', 'Outfit (Brand)', 'TopView Blue']);

const aliases: [string, string][] = [
  ['public/agents/topview.md', '/llms.txt'],
  ['public/agents/button.md', '/md/buttons.md'],
  ['public/agents/glass.md', '/md/glass.md'],
  ['public/agents/hover.md', '/md/overlays.md'],
  ['public/agents/type.md', '/md/typography.md'],
];
for (const [file, target] of aliases) {
  const body = read(file);
  mustInclude(file, body, ['not a second spec', target]);
  mustExclude(file, body, ['每一档圆角都是 8', '磨砂', '#3643FF', 'Outfit']);
}

mustInclude('input.md', read('public/md/input.md'), ['416px', '240px', 'pending']);
mustInclude('search.md', read('public/md/search.md'), ['40px', 'pending']);
mustInclude('upload.md', read('public/md/upload.md'), ['96', '32', 'pending']);
mustInclude('slider.md', read('public/md/slider.md'), ['role="slider"', 'pending']);
mustInclude('breadcrumb.md', read('public/md/breadcrumb.md'), ['14px', '96px', '192px', 'pending']);
mustInclude('modal.md', read('public/md/modal.md'), ['540px', '20px', 'pending']);
mustInclude('empty.md', read('public/md/empty.md'), ['56', '24px', 'pending']);
mustInclude('icons.md', read('public/md/icons.md'), ['xs', '14', 'sm', '16', 'md', '18', 'lg', '20', 'xl', '24', '120', 'pending']);

const prompts = read('pages/Components/ComponentPrompt.tsx') + read('pages/Components/ButtonInventory.tsx') + read('pages/Icons.tsx');
mustInclude('prompts', prompts, [
  '/md/buttons.md',
  '/md/input.md',
  '/md/search.md',
  '/md/upload.md',
  '/md/slider.md',
  '/md/breadcrumb.md',
  '/md/modal.md',
  '/md/empty.md',
  '/md/icons.md',
  '39px',
]);
mustExclude('prompts', prompts, ['Use only the input shown on that page', 'Heights are 32, 36, 40, and 48. Radius stays 8px on every size.']);

const contract = JSON.parse(read('contracts/locked-system.json')) as {
  locks: { whenToUse?: { en?: string }; never?: { en?: string }[] }[];
};
const rules = read('public/md/rules.md');
for (const lock of contract.locks) {
  const line = lock.whenToUse?.en;
  if (!line || !rules.includes(line)) throw new Error('rules.md is missing a whenToUse line');
  const never = lock.never?.[0]?.en;
  if (!never || !rules.includes(never)) throw new Error('rules.md is missing a never line');
}

const registry = JSON.parse(read('registry.json')) as { items: { name: string; files: { path: string }[] }[] };
const published = JSON.parse(read('public/r/registry.json')) as { items: { name: string; title?: string }[] };
const names = registry.items.map((item) => item.name);
const publishedNames = published.items.map((item) => item.name);
if (names.join() !== publishedNames.join()) {
  throw new Error(`published registry is ${publishedNames.join()} ; registry.json is ${names.join()}`);
}
for (const item of registry.items) {
  const built = JSON.parse(read(`public/r/${item.name}.json`)) as {
    files: { path: string; content: string }[];
  };
  for (const file of item.files) {
    const source = read(file.path);
    const match = built.files.find((entry) => entry.path === file.path);
    if (!match || match.content !== source) {
      throw new Error(`public/r/${item.name}.json does not match ${file.path}`);
    }
  }
}

if (!read('registry/hover.css').includes('.hover-seedance') || !read('registry/hover.css').includes('.hf-tile')) {
  throw new Error('hover style hooks were renamed');
}
if (!read('translations.ts').includes('frostTitle: "Frost"')) {
  throw new Error('English hover label is no longer Frost');
}

const constantsSource = read('constants.tsx');
const sidebarEntries = parseComponentSidebarEntries(constantsSource);
const listedComponents = sidebarComponents(sidebarEntries);
const markdownByFile: Record<string, string> = {};
for (const file of readdirSync(join(ROOT, 'public/md'))) {
  if (file.endsWith('.md')) markdownByFile[file] = read(`public/md/${file}`);
}
const tokensCatalog = JSON.parse(read('agent/tokens-catalog.json')) as {
  tokens: { name: string; group: string; status?: string }[];
};
const componentInventory = buildComponentInventory({
  sidebarEntries,
  registryItems: published.items,
  markdownByFile,
  tokens: tokensCatalog.tokens,
  agentChapterCount: AGENT_SECTIONS.length,
  navPages: parseNavPagesForCounts(constantsSource),
});

for (const component of listedComponents) {
  const map = COMPONENT_DOC_MAP[component.id];
  if (!map) throw new Error(`sidebar component ${component.id} has no markdown mapping`);
  const markdown = markdownByFile[map.file];
  if (!markdown) throw new Error(`${component.label} maps to missing ${map.file}`);
  const scope = extractDocScope(markdown, map.heading);
  if (scope == null) {
    throw new Error(`${component.label} maps to missing heading ${map.heading} in ${map.file}`);
  }
  const nested = map.heading != null;
  for (const section of GUIDANCE_SECTIONS) {
    if (extractGuidanceBody(scope, section, nested) == null) {
      throw new Error(`${component.label} is missing ${section} in ${map.file}`);
    }
  }
}

for (const item of published.items) {
  if (!matchRegistryItem(item, listedComponents)) {
    throw new Error(`registry item ${item.name} does not map to a sidebar component`);
  }
}

if (componentInventory.registryCount + componentInventory.specimenCount !== componentInventory.componentCount) {
  throw new Error(
    `Registry ${componentInventory.registryCount} + Specimen ${componentInventory.specimenCount} !== Components ${componentInventory.componentCount}`,
  );
}
if (componentInventory.guidanceRecorded + componentInventory.guidancePending !== componentInventory.componentCount * GUIDANCE_SECTIONS.length) {
  throw new Error(
    `recorded ${componentInventory.guidanceRecorded} + pending ${componentInventory.guidancePending} !== ${componentInventory.componentCount} × ${GUIDANCE_SECTIONS.length}`,
  );
}
if (componentInventory.tokens.locked + componentInventory.tokens.chosen + componentInventory.tokens.primitives + componentInventory.tokens.draft !== componentInventory.tokens.total) {
  throw new Error('token locked/chosen/primitive/draft counts do not add up to the catalog total');
}

console.log('spec checks ok');
