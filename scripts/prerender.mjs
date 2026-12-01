import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { render, titles } from '../.ssr/entry-server.js';
const template = await readFile('dist/index.html', 'utf8');
for (const [route, title] of Object.entries(titles)) {
  if (route === '/') continue;
  const filename = route.includes('.')
    ? route.slice(1)
    : `${route.slice(1)}/index.html`;
  const output = path.join('dist', filename);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(
    output,
    template
      .replace(/<title>.*?<\/title>/, `<title>${title} – AUNI</title>`)
      .replace('<!--app-->', render(route)),
  );
}
await writeFile(
  'dist/404.html',
  template
    .replace(
      /<title>.*?<\/title>/,
      '<title>Página não encontrada – AUNI</title>',
    )
    .replace('<!--app-->', render('/404')),
);
console.log('HTML gerado para todas as rotas legadas.');
