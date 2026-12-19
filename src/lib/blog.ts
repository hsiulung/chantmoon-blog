import { getCollection } from 'astro:content';
import { articleId as idCfg, categories as catCfg, protection } from '../config';

export const catParts = (c: string) => c.split('/').map(s => s.trim()).filter(Boolean);
export const catUrl = (parts: string[]) => '/categories/' + parts.map(encodeURIComponent).join('/') + '/';
export const fmt = (d: Date) => d.toLocaleDateString('zh-TW');
export const fmtDateTime = (d: Date) => d.toLocaleString('zh-TW',{year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});

// 文章編號：frontmatter 有 articleId 用它，否則依前綴內發布順序自動配號（舊文自動補號）
export function prefixFor(p: any): string {
  if (p.data.series && idCfg.bySeries[p.data.series]) return idCfg.bySeries[p.data.series];
  const top = catParts(p.data.category)[0];
  return idCfg.byCategory[top] || idCfg.default;
}
export function assignIds(posts: any[]) {
  const counters = new Map<string, number>();
  const sorted = [...posts].sort((a, b) =>
    a.data.pubDate.valueOf() - b.data.pubDate.valueOf() || a.id.localeCompare(b.id));
  for (const p of sorted) {
    const pre = prefixFor(p);
    if (p.data.articleId) {
      const n = parseInt(p.data.articleId.replace(/^\D+/, ''), 10);
      if (!isNaN(n)) counters.set(pre, Math.max(counters.get(pre) || 0, n));
    }
  }
  for (const p of sorted) {
    if (!p.data.articleId && idCfg.enabled && !p.data.unlisted) {
      const pre = prefixFor(p);
      const n = (counters.get(pre) || 0) + 1;
      counters.set(pre, n);
      p.data.articleId = pre + String(n).padStart(idCfg.digits, '0');
    }
  }
  return posts;
}

export async function getPosts() {
  // unlisted 不公開文章不進任何列表面（首頁/分類/標籤/搜尋/RSS/側欄）
  const posts = (await getCollection('blog')).filter(p => !p.data.unlisted);
  assignIds(posts);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
export const isNovel = (p: any) =>
  protection.novelNoindex && protection.novelCategories.includes(catParts(p.data.category)[0]);

export function sortForCategory(posts: any[], top: string) {
  const dir = catCfg.sort[top] === 'asc' ? 1 : -1;
  return [...posts].sort((a, b) =>
    dir * (a.data.pubDate.valueOf() - b.data.pubDate.valueOf()) ||
    (a.data.episode - b.data.episode) || a.id.localeCompare(b.id));
}

export function categoryTree(posts: any[]) {
  const tree = new Map<string, { count: number; subs: Map<string, number> }>();
  for (const p of posts) {
    const [top, sub] = catParts(p.data.category);
    if (!tree.has(top)) tree.set(top, { count: 0, subs: new Map() });
    const node = tree.get(top)!; node.count++;
    if (sub) node.subs.set(sub, (node.subs.get(sub) ?? 0) + 1);
  }
  const order = catCfg.order;
  return [...tree.entries()].sort((a, b) => {
    const ia = order.indexOf(a[0]), ib = order.indexOf(b[0]);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return b[1].count - a[1].count;
  });
}

export function wordCount(body: string) {
  return (body || '').replace(/[#>*`\-\[\]()!|]/g, '').replace(/\s/g, '').length;
}
export function readingMinutes(body: string) {
  return Math.max(1, Math.ceil(wordCount(body) / 400));
}
