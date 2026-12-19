import rss from '@astrojs/rss';
import { getPosts, isNovel } from '../lib/blog';
export async function GET(context) {
  const posts = (await getPosts()).filter(p => !isNovel(p));
  return rss({ title: '琉的大圖書館', description: '寫小說的人，也寫投資筆記與生活日誌。', site: context.site,
    items: posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/posts/${p.id}/` })) });
}
