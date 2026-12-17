// 站台設定
export const site = {
  title: '琉的大圖書館',
  url: 'https://blog.chantmoon.loc.cc',
};

// 留言（Cusdis，免登入留言）
// 啟用步驟：
// 1. 到 https://cusdis.com 註冊帳號
// 2. 建立網站（填 blog.chantmoon.loc.cc），取得 App ID
// 3. 把下方 appId 填入、enabled 改 true 後重新部署
// 未啟用（enabled:false 或 appId 為空）時，文章頁顯示「留言功能準備中」。
export const cusdis = {
  enabled: false,
  host: 'https://cusdis.com',
  appId: '',
  theme: 'auto', // 跟隨深淺色（light / dark / auto）
};
