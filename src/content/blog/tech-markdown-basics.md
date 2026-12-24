---
title: Markdown簡介與語法說明
description: Markdown 與 Mermaid 基礎語法說明。
pubDate: 2026-12-24
tags:
- 技術/工具
category: 技術/工具
---

# Markdown簡介

## 說明

- Markdown > 打字寫文件用，可以轉成HTML跟PDF格式，配合pandoc套件可以輸出更多格式。
- Mermaid > 用markdown的文字轉成圖片的工具。

Mermaid is  **a JavaScript-based tool that transforms Markdow-styltext into dynamic diagrams** , allowing you to create and modify them effortlessly. Mermaid makes it easy to generate diagrams and visuals using simple text and code.


[![img](https://mermaid.ink/img/pako:eNp9k29P2lAUxr9K01eQiYImZmkWMiZxrzbIYL5qQipctyZQGJTNxZjANqwIDCaIoGyMTDczJv5hblodn6bntv0W67VMUMnuq5ve5_k995x7ukQHoyFEM7TNZmMFkRfDiKF0qaDtSLhyoH-uQWcLN5rqyVflvGbDBxU4LGiSrKa_6GsprZWfgKasdlpwlLJMWlnhkpJAL5JICCI3zz2LcxFWoIw1H12ktK6Eq3Wlt4LlkvmVrBgXF_kgH-MEkXrg8c8-feymuARlpBgR0MhB5psqNfV0Tn-7N4gz_UgIDfD6Whlv1AzVaPYjz4yPgG_IriNSKbzehrMuFA9HU7zuh65Lyi3lFahfhM3mdN4hoQwF25_gTVeT27C6ou1nIZ-BUhtXL-7Nx516WoajH3D2U5c-kH4XNxVZxqcZqHaMDZRbJpSACLAPZyhcLCm97f-4XRZxUbSSiPvDL3ajo75Zv_d6AqnQmIHUMRHneuren6HzgcAxjt-v6_Udh_2uET-NG6tTdry5q5zvQragyC28kbl1_4F7su-G38fqrzLeakO6MaGelPDHplq_wJWe6SW3tyinhaso-_SUHXp53MjCu--wXzNl1lEVmA16yaNXxvQOPxeBznhdRD0-F_D6A94nnrmA2-V32OkxOoLiEY4PGb_EEqGytPgcRRBLM8Y2hBa4ZFhkaVZYNqRcUoz6XgtBmhHjSTRGJ2MhTvw39jSzwIUTaPkvuSGZgQ?type=png)](https://mermaid.live/edit#pako:eNp9k29P2lAUxr9K01eQiYImZmkWMiZxrzbIYL5qQipctyZQGJTNxZjANqwIDCaIoGyMTDczJv5hblodn6bntv0W67VMUMnuq5ve5_k995x7ukQHoyFEM7TNZmMFkRfDiKF0qaDtSLhyoH-uQWcLN5rqyVflvGbDBxU4LGiSrKa_6GsprZWfgKasdlpwlLJMWlnhkpJAL5JICCI3zz2LcxFWoIw1H12ktK6Eq3Wlt4LlkvmVrBgXF_kgH-MEkXrg8c8-feymuARlpBgR0MhB5psqNfV0Tn-7N4gz_UgIDfD6Whlv1AzVaPYjz4yPgG_IriNSKbzehrMuFA9HU7zuh65Lyi3lFahfhM3mdN4hoQwF25_gTVeT27C6ou1nIZ-BUhtXL-7Nx516WoajH3D2U5c-kH4XNxVZxqcZqHaMDZRbJpSACLAPZyhcLCm97f-4XRZxUbSSiPvDL3ajo75Zv_d6AqnQmIHUMRHneuren6HzgcAxjt-v6_Udh_2uET-NG6tTdry5q5zvQragyC28kbl1_4F7su-G38fqrzLeakO6MaGelPDHplq_wJWe6SW3tyinhaso-_SUHXp53MjCu--wXzNl1lEVmA16yaNXxvQOPxeBznhdRD0-F_D6A94nnrmA2-V32OkxOoLiEY4PGb_EEqGytPgcRRBLM8Y2hBa4ZFhkaVZYNqRcUoz6XgtBmhHjSTRGJ2MhTvw39jSzwIUTaPkvuSGZgQ)

```
```mermaid
sequenceDiagram
Alice ->> Bob: Hello Bob, how are you?
Bob-->>John: How about you John?
Bob--x Alice: I am good thanks!
Bob-x John: I am good thanks!
Note right of John: Bob thinks a long<br/>long time, so long<br/>that the text does<br/>not fit on a row.

Bob-->Alice: Checking with John...
Alice->John: Yes... John, how are you?
```



## 語法說明

1. Markdown.tw

   * [中文網站 https://markdown.tw/](https://markdown.tw/%E2%80%B8)
   * Markdown Cheat Sheet [https://www.markdownguide.org/cheat-sheet/](https://www.markdownguide.org/cheat-sheet/)
2. Mermaid Online Editor - 畫流程圖

   > 寫文字畫流程圖及時預覽，轉出SVG等功能
   >

   * 線上編輯 [https://mermaid.live/](https://mermaid.live/%E2%80%B8)
   * 文件說明 [https://mermaid.js.org/intro/getting-started.html](https://mermaid.js.org/intro/getting-started.html%E2%80%B8)

## 語法範例

This Markdown cheat sheet provides a quick overview of all the Markdown syntax elements. It can’t cover every edge case, so if you need more information about any of these elements, refer to the reference guides for [basic syntax](https://www.markdownguide.org/basic-syntax/) and [extended syntax](https://www.markdownguide.org/extended-syntax/).

## Basic Syntax

These are the elements outlined in John Gruber’s original design document. All Markdown applications support these elements.

| Element                                                                      | Markdown Syntax                      |
| ---------------------------------------------------------------------------- | ------------------------------------ |
| [Heading](https://www.markdownguide.org/basic-syntax/#headings)                 | `# H1 ## H2 ### H3`                |
| [Bold](https://www.markdownguide.org/basic-syntax/#bold)                        | `**bold text**`                    |
| [Italic](https://www.markdownguide.org/basic-syntax/#italic)                    | `*italicized text*`                |
| [Blockquote](https://www.markdownguide.org/basic-syntax/#blockquotes-1)         | `> blockquote`                     |
| [Ordered List](https://www.markdownguide.org/basic-syntax/#ordered-lists)       | `1. First item`                    |
| [Unordered List](https://www.markdownguide.org/basic-syntax/#unordered-lists)   | `- First item`                     |
| [Code](https://www.markdownguide.org/basic-syntax/#code)                        | ``code``                             |
| [Horizontal Rule](https://www.markdownguide.org/basic-syntax/#horizontal-rules) | `---`                              |
| [Link](https://www.markdownguide.org/basic-syntax/#links)                       | `[title](https://www.example.com)` |
| [Image](https://www.markdownguide.org/basic-syntax/#images-1)                   | `![alt text](image.jpg)`           |

## Extended Syntax

These elements extend the basic syntax by adding additional features. Not all Markdown applications support these elements.

| Element                                                                                                                                                                   | Markdown Syntax                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [Table](https://www.markdownguide.org/extended-syntax/#tables)                                                                                                               | `\| Syntax \| Description \|\| ----------- \| ----------- \|\| Header \| Title \|\| Paragraph \| Text \|` |
| [Fenced Code Block](https://www.markdownguide.org/extended-syntax/#fenced-code-blocks)                                                                                       | ``{  "firstName": "John",  "lastName": "Smith",  "age": 25}``                             |
| [Footnote](https://www.markdownguide.org/extended-syntax/#footnotes)                                                                                                         | `Here's a sentence with a footnote. [^1][^1]: This is the footnote.`                          |
| [Heading ID](https://www.markdownguide.org/extended-syntax/#heading-ids)                                                                                                     | `### My Great Heading {#custom-id}`                                                           |
| [Definition List](https://www.markdownguide.org/extended-syntax/#definition-lists)                                                                                           | `term: definition`                                                                            |
| [Strikethrough](https://www.markdownguide.org/extended-syntax/#strikethrough)                                                                                                | `~~The world is flat.~~`                                                                      |
| [Task List](https://www.markdownguide.org/extended-syntax/#task-lists)                                                                                                       | `- [x] Write the press release`                                                               |
| [Emoji](https://www.markdownguide.org/extended-syntax/#emoji)``(see also [Copying and Pasting Emoji](https://www.markdownguide.org/extended-syntax/#copying-and-pasting-emoji)) | `That is so funny! :joy:`                                                                     |
| [Highlight](https://www.markdownguide.org/extended-syntax/#highlight)                                                                                                        | `I need to highlight these ==very important words==.`                                         |
| [Subscript](https://www.markdownguide.org/extended-syntax/#subscript)                                                                                                        | `H~2~O`                                                                                       |
| [Superscript](https://www.markdownguide.org/extended-syntax/#superscript)                                                                                                    | `X^2^`                                                                                        |

## 線上編輯工具

### StackEdit

- [https://stackedit.io/](https://stackedit.io/)
- Supporting Mermaid and Latex Math, markdown cheat sheet.
- Publish on Web.

### Mermaid

- [https://mermaid.live/](https://mermaid.live/)
- Create diagrams and visualizations using text and code.
- Exporting .svg and .png files.
- Easy embeding diagrams on your markdown file, and supporting markdown for editing.

## 免安裝工具

### Notepad++

- [https://notepad-plus-plus.org/downloads/](https://notepad-plus-plus.org/downloads/)
- Per-install langugage markdown.
- Install Plugin: markdown Viewer.
- [plugin] Do not supporting mermaid.
- Exporting markdown file to html.

### VSC

- [https://code.visualstudio.com/](https://code.visualstudio.com/)
- Many useful Plugins for Markdown.
- Built-in Emmt.
- [plugin] Exporting markdown file to html, pdf and word.
- [plugin] Easily View PDF and WORD in editor.
