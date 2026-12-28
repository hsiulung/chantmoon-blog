---
title: Blog 本地 Clone 與同步
description: 把 Astro blog clone 到本機、透過 GitHub 與協作者同步的操作指引。
pubDate: '2026-12-24'
tags:
- 技術/工具
category: 技術/工具
episode: 0
r18: false
---

目標：每位協作者各有一份 blog 副本，透過 GitHub 同步，誰改了誰推、誰要用先拉，不互相踩檔案。

## 0. 先懂概念：GitHub 是正本

<svg viewBox="0 0 720 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GitHub 正本與三份 clone 概念圖" style="max-width:100%;height:auto">
  <rect x="260" y="10" width="200" height="56" rx="12" fill="#123332" stroke="#d4af37" stroke-width="2"/>
  <text x="360" y="34" text-anchor="middle" fill="#f4d068" font-size="17" font-weight="bold">GitHub 正本</text>
  <text x="360" y="54" text-anchor="middle" fill="#cfe8e2" font-size="13">你的帳號/你的-blog-repo</text>
  <g stroke="#d4af37" stroke-width="2" fill="none">
    <path d="M300 66 L120 140"/><path d="M360 66 L360 140"/><path d="M420 66 L600 140"/>
  </g>
  <g font-size="13" fill="#8fd0c2">
    <text x="185" y="105">pull ↓ / push ↑</text>
    <text x="375" y="105">pull / push</text>
    <text x="470" y="105">pull ↓ / push ↑</text>
  </g>
  <g>
    <rect x="20" y="140" width="200" height="64" rx="12" fill="#1d4a44" stroke="#8fd0c2"/>
    <text x="120" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">你的電腦</text>
    <text x="120" y="190" text-anchor="middle" fill="#cfe8e2" font-size="13">clone 一份，編輯＋預覽</text>
    <rect x="260" y="140" width="200" height="64" rx="12" fill="#1d4a44" stroke="#8fd0c2"/>
    <text x="360" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">協作者 A</text>
    <text x="360" y="190" text-anchor="middle" fill="#cfe8e2" font-size="13">另一份 clone</text>
    <rect x="500" y="140" width="200" height="64" rx="12" fill="#1d4a44" stroke="#8fd0c2"/>
    <text x="600" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">協作者 B</text>
    <text x="600" y="190" text-anchor="middle" fill="#cfe8e2" font-size="13">自己一份 clone</text>
  </g>
  <text x="360" y="230" text-anchor="middle" fill="#cfe8e2" font-size="13">三份副本互不共用資料夾，只跟 GitHub 同步</text>
</svg>

三個詞先分清楚：

- **repo（倉庫）**：整個 blog 專案，含所有檔案與修改歷史。
- **clone（複製）**：把 GitHub 上的 repo 整份下載到自己電腦，之後能同步。
- **commit（存檔點）**：把一組修改打包存檔，附一句說明。
- **push（推送）**：把你的存檔點上傳到 GitHub。
- **pull（拉取）**：把 GitHub 上別人的新存檔點下載下來。

鐵則只有一條：**改之前先 pull，改完 commit 再 push。**

## 1. 安裝工具（Windows，只做一次）

1. **Git**：到 git-scm.com 下載 Windows 版，一路下一步（選項全用預設即可）。
2. **Node.js**：到 nodejs.org 下載 LTS 版安裝。blog 是 Astro，要 Node 才能本地預覽。
3. **VS Code**：到 code.visualstudio.com 下載安裝。編輯文章和看修改差異都用它。
4. 安裝完**重開機或至少重開終端機**，讓指令生效。

檢查裝好了沒：按 `Win+R` 輸入 `cmd` 開命令提示字元，逐行輸入：

```
git --version
node --version
npm --version
```

三行都有版本號就是成功。出現「不是內部或外部命令」代表沒裝好或沒重開終端機。

## 2. Clone 到本機（只做一次）

在命令提示字元輸入（`D:\blog` 換成你想放的位置，路徑不要有中文和空格）：

```
cd /d D:\
git clone https://github.com/你的帳號/你的-blog-repo.git blog
cd blog
```

第一次 push 時 GitHub 會跳登入視窗，用瀏覽器登入授權即可（你的帳號不支援密碼登入，
不要找密碼欄位，跳瀏覽器授權就是對的）。

<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="終端機 clone 示意" style="max-width:100%;height:auto">
  <rect x="10" y="10" width="700" height="150" rx="10" fill="#0d2422" stroke="#d4af37"/>
  <circle cx="34" cy="32" r="6" fill="#e06c5b"/><circle cx="56" cy="32" r="6" fill="#f4d068"/><circle cx="78" cy="32" r="6" fill="#7fc97f"/>
  <g font-family="monospace" font-size="15" fill="#cfe8e2">
    <text x="30" y="66">D:\&gt; git clone https://github.com/你的帳號/你的-blog-repo.git blog</text>
    <text x="30" y="92">Cloning into 'blog'... done.</text>
    <text x="30" y="118">D:\&gt; cd blog</text>
    <text x="30" y="144">D:\blog&gt; npm install</text>
  </g>
</svg>

## 3. 安裝套件與本地預覽

在 blog 資料夾裡：

```
npm install
npm run dev
```

`npm install` 第一次要跑幾分鐘（下載 Astro 等套件），之後不用再跑，
除非協作者新增了套件（pull 後看到 package.json 有變就再跑一次）。

`npm run dev` 啟動本地預覽，終端機會顯示網址，通常是 `http://localhost:4321/`，
用瀏覽器打開就是你的 blog 本地版。改文章存檔，瀏覽器自動更新。
停止預覽：在終端機按 `Ctrl+C`。

注意：本地預覽**不是**正式網站，改了不會上線，要 push 後 GitHub 自動部署才算上架。

## 4. 日常流程（每次都這樣）

<svg viewBox="0 0 720 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日常 pull commit push 流程" style="max-width:100%;height:auto">
  <g font-size="15" font-weight="bold">
    <rect x="10" y="30" width="150" height="48" rx="10" fill="#1d4a44" stroke="#8fd0c2"/>
    <text x="85" y="60" text-anchor="middle" fill="#fff">1. git pull</text>
    <rect x="195" y="30" width="150" height="48" rx="10" fill="#1d4a44" stroke="#8fd0c2"/>
    <text x="270" y="60" text-anchor="middle" fill="#fff">2. 改檔案</text>
    <rect x="380" y="30" width="150" height="48" rx="10" fill="#1d4a44" stroke="#8fd0c2"/>
    <text x="455" y="60" text-anchor="middle" fill="#fff">3. git commit</text>
    <rect x="565" y="30" width="145" height="48" rx="10" fill="#123332" stroke="#d4af37" stroke-width="2"/>
    <text x="637" y="60" text-anchor="middle" fill="#f4d068">4. git push</text>
  </g>
  <g stroke="#d4af37" stroke-width="2" fill="none">
    <path d="M160 54 L195 54"/><path d="M345 54 L380 54"/><path d="M530 54 L565 54"/>
  </g>
  <text x="360" y="100" text-anchor="middle" fill="#cfe8e2" font-size="13">push 後約 1 分鐘自動部署上線</text>
</svg>

```
git pull                      ← 先拉最新（協作者可能剛推過）
（改文章／改設定，本地預覽確認）
git status                    ← 看改了哪些檔案
git add src/content/blog/新文章.md
git commit -m "新增文章：範例文章"
git push                      ← 推上 GitHub，自動部署
```

用 VS Code 也可以全圖形操作：左側「原始檔控制」圖示會列出修改，
點 `+` 加入、寫說明、按 commit、再按同步（sync）就是 push。指令和圖形選順手的。

## 5. 內容與程式分開 commit

一組修改一個存檔點，說明寫人話：

- 文章內容：`git commit -m "新增一篇文章"`
- 程式／版面：`git commit -m "手機版面調整"`
- 設定：`git commit -m "config 新增清單"`

分開的好處：出問題時能只退回其中一組，不會連文章一起消失；
三個人同時改，衝突機率也低很多。

## 6. 衝突怎麼辦

push 時出現 `rejected` 或 `failed to push`，通常是別人先推了。
先 `git pull`，兩種結果：

1. **自動合併成功**：直接再 `git push` 就好。
2. **出現 CONFLICT**：同一個檔案同一段被兩邊改了。打開檔案會看到
   `<<<<<<<`、`=======`、`>>>>>>>` 標記，上下兩段是兩個版本，
   刪掉不要的和標記、留正確內容，存檔後 `git add 檔案` → `git commit` → `git push`。
   VS Code 會用顏色標出衝突段，有按鈕可選「保留目前／保留傳入」。

搞不定就停手，先備份分支，不要亂刪。衝突不會弄丟資料，慢慢解。

## 7. 禁忌

- **永遠不要 `git push --force`**（強制推送）：會覆蓋 GitHub 上別人的修改，救不回來。
- 不要直接改 `dist/` 資料夾：那是 build 產物，改了也會被覆蓋。
- 不要把密碼、token 寫進任何檔案推上去：推上 GitHub 就等於公開。
- 大改版面前先本地截圖確認，不要直接推了再看。

## 8. 舊副本差異裁決

若某個檔案在本地舊副本與 GitHub 版本不同、長期被排除在推送之外，換正式 clone 時裁決一次：比對兩版、決定保留或合併、定案版 commit 推上，之後各邊一致，不再留例外。

## 9. 圖片放哪？不要用 Imgur

文章圖片直接放 repo 的 `public/` 資料夾（例如 `public/covers/`），
文章裡用 `/covers/檔名.webp` 引用。理由：

- Imgur 可能刪圖、擋外連、改政策，圖一掛文章就破圖，而且救不回。
- 放 repo 跟文章一起版控、一起備份，clone 下來全都在。
- 圖先壓小（WebP、寬度 1024 內），repo 不會肥大。

## 10. 壓圖自動化

放新圖進 `public/` 後，commit 前跑一次壓圖：

```bash
npm run compress:images
```

它會把 `public/` 下的 jpg／png 轉成 WebP（寬度上限 1600px、品質 80），
原圖保留不刪；已經壓過的圖會自動跳過，重跑不會重複壓。
實測：一張 253KB 的 PNG 壓成 WebP 約 36KB，省約 86%。

日常流程變成：

```bash
# 1. 把圖放進 public/covers/ 之類的資料夾
npm run compress:images
git add .
git commit -m "新增文章與圖片"
git push
```

文章裡引用圖片時用 `.webp` 版路徑，載入更快。

**更自動的選項：GitHub Actions 自動壓。**
可以在 repo 加一個 workflow，每次 push 後自動跑壓圖並把 WebP commit 回來，
這樣本機完全不用記得跑。缺點是多一個自動 commit、紀錄比較雜，
而且 Actions 免費額度會被吃掉一點。目前建議先用本機指令，
等覺得麻煩再升級 Actions，腳本不用改、直接搬過去跑就好。

## 11. 常見錯誤 FAQ

**Q：`git` 不是內部或外部命令？**
Git 沒裝好或終端機沒重開。重裝 Git 後關掉終端機再開。

**Q：clone 下載很慢或失敗？**
blog 圖片多、repo 不小，第一次久一點正常。失敗就刪掉半成品資料夾重 clone。

**Q：`npm install` 報錯？**
先確認 Node 是 LTS 版（`node --version` 顯示 v20 或 v22）。
刪掉 `node_modules` 資料夾再跑一次 `npm install` 通常就好。

**Q：本地預覽打不開 localhost:4321？**
確認 `npm run dev` 的終端機還開著、沒被 Ctrl+C 停掉；
埠號被佔用時終端機會顯示別的埠，照它顯示的網址開。

**Q：push 要我輸入密碼？**
你的 GitHub 帳號不支援密碼登入。正常流程是跳瀏覽器授權；
若一直要密碼，更新 Git 到最新版再試，或檢查認證設定。

**Q：改了檔案但 git status 沒顯示？**
可能改到 `dist/`（被忽略的產物）或改錯資料夾。確認你在 blog 資料夾裡操作。

**Q：改到一半，協作者也改了同一個檔？**
先別 push。把你的修改 commit 起來，pull 下來解衝突（第 6 節），或請協作者一起合併。

---

記住一句話就夠了：**改前 pull、改完 commit、確認後 push、永不 force。**

## 12. GitHub Actions Secret 設定（build 加密環境變數）

有些功能在 build 時需要密碼或金鑰，例如把付費／密碼內容在建置時加密、
部署後由瀏覽器輸入密碼解密。這類值**不能寫進 repo 檔案**（公開 repo 任何人都看得到），
要放在 GitHub 的 Secret 裡，build 時由 GitHub Actions 以環境變數注入。

設定步驟（repo 擁有者操作，只做一次）：

1. 開你的 repo 頁面，進 **Settings**（設定）
2. 左側選 **Secrets and variables → Actions**
3. 按綠色 **New repository secret**
4. **Name** 填環境變數名稱，例如 `PAID_CONTENT_PASSWORD`
   （名稱要跟 build 程式讀取的變數名完全一致，大小寫也要相同）
5. **Secret** 填密碼或金鑰本身
6. 按 **Add secret** 完成

注意事項：

- Secret 存入後無法再查看原文，只能覆寫或刪除；忘記就重設一個新的，
  並同步更新 build 端與使用者手上的密碼。
- workflow 檔裡以 `${{ secrets.PAID_CONTENT_PASSWORD }}` 引用，
  傳給 build 步驟的環境變數；log 裡 GitHub 會自動遮罩 Secret 值。
- 本地 build 時改用本機環境變數或 `.env` 檔（記得把 `.env` 加進 `.gitignore`，
  不要 commit 上去）。
- 沒設 Secret 就部署，build 可能用程式內的佔位值，等於沒加密；
  上線前確認 Actions 跑的是有 Secret 的那次 build。
