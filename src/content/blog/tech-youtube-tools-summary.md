---
title: 電腦省記憶體小筆記：WSL、Waterfox 與 YouTube 工具
description: WSL 不開機啟動、Waterfox 記憶體與硬體加速、YouTube 省記憶體工具（FreeTube／mpv／h264ify）簡單摘要。
pubDate: 2026-12-26
tags:
- 技術/工具
- youtube
- 工具
category: 技術/工具
---

## WSL 不開機啟動

WSL 本身不會自己開機啟動，通常是 Docker Desktop 或其他服務把它叫醒。

1. Docker Desktop 設定關閉「Start when you sign in」
2. 工作管理員「啟動」頁籤停用相關項目
3. 想徹底關閉：執行 `wsl --shutdown`，或在 Windows 功能取消勾選 WSL（要用時再開）

先查是誰在叫它，多半是 Docker。

## Waterfox 記憶體與硬體加速

10 個分頁吃 3GB 不正常，多半是擴充套件或某個分頁在漏記憶體。實測案例：主程序 926MB 還吃 11% CPU、GPU 程序 785MB 偏高；分頁本身合理（YouTube 兩程序共 684MB、聊天室 405MB、試算表 392MB），一般網站分頁約 100–200MB。

處理順序：

1. 重開瀏覽器，主程序通常降回 300–400MB
2. 關閉硬體加速試試，GPU 程序會小很多
3. YouTube 分頁不用時關掉，一個抵三個普通分頁

查兇手：網址列打 `about:memory` 看哪個站點佔最多，`about:performance` 看擴充耗能。

硬體加速位置：設定 → 一般（左邊房子圖示）→ 往下拉「效能」區塊，取消勾選「使用建議的效能設定」，再取消「可用時使用硬體加速」，重開瀏覽器。設定搜尋要打「效能」，打「記憶體」找不到。

## YouTube 省記憶體工具

依省記憶體程度：

- **FreeTube**：桌面 app 看 YouTube，不用瀏覽器，記憶體小很多，無廣告無追蹤，最推薦
- **mpv＋yt-dlp**：最省，貼網址用播放器開，適合只聽不看
- **h264ify 擴充**：留在瀏覽器看的話，強制 H.264 編碼，CPU 和記憶體都降

常開 YouTube 聽的話 FreeTube 最剛好。
