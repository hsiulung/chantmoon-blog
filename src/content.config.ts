import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    updateLog: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    category: z.string().default('未分類'),
    pinned: z.boolean().default(false),
    heroImage: z.string().optional(),
    articleId: z.string().optional(),
    series: z.string().optional(),
    episode: z.number().default(0),
    episodeLabel: z.number().optional(), // 拆章後顯示原話數
    volume: z.string().optional(),
    status: z.enum(['連載中', '已完結']).optional(),
    r18: z.boolean().default(false),
    unlisted: z.boolean().default(false),
    paid: z.boolean().default(false), // 付費章節（apply-paid 同步）：列表/卡片/標題顯示鎖頭
    trial: z.boolean().default(false), // 試閱章節（apply-paid 同步）：標「試閱」
    draft: z.boolean().default(false), // 草稿：完全不產生頁面 // 不公開：不進列表/分類/標籤/搜尋/sitemap/RSS，直接網址可開
  }),
});
export const collections = { blog };
