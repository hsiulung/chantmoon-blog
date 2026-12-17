import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkCallouts from './src/lib/remark-callouts.mjs';
export default defineConfig({ site: 'https://blog.chantmoon.loc.cc', integrations: [sitemap()], markdown: { remarkPlugins: [remarkCallouts] } });
