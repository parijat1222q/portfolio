// Live merged-PR data from GitHub, cached for one day (ISR). Falls back to the
// last known values in data.js when the API fails or is rate limited.
import { openSource, stats } from './data';

const USER = 'parijat1222q';
const QUERY = `is:pr author:${USER} is:merged is:public -user:${USER}`;
const DAY = 60 * 60 * 24;

export const FALLBACK = {
  prCount: 36,
  repoCount: 25,
  cards: openSource,
  live: false,
};

export async function getMergedPrs() {
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'parijat-portfolio' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const url = `https://api.github.com/search/issues?q=${encodeURIComponent(QUERY)}&sort=updated&order=desc&per_page=100`;
    const res = await fetch(url, { headers, next: { revalidate: DAY } });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const data = await res.json();
    const items = Array.isArray(data.items) ? data.items : [];
    if (!items.length || typeof data.total_count !== 'number') throw new Error('empty');

    const repoOf = (i) => i.repository_url.split('/repos/')[1];
    const repos = new Set(items.map(repoOf));
    const sorted = [...items]
      .filter((i) => i.pull_request?.merged_at && !/^sign (the )?cla/i.test(i.title))
      .sort((a, b) => new Date(b.pull_request.merged_at) - new Date(a.pull_request.merged_at));
    const seen = new Set();
    const cards = [];
    for (const i of sorted) {
      const repo = repoOf(i);
      if (seen.has(repo)) continue;
      seen.add(repo);
      cards.push({ repo, pr: i.number, title: i.title, href: i.html_url, merged: i.pull_request.merged_at });
      if (cards.length === 6) break;
    }
    if (cards.length < 4) throw new Error('too few cards');
    return {
      prCount: data.total_count,
      repoCount: items.length === data.total_count ? repos.size : FALLBACK.repoCount,
      cards,
      live: true,
    };
  } catch {
    return FALLBACK;
  }
}

export function buildStats(prCount, repoCount) {
  return stats.map((s, i) => (i === 0 ? { ...s, value: String(prCount), note: `across ${repoCount} open source projects` } : s));
}
