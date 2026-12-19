---
title: 2026-12-19 改版文件（不公開）
description: 週六批次改版完成清單與未完成事項，內部文件。
pubDate: 2026-12-19
tags: [blog, 工具]
category: 技術/工具
unlisted: true
---

::: warning 內部文件
這篇是 unlisted 不公開文章，不進列表與搜尋引擎，直接網址才看得到。
:::

## 完成（2026-12-19 週六批次，commit f598ed6）

- **config 集中設定**：`src/config.ts` 唯一設定頁（中文註解分區）——每頁 10 篇、分類順序/排序、小說系列封面簡介、編號前綴 LM/ND/AR/T/D/B、防護開關、heroStyle=split、nav 預留 NAVI/games、作者卡連結、文章頁開關、Waline 預留欄位。改參數重新部署生效（已抽查）。
- **列表導覽**：金色 SVG 圖釘、作者卡 icon 一排含 tools、meta 分類＋編號＋R18 徽章、縮圖有圖才顯示、Archive 年/月摺疊、站內篩選查詢（JSON 索引）、右側分類金圈 chevron 摺疊、分頁 10 篇、隨機一篇、全站無外連箭頭符號。
- **文章頁**：TOC、字數＋閱讀時間＋更新日期、系列前後話、圖片燈箱、閱讀進度條、劇透遮罩＋全站開關、R18 徽章＋滿 18 確認框、深淺色三段、字級四段、回頂部金圈鈕、Hero split。
- **HackMD 功能**：程式碼行號＋複製、參照連結、裸網址抓標題、單列 URL og 卡、註腳＋懸浮預覽、檔案內嵌（音樂/影片/PDF/YouTube nocookie）、mermaid。
- **文章編號**：自動配號＋舊文補號＋updateLog 更新紀錄。
- **防收錄**：小說分類 noindex＋robots＋不進 sitemap/RSS/搜尋索引；小說分類頁與投資筆記/AI研究/日誌/生活日誌分類頁預建。
- **不公開文章**：frontmatter `unlisted: true`，不進列表/分類/標籤/搜尋/sitemap/RSS/上下篇，頁面 noindex，直接網址可開（本篇即範例）。

## 未完成

- 字體混淆：只有 config 開關＋骨架，子集字體產生器未做，預設關。
- R18 全文密碼保護：只有開關＋付費連結欄位，加密待私人來源 repo＋secret 注入。
- 術語 hover 註解未做（註腳懸浮已做）。
- Waline（等 Vercel 部署網址）、TG 發文管線、私人來源＋公開部署 repo、主站/WIKI 改版：另批處理。
- 桌面/手機/深淺色視覺實機點檢待人工確認。

## 設定位置

所有可調參數在私人來源 repo 的 `src/config.ts`，改完 push main 約 1 分鐘自動部署。
