import Link from 'next/link';
import BlogPost, { BulletList, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'web3-service-agreement-clauses';

export const metadata = postMetadata(SLUG);

const L = 'text-blue-deep';

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Web3 service agreement clauses"
      answer="A good Web3 service agreement says, in plain words, what will be delivered, when it counts as accepted, who owns the result, who holds the keys, what happens if something breaks after launch, and how either side can leave. These twelve clauses cover the points that go wrong most often between teams and their auditors, developers and agencies. This is a checklist to bring to a lawyer, not legal advice."
      summary={[
        'Write the scope, the out-of-scope list and the assumptions down. Most disputes start with an unwritten assumption.',
        'You should own the code, the repository and the keys from day one. The provider should never hold your upgrade authority.',
        'An audit reviews one commit at one point in time and guarantees nothing beyond it. The contract should say so and say who fixes findings.',
        'Agree a bug-fix period, a liability cap and an exit with handover before work starts, when everyone is still friendly.',
        'Orivions is not a party to your agreement and does not give legal advice. Have a lawyer read the final text.',
      ]}
      cta={{
        title: 'Need quotes from providers who can sign on these terms?',
        text: 'Send one brief and get up to three verified providers that fit. Free for teams.',
        href: '/smart-match',
        label: 'Get matched →',
      }}
    >
      <P>
        Most disagreements with an auditor, a development team or an agency are not about the
        work. They are about what was promised, who owns what and who pays when something changes.
        The twelve clauses below are the places to look before you sign. They are general
        information and not legal advice, so use them as a list of questions for your lawyer.
      </P>

      <H2>1. Parties, scope and out of scope</H2>
      <P>
        Name the legal entities that sign as well as the brand names. List the deliverables, then
        list what is not included: front end, keepers, oracles, a second program, mainnet
        deployment, post-launch support. Add the assumptions the price depends on, for example a
        frozen commit, working tests or access to the team within a set time. A scope that fits in
        two paragraphs is a guess, so attach a specification or the brief as an annex. The{' '}
        <Link href="/blog/solana-project-brief-template" className={L}>project brief template</Link>{' '}
        helps.
      </P>

      <H2>2. Milestones, acceptance and payment</H2>
      <P>
        Tie each payment to a deliverable you can check, with acceptance criteria and a fixed number
        of days to review it. State the currency, who pays network and transaction costs, and what
        happens to a milestone that is not accepted. Details on deposits, escrow and disputed
        milestones are in{' '}
        <Link href="/blog/milestone-payments-web3-service-contracts" className={L}>
          milestone payments for Web3 service contracts
        </Link>
        .
      </P>

      <H2>3. Ownership of the work and licences</H2>
      <P>
        Say that you own the code, documents and designs created for you once you have paid for
        them. Handle three exceptions explicitly:
      </P>
      <BulletList
        items={[
          ['Open-source code:', 'list the libraries used and their licences, so you do not ship code with a licence that does not fit your plans.'],
          ['The provider’s own tools:', 'if they reuse a private framework or template, you get a licence to use it with your project.'],
          ['Third-party material:', 'fonts, images, datasets, anything licensed to the provider and not to you.'],
        ]}
      />
      <P>The repository should live in your organisation from day one, so nothing has to be handed over at the end.</P>

      <H2>4. Keys, access and upgrade authority</H2>
      <P>
        The provider should not keep your upgrade authority, mint or freeze authority, admin keys,
        deployer wallet or cloud accounts. The contract should say which wallet or multisig holds
        each key, who may sign, and that any access given to the provider ends at handover. For the
        reasoning, read{' '}
        <Link href="/blog/solana-program-upgrade-authority-multisig" className={L}>
          how to put an upgrade authority behind a multisig
        </Link>
        .
      </P>

      <H2>5. Security responsibilities and audits</H2>
      <P>
        Decide who arranges and pays for the external audit, who fixes the findings, and who decides
        what is acceptable to ship. Freeze a commit before the audit, and agree that code changed
        after the audit is unaudited. A development team reviewing its own code is not an
        independent audit. If you are hiring the auditor, ask for the scope, the commit, the fix
        review and the right to publish the report. The{' '}
        <Link href="/blog/how-to-write-an-rfp-for-a-smart-contract-audit" className={L}>
          RFP guide for a smart contract audit
        </Link>{' '}
        lists what to put in the request.
      </P>

      <H2>6. Warranty and bug-fix period</H2>
      <P>
        Ask for a defined period after delivery in which the provider fixes defects in what they
        delivered at no extra charge. Define &quot;defect&quot; (the code does not meet the written
        specification), and list what is excluded, such as changes made by others, new requirements
        and third-party failures. No warranty at all is a signal to ask why.
      </P>

      <H2>7. Changes, delays and dependencies</H2>
      <P>
        Agree how a change is requested, priced and approved in writing, and that nothing outside
        the scope is billed without that approval. Say what happens when the provider is late, and
        when you are late: a team that waits two weeks for your answers should not be blamed for the
        date.
      </P>

      <H2>8. Confidentiality</H2>
      <P>
        Cover the code before launch, unreleased product plans, token terms, wallet addresses and
        any announcement under embargo. Say how long the duty lasts and what the provider may keep
        for its own records. An NDA is common and cheap to add.
      </P>

      <H2>9. Publicity and references</H2>
      <P>
        State whether the provider may name you as a client, use your logo, or publish a case study.
        For audits, agree whether and when the report becomes public. Many teams publish the report
        after the fixes are done.
      </P>

      <H2>10. Liability and indemnity</H2>
      <P>
        Liability limits are normal, and the contract should state them. Ask what the cap
        is, what it is tied to, and which cases are outside it, such as intentional misconduct or
        breach of confidentiality. Ask who is responsible for third-party claims about code or
        content the provider supplied. This clause is where a lawyer is worth the cost.
      </P>

      <H2>11. Team and subcontractors</H2>
      <P>
        Name the people who will do the work and their share of time. Require your approval before
        the provider replaces a named person or hands work to a subcontractor, and make the
        subcontractor bound by the same confidentiality and ownership terms.
      </P>

      <H2>12. Termination, handover, governing law and disputes</H2>
      <P>
        Say how either side can end the contract, with a notice period, and that you pay for
        accepted work only. On any exit the provider hands over code, documentation, access and work
        in progress. Finally, choose the governing law, the place or method of resolving disputes
        (courts or arbitration) and the language of the contract.
      </P>

      <H2>Before you sign</H2>
      <BulletList
        items={[
          ['1.', 'Read the contract against the scope and the milestones as well as the price.'],
          ['2.', 'Check that the keys, repository and accounts are yours.'],
          ['3.', 'Ask for the same terms from every provider you compare, so quotes are comparable.'],
          [
            '4.',
            <>
              Send the final text to a lawyer. A short review costs far less than a dispute. If you
              need one for a token launch, read{' '}
              <Link href="/blog/how-to-choose-a-web3-lawyer-for-a-token-launch" className={L}>
                how to choose a Web3 lawyer
              </Link>
              .
            </>,
          ],
        ]}
      />
      <P>
        For the warning signs that appear before the contract, see{' '}
        <Link href="/blog/red-flags-hiring-web3-service-providers" className={L}>
          red flags when hiring Web3 providers
        </Link>{' '}
        and{' '}
        <Link href="/blog/how-to-hire-a-solana-development-company" className={L}>
          how to hire a Solana development company
        </Link>
        . To compare audit quotes first, use the{' '}
        <Link href="/solana-audit-quotes" className={L}>Solana audit quotes</Link> page.
      </P>
    </BlogPost>
  );
}
