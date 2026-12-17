---
title: Blog 手動操作指引
description: chantmoon-blog 手動部署、發文、本機開發與綁域名的簡明步驟。
pubDate: 2026-12-18
tags: [blog, 工具]
category: 技術/工具
---

相關連結：[chantmoon-blog repo](https://github.com/hsiulung/chantmoon-blog)、[Astro 文件](https://docs.astro.build)、[GitHub Pages 文件](https://docs.github.com/pages)。另附[文字檔版指引](/files/blog-guide.txt)，可直接下載保存。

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
