import { ldJson } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import PageHero, { HERO_SECONDARY } from '@/components/PageHero';
import { SITE_URL, formatPostDate, isoDate, postUrl, sortedPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Guides for hiring onchain service providers',
  description:
    'Practical guides for hiring auditors, developers and agencies for an onchain project, with real price ranges, checklists and our own research data.',
  alternates: {
    canonical: '/blog',
    types: { 'application/rss+xml': '/blog/rss.xml' },
  },
};

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="rounded-full border border-line bg-bg-soft px-2.5 py-0.5 text-xs font-semibold text-gray">
          {t}
        </span>
      ))}
    </div>
  );
}

export default function BlogIndexPage() {
  const posts = sortedPosts();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    name: 'Orivions Blog',
    url: `${SITE_URL}/blog`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: postUrl(p.slug),
      datePublished: isoDate(p.datePublished),
      dateModified: isoDate(p.dateModified),
    })),
  };

  return (
    <>
      <Header />
      <PageHero
        narrow
        eyebrow="Blog"
        title="Guides for hiring auditors, developers and agencies."
        lede="Checklists, price ranges and research for onchain teams that need outside help. Most guides cover Solana."
      >
        <Link href="/solana-glossary" className={HERO_SECONDARY}>
          Solana glossary
        </Link>
      </PageHero>
      <div className="mx-auto max-w-3xl px-8 pb-24 pt-6">
        <div className="divide-y divide-line border-y border-line">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group block py-7"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-gray-soft">
                {p.category} · <time dateTime={p.datePublished}>{formatPostDate(p.datePublished)}</time> ·{' '}
                {p.readingMinutes} min read
              </div>
              <h2 className="mt-2 font-heading text-[26px] font-medium leading-snug group-hover:text-blue-deep">{p.title}</h2>
              <p className="mt-2 max-w-2xl text-gray">{p.excerpt}</p>
              <Tags tags={p.tags} />
            </Link>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
         
        dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }}
      />
    </>
  );
}
