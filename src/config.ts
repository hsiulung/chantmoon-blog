// ============================================================
// 琉的大圖書館 — 唯一設定頁
// 改完這裡的數字／開關，push 後重新部署即生效（約 1 分鐘）。
// 設定位置：私人來源 repo 的 src/config.ts（改 private 後也在這裡改）
// ============================================================

// ---- 站台基本 ----
export const site = {
  title: '琉的大圖書館',
  url: 'https://blog.chantmoon.loc.cc',
  description: '寫小說的人，也寫投資筆記與生活日誌。技術、工具與創作設定筆記。',
};

// ---- 列表 ----
export const list = {
  postsPerPage: 10, // 每頁篇數
  showThumbnail: true, // 列表縮圖（有設 heroImage 才顯示）
  randomPost: true, // 隨機一篇按鈕
};

// ---- 導覽列入口（預留 NAVI / games，之後改網址即可）----
export const nav = [
  { label: '文章', href: '/' },
  { label: '分類', href: '/categories/' },
  { label: '歸檔', href: '/archive/' },
  { label: '標籤', href: '/tags/' },
  { label: 'NAVI', href: 'https://chantmoon.loc.cc/' },
  { label: 'games', href: 'https://game.chantmoon.loc.cc/' },
  { label: '森千琉的書房', href: 'https://chantmoon.loc.cc/' },
  { label: 'RSS', href: '/rss.xml' },
];

// 作者卡 icon 連結（hover 顯示文字）
export const authorLinks = [
  { label: '主站', href: 'https://chantmoon.loc.cc/', icon: 'home' },
  { label: 'HackMD', href: 'https://hackmd.io/@chant-moon', icon: 'note' },
  { label: 'GitHub', href: 'https://github.com/hsiulung', icon: 'github' },
  { label: 'Threads', href: 'https://www.threads.com/@chant_moon', icon: 'threads' },
  { label: 'tools', href: 'https://tools.chantmoon.loc.cc/', icon: 'tool' },
];

// ---- Hero 排版：full / compact / split（左標題右搜尋）----
export const heroStyle: 'full' | 'compact' | 'split' = 'split';

// ---- 分類：順序與各分類排序（sort: desc 新到舊 / asc 舊到新）----
export const categories = {
  order: ['小說', '公告', '技術', '投資筆記', 'AI研究', '日誌', '生活日誌'],
  sort: { '小說': 'asc' } as Record<string, 'asc' | 'desc'>,
  novelSeries: {
    '藍月': { cover: '', intro: '', links: [] as { label: string; href: string }[] },
    '南都': { cover: '', intro: '', links: [] as { label: string; href: string }[] },
    '安魂曲': { cover: '', intro: '', links: [] as { label: string; href: string }[] },
  } as Record<string, { cover: string; intro: string; links: { label: string; href: string }[] }>,
};

// ---- 文章編號：前綴＋5 位流水號，縮寫在這裡改 ----
export const articleId = {
  enabled: true,
  digits: 5,
  bySeries: { '藍月': 'LM', '南都': 'ND', '安魂曲': 'AR' } as Record<string, string>,
  byCategory: { '工具': 'T', '技術': 'T', '日誌': 'D', '生活日誌': 'D' } as Record<string, string>,
  default: 'B',
};

// ---- 文章頁開關 ----
export const article = {
  toc: true,
  readingTime: true,
  progressBar: true,
  lightbox: true,
  spoiler: true,
  footnotePreview: true,
};

// ---- 防護（小說／R18）----
export const protection = {
  novelNoindex: true, // 小說分類防收錄：noindex＋robots＋不進 sitemap/RSS
  novelCategories: ['小說'],
  noCopy: true, // 小說禁止複製：內文禁選取＋攔截 copy/cut（只套小說分類；擋一般讀者，擋不住看原始碼的人）
  fontObfuscation: false, // 字體混淆（骨架已備，產生器未完成，勿開）
  r18Password: false, // R18 全文密碼保護（待私人來源 repo＋secret 後啟用）
  paymentLink: '',
};

// ---- 留言（Waline 自架 Vercel＋Neon，免登入）----
export const waline = { enabled: true, serverURL: 'https://chantmoon-blog-waline.vercel.app' };
export const cusdis = { enabled: false, host: 'https://cusdis.com', appId: '', theme: 'auto' };
