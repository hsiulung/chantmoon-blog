import { getPosts, fmt, tagAncestors } from '../lib/blog';
export async function GET() {
  const posts = await getPosts(); // 站內篩選含小說（防收錄只擋搜尋引擎）；unlisted/draft 不進索引
  const data = posts.map(p => {
    const tags = [...tagAncestors(p)];
    // 關鍵字索引：標題/簡介/分類/系列/冊名/標籤/內文。
    // 內文去 Markdown 符號與空白後截 6000 字，避免索引檔過大拖慢搜尋面板。
    const body = (p.body || '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*`~|_-]{2,}/g, ' ')
      .replace(/\s+/g, '')
      .slice(0, 6000);
    const text = [p.data.title, p.data.description, p.data.category,
      p.data.series || '', p.data.volume || '', tags.join(' '), p.data.r18 ? 'R18' : '', body].join(' ');
    return {
      title: p.data.title, description: p.data.description, url: `/posts/${p.id}/`,
      category: p.data.category, tags, articleId: p.data.articleId, r18: p.data.r18, text,
      date: fmt(p.data.pubDate), year: p.data.pubDate.getFullYear(),
    };
  });
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
