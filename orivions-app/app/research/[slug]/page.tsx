import { ldJson } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import ResearchDocument from '@/components/ResearchDocument';
import { AUTHOR_JSONLD, SITE_URL, isoDate, ogImageUrl } from '@/lib/blog';
import { REPORTS, readReport, reportBySlug, reportFaqs, reportUrl, splitReport } from '@/lib/research';

export const dynamicParams = false;

export function generateStaticParams() {
  return REPORTS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const report = reportBySlug(slug);
  if (!report) return {};
  const path = `/research/${slug}`;
  const image = ogImageUrl(report.seoTitle, 'Research');
  return {
    title: report.seoTitle,
    description: report.description,
    alternates: { canonical: path },
    openGraph: { type: 'article', title: report.seoTitle, description: report.description, url: path, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: report.seoTitle, description: report.description, images: [image] },
  };
}

export default async function ResearchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const report = reportBySlug(slug);
  if (!report) notFound();
  const md = readReport(slug);
  const { title, body } = splitReport(md);
  const url = reportUrl(slug);
  const faqs = reportFaqs(md);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: title,
      description: report.description,
      url,
      mainEntityOfPage: url,
      datePublished: isoDate(report.datePublished),
      dateModified: isoDate(report.dateModified ?? report.datePublished),
      inLanguage: 'en',
      articleSection: 'Research',
      image: ogImageUrl(report.seoTitle, 'Research'),
      author: AUTHOR_JSONLD,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Orivions', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Research', item: `${SITE_URL}/research` },
        { '@type': 'ListItem', position: 3, name: report.seoTitle, item: url },
      ],
    },
  ];
  if (faqs.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  if (report.dataset) {
    graph.push({
      '@type': 'Dataset',
      '@id': `${url}#dataset`,
      name: report.dataset.name,
      description: report.dataset.description,
      url,
      creator: AUTHOR_JSONLD,
      publisher: { '@id': `${SITE_URL}/#organization` },
      datePublished: report.datePublished,
      temporalCoverage: report.dataset.coverage,
      isAccessibleForFree: true,
      distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE_URL}${report.dataset.path}` }],
    });
  }

  return (
    <>
      <Header />
      <PageHero
        eyebrow={<><Link href="/research" className="hover:text-white">Research</Link> / Orivions data</>}
        title={title}
        lede={report.description}
      />
      <article className="mx-auto max-w-3xl px-8 pb-20 pt-4">
        <ResearchDocument source={body} />
        <div className="mt-12 rounded-2xl border border-line p-6">
          <p className="text-[15px] text-ink">{report.cta.text}</p>
          <Link href={report.cta.href} className="mt-3 inline-block rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white">
            {report.cta.label} →
          </Link>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson({ '@context': 'https://schema.org', '@graph': graph }) }} />
    </>
  );
}
