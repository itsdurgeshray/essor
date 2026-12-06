import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

// Dev-only endpoint used by the Figma capture (/?figma&capture) to write figma.html to disk.
const saveFigma = {
  name: 'essor-save-figma',
  configureServer(server) {
    // serve the generated static page untouched (Vite would otherwise answer with index.html)
    server.middlewares.use((req, res, next) => {
      if (!req.url || !/^\/figma\.html(\?|$)/.test(req.url)) return next();
      const f = path.resolve(server.config.root, 'public/figma.html');
      if (!fs.existsSync(f)) return next();
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(fs.readFileSync(f));
    });
    server.middlewares.use('/__save-figma', (req, res) => {
      if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        fs.writeFileSync(path.resolve(server.config.root, 'public/figma.html'), body);
        res.end(JSON.stringify({ ok: true, bytes: body.length }));
      });
    });
  },
};

export default defineConfig({
  plugins: [saveFigma],
  server: { watch: { ignored: ['**/public/figma.html'] } },
});
