import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-test-a-solana-program';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Testing a Solana program"
      answer="Test a Solana program in layers: fast in-process tests for every instruction and every way it must fail, then integration tests against a local network with real account state, then fuzzing for the rules that must always hold. Finish with a rehearsal on devnet using the same build and upgrade steps you plan for mainnet."
      glance={{
        caption: 'Solana testing layers at a glance',
        head: ['Layer', 'Common tools', 'Question it answers'],
        rows: [
          ['Instruction tests', 'LiteSVM, Mollusk', 'Does each instruction do the right thing and reject the wrong one?'],
          ['Integration tests', 'Surfpool, solana-test-validator', 'Does the whole flow work with real accounts and other programs?'],
          ['Fuzzing', 'Trident', 'Can any order or value of inputs break an invariant?'],
          ['Devnet rehearsal', 'Devnet cluster', 'Do deploy, upgrade and client code work end to end?'],
        ],
        note: 'Tools change quickly. Check each project’s documentation for the version you use.',
      }}
      summary={[
        'Write the failure tests first: wrong signer, wrong owner, wrong mint and repeated calls.',
        'Run instruction tests on every commit, because they are fast.',
        'Test calls into other programs against the real program, not a stub.',
        'Turn your invariants into fuzz tests before the audit.',
        'Passing tests do not replace an audit. They let the auditor start on harder problems.',
      ]}
      cta={{
        title: 'Tested and ready for review?',
        text: 'Describe your program, timeline and budget. Smart Match suggests verified security firms with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find an auditor →',
      }}
    >
      <P>
        A Solana program receives every account it works with from the caller. That is why a test
        suite that only proves the normal flow says little: the bugs that lose funds usually appear
        when someone passes an account, amount or order of calls you did not expect.
      </P>

      <H2>1. Test every instruction in process</H2>
      <P>
        LiteSVM runs a Solana virtual machine inside your test process, so there is no validator to
        start and no waiting for blocks. It can load your compiled program, set any account state and
        move the clock, which makes time locks and expiry rules easy to test. Mollusk is a lighter
        harness aimed at single instructions: you hand it the accounts and check the result,
        including the compute units used.
      </P>

      <H2>2. Write the tests that should fail</H2>
      <P>For each instruction, assert that it returns an error when:</P>
      <BulletList
        items={[
          ['Signer:', 'the required authority did not sign, or a different key signed.'],
          ['Owner and type:', 'an account belongs to another program or is another account type.'],
          ['Relations:', 'a vault, mint or token account does not belong to this user or this pool.'],
          ['Repetition:', 'it is called twice, or an account is initialized again or used after closing.'],
          ['Limits:', 'the amount is zero, the maximum, or large enough to overflow a calculation.'],
          ['Duplicates:', 'the same account is passed in two places.'],
        ]}
      />
      <P>
        Check for the specific error, not just any failure. A test can fail for a missing account and
        look like your access check works. For the Anchor side of these checks, use the{' '}
        <Link href="/blog/anchor-security-checklist" className="text-blue-deep">Solana Anchor security checklist</Link>.
      </P>

      <H2>3. Run the whole flow against real state</H2>
      <P>
        If your program calls a token program, an oracle or another protocol, test against that
        program as it is deployed. Surfpool is a local network that can stand in for
        solana-test-validator and load mainnet accounts as your tests need them. Current Anchor
        releases start it by default for <code>anchor test</code>, and the{' '}
        <code>--validator legacy</code> option uses solana-test-validator instead. This layer also
        catches client mistakes, such as wrong seeds or transactions that are too large.
      </P>

      <H2>4. Fuzz the invariants</H2>
      <P>
        An invariant is a rule that must hold after any sequence of actions, for example that the
        vault always holds at least what users can withdraw. Trident is a fuzzing framework for
        Solana programs that generates many sequences of instructions and inputs and checks your
        rules after them. Start with two or three invariants about money and permissions.
      </P>

      <H2>5. Watch compute and rehearse on devnet</H2>
      <P>
        An instruction gets 200,000 compute units by default and a transaction can request at most
        1.4 million, so measure the worst case, with full lists and the largest accounts. Then deploy
        to devnet with the same commands and keys setup you plan to use later, run an upgrade (see{' '}
        <Link href="/blog/how-to-upgrade-a-solana-program-safely" className="text-blue-deep">how to upgrade a Solana program safely</Link>), and
        confirm that{' '}
        <Link href="/blog/solana-verifiable-builds-explained" className="text-blue-deep">the build can be verified</Link>.
      </P>

      <H2>What to hand your auditor</H2>
      <BulletList
        items={[
          ['One command:', 'the suite runs from a clean checkout, with tool versions written down.'],
          ['Invariants:', 'the list you fuzz, and which ones are not covered yet.'],
          ['Gaps:', 'instructions or integrations that have no tests, said plainly.'],
        ]}
      />

      <Callout>
        <b>Tests show what you thought of.</b> An independent review looks for what you did not.
        Prepare it with the{' '}
        <Link href="/blog/solana-audit-readiness-checklist" className="text-blue-deep">audit readiness checklist</Link>, and
        read a deployed program’s upgrade settings with the free{' '}
        <Link href="/tools/solana-program-check" className="text-blue-deep">program check</Link>.
      </Callout>
    </BlogPost>
  );
}
