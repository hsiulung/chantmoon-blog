// HackMD 式增強：劇透 ||..||、裸網址抓標題、單列 URL og 卡、檔案內嵌、
// {%youtube%} 等嵌入、mermaid、程式碼行號＋複製。抓標題有快取＋逾時＋降級。
import fs from 'node:fs';
import path from 'node:path';

const CACHE_FILE = path.join(process.cwd(), '.url-title-cache.json');
let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch {}
let cacheDirty = false;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const trunc = (s, n = 40) => s.length > n ? s.slice(0, n) + '…' : s;

async function fetchMeta(url) {
  if (cache[url]) return cache[url];
  let meta = null;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 2500);
    const res = await fetch(url, { signal: ctrl.signal, headers: { 'user-agent': 'Mozilla/5.0 (chantmoon-blog build)' } });
    clearTimeout(t);
    if (res.ok) {
      const html = (await res.text()).slice(0, 200000);
      const pick = re => { const m = html.match(re); return m ? m[1].replace(/\s+/g, ' ').trim() : ''; };
      meta = {
        title: pick(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
          || pick(/<title[^>]*>([^<]+)<\/title>/i),
        desc: pick(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i),
        image: pick(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i),
      };
      if (!meta.title) meta = null;
    }
  } catch { meta = null; }
  cache[url] = meta; cacheDirty = true;
  return meta;
}

const URL_RE = /https?:\/\/[^\s<>"')\]]+/g;
const html = value => ({ type: 'html', value });

function embedHtml(kind, arg) {
  const a = esc(arg.trim());
  if (kind === 'youtube') return `<div class="embed embed-video"><iframe src="https://www.youtube-nocookie.com/embed/${a}" title="YouTube" loading="lazy" allowfullscreen referrerpolicy="no-referrer"></iframe></div>`;
  if (kind === 'pdf') return `<div class="embed embed-pdf"><iframe src="${a}" title="PDF" loading="lazy"></iframe><p><a href="${a}">下載 PDF</a></p></div>`;
  if (kind === 'audio') return `<div class="embed"><audio controls preload="none" src="${a}"></audio></div>`;
  if (kind === 'video') return `<div class="embed embed-video"><video controls preload="none" src="${a}"></video></div>`;
  return null;
}

export default function remarkEnhance() {
  return async (tree) => {
    const jobs = [];
    const walk = (node, parent, index) => {
      if (!node || typeof node !== 'object') return;
      // 程式碼：mermaid / 行號＋複製（```js= 或 ```js=5）
      if (node.type === 'code') {
        const meta = node.meta || '';
        if (node.lang === 'mermaid') {
          parent.children[index] = html(`<div class="mermaid-wrap"><pre class="mermaid">${esc(node.value)}</pre></div>`);
          return;
        }
        const m = meta.match(/^=(\d+)?/);
        const start = m && m[1] ? parseInt(m[1], 10) : 1;
        const showNums = !!m;
        const lines = node.value.split('\n');
        const body = lines.map((l, i) =>
          `<span class="code-line">${showNums ? `<span class="line-no">${start + i}</span>` : ''}<span>${esc(l) || ' '}</span></span>`).join('');
        parent.children[index] = html(
          `<div class="code-block"><button class="copy-btn" type="button" data-copy aria-label="複製程式碼" title="複製"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg></button><pre><code class="language-${esc(node.lang || 'text')}">${body}</code></pre></div>`);
        return;
      }
      // 圖片語法指到影音/PDF → 內嵌播放器
      if (node.type === 'image') {
        const ext = (node.url.split('?')[0].split('.').pop() || '').toLowerCase();
        const kind = { mp3: 'audio', ogg: 'audio', wav: 'audio', mp4: 'video', webm: 'video', pdf: 'pdf' }[ext];
        if (kind) { parent.children[index] = html(embedHtml(kind, node.url)); return; }
      }
      if (node.type === 'paragraph') {
        const only = node.children.length === 1 ? node.children[0] : null;
        const text = only && only.type === 'text' ? only.value.trim()
          : only && only.type === 'link' && only.children[0]?.value === only.url ? only.url : null;
        if (text) {
          const em = text.match(/^\{%\s*(youtube|pdf|audio|video)\s+([^%]+)%\}$/);
          if (em) { const h = embedHtml(em[1], em[2]); if (h) { parent.children[index] = html(h); return; } }
          // 單獨一列裸 URL → og 預覽卡（抓不到降級簡單連結卡）
          if (/^https?:\/\/\S+$/.test(text)) {
            const url = text;
            jobs.push(fetchMeta(url).then(meta => {
              parent.children[index] = html(meta
                ? `<a class="og-card" href="${esc(url)}">${meta.image ? `<img src="${esc(meta.image)}" alt="" loading="lazy">` : ''}<span class="og-body"><span class="og-title">${esc(trunc(meta.title, 60))}</span>${meta.desc ? `<span class="og-desc">${esc(trunc(meta.desc, 90))}</span>` : ''}<span class="og-url">${esc(new URL(url).hostname)}</span></span></a>`
                : `<a class="og-card og-simple" href="${esc(url)}"><span class="og-body"><span class="og-title">${esc(trunc(url, 60))}</span></span></a>`);
            }));
            return;
          }
        }
      }
      if (node.type === 'link' && node.children.length === 1
          && node.children[0].type === 'text' && node.children[0].value === node.url
          && /^https?:\/\//.test(node.url)) {
        const slot = node;
        jobs.push(fetchMeta(node.url).then(meta => {
          slot.children[0].value = meta?.title ? trunc(meta.title) : trunc(node.url);
        }));
        return;
      }
      // 文字節點：劇透 ||..|| 與句中裸網址抓標題
      if (node.type === 'text' && parent && parent.type !== 'link') {
        const val = node.value;
        if (val.includes('||') || /https?:\/\//.test(val)) {
          const parts = [];
          const re = /\|\|([^|]+)\|\||(https?:\/\/[^\s<>"')\]]+)/g;
          let last = 0, m; const pending = [];
          while ((m = re.exec(val))) {
            if (m.index > last) parts.push({ type: 'text', value: val.slice(last, m.index) });
            if (m[1] !== undefined) {
              parts.push(html(`<span class="spoiler" tabindex="0" title="點擊揭露">${esc(m[1])}</span>`));
            } else {
              const url = m[2]; const slot = { type: 'link', url, children: [{ type: 'text', value: trunc(url) }] };
              parts.push(slot);
              pending.push(fetchMeta(url).then(meta => { if (meta?.title) slot.children[0].value = trunc(meta.title); }));
            }
            last = m.index + m[0].length;
          }
          if (last < val.length) parts.push({ type: 'text', value: val.slice(last) });
          if (parts.length) { parent.children.splice(index, 1, ...parts); jobs.push(...pending); return 'spliced'; }
        }
      }
      if (node.children) {
        for (let i = 0; i < node.children.length; i++) {
          if (walk(node.children[i], node, i) === 'spliced') i += 2;
        }
      }
    };
    walk(tree, null, 0);
    await Promise.all(jobs);
    if (cacheDirty) { try { fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 1)); } catch {} }
  };
}
