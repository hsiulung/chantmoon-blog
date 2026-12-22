---
title: Waline 部署建議（不公開）
description: Waline 自架部署步驟與設定建議，內部文件。
pubDate: 2026-12-19
tags:
- 技術/blog
- 技術/工具
category: 技術/工具
unlisted: true
---

::: warning 內部文件
這篇是 unlisted 不公開文章，不進列表與搜尋引擎，直接網址才看得到。
:::

## 部署步驟（Vercel＋Neon）

1. 開 [Waline 官方 Vercel 部署頁](https://waline.js.org/en/guide/deploy/vercel.html)，點藍色 Deploy 按鈕，登入 Vercel（建議 GitHub 登入）。
2. 專案名隨意（例如 `chantmoon-waline`）→ Create，等部署完成。
3. Vercel 上方 **Storage → Create Database → 選 Neon** → Accept and Create，設定全預設 Continue。
4. 點新建資料庫 → **Open in Neon → SQL Editor**，貼上官方 [waline.pgsql](https://github.com/walinejs/waline/blob/main/assets/waline.pgsql) 內容 → Run 建表。
5. 回 Vercel **Deployments → Redeploy**，Status 變 Ready 後點 Visit，複製 server 網址。
6. 立刻開 `server網址/ui/register` 註冊，**第一個註冊的人是管理員**，不要拖。

## 接上 blog

- serverURL 填進私人來源 repo 的 `src/config.ts` Waline 欄位（`waline.serverURL`），並把 `enabled` 改 `true`，push 後自動部署。
- client 用已修補 XSS 的新版，**不要用 ≤3.16.3**（CVE-2026-64671）。

## 免登入與審核建議

- 免登入留言開啟（Waline 預設允許匿名，填暱稱即可），符合 blog 低門檻方向。
- 開啟留言審核或 Akismet 類過濾前，先觀察垃圾留言量；個人 blog 量小，可先免審核、後台定期清。
- 管理員帳號註冊完就把 `/ui/register` 當一般登入入口用，不要把 server 網址公開散布。
- 之後想綁自訂域名（如 comment 子域名）再到 Vercel Settings → Domains 加 CNAME，不急。
