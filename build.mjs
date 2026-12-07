// Build script tanpa dependensi: content/site.json -> dist/ (ID di root, EN di /en/)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { render, renderArticle } from './src/template.mjs';

const site = JSON.parse(readFileSync(new URL('./content/site.json', import.meta.url), 'utf8'));
const articles = JSON.parse(readFileSync(new URL('./content/articles.json', import.meta.url), 'utf8'));
const out = new URL('./dist/', import.meta.url);

rmSync(out, { recursive: true, force: true });
mkdirSync(new URL('en/', out), { recursive: true });
cpSync(new URL('./static/', import.meta.url), out, { recursive: true });

writeFileSync(new URL('index.html', out), render(site, 'id', './', articles));
writeFileSync(new URL('en/index.html', out), render(site, 'en', '../', articles));
const pages = ['', 'en/'];
for (const a of articles) {
  for (const [lang, dir] of [['id', `artikel/${a.slug.id}/`], ['en', `en/insights/${a.slug.en}/`]]) {
    mkdirSync(new URL(dir, out), { recursive: true });
    writeFileSync(new URL(dir + 'index.html', out), renderArticle(site, lang, a, articles));
    pages.push(dir);
  }
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${site.siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', out), `User-agent: *\nAllow: /\nSitemap: ${site.siteUrl}sitemap.xml\n`);
writeFileSync(new URL('.nojekyll', out), '');
console.log('Build selesai: dist/index.html, dist/en/index.html');
