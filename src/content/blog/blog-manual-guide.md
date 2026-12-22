---
title: Blog 手動操作指引
description: chantmoon-blog 手動部署、發文、本機開發與綁域名的簡明步驟。
pubDate: 2026-12-18
tags:
- 技術/blog
- 技術/工具
articleId: T00001
category: 技術/工具
---

相關連結見文末註腳[^repo][^astro][^pages]。另附文字檔版指引[^guide]，可直接下載保存。


## 1. 手動新增部署 workflow（讓 push 自動部署）

1. 開 [repo](https://github.com/hsiulung/chantmoon-blog) → Add file → Create new file
2. 檔名輸入 `.github/workflows/deploy.yml`
3. 貼上以下內容，Commit changes：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

4. repo Settings → Pages → Source 選 GitHub Actions。之後 push main 就自動部署。（workflow 加好之前，Muse 用 gh-pages 分支手動部署，效果一樣。）

## 2. 手動發文

文章放 `src/content/blog/`，一個 .md 一篇。

- GitHub 網頁：進該目錄 → Add file → Create new file → 檔名如 `my-post.md` → 貼內容 → Commit
- 本機：編輯好檔案後 `git add . && git commit -m "新增文章" && git push`

Frontmatter 範例：

```markdown
---
title: "文章標題"
description: "一句簡介"
pubDate: 2026-12-18
tags: ["技術", "工具"]
---
內文寫這裡，markdown 格式。
```

## 3. 本機開發

```bash
git clone https://github.com/hsiulung/chantmoon-blog.git
cd chantmoon-blog
npm install
npm run dev     # 本機預覽 http://localhost:4321
npm run build   # 建置檢查
```

## 4. 綁自訂域名

1. Yunamo DNS 加 CNAME：主機 `blog` → `hsiulung.github.io`
2. repo Settings → Pages → Custom domain 填 `blog.chantmoon.loc.cc` → Save
3. DNS 生效後勾 Enforce HTTPS

更完整的說明見 [Astro 部署文件](https://docs.astro.build/en/guides/deploy/github/)。

## 5. 置頂與提示框（HackMD 式容器）

文章 frontmatter 加 `pinned: true` 就會在首頁置頂並顯示「📌 置頂」徽章：

```markdown
---
title: "文章標題"
pinned: true
---
```

內文可以用 HackMD 式容器寫提示框，支援 `info`、`success`、`warning`、`danger`、`spoiler`，標題可自訂（寫在類型後面）：

```markdown
::: info
這是資訊框。
:::

::: warning 注意
自訂標題這樣寫。
:::
```

實際效果：

::: info
這是 info 資訊框，放補充說明。
:::

::: success
這是 success 成功框，放完成事項。
:::

::: warning 注意
這是 warning 警告框，標題可以自訂。
:::

::: danger
這是 danger 危險框，放不可逆操作提醒。
:::

::: spoiler 劇透慎入
這是 spoiler，點擊才展開，適合放劇透或答案。
:::

## 6. TG 發文

在 Telegram 的 blog 發文討論串貼文，管線自動把內容 commit 進 repo，push 後約 1 分鐘自動部署上線（管線 2026-12-19 接通驗證）。

規則：

- **同標題＝更新舊文**（覆寫同檔、網址不變），不同標題＝新文章。
- `pubDate`／`updatedDate` 免打，自動帶入發文／更新當下日期。
- 分類寫 `category: 大分類/子分類`；小說另填 `series`（系列名）、`episode`（話數）、`volume`（卷名），非小說留空。
- `heroImage` 圖放 `public/images/` 填路徑，沒設留空。
- R18 文章加 `r18: true`，列表顯示徽章、進文先確認滿 18。

範例（貼在討論串即可）：

```markdown
---
title: 文章標題
description: 一句簡介
tags: [技術, 工具]
category: 技術/工具
---

內文寫這裡。
```

## 7. 設定在哪改（config.ts）

所有可調參數集中在 **`src/config.ts`** 一頁（中文註解分區），改完 push、重新部署約 1 分鐘生效。改 private 後，設定在**私人來源 repo 的 `src/config.ts`**，公開部署 repo 不用碰。

可改項目：每頁篇數、nav 入口（NAVI/games）、作者卡連結、heroStyle（full/compact/split）、分類順序與排序、小說系列封面簡介、文章編號前綴對照表（LM/ND/AR/T/D/B）、文章頁開關、防護開關（小說防收錄／字體混淆／R18 密碼／付費連結）、Waline 留言 serverURL。

[^repo]: [chantmoon-blog repo](https://github.com/hsiulung/chantmoon-blog)
[^astro]: [Astro 文件](https://docs.astro.build)
[^pages]: [GitHub Pages 文件](https://docs.github.com/pages)
[^guide]: [文字檔版指引](/files/blog-guide.txt)

## 8. Astro 指引精簡彙整

- **專案結構**：`src/content/blog/*.md` 文章（frontmatter 控制標題/分類/標籤/系列）、`src/config.ts` 唯一設定頁、`src/pages/` 路由、`src/components/` 元件、`public/` 靜態檔（原樣輸出到根目錄）。
- **發文**：新增 md → push main → GitHub Actions 自動 build 部署，約 1–3 分鐘上線；frontmatter 必填 `title`、`description`、`pubDate`、`category`，小說另填 `series`、`episode`、`volume`。
- **本機**：`npm install` 後 `npm run dev` 預覽（localhost:4321）、`npm run build` 產出 `dist/` 檢查錯誤；build 失敗先看終端第一個錯誤，通常是 frontmatter 格式或未閉合標籤。
- **常用改法**：改站名/導覽/系列卡/標籤階層都在 `src/config.ts`；改版面在 `src/layouts/Base.astro`（CSS）與 `src/components/Sidebar.astro`（右欄）。
- **注意**：檔名即網址 slug（英文小寫加連字號）；圖片放 `public/` 用絕對路徑引用（如 `/covers/cover-raven.svg`）；不要直接改 `dist/`。

## 9. Yunamo 域名與 DNS 設定

- **域名**：`chantmoon.loc.cc` 為 Yunamo 免費子域名（平台控制的二級子域名，非自有頂級域名），主站指向 GitHub Pages `hsiulung.github.io`，blog 用子域名 `blog.chantmoon.loc.cc`、工具站 `tools.chantmoon.loc.cc`。
- **DNS 設定（Yunamo 後台手動）**：根域名與各子域名各加一筆 `CNAME` 指向 `hsiulung.github.io`；GitHub repo Settings → Pages → Custom domain 填對應域名，DNS 驗證通過後勾 **Enforce HTTPS** 等憑證核發。
- **注意**：免費子域名有回收風險（宣傳稱 30 天內須指向可用站點），重要內容另有 GitHub 原始 repo 可還原；改 DNS 後生效需數分鐘至數小時，期間勿重複修改。
- **每月提醒**：每月 16 日檢查域名狀態與新域名領取佇列（hsiulung.loc.cc 等），總價 0 才送出、登入由本人操作。
