import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'solana-smart-contract-vulnerabilities';

const g = (id: string, label: string) => (
  <Link href={`/solana-glossary/${id}`} className="text-blue-deep">{label}</Link>
);

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Solana smart contract vulnerabilities"
      answer="Most serious bugs in Solana programs come from accounts the program trusts without checking. A Solana instruction receives every account from the caller, so the program itself must confirm who signed, which program owns each account, what type of data it holds and which program it calls. The ten bug classes below cover what auditors look for first: missing signer and owner checks, type confusion, arbitrary CPI, unchecked PDAs, arithmetic, reinitialization, account revival, duplicate accounts and unchecked extra accounts."
      glance={{
        caption: 'Ten Solana bug classes and the check that stops each one',
        head: ['Bug class', 'What goes wrong', 'The check'],
        rows: [
          ['Missing signer check', 'Anyone can act as the authority', 'Require the authority to sign'],
          ['Missing owner check', 'A fake account with forged data is accepted', 'Confirm the owning program'],
          ['Type confusion', 'One account type is read as another', 'Check the discriminator'],
          ['Arbitrary CPI', 'The program calls an attacker program', 'Check the program id before calling'],
          ['Unchecked PDA', 'A look-alike address is accepted', 'Re-derive with the canonical bump'],
          ['Arithmetic', 'Values wrap or round the wrong way', 'Checked math, rounding in the protocol\u2019s favour'],
          ['Reinitialization', 'Existing state is overwritten', 'Initialize once, reject a second time'],
          ['Account revival', 'A closed account comes back to life', 'Close fully in one step'],
          ['Duplicate accounts', 'The same account is passed twice', 'Require distinct accounts'],
          ['Unchecked extra accounts', 'Spoofed accounts slip in unchecked', 'Validate every remaining and sysvar account'],
        ],
        note: 'Anchor account types and constraints handle several of these, but only when they are used on every account, every time.',
      }}
      summary={[
        'On Solana the caller supplies every account, so the program must verify each one.',
        'Signer, owner and type checks stop the largest group of serious bugs.',
        'Every cross-program call needs a checked program id.',
        'Anchor helps, but raw AccountInfo fields and remaining accounts skip its checks.',
        'Use this list to prepare for an audit, not to replace one.',
      ]}
      cta={{
        title: 'Want a team to check your program?',
        text: 'Describe the program, its size and your launch date. Smart Match suggests human-verified Solana auditors with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find an auditor →',
      }}
    >
      <P>
        Solana programs fail in different ways from Ethereum contracts. A program does not hold its
        own storage. It receives a list of accounts with each instruction, and the caller chooses
        that list. That design is fast, but it moves the burden of checking onto the program: any
        account it does not verify is an account an attacker can replace. This is why the same few
        bug classes appear again and again in Solana audit reports.
      </P>
      <P>
        Below are the ten classes we see auditors check first, what goes wrong in each, and the check
        that stops it. For a line-by-line list to run on your own code, use our{' '}
        <Link href="/blog/anchor-security-checklist" className="text-blue-deep">Anchor security checklist</Link>.
      </P>

      <H2>1. Missing signer check</H2>
      <P>
        An instruction that changes something on behalf of an authority must confirm that the
        authority signed the transaction. If it only checks that the right public key was passed,
        anyone can pass that key and act as the owner. In Anchor, use the <code>Signer</code> type or
        a <code>has_one</code> constraint tied to a signer. See {g('signer-check', 'signer check')} in
        the glossary.
      </P>

      <H2>2. Missing owner check</H2>
      <P>
        Anyone can create an account and fill it with any bytes. If a program reads data from an
        account without confirming which program owns it, an attacker can pass a fake account with
        a forged balance, price or authority. Anchor&apos;s <code>Account</code> type checks the
        owner for you; raw <code>AccountInfo</code> and <code>UncheckedAccount</code> fields do not.
        See {g('owner-check', 'owner check')}.
      </P>

      <H2>3. Type confusion</H2>
      <P>
        A program that owns several account types can be tricked into reading one type as another
        when the two have a compatible layout, for example a user account passed where an admin
        config is expected. This is often called {g('type-cosplay', 'type cosplay')}. Anchor writes
        an 8-byte {g('discriminator', 'discriminator')} at the start of each account and checks it on
        load. Native Rust programs need their own type tag and a check on every load.
      </P>

      <H2>4. Arbitrary cross-program invocation</H2>
      <P>
        When a program calls another program, for example the token program, the target program id
        often arrives as an account. If the program does not check that id, an attacker can pass
        their own program, which then receives the accounts and signer privileges of the call. See{' '}
        {g('arbitrary-cpi', 'arbitrary CPI')} and {g('cpi', 'CPI')}. In Anchor, use the{' '}
        <code>Program</code> type for the target.
      </P>

      <H2>5. Unchecked program derived addresses</H2>
      <P>
        A {g('pda', 'PDA')} is trusted because only the program can sign for it, but only if the
        program re-derives it from the expected seeds. Accepting a PDA without re-deriving it, or
        accepting any bump the caller supplies, lets an attacker pass a different address. Store and
        use the {g('canonical-bump', 'canonical bump')}, and design seeds so two different users or
        purposes can never produce the same address.
      </P>

      <H2>6. Arithmetic and rounding</H2>
      <P>
        Rust checks integer overflow in debug builds but wraps silently in release builds unless
        overflow checks are switched on for the release profile. Use checked or saturating math
        where values come from users or prices. Rounding is the quieter problem: when a share,
        fee or exchange rate is rounded in the user&apos;s favour, repeated small operations can
        drain value. Round in the protocol&apos;s favour and test with tiny and huge amounts. See{' '}
        {g('arithmetic-overflow', 'arithmetic overflow')}.
      </P>

      <H2>7. Reinitialization</H2>
      <P>
        An initialize instruction that can run twice lets an attacker reset an existing account and
        install themselves as its authority. Anchor&apos;s <code>init</code> constraint fails if the
        account already exists; <code>init_if_needed</code> needs extra care because it skips that
        protection. See {g('reinitialization-attack', 'reinitialization attack')}.
      </P>

      <H2>8. Closing accounts and revival</H2>
      <P>
        Closing an account means moving out its lamports and clearing it. If a program only moves
        the lamports, the account can be refunded within the same transaction and used again with
        its old data, for example to claim a reward twice. Anchor&apos;s <code>close</code>{' '}
        constraint clears the data and hands the account back to the system program. See{' '}
        {g('account-revival', 'account revival')}.
      </P>

      <H2>9. Duplicate mutable accounts</H2>
      <P>
        If an instruction takes two accounts of the same type, such as a sender and a receiver, the
        caller can pass the same account twice. Logic that debits one and credits the other can then
        create value out of nothing or skip a check. Require the two keys to differ. See{' '}
        {g('duplicate-mutable-accounts', 'duplicate mutable accounts')}.
      </P>

      <H2>10. Unchecked extra and system accounts</H2>
      <P>
        Accounts passed outside the declared list, known as {g('remaining-accounts', 'remaining accounts')},
        get none of Anchor&apos;s automatic checks, so each one needs its own owner, type and key
        checks. The same applies to system accounts such as sysvars: read them through their fixed
        address or the dedicated loader, never through an account the caller can swap. A well-known
        bridge exploit in 2022 began with exactly this kind of unchecked sysvar account.
      </P>

      <H2>Beyond the code: design and keys</H2>
      <P>
        Not every serious problem is a coding bug. Auditors also review how prices are read (see{' '}
        <Link href="/blog/solana-oracle-risks" className="text-blue-deep">Solana oracle risks</Link>
        ), who holds the {g('upgrade-authority', 'upgrade authority')} and admin keys (see{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">securing the upgrade authority with a multisig</Link>
        ), and whether the economic design can be gamed by someone with a lot of capital for one
        transaction. Write these down in a {g('threat-model', 'threat model')} before the audit starts.
      </P>
      <BulletList
        items={[
          ['Before the audit:', <>run the <Link href="/blog/anchor-security-checklist" className="text-blue-deep">Anchor checklist</Link> and the <Link href="/blog/solana-audit-readiness-checklist" className="text-blue-deep">audit readiness checklist</Link>, and fix what you find yourself.</>],
          ['Testing:', <>add a test for each class above, including the attack case. <Link href="/blog/how-to-test-a-solana-program" className="text-blue-deep">How to test a Solana program</Link> covers fuzzing and forks.</>],
          ['After the audit:', <>fix, get a {g('fix-review', 'fix review')} and publish the report, as in <Link href="/blog/what-to-do-after-a-solana-audit" className="text-blue-deep">what to do after a Solana audit</Link>.</>],
        ]}
      />

      <Callout>
        <b>The pattern behind most Solana bugs:</b> the program trusted an account it did not check.
        For every account in every instruction, ask four questions: who signed, who owns it, what
        type is it, and is it the address we expect. If the code does not answer all four, that is
        where an auditor will start.
      </Callout>
    </BlogPost>
  );
}
