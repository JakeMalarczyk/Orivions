import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'raise-closed-first-30-days-solana';

export const metadata = postMetadata(SLUG);

function Source({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="text-blue-deep" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="First 30 days after a raise"
      answer="In the first 30 days after a raise, secure the money before you spend it: move the treasury to a multisig (days 1-3), write a spending policy and fix who controls the program (days 4-10), scope and budget the audit (days 11-20), then close the legal gaps and tell investors what happens next (days 21-30)."
      glance={{
        caption: 'The first 30 days at a glance',
        head: ['Days', 'Focus', 'Done when'],
        rows: [
          ['1-3', 'Treasury, multisig, signers', 'No single key can move the funds'],
          ['4-10', 'Spending policy, accounting, upgrade authority', 'Written rules everyone on the team can open'],
          ['11-20', 'Audit scope and budget', 'A scope document is sent and a start date is being discussed'],
          ['21-30', 'Legal questions, investor updates', 'A lawyer has your list and investors have a plan'],
        ],
        note: 'A suggested order, not a deadline. If your launchpad or your agreements require something sooner, that comes first.',
      }}
      summary={[
        'Separate the treasury, the operating wallet and the personal wallets of founders from day one.',
        'Choose signers who are different people on different devices, and rehearse one transaction before moving the funds.',
        'Write down who can spend what, and keep one shared sheet of money in and money out.',
        'Ask for audit start dates early: the queue is often what moves a launch.',
        'Take legal questions to a lawyer with a written list. This guide is not legal advice.',
      ]}
      cta={{
        title: 'Raise closed, work ahead?',
        text: 'Describe your project once and get a shortlist of Solana auditors, developers and law firms that fit it. Free for teams.',
        href: '/smart-match?ref=raise-guide',
        label: 'Get a shortlist →',
      }}
    >
      <H2>Before day 1: read the rules of your raise</H2>
      <P>
        If you raised on a launchpad, its rules may already decide how the money is held and spent.
        Two examples from their own pages:
      </P>
      <BulletList
        items={[
          [
            'MetaDAO:',
            <>
              terms are set per company, and the money raised is held in a treasury that can be
              clawed back under certain circumstances. Source:{' '}
              <Source href="https://metadao.fi/founders">metadao.fi/founders</Source>, checked 10
              December 2026.
            </>,
          ],
          [
            'Backable budget:',
            <>
              the team draws a monthly budget, published before the raise and enforced by the
              program. A larger spend goes to a public proposal settled by a decision market. Source:{' '}
              <Source href="https://backable.biz/docs/monthly-budgets-and-proposals">Backable docs, monthly budgets</Source>
              , checked 10 December 2026.
            </>,
          ],
          [
            'Backable setup:',
            <>
              the monthly budget cannot exceed the goal divided by six, 80% of the goal goes to the
              treasury and 20% to liquidity unless the raise page says otherwise, and a Cayman
              segregated portfolio formed through MetaLeX is required before a raise is submitted.
              Source:{' '}
              <Source href="https://backable.biz/docs/launching-a-raise">Backable docs, launching a raise</Source>
              , checked 10 December 2026.
            </>,
          ],
        ]}
      />
      <P>
        Rules change. Read the current version and your own raise page before you act. If the
        platform holds the treasury, apply the steps below to the wallets and keys you control.
      </P>

      <H2>Days 1-3: treasury, multisig and signers</H2>
      <BulletList
        items={[
          ['Create a multisig:', 'on Solana teams commonly use Squads. Funds should not sit in one founder’s wallet.'],
          ['Pick the signers:', 'different people, each with their own hardware wallet and their own backup, stored in a different place.'],
          ['Set the threshold:', '3 of 5 is a common starting point, 2 of 3 for a very small team. Avoid 1 of anything, and avoid a threshold that fails if one person is unavailable.'],
          ['Split the money:', 'a treasury for reserves, a smaller operating wallet for monthly costs, and no mixing with personal funds.'],
          ['Test first:', 'check the vault address on a second device, send a small amount, sign one transaction out, then move the rest.'],
        ]}
      />

      <H2>Days 4-10: spending policy, accounting and program keys</H2>
      <BulletList
        items={[
          ['Spending policy on one page:', 'monthly budget, who can approve which amount, which payments need more signers, and how contractors are paid.'],
          ['One shared sheet:', 'date, amount, asset, recipient, purpose and transaction signature for every payment. Your accountant will ask for it.'],
          ['An accountant early:', 'ask which records are needed for token and stablecoin payments where your entity and team are based.'],
          [
            'Upgrade authority:',
            <>
              move it from the deployer wallet to a multisig you control. Steps and trade-offs are
              in{' '}
              <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">
                upgrade authority and multisig
              </Link>
              .
            </>,
          ],
          ['Emergency key:', 'if the program can be paused, decide who holds that key, what it can do and when it is used. It should not be able to move user funds.'],
        ]}
      />
      <P>
        Check what is on-chain today with the free{' '}
        <Link href="/tools/solana-program-check" className="text-blue-deep">
          Solana program check
        </Link>
        : who can upgrade the program, whether the build is verified and whether a security contact
        is published.
      </P>

      <H2>Days 11-20: audit scope and budget</H2>
      <BulletList
        items={[
          [
            'Write the scope:',
            <>
              repository, commit, programs, lines of code, external dependencies and the date you
              want to ship. An{' '}
              <Link href="/tools/audit-rfp-generator" className="text-blue-deep">
                audit RFP
              </Link>{' '}
              keeps the quotes comparable.
            </>,
          ],
          [
            'Estimate the budget:',
            <>
              the{' '}
              <Link href="/tools/solana-audit-cost-calculator" className="text-blue-deep">
                Solana audit cost calculator
              </Link>{' '}
              gives a range to plan with. Add room for fixes and the fix review.
              If the announcement mentions audits, see{' '}
              <Link href="/blog/use-of-proceeds-audits-raise-announcement" className="text-blue-deep">
                how to write the audit budget line
              </Link>
              .
            </>,
          ],
          [
            'Ask for dates:',
            <>
              the review itself is only one part of the timeline. See{' '}
              <Link href="/blog/how-long-does-a-solana-audit-take" className="text-blue-deep">
                how long a Solana audit takes
              </Link>
              .
            </>,
          ],
          [
            'Prepare the code:',
            <>
              tests, documentation and a code freeze date, as in the{' '}
              <Link href="/blog/solana-audit-readiness-checklist" className="text-blue-deep">
                audit readiness checklist
              </Link>
              .
            </>,
          ],
        ]}
      />

      <H2>Days 21-30: legal questions and investor communication</H2>
      <P>
        This is a list of questions for your lawyer, not legal advice. The answers depend on where
        your company, team and users are.
      </P>
      <BulletList
        items={[
          ['Structure:', 'which entity received the money, which owns the code and the brand, and have founders and contractors assigned their work to it?'],
          ['Token documents:', 'what has been promised about the token, in which documents, and do the public pages say the same?'],
          ['Investor restrictions:', 'are there countries or investor types that were excluded, lock-ups to respect or transfers to limit?'],
          ['Tax and employment:', 'what do you owe where people actually work, whatever the entity’s address?'],
        ]}
      />
      <P>
        Then send investors a short update: what you raised, how the funds are held, the monthly
        budget, the next two milestones, the audit plan and when the next update comes. Share only
        what you can keep true. For help choosing counsel, see{' '}
        <Link href="/blog/how-to-choose-a-web3-lawyer-for-a-token-launch" className="text-blue-deep">
          how to choose a Web3 lawyer
        </Link>
        .
      </P>

      <Callout>
        <b>Expect people who want your keys.</b> A public raise is visible to scammers too. Verify
        every payment request and new vendor through a second channel, and never sign a transaction
        you cannot explain.
      </Callout>
    </BlogPost>
  );
}
