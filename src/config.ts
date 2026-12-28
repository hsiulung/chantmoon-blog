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

// ---- 導覽列：作品展開選單＋RSS（找文章走右上角放大鏡篩選面板）----
// icon：book 書 / game 遊戲 / tool 工具 / rss 訂閱（頁首小圖＋簡短文字，比照主站）
export const worksMenu = [
  { label: '系列目錄', href: '/posts/series-index/', disabled: false, icon: 'book' },
  { label: '遊戲作品', href: '', disabled: true, icon: 'game' },
  { label: '實用工具', href: 'https://tools.chantmoon.loc.cc/', disabled: false, icon: 'tool' },
];
export const nav = [
  { label: '個人網站', href: 'https://chantmoon.loc.cc/', icon: 'home' }, // 直接留在導覽列（房子 icon）
  { label: '與我聯絡', href: 'https://chantmoon.loc.cc/about/', icon: 'mail' },
  { label: 'RSS', href: '/rss.xml', icon: 'rss' },
];
// footer 管理入口（GitHub repo＋Waline 後台全放 footer，作者卡不放管理）
export const footerAdminLinks = [
  { label: 'GitHub 管理', href: 'https://github.com/hsiulung/chantmoon-blog' },
  { label: 'Waline 後台', href: 'https://chantmoon-blog-waline.vercel.app/ui' },
];

export const recommendedSeries = ['藍月', '南都冒險譚', '獻給人偶的安魂曲']; // 右欄推薦系列 TAB（只放這 3 個，完整清單在系列目錄）
// 已寫完的故事（2026-12-24 琉定判準）：最新文章用篇章整冊一卡呈現；不在名單的＝連載中，逐篇顯示。
// name=卡片顯示名；titlePrefix 只收標題以此開頭者、titleNotPrefix 排除標題以此開頭者（同冊拆子篇章用）。
export const completedStories: { series: string; volume: string; name: string; titlePrefix?: string; titleNotPrefix?: string }[] = [
  { series: '藍月', volume: '罪詠 × 罪衍', name: '罪詠', titleNotPrefix: '罪衍' }, // 全算含犬與貓/外傳・罪衍（琉定）
  { series: '藍月', volume: '神代的終焉', name: '神代的終焉' }, // 琉定已完結
  // 本傳各冊（琉 2026-12-24 定：本傳也縮完結卡；黑街維持更新中在 ongoingStories）
  ...['塔內的王子', '黑森林的死神', '墮落的聖女', '水沒都市', '混沌之子', '不滅的龍', '水都的亡靈',
    '聖女的回歸', '掌心裡的暖陽', '黎明的號角', '遲暮的獅子', '奧羅拉的晨曦', '深淵的凝視',
    '群魔的盛宴', '霧都的紅色惡靈', '滄雨的魔王陛下'].map(v => ({ series: '藍月', volume: v, name: v })),
  ...['遺失的聖劍', '親愛的瑟爾芬陛下', '安息之森的魔女閣下', '親愛的魔女小姐']
    .map(v => ({ series: '南都冒險譚', volume: v, name: v })),
  // 子篇章（罪衍各篇/南都外傳/女武神/Pure Snow/風之華等）由下方 volumeGroups 分類頁劃分自動衍生，不在此重列。
  // 漏網全縮（琉 2026-12-24 核准）：費南三冊＋後傳、安魂曲本傳6冊、坎提本傳3冊、早期作品其餘多話組
  ...['海利王宮與毒茶篇', '五十四日守城與帝國玫瑰軍團篇', '返國政變與女王加冕篇', '後傳・費南伊連的女王陛下']
    .map(v => ({ series: '費南伊連的新娘', volume: v, name: v.replace(/^後傳・/, '') })),
  ...['人偶王子與夏之公主', '獻給您的鎮魂歌', '只為你盛開的人造花', '其名為神之劍', '最後的聖者', '聖者的漫步']
    .map(v => ({ series: '獻給人偶的安魂曲', volume: v, name: v })),
  ...['Cageling 籠中鳥', '雪櫻 Out of Cage', 'Canary 金絲雀']
    .map(v => ({ series: '坎提西諾爾', volume: v, name: v })),
  ...['雙界', '水色夢幻城', '跳舞娃娃', '那米諾斯．戀章', '筆記本與原子筆', 'The Alice Twins', '公主的墓碑']
    .map(v => ({ series: '早期作品', volume: v, name: v })),
  { series: '冥王的契約渡鴉', volume: '現世契約與安農冥界篇', name: '現世契約與安農冥界篇' }, // 琉 2026-12-24 定分組卡（volumeGroups 無此系列，靠名單）
];

// 連載中（琉定：一冊/一子篇章一卡標「更新中」，config 手動標，不用 TAG）。
// 判不準的列註解候選，琉增刪：後傳・龍的溫柔捕獵法(10話)、風之華(18話)、冥王的契約渡鴉(43話)、
// 獻給人偶的安魂曲 番外與設定短篇(13話)、後傳・常悠的龍妃大人系列(草稿1話)。
export const ongoingStories: { series: string; volume: string; name: string; titlePrefix?: string; titleNotPrefix?: string }[] = [
  { series: '南都冒險譚', volume: '黑街二部曲', name: '黑街二部曲' }, // 2026-12-24 琉改 draft（還在寫），寫完取消 draft 即以更新中卡出現
  // 早期作品「-坑」=未完，標更新中（琉 2026-12-24 漏網全縮，判不準者在此）
  ...['黑闇的賢者-坑', '天翼‧第一部-坑', '那米諾斯．歌章-坑', '人類牧場-坑', '死神骨罌-坑']
    .map(v => ({ series: '早期作品', volume: v, name: v.replace(/-坑$/, '') })),
];
// volumeGroups（分類頁劃分）衍生卡的狀態：未列者預設完結；後傳依琉 2026-12-24 裁決標。
export const groupCardStatus: Record<string, 'completed' | 'ongoing'> = {
  '魔王陛下想要退休': 'ongoing', '神之子與魔女': 'ongoing',
};
// 這些 item 以 sub（子篇章）為一卡（罪衍一二三四篇依序、南都外傳各短篇）；其餘 item 整組一卡（如後傳4篇）。
export const subCardItems = ['罪詠 × 罪衍', '南都冒險譚外傳'];
// 短篇睡前讀物（右欄 tab）：可獨立閱讀、一小時內看完；titlePrefix 判別同篇各話，分鐘自動算。琉可增刪。
export const bedtimeStories: { name: string; series: string; titlePrefix: string }[] = [
  { name: '犬與貓', series: '藍月', titlePrefix: '犬與貓' },
  { name: '罪衍・第二篇 引誘', series: '藍月', titlePrefix: '罪衍，第二篇' },
  { name: '騎士團長的勳章', series: '藍月', titlePrefix: '後傳・騎士團長' },
  { name: '聖女大人的煩惱', series: '藍月', titlePrefix: '後傳・聖女' },
  { name: '我們的英雄王', series: '南都冒險譚', titlePrefix: '[外傳02]' },
  { name: '神之子的戀愛學分', series: '藍月', titlePrefix: '後傳・神之子的戀愛' },
  { name: '魔王陛下的休息日', series: '藍月', titlePrefix: '後傳・魔王陛下的休息日' },
  { name: '消失的那三日', series: '南都冒險譚', titlePrefix: '[外傳03]' },
  { name: '賽西亞的長夜', series: '南都冒險譚', titlePrefix: '[外傳05]' },
  { name: '魔女閣下的安眠藥方', series: '南都冒險譚', titlePrefix: '[外傳01]' },
];
// 分類 icon（琉 2026-12-24 Gemini 產圖，public/covers/cat-*.webp）：卡片縮圖 heroImage > 分類icon > Default
export const categoryIcons: Record<string, string> = {
  '藍月': '/covers/cat-lanyue.webp', '藍月外傳': '/covers/cat-gaiden.webp', '藍月後傳': '/covers/cat-sequel.webp',
  '罪詠': '/covers/cat-zuiyong.webp', '南都冒險譚': '/covers/cat-nandu.webp', '南都外傳': '/covers/cat-nandu-gaiden.webp',
  '獻給人偶的安魂曲': '/covers/cat-requiem.webp', '坎提西諾爾': '/covers/cat-kanti.webp',
  '費南伊連的新娘': '/covers/cat-feinan.webp', '冥王的契約渡鴉': '/covers/cat-meiowang.webp',
  '二次創作': '/covers/cat-fanfic.webp', '早期作品': '/covers/cat-early.webp',
  '技術': '/covers/cat-tech.webp', '生活': '/covers/cat-life.webp', '公告': '/covers/cat-announce.webp',
  '睡前': '/covers/cat-bedtime.webp', 'Default': '/covers/cat-default.webp',
};
export const showAuthorCard = false; // 作者卡 on/off：true 顯示、false 隱藏（設計保留，改 true 即回復）
// 作者卡社群連結（hover 顯示文字）：填 href 就自動套圖示，留空不顯示。
// 可用 icon：threads / plurk / instagram / facebook / github / rss / mail
export const authorLinks = [
  { label: 'Threads', href: 'https://www.threads.net/@chant_moon', icon: 'threads' },
  { label: 'Plurk', href: '', icon: 'plurk' },
  { label: 'Instagram', href: '', icon: 'instagram' },
  { label: 'Facebook', href: '', icon: 'facebook' },
  { label: 'GitHub', href: 'https://github.com/hsiulung', icon: 'github' },
  { label: 'RSS', href: '/rss.xml', icon: 'rss' },
  { label: '信箱', href: 'mailto:chantmoon@gmail.com', icon: 'mail' },
];

// ---- Hero 排版：full / compact / split（左標題右搜尋）----
export const heroStyle: 'none' | 'full' | 'compact' | 'split' = 'none'; // none=不顯示 Hero 標題區

// ---- 分類：順序與各分類排序（sort: desc 新到舊 / asc 舊到新）----
export const categories = {
  order: ['公告', '小說', '技術', '投資筆記', 'AI研究', '日誌', '生活日誌'],
  sort: { '小說': 'asc' } as Record<string, 'asc' | 'desc'>,
  novelSeries: {
    '藍月': { cover: 'https://chantmoon.loc.cc/atlas/assets/covers/cover-bluemoon.svg', eyebrow: 'MOON SAGA', title: '藍月傳說', status: '完結・約 200 萬字以上', quote: '「混有神魔血統，高塔中的「幽靈王子」，在十五歲生日前夕遇見了與自己容貌如出一轍的「聖王」。」', intro: '長篇西方奇幻。主線為「幽靈王子」亞德從聖都高塔踏入五界風暴的成長軌跡（BG），外傳與後傳涵蓋 BG、BL、GL 多元路線，全系列本傳完結。', chips: ['奇幻','冒險','宮廷權謀','含 R18','BG','成長','慢熱','完結'], wiki: 'https://chantmoon.loc.cc/shelf/#s=bluemoon', lengthTag: '長篇', badge: '完結', ebook: '', links: [] as { label: string; href: string }[] },
    '南都冒險譚': { cover: 'https://chantmoon.loc.cc/atlas/assets/covers/cover-nandu.svg', eyebrow: 'TALES OF SOUTHHEAVEN', title: '南都冒險譚', status: '本傳完結・外傳撰寫中・約 50–60 萬字', quote: '「在這座被稱為地獄的南都，黑街幼鼠成為女帝養子踏上副王之爭，菜鳥冒險者撿到貌似殺神精靈的黏液搭檔！」', intro: '出身黑街的少年曼德爾刺殺女帝失敗反被賜姓收為養子，在鋼鐵城堡南都捲入副王之爭；公會另一端，菜鳥冒險者克洛托撿到會溝通、做家事、還能將盜賊釘上牆的黏液魔物。', chips: ['冒險','死對頭','青梅竹馬','奇幻職人','完結','外傳撰寫中'], wiki: 'https://chantmoon.loc.cc/shelf/#s=nandu', lengthTag: '中長篇', badge: '完結', ebook: '', links: [] as { label: string; href: string }[] },
    '獻給人偶的安魂曲': { cover: 'https://chantmoon.loc.cc/atlas/assets/covers/cover-requiem.svg', eyebrow: 'REQUIEM FOR THE MARIONETTES', title: '獻給人偶的安魂曲', status: '完結・約 50–60 萬字', quote: '「人偶學院德曼首席畢業的少女，提著舊皮箱敲響怪人「人偶王子」的工房大門。」', intro: '帝都滅亡十年後，實習少女芙妮塔跟隨人偶師「人偶王子」伊羅處理失控人偶委託，在鐘錶齒輪、歌魔法與哥德灰霧間，緩慢靠近百年前帝都滅亡的秘密。', chips: ['乙女向','職人','奇幻','戀愛','完結','慢熱治癒'], wiki: 'https://chantmoon.loc.cc/shelf/', lengthTag: '中長篇', badge: '完結', ebook: '', links: [] as { label: string; href: string }[] },
    '南都': { cover: '', intro: '', links: [] as { label: string; href: string }[] },
    '安魂曲': { cover: '', intro: '', links: [] as { label: string; href: string }[] },
    '冥王的契約渡鴉': { cover: '/covers/cover-raven.svg', eyebrow: "HADES' CONTRACT RAVEN", title: '冥王的契約渡鴉', status: '全一冊完結・約 5–10 萬字', quote: '「苦撐外賣生計的九命少年，為籌救援金簽下每天替冥王煮湯的奇妙契約。」', intro: '融合凱爾特神話幽雪傳說與煙火家常料理的微 BL 療癒單本：九命少年格溫為籌救援金簽下契約，代價是每天為失去白鹿之冠的冥王艾利歐格煮一鍋熱湯。', chips: ['凱爾特神話','微BL','料理治癒','完結','待擴張'], wiki: '', lengthTag: '中篇', badge: '完結', ebook: '', links: [] as { label: string; href: string }[] },
    '二次創作': { cover: 'https://chantmoon.loc.cc/atlas/assets/covers/cover-commission-2020.svg', eyebrow: 'COMMISSIONS & FAN WORKS', title: '二次創作', status: '轉蛋・點文・委託短篇', quote: '「轉蛋、點文與委託，2020–2023。」', intro: '轉蛋、點文與委託短篇，分 2020／2021／2023 三年，含原創委託與二次創作；另收早期二創短篇。二創原作權利歸原作者所有。', chips: ['委託','轉蛋','點文','二創','短篇'], wiki: '', lengthTag: '委託', badge: '', ebook: '', links: [] as { label: string; href: string }[] },
    '早期作品': { cover: '/covers/cover-early.svg', eyebrow: 'EARLY WORKS', title: '早期作品', status: '2005–2014 獨立短篇與長中篇', quote: '「早期作品，保留當年原貌。」', intro: '2005–2014 年間的獨立短篇與長中篇：Alias 木偶們的奇遇、盜王、最後的貴族、雙界、那米諾斯、百題挑戰與各式短篇集。部分長篇未完，續寫完結版另標。', chips: ['早期作品','短篇','奇幻','未完坑','續寫完結'], wiki: '', lengthTag: '短篇', badge: '', ebook: '', links: [] as { label: string; href: string }[] },
    '坎提西諾爾': { cover: '/covers/cover-kanti.svg', eyebrow: 'CANTISYNOR', title: '坎提西諾爾', status: '三部曲完結・約 20–30 萬字', quote: '「被背叛踐踏的魔族毒師遇見神族完美繼承人；多年後，家族少女亦戴起責任的面具。」', intro: '《藍月》衍生破籠三部曲：籠中鳥（BL・換攻）、雪櫻 Out of Cage 與 Canary（BG・乙女向），含番外與特典。', chips: ['奇幻','戀愛','BL','BG','完結','換攻','傲嬌女伯爵','破籠自由'], wiki: '', lengthTag: '中長篇', badge: '完結', ebook: '', links: [] as { label: string; href: string }[] },
    '費南伊連的新娘': { cover: '/covers/cover-bride.svg', eyebrow: 'BRIDE OF FENAN ILIEN', title: '費南伊連的新娘', status: '三部曲與後傳完結・約 20–30 萬字', quote: '「一場沒有新郎的政治聯姻婚禮上，遭全國漫不經心相待的新娘卻異常平靜。」', intro: '長篇商業委託：原作與大綱抹茶雪酪、小說撰寫森千琉。從異國王宮試探、五十四日孤城防衛到返國復興加冕。', chips: ['長篇委託','宮廷權謀','戀愛','BG','大女主','完結','原作抹茶雪酪'], wiki: '', lengthTag: '長篇', badge: '完結', ebook: '', links: [] as { label: string; href: string }[] },
  } as Record<string, { cover: string; intro: string; eyebrow?: string; title?: string; status?: string; quote?: string; chips?: string[]; wiki?: string; lengthTag?: string; badge?: string; ebook?: string; links: { label: string; href: string }[] }>,
};

// ---- 冊號 Vol：各系列本篇冊序（依話數連續推導），文章 meta 顯示 Vol.N；外篇/簡介不列＝不顯示 Vol，順序在這裡改 ----
export const volumeOrder: Record<string, string[]> = {
  '藍月': ['塔內的王子', '黑森林的死神', '墮落的聖女', '水沒都市', '混沌之子', '不滅的龍', '水都的亡靈', '聖女的回歸', '掌心裡的暖陽', '黎明的號角', '遲暮的獅子', '奧羅拉的晨曦', '深淵的凝視', '群魔的盛宴', '霧都的紅色惡靈', '滄雨的魔王陛下', '神代的終焉'],
  '獻給人偶的安魂曲': ['人偶王子與夏之公主', '獻給您的鎮魂歌', '只為你盛開的人造花', '其名為神之劍', '最後的聖者', '聖者的漫步'],
  '南都冒險譚': ['遺失的聖劍', '親愛的瑟爾芬陛下', '安息之森的魔女閣下', '親愛的魔女小姐', '黑街二部曲'],
  '坎提西諾爾': ['Cageling 籠中鳥', '雪櫻 Out of Cage', 'Canary 金絲雀'],
  '費南伊連的新娘': ['海利王宮與毒茶篇', '五十四日守城與帝國玫瑰軍團篇', '返國政變與女王加冕篇'],
  '冥王的契約渡鴉': ['現世契約與安農冥界篇'],
  '二次創作': ['轉蛋與委託 2020', '轉蛋與委託 2021', '轉蛋與委託 2023'],
};

// ---- 文章編號：前綴＋5 位流水號，縮寫在這裡改 ----
export const articleId = {
  enabled: true,
  digits: 5,
  bySeries: { '藍月': 'LM', '南都': 'ND', '安魂曲': 'AR', '獻給人偶的安魂曲': 'M', '南都冒險譚': 'S', '坎提西諾爾': 'K', '費南伊連的新娘': 'F', '冥王的契約渡鴉': 'R', '二次創作': 'FC', '早期作品': 'E' } as Record<string, string>,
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

// ---- 文章最底端共用模組列（小說，琉 2026-12-24）：電子書/WIKI 用上方 novelSeries 每系列 ebook/wiki 欄位
export const articleFooter = {
  enabled: true,
  showPlaceholders: true, // 連結未填時顯示低調預留樣式；false=沒填就隱藏該項
  sponsorUrl: '', // 贊助連結佔位，琉之後填
  sponsorLabel: '贊助作者',
  ebookLabel: '電子書',
  wikiLabel: 'WIKI',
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

// ---- 收費故事（琉 2026-12-28 定 unlisted＋密碼）----
// 規則正本 src/paid-rules.json：每篇開頭 freeEpisodes 話試閱公開，其餘 unlisted＋密碼加密，
// 試閱末引導 Penana。改規則後跑 node scripts/apply-paid.mjs 同步 unlisted 再 build。
// 密碼不寫在這裡：build 環境變數 PAID_CONTENT_PASSWORD（CI secret／私人 repo），
// 未設時用佔位密碼（僅本地預覽，公開部署前務必設 secret，否則等於沒鎖）。
// 警告：來源 repo 公開時 md 原文看得到，加密只保護部署頁面；根治＝私人來源 repo。
export const paidContent = {
  enabled: true,
  placeholderPassword: 'chantmoon-preview', // 佔位，琉定正式密碼後改走 secret，勿用此值上線
};

// ---- 留言（Waline 自架 Vercel＋Neon，免登入）----
export const waline = { enabled: true, serverURL: 'https://chantmoon-blog-waline.vercel.app' };
export const cusdis = { enabled: false, host: 'https://cusdis.com', appId: '', theme: 'auto' };

// ---- 標籤母子階層：標籤寫「母/子」（角色/CP 歸系列之下，如 藍月/角色/龍、藍月/CP/…）；
// 點母標籤含全部子標籤；標籤雲預設全收合只顯示母，點開展開子。
// 系列/冊名自動產生（藍月/塔內的王子）不用手填；本篇/外篇手填 tag。
// AI 研究是技術的子標籤（技術/AI研究）。新子標籤掛既有母下，在這裡加一行即可擴充順序。----
export const tagHierarchy = {
  autoSeriesVolume: false, // 各冊不顯示在 TAG（琉 2026-12-22 定）
  cloudCollapsed: true, // 標籤雲預設只顯示母標籤
  parents: ['藍月', '獻給人偶的安魂曲', '南都冒險譚', '坎提西諾爾', '費南伊連的新娘', '冥王的契約渡鴉', '二次創作', '早期作品', '委託與二創', '南都', '安魂曲', '主題', '技術', '生活'],
  children: {
    '藍月': ['本篇', '外篇', '後傳', '系列簡介', '角色', 'CP', '主題'],
    '獻給人偶的安魂曲': ['本篇', '外篇', '系列簡介', '角色', 'CP', '主題'],
    '南都冒險譚': ['本篇', '外篇', '系列簡介', '角色', 'CP', '主題'],
    '坎提西諾爾': ['本篇', '外篇', '系列簡介', '角色', 'CP', '主題'],
    '費南伊連的新娘': ['本篇', '後傳', '系列簡介', '角色', 'CP', '主題'],
    '冥王的契約渡鴉': ['本篇', '系列簡介', '角色', 'CP', '主題'],
    '二次創作': ['委託', '外篇', '系列簡介', '主題'],
    '早期作品': ['本篇', '系列簡介', '主題'],
    '委託與二創': ['委託', '二創'],
    '南都': ['本篇', '外篇', '系列簡介', '角色', 'CP', '主題'],
    '安魂曲': ['本篇', '外篇', '系列簡介', '角色', 'CP', '主題'],
    '主題': ['創作感想', '小說雜談', '世界觀', '寫作方法', '公告'],
    '技術': ['部落格', '工具', '網站', '域名', 'AI研究'],
    '生活': ['日誌', '週記', '投資筆記'],
  } as Record<string, string[]>,
};

// ---- 右欄標籤彙總：#主題（*/主題/*）／#CP／#角色（*/角色/* 拆分）----
// CP 組名名單（琉可改）：*/角色/<名> 中屬於 CP 的組名歸 #CP，其餘角色名歸 #角色；
// 未來手填 */CP/<名> 也自動歸 #CP。黑森林先歸角色。
export const cpTagNames = ['魔王組', '花組', '冰火組', '龍組', '公主騎士', '聖者魔女', '雙子'];

// ---- 六大系列顯示名與圖示（分類列/系列卡用，琉可直接改圖示）----
export const seriesIcons: Record<string, string> = {
  '藍月': '☾', '藍月傳說': '☾', '南都冒險譚': '⚔', '獻給人偶的安魂曲': '♪',
  '冥王的契約渡鴉': '🪶', '坎提西諾爾': '🌸', '費南伊連的新娘': '🌹', '二次創作': '🎨', '早期作品': '📚',
};
// 八系列統一風格 SVG icon（24 viewBox 線條，琉可直接改 path）
export const seriesIconSvg: Record<string, string> = {
  '藍月': '<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/><path d="M17.5 3.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/>',
  '藍月傳說': '<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/><path d="M17.5 3.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z"/>',
  '南都冒險譚': '<path d="M4 4l11 11M20 4L9 15"/><path d="M4 4v4M4 4h4M20 4v4M20 4h-4"/><path d="M13.5 13.5L20 20M10.5 13.5L4 20"/><path d="M15.5 15.5l3-3M8.5 15.5l-3-3"/>',
  '獻給人偶的安魂曲': '<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
  '坎提西諾爾': '<path d="M12 3c1.8 2.2 1.8 5 0 7-1.8-2-1.8-4.8 0-7z"/><path d="M20 8c-2.8.4-4.8 2.2-5.2 5 2.6-.2 4.6-2 5.2-5z"/><path d="M4 8c2.8.4 4.8 2.2 5.2 5C6.6 12.8 4.6 11 4 8z"/><path d="M7 20c1-2.6 2.8-4.2 5-4.6 2.2.4 4 2 5 4.6-3.2 1-6.8 1-10 0z"/><circle cx="12" cy="13.5" r="1.4"/>',
  '費南伊連的新娘': '<circle cx="12" cy="9" r="4.5"/><path d="M12 5.5c1.6 1 1.6 3.4 0 4.4-1.6-1-1.6-3.4 0-4.4z"/><path d="M12 13.5V21"/><path d="M12 17c-2.4.2-4-1-4.8-3.2C9.6 13.6 11.4 14.8 12 17z"/><path d="M12 19c2.4.2 4-1 4.8-3.2C14.4 15.6 12.6 16.8 12 19z"/>',
  '冥王的契約渡鴉': '<path d="M20 4c-6 .5-11 4-13.5 10L4 20l1.5-2.5C11 15 17 11 20 4z"/><path d="M20 4c.3 6-2.5 11.5-8 14.5"/><path d="M6.5 17.5L16 8"/>',
  '二次創作': '<path d="M12 3l4.5 9L12 21l-4.5-9z"/><circle cx="12" cy="12" r="1.6"/><path d="M7.5 12H3M21 12h-4.5"/>',
  '早期作品': '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M8 8h8M8 11.5h5"/>',
};
export const seriesBadge: Record<string, { label: string; color: string }> = {
  '藍月': { label: '藍月', color: '#274b73' }, '南都冒險譚': { label: '南都', color: '#1f5c50' },
  '獻給人偶的安魂曲': { label: '安魂曲', color: '#6e2f4f' }, '冥王的契約渡鴉': { label: '冥王', color: '#334155' },
  '坎提西諾爾': { label: '坎提西諾爾', color: '#5b4a7a' }, '費南伊連的新娘': { label: '費南伊連', color: '#7a2e35' },
  '二次創作': { label: '二創', color: '#8a5a2b' }, '早期作品': { label: '早期', color: '#5c6650' },
};
export const seriesDisplay: Record<string, string> = {
  '藍月': '藍月傳說', '南都冒險譚': '南都冒險譚', '獻給人偶的安魂曲': '獻給人偶的安魂曲',
  '冥王的契約渡鴉': '冥王的契約渡鴉', '坎提西諾爾': '坎提西諾爾', '費南伊連的新娘': '費南伊連的新娘', '二次創作': '二次創作', '早期作品': '早期作品',
};
// 分篇冊號覆寫（琉 2026-12-24：南都 Vol.03 安息之森拆上/下，後續順移）：volume 名 -> 顯示冊號
export const volumeLabelOverrides: Record<string, string> = {
  '安息之森的魔女閣下': 'Vol.03 上', '親愛的魔女小姐': 'Vol.03 下', '黑街二部曲': 'Vol.04',
};

// ---- 子篇章群組：冊/篇名第一層下再分子篇章（琉 2026-12-22 定）----
// match：volume 名清單；titlePrefix：標題開頭（同 volume 拆子篇用）；excludeTitlePrefix：排除標題開頭
// cp：CP 備註（琉可填，如 cp: '亞德 × 龍'，顯示小字；留空不顯示）
export const volumeGroups: Record<string, { group: string; items: { label: string; badges?: string[]; cp?: string; subs: { label: string; cp?: string; match?: string[]; titlePrefix?: string; excludeTitlePrefix?: string; excludeTitleRegex?: string; titleRegex?: string }[] }[] }[]> = {
  '藍月': [{ group: '外傳', items: [
    { label: '罪詠 × 罪衍', badges: ['BL'], subs: [
      { label: '罪詠', match: ['罪詠 × 罪衍'], titleRegex: '^(零|一|二|三|四|五|六|七)、' },
      { label: '罪衍・第一篇 片刻休息', titlePrefix: '罪衍，第一篇' },
      { label: '罪衍・第二篇 引誘', titlePrefix: '罪衍，第二篇' },
      { label: '罪衍・第三篇 深淵的凝視', titlePrefix: '罪衍，第三篇' },
      { label: '罪衍・第四篇 帝國之花的餘香', titlePrefix: '罪衍，第四篇' },
      { label: '罪衍・永夜的華爾滋', titlePrefix: '罪衍．永夜的華爾滋' },
      { label: '罪衍・悠久之暗', titlePrefix: '罪衍．悠久之暗' },
      { label: '犬與貓', titlePrefix: '犬與貓' } ] },
    { label: '風之華', subs: [{ label: '風之華', match: ['風之華'] }] },
    { label: '女武神的黑玫瑰', subs: [
      { label: '女武神', titlePrefix: '女武神，' },
      { label: '黑玫瑰．夢魘', titlePrefix: '黑玫瑰．夢魘' },
      { label: '黑玫瑰．年少', titlePrefix: '黑玫瑰．年少' },
      { label: '黑玫瑰．在晨曦中等待', titlePrefix: '黑玫瑰．在晨曦中等待' } ] },
    { label: '初雪消融之夏', cp: '', subs: [
      { label: 'Pure Snow', titlePrefix: 'PureSnow．', excludeTitleRegex: 'PureSnow．(神代の物語|夢的安魂曲|The Master of Fire)' },
      { label: '神代の物語', titlePrefix: 'PureSnow．神代の物語' },
      { label: '夢的安魂曲', titlePrefix: 'PureSnow．夢的安魂曲' },
      { label: 'The Master of Fire', titlePrefix: 'PureSnow．The Master of Fire' },
      { label: '初雪', titlePrefix: '初雪．' } ] },
  ] }, { group: '後傳', items: [
    { label: '異端精靈與無名龍王', badges: ['GL'], cp: '', subs: [
      { label: '異端精靈與無名龍王', match: ['後傳・異端精靈與無名龍王'], excludeTitlePrefix: '後傳・此愛異端' },
      { label: '此愛異端', titlePrefix: '後傳・此愛異端' } ] },
    { label: '常悠的龍妃大人', subs: [
      { label: '常悠的龍妃大人', match: ['後傳・常悠的龍妃大人', '後傳・常悠的龍妃大人系列'] },
      { label: '常悠龍妃的睡眠', match: ['後傳・常悠龍妃的睡眠'] },
      { label: '龍的溫柔捕獵法', match: ['後傳・龍的溫柔捕獵法'] } ] },
    { label: '魔王陛下想要退休', subs: [
      { label: '魔王陛下的休息日', match: ['後傳・魔王陛下的休息日'] },
      { label: '聖女大人的煩惱', match: ['後傳・聖女大人的煩惱'] },
      { label: '騎士團長的勳章', match: ['後傳・騎士團長的勳章'] } ] },
    { label: '神之子與魔女', subs: [
      { label: '神之子的戀愛學分', titlePrefix: '後傳・神之子的戀愛學分' },
      { label: '神之子來自深淵', titlePrefix: '後傳・神之子來自深淵' } ] },
    { label: '貓的迷途', badges: ['BL'], subs: [
      { label: '貓的迷途', match: ['後傳・貓的迷途'] } ] },
  ] }],
  '南都冒險譚': [{ group: '外傳', items: [
    { label: '南都冒險譚外傳', subs: [
      { label: '魔女閣下的安眠藥方', titleRegex: '^\\[外傳01\\]' },
      { label: '我們的英雄王', titleRegex: '^\\[外傳02\\]' },
      { label: '消失的那三日', titleRegex: '^\\[外傳03\\]' },
      { label: '影之精靈王：諾姆．萊茵斯外傳', titleRegex: '^\\[外傳04\\]' },
      { label: '賽西亞的長夜', titleRegex: '^\\[外傳05\\]' } ] },
  ] }],
  '獻給人偶的安魂曲': [{ group: '外傳', items: [
    { label: '番外與設定短篇', subs: [{ label: '番外與設定短篇', match: ['番外與設定短篇'] }] },
  ] }],
  '坎提西諾爾': [{ group: '外傳', items: [
    { label: '前傳與番外', subs: [
      { label: '莎洛美的贈禮', titlePrefix: '莎洛美的贈禮' },
      { label: 'Canary SP', titlePrefix: 'Canary SP．' },
      { label: '深い森・豆腐', titlePrefix: '深い森・豆腐' } ] },
  ] }],
  '二次創作': [{ group: '委託', items: [
    { label: '2020委託', subs: [{ label: '2020委託', match: ['轉蛋與委託 2020'] }] },
    { label: '2021委託', subs: [{ label: '2021委託', match: ['轉蛋與委託 2021'] }] },
    { label: '2023委託', subs: [{ label: '2023委託', match: ['轉蛋與委託 2023'] }] },
    { label: '二創短篇', subs: [{ label: '二創短篇', match: ['二創短篇'] }] },
  ] }],
  '早期作品': [{ group: '外傳', items: [
    { label: 'Alias 木偶們的奇遇', subs: [
      { label: 'Alias《一》木偶們的奇遇(1)', match: ['Alias《一》木偶們的奇遇(1)'] },
      { label: 'Alias《一》木偶們的奇遇(2)', match: ['Alias《一》木偶們的奇遇(2)'] },
      { label: 'Alias《一》木偶們的奇遇(3)', match: ['Alias《一》木偶們的奇遇(3)'] },
      { label: 'Alias《二》伊卡路斯之翼(1)', match: ['Alias《二》伊卡路斯之翼(1)'] },
      { label: 'Alias《二》伊卡路斯之翼(2)', match: ['Alias《二》伊卡路斯之翼(2)'] },
      { label: 'Alias《二》伊卡路斯之翼(3)', match: ['Alias《二》伊卡路斯之翼(3)'] },
      { label: 'Alias《三》雙胞胎', match: ['Alias《三》雙胞胎'] },
      { label: 'Alias《四》雙生之翼——續寫完結篇', match: ['Alias《四》雙生之翼——續寫完結篇'] } ] },
    { label: '盜王', subs: [
      { label: '盜王（1）', match: ['盜王（1）'] }, { label: '盜王（2）', match: ['盜王（2）'] },
      { label: '盜王（3）', match: ['盜王（3）'] }, { label: '盜王（4）', match: ['盜王（4）'] },
      { label: '盜王（5）', match: ['盜王（5）'] }, { label: '盜王（6）', match: ['盜王（6）'] },
      { label: '盜王（終篇）', match: ['盜王（終篇）'] } ] },
    { label: '最後的貴族', badges: ['BL'], subs: [
      { label: '最後的貴族(1)', match: ['最後的貴族(1) -坑'] },
      { label: '最後的貴族(2)', match: ['最後的貴族(2) -坑'] },
      { label: '最後的貴族(3)', match: ['最後的貴族(3) -坑'] },
      { label: '最後的貴族（四）——續寫完結篇', match: ['最後的貴族（四）——續寫完結篇'] } ] },
    { label: '100題挑戰', subs: [
      { label: '100題挑戰1', match: ['100題挑戰1'] }, { label: '100題挑戰2', match: ['100題挑戰2'] },
      { label: '100題挑戰3', match: ['100題挑戰3'] }, { label: '100題挑戰4', match: ['100題挑戰4'] },
      { label: '100題挑戰5', match: ['100題挑戰5'] } ] },
  ] }]
};
