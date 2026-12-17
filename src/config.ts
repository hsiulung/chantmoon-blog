// 站台設定
export const site = {
  title: '琉的大圖書館',
  url: 'https://blog.chantmoon.loc.cc',
};

// 留言（giscus，GitHub Discussions）——尚未啟用
// 啟用步驟：
// 1. GitHub repo hsiulung/chantmoon-blog → Settings → General → Features 勾選 Discussions
// 2. 安裝 giscus app：https://github.com/apps/giscus （授權此 repo）
// 3. 到 https://giscus.app/zh-TW 填入 repo，取得 repo-id 與 category-id（分類建議 Announcements）
// 4. 把下方 enabled 改 true，填入 repoId / categoryId 後重新部署
// 未啟用（enabled:false 或 ID 為空）時，文章頁不顯示留言區，不會有空框。
export const giscus = {
  enabled: false,
  repo: 'hsiulung/chantmoon-blog',
  repoId: '', // ← giscus.app 取得後填入，勿填假 ID
  category: 'Announcements',
  categoryId: '', // ← giscus.app 取得後填入，勿填假 ID
  mapping: 'pathname',
  reactionsEnabled: '1',
  emitMetadata: '0',
  inputPosition: 'top',
  theme: 'preferred_color_scheme',
  lang: 'zh-TW',
};
