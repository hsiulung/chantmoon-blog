import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://blog.chantmoon.loc.cc', integrations: [sitemap()] });
