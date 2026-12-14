import Link from 'next/link';
import BlogPost, { BulletList, Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'how-to-hire-a-crypto-community-manager';

export const metadata = postMetadata(SLUG);

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Crypto community manager"
      answer="To hire a crypto community manager, write down the daily tasks and the hours you need covered, then give two or three candidates the same short paid test. Choose the one whose answers are accurate and calm, and give them moderator access only, never ownership of your accounts."
      glance={{
        caption: 'In-house, freelancer or agency',
        head: ['Option', 'Fits when', 'Watch out for'],
        rows: [
          ['In-house', 'The product changes often and the community is a core channel', 'One person cannot cover every hour'],
          ['Freelancer', 'You know the tasks and need a set number of hours', 'No backup during holidays or illness'],
          ['Agency', 'You need several time zones or languages', 'Rotating staff who know the product poorly'],
        ],
        note: 'Whichever you pick, name one person on your team who answers their questions.',
      }}
      summary={[
        'List tasks and coverage hours before you look for people.',
        'Test with real questions from your own channels, and pay for the test.',
        'Give moderator roles, not ownership, with a separate login and two-factor authentication.',
        'Agree escalation: what they answer alone and what goes to the team.',
        'Measure answers and safety, not member count.',
      ]}
      cta={{
        title: 'Find a Solana marketing partner',
        text: 'Describe your launch, audience and budget. Smart Match suggests verified marketing providers with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Get matched →',
      }}
    >
      <P>
        A community manager is the voice users hear most often, and a moderator of the place where
        scammers look for them. That makes the hire partly about communication and partly about
        security. Define both before you talk to candidates.
      </P>

      <H2>1. Write down the job</H2>
      <BulletList
        items={[
          ['Support:', 'which questions they answer, in which channels and how fast.'],
          ['Moderation:', 'removing spam and scam links, banning impersonators and keeping rules visible.'],
          ['Communication:', 'announcements, weekly updates and community calls.'],
          ['Feedback:', 'what gets passed to the product team and how often.'],
          ['Not included:', 'say whether paid creators, ads and content are part of the role. Usually they are not.'],
        ]}
      />

      <H2>2. Decide the coverage you need</H2>
      <P>
        Look at when your users are active and which languages they write in. Round-the-clock
        coverage takes more than one person, so decide which hours must be staffed and what happens
        outside them. A pinned message that says when answers come and that the team never writes
        first by direct message protects users when nobody is online.
      </P>

      <H2>3. Screen and test candidates</H2>
      <BulletList
        items={[
          ['Past communities:', 'ask to see channels they ran and speak to a project that employed them.'],
          ['Product understanding:', 'give them your documentation and ask them to explain the product in five sentences.'],
          ['Paid test:', 'send ten real questions, including an angry user, a price question and a scam report.'],
          ['Judgement:', 'a good answer says what is known, what is not and when an update will follow. It never promises price or returns.'],
        ]}
      />

      <H2>4. Limit access before day one</H2>
      <BulletList
        items={[
          ['Ownership stays with you:', 'servers, groups, social accounts and domains are registered to the project.'],
          ['Own login per person:', 'no shared passwords, and two-factor authentication on every account.'],
          ['Least privilege:', 'moderator and posting rights only. No wallet keys, treasury access or developer secrets.'],
          ['Offboarding list:', 'write down every role you grant, so you can remove all of them the same day.'],
        ]}
      />

      <H2>5. Agree the contract and the measures</H2>
      <P>
        Put hours, channels, tasks, reporting, notice period and confidentiality in a written{' '}
        <Link href="/solana-glossary/statement-of-work" className="text-blue-deep">statement of work</Link>. Pay monthly or by agreed
        period, and for larger one-off deliverables see{' '}
        <Link href="/blog/milestone-payments-web3-service-contracts" className="text-blue-deep">milestone payments and escrow</Link>. Review
        after the first month with a few numbers you agreed at the start, such as response time,
        unanswered questions and scams removed.
      </P>

      <Callout>
        <b>Red flags:</b> guaranteed member growth, offers to fill your channels with activity, no
        references, and a request for owner or wallet access. See also the{' '}
        <Link href="/blog/red-flags-hiring-web3-service-providers" className="text-blue-deep">red flags when hiring Web3 providers</Link>.
      </Callout>

      <P>
        If you need campaigns as well, read{' '}
        <Link href="/blog/how-to-choose-a-solana-marketing-agency" className="text-blue-deep">how to choose a Solana marketing agency</Link>{' '}
        and <Link href="/blog/how-to-run-a-crypto-kol-campaign" className="text-blue-deep">how to run a KOL campaign</Link>, or browse{' '}
        <Link href="/solana-marketing-growth-agencies" className="text-blue-deep">Solana marketing and growth agencies</Link>.
      </P>
    </BlogPost>
  );
}
