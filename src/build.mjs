// Генератор статичного сайту: node src/build.mjs  →  docs/
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import home from './pages/home.mjs';
import { kategorii, vartist, vstup, instruktory, kontakty, dyakuyemo, notFound } from './pages/inner.mjs';
import { site } from './data.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
mkdirSync(root, { recursive: true });

const pages = {
  'index.html': home,
  'kategorii.html': kategorii,
  'vartist.html': vartist,
  'vstup.html': vstup,
  'instruktory.html': instruktory,
  'kontakty.html': kontakty,
  'dyakuyemo.html': dyakuyemo,
  '404.html': notFound,
};

// CSS: шрифти + стилі → docs/assets/css/main.css
const src = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(src, 'fontfaces.css'), 'utf8') + readFileSync(join(src, 'styles.css'), 'utf8');
const min = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
mkdirSync(join(root, 'assets', 'css'), { recursive: true });
writeFileSync(join(root, 'assets', 'css', 'main.css'), min + '\n');
console.log('✓ main.css', (min.length / 1024).toFixed(1) + ' KB');

for (const [file, render] of Object.entries(pages)) {
  writeFileSync(join(root, file), render());
  console.log('✓', file);
}

const indexable = ['index.html', 'kategorii.html', 'vartist.html', 'vstup.html', 'instruktory.html', 'kontakty.html'];
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${site.url}/${p === 'index.html' ? '' : p}</loc><lastmod>${today}</lastmod><priority>${p === 'index.html' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`,
);
writeFileSync(join(root, 'robots.txt'), `User-agent: *\nDisallow: /dyakuyemo.html\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log('✓ sitemap.xml, robots.txt');
