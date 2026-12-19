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
    volume: z.string().optional(),
    status: z.enum(['連載中', '已完結']).optional(),
    r18: z.boolean().default(false),
  }),
});
export const collections = { blog };
