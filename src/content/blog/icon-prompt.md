---
title: 分類 Icon 產圖 Prompt
description: Gemini Web 產分類代表圖指令包（共用風格段＋17 分類主題段＋負面段），unlisted 備查。
pubDate: '2026-12-24'
tags:
- 技術/工具
category: 技術/工具
episode: 0
r18: false
unlisted: true
---

用法：每張圖貼「共用風格段」＋「該分類主題段」＋「負面段」，一次一張，產完存 PNG。
尺寸：方形 1024×1024，圖案置中、四周留白，縮到 96px 仍可辨識。

## 共用風格段（每張都貼）
Square emblem illustration, 1024x1024, centered composition with generous margins.
Deep teal-green background (#123332 to #1d4a44 subtle radial gradient), fine gold line art
with soft watercolor wash, pearl-white highlights, small crescent moon motif in a corner.
Elegant storybook emblem style, delicate, luminous, not flat vector, not cartoonish,
rich detail in the central motif, clean silhouette readable at small size.
No text, no letters, no watermark, no border frame, no people faces close-up.

## 負面段（每張都貼）
Avoid: text, typography, logo letters, photorealism, 3D render, neon colors,
busy background, Chinese traditional motifs, lanterns, clutter, cropped edges.

## 各分類主題段
1. 藍月傳說（本傳）：a blue crescent moon over a gothic castle and black forest,
   a lone knight silhouette with a sword, blue roses, starry night.
2. 藍月外傳：an open storybook with a black rose and a white feather,
   side-story ribbons, moonlight.
3. 藍月後傳：a dragon curled around a warm lantern-lit cottage garden,
   cozy after-story mood, cat silhouette on the roof.
4. 罪詠×罪衍：a shattered stained-glass window, dark red and gold,
   a single black feather falling, dramatic chiaroscuro.
5. 南都冒險譚：a medieval harbor city at dawn, a sword planted in stone,
   adventurer cloak and map, warm southern light.
6. 南都外傳：a small inn signboard, a sleeping cat, potion bottles,
   cozy side-quest mood.
7. 獻給人偶的安魂曲：a porcelain doll in a music box, requiem candles,
   lace and gears, melancholic elegance.
8. 坎提西諾爾：a celestial observatory tower, astrolabe and constellations,
   silver-blue night sky.
9. 費南伊連的新娘：a bridal veil over a winter garden, white camellias,
   a ring of frost, romantic and quiet.
10. 冥王的契約渡鴉：a raven holding a sealed contract scroll,
    underworld gate, purple-black feathers with gold seal.
11. 二次創作：two overlapping speech bubbles and a fan-folded paper crane,
    playful tribute mood.
12. 早期作品：a vintage notebook with pressed flowers and a fountain pen,
    nostalgic sepia-gold.
13. 技術與工具：a brass key and gear constellation over an open circuit-like
    star map, elegant not sci-fi.
14. 生活日誌：a teacup, diary and window plant in morning light, gentle.
15. 公告／功能更新：a golden bell and rolled parchment with a wax seal.
16. 短篇睡前讀物：a crescent moon as a hammock, a small book and warm lamp,
    sleepy stars.
17. Default（共用）：crescent moon cradling an open book, gold stars,
    the library emblem.

## 產完後
檔名：cat-<英文slug>.png（如 cat-lanyue.png、cat-nandu.png、cat-default.png），
放 Drive 或丟給 Muse，Muse 接進 blog 卡片/分類頁並壓 WebP。
