// 收費規則同步 unlisted（琉 2026-12-28）：讀 src/paid-rules.json，
// 試閱話 unlisted:false、收費話 unlisted:true。改規則後跑：node scripts/apply-paid.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const rules = JSON.parse(fs.readFileSync(path.join(root, 'src/paid-rules.json'), 'utf8')).stories;
const dir = path.join(root, 'src/content/blog');

const posts = fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
  const text = fs.readFileSync(path.join(dir, f), 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
  const get = k => fm.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^["']|["']$/g, '') || '';
  return { f, text, series: get('series'), volume: get('volume'), title: get('title'),
           episode: parseFloat(get('episode')) || 0, draft: get('draft') === 'true' };
}).filter(p => !p.draft);

const match = (p, r) => p.series === r.series
  && (!r.volume || p.volume === r.volume)
  && (!r.volumes || r.volumes.includes(p.volume))
  && (!r.volumePrefix || p.volume.startsWith(r.volumePrefix))
  && (!r.titlePrefix || p.title.startsWith(r.titlePrefix))
  && !(r.titleNotPrefix || []).some(t => p.title.startsWith(t));

let changed = 0; const summary = [];
const claimed = new Set();
for (const r of rules) {
  const matched = posts.filter(p => match(p, r) && !claimed.has(p.f));
  matched.forEach(p => claimed.add(p.f));
  const groups = new Map();
  for (const p of matched) {
    const k = r.groupByVolume ? p.volume : r.name;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(p);
  }
  for (const [gname, group] of groups) {
    group.sort((a, b) => a.episode - b.episode || a.f.localeCompare(b.f));
    group.forEach((p, i) => {
      const want = r.unlockSchedule ? (p.episode >= r.unlockSchedule.startEpisode &&
        Date.now() < new Date(r.unlockSchedule.startDate).getTime() + (Math.floor(p.episode)-r.unlockSchedule.startEpisode)*r.unlockSchedule.intervalDays*86400000)
      : r.freeThroughEpisode != null ? p.episode > r.freeThroughEpisode : i >= r.freeEpisodes;
      let text = p.text;
      if (/^unlisted:\s*(true|false)/m.test(text))
        text = text.replace(/^unlisted:\s*(true|false)/m, `unlisted: ${want}`);
      else
        text = text.replace(/^---\n/, `---\nunlisted: ${want}\n`);
      if (/^paid:\s*(true|false)/m.test(text))
        text = text.replace(/^paid:\s*(true|false)/m, `paid: ${want}`);
      else if (want)
        text = text.replace(/^---\n/, `---\npaid: true\n`);
      const trial = !r.unlockSchedule && r.freeThroughEpisode == null && !want && r.freeEpisodes > 0 && group.length > r.freeEpisodes;
      if (/^trial:\s*(true|false)/m.test(text))
        text = text.replace(/^trial:\s*(true|false)/m, `trial: ${trial}`);
      else if (trial)
        text = text.replace(/^---\n/, `---\ntrial: true\n`);
      if (text !== p.text) { fs.writeFileSync(path.join(dir, p.f), text); changed++; }
    });
    const paidN = group.filter((p,i) => r.unlockSchedule ? (p.episode>=r.unlockSchedule.startEpisode && Date.now() < new Date(r.unlockSchedule.startDate).getTime()+(Math.floor(p.episode)-r.unlockSchedule.startEpisode)*r.unlockSchedule.intervalDays*86400000) : r.freeThroughEpisode != null ? p.episode > r.freeThroughEpisode : i >= r.freeEpisodes).length;
    summary.push(`${r.name}《${gname}》共${group.length}話 公開${group.length - paidN} 收費${paidN}`);
  }
}
console.log(summary.join('\n'));
console.log(`unlisted 變更 ${changed} 檔`);
