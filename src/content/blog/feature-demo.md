---
title: Markdown功能範例
description: 2026-12-19 批次功能範例：目錄、劇透、註腳、程式碼行號、mermaid、嵌入與 og 卡。
pubDate: 2026-12-19
updatedDate: 2026-12-19
updateLog: ["2026-12-19 建立範例文，逐項驗證批次功能"]
tags:
- 技術/blog
- 主題/範例
category: 技術/工具
heroImage: /og.webp
---

# Markdown功能範例

這篇是功能範例文，驗證完可刪。句中裸網址會自動抓標題：https://astro.build 看看效果。參照式連結也支援：[Astro 文件][1]，游標停留看 title。

[1]: https://docs.astro.build "Astro 官方文件"

## 劇透與註腳

這裡有劇透：||主角其實是貓||，點一下揭露，右上角「劇」鈕可全站開關。註腳在這裡[^行內註腳]，重複引用同一個[^行內註腳]。

[^行內註腳]: 這是中文標籤註腳，滑鼠停留引用處可懸浮預覽。

### 小節標題（TOC 第三層）

目錄會自動收錄二、三層標題。

## 程式碼行號與複製

```js=
const hello = 'world';
console.log(hello);
```

```python=10
print('從第 10 行開始編號')
```

## Mermaid 流程圖

```mermaid
flowchart LR
  A[寫 markdown] --> B[push] --> C[自動部署] --> D[上線]
```

## 單列網址 og 卡

https://chantmoon.loc.cc/

## 檔案內嵌

![範例圖（點開燈箱）](/og.webp)

{%youtube dQw4w9WgXcQ%}

## 提示框

::: spoiler 劇透慎入
details 摺疊與劇透遮罩統一美化。
:::

## Hexo 標籤外掛

{% link https://readmoo.com/book/210114337000101 電子書 icon:https://cdn.readmoo.com/images/store/logo-xl.png %}

{% timeline %}
<!-- node 2026-12-19 -->
blog 上線。
<!-- endnode -->
<!-- node 2026-12-22 -->
Hexo 標籤外掛實作。
<!-- endnode -->
{% endtimeline %}

## 直式時間軸

::: timeline
- 2026-12-19 | blog 上線
- 2026-12-22 | 直式 timeline 上線
:::
