#!/usr/bin/env node
/**
 * Generates contracts/DESIGN.md and .agents/skills/topview-design-system/SKILL.md
 * from contracts/locked-system.json. Do not hand-edit those outputs.
 * Re-run: node scripts/generate-locked-outputs.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRel = "contracts/locked-system.json";
const data = JSON.parse(readFileSync(join(root, sourceRel), "utf8"));

const loc = (obj, lang = "en") => (obj && (obj[lang] || obj.en)) || "";

function tokenLines(tokens, indent = "- ") {
  return (tokens || [])
    .map((t) => `${indent}${t.name}: \`${t.value}\` (${t.status}; ${t.source})`)
    .join("\n");
}

function mustNever(items, heading) {
  if (!items || !items.length) return "";
  return `### ${heading}\n\n` + items.map((m) => `- ${loc(m)}`).join("\n") + "\n";
}


function locList(items, lang = "en") {
  return (items || []).map((item) => `- ${loc(item, lang)}`).join("\n");
}

function renderPending(block, heading) {
  const items = (block && block.items) || [];
  const status = block && block.status;
  let body = `### ${heading}\n\n`;
  if ((!block || status === "pending") && items.length === 0) {
    body += "Pending (待定). No verified value is recorded in the contract.\n";
    if (block && block.note) body += `\n${loc(block.note)}\n`;
    return body + "\n";
  }
  if (status) body += `Status: ${status}\n\n`;
  if (block && block.note) body += loc(block.note) + "\n\n";
  if (Array.isArray(block)) {
    body += block
      .map((s) => {
        const value = s.value ? loc(s.value) : s.en || "";
        return `- ${s.name ? `**${s.name}:** ` : ""}${value}${s.status ? ` (${s.status})` : ""}${s.source ? ` — ${s.source}` : ""}`;
      })
      .join("\n") + "\n";
    return body + "\n";
  }
  if (items.length) {
    body += items
      .map((s) => {
        const value = s.value ? loc(s.value) : s.en || "";
        return `- ${s.name ? `**${s.name}:** ` : ""}${value}${s.status ? ` (${s.status})` : ""}${s.source ? ` — ${s.source}` : ""}`;
      })
      .join("\n") + "\n";
  }
  return body + "\n";
}

function renderPage(page) {
  if (!page) return "";
  let body = "";
  if (page.hash) body += `Complete rules page: \`${page.hash}\`\n\n`;
  if (page.examples && page.examples.length) {
    body += "### Examples\n\n";
    body += page.examples
      .map((ex) => `- **${loc(ex.title)}:** ${loc(ex.caption)}`)
      .join("\n") + "\n\n";
  }
  if (page.sizes && page.sizes.length) {
    body += "### Sizes\n\n" + tokenLines(page.sizes) + "\n\n";
  }
  body += renderPending(page.states, "States");
  if (page.usage) {
    body += "### Usage\n\n";
    if (page.usage.use && page.usage.use.length) body += "**Use**\n\n" + locList(page.usage.use) + "\n\n";
    if (page.usage.notFor && page.usage.notFor.length) body += "**Not for**\n\n" + locList(page.usage.notFor) + "\n\n";
  }
  body += renderPending(page.edgeCases, "Edge cases");
  body += renderPending(page.accessibility, "Accessibility");
  body += renderPending(page.api, "API");
  if (page.related && page.related.length) {
    body += "### Related\n\n";
    body += page.related
      .map((r) => `- \`${r.id}\`${r.status ? ` (${r.status})` : ""}${r.note ? ` — ${loc(r.note)}` : ""}`)
      .join("\n") + "\n\n";
  }
  return body;
}

function renderLock(lock) {
  const site = lock.onDesignSystemSite
    ? `On the design-system site: ${lock.siteHash || "yes"} (${lock.siteLabel || "Locked"})`
    : `Not shown as a specimen on the design-system site. ${lock.siteLabel || lock.siteSpecimenStatus || ""}`;
  let body = `## ${loc(lock.title)} (\`${lock.id}\`)\n\n`;
  body += `Status: **${lock.status}**. ${site}\n\n`;
  body += `### What it is\n\n${loc(lock.what)}\n\n`;
  body += `### When to use it\n\n${loc(lock.whenToUse)}\n\n`;
  if (lock.page) body += renderPage(lock.page);
  body += `### Tokens\n\n${tokenLines(lock.tokens)}\n\n`;
  body += mustNever(lock.must, "MUST");
  body += "\n" + mustNever(lock.never, "NEVER");
  if (lock.caveats && lock.caveats.length) {
    body += "\n### Caveats\n\n" + lock.caveats.map((c) => `- (${c.status}) ${c.en}`).join("\n") + "\n";
  }
  if (lock.sources && lock.sources.length) {
    body += "\n### Sources\n\n" + lock.sources.map((s) => `- ${s}`).join("\n") + "\n";
  }
  return body;
}

function renderProductLock(item) {
  let body = `## ${loc(item.title)} (\`${item.id}\`)\n\n`;
  body += `Status: **${item.status}**. Not yet on the design-system site. Do not invent a specimen to fill the page.\n\n`;
  body += `${loc(item.summary)}\n\n`;
  for (const fam of item.families || []) {
    body += `### ${loc(fam.title)}\n\n${tokenLines(fam.tokens)}\n\n`;
  }
  body += mustNever(item.must, "MUST");
  body += "\n" + mustNever(item.never, "NEVER");
  if (item.sources && item.sources.length) {
    body += "\n### Sources\n\n" + item.sources.map((s) => `- ${s}`).join("\n") + "\n";
  }
  return body;
}

let md = `<!-- GENERATED from ${sourceRel}. Do not edit this file by hand. Re-run: node scripts/generate-locked-outputs.mjs -->

# Topview locked-system contract

**Review status: ${data.reviewStatus}.** ${loc(data.reviewNote)}

Single source of truth: \`${sourceRel}\`. This markdown is an output of that source, not a separately authored file. The human-facing rules overview is \`${data.rulesPage.hash}\`. Each formal lock also has a complete rules page under that overview (see each lock's \`page.hash\`). The agent skill is \`.agents/skills/topview-design-system/SKILL.md\`.

## How to use this

1. Read \`${sourceRel}\` first.
2. Use only items in **Locked items** (and the cited product locks not yet on the site).
3. Do not invent, average, or merge tokens.
4. Do not treat Pending or Excluded items as official system.

`;

md += `# Locked items\n\n`;
for (const lock of data.locks) md += renderLock(lock) + "\n";

md += `# Product locks not yet on the design-system site\n\n`;
for (const item of data.productLocksNotOnSite) md += renderProductLock(item) + "\n";

md += `# Pending (not in the formal contract)\n\n`;
for (const p of data.pending) {
  md += `## ${loc(p.title)} (\`${p.id}\`)\n\nReason: ${p.reason}\n\n${loc(p.detail)}\n\n`;
}

md += `# Excluded from the formal contract\n\n`;
for (const e of data.excludedFromFormalContract) {
  md += `- \`${e.id}\`${e.siteHash ? ` (${e.siteHash})` : ""} — ${e.reason}\n`;
}

writeFileSync(join(root, "contracts/DESIGN.md"), md);
console.log("wrote contracts/DESIGN.md");

const lockIds = data.locks.map((l) => l.id).join(", ");
let skill = `---
name: topview-design-system
description: Use when designing, building, or changing Topview product UI, or when a Topview token, glass component, alert, skeleton, or design-system rule might apply. Read the locked-system contract first. Use only locked tokens and components. Do not invent tokens.
---

<!-- GENERATED from ${sourceRel}. Do not edit this file by hand. Re-run: node scripts/generate-locked-outputs.mjs -->

# Topview design-system skill

## Mandatory

1. **Read the rules first.** Open \`${sourceRel}\` in this repo (\`topview-design\`) before choosing a token or component. The generated \`contracts/DESIGN.md\` and the site rules page \`${data.rulesPage.hash}\` are outputs of that same source — if they disagree, the JSON wins, and you should regenerate the outputs.
2. **Use only locked tokens and components.** Formal locked ids: ${lockIds}. Product locks not yet on the design-system site are also in the JSON under \`productLocksNotOnSite\`; use them when the matching product surface is in scope, and cite the source. Do not invent a specimen to fill a page.
3. **Do not invent tokens.** Do not average, merge, or “improve” values. If a value is missing, mark it pending and stop — do not guess.
4. **This contract is not locked yet** (\`${data.reviewStatus}\`). ${loc(data.reviewNote)}

## Do not treat as official system

Pending ids: ${data.pending.map((p) => p.id).join(", ")}.

Excluded ids: ${data.excludedFromFormalContract.map((e) => e.id).join(", ")}.

In particular: Color Gray is a pending inventory; purple / white buttons are not locked; Alert A / C / D are unlocked; do not restore the removed Alert B column or the Locked Toast specimen on the Glass page; official main blue \`#4E40F3\`, bypass purples, Summit / Speakers preview, cancelled pricing stroke-gradient, and parked Black Friday feature-branch work are out of this contract.

## Locked items (summary)

`;

for (const lock of data.locks) {
  skill += `### ${loc(lock.title)} (\`${lock.id}\`)\n\n`;
  skill += loc(lock.what) + "\n\n";
  skill += "**When:** " + loc(lock.whenToUse) + "\n\n";
  if (lock.page && lock.page.hash) skill += "**Rules page:** `" + lock.page.hash + "`\n\n";
  skill += "**Tokens:**\n\n" + tokenLines(lock.tokens) + "\n\n";
  if (lock.must) skill += "**MUST:**\n" + lock.must.map((m) => `- ${loc(m)}`).join("\n") + "\n\n";
  if (lock.never) skill += "**NEVER:**\n" + lock.never.map((m) => `- ${loc(m)}`).join("\n") + "\n\n";
  if (lock.siteSpecimenStatus === "column-removed-do-not-restore") {
    skill += "The product lock is kept in the contract. The design-system specimen column was removed and must not be written back.\n\n";
  }
}

skill += `## Product locks not yet on the design-system site

`;
for (const item of data.productLocksNotOnSite) {
  skill += `### ${loc(item.title)} (\`${item.id}\`)\n\n${loc(item.summary)}\n\n`;
  for (const fam of item.families || []) {
    skill += `**${loc(fam.title)}**\n\n${tokenLines(fam.tokens)}\n\n`;
  }
}

skill += `## How a product repo should reference this skill

Do not hand-write a second DESIGN.md or a forked token list in the product repo. Point the product agent at this design-system repo instead:

- Skill file: \`topview-design/.agents/skills/topview-design-system/SKILL.md\`
- Source of truth: \`topview-design/contracts/locked-system.json\`
- Human rules page (after the design-system site is running): \`${data.rulesPage.hash}\`

Practical options (pick one, keep a single source):

1. Add a skill path or workspace instruction in the product repo that tells the agent to load this skill and always read the JSON in \`topview-design\`.
2. Submodule or subtree \`topview-design\` (or this \`contracts/\` + skill directory) and reference those paths.
3. If the product agent can only see local skills, copy *this generated skill file* plus the JSON together, and re-copy after every contract change. Never edit the copy by hand.

Do not vendor a separately authored brand or rules document. Do not run a Lime / design.how install to replace this contract.

This skill lives in the design-system repo. Product repos were not edited to wire the reference.
`;

const skillDir = join(root, ".agents/skills/topview-design-system");
mkdirSync(skillDir, { recursive: true });
writeFileSync(join(skillDir, "SKILL.md"), skill);
console.log("wrote .agents/skills/topview-design-system/SKILL.md");
