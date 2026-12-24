import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-plan-a-solana-mainnet-launch-timeline';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Mainnet launch timeline"
      answer="Plan a Solana mainnet launch backwards from the target date, with the audit as the critical path: booking, waiting for a start date, the review, your fixes and the fix review. Plan six to twelve weeks from the first auditor call to the final report, add at least one week of buffer, and run legal, infrastructure and community work in parallel."
      glance={{
        caption: 'The critical path, from first call to launch',
        head: ['Step', 'Typical time', 'Needs first'],
        rows: [
          ['1. Find and book an auditor', '1 to 2 weeks', 'A stable scope'],
          ['2. Wait for the start date', '2 to 8 weeks', 'A signed booking'],
          ['3. Review', '1 to 4+ weeks', 'A frozen commit'],
          ['4. Fix the findings', '3 days to 2 weeks', 'The report'],
          ['5. Fix review and final report', '3 to 10 days', 'All fixes in'],
          ['6. Buffer before launch', 'at least 1 week', 'The final report'],
        ],
        note: 'Typical ranges, not guarantees. Large or novel protocols can take longer, especially in a busy season.',
      }}
      summary={[
        'Pick the launch date last: count the audit chain first and see which date it allows.',
        'Freeze the audited commit. New features after the freeze either wait or move the date.',
        'Book legal advice early, because the answers can change what the code has to do.',
        'Rehearse deployment, upgrade and authority handover on devnet before the launch week.',
        'Write down who can say no to the launch, and on what grounds.',
      ]}
      cta={{
        title: 'Turn your date into a plan',
        text: 'Enter your launch date and what you still need. The free planner counts back and shows when to contact each kind of provider.',
        href: '/tools/solana-launch-planner',
        label: 'Open the launch planner →',
      }}
    >
      <P>
        Many launch plans start with a date that was announced before anyone asked an auditor for a
        slot. It is safer the other way round: list the steps that cannot overlap, add them up, and
        only then name a day. This guide is about the schedule. What to check on each item is in the{' '}
        <Link href="/blog/solana-pre-launch-security-checklist" className="text-blue-deep">
          Solana pre-launch security checklist
        </Link>
        .
      </P>

      <H2>Work backwards in five steps</H2>
      <BulletList
        items={[
          ['Fix the scope:', <>decide what ships in the first release and write down the <Link href="/solana-glossary/audit-scope" className="text-blue-deep">audit scope</Link>. Anything that can wait, waits.</>],
          ['Estimate the review:', <>use code size and complexity. Our <Link href="/blog/how-long-does-a-solana-audit-take" className="text-blue-deep">guide to audit duration</Link> gives typical ranges.</>],
          ['Ask for start dates:', <>send the same <Link href="/blog/how-to-write-an-rfp-for-a-smart-contract-audit" className="text-blue-deep">audit brief</Link> to several firms and compare when they can begin, not only what they charge.</>],
          ['Count back:', <>buffer, fix review, fixes, review, queue, booking. The <Link href="/tools/solana-audit-timeline-planner" className="text-blue-deep">audit timeline planner</Link> does this from your launch date.</>],
          ['Compare with today:', 'if the first call should already have happened, move the date or cut the scope. Do not cut the fix review.'],
        ]}
      />

      <H2>An example ten-week plan</H2>
      <P>
        This is an example for a mid-sized program with an auditor who can start about four weeks
        after booking. Your numbers will differ.
      </P>
      <BulletList
        items={[
          ['Weeks 10 to 9 before launch:', 'shortlist auditors, get quotes, sign and agree the start date and the fix review.'],
          ['Weeks 9 to 5:', 'finish tests and the specification, set up monitoring, get legal answers and freeze the code.'],
          ['Weeks 5 to 3:', 'the review. A developer answers questions the same day.'],
          ['Week 3 to week 2:', 'fix the findings and add a test for each one.'],
          ['Week 2 to week 1:', 'fix review and final report.'],
          ['Last week:', 'buffer. Deploy the reviewed commit, verify it and run the final checks. No new features.'],
        ]}
      />

      <H2>Work that runs in parallel</H2>
      <BulletList
        items={[
          ['Legal:', <>book it together with the auditor. For a token, start from the <Link href="/blog/solana-token-launch-checklist" className="text-blue-deep">token launch checklist</Link>.</>],
          ['Infrastructure:', <>choose production RPC and indexing early, then set up <Link href="/blog/solana-program-monitoring-and-alerts" className="text-blue-deep">monitoring and alerts</Link> and see them fire in a test. Set <Link href="/blog/how-to-set-solana-priority-fees" className="text-blue-deep">priority fees</Link> so launch-day transactions land.</>],
          ['Keys and upgrades:', <>move the upgrade authority to a <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">multisig</Link> and rehearse an upgrade on <Link href="/solana-glossary/devnet" className="text-blue-deep">devnet</Link>.</>],
          ['Proof of the code:', <>plan a <Link href="/blog/solana-verifiable-builds-explained" className="text-blue-deep">verifiable build</Link> so anyone can match the deployed program to the reviewed source.</>],
          ['When things go wrong:', <>write the <Link href="/blog/solana-incident-response-plan" className="text-blue-deep">incident response plan</Link> and prepare the <Link href="/blog/how-to-set-up-a-bug-bounty-for-a-solana-program" className="text-blue-deep">bug bounty</Link>.</>],
          ['Community:', 'many teams start community and content work four to eight weeks before launch. Announce a window until the final report is in.'],
        ]}
      />

      <Callout>
        <b>Announce the exact day late.</b> A date promised in public makes it much harder to
        wait for a fix review that is still running.
      </Callout>

      <H2>What usually moves the date</H2>
      <BulletList
        items={[
          ['Scope that keeps changing:', 'code edited during the review has to be read again.'],
          ['A late booking:', 'the wait for a start date can be longer than the review.'],
          ['A design finding:', 'a flaw in how the protocol works takes longer to fix than a missing check.'],
          ['Dependencies:', 'an oracle, bridge or partner program that is not ready or behaves differently on mainnet.'],
          ['Key handover left to the end:', 'multisig signers who have never signed an upgrade.'],
        ]}
      />

      <H2>Go or no-go before launch day</H2>
      <BulletList
        items={[
          ['Report:', 'every critical and high finding has a status the team can defend in public.'],
          ['Code:', 'the deployed program matches the reviewed commit.'],
          ['Control:', 'upgrade authority and admin keys sit where the documents say.'],
          ['Operations:', 'alerts reach a named person, and someone is on call for the first days.'],
          ['Limits:', 'if user funds are involved, decide the starting caps and who may raise them.'],
        ]}
      />
      <P>
        Name one person who makes the call and write down what stops the launch. If you still need an
        auditor, you can browse{' '}
        <Link href="/solana-smart-contract-audits" className="text-blue-deep">
          Solana smart contract audit providers
        </Link>
        .
      </P>
    </BlogPost>
  );
}
