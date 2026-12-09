import catalog from './catalog.json' with { type: 'json' };
import { MCP_URL, ORIGIN, pageUrl, sectionByIdOrTitle, type AgentSectionId } from './sections.ts';

export const PROTOCOL_VERSION = '2025-03-26';
export const SERVER_NAME = 'topview-design';

type JsonRpcId = string | number | null;

type JsonRpcRequest = {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: unknown;
};

type JsonRpcError = {
  jsonrpc: '2.0';
  id: JsonRpcId;
  error: { code: number; message: string };
};

type JsonRpcResult = {
  jsonrpc: '2.0';
  id: JsonRpcId;
  result: unknown;
};

type CatalogSection = {
  id: AgentSectionId;
  title: string;
  hash: string;
  url: string;
  markdown: string;
};

const SECTIONS = catalog.sections as CatalogSection[];

const TOOLS = [
  {
    name: 'list_sections',
    description: 'List Topview design-system chapters with the human page and the markdown URL.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_section',
    description: 'Return the markdown body for a chapter. Pass the section id or title.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Section id or title, for example color or Color' },
      },
      required: ['id'],
    },
  },
  {
    name: 'search_docs',
    description: 'Case-insensitive search across chapter markdown. Returns matching paragraphs and addresses.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
      },
      required: ['query'],
    },
  },
] as const;

function textResult(text: string) {
  return { content: [{ type: 'text', text }] };
}

function listSections() {
  return SECTIONS.map((section) => ({
    id: section.id,
    title: section.title,
    page: pageUrl(section.hash),
    markdown: section.url,
  }));
}

function catalogSection(idOrTitle: string): CatalogSection | undefined {
  const meta = sectionByIdOrTitle(idOrTitle);
  if (!meta) return undefined;
  return SECTIONS.find((section) => section.id === meta.id);
}

function getSection(idOrTitle: string): string | undefined {
  return catalogSection(idOrTitle)?.markdown;
}

function paragraphs(markdown: string): string[] {
  return markdown
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function searchDocs(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hits = [];
  for (const section of SECTIONS) {
    const snippets = paragraphs(section.markdown).filter((block) =>
      block.toLowerCase().includes(needle),
    );
    if (snippets.length === 0) continue;
    hits.push({
      id: section.id,
      title: section.title,
      page: pageUrl(section.hash),
      markdown: section.url,
      snippets,
    });
  }
  return hits;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function stringArg(params: unknown, key: string): string {
  const record = asRecord(params);
  const value = record[key] ?? record.section ?? record.name ?? record.query;
  return typeof value === 'string' ? value : '';
}

function callTool(name: string, params: unknown): unknown {
  if (name === 'list_sections') return textResult(JSON.stringify(listSections(), null, 2));
  if (name === 'get_section') {
    const id = stringArg(params, 'id');
    const markdown = getSection(id);
    if (markdown == null) {
      return {
        isError: true,
        content: [{ type: 'text', text: `Unknown section: ${id}` }],
      };
    }
    return textResult(markdown);
  }
  if (name === 'search_docs') {
    return textResult(JSON.stringify(searchDocs(stringArg(params, 'query')), null, 2));
  }
  return {
    isError: true,
    content: [{ type: 'text', text: `Unknown tool: ${name}` }],
  };
}

function rpcError(id: JsonRpcId, code: number, message: string): JsonRpcError {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

function rpcResult(id: JsonRpcId, result: unknown): JsonRpcResult {
  return { jsonrpc: '2.0', id, result };
}

export type McpHttpResult =
  | { status: 202 }
  | { status: number; json: JsonRpcResult | JsonRpcError | { jsonrpc: '2.0'; error: { code: number; message: string } } };

export function handleMcpBody(raw: string): McpHttpResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { status: 202 };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return {
      status: 200,
      json: rpcError(null, -32700, 'Parse error'),
    };
  }

  if (typeof parsed !== 'object' || parsed == null || Array.isArray(parsed)) {
    return {
      status: 200,
      json: rpcError(null, -32600, 'Invalid request'),
    };
  }

  const req = parsed as JsonRpcRequest;
  const hasId = Object.prototype.hasOwnProperty.call(req, 'id');
  if (!hasId) {
    return { status: 202 };
  }

  const id = (req.id ?? null) as JsonRpcId;
  if (req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
    return { status: 200, json: rpcError(id, -32600, 'Invalid request') };
  }

  if (req.method === 'initialize') {
    return {
      status: 200,
      json: rpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: '1.0.0' },
      }),
    };
  }

  if (req.method === 'ping') {
    return { status: 200, json: rpcResult(id, {}) };
  }

  if (req.method === 'tools/list') {
    return { status: 200, json: rpcResult(id, { tools: TOOLS }) };
  }

  if (req.method === 'tools/call') {
    const params = asRecord(req.params);
    const name = typeof params.name === 'string' ? params.name : '';
    if (!name) {
      return { status: 200, json: rpcError(id, -32602, 'Invalid params') };
    }
    return { status: 200, json: rpcResult(id, callTool(name, params.arguments)) };
  }

  return { status: 200, json: rpcError(id, -32601, `Method not found: ${req.method}`) };
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, MCP-Session-Id',
  'Access-Control-Max-Age': '86400',
} as const;

export function mcpCorsHeaders(): Record<string, string> {
  return { ...CORS };
}

export function mcpInfo() {
  return {
    name: SERVER_NAME,
    protocolVersion: PROTOCOL_VERSION,
    url: MCP_URL,
    origin: ORIGIN,
    tools: TOOLS.map((tool) => tool.name),
  };
}
