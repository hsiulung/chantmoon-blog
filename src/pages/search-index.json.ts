import { getPosts, fmt, isNovel, tagAncestors } from '../lib/blog';
export async function GET() {
  const posts = await getPosts(); // 站內篩選含小說（防收錄只擋搜尋引擎）
  const data = posts.map(p => ({
    title: p.data.title, description: p.data.description, url: `/posts/${p.id}/`,
    category: p.data.category, tags: [...tagAncestors(p)], articleId: p.data.articleId,
    date: fmt(p.data.pubDate), year: p.data.pubDate.getFullYear(),
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
