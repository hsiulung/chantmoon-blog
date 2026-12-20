// 標題去重：內文首個 H1 與 frontmatter title 相同（正規化後）就移除，
// 避免 TG 丟 md 時頁面標題與內文標題重複出現。
const normalize = s => String(s || '')
  .normalize('NFKC')
  .toLowerCase()
  .replace(/[\s\p{P}\p{S}]+/gu, '');

const textOf = node => {
  if (!node || typeof node !== 'object') return '';
  if (typeof node.value === 'string') return node.value;
  if (Array.isArray(node.children)) return node.children.map(textOf).join('');
  return '';
};

export default function remarkDedupeTitle() {
  return (tree, file) => {
    const title = file?.data?.astro?.frontmatter?.title;
    if (!title || !Array.isArray(tree.children)) return;
    const idx = tree.children.findIndex(n => n.type === 'heading' && n.depth === 1);
    if (idx === -1) return;
    if (normalize(textOf(tree.children[idx])) === normalize(title)) {
      tree.children.splice(idx, 1);
    }
  };
}
