import { readFileSync } from 'node:fs';
import { AGENT_SECTIONS } from '../agent/sections.ts';
import { handleMcpBody } from '../agent/mcp.ts';

function call(method: string, params?: unknown, id: number | null = 1) {
  const payload = id == null
    ? { jsonrpc: '2.0', method, params }
    : { jsonrpc: '2.0', id, method, params };
  return handleMcpBody(JSON.stringify(payload));
}

const init = call('initialize');
if (!('json' in init) || !('result' in init.json)) throw new Error('initialize failed');
const result = init.json.result as { protocolVersion: string; capabilities: { tools?: unknown }; serverInfo: { name: string } };
if (result.protocolVersion !== '2025-03-26') throw new Error(result.protocolVersion);
if (!result.capabilities.tools) throw new Error('missing tools capability');
if (result.serverInfo.name !== 'topview-design') throw new Error(result.serverInfo.name);

const listed = call('tools/list');
if (!('json' in listed) || !('result' in listed.json)) throw new Error('tools/list failed');
const names = (listed.json.result as { tools: { name: string }[] }).tools.map((tool) => tool.name);
if (names.join() !== 'list_sections,get_section,search_docs') throw new Error(names.join());

const sections = call('tools/call', { name: 'list_sections', arguments: {} });
if (!('json' in sections) || !('result' in sections.json)) throw new Error('list_sections failed');
const listedText = (sections.json.result as { content: { text: string }[] }).content[0].text;
const parsed = JSON.parse(listedText) as { id: string; title: string; page: string; markdown: string }[];
if (parsed.length !== AGENT_SECTIONS.length) throw new Error(`sections ${parsed.length}`);
const ids = new Set(parsed.map((section) => section.id));
for (const section of AGENT_SECTIONS) {
  if (!ids.has(section.id)) throw new Error(`missing section ${section.id}`);
}

const color = call('tools/call', { name: 'get_section', arguments: { id: 'Color' } });
if (!('json' in color) || !('result' in color.json)) throw new Error('get_section failed');
const body = (color.json.result as { content: { text: string }[] }).content[0].text;
const file = readFileSync(new URL('../public/md/color.md', import.meta.url), 'utf8');
if (body !== file) throw new Error('get_section body does not match color.md');

const search = call('tools/call', { name: 'search_docs', arguments: { query: 'surface-raised' } });
if (!('json' in search) || !('result' in search.json)) throw new Error('search_docs failed');
const hits = JSON.parse((search.json.result as { content: { text: string }[] }).content[0].text) as { id: string }[];
if (!hits.some((hit) => hit.id === 'color')) throw new Error('search missed Color');

const modal = call('tools/call', { name: 'search_docs', arguments: { query: '540px' } });
if (!('json' in modal) || !('result' in modal.json)) throw new Error('modal search failed');
const modalHits = JSON.parse((modal.json.result as { content: { text: string }[] }).content[0].text) as { id: string }[];
if (!modalHits.some((hit) => hit.id === 'modal')) throw new Error('search missed Modal');

const unknown = call('nope');
if (!('json' in unknown) || !('error' in unknown.json)) throw new Error('unknown method');

const note = call('notifications/initialized', undefined, null);
if (note.status !== 202) throw new Error(`notification ${note.status}`);

console.log('mcp checks ok');
