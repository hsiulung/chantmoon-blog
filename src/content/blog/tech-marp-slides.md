---
title: Slide Using Markdown：使用 Marp 產生投影片
description: 用 Marp + Markdown 產生投影片的設定與語法。
pubDate: 2026-12-24
tags:
- 技術/工具
category: 技術/工具
---

<!-- paginate:false -->
# Slide Using Markdown 
> 使用Marp+Markdown產生投影片 

![bg left:33% opacity:.3](https://picsum.photos/720?image=29) 

---

# 基礎設定
```markdown
marp: true
theme: uncover | gaia | default
class: invert /*背景與文字顏色互換*/ | lead /*文字置中*/
paginate: true /*顯示頁碼*/
```

---

# 參考文件

* [Online Tools](https://web.marp.app/)
* [Marp VSCode](https://github.com/marp-team/marp-vscode)
* [Marp Core](https://github.com/marp-team/marp-core?tab=readme-ov-file)：更詳細的設定
* [Image Syntax](https://marpit.marp.app/image-syntax)：其實是Marpit用，但仍可參考
* [用 Markdown 撰寫 Slide - 使用 Marp 套件](https://blog.yeshuanova.com/2021/06/marp_vscode/)
* [使用 Marp 套件轉換 Markdown 成簡報](https://medium.com/pm%E7%9A%84%E7%94%9F%E7%94%A2%E5%8A%9B%E5%B7%A5%E5%85%B7%E7%AE%B1/%E5%A6%82%E4%BD%95%E5%BF%AB%E9%80%9F%E5%AE%8C%E6%88%90%E7%B0%A1%E5%A0%B1%E6%8E%92%E7%89%88-%E5%B0%87%E7%B2%BE%E7%A5%9E%E5%B0%88%E6%B3%A8%E5%9C%A8%E6%BA%96%E5%82%99%E6%BC%94%E8%AC%9B%E4%B8%8A-eab8a0668733)：包含一些單頁特殊簡報設定。

---

<!--_backgroundImage: url('https://marp.app/assets/hero-background.jpg')-->

# <!-- fit --> 超大字標題 

```markdown
Headings 加入 <!-- fit --> 註解, 會變得超大字。
```
* Emoji: :smile:
* Footnote: [^1]


[^1]:測試Footnote。

---
# Resizing image (調整圖片大小)

```markdown
<!-- 圖片設定 -->
![width:200px](image_path.jpg) <!-- 設定圖片寬度為 200px -->
![height:30cm](image_path.jpg) <!-- 設定圖片高度為 300px -->
![width:200px height:30cm](image_path.jpg) <!-- 同時設定兩者屬性 -->
![w:32 h:32](image_path.jpg) <!-- 設定圖片大小為 32x32 px -->
![width:90% height:80%](image_path.jpg) <!-- 設定圖片大小為 32x32 px -->

<!-- 背景設定 -->
![bg width:500px height:100%](imgurl)
![bg fit](bg.jpg) <!-- 設定 bg.jgp 的圖片大小調整為背景框架大小 -->
```

---

# Multiple backgrounds - Horizontal
```markdown
<!-- 多重背景範例 灰階+模糊-->
![bg blur grayscale:1](https://picsum.photos/720?image=29)
![bg blur grayscale:1](https://picsum.photos/720?image=28)
![bg blur grayscale:1](https://picsum.photos/720?image=27)
```

![bg blur grayscale:1](https://picsum.photos/720?image=29)
![bg blur grayscale:1](https://picsum.photos/720?image=28)
![bg blur grayscale:1](https://picsum.photos/720?image=27)

---
# Multiple backgrounds - vertical
```markdown
<!-- 多重背景範例 vertical-->
![bg vertical blur grayscale:1](https://picsum.photos/720?image=29)
![bg blur grayscale:1](https://picsum.photos/720?image=28)
![bg blur grayscale:1](https://picsum.photos/720?image=27)
```

![bg vertical blur grayscale:1](https://picsum.photos/720?image=29)
![bg blur grayscale:1](https://picsum.photos/720?image=28)
![bg blur grayscale:1](https://picsum.photos/720?image=27)


---
# Slide Background
```markdown
![bg left](bg.jpg) <!-- 充滿左側畫面 -->
![bg left:33%](bg.jpg) <!-- 充滿左側 33% 畫面 -->
![bg right](https://picsum.photos/720?image=29) <!-- 充滿右側畫面 -->
```

![bg left](https://picsum.photos/720?image=29) <!-- 充滿左側畫面 -->
![bg left:33%](https://picsum.photos/720?image=28) <!-- 充滿左側 33% 畫面 -->
![bg right](https://picsum.photos/720?image=27) <!-- 充滿右側畫面 -->

---

# 排圖片(直排| 1/3 | 靠左)
```markdown
![bg vertical left](https://picsum.photos/720?image=29) <!-- 充滿左側畫面 -->
![bg left](https://picsum.photos/720?image=28) <!-- 充滿左側 33% 畫面 -->
![bg left:33%](https://picsum.photos/720?image=27) <!-- 充滿左側 33% 畫面 -->
```
![bg vertical left](https://picsum.photos/720?image=29) <!-- 充滿左側畫面 -->
![bg left](https://picsum.photos/720?image=28) <!-- 充滿左側 33% 畫面 -->
![bg left:33%](https://picsum.photos/720?image=27) <!-- 充滿左側 33% 畫面 -->
1. 靠左側 1/3，切成水平三分。
2. 如果同一頁指定超過一個方向，最後一個生效。
3. 方向只需要指定一次。

---

<!--_backgroundImage: url('https://marp.app/assets/hero-background.jpg')-->

# 單頁套用
> 用註解 `<!-- --> `套用， `_` 代表class

* 設定文字置中 
`<!--_class: lead-->`
* 設定單頁背景 `<!--_backgroundImage: url('https://marp.app/assets/hero-background.jpg')-->`

---

# Image Filter (圖片特效處理)
## 模糊圖片 
```markdown
![blur](image_path.jpg) <!-- 圖片模糊化  -->
![blur:10px](image_path.jpg) <!-- 圖片模糊化，參數為 10px(越大越模糊)  -->
![grayscale:1](image_path.jpg) <!-- 圖片灰階化  -->
![brightness:.8 sepia:50%](image_path.jpg) <!-- 多重特效設定 -->
![opacity:.5](image_path.jpg) <!-- 透明度 -->
```

![bg blur opacity:.5](https://picsum.photos/720?image=29)
![bg blur:20px opacity:.5](https://picsum.photos/720?image=29)
![bg grayscale:1 opacity:.5 ](https://picsum.photos/720?image=29)
![bg brightness:.8 sepia:50% opacity:.5](https://picsum.photos/720?image=29)


---

# Mermaid

```mermaid
flowchart TD
    A[Christmas] -->|Get money| B(Go shopping)
    B --> C{Let me think}
    C -->|One| D[Laptop]
    C -->|Two| E[iPhone]
    C -->|Three| F[fa:fa-car Car]
```
1. 點選 ^ +<kbd>Shift</kbd>+<kbd>ALT</kbd>+<kbd>M</kbd>
2. 右鍵 > Open With Markdown Editor

---

# Exprot 匯出檔案
1. Web只能匯出PDF。
2. VSC版本： Ctrl + Sift + P > "Marp: Export Slide Deck"
   * 可匯出PDF、HTML、PPTX (圖片格式只會匯出第一張)
   * 備註：匯出的pptx是圖片檔案，無法直接編輯，跟PDF差不多。

---

# 處理Checkbox失效
## Unicode
|checked|unchecked|crossed|
|---|---|---|
|&check; `&check;` | _      |`&cross;`&cross;|
|&#9745; `&#9745;`| &#9744;`&#9744;`| &#x2612;`&#x2612;` |
|&#x2611;`&#x2611;`| &#x2610;`&#x2610;`|&#x2612;`&#x2612;`|

