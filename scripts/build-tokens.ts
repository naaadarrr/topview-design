/**
 * Builds the Foundation token outputs from tokens/foundation.tokens.json.
 * Run: npm run tokens:build            (write)
 *      npm run tokens:build -- --check  (fail if any output is stale)
 *
 * Outputs
 *   tokens/generated/tokens.css     spec site: :root, html.light frost, html.light [data-light-ready] gray roles, legacy aliases
 *   public/tokens/tokens.css        standalone --tv-* CSS (dark :root, html.light overrides)
 *   public/tokens/tailwind-theme.css  Tailwind v4 @theme inline mapping to var(--tv-*)
 *   public/tokens/tokens.json       machine-readable catalog with whenToUse, notFor, status, dark/light
 *   agent/tokens-catalog.json       same catalog, bundled with the MCP function for search_docs
 *
 * contracts/locked-system.json is never read or written here.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = 'tokens/foundation.tokens.json';

type Json = Record<string, unknown>;
type Topview = {
  css?: string;
  legacy?: string;
  light?: string;
  lightScope?: 'same' | 'html.light' | 'light-ready';
  declareIn?: 'light-ready';
  whenToUse?: string;
  notFor?: string;
  status?: 'locked' | 'chosen' | 'draft';
  cssParts?: Record<string, string>;
  documentedSizes?: string;
};
type Token = { path: string[]; type: string; value: unknown; tv: Topview };

const source = JSON.parse(readFileSync(join(ROOT, SOURCE), 'utf8')) as Json;

function isObj(v: unknown): v is Json {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

function collect(node: Json, path: string[], inheritedType: string | undefined, out: Token[]) {
  const type = typeof node.$type === 'string' ? node.$type : inheritedType;
  if ('$value' in node) {
    if (!type) throw new Error('token without $type: ' + path.join('.'));
    const ext = isObj(node.$extensions) && isObj(node.$extensions.topview) ? (node.$extensions.topview as Topview) : {};
    out.push({ path, type, value: node.$value, tv: ext });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (isObj(child)) collect(child, [...path, key], type, out);
  }
}

const all: Token[] = [];
collect(source, [], undefined, all);
const byPath = new Map(all.map((t) => [t.path.join('.'), t]));

function lookup(ref: string): Token {
  const t = byPath.get(ref);
  if (!t) throw new Error('unknown token reference {' + ref + '}');
  return t;
}

const REF = /^\{([^}]+)\}$/;

/** Resolve aliases to the literal value. */
function resolve(value: unknown): unknown {
  if (typeof value === 'string') {
    const m = REF.exec(value.trim());
    if (m) return resolve(lookup(m[1]).value);
  }
  return value;
}

function cssValue(value: unknown, type: string): string {
  const v = resolve(value);
  if (typeof v === 'number') return String(v);
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) {
    if (type === 'cubicBezier') return 'cubic-bezier(' + v.join(', ') + ')';
    if (type === 'fontFamily') return v.map((f) => (/\s/.test(String(f)) ? "'" + f + "'" : String(f))).join(', ');
    return v.join(', ');
  }
  throw new Error('cannot serialize value ' + JSON.stringify(v));
}

/** CSS reference for the dark value: primitives are emitted as var() so semantic tokens point at the palette. */
function darkRef(token: Token): string {
  if (typeof token.value === 'string') {
    const m = REF.exec(token.value.trim());
    if (m) {
      const target = lookup(m[1]);
      if (target.path[0] === 'primitive') return 'var(' + primitiveName(target) + ')';
      if (target.tv.css) return 'var(' + target.tv.css + ')';
    }
  }
  return cssValue(token.value, token.type);
}

function lightRef(token: Token): string | undefined {
  const light = token.tv.light;
  if (light == null) return undefined;
  const m = REF.exec(light.trim());
  if (m) {
    const target = lookup(m[1]);
    if (target.path[0] === 'primitive') return 'var(' + primitiveName(target) + ')';
  }
  return cssValue(light, token.type);
}

function primitiveName(token: Token): string {
  // ['primitive', 'color', 'neutral', '900'] -> --tv-primitive-neutral-900
  return '--tv-primitive-' + token.path.slice(2).join('-');
}

function group(name: string): Token[] {
  return all.filter((t) => t.path[0] === name);
}

const primitives = group('primitive');
const colors = group('color');
const gradients = group('gradient');
const spaces = group('space');
const radii = group('radius');
const shadows = group('shadow');
const durations = group('duration');
const eases = group('ease');
const materials = all.filter((t) => t.path[0] === 'material');
const fonts = group('font');
const texts = group('text');
const icons = group('icon');

for (const t of [...colors, ...gradients, ...spaces, ...radii, ...shadows, ...durations, ...eases, ...materials, ...fonts, ...texts, ...icons]) {
  if (!t.tv.css) throw new Error('missing $extensions.topview.css on ' + t.path.join('.'));
  if (!t.tv.status || !['locked', 'chosen', 'draft'].includes(t.tv.status)) throw new Error('missing status on ' + t.path.join('.'));
  if (!t.tv.whenToUse || !t.tv.notFor) throw new Error('missing whenToUse/notFor on ' + t.path.join('.'));
}

function line(name: string, value: string, indent = '  '): string {
  return indent + name + ': ' + value + ';';
}

function textPartLines(indent = '  '): string[] {
  const out: string[] = [];
  for (const t of texts) {
    const parts = t.tv.cssParts ?? {};
    const v = t.value as Record<string, unknown>;
    for (const [part, css] of Object.entries(parts)) {
      if (part === 'fontSize' || part === 'lineHeight' || part === 'fontWeight' || part === 'letterSpacing') {
        out.push(line(css, cssValue(v[part], 'dimension'), indent));
      }
    }
  }
  return out;
}

function tvRootLines(): string[] {
  const out: string[] = [];
  out.push('  /* Color primitives (base palette). Semantic colors point here. */');
  for (const p of primitives) out.push(line(primitiveName(p), cssValue(p.value, p.type)));
  out.push('');
  out.push('  /* Color semantics, dark (default). */');
  for (const c of colors) {
    if (c.tv.declareIn === 'light-ready') continue;
    out.push(line(c.tv.css!, darkRef(c)));
  }
  out.push('');
  out.push('  /* Approved gradients. */');
  for (const g of gradients) out.push(line(g.tv.css!, cssValue(g.value, g.type)));
  out.push('');
  out.push('  /* Spacing scale. */');
  for (const s of spaces) out.push(line(s.tv.css!, cssValue(s.value, s.type)));
  out.push('');
  out.push('  /* Radius scale. */');
  for (const r of radii) out.push(line(r.tv.css!, cssValue(r.value, r.type)));
  out.push('');
  out.push('  /* Shadow scale, dark (default). */');
  for (const s of shadows) out.push(line(s.tv.css!, darkRef(s)));
  out.push('');
  out.push('  /* Motion. */');
  for (const d of durations) out.push(line(d.tv.css!, cssValue(d.value, d.type)));
  for (const e of eases) out.push(line(e.tv.css!, cssValue(e.value, e.type)));
  out.push('');
  out.push('  /* Material: frost, dark. */');
  for (const m of materials) out.push(line(m.tv.css!, cssValue(m.value, m.type)));
  out.push('');
  out.push('  /* Typography. */');
  for (const f of fonts) out.push(line(f.tv.css!, cssValue(f.value, f.type)));
  out.push(...textPartLines());
  out.push('');
  out.push('  /* Icon sizes. */');
  for (const i of icons) out.push(line(i.tv.css!, cssValue(i.value, i.type)));
  return out;
}

function frostLightLines(): string[] {
  return materials
    .filter((m) => m.tv.light != null && m.tv.lightScope === 'html.light')
    .map((m) => line(m.tv.css!, lightRef(m)!));
}

function grayLightLines(includeLegacy: boolean): string[] {
  const out: string[] = [];
  for (const c of colors) {
    if (c.tv.light == null) continue;
    const scope = c.tv.lightScope ?? 'light-ready';
    if (scope !== 'light-ready') continue;
    out.push(line(c.tv.css!, lightRef(c)!));
    if (includeLegacy && c.tv.legacy && c.tv.legacy !== c.tv.css) {
      out.push(line(c.tv.legacy, 'var(' + c.tv.css + ')'));
    }
  }
  return out;
}

function shadowLightLines(includeLegacy: boolean): string[] {
  const out: string[] = [];
  for (const s of shadows) {
    if (s.tv.light == null) continue;
    const scope = s.tv.lightScope ?? 'light-ready';
    if (scope !== 'light-ready') continue;
    out.push(line(s.tv.css!, lightRef(s)!));
    if (includeLegacy && s.tv.legacy && s.tv.legacy !== s.tv.css) {
      out.push(line(s.tv.legacy, 'var(' + s.tv.css + ')'));
    }
  }
  return out;
}

function legacyAliasLines(): string[] {
  const out: string[] = [];
  const groups: [string, Token[]][] = [
    ['color', colors.filter((c) => c.tv.declareIn !== 'light-ready')],
    ['spacing', spaces],
    ['radius', radii],
    ['shadow', shadows],
    ['motion', [...durations, ...eases]],
    ['material', materials],
  ];
  for (const [label, list] of groups) {
    const rows = list.filter((t) => t.tv.legacy && t.tv.legacy !== t.tv.css);
    if (!rows.length) continue;
    out.push('  /* Legacy ' + label + ' names. */');
    for (const t of rows) out.push(line(t.tv.legacy!, 'var(' + t.tv.css + ')'));
  }
  return out;
}

const HEADER = '/* Generated by scripts/build-tokens.ts from tokens/foundation.tokens.json. Do not edit by hand. Run npm run tokens:build. */';

function specCss(): string {
  const danger = colors.find((c) => c.tv.legacy === '--tv-danger-ink');
  const parts = [
    HEADER,
    '',
    ':root {',
    ...tvRootLines(),
    '',
    '  /* Legacy names kept for existing spec-site styles. */',
    ...legacyAliasLines(),
    '}',
    '',
    '/* Material: frost, light. Same scope as before: html.light. */',
    'html.light {',
    ...frostLightLines(),
    ...materials
      .filter((m) => m.tv.light != null && m.tv.lightScope === 'html.light' && m.tv.legacy)
      .map((m) => line(m.tv.legacy!, 'var(' + m.tv.css + ')')),
    '}',
    '',
    '/* Gray roles, light. Same scope as before: only inside a [data-light-ready] root under html.light. */',
    'html.light [data-light-ready] {',
    ...grayLightLines(true),
    ...shadowLightLines(true),
    '}',
    '',
  ];
  return parts.join('\n');
}

function standaloneCss(): string {
  const parts = [
    HEADER,
    '/* Topview Foundation tokens. Dark is the default. Add class "light" on <html> for the light theme. */',
    '',
    ':root {',
    ...tvRootLines(),
    '}',
    '',
    'html.light {',
    ...frostLightLines(),
    ...colors
      .filter((c) => c.tv.light != null && (c.tv.lightScope ?? 'light-ready') === 'light-ready')
      .map((c) => line(c.tv.css!, lightRef(c)!)),
    ...shadows
      .filter((s) => s.tv.light != null)
      .map((s) => line(s.tv.css!, lightRef(s)!)),
    '}',
    '',
  ];
  return parts.join('\n');
}

function tailwindTheme(): string {
  const out: string[] = [
    HEADER,
    '/* Tailwind v4 theme. Load public/tokens/tokens.css first. */',
    '@theme inline {',
  ];
  out.push('  /* Colors */');
  for (const c of colors) out.push(line('--color-' + c.path.slice(1).join('-'), 'var(' + c.tv.css + ')'));
  out.push('  /* Spacing */');
  for (const s of spaces) out.push(line('--spacing-tv-' + s.path[1], 'var(' + s.tv.css + ')'));
  out.push('  /* Radius */');
  for (const r of radii) out.push(line('--radius-tv-' + r.path[1], 'var(' + r.tv.css + ')'));
  out.push('  /* Shadow */');
  for (const s of shadows) out.push(line('--shadow-tv-' + s.path[1], 'var(' + s.tv.css + ')'));
  out.push('  /* Motion */');
  for (const e of eases) out.push(line('--ease-tv-' + e.path[1], 'var(' + e.tv.css + ')'));
  out.push('  /* Fonts */');
  for (const f of fonts) out.push(line('--font-tv-' + f.path[1], 'var(' + f.tv.css + ')'));
  out.push('  /* Text sizes */');
  for (const t of texts) {
    const parts = t.tv.cssParts ?? {};
    if (parts.fontSize) out.push(line('--text-tv-' + t.path[1], 'var(' + parts.fontSize + ')'));
    if (parts.lineHeight) out.push(line('--text-tv-' + t.path[1] + '--line-height', 'var(' + parts.lineHeight + ')'));
  }
  out.push('}');
  out.push('');
  return out.join('\n');
}

type CatalogEntry = {
  name: string;
  group: string;
  type: string;
  legacy?: string;
  dark: unknown;
  light?: unknown;
  lightScope?: string;
  whenToUse?: string;
  notFor?: string;
  status?: string;
  primitive?: string;
  parts?: Record<string, unknown>;
  documentedSizes?: string;
};

function primitiveOf(value: unknown): string | undefined {
  if (typeof value === 'string') {
    const m = REF.exec(value.trim());
    if (m) {
      const t = lookup(m[1]);
      if (t.path[0] === 'primitive') return primitiveName(t);
    }
  }
  return undefined;
}

function catalog() {
  const entries: CatalogEntry[] = [];
  for (const p of primitives) {
    entries.push({ name: primitiveName(p), group: 'primitive', type: p.type, dark: cssValue(p.value, p.type) });
  }
  const list: [string, Token[]][] = [
    ['color', colors],
    ['gradient', gradients],
    ['space', spaces],
    ['radius', radii],
    ['shadow', shadows],
    ['duration', durations],
    ['ease', eases],
    ['material', materials],
    ['font', fonts],
    ['text', texts],
    ['icon', icons],
  ];
  for (const [g, tokens] of list) {
    for (const t of tokens) {
      const e: CatalogEntry = {
        name: t.tv.css!,
        group: g,
        type: t.type,
        dark: t.type === 'typography' ? t.value : cssValue(t.value, t.type),
      };
      if (t.tv.legacy) e.legacy = t.tv.legacy;
      const prim = primitiveOf(t.value);
      if (prim) e.primitive = prim;
      if (t.tv.light != null) {
        e.light = cssValue(t.tv.light, t.type);
        e.lightScope = t.tv.lightScope ?? (g === 'color' || g === 'shadow' ? 'light-ready' : 'html.light');
      } else if (g === 'color') {
        e.light = e.dark;
        e.lightScope = 'same';
      }
      e.whenToUse = t.tv.whenToUse;
      e.notFor = t.tv.notFor;
      e.status = t.tv.status;
      if (t.type === 'typography') {
        const v = t.value as Record<string, unknown>;
        e.parts = {
          fontFamily: cssValue(v.fontFamily, 'fontFamily'),
          fontWeight: v.fontWeight,
          fontSize: v.fontSize,
          lineHeight: v.lineHeight,
          ...(v.letterSpacing ? { letterSpacing: v.letterSpacing } : {}),
        };
        e.dark = t.tv.css;
      }
      if (t.tv.documentedSizes) e.documentedSizes = t.tv.documentedSizes;
      entries.push(e);
    }
  }
  return {
    name: 'topview-foundation-tokens',
    source: SOURCE,
    prefix: '--tv-',
    notes: [
      'Copy these values. Do not invent a value.',
      'Only color has two tiers: primitive (--tv-primitive-*) then semantic (--tv-color-*).',
      'Dark is the default. On the spec site, light gray roles and light shadow tokens apply under html.light [data-light-ready]; light frost applies under html.light.',
      'legacy lists the older unprefixed name that still works on the spec site.',
    ],
    files: {
      css: '/tokens/tokens.css',
      tailwind: '/tokens/tailwind-theme.css',
      neutral: '/tokens/neutral.json',
    },
    tokens: entries,
  };
}

/** Cross-check values against the existing spec sources. */
function verifyAgainstSpec() {
  const problems: string[] = [];
  const neutral = JSON.parse(readFileSync(join(ROOT, 'public/tokens/neutral.json'), 'utf8')) as {
    roles: { role: string; css: string; dark: { value: string; status: string }; light: { value: string; status: string } }[];
  };
  for (const role of neutral.roles) {
    const c = colors.find((x) => x.tv.css === role.css);
    if (!c) {
      problems.push('neutral.json role missing in source: ' + role.css);
      continue;
    }
    const dark = cssValue(c.value, c.type);
    const light = c.tv.light ? cssValue(c.tv.light, c.type) : dark;
    if (dark.toUpperCase() !== role.dark.value.toUpperCase()) problems.push(role.css + ' dark ' + dark + ' != ' + role.dark.value);
    if (light.toUpperCase() !== role.light.value.toUpperCase()) problems.push(role.css + ' light ' + light + ' != ' + role.light.value);
    if (c.tv.status !== role.dark.status) problems.push(role.css + ' status ' + c.tv.status + ' != ' + role.dark.status);
  }
  const foundation = readFileSync(join(ROOT, 'constants/foundationTokens.ts'), 'utf8');
  for (const t of [...spaces, ...radii, ...shadows, ...durations, ...eases, ...materials]) {
    const legacy = t.tv.legacy!;
    const value = cssValue(t.value, t.type);
    const needleA = "token: '" + legacy + "'";
    const needleB = "'" + legacy + "': '" + value + "'";
    if (t.type === 'dimension') {
      const px = parseInt(value, 10);
      const re = new RegExp("token: '" + legacy + "', px: " + px + " ");
      if (!re.test(foundation)) problems.push('foundationTokens.ts differs for ' + legacy);
    } else if (t.type === 'duration') {
      const ms = parseInt(value, 10);
      const re = new RegExp("token: '" + legacy + "', ms: " + ms + " ");
      if (!re.test(foundation)) problems.push('foundationTokens.ts differs for ' + legacy);
    } else if (!foundation.includes(needleA) && !foundation.includes(needleB)) {
      problems.push('foundationTokens.ts differs for ' + legacy);
    }
  }
  if (problems.length) throw new Error('token source does not match the spec:\n' + problems.join('\n'));
}

function writeIfChanged(rel: string, contents: string, check: boolean, stale: string[]) {
  const file = join(ROOT, rel);
  const current = existsSync(file) ? readFileSync(file, 'utf8') : null;
  if (current === contents) return;
  if (check) {
    stale.push(rel);
    return;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

export function buildTokens(check = false): string[] {
  verifyAgainstSpec();
  const stale: string[] = [];
  const catalogText = JSON.stringify(catalog(), null, 2) + '\n';
  writeIfChanged('tokens/generated/tokens.css', specCss(), check, stale);
  writeIfChanged('public/tokens/tokens.css', standaloneCss(), check, stale);
  writeIfChanged('public/tokens/tailwind-theme.css', tailwindTheme(), check, stale);
  writeIfChanged('public/tokens/tokens.json', catalogText, check, stale);
  writeIfChanged('agent/tokens-catalog.json', catalogText, check, stale);
  return stale;
}

const entry = process.argv[1] ?? '';
if (entry.endsWith('build-tokens.ts')) {
  const check = process.argv.includes('--check');
  const stale = buildTokens(check);
  if (check && stale.length) {
    console.error('stale token outputs: ' + stale.join(', ') + '. Run npm run tokens:build');
    process.exit(1);
  }
  console.log(check ? 'tokens up to date' : 'tokens built');
}
