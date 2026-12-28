---
title: 電腦省記憶體小筆記：WSL、Waterfox 與 YouTube 工具
description: WSL 不開機啟動、Waterfox 記憶體與硬體加速、YouTube 省記憶體工具（FreeTube／mpv／h264ify）簡單摘要。
pubDate: 2026-12-26
updatedDate: 2026-12-28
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

分頁不多卻吃掉大量記憶體，多半是擴充套件或某個分頁在漏記憶體，主程序與 GPU 程序異常偏高就是警訊；一般網站分頁約 100–200MB，影音與試算表類分頁會更高。

處理順序：

1. 重開瀏覽器，主程序通常會降回正常範圍
2. 關閉硬體加速試試，GPU 程序會小很多（畫面圖層與影片快取不再另外佔一份記憶體，代價是捲動與影片可能稍微不順）
3. YouTube 分頁不用時關掉，一個抵三個普通分頁

查兇手：網址列打 `about:memory` 看哪個站點佔最多，`about:performance` 看擴充耗能。

硬體加速位置：設定 → 一般（左邊房子圖示）→ 往下拉「效能」區塊，取消勾選「使用建議的效能設定」，再取消「可用時使用硬體加速」，重開瀏覽器。設定搜尋要打「效能」，打「記憶體」找不到。

## YouTube 省記憶體工具

依省記憶體程度推薦：

- **FreeTube**（桌面 APP，Windows／macOS／Linux）：不用瀏覽器看 YouTube，記憶體小很多，無廣告無追蹤，可匯入訂閱清單、不需登入 Google 帳號，最推薦。官網：[freetubeapp.io](https://freetubeapp.io/)
- **mpv＋yt-dlp**（播放器＋下載工具）：最省，貼網址用播放器開，適合只聽不看。官網：[mpv.io](https://mpv.io/)、[yt-dlp（GitHub）](https://github.com/yt-dlp/yt-dlp)
- **h264ify**（瀏覽器擴充）：留在瀏覽器看的話，強制 H.264 編碼，CPU 和記憶體都降。[h264ify（GitHub）](https://github.com/erkserkserks/h264ify)
- **NewPipe**（Android APP）：手機上輕量看 YouTube，無廣告、可背景播放。[newpipe.net](https://newpipe.net/)
- **Invidious／Piped**（網頁前端）：用輕量網頁介面看 YouTube，不載入官方頁面的大量腳本。[invidious.io](https://invidious.io/)、[piped.video](https://piped.video/)

常開 YouTube 聽的話 FreeTube 最剛好。

## 參考來源

- [WSL 基本命令（Microsoft Learn）](https://learn.microsoft.com/zh-tw/windows/wsl/basic-commands)
- [Docker Desktop 設定（Docker Docs）](https://docs.docker.com/desktop/settings-and-maintenance/settings/)
- [Waterfox 官網](https://www.waterfox.net/)
- [FreeTube 官網](https://freetubeapp.io/)、[FreeTube（GitHub）](https://github.com/FreeTubeApp/FreeTube)
- [mpv 官網](https://mpv.io/)、[yt-dlp（GitHub）](https://github.com/yt-dlp/yt-dlp)
- [h264ify（GitHub）](https://github.com/erkserkserks/h264ify)
- [NewPipe 官網](https://newpipe.net/)
