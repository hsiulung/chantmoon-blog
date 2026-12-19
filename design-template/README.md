# chantmoon 共用設計模板 v1

抽自「琉的大圖書館」blog（https://blog.chantmoon.loc.cc/）現行設計的共用 CSS：
珍珠白＋深藍綠＋金色、Noto Serif TC 為主、深淺色雙主題。給森千琉其他站台（主站、工具站、遊戲站等）共用同一套視覺語言，改一處、處處同步。

- 模板檔：[`chantmoon-design.css`](./chantmoon-design.css)（單檔、無框架依賴，元件 class 一律 `cm-` 前綴）
- 版本：`design-template-v1`（GitHub Release 同名 tag）

## 快速使用

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@500;700&family=Noto+Serif+TC:wght@400;500;600;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="chantmoon-design.css">
<body class="cm-body">
  <header class="cm-header"><div class="cm-header-bar">…</div></header>
  <main class="cm-main">…</main>
  <footer class="cm-footer"><div class="cm-foot-line">© 森千琉</div></footer>
</body>
```

## Design tokens（CSS 變數）

| 變數 | 淺色 | 深色 | 用途 |
|---|---|---|---|
| `--cm-bg` | `#f7f8f2` | `#141f1b` | 頁面底（珍珠白／深藍綠黑） |
| `--cm-panel` | `#fdfef9` | `#1b2923` | 卡片底 |
| `--cm-ink` | `#29483f` | `#e8eee4` | 主文字 |
| `--cm-ink-soft` | `#3d5c51` | `#c4d2c2` | 次文字 |
| `--cm-muted` | `#5f7263` | `#b3c6b8` | 弱化文字（對比已校正） |
| `--cm-gold` | `#b69a5c` | 同左 | 金：邊框／裝飾 |
| `--cm-gold-text` | `#7a5c1e` | `#e3c98f` | 金色文字（可讀版） |
| `--cm-gold-soft` | `#e8dcc0` | `#4a3f28` | 淡金分隔線 |
| `--cm-teal` | `#2f6655` | `#8fd0ba` | 連結 |
| `--cm-border` | `#dce4d4` | `#2c4038` | 邊框 |
| `--cm-font-serif` | Noto Serif TC | — | 內文／標題 |
| `--cm-font-sans` | Noto Sans TC | — | 小字標籤（英文副標等） |
| `--cm-max` / `--cm-radius` | `1060px` / `16px` | — | 版寬／圓角 |

站台要微調時只覆寫變數，不要改元件規則：

```css
:root{ --cm-max:1200px; }
```

## 深淺色

- `<html data-theme="dark">` 深色、`<html data-theme="light">` 淺色；都不設時跟隨系統 `prefers-color-scheme`。
- 三段切換（自動／淺／深）範例：

```js
const modes = ['auto','light','dark'];
function applyTheme(m){
  const dark = m==='dark' || (m==='auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  localStorage.setItem('theme', m);
}
```

## 元件清單

- **Header**：`.cm-header` / `.cm-header-bar` / `.cm-brand`（月亮標＋站名＋英文副標）
- **選單（小圖＋簡短文字）**：`.cm-nav` 連結與 `.cm-nav-btn` 內放 `.cm-nav-icon`（15px 線條 SVG）＋短文字
- **下拉選單**：`.cm-menu` 包 `.cm-nav-btn`＋`.cm-drop`（`.cm-drop-item`）；桌面 hover 產生、移開以 transition＋delay 緩慢淡出（約 0.4s 後開始、0.45s 淡完）；手機點擊時給 `.cm-menu` 加 `.cm-open` 開關：

```js
btn.onclick = () => {
  if (matchMedia('(hover: none)').matches || innerWidth <= 760)
    menu.classList.toggle('cm-open');
};
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.classList.remove('cm-open'); });
```

- **按鈕**：`.cm-btn-gold`（金漸層主按鈕）、`.cm-btn-ghost`（金邊）、`.cm-ctl-btn`（圓形控制鈕）
- **Tag／徽章**：`.cm-tag`（緞帶小菱形）、`.cm-pin-badge`、`.cm-count`
- **卡片**：`.cm-card`、`.cm-post`（左金線＋hover 上浮）、`.cm-side-card`＋`.cm-side-title`
- **作者卡社群圖示**：`.cm-author-icons a`（圓鈕＋`data-label` tooltip；深色已提亮對比）
- **文章與 TOC**：`.cm-article`、`.cm-toc`（左金線窄欄、桌機 sticky 浮右）；收合鈕 `.cm-toc-toggle`，收合狀態掛 `<html data-toc="collapsed">`，內文自動變寬；用 localStorage 記住：

```js
// 載入時（放 head 避免閃爍）
document.documentElement.dataset.toc =
  localStorage.getItem('tocCollapsed') === '1' ? 'collapsed' : 'open';
// 按鈕點擊
toggle.onclick = () => {
  const c = document.documentElement.dataset.toc !== 'collapsed';
  document.documentElement.dataset.toc = c ? 'collapsed' : 'open';
  localStorage.setItem('tocCollapsed', c ? '1' : '0');
};
```

- **Callout**：`.cm-callout-info/success/warning/danger`
- **Hero 分隔線**：`.cm-hero-rule`（金線＋中央圓點）
- **Footer**：`.cm-footer`＋`.cm-foot-line`（極簡一行，連結以「·」分隔）

## 約定

- 外連不用斜箭頭符號，改乾淨按鈕文字或小 icon。
- 金色只作邊框／裝飾；金色文字一律用 `--cm-gold-text`（對比校正版），不要直接用 `--cm-gold` 當小字顏色。
- 改模板先在 blog 驗證（深淺色＋手機），再升版號發新 Release；各站引用時註明版本。
