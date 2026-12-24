import { getCollection } from 'astro:content';
import { articleId as idCfg, categories as catCfg, protection, cpTagNames, completedStories } from '../config';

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
    if (!p.data.articleId && idCfg.enabled && !p.data.unlisted && !p.data.draft) {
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
  const posts = (await getCollection('blog')).filter(p => !p.data.unlisted && !p.data.draft);
  assignIds(posts);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
// 主題提醒徽章：BL/GL/BG/R18（取自 主題 tag，R18 另看 r18 欄位）
export function themeBadges(p: any): string[] {
  const out: string[] = [];
  for (const t of (p.data.tags || [])) {
    const last = tagParts(t).pop() || '';
    if (['BL', 'GL', 'BG', 'R18', 'R15'].includes(last) && !out.includes(last)) out.push(last);
  }
  if (p.data.r18 && !out.includes('R18')) out.unshift('R18');
  const rank = (x: string) => x === 'R18' ? 0 : x === 'R15' ? 1 : 2; return out.sort((a, b) => rank(a) - rank(b));
}
// 手機版系列/冊名簡寫，避免長名擠壓（南都外傳、藍月後傳、安魂曲外傳…）
export function shortVolume(p: any): string {
  const v: string = p.data.volume || '';
  const s: string = p.data.series || '';
  if (!v) return '';
  if (v.includes('後傳')) return '藍月後傳';
  if (v === '南都冒險譚外傳') return '南都外傳';
  if (v === '番外與設定短篇') return '安魂曲外傳';
  if (s && v.startsWith(s)) return v.slice(s.length) || v;
  return v.length > 8 ? v.slice(0, 8) + '…' : v;
}
export const isNovel = (p: any) =>
  protection.novelNoindex && protection.novelCategories.includes(catParts(p.data.category)[0]);

export function sortForCategory(posts: any[], top: string) {
  const dir = catCfg.sort[top] === 'asc' ? 1 : -1;
  return [...posts].sort((a, b) =>
    dir * (a.data.pubDate.valueOf() - b.data.pubDate.valueOf()) ||
    (a.data.episode - b.data.episode) || a.id.localeCompare(b.id));
}

export const seriesOrder = ['藍月', '南都冒險譚', '獻給人偶的安魂曲', '坎提西諾爾', '費南伊連的新娘', '冥王的契約渡鴉', '二次創作', '早期作品'];
export function categoryTree(posts: any[]) {
  const tree = new Map<string, { count: number; subs: Map<string, number> }>();
  for (const p of posts) {
    const [top, sub] = catParts(p.data.category);
    if (!tree.has(top)) tree.set(top, { count: 0, subs: new Map() });
    const node = tree.get(top)!; node.count++;
    if (sub) node.subs.set(sub, (node.subs.get(sub) ?? 0) + 1);
  }
  for (const node of tree.values()) {
    node.subs = new Map([...node.subs.entries()].sort((a, b) => {
      const ia = seriesOrder.indexOf(a[0]), ib = seriesOrder.indexOf(b[0]);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a[0].localeCompare(b[0], 'zh-TW');
    }));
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

// ---- 標籤母子階層 ----
import { tagHierarchy } from '../config';
export const tagParts = (t: string) => t.split('/').map(s => s.trim()).filter(Boolean);
export const tagLabel = (t: string) => { const p = tagParts(t); return p.length === 2 ? p.join('') : p.join(' / '); };
export const tagUrl = (t: string) => '/tags/' + tagParts(t).map(encodeURIComponent).join('/') + '/';
// 文章有效標籤：手填 tags＋自動 系列/冊名（config 開關）
export function effectiveTags(p: any): string[] {
  const tags = [...(p.data.tags || [])];
  if (tagHierarchy.autoSeriesVolume && p.data.series && p.data.volume) {
    const auto = `${p.data.series}/${p.data.volume}`;
    if (!tags.includes(auto)) tags.push(auto);
  }
  return tags;
}
// 顯示標籤：小說只要主題（BG/BL/GL/R18…）與 CP（角色），不要 藍月/本篇 類；非小說照常
export function displayTags(p: any): string[] {
  return effectiveTags(p).filter(t => {
    const parts = tagParts(t);
    if (parts.length >= 3) return parts[1] === '主題' || parts[1] === '角色';
    return !['本篇','外篇','後傳','系列簡介','委託','二創'].includes(parts[1] || '') && parts[0] !== p.data.series;
  });
}
// 含祖先：藍月/角色/龍 同時屬於 藍月、藍月/角色、藍月/角色/龍（點母含子）
export function tagAncestors(p: any): Set<string> {
  const set = new Set<string>();
  for (const t of effectiveTags(p)) {
    const parts = tagParts(t);
    for (let i = 1; i <= parts.length; i++) set.add(parts.slice(0, i).join('/'));
  }
  return set;
}
export const hasTag = (p: any, tag: string) => tagAncestors(p).has(tag);
// 標籤樹：母→子→孫，count 為含子標籤的文章數；順序依 config tagHierarchy
export type TagNode = { name: string; path: string; count: number; children: Map<string, TagNode> };
export function tagTree(posts: any[]): TagNode[] {
  const roots = new Map<string, TagNode>();
  const ensure = (map: Map<string, TagNode>, name: string, path: string) => {
    if (!map.has(name)) map.set(name, { name, path, count: 0, children: new Map() });
    return map.get(name)!;
  };
  for (const p of posts) {
    for (const path of tagAncestors(p)) {
      const parts = tagParts(path);
      let map = roots, node: TagNode | null = null;
      for (let i = 0; i < parts.length; i++) {
        node = ensure(map, parts[i], parts.slice(0, i + 1).join('/'));
        map = node.children;
      }
      if (node) node.count++;
    }
  }
  const sortNodes = (nodes: TagNode[], parentPath: string): TagNode[] => {
    const order = parentPath ? (tagHierarchy.children[parentPath] || []) : tagHierarchy.parents;
    return nodes.sort((a, b) => {
      const ia = order.indexOf(a.name), ib = order.indexOf(b.name);
      if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      return b.count - a.count || a.name.localeCompare(b.name, 'zh-TW');
    }).map(n => ({ ...n, children: new Map(sortNodes([...n.children.values()], n.path).map(c => [c.name, c])) }));
  };
  return sortNodes([...roots.values()], '');
}

// ---- 右欄標籤彙總分組：主題 / CP / 角色 ----
// */主題/<名> → 主題；*/CP/<名> → CP；*/角色/<名> → 名在 cpTagNames 歸 CP、其餘歸角色。
export type AggGroup = '主題' | 'CP' | '角色';
export function aggTagOf(tag: string): { group: AggGroup; label: string } | null {
  const parts = tagParts(tag);
  if (parts.length < 3) return null;
  const label = parts.slice(2).join('/');
  if (parts[1] === '主題') return { group: '主題', label };
  if (parts[1] === 'CP') return { group: 'CP', label };
  if (parts[1] === '角色') return { group: cpTagNames.includes(label) ? 'CP' : '角色', label };
  return null;
}
// 彙總計數：跨系列同名合併、一篇只算一次；children 依篇數排序
export function aggTagGroup(posts: any[], group: AggGroup) {
  const counts = new Map<string, number>();
  let total = 0;
  for (const p of posts) {
    const labels = new Set<string>();
    for (const t of (p.data.tags || [])) {
      const a = aggTagOf(t);
      if (a && a.group === group) labels.add(a.label);
    }
    if (labels.size) total++;
    for (const label of labels) counts.set(label, (counts.get(label) || 0) + 1);
  }
  const children = [...counts.entries()]
    .map(([label, c]) => [label, `${group}/${label}`, c] as [string, string, number])
    .sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0], 'zh-TW'));
  return { name: group, path: group, count: total, children };
}
// 彙總標籤頁判定：主題/<名> 含舊連結相容（舊版角色/CP 也掛在主題下）；CP/<名>、角色/<名> 依分組
export function hasAggTag(p: any, group: string, label: string): boolean {
  return (p.data.tags || []).some((t: string) => {
    const a = aggTagOf(t);
    if (!a || a.label !== label) return false;
    return group === '主題' ? true : a.group === group;
  });
}

// ---- 最新更新分組（2026-12-24 琉定判準：故事是否寫完）----
// 寫完（config completedStories 名單）：整冊一卡，不分日期批次，全冊話數＋最新日期，
// 卡片位置以全冊最新一篇在清單中的位置計。未完連載：逐篇顯示，不合併。
// 非小說、系列簡介、置頂文照常單獨。episode 編號各系列不一致，不用它標範圍。
export type UpdateUnit =
  | { kind: 'single'; post: any }
  | { kind: 'group'; series: string; volume: string; name: string; date: Date; posts: any[]; firstPost: any };
// 冊內閱讀序：pubDate 升冪、episode 次序（與分類頁一致）
const readingOrder = (a: any, b: any) =>
  a.data.pubDate.valueOf() - b.data.pubDate.valueOf() ||
  (a.data.episode - b.data.episode) || a.id.localeCompare(b.id);
const completedOf = (p: any) => {
  if (p.data.pinned || !p.data.series || !p.data.volume) return null;
  if (catParts(p.data.category)[0] !== '小說') return null;
  return completedStories.find(c => c.series === p.data.series && c.volume === p.data.volume
    && (!c.titlePrefix || p.data.title.startsWith(c.titlePrefix))
    && (!c.titleNotPrefix || !p.data.title.startsWith(c.titleNotPrefix))) || null;
};
export function groupUpdates(sorted: any[], all: any[] = sorted): UpdateUnit[] {
  const units: UpdateUnit[] = [];
  const emitted = new Set<string>();
  for (const p of sorted) {
    const c = completedOf(p);
    if (!c) { units.push({ kind: 'single', post: p }); continue; }
    const key = `${c.series}|${c.volume}|${c.name}`;
    if (emitted.has(key)) continue;
    emitted.add(key);
    const posts = all.filter(x => completedOf(x) === c).sort(readingOrder);
    units.push({ kind: 'group', series: c.series, volume: c.volume, name: c.name,
      date: posts[posts.length - 1].data.pubDate, posts, firstPost: posts[0] });
  }
  return units;
}
