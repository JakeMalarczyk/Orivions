import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'token-2022-vs-spl-token-solana';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Token-2022 vs SPL Token"
      answer="Use the original SPL Token program when you want the widest support from wallets, exchanges and other programs and you need only a plain token. Use Token-2022 when you need a built-in feature such as transfer fees, a transfer hook, non-transferable tokens or metadata on the mint. A token stays with the program it was created with, so decide before you mint."
      glance={{
        caption: 'SPL Token or Token-2022, at a glance',
        head: ['Question', 'SPL Token', 'Token-2022'],
        rows: [
          ['Plain fungible token', 'Yes', 'Yes'],
          ['Built-in extensions (fees, hooks, and more)', 'No', 'Yes, chosen per token'],
          ['Support in wallets, exchanges and programs', 'Widest', 'Varies by extension and app'],
          ['Metadata', 'Separate metadata account', 'Can live on the mint'],
          ['Convert an existing token', 'Not possible', 'Not possible'],
          ['Extra review needed', 'Standard', 'Every extension you use'],
        ],
        note: 'Check support for your exact extensions in the wallets, exchanges and programs your users rely on before you mint.',
      }}
      summary={[
        'Both programs create fungible tokens with the same basic model: a mint, token accounts and authorities.',
        'Token-2022 adds optional extensions. Each one adds behaviour that has to be tested and reviewed.',
        'A token cannot be moved from one program to the other. A new token means a new mint and a migration.',
        'Support for Token-2022 differs between wallets, exchanges and programs, and between extensions.',
        'Pick the simplest option that covers your need and check support before you mint.',
      ]}
      cta={{
        title: 'Not sure which token setup fits your launch?',
        text: 'Describe the token and your timeline. Smart Match suggests verified Solana development and audit teams with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find a provider →',
      }}
    >
      <P>
        Every token on Solana is created by a token program. For years there was one, the SPL Token
        program. Token-2022, also called Token Extensions, is a second program that keeps the same
        model and adds optional features. The choice is made when you create the mint and it is not
        easy to reverse, so it belongs in your launch plan, not in a last minute task.
      </P>

      <H2>What stays the same</H2>
      <P>
        Both programs use the same building blocks. A mint defines the token and its supply, a token
        account holds a balance for one owner, and authorities control what can change. You will
        still decide who holds the{' '}
        <Link href="/solana-glossary/mint-authority" className="text-blue-deep">mint authority</Link>{' '}
        and the{' '}
        <Link href="/solana-glossary/freeze-authority" className="text-blue-deep">freeze authority</Link>,
        and the basic checks in the{' '}
        <Link href="/blog/solana-token-launch-checklist" className="text-blue-deep">token launch checklist</Link>{' '}
        apply to both.
      </P>

      <H2>What Token-2022 adds</H2>
      <P>
        The new program supports extensions. You choose them when the mint is created, and each one
        changes how the token behaves.
      </P>
      <BulletList
        items={[
          ['Transfer fee:', 'a fee is withheld on every transfer and collected later by an authority you name.'],
          ['Transfer hook:', 'another program is called on each transfer, which lets you add rules such as checks or royalties. See the glossary entry on the transfer hook.'],
          ['Metadata on the mint:', 'name, symbol and a link can live on the mint itself instead of a separate account.'],
          ['Non-transferable tokens:', 'tokens that cannot be moved after they are issued, used for badges and credentials.'],
          ['Permanent delegate:', 'an authority that can move or burn tokens from any holder. It is powerful, and holders should be told if it is set.'],
          ['Interest bearing display:', 'the shown balance grows with a set rate, while the stored amount does not change.'],
          ['Confidential transfers:', 'hidden amounts. Check the current state of support before you plan around it.'],
        ]}
      />
      <P>
        Extensions also make accounts larger, so token accounts cost more rent than plain ones.
      </P>

      <H2>Where support can break</H2>
      <P>
        A token is only useful where it can be held, traded and used. Wallets, exchanges, trading
        programs and lending protocols each decide which token programs and which extensions they
        handle. The original program is supported almost everywhere. Support for Token-2022 has
        grown, but it is not uniform, and some extensions need extra work from the apps that touch
        your token. A transfer hook, for example, needs the integrating app to pass in the extra
        accounts the hook uses.
      </P>
      <P>
        If you write your own program that accepts tokens, use the token interface in your framework,
        so it works with both programs, and test it with both.
      </P>

      <H2>How to choose</H2>
      <BulletList
        items={[
          ['List what the token must do:', 'a feature you can name, such as a fee on every transfer, is a reason to use extensions. A vague wish for flexibility is not.'],
          ['List where it must work:', 'name the wallets, exchanges and programs you rely on at launch and check each one for your exact extensions.'],
          ['Prefer the plain token when in doubt:', 'it has the least that can go wrong and the widest support.'],
          ['Decide the authorities up front:', 'who holds each authority, and whether any will be given up after launch.'],
          ['Test on devnet:', 'mint, transfer, trade and use the token in every app you depend on before you go live.'],
        ]}
      />

      <H2>Security and review</H2>
      <P>
        Each extension adds behaviour that your users and your auditors must understand. A transfer
        hook is code that runs during every transfer, and a permanent delegate is a standing power
        over holders. Put the token configuration in your audit scope, not only your program, and
        follow the testing steps in{' '}
        <Link href="/blog/how-to-test-a-solana-program" className="text-blue-deep">how to test a Solana program</Link>.
        Read the glossary entries for{' '}
        <Link href="/solana-glossary/token-2022" className="text-blue-deep">Token-2022</Link>,{' '}
        <Link href="/solana-glossary/spl-token" className="text-blue-deep">SPL token</Link>{' '}
        and{' '}
        <Link href="/solana-glossary/token-metadata" className="text-blue-deep">token metadata</Link>{' '}
        for the short definitions.
      </P>

      <Callout>
        <b>Decide before you mint.</b> A token cannot switch programs. If you need a feature, choose
        Token-2022 and check support first. If you do not, the original program is the safer default.
      </Callout>
    </BlogPost>
  );
}
