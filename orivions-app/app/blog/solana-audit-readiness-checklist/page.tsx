import Link from 'next/link';
import ChecklistGuide from '@/components/ChecklistGuide';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';
import { READINESS_GROUPS } from '@/lib/auditReadiness';

const SLUG = 'solana-audit-readiness-checklist';

export const metadata = postMetadata(SLUG);

const GROUPS = READINESS_GROUPS;

const PRE = 'mt-4 overflow-x-auto rounded-2xl border border-line bg-bg-soft p-5 text-[13px] leading-relaxed text-ink/90';

const CLEAN_CHECKOUT = `git clone <REPO_URL> audit-check && cd audit-check
git checkout <AUDIT_TAG>
git rev-parse HEAD            # the commit hash you send to the auditor

rustc --version && solana --version && anchor --version

anchor build                  # native programs: cargo build-sbf
anchor test                   # native programs: cargo test-sbf
cargo clippy --all-targets
cargo audit                   # install once: cargo install cargo-audit`;

const HANDOVER = `Project:
Repository and access:
Commit or tag to review:
Programs in scope (name, program ID if deployed):
Out of scope:
Build and test commands, with tool versions:
Spec and invariants (links):
Trust model (keys, who holds them, upgrade authority):
Off-chain dependencies (oracles, keepers, indexers):
Known issues:
Previous audits:
Developer on call (name, channel, time zone):
Launch date and fix window:`;

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Audit readiness checklist"
      answer="Before a Solana audit starts, freeze one tagged commit, finish the features in scope, write a short spec with your invariants, make the tests run in one command, agree the scope in writing and keep a developer on call. Teams that arrive prepared get more review time spent on real bugs and usually shorten the audit by days."
      glance={{
        caption: 'Solana audit readiness at a glance',
        head: ['Group', 'Items', 'Done when'],
        rows: [
          ['Code', '3', 'One tagged commit with finished features builds from a clean checkout'],
          ['Documentation', '3', 'Spec, invariants and trust model are written down'],
          ['Tests', '3', 'One command runs the suite, including failure paths and the money math'],
          ['Process', '3', 'Scope is in writing, a developer is on call and the fix window is booked'],
        ],
      }}
      summary={[
        'Prepare a frozen commit, a short spec, a list of invariants and tests that run in one command.',
        'Agree scope, exclusions and the fix review in writing before the start date.',
        'Keep a developer available to answer auditor questions within hours.',
        'Reserve engineering time for the fix window after the first report.',
        'Preparation does not replace the audit. It makes the audit time count.',
      ]}
      cta={{
        title: 'Find a Solana auditor',
        text: 'Describe your program, timeline and budget. Smart Match suggests verified security firms with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find an auditor →',
      }}
    >
      <P>
        An audit is billed in engineer-days, and every day an auditor spends setting up your project
        or guessing what a function should do is a day not spent looking for bugs. The twelve items
        below are what a well-prepared team hands over before the start date.
      </P>

      {GROUPS.map((g) => (
        <section key={g.title}>
          <H2>{g.title}</H2>
          <BulletList items={g.items} />
        </section>
      ))}

      <Callout>
        <b>Do the spec and invariants first.</b> Writing them often exposes a design problem before
        anyone is paid to find it, and it is the single most useful document you can give an
        auditor.
      </Callout>

      <H2>Check it from a clean checkout</H2>
      <P>
        Run this on a machine or container that has never built the project. If your tests are in
        TypeScript, install the JavaScript dependencies first. If the suite itself is thin, start with{' '}
        <Link href="/blog/how-to-test-a-solana-program" className="text-blue-deep">
          how to test a Solana program
        </Link>
        . Every manual fix, local file or
        question to a colleague that you need along the way belongs in the README.
      </P>
      <pre className={PRE}>{CLEAN_CHECKOUT}</pre>
      <P>
        Read the clippy and cargo audit output before the auditor does. Fix what matters and write
        one line for each warning you decide to keep.
      </P>

      <H2>Audit handover note you can copy</H2>
      <P>
        Put these lines in one document and send it with the repository invite. It also answers most
        of what a firm needs for a quote; the{' '}
        <Link href="/tools/audit-rfp-generator" className="text-blue-deep">
          audit RFP generator
        </Link>{' '}
        builds that version for you.
      </P>
      <pre className={PRE}>{HANDOVER}</pre>

      <H2>Readiness checklist or audit checklist?</H2>
      <P>
        This page is about what your team prepares. If you are looking for what to check in the code
        itself, such as signers, account owners, PDA seeds and cross-program calls, use the{' '}
        <Link href="/blog/anchor-security-checklist" className="text-blue-deep">
          Solana Anchor security checklist
        </Link>
        . Run it before the audit starts, so the auditor spends time on harder problems.
      </P>

      <H2>How preparation changes the timeline</H2>
      <P>
        Booking and the wait for a slot usually take longer than the review itself, so preparation
        cannot remove them. What it can do is keep the review from stretching: a frozen commit,
        clear spec and working tests avoid re-reading and back-and-forth. The full breakdown is in{' '}
        <Link href="/blog/how-long-does-a-solana-audit-take" className="text-blue-deep">
          how long a Solana audit takes
        </Link>
        . For what the audit costs, see{' '}
        <Link href="/blog/solana-smart-contract-audit-cost" className="text-blue-deep">
          the audit cost guide
        </Link>{' '}
        and the{' '}
        <Link href="/tools/solana-audit-cost-calculator" className="text-blue-deep">
          cost calculator
        </Link>
        .
      </P>
      <P>
        When the code is frozen, send every firm the same brief: see{' '}
        <Link href="/blog/how-to-write-an-rfp-for-a-smart-contract-audit" className="text-blue-deep">
          how to write an RFP for a smart contract audit
        </Link>
        . Then choose the firm with{' '}
        <Link href="/blog/how-to-choose-a-solana-smart-contract-auditor" className="text-blue-deep">
          the auditor checklist
        </Link>
        , and plan the rest of the launch with the{' '}
        <Link href="/blog/solana-pre-launch-security-checklist" className="text-blue-deep">
          pre-launch security checklist
        </Link>
        .
      </P>

      <ChecklistGuide current={SLUG} />

      <P>
        Want a score? Run the free <Link href="/tools/solana-audit-readiness-check" className="text-blue-deep">audit readiness check</Link>: the same twelve items, two minutes, and a list of what to fix first. Related: see <Link href="/blog/how-to-compare-solana-audit-firms" className="text-blue-deep">how to compare audit firms</Link>.
      </P>
    </BlogPost>
  );
}
