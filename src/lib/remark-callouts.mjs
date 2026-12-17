// HackMD-style containers: ::: info [custom title] ... :::
// (also accepts :::info and blank lines inside)
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';

const TYPES = {
  info:    { icon: 'ℹ', title: '資訊' },
  success: { icon: '✓', title: '成功' },
  warning: { icon: '⚠', title: '注意' },
  danger:  { icon: '✕', title: '危險' },
  spoiler: { icon: '👁', title: '點擊展開' },
};
const OPEN = /^:::[ \t]*(info|success|warning|danger|spoiler)(?:[ \t]+([^\n]+?))?[ \t]*$/;
const parser = unified().use(remarkParse).use(remarkGfm);

function paraText(node) {
  if (node.type !== 'paragraph' || node.children.length !== 1 || node.children[0].type !== 'text') return null;
  return node.children[0].value;
}
function makeCallout(type, customTitle, inner) {
  const { icon, title } = TYPES[type];
  const label = (customTitle || title).trim();
  return {
    type: 'containerDirective', name: type,
    data: {
      hName: type === 'spoiler' ? 'details' : 'div',
      hProperties: { className: ['callout', `callout-${type}`] },
    },
    children: [
      { type: 'paragraph',
        data: type === 'spoiler'
          ? { hName: 'summary', hProperties: { className: ['callout-title'] } }
          : { hProperties: { className: ['callout-title'] } },
        children: [{ type: 'text', value: `${icon} ${label}` }] },
      ...inner,
    ],
  };
}

export default function remarkCallouts() {
  return (tree) => {
    const out = [];
    const kids = tree.children;
    for (let i = 0; i < kids.length; i++) {
      const text = paraText(kids[i]);
      if (text == null) { out.push(kids[i]); continue; }
      const lines = text.split('\n');
      const m = lines[0].trim().match(OPEN);
      if (!m) { out.push(kids[i]); continue; }
      const [, type, customTitle] = m;
      if (lines.length > 1) {
        // whole container inside one paragraph (no blank lines)
        if (lines[lines.length - 1].trim() !== ':::') { out.push(kids[i]); continue; }
        const innerText = lines.slice(1, -1).join('\n');
        out.push(makeCallout(type, customTitle, parser.parse(innerText).children));
        continue;
      }
      // opening line only: collect nodes until closing :::
      let j = i + 1;
      while (j < kids.length && (paraText(kids[j]) || '').trim() !== ':::') j++;
      if (j >= kids.length) { out.push(kids[i]); continue; }
      out.push(makeCallout(type, customTitle, kids.slice(i + 1, j)));
      i = j;
    }
    tree.children = out;
  };
}
