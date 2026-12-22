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
const OPEN = /^:::[ \t]*(info|success|warning|danger|spoiler|timeline)(?:[ \t]+([^\n]+?))?[ \t]*$/;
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


// ::: timeline 直式時間軸：每行「- 日期 | 事件」或「- 日期 事件」
function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  return (node.children || []).map(textOf).join('');
}
function makeTimeline(inner) {
  const items = [];
  for (const node of inner) {
    if (node.type === 'list') {
      for (const li of node.children) items.push(textOf(li).trim());
    } else {
      const t = textOf(node).trim();
      if (t) items.push(...t.split('\n').map(x => x.replace(/^[-*]\s*/, '').trim()).filter(Boolean));
    }
  }
  return {
    type: 'containerDirective', name: 'timeline',
    data: { hName: 'ol', hProperties: { className: ['timeline'] } },
    children: items.map(line => {
      const m = line.match(/^(.+?)\s*[|｜]\s*(.+)$/s) || line.match(/^(\d{4}(?:[-\/]\d{1,2})?(?:[-\/]\d{1,2})?|\d{1,2}月\d{1,2}日?)\s+(.+)$/s);
      const date = m ? m[1].trim() : '';
      const body = m ? m[2].trim() : line;
      const kids = [];
      if (date) kids.push({ type: 'paragraph', data: { hName: 'span', hProperties: { className: ['timeline-date'] } }, children: [{ type: 'text', value: date }] });
      kids.push({ type: 'paragraph', data: { hName: 'span', hProperties: { className: ['timeline-body'] } }, children: [{ type: 'text', value: body }] });
      return { type: 'listItem', data: { hName: 'li', hProperties: { className: ['timeline-item'] } }, children: kids };
    }),
  };
}

export default function remarkCallouts() {
  return (tree) => {
    const out = [];
    const kids = tree.children;
    // 結尾 ::: 緊貼清單最後一項（無空行）時拆出獨立段落
    for (let i = 0; i < kids.length; i++) {
      const node = kids[i];
      if (node.type !== 'list' || !node.children.length) continue;
      const lastLi = node.children[node.children.length - 1];
      const lastPara = lastLi.children[lastLi.children.length - 1];
      const lastText = lastPara?.children?.[lastPara.children.length - 1];
      if (lastText?.type === 'text' && /\n:::\s*$/.test(lastText.value)) {
        lastText.value = lastText.value.replace(/\n:::\s*$/, '');
        kids.splice(i + 1, 0, { type: 'paragraph', children: [{ type: 'text', value: ':::' }] });
      }
    }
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
        out.push(type === 'timeline' ? makeTimeline(parser.parse(innerText).children) : makeCallout(type, customTitle, parser.parse(innerText).children));
        continue;
      }
      // opening line only: collect nodes until closing :::
      let j = i + 1;
      while (j < kids.length && (paraText(kids[j]) || '').trim() !== ':::') j++;
      if (j >= kids.length) { out.push(kids[i]); continue; }
      out.push(type === 'timeline' ? makeTimeline(kids.slice(i + 1, j)) : makeCallout(type, customTitle, kids.slice(i + 1, j)));
      i = j;
    }
    tree.children = out;
  };
}
