import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'audit-contest-vs-private-audit';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Audit contest vs private audit"
      answer="A private audit gives you a named team that reviews your code under NDA, explains its findings and checks your fixes. An audit contest gives you many independent researchers for a fixed time, paid from a prize pool by the findings they report, usually with the code and results made public. For a first launch of a program that holds funds, most teams start with a private audit. A contest fits best afterwards, on frozen and well-documented code, as a second wide look before or soon after mainnet."
      glance={{
        caption: 'Private audit and audit contest side by side',
        head: ['', 'Private audit', 'Audit contest'],
        rows: [
          ['Who reviews', 'A named team, usually a few auditors', 'Many independent researchers'],
          ['How they are paid', 'A fixed fee agreed in advance', 'A prize pool split by valid findings'],
          ['Code visibility', 'Shared under NDA', 'Shared with participants, often public'],
          ['Depth', 'Deep, guided by your threat model', 'Wide, depth varies by researcher'],
          ['Talking to reviewers', 'Calls and a shared channel throughout', 'Mostly written questions'],
          ['Fix review', 'Usually included', 'Often bought separately'],
          ['Report', 'One report, you decide when to publish', 'Public results after judging'],
          ['Best for', 'First review of new code', 'A second wide look at frozen code'],
        ],
        note: 'Terms differ by contest platform and audit firm. Check how the pool is paid if few valid findings come in, and what a firm includes in its fixed fee.',
      }}
      summary={[
        'A private audit buys depth, a known team and a fix review.',
        'A contest buys breadth: many researchers, paid by findings.',
        'Contests usually make the code and results public.',
        'Most teams start with a private audit and add a contest or a bug bounty later.',
        'Both need frozen, documented code and a clear scope.',
      ]}
      cta={{
        title: 'Need a private audit before mainnet?',
        text: 'Describe your program, its size and your launch date. Smart Match suggests human-verified Solana auditors with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find an auditor →',
      }}
    >
      <P>
        Teams preparing a launch now have two common ways to buy a security review. They can hire an
        audit firm for a private audit, or run a public audit contest on one of the competitive
        audit platforms. Both find bugs. They differ in who reads your code, how deeply, how they are
        paid and what becomes public. This guide explains the trade-off so you can pick the right one,
        or the right order for both.
      </P>

      <H2>How a private audit works</H2>
      <P>
        You agree a scope, a fee and dates with an audit firm. A small team of named auditors reads
        the code, asks questions on calls, and delivers a report with findings ranked by{' '}
        <Link href="/solana-glossary/finding-severity" className="text-blue-deep">severity</Link>.
        You fix them and the same team checks the fixes in a{' '}
        <Link href="/solana-glossary/fix-review" className="text-blue-deep">fix review</Link>. The
        code stays private under NDA and you decide when to publish the report. Our guides on{' '}
        <Link href="/blog/how-long-does-a-solana-audit-take" className="text-blue-deep">audit timelines</Link>{' '}
        and{' '}
        <Link href="/blog/solana-smart-contract-audit-cost" className="text-blue-deep">audit cost</Link>{' '}
        cover the planning side.
      </P>

      <H2>How an audit contest works</H2>
      <P>
        You fund a prize pool and set a fixed window. Independent researchers read the code during
        that window and submit findings. After it closes, judges remove duplicates and invalid
        reports, rank the rest by severity and split the pool between the valid findings, with
        rarer and more severe findings earning more. Results are usually published once fixes are in.
        The format draws many reviewers with different backgrounds, which is its main strength.
      </P>

      <H2>Where a private audit is stronger</H2>
      <BulletList
        items={[
          ['Depth on complex logic:', 'a team that owns the whole review follows long attack paths across instructions and builds a model of your protocol.'],
          ['Working with you:', 'auditors can ask about intent and design on a call, which matters when the specification lives in your head.'],
          ['Confidentiality:', 'the code does not have to be public before launch.'],
          ['Accountability:', 'one firm stands behind one report, which partners, investors and exchanges know how to read.'],
          ['Fixes checked:', 'the fix review is usually part of the same engagement.'],
        ]}
      />

      <H2>Where a contest is stronger</H2>
      <BulletList
        items={[
          ['Breadth:', 'many people look at the same code from different angles, which can surface bugs a small team missed.'],
          ['Paying for results:', 'payouts follow valid findings, so the budget goes to what was found.'],
          ['Public signal:', 'an open contest with published results shows users the code was read by many people.'],
          ['Second look:', 'it works well on code that already passed a private audit, before or soon after mainnet.'],
        ]}
      />

      <H2>The risks to plan for</H2>
      <P>
        Contests usually mean sharing the code with a large group before launch, so plan for it to be
        public. Depth varies from researcher to researcher, and complex economic logic may get less
        attention than isolated bugs. Judging takes time after the window closes, and fixes may not
        be reviewed unless you arrange it. Private audits have their own risks: a small team can miss
        what a fresh pair of eyes would catch, and a review is only as good as its{' '}
        <Link href="/solana-glossary/audit-scope" className="text-blue-deep">scope</Link>. Our{' '}
        <Link href="/blog/how-to-compare-solana-audit-firms" className="text-blue-deep">audit firm comparison framework</Link>{' '}
        helps you check a firm before you sign.
      </P>

      <H2>A common order for a Solana launch</H2>
      <BulletList
        items={[
          ['1. Prepare:', <>freeze the code, write documentation and a threat model, and run the <Link href="/blog/solana-audit-readiness-checklist" className="text-blue-deep">audit readiness checklist</Link>.</>],
          ['2. Private audit:', 'a named team reviews the code, you fix, they check the fixes.'],
          ['3. Optional contest:', 'run it on the fixed code if the program holds significant value or is complex, and if public code is acceptable.'],
          ['4. Launch with a bounty:', <>keep a standing bug bounty after mainnet, as described in <Link href="/blog/how-to-set-up-a-bug-bounty-for-a-solana-program" className="text-blue-deep">how to set up a bug bounty</Link>.</>],
        ]}
      />
      <P>
        For how audits and bounties fit together, see{' '}
        <Link href="/blog/smart-contract-audit-vs-bug-bounty" className="text-blue-deep">smart contract audit vs bug bounty</Link>.
        For the bug classes every reviewer will look for, read{' '}
        <Link href="/blog/solana-smart-contract-vulnerabilities" className="text-blue-deep">Solana smart contract vulnerabilities</Link>.
      </P>

      <Callout>
        <b>Choose by what you need most.</b> If you need depth, a fix review and private code, start
        with a private audit. If your code is frozen, documented and already reviewed, a contest adds
        breadth. Running both, in that order, is common for programs that hold real funds.
      </Callout>
    </BlogPost>
  );
}
