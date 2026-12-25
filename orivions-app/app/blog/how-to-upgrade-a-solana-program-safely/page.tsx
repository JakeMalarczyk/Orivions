import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-upgrade-a-solana-program-safely';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Upgrade a Solana program safely"
      answer="To upgrade a Solana program safely, build the new binary in a verifiable way, check that it still reads every existing account, write it to a buffer account, test the upgrade on devnet, and have the upgrade authority, ideally a multisig, apply it. Keep the previous binary so you can roll back, then verify the deployed code against the source."
      glance={{
        caption: 'A safe upgrade, step by step',
        head: ['Step', 'What you do', 'What it protects'],
        rows: [
          ['1. Diff', 'List every change to code and account layouts', 'Old accounts that the new code cannot read'],
          ['2. Review', 'Have the changed code reviewed or audited', 'New bugs shipped as a quick fix'],
          ['3. Build', 'Build the binary in a reproducible way', 'A binary nobody can match to the source'],
          ['4. Rehearse', 'Write a buffer, run the upgrade on devnet', 'Surprises on the day'],
          ['5. Apply', 'Upgrade authority applies the buffer', 'Upgrades by a single key'],
          ['6. Verify', 'Compare the deployed code with the source', 'Silent mismatch, no way back'],
        ],
        note: 'Keep a copy of the previous binary. A rollback is another upgrade, and it needs the same authority.',
      }}
      summary={[
        'An upgradeable program keeps its address. The code changes, the accounts stay.',
        'The new code must still read every account written by the old code.',
        'New code is written to a buffer first, then the upgrade authority applies it.',
        'A program account cannot grow by itself. Plan its size before you need more.',
        'Rehearse on devnet, keep the old binary and verify the deployed code afterwards.',
      ]}
      cta={{
        title: 'Need a second pair of eyes on an upgrade?',
        text: 'Describe the change and your timeline. Smart Match suggests verified Solana development and audit teams with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find a provider →',
      }}
    >
      <P>
        A live Solana program is rarely finished. A bug needs a fix, a feature needs a new
        instruction, a limit needs to change. Most programs are deployed as upgradeable, so the code
        can be replaced while the program keeps its address. That flexibility is also the risk: an
        upgrade is a new release that runs against real accounts and real funds, with no staging
        copy of mainnet.
      </P>

      <H2>What an upgrade changes and what it does not</H2>
      <P>
        An upgradeable program has a program account and a separate account that holds its
        executable code. The{' '}
        <Link href="/solana-glossary/upgrade-authority" className="text-blue-deep">upgrade authority</Link>{' '}
        is the key allowed to replace that code. After an upgrade the program id is the same, so
        users and other programs keep calling it. The data accounts the program owns are not touched
        at all. They hold whatever the old code wrote, and the new code has to understand it.
      </P>

      <H2>1. Check that old accounts still work</H2>
      <P>
        This is where most upgrade failures start. Before you write the fix, list every account type
        and every field the change touches.
      </P>
      <BulletList
        items={[
          ['Do not reorder or resize fields:', 'accounts are read by byte position, so moving a field changes what every existing account means.'],
          ['Watch the discriminator:', 'Anchor derives the 8-byte account tag from the struct name, so renaming an account type makes old accounts unreadable.'],
          ['Add fields at the end:', 'a longer account needs a reallocation, and a single instruction can grow an account by at most 10 KiB.'],
          ['Reserve space early:', 'a padding field in the first version makes later additions cheaper and safer.'],
          ['Test with real data:', 'load copies of existing accounts in a local test and run the new code against them.'],
        ]}
      />
      <P>
        If the layout must change, consider a version field, so the code can read both formats, and
        a migration instruction that upgrades accounts one by one. See{' '}
        <Link href="/solana-glossary/discriminator" className="text-blue-deep">discriminator</Link>{' '}
        and{' '}
        <Link href="/solana-glossary/account" className="text-blue-deep">account</Link>{' '}
        in the glossary for the background.
      </P>

      <H2>2. Review the change, not only the fix</H2>
      <P>
        A hotfix is still new code. Review the diff against the last audited version, and send
        anything that touches funds, authorities or account validation to your auditor for a short
        re-review. Ask for a{' '}
        <Link href="/solana-glossary/fix-review" className="text-blue-deep">fix review</Link>{' '}
        when the change answers an audit finding, as described in{' '}
        <Link href="/blog/what-to-do-after-a-solana-audit" className="text-blue-deep">what to do after a Solana audit</Link>.
        Adding new instructions to an audited program changes the audit scope, so tell your auditor
        what is new.
      </P>

      <H2>3. Build the binary so others can check it</H2>
      <P>
        Build from a tagged commit with a reproducible build, so the binary can be matched to the
        source later. Our guide to{' '}
        <Link href="/blog/solana-verifiable-builds-explained" className="text-blue-deep">verifiable builds</Link>{' '}
        explains how this works. Record the commit, the toolchain and the hash of the binary in your
        release notes.
      </P>

      <H2>4. Write to a buffer and rehearse</H2>
      <P>
        The Solana command line tool can write a new binary to a buffer account before anything
        changes in the live program. A buffer has its own authority, and the funds that pay its rent
        come back when it is closed or used. Rehearse the whole flow on{' '}
        <Link href="/solana-glossary/devnet" className="text-blue-deep">devnet</Link>{' '}
        with the same keys setup you use in production: deploy the old version, create accounts with
        it, write a buffer, upgrade, and run your tests against the result. This is part of the
        checks in{' '}
        <Link href="/blog/how-to-test-a-solana-program" className="text-blue-deep">how to test a Solana program</Link>.
      </P>
      <P>
        Also check the size. The code account has a fixed size set at the first deployment, and the
        command line tool allocates extra room by default. If the new binary is larger than the room
        you have, extend the program before the upgrade. Check the options of your CLI version rather
        than relying on an old guide.
      </P>

      <H2>5. Apply the upgrade with the right keys</H2>
      <P>
        If the upgrade authority is a single wallet, one stolen key can replace your code. Put it in
        a{' '}
        <Link href="/solana-glossary/multisig" className="text-blue-deep">multisig</Link>{' '}
        and consider a{' '}
        <Link href="/solana-glossary/timelock" className="text-blue-deep">timelock</Link>{' '}
        so users can see a change before it takes effect. A common pattern is to write the buffer
        with a deployer key, hand the buffer authority to the multisig, and let the signers inspect
        and approve the upgrade. Setup details are in{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">securing the upgrade authority with a multisig</Link>.
      </P>
      <P>
        Pick a quiet time, tell users what is changing, and have the people who can pause or
        roll back available while it runs.
      </P>

      <H2>6. Verify and keep a way back</H2>
      <P>
        After the upgrade, confirm that the code on chain matches the source you tagged, and run a
        smoke test with a small real transaction. Keep the previous binary: the command line tool
        can also download the code that is currently deployed, so save a copy before you upgrade.
        A rollback is simply another upgrade to the old binary, so it needs the same keys and the
        same care. Put this in your{' '}
        <Link href="/blog/solana-incident-response-plan" className="text-blue-deep">incident response plan</Link>{' '}
        and watch the program after the release with the alerts from{' '}
        <Link href="/blog/solana-program-monitoring-and-alerts" className="text-blue-deep">monitoring and alerts</Link>.
      </P>

      <H2>When to stop upgrading</H2>
      <P>
        A program that is stable and holds user funds can be made immutable by removing the upgrade
        authority. This cannot be undone, so do it only when the code is audited and you are sure
        you will not need another fix. Many teams keep the multisig and a timelock instead, and
        remove the authority later.
      </P>

      <Callout>
        <b>An upgrade is a release, not a hotfix.</b> Diff it, review it, rehearse it and keep the
        old binary. The most expensive upgrade bugs are the ones that read old accounts wrongly, and
        no test on empty accounts will show them.
      </Callout>
    </BlogPost>
  );
}
