import { ldJson } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import { SITE_URL, ogImageUrl } from '@/lib/blog';
import { FIX_REVIEW_DAYS } from '@/lib/auditTimeline';
import { MARKETING_WEEKS } from '@/lib/launchPlan';
import LaunchPlanner from './LaunchPlanner';

const PATH = '/tools/solana-launch-planner';
const TITLE = 'Solana launch planner';
const DESCRIPTION =
  'Free planner: enter your mainnet date and get the latest dates to book an audit, a lawyer, infrastructure and launch marketing. No signup.';

export const metadata: Metadata = {
  title: 'Solana Launch Planner: Audit, Legal and Marketing Dates (free)',
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: ogImageUrl('Plan your Solana mainnet launch backwards', 'Free tool'), width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [ogImageUrl('Plan your Solana mainnet launch backwards', 'Free tool')] },
};

const FAQS = [
  {
    q: 'How far before mainnet should I book a Solana audit?',
    a: 'It depends on the size of the code: the planner adds up finding a firm, the wait for a start date, the review, fixes and the fix review. For a standard 1,500-line program that is several weeks to a few months, so contact auditors as soon as the scope is stable.',
  },
  {
    q: 'When should I talk to a lawyer about my token launch?',
    a: 'At the same time as the auditor. Token terms and the launch structure can change what the program does, and a change after the audit means another review.',
  },
  {
    q: 'When should launch marketing start?',
    a: `Many teams start community and content work ${MARKETING_WEEKS[0]} to ${MARKETING_WEEKS[1]} weeks before launch, so there is an audience on day one.`,
  },
  {
    q: 'When should RPC and monitoring be ready?',
    a: `Before the auditors re-check your fixes, which is the last ${FIX_REVIEW_DAYS[0]} to ${FIX_REVIEW_DAYS[1]} days before launch in the plan. The final weeks should go to the launch, not to infrastructure setup.`,
  },
];

export default function LaunchPlannerPage() {
  const url = `${SITE_URL}${PATH}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: TITLE,
        description: DESCRIPTION,
        url,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (web browser)',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      { '@type': 'FAQPage', mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Orivions', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Free tools', item: `${SITE_URL}/tools` },
          { '@type': 'ListItem', position: 3, name: 'Launch planner', item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <PageHero
        eyebrow={<><Link href="/tools" className="hover:text-white">Free tools</Link> / Launch planner</>}
        title={TITLE}
        lede="Enter your mainnet launch date and what you still need. The planner works backwards and shows the latest date to book an audit, a legal review, infrastructure and launch marketing, then opens a brief with your plan filled in. Free, no signup."
      />
      <div className="mx-auto max-w-5xl px-8 pb-20 pt-10">
        <div className="mt-8"><LaunchPlanner /></div>

        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-heading text-[22px] font-semibold">How the plan is built</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              <b>Audit:</b> the same phases as the{' '}
              <Link href="/tools/solana-audit-timeline-planner" className="text-blue-deep">audit timeline planner</Link>, with the review length from the{' '}
              <Link href="/tools/solana-audit-cost-calculator" className="text-blue-deep">audit cost calculator</Link> method.
            </li>
            <li><b>Legal:</b> booked together with the auditor, because legal answers can change the code in scope.</li>
            <li><b>Infrastructure:</b> RPC, indexing and monitoring tested before the fix review.</li>
            <li><b>Marketing:</b> community and content work {MARKETING_WEEKS[0]} to {MARKETING_WEEKS[1]} weeks before launch.</li>
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
            Before you book, check how ready the code is with the{' '}
            <Link href="/tools/solana-audit-readiness-check" className="text-blue-deep">audit readiness check</Link>
            {' '}and read the{' '}
            <Link href="/blog/solana-pre-launch-security-checklist" className="text-blue-deep">pre-launch security checklist</Link>.
          </p>

          <h2 className="mt-12 font-heading text-[22px] font-semibold">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="rounded-2xl border border-line p-5">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    </>
  );
}
