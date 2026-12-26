import { getCollection } from 'astro:content';
import { articleId as idCfg, categories as catCfg, protection, cpTagNames, completedStories, ongoingStories, volumeGroups, groupCardStatus, subCardItems, categoryIcons, volumeOrder } from '../config';

// 分類 icon 判別（不用 TAG）：罪詠/後傳/外傳優先於系列，分類欄其次，Default 兜底
export function catIcon(series?: string, volume?: string, category?: string, name?: string): string {
  const v = volume || '', n = name || '';
  if (v.includes('貓的迷途') || n === '貓的迷途') return '/covers/cover-cat.webp'; // 後傳05 專屬封面（壓圖後 WebP）
  if (v.includes('罪詠') || n.startsWith('罪詠') || n.startsWith('罪衍')) return categoryIcons['罪詠'];
  if (v.startsWith('後傳') || ['異端精靈與無名龍王', '常悠的龍妃大人', '魔王陛下想要退休', '神之子與魔女', '貓的迷途'].includes(n)) return categoryIcons['藍月後傳'];
  if (series === '南都冒險譚' && (v.includes('外傳') || ['魔女閣下的安眠藥方', '我們的英雄王', '消失的那三日', '賽西亞的長夜'].includes(n) || n.includes('諾姆'))) return categoryIcons['南都外傳'];
  if (series === '藍月' && ['女武神的黑玫瑰', 'Pure Snow', '風之華', '初雪消融之夏'].some(x => v.includes(x) || n.includes(x))) return categoryIcons['藍月外傳'];
  if (series && categoryIcons[series]) return categoryIcons[series];
  const parts = category ? catParts(category) : [];
  for (const p of parts) { if (categoryIcons[p]) return categoryIcons[p];
    if (/技術|工具|程式/.test(p)) return categoryIcons['技術'];
    if (/生活|日誌/.test(p)) return categoryIcons['生活'];
    if (/公告|功能|更新/.test(p)) return categoryIcons['公告']; }
  return categoryIcons['Default'];
}

export const catParts = (c: string) => c.split('/').map(s => s.trim()).filter(Boolean);
export const catUrl = (parts: string[]) => '/categories/' + parts.map(encodeURIComponent).join('/') + '/';
// 日期一律以台北時區為準（build 機 UTC 會讓 +08 午夜日期退一天/一年）
// formatter 只建一次：每頁 Sidebar/archive 對每篇呼叫，逐次 new Intl 非常貴
const tzFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' });
const tzParts = (d: Date) => Object.fromEntries(tzFormatter.formatToParts(d).map(p => [p.type, p.value]));
const ymCache = new Map<number, { y: number; m: number }>();
export const fmt = (d: Date) => { const p = tzParts(d); return `${p.year}/${Number(p.month)}/${Number(p.day)}`; };
// 小說只顯示年月（琉 2026-12-24：不顯示詳細完成日期）
export const fmtYM = (d: Date) => { const p = tzParts(d); return `${p.year}/${p.month}`; };
export const fmtFor = (p: any) => catParts(p.data.category)[0] === '小說' ? fmtYM(p.data.pubDate) : fmt(p.data.pubDate);
export const yearMonthTaipei = (d: Date) => {
  const k = d.valueOf(); let v = ymCache.get(k);
  if (!v) { const p = tzParts(d); v = { y: Number(p.year), m: Number(p.month) }; ymCache.set(k, v); }
  return v;
};
export const fmtDateTime = (d: Date) => d.toLocaleString('zh-TW',{timeZone:'Asia/Taipei',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});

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

// ---- 全站資料模組級快取（2026-12-26 產頁優化）----
// Base 每頁都渲染 Sidebar，舊版每頁重跑 getCollection/assignIds/排序與各彙總，
// 1925 頁 × 全站 1700+ 篇重算 = 產頁主瓶頸。build 期間內容不變，快取一份共用。
// 注意：回傳的是共用陣列，呼叫端排序請先 [...posts] 複製，勿原地 sort。
// 只在 build 快取；dev 每次重算，改文章即時反映不用重啟
const USE_CACHE = import.meta.env.PROD;
let postsPromise: Promise<any[]> | null = null;
export function getPosts(): Promise<any[]> {
  if (!USE_CACHE || !postsPromise) postsPromise = (async () => {
    // unlisted 不公開文章不進任何列表面（首頁/分類/標籤/搜尋/RSS/側欄）
    const posts = (await getCollection('blog')).filter(p => !p.data.unlisted && !p.data.draft);
    assignIds(posts);
    return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  })();
  return postsPromise;
}
let nonDraftPromise: Promise<any[]> | null = null;
// 含 unlisted、排除 draft（文章頁 getStaticPaths/連續閱讀鏈用）
export function getNonDraftPosts(): Promise<any[]> {
  if (!USE_CACHE || !nonDraftPromise) nonDraftPromise = (async () => {
    const posts = (await getCollection('blog')).filter(p => !p.data.draft);
    return assignIds(posts);
  })();
  return nonDraftPromise;
}
let publicAscPromise: Promise<any[]> | null = null;
// 公開文章日期升冪（文章頁前後篇/related 用）
export function getPublicAsc(): Promise<any[]> {
  if (!USE_CACHE || !publicAscPromise) publicAscPromise = getPosts().then(posts =>
    [...posts].sort((a, b) => a.data.pubDate.valueOf() - b.data.pubDate.valueOf() || a.id.localeCompare(b.id)));
  return publicAscPromise;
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
  if (top === '小說') return [...posts].sort(readingOrder);
  const dir = catCfg.sort[top] === 'asc' ? 1 : -1;
  return [...posts].sort((a, b) =>
    dir * (a.data.pubDate.valueOf() - b.data.pubDate.valueOf()) ||
    (a.data.episode - b.data.episode) || a.id.localeCompare(b.id));
}

export const seriesOrder = ['藍月', '南都冒險譚', '獻給人偶的安魂曲', '坎提西諾爾', '費南伊連的新娘', '冥王的契約渡鴉', '二次創作', '早期作品'];
const categoryTreeCache = new WeakMap<any[], ReturnType<typeof buildCategoryTree>>();
export function categoryTree(posts: any[]) {
  let v = categoryTreeCache.get(posts);
  if (!v) { v = buildCategoryTree(posts); categoryTreeCache.set(posts, v); }
  return v;
}
function buildCategoryTree(posts: any[]) {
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
// 以文章物件為鍵快取字數（Sidebar 睡前讀物/分類頁每頁重算全文 regex）
const wcCache = new WeakMap<object, number>();
export function wordCountOf(p: any): number {
  let v = wcCache.get(p);
  if (v === undefined) { v = wordCount(p.body || ''); wcCache.set(p, v); }
  return v;
}
export const readingMinutesOf = (p: any) => Math.max(1, Math.ceil(wordCountOf(p) / 400));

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
const tagTreeCache = new WeakMap<any[], TagNode[]>();
export function tagTree(posts: any[]): TagNode[] {
  let v = tagTreeCache.get(posts);
  if (!v) { v = buildTagTree(posts); tagTreeCache.set(posts, v); }
  return v;
}
function buildTagTree(posts: any[]): TagNode[] {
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
const aggCache = new WeakMap<any[], Map<AggGroup, ReturnType<typeof buildAggTagGroup>>>();
export function aggTagGroup(posts: any[], group: AggGroup) {
  let m = aggCache.get(posts);
  if (!m) { m = new Map(); aggCache.set(posts, m); }
  let v = m.get(group);
  if (!v) { v = buildAggTagGroup(posts, group); m.set(group, v); }
  return v;
}
function buildAggTagGroup(posts: any[], group: AggGroup) {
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
  | { kind: 'group'; series: string; volume: string; name: string; status: 'completed' | 'ongoing'; date: Date; posts: any[]; firstPost: any; latestPost: any };
// 閱讀序（2026-12-26 琉：楔子要算第一章、下一卷跳該卷第一話）：
// 冊序（volumeOrder 本傳 → volumeGroups 子篇章劃分序）→ 楔子/序章/前言/第0話優先
// → episode → pubDate。不再以 pubDate 為主（補登/改版日期會把楔子與話序打亂）。
const volumeRank = new Map<string, number>();
for (const [series, vols] of Object.entries(volumeOrder))
  vols.forEach((v, i) => volumeRank.set(series + '|' + v, i));
for (const [series, vgs] of Object.entries(volumeGroups)) {
  let i = 100;
  for (const vg of vgs) for (const it of vg.items) for (const sub of it.subs)
    for (const v of (sub.match || [])) if (!volumeRank.has(series + '|' + v)) volumeRank.set(series + '|' + v, i++);
}
// 前言篇（2026-12-26 琉：前言隱藏）：分類頁章節列不列、文章 meta 不標；閱讀序/上下篇保留不刪文
export const isPreface = (p: any) => /^前言/.test(p.data.title || '');
export const isPrologue = (p: any) =>
  (p.data.episode ?? 99) <= 0 || /^(楔子|序章|前言|第0話|第０話)/.test(p.data.title || '')
  || /(楔子[、，,]|・序章)/.test(p.data.title || ''); // 不含「序幕」：如《選舉的序幕》是正篇話名
// 子篇章序：罪衍第四篇的楔子只該排該篇第一，不可跳到整冊最前，故先比子篇章 rank
const subRankList: { series: string; sub: any; rank: number }[] = [];
for (const [series, vgs] of Object.entries(volumeGroups)) {
  let i = 100;
  for (const vg of vgs) for (const it of vg.items) for (const sub of it.subs)
    subRankList.push({ series, sub, rank: i++ });
}
const postRankCache = new WeakMap<object, number>();
const postRank = (p: any): number => {
  let v = postRankCache.get(p);
  if (v === undefined) {
    const hit = subRankList.find(x => x.series === p.data.series && subMatch(x.sub, p));
    v = hit ? hit.rank : (volumeRank.get(p.data.series + '|' + p.data.volume) ?? 999);
    postRankCache.set(p, v);
  }
  return v;
};
export const readingOrder = (a: any, b: any) =>
  postRank(a) - postRank(b) ||
  (isPrologue(a) ? 0 : 1) - (isPrologue(b) ? 0 : 1) ||
  ((a.data.episode ?? 9999) - (b.data.episode ?? 9999)) ||
  a.data.pubDate.valueOf() - b.data.pubDate.valueOf() || a.id.localeCompare(b.id);
// 判別共用分類頁 volumeGroups 劃分（錯也錯得一致），不用 TAG；
// config completedStories/ongoingStories 只補狀態與分類頁沒有的例外（罪詠全算、神代完結、黑街更新中）。
type StoryEntry = { series: string; volume: string; name: string; subs?: any[] };
const regexCache = new Map<string, RegExp>();
const re = (src: string) => { let r = regexCache.get(src); if (!r) { r = new RegExp(src); regexCache.set(src, r); } return r; };
const subMatch = (sub: any, p: any) =>
  (!sub.match || sub.match.includes(p.data.volume)) &&
  (!sub.titlePrefix || p.data.title.startsWith(sub.titlePrefix)) &&
  (!sub.excludeTitlePrefix || !p.data.title.startsWith(sub.excludeTitlePrefix)) &&
  (!sub.excludeTitleRegex || !re(sub.excludeTitleRegex).test(p.data.title)) &&
  (!sub.titleRegex || re(sub.titleRegex).test(p.data.title)) &&
  (sub.match || sub.titlePrefix || sub.titleRegex);
// 分類頁劃分衍生的卡：subCardItems 以子篇章為一卡，其餘 item 整組一卡
const derivedStories: { entry: StoryEntry; status: 'completed' | 'ongoing' }[] = [];
for (const [series, vgs] of Object.entries(volumeGroups)) {
  for (const vg of vgs) for (const it of vg.items) {
    if (subCardItems.includes(it.label)) {
      for (const sub of it.subs) derivedStories.push({
        entry: { series, volume: it.label, name: sub.label, subs: [sub] },
        status: groupCardStatus[sub.label] || groupCardStatus[it.label] || 'completed' });
    } else {
      derivedStories.push({
        entry: { series, volume: it.label, name: it.label, subs: it.subs },
        status: groupCardStatus[it.label] || 'completed' });
    }
  }
}
type StoryHit = { entry: StoryEntry; status: 'completed' | 'ongoing' } | null;
const storyCache = new WeakMap<object, StoryHit>();
const storyOf = (p: any): StoryHit => {
  const hit = storyCache.get(p);
  if (hit !== undefined) return hit;
  const v = computeStoryOf(p);
  storyCache.set(p, v);
  return v;
};
const computeStoryOf = (p: any): StoryHit => {
  if (p.data.pinned || !p.data.series || !p.data.volume) return null;
  if (catParts(p.data.category)[0] !== '小說') return null;
  const match = (c: any) => c.series === p.data.series && c.volume === p.data.volume
    && (!c.titlePrefix || p.data.title.startsWith(c.titlePrefix))
    && (!c.titleNotPrefix || !p.data.title.startsWith(c.titleNotPrefix));
  const c = completedStories.find(match);
  if (c) return { entry: c as StoryEntry, status: 'completed' as const };
  const o = ongoingStories.find(match);
  if (o) return { entry: o as StoryEntry, status: 'ongoing' as const };
  return derivedStories.find(d => d.entry.series === p.data.series
    && d.entry.subs!.some(sub => subMatch(sub, p))) || null;
};
const groupCache = new WeakMap<any[], { all: any[]; units: UpdateUnit[] }>();
export function groupUpdates(sorted: any[], all: any[] = sorted): UpdateUnit[] {
  const cached = groupCache.get(sorted);
  if (cached && cached.all === all) return cached.units;
  // 一趟先把每篇歸到故事卡（舊版每張卡 all.filter 重跑 storyOf，O(卡數×篇數)/頁）
  const byEntry = new Map<StoryEntry, any[]>();
  for (const x of all) {
    const st = storyOf(x);
    if (!st) continue;
    const arr = byEntry.get(st.entry);
    if (arr) arr.push(x); else byEntry.set(st.entry, [x]);
  }
  for (const arr of byEntry.values()) arr.sort(readingOrder);
  const units: UpdateUnit[] = [];
  const emitted = new Set<StoryEntry>();
  for (const p of sorted) {
    const st = storyOf(p);
    if (!st) { units.push({ kind: 'single', post: p }); continue; }
    const c = st.entry;
    if (emitted.has(c)) continue;
    emitted.add(c);
    const posts = byEntry.get(c) || [p];
    const latest = [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || b.data.episode - a.data.episode)[0];
    units.push({ kind: 'group', series: c.series, volume: c.volume, name: c.name, status: st.status,
      date: latest.data.pubDate, posts, firstPost: posts[0], latestPost: latest });
  }
  groupCache.set(sorted, { all, units });
  return units;
}

// ---- 相關文章（文章頁每頁全站掃描改索引＋快取）----
const relatedCache = new WeakMap<any[], Map<string, any[]>>();
export function relatedPosts(post: any, all: any[]): any[] {
  let m = relatedCache.get(all);
  if (!m) { m = new Map(); relatedCache.set(all, m); }
  let v = m.get(post.id);
  if (v) return v;
  const myTags = new Set(post.data.tags);
  const top = catParts(post.data.category)[0];
  v = all
    .filter(p => p.id !== post.id)
    .map(p => {
      const sharedTags = p.data.tags.filter((t: string) => myTags.has(t)).length;
      const sameCat = p.data.category === post.data.category ? 2
        : catParts(p.data.category)[0] === top ? 1 : 0;
      return { p, score: sharedTags * 2 + sameCat };
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, 3).map(r => r.p);
  m.set(post.id, v);
  return v;
}
