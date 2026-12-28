import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-run-a-solana-airdrop';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Solana airdrop"
      answer="To run a Solana airdrop, decide who it is for and why, write eligibility rules that are costly to fake, take a snapshot and filter out linked wallets, then distribute through a claim program or direct transfers. Publish the rules and the claim window, have the program reviewed, and decide in advance what happens to unclaimed tokens."
      glance={{
        caption: 'Solana airdrop: steps in order',
        head: ['Step', 'What you do', 'Output'],
        rows: [
          ['Goal', 'Decide who the airdrop is for and what you want from them', 'One-sentence goal'],
          ['Rules', 'Reward actions that cost time or money to fake', 'Published eligibility rules'],
          ['Snapshot', 'Fix the date and the data source', 'Raw wallet list'],
          ['Filter', 'Remove linked and automated wallets, allow appeals', 'Final recipient list'],
          ['Distribute', 'Use a claim program or direct transfers', 'Tokens delivered or claimable'],
          ['Close', 'Handle unclaimed tokens and report the result', 'Closing note'],
        ],
        note: 'Write the rules before the snapshot. Filters invented afterwards look arbitrary.',
      }}
      summary={[
        'Start with the goal. Rewarding past users and seeding new ones need different rules.',
        'Any reward per wallet invites sybil wallets. Reward what costs time or money to fake.',
        'A claim program is cheaper to run than direct sends, and it needs a review.',
        'Publish the rules, the snapshot date and the claim window before the airdrop.',
        'Ask a lawyer about the countries your recipients are in.',
      ]}
      cta={{
        title: 'Planning a token launch with an airdrop?',
        text: 'Describe your plan once. Smart Match suggests verified auditors, lawyers and marketing teams with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Get matched →',
      }}
    >
      <P>
        An airdrop looks simple: a list of wallets and a pile of tokens. In practice it is a
        marketing decision, a distribution design and a smart contract in one. The choices you make
        before the snapshot decide who gets the tokens, what it costs and how much risk you carry.
      </P>

      <H2>1. Decide who the airdrop is for</H2>
      <P>
        Write the goal in one sentence. Rewarding people who already used your product is a different
        job from attracting new users, and the rules follow from it. Decide the size of the
        allocation inside your wider{' '}
        <Link href="/solana-glossary/tokenomics" className="text-blue-deep">tokenomics</Link>{' '}
        and the unlock terms, and read the{' '}
        <Link href="/blog/solana-token-launch-checklist" className="text-blue-deep">token launch checklist</Link>{' '}
        before you fix the numbers. If the token does not exist yet, decide between the original token
        program and Token-2022 first, as explained in{' '}
        <Link href="/blog/token-2022-vs-spl-token-solana" className="text-blue-deep">Token-2022 vs SPL Token</Link>.
      </P>

      <H2>2. Write rules that are costly to fake</H2>
      <P>
        Anything you reward per wallet will be copied across many wallets. That is a{' '}
        <Link href="/solana-glossary/sybil-attack" className="text-blue-deep">sybil attack</Link>,
        and it takes tokens from the real users you meant to reward. No filter is perfect, so start
        with rules that make faking expensive.
      </P>
      <BulletList
        items={[
          ['Reward effort over a single action:', 'repeated use over weeks says more than one small transaction.'],
          ['Use several signals:', 'activity, time since first use and size of use together are harder to fake than any one of them.'],
          ['Keep the exact rules private until the snapshot:', 'then publish the criteria afterwards, so people can check their result.'],
          ['Allow appeals:', 'a wallet removed on one weak signal should have a way to be reviewed.'],
        ]}
      />

      <H2>3. Take the snapshot and build the list</H2>
      <P>
        Fix a date and name the data source, such as your own program logs or an{' '}
        <Link href="/solana-glossary/indexer" className="text-blue-deep">indexer</Link>. Common
        signals for linked wallets are funding from the same source, identical transaction patterns
        and activity only around the snapshot date. None of them is proof on its own. Keep a record
        of what you removed and why, so you can answer questions later.
      </P>

      <H2>4. Choose how to distribute</H2>
      <BulletList
        items={[
          ['Direct transfers:', 'you send the tokens. You pay the fees for many transactions, and every recipient needs a token account.'],
          ['Claim program:', 'you publish a Merkle root of the recipient list and each recipient claims with a proof. Part of the work and cost moves to the recipient, and the program records each claim.'],
        ]}
      />
      <P>
        The{' '}
        <Link href="/solana-glossary/merkle-distributor" className="text-blue-deep">Merkle distributor</Link>{' '}
        pattern is the usual choice for large lists. It also means you now run a program that holds
        funds, so decide who can change the root, who can withdraw unclaimed tokens and when.
      </P>

      <H2>5. Review the program and the setup</H2>
      <P>
        A claim program holds the whole allocation, so treat it like any program that holds user
        value. Check that one allocation cannot be claimed twice, that the root cannot be swapped
        quietly, and that the admin and{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">upgrade authority</Link>{' '}
        sit in a multisig. Have it reviewed before launch: see{' '}
        <Link href="/blog/how-to-choose-a-solana-smart-contract-auditor" className="text-blue-deep">how to choose an auditor</Link>.
        Test the full flow on devnet with real-size lists first.
      </P>

      <H2>6. Check the legal side</H2>
      <P>
        Depending on who receives the tokens and where they live, an airdrop can raise tax,
        securities or consumer questions. We cannot give legal advice. Ask a lawyer who knows the
        countries involved before you announce, and see{' '}
        <Link href="/blog/how-to-choose-a-web3-lawyer-for-a-token-launch" className="text-blue-deep">how to choose a Web3 lawyer</Link>.
      </P>

      <H2>7. Announce it and close it properly</H2>
      <P>
        Publish the rules, the snapshot date, the claim window and the program address. If creators
        will announce it, pay for an action you can count and not for followers: see{' '}
        <Link href="/blog/how-to-run-a-crypto-kol-campaign" className="text-blue-deep">how to run a KOL campaign</Link>.
        When the claim window ends, say what happens to the tokens nobody claimed, and then do
        exactly that.
      </P>

      <Callout>
        <b>Do not pay anyone per wallet.</b> A fee or reward per wallet, whether to users, agencies or
        creators, is the quickest way to fill your recipient list with wallets that are not people.
      </Callout>
    </BlogPost>
  );
}
