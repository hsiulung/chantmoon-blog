---
title: GitHub 同步除錯指南
description: VS Code 同步 GitHub 失敗時的錯誤判讀、認證重登、衝突救急與同步前檢查清單。
pubDate: '2026-12-24'
tags:
- 技術/工具
category: 技術/工具
episode: 0
r18: false
---


VS Code 同步 GitHub 失敗時，先看錯誤訊息，對照下表找到類型，再照步驟處理。

---

## 1. 先看錯誤訊息：判讀表

VS Code 跳出的錯誤通常長這樣：`Git: ...` 或 `Failed to push...`。把關鍵字對照下表：

| 錯誤關鍵字 | 類型 | 意思 | 先做什麼 |
|---|---|---|---|
| `Authentication failed` / `403` / `Permission denied` | 認證失敗 | 登入過期或權限不足 | 第 4 節重新登入 |
| `Repository not found` | 權限／網址 | 私人 repo 沒權限，或 remote 網址錯 | 第 5 節檢查 |
| `non-fast-forward` / `Updates were rejected` / `fetch first` | 遠端有新東西 | 別人推了你還沒拉的 | 先 Pull，再 Push（第 3 節） |
| `CONFLICT` / `Automatic merge failed` | 合併衝突 | 同一檔案兩邊都改了 | 第 6 節救急流程 |
| `File ... is ... MB; this exceeds GitHub's file size limit` | 檔案過大 | 單檔超過 100MB | 移出 repo 或用 LFS（第 7 節） |
| `LF will be replaced by CRLF` | 換行符警告 | Windows／Linux 換行不同 | 通常只是警告，不用理（第 7 節） |
| `Git LFS` / `smudge filter` 失敗 | LFS 問題 | 大檔指標抓不到 | 第 7 節 |
| `Unable to access ... Could not resolve host` / `Connection timed out` | 網路／代理 | 連不上 GitHub | 檢查網路、VPN、代理設定 |
| `index.lock` / `Unable to create ...lock` | 鎖檔殘留 | 上次 git 沒正常結束，或 Drive 同步干擾 | 第 7 節 |
| 檔案莫名變動、一直顯示 modified | Drive 同步干擾 | repo 放在 Google Drive 同步目錄 | 把 repo 移出 Drive（第 7 節） |

看不到完整錯誤時：VS Code 下方「輸出（Output）」面板 → 右上角下拉選 **Git**，完整日誌都在那裡。複製最後幾行留著查。

---

## 2. VS Code Source Control 面板操作

左邊第三個圖示（分叉形狀）就是 Source Control 面板。日常只用這幾個：

1. **看狀態**：面板列出改過的檔案。`M`＝修改、`U`＝新檔（未追蹤）、`D`＝刪除。點檔案看差異（左舊右新）。
2. **暫存（Stage）**：檔案右邊的 `+`。暫存＝「這次 commit 要包含它」。
3. **Commit**：上方訊息框寫一句話說明改了什麼，按 `✓ Commit`。
4. **同步（Sync）**：面板上方 `...` 選單或狀態列的同步圖示。Sync ＝ 先 Pull 再 Push，一次做完。
5. **Pull／Push 分開做**：`...` 選單裡有 Pull、Push。**建議分開**：先 Pull 確認沒衝突，再 Push，出錯時比較知道卡在哪一步。

狀態列左下角會顯示：分支名、↓待拉數量、↑待推數量。看到 ↓ 有數字＝遠端有新東西，先 Pull。

### 輸出日誌怎麼看
- `檢視 → 輸出`（或 `Ctrl+Shift+U`）→ 下拉選 **Git**。
- 每次 Pull／Push 的完整指令和錯誤都在這裡，找最後一段 `>` 開頭的指令和它下面的錯誤行。

---

## 3. 終端機診斷指令（VS Code 內建終端機）

面板搞不定的時候，用終端機最清楚。VS Code 裡按 `` Ctrl+` `` 開終端機，確認路徑在 repo 資料夾裡，然後依序：

```bash
git status          # 現在什麼狀態：哪個分支、哪些檔案改了、有沒有衝突
git remote -v       # 遠端網址對不對（應該是 github.com/你的帳號/你的-repo）
git fetch           # 只下載遠端最新資訊，不動你的檔案（安全，隨時可跑）
git log --oneline -5        # 最近 5 次 commit
git log --oneline HEAD..origin/main   # 遠端有、你還沒有的 commit（待拉清單）
```

日常同步標準流程：

```bash
git pull            # 先拉最新（有衝突會在這裡爆，照第 6 節處理）
# ...改檔案...
git add .           # 暫存全部改動
git commit -m "說明改了什麼"
git push            # 推上去
```

`git status` 的判讀：
- `Your branch is behind 'origin/main' by N commits` → 先 `git pull`。
- `Your branch is ahead ... by N commits` → 可以 `git push`。
- `have diverged` → 兩邊都有新 commit，先 pull 合併再 push。
- `Unmerged paths` → 衝突中，照第 6 節。
- `nothing to commit, working tree clean` → 乾淨，沒事。

---

## 4. 認證失敗：重新登入

重要前提：**GitHub 帳號不支援密碼登入 git**。VS Code 問你密碼時不要打 GitHub 密碼，要用瀏覽器授權或 token。

### 方法 A：VS Code 重新授權（推薦）
1. VS Code 左下角頭像圖示 → 看 GitHub 帳號是否登入，登出再登入。
2. 登入會開瀏覽器到 GitHub 授權頁，按 Authorize。
3. 回 VS Code 再試 Pull。

### 方法 B：Personal Access Token（PAT）
1. GitHub 網站 → Settings → Developer settings → Personal access tokens → 產生新 token，權限勾 `repo`。
2. git 問密碼時，帳號打你的 GitHub 帳號、密碼貼 token（不是 GitHub 密碼）。
3. Windows 會把 token 存進認證管理員，之後不用再打。

### 認證一直失敗的排查
- 系統時間不對會讓授權失效：檢查 Windows 時間是否自動同步。
- 公司／學校網路擋 GitHub：換網路或關 VPN 試。
- 認證管理員存了舊 token：Windows「認證管理員」→ 找 `git:https://github.com` 刪除，再重新 Pull 觸發登入。

---

## 5. 私人 repo 權限檢查

私人 repo，沒權限時錯誤會偽裝成 `Repository not found`（GitHub 不讓外人知道它存在）。

檢查清單：
1. 瀏覽器登入 GitHub，打開 `github.com/你的帳號/你的-repo`，看得到＝帳號有權限。
2. VS Code 登入的帳號是不是同一個（左下角頭像確認）。
3. `git remote -v` 網址是否正確：`https://github.com/你的帳號/你的-repo.git`。
4. 協作者推不上去時，檢查 repo Settings → Collaborators 裡有沒有他們、權限是不是 Write。

---

## 6. 救急流程：衝突、搞砸了怎麼辦

### 合併衝突（CONFLICT）
檔案裡會出現這種標記：

```
<<<<<<< HEAD
你改的內容
=======
對方改的內容
>>>>>>> origin/main
```

處理：打開檔案，決定保留哪邊（或兩邊合併），把標記行刪掉，存檔，然後：

```bash
git add <檔案>
git commit -m "解衝突"
git push
```

VS Code 會在衝突檔案上方顯示按鈕：Accept Current（用我的）／Accept Incoming（用對方的）／Accept Both（都留），點完記得存檔＋commit。

### 改到一半要先拉最新（stash）
```bash
git stash           # 把改到一半的東西先收起來
git pull            # 拉最新
git stash pop       # 把東西拿回來（可能小衝突，照上面解）
```

### 怕搞砸，先備份分支
```bash
git branch backup-日期   # 在目前位置存一個還原點
```
之後不管怎麼弄，`git checkout backup-日期` 都回得來。

### 絕對不要
- **不要 `git push --force`**：會覆蓋別人的 commit，別人推的東西會消失。
- 不要刪 `.git` 資料夾：刪了歷史全沒。
- 不要在衝突沒解完時一直按 Sync：會越疊越亂。先 `git status` 看清楚。

---

## 7. 其他常見問題

**檔案過大（>100MB）**：GitHub 拒收。圖片先壓（blog 有 `npm run compress:images`），影片／大檔放 Drive，repo 只放連結。已 commit 進去的大檔要從歷史移除，先備份再處理，不要自己硬來。

**換行符警告**：`LF will be replaced by CRLF` 只是提醒，同步照常成功。想清掉：`git config --global core.autocrlf true`（Windows 建議值）。

**LFS**：repo 若用了 Git LFS，clone 後要先裝 Git LFS 並 `git lfs pull`，不然大檔只會是文字指標。遇到 LFS 錯誤先確認這檔是不是該進 repo。

**Drive 同步干擾**：repo 資料夾放在 Google Drive 同步目錄裡，Drive 會同步 `.git` 內部檔案，造成鎖檔、檔案莫名 modified、同步失敗。解法：repo 移到本機一般資料夾（如 `C:\Users\你\repos\你的-repo`），Drive 只放備份和素材。

**index.lock 殘留**：確定沒有 git 正在跑之後，刪掉 `.git/index.lock` 再重試。

**代理問題**：公司網路需要代理時 `git config --global http.proxy http://代理:port`；不需要時 `git config --global --unset http.proxy` 清掉舊設定（舊代理設定是常見的連不上原因）。

---

## 8. 同步前檢查清單（每次推之前 30 秒）

- [ ] `git status` 看過：分支對、改動都是預期的
- [ ] 先 Pull 過（↓ 數字歸零）
- [ ] 沒有超過 100MB 的檔案混進來（圖片壓過了）
- [ ] commit 訊息寫了改什麼
- [ ] repo 不在 Drive 同步目錄裡
- [ ] 內容和程式分開 commit（文章一批、設定一批）

---

## FAQ

**Q：Sync 按下去轉很久沒反應？**
看輸出日誌（第 2 節）最後一行卡在哪。常見是網路或認證跳窗被擋在後面，檢查工作列有沒有瀏覽器授權視窗。

**Q：Pull 說 `Please commit your changes or stash them`？**
你有改到一半的檔案擋住 Pull。先 commit，或 `git stash` 收起來（第 6 節）。

**Q：Push 被拒 `non-fast-forward`？**
遠端有你沒有的 commit。先 `git pull` 合併，再 push。不要 force。

**Q：檔案明明沒改，卻一直顯示 modified？**
多半是換行符或 Drive 同步。`git diff <檔案>` 看差在哪；整檔換行差異就設 `core.autocrlf`；在 Drive 裡就移出來。

**Q：VS Code 一直問帳號密碼？**
認證沒存成功。照第 4 節方法 A 重新授權，或刪認證管理員舊紀錄再登入。密碼欄要填 token，不是 GitHub 密碼。

**Q：跟協作者同時改了同一檔案？**
後推的人會遇到衝突，照第 6 節解。預防：改之前先 Pull、大改先開 Issue 認領。

**Q：搞砸了，東西還在嗎？**
只要 commit 過，幾乎都救得回來。先 `git status`＋`git log --oneline -5`，先備份分支，不要自己亂刪亂 force。

**Q：錯誤訊息看不懂？**
複製完整錯誤（輸出日誌 Git 那頁最後一段）對照第 1 節判讀表。
