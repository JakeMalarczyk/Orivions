import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'what-to-do-after-a-solana-audit';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="After a Solana audit"
      answer="After a Solana audit, triage every finding, fix each one in its own commit on the audited code, and send the fixes back to the auditor for a fix review. Deploy only the commit named in the final report, publish the report with any open findings explained, and keep the upgrade authority under control after launch."
      glance={{
        caption: 'After the first report: steps in order',
        head: ['Step', 'What you do', 'Output'],
        rows: [
          ['Triage', 'Read every finding with the auditor and agree an owner for each', 'Fix list with owners'],
          ['Fix', 'One commit per finding, no new features mixed in', 'Fix branch'],
          ['Fix review', 'Auditor checks each fix and updates the status', 'Final report with a commit hash'],
          ['Deploy', 'Build from the reported commit and verify the build', 'Verified program'],
          ['Publish', 'Share the report, including open findings', 'Public report and summary'],
        ],
        note: 'The order matters: a change after the fix review is code nobody has reviewed.',
      }}
      summary={[
        'The first report is a list of findings, not a clean bill of health.',
        'Fix on the audited commit and keep every fix small and separate.',
        'Do not add features until the fix review is done.',
        'Deploy the commit named in the final report and verify the build.',
        'Publish the report as it is, with open findings and your reasons.',
      ]}
      cta={{
        title: 'Need a fix review or a second pair of eyes?',
        text: 'Describe your program, timeline and budget. Smart Match suggests verified security firms with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find an auditor →',
      }}
    >
      <P>
        When the first report arrives, the audit is not finished. The report describes the code at one
        commit, and your team now has to change that code. How you make those changes decides whether
        the final report still describes what you launch.
      </P>

      <H2>1. Triage the findings with the auditor</H2>
      <P>
        Go through the report together in one call. For each finding, agree whether you will fix it,
        change the design, or accept the risk, and write down who owns it. If you do not understand a
        finding or disagree with its severity, ask now. Auditors would rather explain than review a
        wrong fix later. Use our guide to{' '}
        <Link href="/blog/how-to-read-a-smart-contract-audit-report" className="text-blue-deep">reading an audit report</Link>{' '}
        if the statuses and severity levels are new to you.
      </P>

      <H2>2. Fix on the audited commit, one finding at a time</H2>
      <P>
        Branch from the commit the auditors reviewed. Make one commit per finding and name the finding
        in the message, so the reviewer can check each fix against the issue it closes. Keep unrelated
        refactors and new features out of this branch: every extra line is code the fix review has to
        read as well.
      </P>
      <BulletList
        items={[
          ['Add a test:', 'for each finding, a test that fails on the old code and passes on the fix.'],
          ['Fix the cause:', 'a patch for the one example in the report can leave the same bug elsewhere.'],
          ['Explain what you did not fix:', 'a short written reason for every finding you accept or defer.'],
        ]}
      />
      <P>
        Tests for these fixes belong in the same suite described in our guide to{' '}
        <Link href="/blog/how-to-test-a-solana-program" className="text-blue-deep">testing a Solana program</Link>.
      </P>

      <H2>3. Send the fixes for a fix review</H2>
      <P>
        Give the auditor the fix branch and the list of findings with the commit for each. The
        auditor checks every fix and updates its status in the report. Agree before you sign what the
        fix review covers and how many rounds it includes. A broader re-audit is needed when the fixes
        change a lot of code, and that is a separate piece of work. See{' '}
        <Link href="/blog/how-long-does-a-solana-audit-take" className="text-blue-deep">how long an audit takes</Link>{' '}
        to plan the time.
      </P>

      <H2>4. Deploy what was reviewed</H2>
      <P>
        The final report names a commit. Build the program from that commit, deploy it, and publish a{' '}
        <Link href="/blog/solana-verifiable-builds-explained" className="text-blue-deep">verifiable build</Link>{' '}
        so anyone can check that the deployed program matches the source. If you must change the code
        after the fix review, ask the auditor to review that difference before it ships.
      </P>
      <P>
        Decide who can upgrade the program from day one. The{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">upgrade authority</Link>{' '}
        should sit in a multisig or be removed on purpose, and the choice should be written down.
      </P>

      <H2>5. Publish the report</H2>
      <P>
        Publish the full final report, not a summary with only the good parts. Findings that are open
        or acknowledged should have a plain explanation next to them. Readers who know how to read a
        report will look for exactly these items, and a team that explains them looks more trustworthy
        than one that hides them. Link the report from your documentation and name the commit it
        covers.
      </P>

      <H2>6. Keep going after launch</H2>
      <P>
        An audit covers one version at one time. Set up{' '}
        <Link href="/blog/solana-program-monitoring-and-alerts" className="text-blue-deep">monitoring and alerts</Link>,
        write an{' '}
        <Link href="/blog/solana-incident-response-plan" className="text-blue-deep">incident response plan</Link>,
        and consider a{' '}
        <Link href="/blog/how-to-set-up-a-bug-bounty-for-a-solana-program" className="text-blue-deep">bug bounty</Link>{' '}
        for the period after launch. Every later change to the program needs its own review.
      </P>

      <Callout>
        <b>Do not launch on the day the first report arrives.</b> Leave time for the fixes and the fix
        review, and check the rest of your launch with the{' '}
        <Link href="/blog/solana-pre-launch-security-checklist" className="text-blue-deep">pre-launch security checklist</Link>.
      </Callout>
    </BlogPost>
  );
}
