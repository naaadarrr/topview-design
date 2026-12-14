/**
 * Publishes every item in registry.json to public/r.
 * shadcn is not a project dependency, so this script is the registry build.
 * It inlines the current source. It does not add components.
 * Run: node --experimental-strip-types scripts/publish-registry.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

type RegistryFile = { path: string; type: string };
type RegistryItem = {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: RegistryFile[];
};

const registry = JSON.parse(readFileSync(join(ROOT, 'registry.json'), 'utf8')) as {
  $schema?: string;
  name: string;
  homepage: string;
  items: RegistryItem[];
};

const outDir = join(ROOT, 'public/r');
mkdirSync(outDir, { recursive: true });

function itemJson(item: RegistryItem) {
  const built: Record<string, unknown> = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: item.name,
    title: item.title,
    description: item.description,
  };
  if (item.dependencies?.length) built.dependencies = item.dependencies;
  if (item.registryDependencies?.length) built.registryDependencies = item.registryDependencies;
  built.files = item.files.map((file) => ({
    path: file.path,
    content: readFileSync(join(ROOT, file.path), 'utf8'),
    type: file.type,
  }));
  built.type = item.type;
  return built;
}

for (const item of registry.items) {
  writeFileSync(join(outDir, `${item.name}.json`), `${JSON.stringify(itemJson(item), null, 2)}\n`);
}

writeFileSync(join(outDir, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`);
console.log(`published ${registry.items.map((item) => item.name).join(', ')}`);
