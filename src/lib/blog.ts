import { getCollection } from 'astro:content';
export async function getPosts() {
  return (await getCollection('blog')).sort((a,b)=>b.data.pubDate.valueOf()-a.data.pubDate.valueOf());
}
export const catParts = (c:string)=>c.split('/').map(s=>s.trim()).filter(Boolean);
export const catUrl = (parts:string[])=>'/categories/'+parts.map(encodeURIComponent).join('/')+'/';
export function categoryTree(posts:any[]) {
  const tree = new Map<string,{count:number, subs:Map<string,number>}>();
  for (const p of posts) {
    const [top, sub] = catParts(p.data.category);
    if (!tree.has(top)) tree.set(top,{count:0,subs:new Map()});
    const node = tree.get(top)!; node.count++;
    if (sub) node.subs.set(sub,(node.subs.get(sub)??0)+1);
  }
  return [...tree.entries()].sort((a,b)=>b[1].count-a[1].count);
}
