import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Vite does not rewrite legacy .php URLs automatically.
const legacyPaths: Plugin = {
  name: 'legacy-page-paths',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (
        /\.(php|html)(\?|$)/.test(req.url ?? '') &&
        !req.url?.startsWith('/src/')
      )
        req.url = '/index.html';
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const pathname = (req.url ?? '').split('?')[0];
      if (
        ![
          '/editais.php',
          '/matricula_aluno.php',
          '/default.php',
          '/sistema/v3/fornecedor/cadastro',
        ].includes(pathname)
      )
        return next();
      try {
        const filename = pathname.endsWith('.php')
          ? pathname.slice(1)
          : `${pathname.slice(1)}/index.html`;
        const html = await readFile(resolve('dist', filename));
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
      } catch {
        next();
      }
    });
  },
};
export default defineConfig({
  plugins: [legacyPaths, react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
  css: { postcss: { plugins: [] } },
});
