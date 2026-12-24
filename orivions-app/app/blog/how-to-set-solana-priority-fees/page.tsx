import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-set-solana-priority-fees';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Solana priority fees"
      answer="To set a Solana priority fee, add two compute budget instructions to the transaction: a compute unit limit close to what the transaction really uses, and a compute unit price taken from recent fees on the accounts you write to. The priority fee is the price multiplied by the limit, paid on top of the base fee. Resend with a fresh blockhash if the transaction expires."
      glance={{
        caption: 'Setting a priority fee: what to decide',
        head: ['Setting', 'What it controls', 'How to choose it'],
        rows: [
          ['Compute unit limit', 'The most compute the transaction may use', 'Simulate, read the units consumed, add a margin'],
          ['Compute unit price', 'Micro-lamports paid per compute unit', 'Read recent fees for your writable accounts, then cap it'],
          ['Blockhash', 'How long the transaction stays valid', 'Fetch fresh, resend until it expires, then rebuild and re-sign'],
          ['Retries', 'What happens when a transaction is dropped', 'Retry in your own code instead of relying on one send'],
        ],
        note: 'A higher price raises the chance of inclusion. It does not guarantee it.',
      }}
      summary={[
        'Every transaction pays a base fee of 5,000 lamports per signature. The priority fee is extra.',
        'Priority fee = compute unit price x compute unit limit, so a tight limit lowers the cost.',
        'Read recent fees for the accounts your transaction writes to, not only a network average.',
        'Cap the price in code so a fee spike cannot drain a fee-paying wallet.',
        'Plan for dropped transactions: rebuild with a fresh blockhash and send again.',
      ]}
      cta={{
        title: 'Need help with transaction landing or infrastructure?',
        text: 'Describe your app, traffic and budget. Smart Match suggests verified infrastructure and development teams with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find a provider →',
      }}
    >
      <P>
        When the network is busy, a transaction with no priority fee can wait, be dropped or never
        land. For a wallet this is an annoyance. For a mint, a liquidation bot or a launch it is a
        failed product. Setting the fee well is a small piece of code, and most of the work is
        choosing the numbers.
      </P>

      <H2>How a Solana transaction pays</H2>
      <P>
        Every transaction pays a base fee of 5,000 lamports for each signature. On top of that you
        can pay a{' '}
        <Link href="/solana-glossary/priority-fee" className="text-blue-deep">priority fee</Link>,
        which is set with two instructions from the compute budget program. One sets the compute unit
        limit and the other sets the compute unit price, in micro-lamports per{' '}
        <Link href="/solana-glossary/compute-units" className="text-blue-deep">compute unit</Link>.
        The priority fee is the price multiplied by the limit.
      </P>
      <P>
        Without a limit, a transaction gets 200,000 compute units for each instruction, up to a cap of
        1,400,000 for the whole transaction. A transaction that needs 40,000 units but asks for the
        default pays the priority fee on all of them. This is why the limit matters as much as the
        price.
      </P>

      <H2>Set the compute unit limit first</H2>
      <P>
        Simulate the transaction before you send it. The simulation reports the compute units it
        consumed. Set the limit a little above that number, because the real run can differ slightly
        from the simulation. A limit that is too low makes the transaction fail with a compute
        budget error, and a failed transaction that lands still pays its fee.
      </P>

      <H2>Choose the price from recent fees</H2>
      <P>
        The RPC method <b>getRecentPrioritizationFees</b> returns the fees paid in recent slots. You
        can pass the accounts your transaction writes to, and then the result reflects competition
        for those accounts instead of for the whole network. This matters because a hot account, such
        as a popular mint or pool, can be expensive while the rest of the network is quiet.
      </P>
      <BulletList
        items={[
          ['Use a percentile, not the maximum:', 'a single outlier slot can be far above what you need.'],
          ['Set a floor and a cap:', 'the floor keeps simple transactions moving, the cap stops a spike from burning the fee wallet.'],
          ['Pay more for urgent actions:', 'a liquidation or a launch buy can justify a higher price than a settings update.'],
          ['Check your provider:', 'some RPC providers offer their own fee estimates, so read what they measure before you rely on them.'],
        ]}
      />

      <H2>Keep the transaction valid and resend it</H2>
      <P>
        A transaction names a{' '}
        <Link href="/solana-glossary/recent-blockhash" className="text-blue-deep">recent blockhash</Link>{' '}
        and expires after about 150 blocks, roughly a minute. If it has not landed by then it will
        never land. Send it, watch its status, and resend the same signed transaction while the
        blockhash is still valid. After it expires, build a new transaction with a fresh blockhash,
        sign it again and send it. Check the status with the confirmation level you need, as
        explained in the glossary entry on{' '}
        <Link href="/solana-glossary/commitment-level" className="text-blue-deep">commitment levels</Link>.
      </P>
      <P>
        Retry logic needs care. A transaction that was only slow can land after you rebuilt it, so
        make the action safe to repeat or check the account state before you resend.
      </P>

      <H2>Where bundles and tips fit</H2>
      <P>
        Some teams send transactions in bundles to a block engine and pay a tip instead of, or in
        addition to, a priority fee. That is a separate mechanism with its own rules. The{' '}
        <Link href="/solana-glossary/jito-bundle" className="text-blue-deep">Jito bundle</Link>{' '}
        glossary entry explains the idea. Start with priority fees and add bundles only when you have
        a reason, such as an action that must land in a set order.
      </P>

      <H2>Test it before launch day</H2>
      <P>
        Rehearse on{' '}
        <Link href="/solana-glossary/devnet" className="text-blue-deep">devnet</Link>{' '}
        and with a load test of your own, as part of the checks in our guide to{' '}
        <Link href="/blog/how-to-test-a-solana-program" className="text-blue-deep">testing a Solana program</Link>.
        Ask your RPC provider how it lands transactions and what it reports about drops, using the
        questions in{' '}
        <Link href="/blog/how-to-choose-a-solana-rpc-provider" className="text-blue-deep">how to choose a Solana RPC provider</Link>.
        After launch, track the share of transactions that land and the fees you pay, as part of{' '}
        <Link href="/blog/solana-program-monitoring-and-alerts" className="text-blue-deep">monitoring and alerts</Link>.
      </P>

      <Callout>
        <b>Do not hard-code one price.</b> Fees move with demand. Read recent fees at send time, cap
        the result and log what you paid, so you can tune the numbers after the first busy day. For
        the rest of your launch plan, see the{' '}
        <Link href="/blog/how-to-plan-a-solana-mainnet-launch-timeline" className="text-blue-deep">mainnet launch timeline</Link>.
      </Callout>
    </BlogPost>
  );
}
