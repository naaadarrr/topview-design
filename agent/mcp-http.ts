import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleMcpBody, mcpCorsHeaders, mcpInfo } from './mcp.ts';

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer | string) => {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function write(
  res: ServerResponse,
  status: number,
  body?: string,
  extra?: Record<string, string>,
) {
  const headers: Record<string, string> = {
    ...mcpCorsHeaders(),
    ...extra,
  };
  if (body != null) headers['Content-Type'] = 'application/json';
  res.writeHead(status, headers);
  res.end(body);
}

export async function handleMcpHttp(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const method = req.method ?? 'GET';
  if (method === 'OPTIONS') {
    write(res, 204);
    return;
  }
  if (method === 'GET') {
    write(res, 200, JSON.stringify(mcpInfo()));
    return;
  }
  if (method !== 'POST') {
    write(res, 405, JSON.stringify({ error: 'Method not allowed' }), { Allow: 'GET, POST, OPTIONS' });
    return;
  }

  const raw = await readBody(req);
  const result = handleMcpBody(raw);
  if ('json' in result) {
    write(res, result.status, JSON.stringify(result.json));
    return;
  }
  write(res, 202);
}
