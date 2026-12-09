import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { exportAgentEntry } from './scripts/export-agent-entry.ts';

function agentEntryPlugin() {
  return {
    name: 'topview-agent-entry',
    buildStart() {
      exportAgentEntry();
    },
    configureServer(server) {
      exportAgentEntry();
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url !== '/mcp') {
          next();
          return;
        }
        void import('./agent/mcp-http.ts')
          .then(({ handleMcpHttp }) => handleMcpHttp(req, res))
          .catch(next);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [agentEntryPlugin(), react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
