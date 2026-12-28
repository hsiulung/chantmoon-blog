// 收費故事判定（琉 2026-12-28：unlisted＋密碼，開頭試閱、後段收費）
// 規則正本 src/paid-rules.json；scripts/apply-paid.mjs 用同一份同步 frontmatter unlisted。
import rules from '../paid-rules.json';

export type PaidRule = (typeof rules.stories)[number] & {
  volume?: string; volumePrefix?: string; titlePrefix?: string;
  titleNotPrefix?: string[]; groupByVolume?: boolean;
};

const matchRule = (p: any, r: PaidRule) =>
  p.data.series === r.series
  && (r.volume ? p.data.volume === r.volume : true)
  && (r.volumePrefix ? (p.data.volume || '').startsWith(r.volumePrefix) : true)
  && (r.titlePrefix ? (p.data.title || '').startsWith(r.titlePrefix) : true)
  && !(r.titleNotPrefix || []).some((t: string) => (p.data.title || '').startsWith(t));

// 同一故事群組（後傳以冊為單位，每篇各留試閱）；話序 episode → id
export function paidInfo(post: any, allNonDraft: any[]) {
  const rule = (rules.stories as PaidRule[]).find(r => matchRule(post, r));
  if (!rule) return null;
  const group = allNonDraft
    .filter(p => matchRule(p, rule) && (!rule.groupByVolume || p.data.volume === post.data.volume))
    .sort((a, b) => (a.data.episode - b.data.episode) || a.id.localeCompare(b.id));
  const idx = group.findIndex(p => p.id === post.id);
  if (idx < 0) return null;
  return {
    rule, group, idx,
    isPaid: idx >= rule.freeEpisodes,
    isLastFree: idx === rule.freeEpisodes - 1 && group.length > rule.freeEpisodes,
    firstPaid: group[rule.freeEpisodes] || null,
    prevInGroup: idx > 0 ? group[idx - 1] : null,
    nextInGroup: idx < group.length - 1 ? group[idx + 1] : null,
  };
}
