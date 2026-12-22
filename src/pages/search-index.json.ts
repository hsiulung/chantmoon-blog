import { getPosts, fmt, isNovel, tagAncestors } from '../lib/blog';
export async function GET() {
  const posts = (await getPosts()).filter(p => !isNovel(p));
  const data = posts.map(p => ({
    title: p.data.title, description: p.data.description, url: `/posts/${p.id}/`,
    category: p.data.category, tags: [...tagAncestors(p)], articleId: p.data.articleId,
    date: fmt(p.data.pubDate), year: p.data.pubDate.getFullYear(),
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
