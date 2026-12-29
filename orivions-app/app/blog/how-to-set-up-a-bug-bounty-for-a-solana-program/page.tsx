import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-set-up-a-bug-bounty-for-a-solana-program';

export const metadata = postMetadata(SLUG);

const PRE = 'mt-4 overflow-x-auto rounded-2xl border border-line bg-bg-soft p-5 text-[13px] leading-relaxed text-ink';

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Set up a Solana bug bounty"
      answer="To set up a bug bounty for a Solana program, fix the scope (program addresses and source), define severity levels, set rewards that grow with the value at risk, write the rules and a safe harbor, publish a contact path, and agree who triages and pays. Launch it after the audit and fix review, and keep it running while the program holds funds."
      glance={{
        caption: 'Eight steps to a working bug bounty',
        head: ['Step', 'What to decide', 'Output'],
        rows: [
          ['1. Scope', 'Which program addresses and which repository commit', 'A list of in-scope programs, plus what is out of scope'],
          ['2. Severity', 'What counts as critical, high, medium and low', 'A short severity table with examples'],
          ['3. Rewards', 'How much each level pays and the maximum', 'A reward table tied to the value at risk'],
          ['4. Rules', 'How researchers must test and report', 'Rules: no mainnet exploits, no user data, proof of concept'],
          ['5. Safe harbor', 'What you promise to researchers who follow the rules', 'A written statement, reviewed by a lawyer'],
          ['6. Contact', 'Where a report goes and who reads it', 'A security.txt in the program and a policy page'],
          ['7. Triage and pay', 'Who answers, how fast, from which wallet', 'A named owner, a response target, a funded reserve'],
          ['8. Fix and disclose', 'How a confirmed bug is fixed and published', 'A path to fix review, upgrade and a public note'],
        ],
        note: 'Run the bounty after the audit and fix review. It adds to them and replaces neither.',
      }}
      summary={[
        'A bounty is a public promise to pay for valid reports. Write the promise down before you announce it.',
        'List the program addresses and the commit in scope, and what is out of scope.',
        'Scale rewards with the value at risk, so reporting is clearly better than exploiting.',
        'Embed a security.txt in the program so a report reaches a person and not a public thread.',
        'Decide in advance who triages, who pays, and how a fix is shipped through your upgrade authority.',
      ]}
      cta={{
        title: 'Need an audit before the bounty?',
        text: 'Tell us what you are launching. We suggest audit providers we checked by hand, with a reason for each. Free for teams.',
        href: '/smart-match',
        label: 'Get matched →',
      }}
    >
      <P>
        A bounty page that says &quot;we pay for bugs&quot; is not a bug bounty. Researchers want to
        know what is in scope, what a report earns, how fast you answer and whether they are safe
        if they follow your rules. This guide covers the setup for a Solana program, step by step.
        If you are still deciding between a bounty and an audit, read{' '}
        <Link href="/blog/smart-contract-audit-vs-bug-bounty" className="text-blue-deep">
          audit vs bug bounty
        </Link>{' '}
        first. The short version: audit first, bounty after.
      </P>

      <H2>1. Define the scope</H2>
      <P>
        List every program address that is in scope, the repository and the commit that matches
        what runs on mainnet, and the programs that are not yours, such as the token program or an
        oracle you only read from. Researchers should be able to confirm that the code they read is
        the code on chain, so publish a{' '}
        <Link href="/blog/solana-verifiable-builds-explained" className="text-blue-deep">
          verifiable build
        </Link>{' '}
        if you can. Also say what is out of scope: websites and front ends, third-party
        dependencies, attacks that need a stolen key, and issues already reported in an audit.
      </P>

      <H2>2. Write severity levels</H2>
      <P>
        Use four levels and give one example for each, in your own terms. Severity should follow
        the impact on users and funds, not how clever the bug is.
      </P>
      <BulletList
        items={[
          ['Critical:', 'direct loss or theft of user funds, or permanent lock of funds, with no special conditions. Example: a missing signer check that lets anyone withdraw from a vault.'],
          ['High:', 'loss of funds under limited conditions, or a bug that breaks a core invariant. Example: a rounding error that lets an attacker drain small amounts repeatedly.'],
          ['Medium:', 'temporary lock of funds, denial of service on one function, or loss of yield. Example: an instruction that fails for some account states.'],
          ['Low:', 'minor issues without loss of funds. Example: wrong error codes or missing events.'],
        ]}
      />

      <H2>3. Set rewards that match the risk</H2>
      <P>
        Set the reward for your own protocol instead of copying another program. If the most a researcher can earn is far below
        what an attacker could take, the bounty invites the wrong outcome. Scale the critical reward
        with the funds the program can lose, set a maximum you can actually pay, and say how it is
        calculated. State the currency, and hold the reserve in the treasury before you announce the
        bounty. A promise you cannot pay damages your reputation with researchers quickly.
      </P>

      <H2>4. Write the rules</H2>
      <BulletList
        items={[
          ['Test safely:', 'ask researchers to prove the bug on a local validator with cloned accounts or on devnet, and not to exploit it on mainnet or touch the funds of other users.'],
          ['Proof of concept:', 'require steps to reproduce, ideally a test, so you can verify the bug in minutes.'],
          ['Private reporting:', 'ask for reports through the private contact only, and for no public disclosure until the fix is live.'],
          ['No user data and no social engineering:', 'rule out phishing, attacks on staff and access to personal data.'],
          ['Duplicates:', 'the first valid report is paid, and later ones on the same bug are not.'],
        ]}
      />

      <H2>5. Add a safe harbor</H2>
      <P>
        A safe harbor is a written promise not to take legal action against researchers who follow
        the rules. Without it, a careful researcher may decide that reporting is not worth the
        risk. The wording depends on where you operate, so have a lawyer review it. This is not
        legal advice.
      </P>

      <H2>6. Publish the contact path</H2>
      <P>
        A Solana program can embed a security.txt in its own binary. Explorers show it on the
        program page when it is present, and it gives researchers a contact, a link to your policy
        and the source. The{' '}
        <a
          href="https://github.com/neodyme-labs/solana-security-txt"
          className="text-blue-deep"
          rel="noopener noreferrer"
          target="_blank"
        >
          solana-security-txt
        </a>{' '}
        crate provides a macro for it:
      </P>
      <pre className={PRE}>{`use solana_security_txt::security_txt;

#[cfg(not(feature = "no-entrypoint"))]
security_txt! {
    name: "Your Program",
    project_url: "https://example.com",
    contacts: "email:security@example.com",
    policy: "https://example.com/security"
}`}</pre>
      <P>
        Use a shared address that someone checks every day. Our free{' '}
        <Link href="/tools/solana-program-check" className="text-blue-deep">
          Solana program upgrade authority checker
        </Link>{' '}
        shows whether a program address has a security.txt.
      </P>

      <H2>7. Decide who triages and who pays</H2>
      <BulletList
        items={[
          ['A named owner:', 'one person who reads reports, with a backup. Reports sent to a shared inbox with no owner get lost.'],
          ['A response target:', 'for example, acknowledge within two business days and say so in the policy. Then keep to it.'],
          ['An engineer who can reproduce:', 'someone who knows the code and can confirm severity quickly.'],
          ['A payment path:', 'the wallet or multisig that pays, who signs, and how long payment takes after the fix.'],
        ]}
      />

      <Callout>
        <b>Plan the fix before the first report.</b> A confirmed critical bug is an incident. If you
        have no pause option and the{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">
          upgrade authority sits behind a multisig and timelock
        </Link>
        , you need an emergency path for a fix. Write it into your{' '}
        <Link href="/blog/solana-incident-response-plan" className="text-blue-deep">
          incident response plan
        </Link>
        .
      </Callout>

      <H2>8. Fix, review and disclose</H2>
      <P>
        Reproduce the bug, patch it, get the patch reviewed (see{' '}
        <Link href="/solana-glossary/fix-review" className="text-blue-deep">fix review</Link>), deploy
        it through your upgrade process and then pay the researcher. Agree a disclosure date with
        them and publish a short note after the fix is live. Researchers share which programs treat
        them well.
      </P>

      <H2>When to launch it</H2>
      <P>
        Launch the bounty after the audit and fix review, at or shortly after mainnet launch, and
        before the value locked grows. Update the scope whenever the code changes, and re-audit
        major upgrades. Before mainnet, also go through the{' '}
        <Link href="/blog/solana-pre-launch-security-checklist" className="text-blue-deep">
          Solana pre-launch security checklist
        </Link>
        . To find a reviewer, browse the{' '}
        <Link href="/solana-smart-contract-audits" className="text-blue-deep">
          Solana smart contract audit providers
        </Link>{' '}
        we have checked, and see the glossary entry for{' '}
        <Link href="/solana-glossary/bug-bounty" className="text-blue-deep">bug bounty</Link>.
      </P>
    </BlogPost>
  );
}
