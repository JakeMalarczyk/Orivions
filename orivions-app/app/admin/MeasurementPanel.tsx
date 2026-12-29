'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Empty, Panel, pct, StatCard, th } from './ui';

// "How we measure click-through": one place that joins the three layers of the funnel.
//   1. In search results: impressions, clicks, CTR, position (Search Console / Bing, logged weekly in seo_metrics).
//   2. In AI answers: citation rate (geo_checks, logged weekly) and visits from AI engines (our tracker, medium = 'ai').
//   3. On the site: visitors, CTA clickers, converters per channel (admin_campaigns(), live, cookieless).
// Channel grouping uses the medium that lib/analytics.ts derives from the referrer or utm tags.

export interface SearchMetric {
  day: string;
  channel: 'google' | 'bing' | 'other';
  impressions: number | null;
  clicks: number | null;
  avg_position: number | null;
}
export interface CitationCheck {
  checked_on: string;
  engine: string;
  cited: boolean;
  mentioned: boolean;
}

interface Channel {
  source: string;
  medium: string;
  visitors: number;
  views: number;
  clickers: number;
  converters: number;
  conversions: number;
}
interface Campaigns {
  days: number;
  totals: { visitors: number; views: number; clickers: number; clicks: number; outbound: number; converters: number; conversions: number };
  channels: Channel[];
}

type Group = 'organic' | 'ai' | 'social' | 'email' | 'referral' | 'direct' | 'other';

const GROUPS: { id: Group; label: string; hint: string }[] = [
  { id: 'organic', label: 'Search engines', hint: 'Google, Bing, DuckDuckGo and other search referrers' },
  { id: 'ai', label: 'AI answer engines', hint: 'ChatGPT, Perplexity, Claude, Gemini, Copilot' },
  { id: 'social', label: 'Social', hint: 'X, LinkedIn, Reddit, Telegram, Discord' },
  { id: 'email', label: 'Email and DMs', hint: 'utm_medium email or dm, outreach links with ?ref=m<id>' },
  { id: 'referral', label: 'Other websites', hint: 'Directories, newsletters, blogs that link to us' },
  { id: 'direct', label: 'Direct', hint: 'Typed URL, bookmarks, apps that hide the referrer' },
  { id: 'other', label: 'Other tagged', hint: 'Any other utm_medium' },
];

function groupOf(c: Channel): Group {
  const m = c.medium.toLowerCase();
  if (!m && c.source === 'Direct') return 'direct';
  if (m === 'organic' || m === 'search' || m === 'cpc') return 'organic';
  if (m === 'ai') return 'ai';
  if (m === 'social') return 'social';
  if (m === 'email' || m === 'dm' || m === 'newsletter') return 'email';
  if (m === 'referral' || !m) return 'referral';
  return 'other';
}

const DEFINITIONS: { metric: string; formula: string; source: string; cadence: string }[] = [
  {
    metric: 'Search CTR',
    formula: 'Clicks ÷ impressions in search results',
    source: 'Google Search Console > Performance and Bing Webmaster > Search performance, last 7 days, logged in "Search results log"',
    cadence: 'Weekly, Monday',
  },
  {
    metric: 'Average position',
    formula: 'Average rank of our best result per query',
    source: 'Search Console and Bing, same log',
    cadence: 'Weekly',
  },
  {
    metric: 'Indexed pages',
    formula: 'Pages Google reports as indexed',
    source: 'Search Console > Pages',
    cadence: 'Weekly',
  },
  {
    metric: 'AI citation rate',
    formula: 'Checks where orivions.com is linked as a source ÷ all checks, last 30 days',
    source: 'GEO tracker below: the same prompts asked in a fresh chat in each engine',
    cadence: 'Weekly',
  },
  {
    metric: 'AI referral visitors',
    formula: 'Visitors whose referrer is an AI engine',
    source: 'Our tracker, live (channel "AI answer engines" above)',
    cadence: 'Live, review weekly',
  },
  {
    metric: 'On-site click-through',
    formula: 'Visitors who clicked at least one tracked call to action ÷ visitors',
    source: 'Our tracker, live. A CTA click is a click on a button marked data-cta or on any internal link to Smart Match, providers, category pages, tools, the proposal generator, contact or login. Links to other sites count as outbound clicks, not CTAs',
    cadence: 'Live, review weekly',
  },
  {
    metric: 'Conversion rate',
    formula: 'Visitors who completed Smart Match, a shortlist request, a provider message, the waitlist or sign up ÷ visitors',
    source: 'Our tracker, live, server-side form events',
    cadence: 'Live, review weekly',
  },
  {
    metric: 'Click-through per page and per CTA',
    formula: 'Same formula, split by landing page and by button',
    source: 'Campaigns tab: Pages and Calls to action tables',
    cadence: 'Monthly',
  },
];

const ROUTINE = [
  'Search Console > Performance > last 7 days: copy impressions, clicks and average position into the Search results log (channel Google). Add indexed pages from Pages.',
  'Bing Webmaster > Search performance: the same numbers, channel Bing.',
  'Ask each AI engine the GEO prompts in a fresh chat and log cited, mentioned or no. In the note, write who was cited instead.',
  'Run the site audit and fix new errors.',
  'Read the funnel above. Pick the one page with the most impressions and the lowest CTR in Search Console > Pages and rewrite its title and description. Note the date in the checklist.',
  'Update checklist statuses.',
];

const NOT_COUNTED =
  'Not counted: our own browsers (anyone who opened /admin, or any page with ?notrack=1), bots and crawlers by user agent, automated browsers, and referrer-less bursts from China. A visitor is a daily hash of IP and browser, no cookies, so a person who comes back on another day counts again. Search Console counts clicks, we count visitors, so the two never match exactly.';

const fmtDay = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

function change(now: number | null | undefined, before: number | null | undefined, lowerIsBetter = false): string {
  if (now == null || before == null || before === 0) return '';
  const diff = ((now - before) / before) * 100;
  if (Math.abs(diff) < 0.05) return ' (no change)';
  const good = lowerIsBetter ? diff < 0 : diff > 0;
  return ` (${diff > 0 ? '+' : ''}${diff.toFixed(0)}% ${good ? 'better' : 'worse'})`;
}

export default function MeasurementPanel({ metrics, checks }: { metrics: SearchMetric[]; checks: CitationCheck[] }) {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Campaigns | null | undefined>(undefined);
  const [now] = useState(() => Date.now());

  const load = useCallback(async () => {
    const { data: res } = await supabase.rpc('admin_campaigns', { p_days: days });
    setData((res as Campaigns | null) ?? null);
  }, [days]);

  // Deferred one tick so the fetch result is never set synchronously inside the effect.
  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  const search = (channel: 'google' | 'bing') => metrics.filter((m) => m.channel === channel);
  const [g0, g1] = search('google');
  const [b0] = search('bing');
  const ctr = (m?: SearchMetric) => (m?.impressions ? (m.clicks ?? 0) / m.impressions : null);

  const cutoff = new Date(now - 30 * 86400000).toISOString().slice(0, 10);
  const recent = checks.filter((c) => c.checked_on >= cutoff);
  const cited = recent.filter((c) => c.cited).length;
  const mentioned = recent.filter((c) => c.mentioned && !c.cited).length;

  const groups = new Map<Group, { visitors: number; clickers: number; converters: number; sources: Map<string, number> }>();
  for (const c of data?.channels ?? []) {
    const id = groupOf(c);
    const g = groups.get(id) ?? { visitors: 0, clickers: 0, converters: 0, sources: new Map<string, number>() };
    g.visitors += c.visitors;
    g.clickers += c.clickers;
    g.converters += c.converters;
    g.sources.set(c.source, (g.sources.get(c.source) ?? 0) + c.visitors);
    groups.set(id, g);
  }
  const totals = data?.totals;
  const organic = groups.get('organic');
  const ai = groups.get('ai');

  return (
    <Panel
      title="How we measure click-through"
      subtitle="Three layers: in search results (Search Console, weekly), in AI answers (GEO tracker, weekly) and on the site (our tracker, live)."
      action={
        <div className="flex shrink-0 gap-1.5">
          {[7, 30, 90].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${days === d ? 'bg-ink text-white' : 'border border-line bg-white text-gray'}`}
            >
              {d} days
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-6 p-5">
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-soft">1. In search results (latest logged week)</h4>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Google impressions"
              value={g0?.impressions ?? '-'}
              sub={g0 ? `week ending ${fmtDay(g0.day)}${change(g0.impressions, g1?.impressions)}` : 'log the week below'}
            />
            <StatCard label="Google clicks" value={g0?.clicks ?? '-'} sub={g0 ? `previous week ${g1?.clicks ?? '-'}${change(g0.clicks, g1?.clicks)}` : 'from Search Console'} />
            <StatCard
              label="Google search CTR"
              value={g0?.impressions ? pct(g0.clicks ?? 0, g0.impressions) : '-'}
              sub={g1?.impressions ? `previous week ${pct(g1.clicks ?? 0, g1.impressions)}${change(ctr(g0), ctr(g1))}` : 'clicks ÷ impressions'}
            />
            <StatCard
              label="Avg position, Bing CTR"
              value={g0?.avg_position ?? '-'}
              sub={`${g1?.avg_position != null ? `previous ${g1.avg_position}${change(g0?.avg_position, g1.avg_position, true)}, ` : ''}Bing CTR ${b0?.impressions ? pct(b0.clicks ?? 0, b0.impressions) : '-'}`}
            />
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-soft">2. In AI answers</h4>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="AI citation rate" value={recent.length ? pct(cited, recent.length) : '-'} sub={`${cited} cited of ${recent.length} checks, 30 days`} />
            <StatCard label="Mentioned without a link" value={mentioned} sub="named, but not linked as a source" />
            <StatCard label={`AI referral visitors, ${days} days`} value={ai?.visitors ?? 0} sub={totals?.visitors ? `${pct(ai?.visitors ?? 0, totals.visitors)} of all visitors` : 'from AI engine referrers'} />
            <StatCard
              label="AI visitors who clicked"
              value={ai ? pct(ai.clickers, ai.visitors) : '-'}
              sub={ai ? [...ai.sources.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([s, n]) => `${s} ${n}`).join(', ') : 'no AI visits yet'}
            />
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-soft">3. On the site, by channel ({days} days)</h4>
          {data === undefined ? (
            <Empty>Loading…</Empty>
          ) : data === null ? (
            <Empty>Channel data is not available (admin_campaigns in migration 12).</Empty>
          ) : (
            <>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs uppercase text-gray-soft">
                    <th className={th}>Channel</th>
                    <th className={th}>Visitors</th>
                    <th className={th}>Clicked a CTA</th>
                    <th className={th}>Click-through</th>
                    <th className={th}>Converted</th>
                    <th className={th}>Conversion</th>
                  </tr>
                </thead>
                <tbody>
                  {GROUPS.filter((g) => groups.has(g.id)).map((g) => {
                    const r = groups.get(g.id)!;
                    return (
                      <tr key={g.id} className="border-b border-line">
                        <td className="px-5 py-2.5">
                          <div className="font-semibold">{g.label}</div>
                          <div className="text-xs text-gray-soft">{g.hint}</div>
                        </td>
                        <td className="px-5 py-2.5 tabular-nums">{r.visitors}</td>
                        <td className="px-5 py-2.5 tabular-nums">{r.clickers}</td>
                        <td className="px-5 py-2.5 font-semibold tabular-nums">{pct(r.clickers, r.visitors)}</td>
                        <td className="px-5 py-2.5 tabular-nums">{r.converters}</td>
                        <td className="px-5 py-2.5 tabular-nums">{pct(r.converters, r.visitors)}</td>
                      </tr>
                    );
                  })}
                  {totals && (
                    <tr className="bg-bg-soft font-semibold">
                      <td className="px-5 py-2.5">All channels</td>
                      <td className="px-5 py-2.5 tabular-nums">{totals.visitors}</td>
                      <td className="px-5 py-2.5 tabular-nums">{totals.clickers}</td>
                      <td className="px-5 py-2.5 tabular-nums">{pct(totals.clickers, totals.visitors)}</td>
                      <td className="px-5 py-2.5 tabular-nums">{totals.converters}</td>
                      <td className="px-5 py-2.5 tabular-nums">{pct(totals.converters, totals.visitors)}</td>
                    </tr>
                  )}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-gray-soft">
                Search funnel: {g0?.clicks ?? '-'} Google clicks in the latest logged week, {organic?.visitors ?? 0} search visitors on the site in {days} days,{' '}
                {organic?.clickers ?? 0} of them clicked a CTA, {organic?.converters ?? 0} converted. Channel rows cover the top 25 sources and one visitor can arrive through two channels, so the rows may not add up to the total. Per page and per button: Campaigns tab.
              </p>
            </>
          )}
        </div>

        <details className="rounded-xl border border-line">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">Definitions: what each number means and where it comes from</summary>
          <div className="overflow-x-auto border-t border-line">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase text-gray-soft">
                  <th className={th}>Metric</th>
                  <th className={th}>Formula</th>
                  <th className={th}>Source</th>
                  <th className={th}>When</th>
                </tr>
              </thead>
              <tbody>
                {DEFINITIONS.map((d) => (
                  <tr key={d.metric} className="border-b border-line align-top last:border-0">
                    <td className="px-5 py-2.5 font-semibold">{d.metric}</td>
                    <td className="px-5 py-2.5">{d.formula}</td>
                    <td className="px-5 py-2.5 text-gray">{d.source}</td>
                    <td className="whitespace-nowrap px-5 py-2.5 text-gray">{d.cadence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-line px-5 py-3 text-xs text-gray-soft">{NOT_COUNTED}</p>
          </div>
        </details>

        <details className="rounded-xl border border-line">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">Weekly routine (Monday, about 30 minutes)</summary>
          <ol className="list-decimal space-y-1.5 border-t border-line py-3 pl-9 pr-5 text-sm">
            {ROUTINE.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ol>
        </details>
      </div>
    </Panel>
  );
}
