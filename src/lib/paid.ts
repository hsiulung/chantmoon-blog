// 收費故事判定（琉 2026-12-28：unlisted＋密碼，開頭試閱、後段收費）
// 規則正本 src/paid-rules.json；scripts/apply-paid.mjs 用同一份同步 frontmatter unlisted。
import rules from '../paid-rules.json';

export type PaidRule = (typeof rules.stories)[number] & {
  volume?: string; volumes?: string[]; volumePrefix?: string; titlePrefix?: string; freeThroughEpisode?: number;
  titleNotPrefix?: string[]; groupByVolume?: boolean; unlockSchedule?: {startEpisode:number;startDate:string;intervalDays:number};
};

const matchRule = (p: any, r: PaidRule) =>
  p.data.series === r.series
  && (r.volume ? p.data.volume === r.volume : true)
  && (r.volumes ? r.volumes.includes(p.data.volume) : true)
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
  const through = (rule as PaidRule).freeThroughEpisode;
  const sched = (rule as PaidRule).unlockSchedule;
  const lockedByDate = (ep:number) => !!sched && ep >= sched.startEpisode &&
    Date.now() < new Date(sched.startDate).getTime() + (Math.floor(ep)-sched.startEpisode)*sched.intervalDays*86400000;
  const isPaid = sched ? lockedByDate(post.data.episode||0)
    : through != null ? (post.data.episode || 0) > through : idx >= rule.freeEpisodes;
  const firstPaid = sched ? group.find(p => lockedByDate(p.data.episode||0)) || null
    : through != null ? group.find(p => (p.data.episode || 0) > through) || null : group[rule.freeEpisodes] || null;
  return {
    rule, group, idx,
    isPaid,
    isLastFree: !isPaid && !!firstPaid && group[idx + 1] === firstPaid,
    firstPaid,
    prevInGroup: idx > 0 ? group[idx - 1] : null,
    nextInGroup: idx < group.length - 1 ? group[idx + 1] : null,
  };
}
