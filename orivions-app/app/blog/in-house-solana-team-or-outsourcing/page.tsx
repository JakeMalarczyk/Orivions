import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'in-house-solana-team-or-outsourcing';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="In-house or outsourcing"
      answer="Build an in-house Solana team when the program is your core product and you will change it for years. Outsource when you have a defined scope, a deadline and no one who has shipped a Solana program. Many teams do both: one or two employees who own the product and the keys, and an outside team for a defined build or review."
      glance={{
        caption: 'In-house or outsourced Solana development at a glance',
        head: ['Factor', 'In-house team', 'Outsourced team'],
        rows: [
          ['Start', 'Slow: hiring takes time', 'Fast if scope is clear'],
          ['Product knowledge', 'Stays with you', 'Leaves unless documented'],
          ['Specialist skills', 'Hard to hire for', 'Brought in for the task'],
          ['Cost shape', 'Steady, long term', 'Per project or per month'],
          ['Control of keys and code', 'Direct', 'Must be written into the contract'],
          ['Best for', 'Core, long-lived product', 'Defined build, review or peak load'],
        ],
        note: 'General guidance, not a rule. A small team with one strong Solana engineer often does better than either extreme.',
      }}
      summary={[
        'Decide by how long the work lasts and how central it is, not by the first quote.',
        'Own the code, the repository, the upgrade authority and the keys, whoever writes the program.',
        'One experienced Solana engineer on your side makes outsourcing much safer.',
        'An independent audit is needed in both cases. A team does not audit itself.',
        'Start with a small, paid, defined piece of work before a long engagement.',
      ]}
      cta={{
        title: 'Need an outside team?',
        text: 'Describe the work once and get a shortlist of Solana development companies that fit it.',
        href: '/smart-match',
        label: 'Get a shortlist →',
      }}
    >
      <P>
        Founders usually ask this question when the first version is already late. The honest answer
        depends on three things: how long the work will last, how close it is to your product, and
        whether anyone on the team has shipped a Solana program before. This guide is about that
        choice. If you have already decided to hire a team, the next step is{' '}
        <Link href="/blog/how-to-hire-a-solana-development-company" className="text-blue-deep">
          how to hire a Solana development company
        </Link>
        .
      </P>

      <H2>When an in-house team is the better fit</H2>
      <BulletList
        items={[
          ['The program is the product:', 'if the on-chain logic is what you sell, the people who understand it should work for you.'],
          ['Work that never ends:', 'upgrades, new features, incident handling and questions from integrators continue after launch.'],
          ['Fast feedback:', 'a developer in your chat answers the same day and sees how users behave.'],
          ['Sensitive decisions:', 'who holds the keys, when to upgrade and when to pause are decisions your own people should make.'],
        ]}
      />

      <H2>When outsourcing is the better fit</H2>
      <BulletList
        items={[
          ['A defined build with a deadline:', 'a token program, a vesting contract or a first version where scope is clear.'],
          ['No Solana experience yet:', <>the platform has its own model: accounts, <Link href="/solana-glossary/pda" className="text-blue-deep">PDAs</Link> and <Link href="/solana-glossary/cpi" className="text-blue-deep">CPIs</Link>. Learning it on a mainnet product is expensive.</>],
          ['Peak load or rare skills:', 'a review, a migration or a performance task that does not need a permanent hire.'],
          ['Uncertain future:', 'if you are still testing the idea, a fixed piece of work is easier to stop than a payroll.'],
        ]}
      />

      <H2>The hybrid most teams end up with</H2>
      <P>
        Keep one or two people in-house who own the product, the repository and the keys, and bring
        in outside engineers for a defined scope. The in-house person writes the brief, reviews the
        pull requests and takes over after delivery. Without that person, an outside team ships
        something nobody on your side can change.
      </P>
      <P>
        If you hire outside people, decide whether you need a company or an individual. That is a
        separate question, covered in{' '}
        <Link href="/blog/freelancer-vs-agency-solana-development" className="text-blue-deep">
          freelancer or agency for Solana development
        </Link>
        .
      </P>

      <Callout>
        <b>Test before you commit.</b> A small paid task, such as a code review or one feature, shows
        how a person or a team communicates and tests their work, before you rely on them for the
        whole program.
      </Callout>

      <H2>Five questions to decide</H2>
      <BulletList
        items={[
          ['How long will this work last?', 'Months of building point to a project. Years of changes point to a team.'],
          ['Is anyone here able to judge Solana code?', 'If not, outsourcing needs an independent reviewer on your side.'],
          ['How well is the scope defined?', <>A clear brief makes outsourcing work. Start with the <Link href="/blog/solana-project-brief-template" className="text-blue-deep">project brief template</Link>.</>],
          ['What happens if a key person leaves?', 'In-house, one engineer can be a single point of failure. Outsourced, so can an unwritten handover.'],
          ['What is the budget over the whole life of the product?', <>Not only the build. See <Link href="/blog/how-much-does-it-cost-to-build-a-solana-dapp" className="text-blue-deep">what a Solana dApp costs to build</Link>.</>],
        ]}
      />

      <H2>What to keep control of in either case</H2>
      <BulletList
        items={[
          ['Code and repository:', 'the repository sits in your organisation, and the contract assigns the code to you.'],
          ['Upgrade authority:', <>held by a wallet or <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">multisig</Link> you control, not by one developer.</>],
          ['Documentation:', 'architecture notes, test instructions and deployment steps, so a new person can take over.'],
          ['Independent review:', 'an outside audit before mainnet, because a team does not find the flaws it shares with its own code.'],
          ['Payment:', <>tied to delivered milestones. See <Link href="/blog/milestone-payments-web3-service-contracts" className="text-blue-deep">milestone payments for Web3 contracts</Link>.</>],
        ]}
      />

      <H2>Signs the setup is not working</H2>
      <BulletList
        items={[
          ['Only one person understands the code:', 'whether that person is an employee or a contractor.'],
          ['No tests or documentation at handover:', 'every change becomes a new project.'],
          ['Outside team holds the keys:', 'this is a control problem, whatever the reason given.'],
          ['No one on your side can read a pull request:', 'you cannot tell progress from activity.'],
        ]}
      />
      <P>
        Before you sign, check the team with the signals in{' '}
        <Link href="/blog/what-makes-a-solana-development-company-trustworthy" className="text-blue-deep">
          what makes a Solana development company trustworthy
        </Link>
        . To compare verified teams, browse{' '}
        <Link href="/solana-development-companies" className="text-blue-deep">
          Solana development companies
        </Link>
        .
      </P>
    </BlogPost>
  );
}
