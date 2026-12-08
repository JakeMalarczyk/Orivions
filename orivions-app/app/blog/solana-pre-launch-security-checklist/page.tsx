import Link from 'next/link';
import ChecklistGuide from '@/components/ChecklistGuide';
import BlogPost, { Callout, H2, P, postMetadata } from '@/components/BlogPost';

const SLUG = 'solana-pre-launch-security-checklist';

export const metadata = postMetadata(SLUG);

const GROUPS: { title: string; checks: { check: string; why: string }[] }[] = [
  {
    title: 'Keys and authorities',
    checks: [
      {
        check: 'Move the program upgrade authority to a multisig.',
        why: 'A single hot wallet holding the upgrade authority is a single point of failure. Use a multisig (Squads is the common choice on Solana) with signers on separate devices, and never leave the authority with your development agency.',
      },
      {
        check: 'Decide your upgrade policy in public.',
        why: 'Will the program stay upgradeable, sit behind a timelock or become immutable? Users and integrators will ask. Write the answer down before launch.',
      },
      {
        check: 'Review token mint and freeze authorities.',
        why: 'If your token is meant to have a fixed supply, revoke the mint authority. If nobody should be able to freeze user balances, revoke the freeze authority. Document whatever you keep and why.',
      },
      {
        check: 'Audit every admin instruction.',
        why: 'List every instruction that only an admin can call (fees, pauses, parameter changes, withdrawals) and confirm each one checks the right signer and is controlled by the multisig.',
      },
    ],
  },
  {
    title: 'Code and deployment',
    checks: [
      {
        check: 'Deploy exactly the audited commit.',
        why: 'Tag the audited commit, confirm all fixes were reviewed, and deploy from that tag. Anything changed after the audit is unaudited code.',
      },
      {
        check: 'Publish a verifiable build.',
        why: 'A verifiable build lets anyone confirm the on-chain program matches your public source code. It turns "trust us" into something users and auditors can check.',
      },
      {
        check: 'Test failure paths, not just happy paths.',
        why: 'Wrong signer, wrong owner, duplicated accounts, zero amounts, maximum values. Most exploited bugs live in the paths nobody tested.',
      },
      {
        check: 'Rehearse the launch on devnet with production settings.',
        why: 'Run the full deployment and initialisation script, including multisig steps, on devnet first. Launch-day mistakes are usually in scripts, not in programs.',
      },
      {
        check: 'Plan account migrations before you need them.',
        why: 'If a future upgrade changes an account layout, you need a migration path. Reserve space or version your accounts now; it is far harder later.',
      },
    ],
  },
  {
    title: 'Operations',
    checks: [
      {
        check: 'Set up monitoring and alerts.',
        why: 'Alert on unusual outflows, failed transaction spikes, admin instructions and authority changes. You want to know about an incident before your users tell you on X.',
      },
      {
        check: 'Use more than one RPC provider.',
        why: 'A single RPC endpoint is an availability risk for your frontend and your keepers. Configure a fallback and rate limits.',
      },
      {
        check: 'Protect the frontend and domain.',
        why: 'Many drains start with a compromised frontend or DNS, not the program. Enable registrar lock and two-factor authentication, restrict who can deploy the site, and pin third-party scripts.',
      },
      {
        check: 'Write an incident response plan.',
        why: 'Who can pause the protocol, how do they reach each other at 3 a.m., who talks to users, and which partners (exchanges, bridges, auditors) need to be called. Decide this while calm.',
      },
      {
        check: 'Launch a bug bounty.',
        why: 'An audit covers one commit at one point in time. A public bounty gives researchers a reason to report issues instead of exploiting them. Size rewards relative to the funds at risk.',
      },
      {
        check: 'Cap risk at launch.',
        why: 'Deposit caps, rate limits or a guarded launch period limit the damage of an unknown bug while real usage tests your assumptions. Raise limits as confidence grows.',
      },
    ],
  },
];

const PRE = 'mt-4 overflow-x-auto rounded-2xl border border-line bg-bg-soft p-5 text-[13px] leading-relaxed text-ink/90';

const COMMANDS = `# Who can upgrade the program: read the Authority line
solana program show <PROGRAM_ID> --url mainnet-beta

# Token mint and freeze authorities
spl-token display <MINT_ADDRESS> --url mainnet-beta

# Does the onchain program match your public commit (needs Docker)
solana-verify get-program-hash -u https://api.mainnet-beta.solana.com <PROGRAM_ID>
solana-verify verify-from-repo -u https://api.mainnet-beta.solana.com \\
  --program-id <PROGRAM_ID> <REPO_URL> --commit-hash <AUDITED_COMMIT>`;

const STOPS = [
  'The upgrade authority is still one wallet.',
  'The onchain program does not match the audited commit with its reviewed fixes.',
  'A critical or high finding is open and nobody has accepted it in writing.',
  'Nobody can say who pauses the protocol, or how to reach that person at night.',
  'No alert fires when an admin instruction runs or an authority changes.',
];

// Running number of the first item in each group.
const START = GROUPS.map((_, i) => GROUPS.slice(0, i).reduce((sum, g) => sum + g.checks.length, 0));

export default function PostPage() {
  return (
    <BlogPost
      slug={SLUG}
      breadcrumbLabel="Pre-launch security checklist"
      answer="A Solana pre-launch security checklist has 15 checks in three groups. Keys and authorities: upgrade authority in a multisig, mint and freeze authorities, every admin instruction. Code and deployment: deploy the audited commit, publish a verifiable build, test failure paths, rehearse on devnet. Operations: monitoring, more than one RPC provider, an incident plan, a bug bounty and capped risk."
      glance={{
        caption: 'Solana pre-launch checklist at a glance',
        head: ['Group', 'Checks', 'Done when'],
        rows: [
          ['Keys and authorities', '4', 'Upgrade authority and admin roles sit in a multisig; token authorities set on purpose'],
          ['Code and deployment', '5', 'The deployed program matches the audited commit and a verifiable build'],
          ['Operations', '6', 'Monitoring, RPC redundancy, incident plan, bug bounty and deposit caps are live'],
        ],
      }}
      summary={[
        'Put the upgrade authority and every admin role behind a multisig, never a single hot wallet.',
        'Deploy exactly the audited commit and publish a verifiable build.',
        'Revoke token mint and freeze authorities you do not need, and document the ones you keep.',
        'Set up monitoring, RPC redundancy and an incident response plan before launch day.',
        'Launch a bug bounty and cap deposits while real usage tests your assumptions.',
      ]}
      cta={{
        title: 'Need an audit or a security review before mainnet?',
        text: 'Describe your program and launch date. Smart Match suggests verified Solana security firms with a reason for each match. Free for teams.',
        href: '/smart-match',
        label: 'Find a security partner →',
      }}
    >
      <P>
        An audit is necessary, but it is not a launch plan. Many incidents in crypto have nothing
        to do with a clever exploit in the program itself: a leaked key that held the upgrade
        authority, a compromised frontend, an unaudited last-minute change, or nobody noticing a
        drain for hours. These fifteen checks cover what usually goes wrong around the code.
      </P>

      {GROUPS.map((g, gi) => (
        <section key={g.title}>
          <H2>{g.title}</H2>
          {g.checks.map(({ check, why }, i) => {
            const n = (START[gi] ?? 0) + i + 1;
            return (
              <div key={check} className="mt-4 rounded-2xl border border-line p-5">
                <h3 className="font-semibold">
                  {n}. {check}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">{why}</p>
              </div>
            );
          })}
        </section>
      ))}

      <H2>Check the keys and the build yourself</H2>
      <P>
        Four commands show what is really onchain. Run them after deployment, not from memory.
      </P>
      <pre className={PRE}>{COMMANDS}</pre>
      <P>
        It is worth doing: in our 30 November 2026 scan of 710 verified Solana programs, 43% could
        still be upgraded by a single key. See the{' '}
        <Link href="/research/solana-upgrade-authority" className="text-blue-deep">
          upgrade authority data and method
        </Link>
        .
      </P>

      <H2>When to stop the launch</H2>
      <P>Move the date if any of these is true on launch day:</P>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-ink/90">
        {STOPS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <Callout>
        <b>Print this list</b> and assign a name to each line. A check without an owner is a
        check nobody did.
      </Callout>

      <P>
        Still choosing an auditor? Start with{' '}
        <Link href="/blog/how-to-choose-a-solana-smart-contract-auditor" className="text-blue-deep">
          how to choose a Solana smart contract auditor
        </Link>{' '}
        and{' '}
        <Link href="/blog/solana-smart-contract-audit-cost" className="text-blue-deep">
          what drives audit cost
        </Link>
        . Terms used here are explained in our{' '}
        <Link href="/solana-glossary" className="text-blue-deep">
          Solana glossary
        </Link>
        .
      </P>

      <ChecklistGuide current={SLUG} />

      <P>
        Related: see <Link href="/blog/how-long-does-a-solana-audit-take" className="text-blue-deep">how long a Solana audit takes</Link>, plan your dates with the <Link href="/tools/solana-audit-timeline-planner" className="text-blue-deep">audit timeline planner</Link> and <Link href="/blog/how-to-compare-solana-audit-firms" className="text-blue-deep">how to compare audit firms</Link>. Launching a token as well? Use the <Link href="/blog/solana-token-launch-checklist" className="text-blue-deep">Solana token launch checklist</Link> for metadata, liquidity and legal checks.
      </P>

      <P>
        Not sure these checks fit before your date? See <Link href="/blog/how-to-plan-a-solana-mainnet-launch-timeline" className="text-blue-deep">how to plan a Solana mainnet launch timeline</Link>.
      </P>

      <P>
        Also useful: <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">how to secure the upgrade authority with a multisig</Link>. If your program reads prices, run the eight checks in <Link href="/blog/solana-oracle-risks" className="text-blue-deep">Solana oracle risks for protocol teams</Link>.
      </P>

      <P>
        Not sure who can upgrade your program today? Paste its address into the free{' '}
        <Link href="/tools/solana-program-check" className="text-blue-deep">
          upgrade authority checker
        </Link>
        .
      </P>
    </BlogPost>
  );
}
