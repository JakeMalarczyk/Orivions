// Search-result title and description for pages whose on-page headline or intro is
// longer than Google shows. Titles stay within 54 characters (the layout adds
// " | Orivions", keeping the full title under 65) and descriptions within 160.
// The on-page h1 and the OpenGraph title keep the full wording.

export const POST_SEO: Record<string, { title: string; description: string }> = {
  'solana-smart-contract-vulnerabilities': {
    title: 'Solana smart contract vulnerabilities: 10 bugs',
    description: 'Ten Solana program bug classes auditors check first, from missing signer and owner checks to arbitrary CPI and account revival, and the check that stops each.',
  },
  'audit-contest-vs-private-audit': {
    title: 'Audit contest vs private audit: which to choose',
    description: 'Private audit or audit contest for a Solana program: who reviews, how they are paid, what becomes public, the risks of each and a common order for a launch.',
  },
  'token-2022-vs-spl-token-solana': {
    title: 'Token-2022 vs SPL Token: which to use on Solana',
    description: 'Token-2022 or SPL Token for your Solana token: what extensions add, where wallet and exchange support can break, and how to choose before you mint.',
  },
  'how-to-upgrade-a-solana-program-safely': {
    title: 'How to upgrade a Solana program safely: 6 steps',
    description: 'Upgrade a Solana program safely: keep old accounts readable, review the diff, build verifiably, rehearse with a buffer, apply with a multisig, keep a rollback.',
  },
  'how-to-set-solana-priority-fees': {
    title: 'Set Solana priority fees so transactions land',
    description: 'Set Solana priority fees: pick a compute unit limit, read recent fees for your accounts, cap the price and resend with a fresh blockhash.',
  },
  'how-to-run-a-solana-airdrop': {
    title: 'How to run a Solana airdrop without sybil farmers',
    description: 'Run a Solana airdrop: set the goal, write rules that are costly to fake, filter sybil wallets, choose a claim program or direct sends and review it.',
  },
  'where-to-find-solana-service-providers': {
    title: 'Where to find Solana service providers',
    description: 'Is there a marketplace for Solana service providers? Ecosystem directories, bounty boards, audit contests, freelance sites and vetted marketplaces explained.',
  },
  'how-to-evaluate-a-crypto-market-maker': {
    title: 'Evaluate a crypto market maker: 7-point scorecard',
    description: 'Evaluate a crypto market maker and check what they actually do: deal models, spread, depth and uptime terms, reporting you verify yourself, red flags.',
  },
  'how-to-compare-solana-audit-firms': {
    title: 'Compare Solana audit firms and quotes: 6 criteria',
    description: 'Compare Solana audit firms side by side: six criteria you can check, scoping-call questions, and a worked example of two quotes for the same commit.',
  },
  'breakpoint-2026-pre-launch-checklist': {
    title: 'Breakpoint 2026 launch-week checklist',
    description: 'Launching around Solana Breakpoint 2026 in London? A checklist for security, authorities, token launch, legal and growth, and what to book first.',
  },
  'how-long-does-a-solana-audit-take': {
    title: 'How long does a Solana audit take? 1-12 weeks',
    description: 'How long a Solana audit takes: booking, waiting for a slot, the review, fixes and the fix review. Typical timelines and how to get audited sooner.',
  },
  'anchor-security-checklist': {
    title: 'Solana Anchor security checklist: 16 checks',
    description: 'A practical Anchor security checklist: signers, has_one, UncheckedAccount, PDA seeds, init_if_needed, token constraints, CPIs, math and remaining_accounts.',
  },
  'solana-token-launch-checklist': {
    title: 'Solana token launch checklist: mint and liquidity',
    description: 'A Solana token launch checklist: mint and freeze authority, metadata, Token-2022 extensions, supply and vesting, liquidity, audits and legal review.',
  },
  'smart-contract-audit-vs-bug-bounty': {
    title: 'Bug bounty or audit: what your protocol needs',
    description: 'Audit before launch, bug bounty after. What each one catches, what it costs on Solana and how to combine them at your stage.',
  },
  'how-to-read-a-smart-contract-audit-report': {
    title: 'How to read a smart contract audit report',
    description: 'What the parts of a Solana audit report mean: scope and commit, severity levels, finding statuses, the fix review, and questions to ask before launch.',
  },
  'freelancer-vs-agency-solana-development': {
    title: 'Freelancer or agency for Solana development?',
    description: 'When to hire a Solana freelancer and when an agency or development company is better: scope, risk, cost, speed, continuity and how to combine both.',
  },
  'solana-project-brief-template': {
    title: 'Solana project brief template (free)',
    description: 'A one-page brief that gets accurate quotes from Solana development teams: goals, scope, on-chain parts, constraints, budget and timeline, with a template.',
  },
  'milestone-payments-web3-service-contracts': {
    title: 'Milestone payments and escrow for Web3 contracts',
    description: 'How to pay Web3 agencies, developers and auditors safely: milestones with acceptance criteria, deposits, escrow, stablecoins and disputed milestones.',
  },
  'red-flags-hiring-web3-service-providers': {
    title: '15 red flags when hiring a Web3 agency',
    description: 'Warning signs when hiring Web3 service providers: unverifiable portfolios, guaranteed results, upfront payment, key custody, anonymous teams, contract tricks.',
  },
  'how-to-verify-a-web3-agency': {
    title: 'How to verify a Web3 agency in 30 minutes',
    description: 'A 30-minute due-diligence routine for Web3 service providers: on-chain work, repositories, audit reports, references, company details and the people behind it.',
  },
  'solana-smart-contract-audit-cost': {
    title: 'Solana smart contract audit cost 2026: $5.5K-90K+',
    description: 'What a Solana smart contract audit costs, why quotes for the same project differ, and how to get a better audit for the same budget.',
  },
  'anchor-vs-native-rust-solana': {
    title: 'Anchor vs native Rust for Solana programs',
    description: 'Anchor or native Rust for your Solana program? The trade-offs in safety, development speed, compute usage, tooling and hiring, and when each makes sense.',
  },
  'solana-pre-launch-security-checklist': {
    title: 'Solana pre-launch security checklist: 15 checks',
    description: '15 checks before mainnet: who holds the upgrade authority, multisig, verifiable build, token authorities, alerts and an incident plan.',
  },
  'how-to-choose-a-solana-marketing-agency': {
    title: 'How to choose a Solana marketing agency',
    description: 'How to evaluate crypto and Solana marketing agencies: what to ask, metrics that matter, KOL campaigns, red flags like guaranteed followers, and contracts.',
  },
  'how-much-does-it-cost-to-build-a-solana-dapp': {
    title: 'Cost to build a Solana dApp in 2026: $3K-147K',
    description: 'A Solana dApp costs about $3,000-5,500 for a simple program with a basic interface and $73,500-147,000 for a lending protocol, before the audit.',
  },
  'what-makes-a-solana-development-company-trustworthy': {
    title: 'What makes a Solana dev company trustworthy',
    description: 'Eight signals you can verify to tell whether a Solana development company is trustworthy: on-chain work, commits, named people, references and code ownership.',
  },
  'solana-audit-readiness-checklist': {
    title: 'Solana audit readiness checklist: 12 items',
    description: 'Get more from your Solana audit: freeze the commit, write a short spec and invariants, make tests run in one command, agree the scope. 12 items.',
  },
  'how-to-hire-a-solana-development-company': {
    title: 'How to hire a Solana development company',
    description: 'A guide to hiring a Solana development team: Rust and Anchor experience, scoping, testing, audits, code ownership and how to compare quotes.',
  },
  'how-to-choose-a-solana-smart-contract-auditor': {
    title: 'How to choose a Solana auditor: 7-step checklist',
    description: 'A 7-step checklist for choosing a Solana smart contract auditor: Solana experience, public reports, methodology, written scope, red flags and audit prep.',
  },
  'solana-program-upgrade-authority-multisig': {
    title: 'Solana upgrade authority and multisig guide',
    description: 'Who should hold a Solana program upgrade authority, how to move it to a multisig, when to add a timelock or go immutable, and mistakes to avoid.',
  },
  'solana-indexer-vs-rpc-what-to-use': {
    title: 'Solana indexer vs RPC: what to use',
    description: 'When RPC is enough on Solana and when to add an indexer: history, filters, Geyser streaming, build or buy, and questions to ask a provider.',
  },
  'solana-program-monitoring-and-alerts': {
    title: 'Solana program monitoring and alerts',
    description: 'What to monitor on a live Solana program: failed transactions, upgrade changes, keeper balances, oracle freshness and RPC lag, and who should own each alert.',
  },
  'dao-legal-structure-wrapper-options': {
    title: 'DAO legal wrapper: structure options compared',
    description: 'Which legal structure fits your DAO: Wyoming DAO LLC, Marshall Islands DAO LLC, Cayman foundation company or Swiss structures, and what to ask a lawyer.',
  },
  'how-to-write-an-rfp-for-a-smart-contract-audit': {
    title: 'How to write an RFP for a smart contract audit',
    description: 'Write an audit RFP: scope and commit, out-of-scope items, materials, dates, deliverables, fix review and questions to ask every firm.',
  },
  'what-to-do-after-a-solana-audit': {
    title: 'What to do after a Solana audit: fixes and review',
    description: 'What to do after a Solana audit report: triage findings, fix them in separate commits, get a fix review, deploy the reported commit and publish the report.',
  },
  'how-to-test-a-solana-program': {
    title: 'How to test a Solana program before the audit',
    description: 'Test a Solana program in layers: instruction tests, failure cases, real-state integration, fuzzing and a devnet rehearsal before mainnet.',
  },
  'how-to-hire-a-crypto-community-manager': {
    title: 'How to hire a crypto community manager',
    description: 'Hire a crypto community manager: define tasks, pick in-house, freelancer or agency, run a paid test, limit access and measure the work.',
  },
  'how-to-run-a-crypto-kol-campaign': {
    title: 'How to run a crypto KOL campaign',
    description: 'Run a crypto KOL campaign: one measurable goal, creators who fit your users, payment models, brief and disclosure terms, and tracking per creator.',
  },
  'how-to-choose-a-solana-rpc-provider': {
    title: 'How to choose a Solana RPC provider',
    description: 'How to pick a Solana RPC provider: shared vs dedicated nodes, rate limits, streaming, transaction landing, failover, security and how to test one.',
  },
  'how-to-choose-a-web3-lawyer-for-a-token-launch': {
    title: 'How to choose a Web3 lawyer for a token launch',
    description: 'How to choose a crypto lawyer for a token launch: what to cover, questions to ask, jurisdiction, MiCA, fee structure and red flags. Not legal advice.',
  },
  'solana-verifiable-builds-explained': {
    title: 'Solana verifiable builds: setup and checks',
    description: 'What a Solana verifiable build proves and what it does not, setup with solana-verify and Docker, multisig authorities, hash mismatches and upgrades.',
  },
  'solana-incident-response-plan': {
    title: 'Solana incident response plan for protocol teams',
    description: 'Write a Solana incident response plan: roles, severity levels, what to pause, emergency fix path, contacts, user communication and a first-hour checklist.',
  },
  'solana-audit-subsidy-program': {
    title: 'Solana audit subsidy program: how to apply',
    description: 'How Solana audit subsidy programs work: who decides, how much they cover, cohorts and vouchers, and how to prepare a strong application with real quotes.',
  },
  'solana-audit-reports': {
    title: 'Solana audit reports: find and check them',
    description: 'Where to find Solana audit reports and five checks that tie a report to the program on mainnet: commit, scope, findings, fix review and upgrade authority.',
  },
  'solana-oracle-risks': {
    title: 'Solana oracle risks: 8 checks for protocol teams',
    description: 'Solana oracle risks: stale prices, wrong feed IDs, fake accounts, confidence intervals, exponents, thin sources and outages. Eight checks before mainnet.',
  },
  'how-to-set-up-a-bug-bounty-for-a-solana-program': {
    title: 'How to set up a Solana bug bounty: 8 steps',
    description: 'How to set up a bug bounty for a Solana program: scope, severity levels, rewards, rules, safe harbor, security.txt, triage, payment and disclosure.',
  },
  'web3-service-agreement-clauses': {
    title: 'Web3 service agreement clauses: what to check',
    description: 'The clauses that matter in a contract with a Web3 auditor, developer or agency: scope, IP, keys, warranty, liability, confidentiality, termination and disputes.',
  },
  'how-to-plan-a-solana-mainnet-launch-timeline': {
    title: 'Solana mainnet launch timeline: how to plan it',
    description: 'Plan a Solana mainnet launch backwards from the date: audit queue, review, fixes, buffer, plus the legal, infrastructure and community work in parallel.',
  },
  'in-house-solana-team-or-outsourcing': {
    title: 'In-house Solana team or outsource? How to decide',
    description: 'In-house Solana team or outsourcing: when each fits, the hybrid most teams use, five questions to decide, and what to keep control of.',
  },
  'raise-closed-first-30-days-solana': {
    title: 'Your raise closed: the first 30 days on Solana',
    description: 'Your raise closed: a 30-day plan for Solana teams. Treasury multisig, signers, spending rules, upgrade authority, audit budget and legal questions.',
  },
  'use-of-proceeds-audits-raise-announcement': {
    title: 'Use of proceeds: audits. A realistic budget line',
    description: 'Audit budget line for a Solana raise announcement: realistic ranges, example wording and how to state timing without promising a date.',
  },
  'why-we-are-building-orivions': {
    title: 'Why we are building Orivions',
    description: 'Why Orivions exists: finding a trustworthy Solana auditor, developer or agency is slow and risky, so we are building a verified marketplace for onchain teams.',
  },
};
