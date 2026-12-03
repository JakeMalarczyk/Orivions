import { ldJson } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import { SITE_URL, ogImageUrl } from '@/lib/blog';
import { REPORTS, readReport, splitReport } from '@/lib/research';

const DESCRIPTION = 'Original data from Orivions on Solana: who controls program upgrades, and how long audits really take. Method, limits and downloads included.';

export const metadata: Metadata = {
  title: 'Solana Research and Data',
  description: DESCRIPTION,
  alternates: { canonical: '/research' },
  openGraph: { title: 'Solana Research and Data', description: DESCRIPTION, url: '/research', images: [{ url: ogImageUrl('Solana research and data', 'Research'), width: 1200, height: 630 }] },
};

export default function ResearchIndex() {
  const items = REPORTS.map((r) => ({ ...r, title: splitReport(readReport(r.slug)).title }));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/research#page`,
        name: 'Solana research and data',
        description: DESCRIPTION,
        url: `${SITE_URL}/research`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@type': 'ItemList', itemListElement: items.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/research/${r.slug}`, name: r.title })) },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Orivions', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Research', item: `${SITE_URL}/research` },
        ],
      },
    ],
  };
  return (
    <>
      <Header />
      <PageHero eyebrow="Research" title="Solana research and data" lede={DESCRIPTION} />
      <div className="mx-auto max-w-3xl px-8 pb-20 pt-10">
        <div className="space-y-4">
          {items.map((r) => (
            <Link key={r.slug} href={`/research/${r.slug}`} className="block rounded-2xl border border-line p-6 transition hover:border-blue-light">
              <h2 className="font-heading text-xl font-semibold">{r.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray">{r.description}</p>
              <div className="mt-3 text-sm font-semibold text-blue-deep">Read the report →</div>
            </Link>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    </>
  );
}
