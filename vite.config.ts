import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Online, Vercel runs the files in /api. This does the same for "npm run dev".
const localApi = (): Plugin => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const name = req.url?.match(/^\/api\/([a-z]+)(?:\?|$)/)?.[1];
      if (!name) return next();
      try {
        const handler = (await server.ssrLoadModule(`/api/${name}.js`))[req.method || 'GET'];
        if (!handler) { res.statusCode = 405; return res.end(); }
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);
        const answer: Response = await handler(new Request(`http://${req.headers.host}${req.url}`, {
          method: req.method,
          headers: req.headers as Record<string, string>,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        }));
        res.writeHead(answer.status, Object.fromEntries(answer.headers));
        if (answer.body) for await (const part of answer.body as unknown as AsyncIterable<Uint8Array>) res.write(part);
        res.end();
      } catch (error) { next(error); }
    });
  },
});

export default defineConfig(({ mode }) => {
  // Keys for the local /api functions. They stay in this process and are never written into the page.
  const env = loadEnv(mode, '.', '');
  for (const key of ['GEMINI_API_KEY', 'VITE_GEMINI_API_KEY']) if (env[key]) process.env[key] ??= env[key];

  return {
    server: { port: 3000, host: '0.0.0.0' },
    plugins: [react(), localApi()],
    // Only names that start with this are readable in the browser. A Gemini key can not slip into the page again.
    envPrefix: 'VITE_APP_',
    resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  };
});
