import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import PageHero, { HERO_PRIMARY, HERO_SECONDARY } from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: '/smart-match', label: 'Describe your project', note: 'Get up to three verified providers, each with a reason.' },
  { href: '/tools', label: 'Free tools', note: 'Audit and dApp cost calculators, upgrade authority check, RFP generators.' },
  { href: '/blog', label: 'Guides', note: 'Checklists and explainers for hiring and launching onchain.' },
  { href: '/solana-glossary', label: 'Solana glossary', note: 'Plain definitions of the terms that come up in audits and contracts.' },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <PageHero
        eyebrow="404"
        title="This page does not exist."
        lede="The link may be old, or the address may have a typo. Here is where most visitors want to go."
      >
        <Link href="/" className={HERO_PRIMARY}>
          Back to the homepage
        </Link>
        <Link href="/contact" className={HERO_SECONDARY}>
          Tell us what was missing
        </Link>
      </PageHero>
      <section className="mx-auto max-w-5xl px-8 py-14">
        <ul className="grid gap-4 sm:grid-cols-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block rounded-2xl border border-line bg-white p-6 transition hover:border-blue-deep">
                <div className="font-heading text-xl font-medium text-ink">{l.label}</div>
                <p className="mt-1 text-sm text-gray">{l.note}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
