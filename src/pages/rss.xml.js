import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context){
  const posts = await getCollection('blog');
  return rss({ title:'琉的大圖書館', description:'寫小說的人，也寫投資筆記與生活日誌。', site: context.site,
    items: posts.map(p=>({ title:p.data.title, description:p.data.description, pubDate:p.data.pubDate, link:`/posts/${p.id}/` })) });
}
