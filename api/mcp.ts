import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleMcpHttp } from '../agent/mcp-http.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  await handleMcpHttp(req, res);
}
