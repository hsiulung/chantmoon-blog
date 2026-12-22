// Hexo (Stellar) tag plugins → HTML: link card, timeline, folding, quote,
// mark/psw/u/emp/wavy/del/sup/sub/kbd/copy/image/youtube. Code blocks untouched.
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const COLORS={red:'#e5484d',orange:'#f76b15',yellow:'#ffb224',green:'#46a758',cyan:'#12a594',blue:'#0091ff',purple:'#8e4ec6',light:'#e8e2d4',dark:'#3e3a33'};

function linkCard(args){
  const icon=(args.match(/icon:(\S+)/)||[])[1];
  const rest=args.replace(/icon:\S+/,'').trim().split(/\s+/);
  const url=rest[0]; if(!/^https?:\/\//.test(url||'')) return null;
  const title=rest[1]||url, desc=rest.slice(2).join(' ');
  return `<a class="hexo-link-card" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon?`<img class="hexo-link-icon" src="${esc(icon)}" alt="" loading="lazy">`:''}<span class="hexo-link-body"><span class="hexo-link-title">${esc(title)}</span>${desc?`<span class="hexo-link-desc">${esc(desc)}</span>`:''}<span class="hexo-link-url">${esc(url.replace(/^https?:\/\//,''))}</span></span></a>`;
}
function inlineTag(name,args){
  args=args.trim();
  const color=(args.match(/color:(\w+)/)||[])[1];
  const text=esc(args.replace(/color:\w+/,'').trim());
  switch(name){
    case 'link': return linkCard(args);
    case 'mark': return `<mark class="hexo-mark"${color&&COLORS[color]?` style="background:${COLORS[color]}33;box-shadow:inset 0 -0.45em ${COLORS[color]}55"`:''}>${text}</mark>`;
    case 'psw': return `<span class="hexo-psw" title="點擊顯示">${text}</span>`;
    case 'u': return `<u class="hexo-u">${text}</u>`;
    case 'emp': return `<span class="hexo-emp">${text}</span>`;
    case 'wavy': return `<span class="hexo-wavy">${text}</span>`;
    case 'del': return `<del>${text}</del>`;
    case 'sup': return `<sup${color&&COLORS[color]?` style="color:${COLORS[color]}"`:''}>${text}</sup>`;
    case 'sub': return `<sub>${text}</sub>`;
    case 'kbd': return `<kbd class="hexo-kbd">${text}</kbd>`;
    case 'copy': { const t=esc(args.replace(/^(width:\w+|git:\w+)\s+/,'')); return `<span class="hexo-copy"><code>${t}</code></span>`; }
    case 'image': { const [src,...r]=args.split(/\s+/); const cap=esc(r.join(' ').replace(/download:\S+/,'').trim());
      return /^https?:\/\//.test(src)?`<figure class="hexo-image"><img src="${esc(src)}" alt="${cap}" loading="lazy">${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`:null; }
    case 'youtube': { const id=args.split(/\s+/)[0];
      return /^[\w-]{6,}$/.test(id)?`<div class="hexo-video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(id)}" loading="lazy" allowfullscreen title="YouTube"></iframe></div>`:null; }
    default: return null;
  }
}
const INLINE=/\{%\s*(link|mark|psw|u|emp|wavy|del|sup|sub|kbd|copy|image|youtube)\s+([^%]*?)%\}/g;

const serialize=c=>c.type==='text'?c.value:c.type==='link'?c.url:c.type==='inlineCode'?c.value:(c.children||[]).map(serialize).join('');
function transformInline(node){
  if(!node.children) return;
  if(node.type==='paragraph'){
    const raw=node.children.map(serialize).join('');
    if(raw.includes('{%')){
      const parts=[];let last=0,m;INLINE.lastIndex=0;
      while((m=INLINE.exec(raw))){const h=inlineTag(m[1],m[2]);if(h==null)continue;
        if(m.index>last)parts.push({type:'text',value:raw.slice(last,m.index)});
        parts.push({type:'html',value:h});last=m.index+m[0].length;}
      if(parts.length){if(last<raw.length)parts.push({type:'text',value:raw.slice(last)});node.children=parts;return;}
    }
  }
  node.children=node.children.flatMap(c=>{
    if(c.type==='text'&&c.value.includes('{%')){
      const parts=[]; let last=0,m; INLINE.lastIndex=0;
      while((m=INLINE.exec(c.value))){
        const html=inlineTag(m[1],m[2]); if(html==null) continue;
        if(m.index>last) parts.push({type:'text',value:c.value.slice(last,m.index)});
        parts.push({type:'html',value:html}); last=m.index+m[0].length;
      }
      if(!parts.length) return [c];
      if(last<c.value.length) parts.push({type:'text',value:c.value.slice(last)});
      return parts;
    }
    if(c.type!=='code'&&c.type!=='inlineCode') transformInline(c);
    return [c];
  });
}
const paraText=n=>n.type==='paragraph'&&n.children.length===1&&n.children[0].type==='text'?n.children[0].value.trim():null;
const htmlNode=v=>({type:'html',value:v});

export default function remarkHexoTags(){
  return tree=>{
    const out=[],kids=tree.children;
    for(let i=0;i<kids.length;i++){
      const t=paraText(kids[i]);
      const open=t&&t.match(/^\{%\s*(folding|quote|timeline)\s*([^%]*?)%\}$/);
      if(open){
        const [,kind,args]=open; let j=i+1; const inner=[];
        while(j<kids.length){ const e=paraText(kids[j]);
          if(e&&new RegExp(`^\\{%\\s*end${kind}\\s*%\\}$`).test(e)) break;
          inner.push(kids[j]); j++; }
        if(j<kids.length){
          if(kind==='folding'){
            const title=esc(args.replace(/(child:\w+|open:\w+|color:\w+)/g,'').trim()||'展開');
            out.push(htmlNode(`<details class="hexo-folding"${/open:true/.test(args)?' open':''}><summary>${title}</summary>`),...inner,htmlNode('</details>'));
          } else if(kind==='quote'){
            out.push(htmlNode('<blockquote class="hexo-quote">'),...inner,htmlNode('</blockquote>'));
          } else { // timeline: <!-- node Title --> … <!-- endnode -->
            out.push(htmlNode('<div class="hexo-timeline">'));
            for(const n of inner){
              const v=n.type==='html'?n.value:paraText(n);
              const node=v&&v.match(/<!--\s*node\s+(.+?)\s*-->/);
              if(node){ out.push(htmlNode(`<div class="hexo-timeline-node"><div class="hexo-timeline-title">${esc(node[1])}</div><div class="hexo-timeline-body">`)); continue; }
              if(v&&/<!--\s*endnode\s*-->/.test(v)){ out.push(htmlNode('</div></div>')); continue; }
              out.push(n);
            }
            out.push(htmlNode('</div>'));
          }
          i=j; continue;
        }
      }
      out.push(kids[i]);
    }
    tree.children=out;
    transformInline(tree);
  };
}
