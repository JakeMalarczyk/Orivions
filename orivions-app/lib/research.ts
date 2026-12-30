import { readFileSync } from 'fs';
import { join } from 'path';
import { SITE_URL } from '@/lib/blog';

// Original research reports published under /research. The text lives in content/research/<slug>.md
// (Markdown subset, rendered by components/ResearchDocument.tsx) and is published as written.

export interface Report {
  slug: string;
  /** Page title without the site suffix, 49 characters or fewer. */
  seoTitle: string;
  description: string;
  /** ISO date the report went live. */
  datePublished: string;
  /** ISO date of the latest data update, when the report is refreshed. */
  dateModified?: string;
  /** Link to a downloadable dataset, when there is one. */
  dataset?: { name: string; description: string; path: string; coverage: string };
  cta: { text: string; href: string; label: string };
}

export const REPORTS: Report[] = [
  {
    slug: 'solana-upgrade-authority',
    seoTitle: 'Solana upgrade authority: 690 verified programs',
    description:
      'Of 690 verified Solana programs, 44% can be upgraded by a single key and 23% are immutable. In a month, none of 252 single-key programs moved to a multisig.',
    datePublished: '2026-12-03',
    dateModified: '2026-12-29',
    cta: { text: 'Check the upgrade authority of any Solana program for free.', href: '/tools/solana-program-check?ref=research', label: 'Open the upgrade authority check' },
  },
  {
    slug: 'solana-audit-duration',
    seoTitle: 'How long Solana audits take: 76 reports',
    description:
      'In 76 public Solana audit reports the review had a median of 9.5 calendar days, half between 5 and 18. Data, method, limits and a CSV download.',
    datePublished: '2026-12-03',
    dataset: {
      name: 'Review windows of 76 public Solana audit reports (2022-2026)',
      description:
        'Review start, review end, calendar days, person-weeks where stated, and whether the report is a full audit or an incremental review. Firm and project names are left out.',
      path: '/research/data/solana-audit-durations-2026-11.csv',
      coverage: '2022-04/2026-09',
    },
    cta: { text: 'Plan your own audit date, or get up to 3 comparable quotes.', href: '/solana-audit-quotes?ref=research-duration', label: 'Get audit quotes' },
  },
  {
    slug: 'solana-incidents-2026',
    seoTitle: 'Solana incidents 2026: 27 incidents, $379M lost',
    description:
      'DeFiLlama lists 27 Solana incidents in 2026 with $379M lost. 94% of the money went through keys, upgrades and governance, not program logic bugs. Method and limits.',
    datePublished: '2026-12-30',
    cta: { text: 'Check who can upgrade your Solana program, and plan your audit date.', href: '/tools/solana-program-check?ref=research-incidents', label: 'Open the upgrade authority check' },
  },
];

export const reportBySlug = (slug: string) => REPORTS.find((r) => r.slug === slug);
export const reportUrl = (slug: string) => `${SITE_URL}/research/${slug}`;

export function readReport(slug: string): string {
  return readFileSync(join(process.cwd(), 'content', 'research', `${slug}.md`), 'utf8');
}

/** The first "# " line is the title; the rest is the body. */
export function splitReport(md: string): { title: string; body: string } {
  const lines = md.split('\n');
  const i = lines.findIndex((l) => l.startsWith('# '));
  return { title: (lines[i] ?? '').slice(2).trim(), body: lines.slice(i + 1).join('\n').trim() };
}

/** Question and answer pairs from the "## FAQ" section: "**Question?** Answer." per paragraph. */
export function reportFaqs(md: string): { q: string; a: string }[] {
  const start = md.indexOf('\n## FAQ');
  if (start < 0) return [];
  const rest = md.slice(start + 7);
  const end = rest.search(/\n(\*[^*]|## )/);
  const section = end < 0 ? rest : rest.slice(0, end);
  return section
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('**'))
    .map((l) => {
      const m = l.match(/^\*\*(.+?)\*\*\s*(.+)$/);
      return m ? { q: m[1]!.trim(), a: m[2]!.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim() } : null;
    })
    .filter((x): x is { q: string; a: string } => !!x);
}
