import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'solana-oracle-risks';

export const metadata = postMetadata(SLUG);

const PRE = 'mt-4 overflow-x-auto rounded-2xl border border-line bg-bg-soft p-5 text-[13px] leading-relaxed text-ink/90';

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Solana oracle risks"
      answer="Most oracle bugs on Solana come from the program trusting a price it should have rejected: too old, from the wrong feed or account, too uncertain, or read with the wrong exponent. Before mainnet, check eight things: age, feed ID, account owner, confidence, exponent, how easy the source is to move, who picks the update, and what the program does when the feed fails."
      glance={{
        caption: 'Eight oracle checks before mainnet',
        head: ['Risk', 'What goes wrong', 'What to do'],
        rows: [
          ['1. Stale price', 'The program acts on a price from minutes ago', 'Enforce a maximum age and reject older updates'],
          ['2. Wrong feed', 'A valid update for another asset is passed in', 'Check the feed ID on every read'],
          ['3. Fake account', 'An account not written by the oracle is accepted', 'Check the account owner (Anchor typed accounts do it)'],
          ['4. Wide confidence', 'The price is uncertain during volatility', 'Use the cautious side of the interval; pause above a threshold'],
          ['5. Exponent', 'Price is off by powers of ten', 'Apply the feed exponent and the token decimals in tests'],
          ['6. Thin source', 'A pool price is pushed for one block', 'Do not use a single pool spot price as an oracle'],
          ['7. Update choice', 'The user posts the update that suits them', 'Keep the age window short; consider delayed settlement'],
          ['8. Outage', 'No fresh price for hours', 'Decide in advance what pauses and who can resume'],
        ],
        note: 'The same checks apply to every price feed you read, whichever oracle network provides it.',
      }}
      summary={[
        'An oracle is only as safe as the checks your program runs when it reads it.',
        'Reject old prices, prices for the wrong feed and accounts the oracle did not write.',
        'Use the confidence interval: value collateral on the low side, debt on the high side, and pause when it gets too wide.',
        'Never use one pool spot price as a price feed for lending or liquidations.',
        'Plan the outage: what pauses, who decides, and how you resume. Put oracle settings behind a multisig.',
      ]}
      cta={{
        title: 'Need a review of your oracle integration?',
        text: 'Tell us what you are launching. We suggest audit providers we checked by hand, with a reason for each. Free for teams.',
        href: '/smart-match',
        label: 'Get matched →',
      }}
    >
      <P>
        A lending market, perps exchange or vault does not see prices. It reads an{' '}
        <Link href="/solana-glossary/oracle" className="text-blue-deep">oracle</Link> account and
        trusts what is inside. Auditors spend time on these reads because a wrong price turns into
        a wrong liquidation, a bad trade or an empty vault in one transaction. This guide lists the
        checks that protocol teams should own, whichever oracle they use.
      </P>

      <H2>How a Solana program reads a price</H2>
      <P>
        On Solana the common pattern is a pull oracle. Someone, often the user or a keeper, posts a
        signed price update to an account, and the program reads that account in the same or a
        later transaction. With Pyth, the program receives a <code>PriceUpdateV2</code> account and
        asks for a price no older than a limit, for one feed ID:
      </P>
      <pre className={PRE}>{`// Anchor: the typed account checks that the Pyth receiver program owns it
pub price_update: Account<'info, PriceUpdateV2>,

// in the instruction
let maximum_age: u64 = 30; // seconds, your own limit
let feed_id: [u8; 32] = get_feed_id_from_hex(FEED_ID_HEX)?;
let price = price_update.get_price_no_older_than(&Clock::get()?, maximum_age, &feed_id)?;
// price.price, price.conf and price.exponent: value = price * 10^exponent`}</pre>
      <P>
        Pyth documents that such an account only guarantees a verified price for some feed at some
        point in time. Which feed and which time are your checks. Price update accounts can be
        created, overwritten and closed by anyone, so the program must never assume it got the one
        it expected.
      </P>

      <H2>The eight checks</H2>
      <BulletList
        items={[
          ['Age:', 'pick a maximum age that fits your product and enforce it on every read. A liquidation engine needs a tighter limit than a dashboard. Monitor the feed age too, not only the program.'],
          ['Feed ID:', 'store the expected feed ID per market and compare it on every read. Without it, a valid update for a cheaper asset can be passed in.'],
          ['Owner:', 'the account must be owned by the oracle program. Anchor typed accounts check this; in native Rust you write the check yourself.'],
          ['Confidence:', 'Pyth publishes a confidence interval next to each price. Its docs suggest the lower bound to protect against a price pushed down and the upper bound against one pushed up, and pausing new activity when confidence divided by price passes a threshold.'],
          ['Exponent and decimals:', 'price and confidence share one exponent. Convert once, in one helper, and test it against token decimals with real values.'],
          ['Source quality:', 'a spot price from one AMM pool can be moved inside a single transaction, often with borrowed funds. Use a feed that aggregates many sources, and be careful with assets that trade thinly anywhere.'],
          ['Who picks the update:', 'in a pull model the caller decides which valid update to post. Within your age limit they can choose the one that helps them most. A short window, a spread based on confidence, or delayed settlement reduce that edge.'],
          ['Failure mode:', 'some feeds stop updating outside market hours, and any feed can go quiet. Decide which instructions stop when the price is stale or too uncertain, and which, such as repaying debt, should still work.'],
        ]}
      />
      <P>
        The SDK also lets you post partially verified updates to save transactions. Decide which
        verification level your program accepts, and say so in the audit scope.
      </P>

      <Callout>
        <b>Admin control over the oracle is part of the risk.</b> If one key can change the feed
        ID, the maximum age or the confidence threshold, that key can set a price. Put these
        settings behind the same{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">
          multisig and timelock as the upgrade authority
        </Link>
        .
      </Callout>

      <H2>What to test before launch</H2>
      <BulletList
        items={[
          ['Rejections:', 'tests that pass an old update, an update for another feed and an account with the wrong owner, and expect each to fail.'],
          ['Extremes:', 'a price near zero, a very wide confidence interval, and a sudden move of 50% between two reads.'],
          ['Math:', 'the exponent conversion and rounding in collateral, debt and liquidation formulas, checked against hand-computed values.'],
          ['Pause path:', 'which instructions stop when the oracle fails, and that users can still exit where you promised they can.'],
        ]}
      />
      <P>
        Add oracle freshness to your alerts, as described in our guide to{' '}
        <Link href="/blog/solana-program-monitoring-and-alerts" className="text-blue-deep">
          Solana program monitoring and alerts
        </Link>
        , and write the stale-price case into your{' '}
        <Link href="/blog/solana-incident-response-plan" className="text-blue-deep">
          incident response plan
        </Link>
        . Account checks for oracle accounts follow the same rules as any other account in the{' '}
        <Link href="/blog/anchor-security-checklist" className="text-blue-deep">
          Anchor security checklist
        </Link>
        .
      </P>

      <H2>What to tell your auditor</H2>
      <P>
        List every price you read, the oracle and feed for each, your maximum age, how you use
        confidence, and what happens on failure. Put it in the scope so the review covers the
        reads and the admin settings, not only the math. Our guide on{' '}
        <Link href="/blog/how-to-write-an-rfp-for-a-smart-contract-audit" className="text-blue-deep">
          how to write an RFP for a smart contract audit
        </Link>{' '}
        shows where it fits, and the{' '}
        <Link href="/blog/solana-pre-launch-security-checklist" className="text-blue-deep">
          Solana pre-launch security checklist
        </Link>{' '}
        covers the rest of launch week. To find a reviewer, browse the{' '}
        <Link href="/solana-smart-contract-audits" className="text-blue-deep">
          Solana smart contract audit providers
        </Link>{' '}
        we have checked.
      </P>
    </BlogPost>
  );
}
