import { ldJson } from '@/lib/jsonLd';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import PageHero from '@/components/PageHero';
import { SITE_URL, ogImageUrl } from '@/lib/blog';
import TokenCheck from './TokenCheck';

// Free tool: control facts of a Solana token next to its market data. The check runs on the server;
// everything a crawler needs (method, FAQ) is server-rendered.

const PATH = '/tools/solana-token-check';
const TITLE = 'Solana token authority and liquidity checker';
const DESCRIPTION =
  'Free tool: paste a Solana mint address to see who can still mint or freeze the token, next to its liquidity, pools and holders. No signup.';

export const metadata: Metadata = {
  title: 'Solana Token Checker: Mint and Freeze Authority',
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    images: [{ url: ogImageUrl('Who can still change this token?', 'Free tool'), width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [ogImageUrl('Who can still change this token?', 'Free tool')],
  },
};

const FAQS = [
  {
    q: 'What is a mint authority?',
    a: 'It is the account allowed to create new units of a token. While it exists, the supply can grow. Once it is revoked, nobody can mint more.',
  },
  {
    q: 'What is a freeze authority?',
    a: 'It is the account allowed to freeze a holder’s token account. A frozen account cannot send or sell the token until the same authority unfreezes it.',
  },
  {
    q: 'Does an active authority mean the token is a scam?',
    a: 'No. Regulated stablecoins keep mint and freeze authority on purpose. What matters is who holds the authority, why, and whether the team says so openly.',
  },
  {
    q: 'What can Token-2022 extensions do?',
    a: 'They add rules to a token, such as a transfer fee, a program that runs on every transfer, or a permanent delegate that can move tokens from any account. The checker lists the ones that change what a holder can do.',
  },
  {
    q: 'Where does the data come from?',
    a: 'Authorities, extensions and metadata are read from Solana mainnet. Price, liquidity, pools and holder data come from the CoinGecko API.',
  },
  {
    q: 'Does this check the token’s program code?',
    a: 'No. It reads the token’s settings, not the code of any protocol behind it. That needs an audit.',
  },
];

export default function TokenCheckPage() {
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
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any (web browser)',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Orivions', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Free tools', item: `${SITE_URL}/tools` },
          { '@type': 'ListItem', position: 3, name: 'Token check', item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <PageHero
        eyebrow={
          <>
            <Link href="/tools" className="hover:text-white">Free tools</Link> / Token check
          </>
        }
        title={TITLE}
        lede="Paste a mint address and see who can still change the token, and how much money and how many holders that affects. No signup, no wallet connection."
      />
      <div className="mx-auto max-w-3xl px-8 pb-20 pt-10">
        <p className="mb-6 text-[15px] leading-relaxed text-ink/90">
          A price chart does not show who can mint more tokens or freeze your account, and an explorer does not show what is at stake if they do. This checker puts both on one page.
        </p>
        <TokenCheck />

        <h2 className="mt-14 font-heading text-[22px] font-semibold">How it works</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>Our server reads the mint account from Solana mainnet: mint authority, freeze authority, token program and Token-2022 extensions.</li>
          <li>It reads the metadata account to see whether the name and image can still change.</li>
          <li>For each authority it checks what kind of account holds it: a single wallet, a token program multisig, or an address controlled by a program.</li>
          <li>The CoinGecko API adds price, liquidity, the most traded pools, holder distribution and 30 days of history.</li>
          <li>The findings combine both, and every one names its source. There is no score.</li>
        </ol>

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    </>
  );
}
