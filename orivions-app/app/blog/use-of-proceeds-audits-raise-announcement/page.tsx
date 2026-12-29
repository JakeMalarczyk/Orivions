import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'use-of-proceeds-audits-raise-announcement';

export const metadata = postMetadata(SLUG);

const EXAMPLES = [
  'Part of this round funds security: an independent audit of our on-chain programs before mainnet launch, including a fix review, plus a reserve for reviewing later upgrades.',
  'We have set aside a security budget for an audit of [programs in scope], a review of material changes after launch, a bug bounty and monitoring. We plan to publish the audit report after the fixes are checked.',
  'We are scoping an audit of [programs in scope] and expect the review to start in [month or quarter], after code freeze. We will share the auditor and the report when there is something to show.',
];

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Use of proceeds: audits"
      answer="A realistic audit line for a 1,500-line Solana staking program is $17,500-31,000: $12,000-21,000 for the audit before launch with a fix review, plus $5,500-10,000 for one review of a later change. These are estimates from our calculator, not quotes. A bug bounty and monitoring come on top, as separate lines."
      glance={{
        caption: 'Audit budget line by project size',
        head: ['Project', 'Audit before launch', 'One later review', 'Both together'],
        rows: [
          ['Token vesting, 500 lines', '$5,500-10,000', '$5,500-10,000', '$11,000-20,000'],
          ['Staking, 1,500 lines', '$12,000-21,000', '$5,500-10,000', '$17,500-31,000'],
          ['Lending, 2 programs, oracle, 3,000 lines', '$37,000-64,500', '$5,500-10,000', '$42,500-74,500'],
        ],
        note: 'From our audit cost calculator: $1,600-2,800 per engineer-day, Anchor, fix review included, no rush. "One later review" assumes a change of about 500 lines in one program that touches no external integration. Bug bounty and monitoring are not included.',
      }}
      summary={[
        'Budget for more than the first report: later changes, a bug bounty and monitoring.',
        'Write only what you can keep: scope and intent. Leave out completion dates you cannot promise.',
        'Say whether the report will be published, and what it will cover.',
        'An audit reduces risk. It does not make a program safe, so do not write that it will.',
      ]}
      cta={{
        title: 'Need to turn the line into real numbers?',
        text: 'Describe your project once and get a shortlist of verified Solana providers that fit it. Free for teams.',
        href: '/smart-match',
        label: 'Get a shortlist →',
      }}
    >
      <P>
        &quot;Part of the funds will go to audits&quot; is a common sentence in a raise
        announcement. It is easy to write and hard to check. A better version says what will be
        reviewed, roughly when, and what readers will be able to see afterwards. It also rests on a
        budget that someone has actually worked out.
      </P>

      <H2>The four parts of the budget line</H2>
      <BulletList
        items={[
          ['Audit before launch:', <>the largest known cost. Run your own code size and complexity through the <Link href="/tools/solana-audit-cost-calculator" className="text-blue-deep">Solana audit cost calculator</Link>. Include the fix review, where auditors check your fixes.</>],
          ['Review after changes:', <>an upgrade that changes what the program does needs its own review. In the calculator, a change of about 500 lines in one simple, standard or DeFi program, with no external integration involved, comes out at $5,500-10,000. Budget one for each major upgrade you plan.</>],
          ['Bug bounty:', <>rewards for people who report flaws after launch. We have no price data for this, so we give no number. Size it against the funds the program will hold, and see <Link href="/blog/how-to-set-up-a-bug-bounty-for-a-solana-program" className="text-blue-deep">how to set up a bug bounty</Link>.</>],
          ['Monitoring:', <>alerts on upgrades, unusual transactions and balances, and a named person who answers them. We have no price data here either. Start from the list in <Link href="/blog/solana-program-monitoring-and-alerts" className="text-blue-deep">Solana program monitoring and alerts</Link>.</>],
        ]}
      />
      <P>
        The ranges above are for planning. For what moves the price, see{' '}
        <Link href="/blog/solana-smart-contract-audit-cost" className="text-blue-deep">
          Solana smart contract audit cost
        </Link>
        .
      </P>

      <H2>Three ways to word it</H2>
      <P>
        Treat these as examples and adapt them. Keep only the parts that are true for
        your team, and fill in the brackets.
      </P>
      {EXAMPLES.map((text, i) => (
        <Callout key={text}>
          <b>Example {i + 1}.</b> {text}
        </Callout>
      ))}

      <H2>What investors and your community want to see</H2>
      <BulletList
        items={[
          ['Scope:', 'which programs are reviewed, at which commit, and what is left out. A web app or a backend is usually a separate job.'],
          ['Timing:', 'what stage you are at now: scoping, booked, in review or fixing.'],
          ['Publication:', 'whether the report will be public, where, and whether it shows which findings were fixed or accepted.'],
          ['Changes after the audit:', 'whether the deployed program matches the reviewed code, and what happens when you upgrade it.'],
          ['Who can upgrade:', <>whether the upgrade authority is one key or a <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">multisig</Link>. An audit does not answer this on its own.</>],
        ]}
      />

      <H2>How to state timing without promising a date</H2>
      <P>
        You control when your code is frozen. You do not fully control when a firm has a free slot,
        how many findings come back or how long the fixes take. So announce the step and its
        condition, not the day it will be finished. &quot;Review expected to start in [month], after
        code freeze&quot; can be kept. &quot;Audit completed by [date]&quot; often cannot.
      </P>
      <P>
        For your internal plan, our{' '}
        <Link href="/tools/solana-audit-timeline-planner" className="text-blue-deep">audit timeline planner</Link>{' '}
        gives 34 to 108 days from the first contact with auditors to the final report for the
        1,500-line staking example, including booking, waiting for a start date, fixes and the fix
        review. The review itself is the shorter part: in{' '}
        <Link href="/research/solana-audit-duration" className="text-blue-deep">76 public Solana audit reports</Link>{' '}
        it had a median of 9.5 calendar days, with half of them between 5 and 18 days. Incremental
        reviews of previously audited code had a median of 5 days.
      </P>

      <H2>What to leave out</H2>
      <BulletList
        items={[
          ['"Fully secure" or "bug free":', 'no audit can support these words.'],
          ['An auditor you have not signed with:', 'name a firm only after the contract, and with its consent.'],
          ['"Audited" before the fixes are checked:', 'say which stage you are at instead.'],
          ['A figure you did not work out:', 'if you publish an amount, be ready to say what it covers.'],
        ]}
      />
      <P>
        If the round has just closed, the wider plan is in{' '}
        <Link href="/blog/raise-closed-first-30-days-solana" className="text-blue-deep">
          your raise closed: the first 30 days
        </Link>
        .
      </P>
    </BlogPost>
  );
}
