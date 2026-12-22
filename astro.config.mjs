import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import remarkDedupeTitle from './src/lib/remark-dedupe-title.mjs';
import remarkCallouts from './src/lib/remark-callouts.mjs';
import remarkEnhance from './src/lib/remark-enhance.mjs';
import remarkHexoTags from './src/lib/remark-hexo-tags.mjs';

// 小說分類不進 sitemap：掃 frontmatter category
const novelSlugs = new Set();
try {
  for (const f of fs.readdirSync('./src/content/blog')) {
    if (!f.endsWith('.md')) continue;
    const head = fs.readFileSync('./src/content/blog/' + f, 'utf8').slice(0, 800);
    if (/^category:\s*小說/m.test(head) || /^unlisted:\s*true/m.test(head)) novelSlugs.add('/posts/' + f.replace(/\.md$/, '') + '/');
  }
} catch {}

export default defineConfig({
  site: 'https://blog.chantmoon.loc.cc',
  integrations: [sitemap({ filter: page => ![...novelSlugs].some(s => page.endsWith(s)) && !page.includes('/categories/%E5%B0%8F%E8%AA%AA') })],
  markdown: { remarkPlugins: [remarkDedupeTitle, remarkHexoTags, remarkCallouts, remarkEnhance] },
});
