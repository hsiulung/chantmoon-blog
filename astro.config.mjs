import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import pagefind from 'astro-pagefind';
import icon from 'astro-icon';
import compress from 'astro-compress';
import expressiveCode from 'astro-expressive-code';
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
    // 系列簡介頁開放收錄（琉 2026-12-24 SEO 定案），不進排除清單
    if ((/^category:\s*小說/m.test(head) && !/^volume:\s*系列簡介/m.test(head)) || /^unlisted:\s*true/m.test(head)) novelSlugs.add('/posts/' + f.replace(/\.md$/, '') + '/');
  }
} catch {}

export default defineConfig({
  site: 'https://blog.chantmoon.loc.cc',
  integrations: [
    expressiveCode({
      themes: ['github-light', 'github-dark'],
      themeCssSelector: (theme) => theme.name === 'github-dark' ? 'html[data-theme="dark"]' : 'html:not([data-theme="dark"])',
    }),
    icon(),
    sitemap({ filter: page => ![...novelSlugs].some(s => page.endsWith(s)) && !page.includes('/categories/%E5%B0%8F%E8%AA%AA') && !page.endsWith('/admin/') }),
    pagefind(),
    // 壓縮放最後；圖片/SVG/JSON 不動（封面與 Pagefind 索引保持原樣）
    compress({ HTML: false, Image: false, SVG: false, JSON: false }), // HTML 全站 1900+ 頁壓縮逾 8 分鐘，只壓 CSS/JS
  ],
  markdown: { remarkPlugins: [remarkDedupeTitle, remarkHexoTags, remarkCallouts, remarkEnhance] },
});
