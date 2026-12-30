// Blog registry: the single source of truth for the blog index, sitemap, RSS
// feed, llms.txt links and each post's metadata + JSON-LD.
// Adding a post = one entry here + one folder under app/blog/<slug>/.

export const SITE_URL = 'https://orivions.com';

export interface PostFaq {
  q: string;
  a: string;
}

export interface Post {
  slug: string;
  title: string;
  /** Meta description / RSS summary (~150-160 chars). */
  description: string;
  /** Longer teaser shown on the blog index. */
  excerpt: string;
  category: string;
  readingMinutes: number;
  /** ISO dates (YYYY-MM-DD). */
  datePublished: string;
  dateModified: string;
  tags: string[];
  /** Rendered as an FAQ section and FAQPage JSON-LD. */
  faqs?: PostFaq[];
}

// Articles are published under the team name, not a person. The author points to the
// same Organization node as the publisher, so search engines see one entity.
export const AUTHOR = {
  name: 'Orivions team',
  url: `${SITE_URL}/about`,
};

export const AUTHOR_JSONLD = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Orivions',
  url: SITE_URL,
};

/** Schema.org wants a full date-time with a time zone; posts store plain dates. */
export const isoDate = (d: string) => (d.includes('T') ? d : `${d}T00:00:00+00:00`);

export const POSTS: Post[] = [
  {
    slug: 'solana-smart-contract-vulnerabilities',
    title: 'Solana smart contract vulnerabilities: 10 bug classes auditors check first',
    description:
      'The 10 most common Solana program bug classes, from missing signer and owner checks to arbitrary CPI and account revival, what goes wrong and the check that stops each.',
    excerpt:
      'On Solana the caller supplies every account, so most serious bugs come from accounts a program trusts without checking. Ten bug classes and the fix for each.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    tags: ['Security', 'Audits', 'Development'],
    faqs: [
      {
        q: 'What are the most common Solana smart contract vulnerabilities?',
        a: 'Missing signer checks, missing owner checks, type confusion between account types, arbitrary cross-program invocation, unchecked PDAs, arithmetic and rounding errors, reinitialization, account revival, duplicate mutable accounts and unchecked remaining or sysvar accounts. Most come from accounts the program trusts without verifying.',
      },
      {
        q: 'Why are Solana programs vulnerable in different ways from Ethereum contracts?',
        a: 'A Solana program receives every account it uses from the caller with each instruction. The program must check who signed, which program owns each account, what type of data it holds and whether it is the expected address. Any account it does not check can be replaced by an attacker.',
      },
      {
        q: 'Does Anchor prevent these vulnerabilities?',
        a: 'Anchor prevents several of them when its account types and constraints are used: Signer, Account, Program, init and close handle signer, owner, type, program id, reinitialization and closing checks. Raw AccountInfo and UncheckedAccount fields, remaining accounts and custom math still need manual checks.',
      },
      {
        q: 'Can I use this list instead of an audit?',
        a: 'No. Use it to find and fix the obvious problems before an audit, so the auditors spend their time on your protocol logic. Programs that hold user funds should still be reviewed by someone other than the authors.',
      },
    ],
  },
  {
    slug: 'audit-contest-vs-private-audit',
    title: 'Audit contest vs private audit: which does your Solana program need?',
    description:
      'Private audit or audit contest for a Solana program: who reviews the code, how they are paid, what becomes public, the risks of each and a common order for a launch.',
    excerpt:
      'A private audit buys depth, a named team and a fix review. A contest buys many reviewers paid by findings, usually in public. How to choose, and when to use both.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    tags: ['Security', 'Audits', 'Launch'],
    faqs: [
      {
        q: 'What is the difference between an audit contest and a private audit?',
        a: 'A private audit is done by a named team under NDA for a fixed fee, with calls, a report and usually a fix review. An audit contest opens the code to many independent researchers for a fixed window and splits a prize pool between the valid findings, usually publishing the results.',
      },
      {
        q: 'Is an audit contest enough before mainnet?',
        a: 'For a first launch of a program that holds funds, most teams do not rely on a contest alone. They start with a private audit for depth and a fix review, then add a contest or a bug bounty for breadth.',
      },
      {
        q: 'Does an audit contest make my code public?',
        a: 'Usually the code is shared with all participants and the results are published after judging. Check the platform terms, and plan as if the code will be public before launch.',
      },
      {
        q: 'Should I run a contest before or after a private audit?',
        a: 'Usually after. A contest works best on frozen, documented code that has already been reviewed and fixed, so researchers look for what the first review missed instead of reporting obvious issues.',
      },
    ],
  },
  {
    slug: 'token-2022-vs-spl-token-solana',
    title: 'Token-2022 vs SPL Token: which should your Solana token use?',
    description:
      'Token-2022 or the original SPL Token program for your Solana token: what extensions add, where support can break, how to choose before you mint and what to review.',
    excerpt:
      'Both programs make fungible tokens. Token-2022 adds optional extensions, the original has the widest support, and a token cannot switch later. How to choose.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    tags: ['Guides', 'Development', 'Launch'],
    faqs: [
      {
        q: 'What is the difference between Token-2022 and SPL Token?',
        a: 'Both create fungible tokens with mints, token accounts and authorities. Token-2022 is a second token program that adds optional extensions, such as transfer fees, transfer hooks and metadata on the mint. The original SPL Token program has no extensions.',
      },
      {
        q: 'Can I convert an existing SPL token to Token-2022?',
        a: 'No. A mint belongs to the program that created it. Moving to Token-2022 means creating a new mint and migrating holders to it, which needs a plan and clear communication.',
      },
      {
        q: 'Do all wallets and exchanges support Token-2022?',
        a: 'Not uniformly. Support depends on the app and on the extension, and some extensions need extra work from the apps that handle the token. Check each wallet, exchange and program you rely on before you mint.',
      },
      {
        q: 'Which Token-2022 extensions are risky for holders?',
        a: 'Extensions that give an authority power over holders, such as a permanent delegate, and extensions that run code on every transfer, such as a transfer hook. Disclose them and include them in your audit scope.',
      },
      {
        q: 'Should a new Solana token use Token-2022?',
        a: 'Use it when you need a specific feature that it provides and the apps you depend on support it. For a plain token with no special behaviour, the original SPL Token program has the widest support.',
      },
    ],
  },
  {
    slug: 'how-to-upgrade-a-solana-program-safely',
    title: 'How to upgrade a Solana program safely: 6 steps',
    description:
      'How to upgrade a Solana program safely: check old accounts still work, review the diff, build verifiably, rehearse with a buffer on devnet, apply with a multisig and keep a rollback.',
    excerpt:
      'An upgrade keeps the program address and changes the code, while every existing account stays as it is. Six steps to ship a new version without breaking users.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
    tags: ['Guides', 'Development', 'Launch'],
    faqs: [
      {
        q: 'Can you upgrade a Solana program?',
        a: 'Yes, if it was deployed as upgradeable and you still hold the upgrade authority. The program keeps its address and the new code replaces the old. If the authority was removed, the program is immutable and cannot be changed.',
      },
      {
        q: 'Do existing accounts change when a program is upgraded?',
        a: 'No. The data accounts keep the bytes the old code wrote. The new code must read them correctly, so do not reorder fields or rename Anchor account types without a migration plan.',
      },
      {
        q: 'What is a buffer account in a Solana upgrade?',
        a: 'It is an account that holds the new binary before it goes live. The upgrade authority then applies it to the program. Writing to a buffer first lets you check the upload and let multisig signers inspect it.',
      },
      {
        q: 'How do I roll back a Solana program upgrade?',
        a: 'Upgrade the program again with the previous binary. Save a copy of the deployed code before each upgrade, and keep the keys needed to apply it available at release time.',
      },
      {
        q: 'Should every upgrade be audited?',
        a: 'Any change to code that handles funds, authorities or account validation should be reviewed by someone other than the author. Larger changes, such as new instructions, usually need an audit or a scoped re-review.',
      },
    ],
  },
  {
    slug: 'how-to-set-solana-priority-fees',
    title: 'How to set Solana priority fees so your transactions land',
    description:
      'How to set Solana priority fees: choose a compute unit limit, read recent fees for your writable accounts, cap the price, and resend with a fresh blockhash when a transaction expires.',
    excerpt:
      'The priority fee is the compute unit price times the limit. How to pick both, read recent fees, cap the cost and retry dropped transactions without paying twice.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    tags: ['Guides', 'Infrastructure', 'Development'],
    faqs: [
      {
        q: 'How is a Solana priority fee calculated?',
        a: 'It is the compute unit price, set in micro-lamports, multiplied by the compute unit limit of the transaction. It is paid on top of the base fee of 5,000 lamports per signature.',
      },
      {
        q: 'What compute unit limit should I set?',
        a: 'Simulate the transaction, read the compute units it consumed and set the limit a little above that number. Without a limit, each instruction gets 200,000 units by default, up to 1,400,000 per transaction.',
      },
      {
        q: 'How do I find the right priority fee price?',
        a: 'Call getRecentPrioritizationFees with the accounts your transaction writes to, pick a percentile of the result instead of the maximum, and cap the final price in code.',
      },
      {
        q: 'Does a higher priority fee guarantee my transaction lands?',
        a: 'No. It raises the chance of inclusion, but a transaction can still be dropped or expire. Resend while the blockhash is valid, then rebuild with a fresh blockhash and sign again.',
      },
    ],
  },
  {
    slug: 'how-to-run-a-solana-airdrop',
    title: 'How to run a Solana airdrop without paying sybil farmers',
    description:
      'How to run a Solana airdrop: set the goal, write rules that are costly to fake, take a snapshot, filter sybil wallets, choose a claim program or direct sends and review it.',
    excerpt:
      'A Solana airdrop is a marketing decision, a distribution design and a smart contract in one. How to pick the rules, filter sybil wallets, distribute safely and close it properly.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    tags: ['Guides', 'Marketing', 'Launch'],
    faqs: [
      {
        q: 'How do I run a Solana airdrop?',
        a: 'Decide who it is for, write eligibility rules that are costly to fake, take a snapshot, filter linked wallets, then distribute through a claim program or direct transfers. Publish the rules and the claim window first.',
      },
      {
        q: 'How do I stop sybil wallets from taking my airdrop?',
        a: 'No filter is perfect. Reward effort over time instead of a single action, combine several signals, remove clearly linked wallets and let people appeal. Do not reward per wallet.',
      },
      {
        q: 'Should I send tokens directly or let people claim them?',
        a: 'Direct sends cost fees for many transactions and need a token account for every recipient. A claim program, usually based on a Merkle root, moves part of the work to the recipient but needs a review because it holds the funds.',
      },
      {
        q: 'Does an airdrop need a smart contract audit?',
        a: 'A claim program holds the whole allocation, so it should be reviewed before launch. Direct transfers with standard programs do not need a custom program, but the allocation and the keys still need care.',
      },
    ],
  },
  {
    slug: 'what-to-do-after-a-solana-audit',
    title: 'What to do after a Solana audit: fixes, fix review and launch',
    description:
      'What to do after a Solana audit report: triage findings, fix them in separate commits, get a fix review, deploy the reported commit, publish the report and keep monitoring.',
    excerpt:
      'The first report is not the end of the audit. How to triage findings, fix them safely, get the fix review, deploy the reviewed commit and publish the report.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    tags: ['Guides', 'Audits', 'Security'],
    faqs: [
      {
        q: 'What should I do after receiving a Solana audit report?',
        a: 'Triage every finding with the auditor, fix each one in its own commit on the audited code, send the fixes for a fix review, then deploy the commit named in the final report.',
      },
      {
        q: 'What is a fix review?',
        a: 'The auditor checks each fix at a later commit and updates the status of the finding in the report. Without it the report describes code that has since changed.',
      },
      {
        q: 'Can I add new features after the audit?',
        a: 'Not before the fix review is done. New code is code nobody has reviewed. If you change the program after the fix review, ask the auditor to review the difference before you ship it.',
      },
      {
        q: 'Should I publish the audit report with open findings?',
        a: 'Yes. Publish the full final report and put a plain explanation next to every finding that is open or acknowledged. Readers who know audit reports look for exactly these items.',
      },
    ],
  },
  {
    slug: 'how-to-test-a-solana-program',
    title: 'How to test a Solana program: unit tests, forks and fuzzing',
    description:
      'How to test a Solana program before mainnet: in-process tests with LiteSVM or Mollusk, failure cases, integration tests with real state, fuzzing invariants and a devnet rehearsal.',
    excerpt:
      'Most of the risk is in calls you did not expect. A layered test plan: instruction tests, failure paths, integration with real accounts, fuzzing and a devnet rehearsal.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    tags: ['Guides', 'Audits', 'Development', 'Testing'],
    faqs: [
      {
        q: 'How do I test a Solana program locally?',
        a: 'Use an in-process library such as LiteSVM or Mollusk for fast instruction tests, and a local network such as Surfpool or solana-test-validator for full flows through your client code.',
      },
      {
        q: 'What should Solana program tests cover?',
        a: 'The normal flow and every way an instruction must fail: wrong signer, wrong account owner or type, unrelated token accounts, repeated calls, extreme amounts and the same account passed twice.',
      },
      {
        q: 'Do I need fuzz testing before an audit?',
        a: 'It is strongly worth doing for programs that hold funds. Fuzzing runs many sequences of instructions and inputs against your invariants and finds combinations that hand-written tests miss.',
      },
      {
        q: 'Are tests enough to skip an audit?',
        a: 'No. Tests check the cases the team thought of. An independent review looks for wrong assumptions and attack paths the tests do not include.',
      },
    ],
  },
  {
    slug: 'where-to-find-solana-service-providers',
    title: 'Where to find Solana auditors, developers and agencies',
    description:
      'Is there a marketplace for Solana service providers? The main places teams look: ecosystem directories, bounty boards, audit contests, freelance sites and vetted marketplaces.',
    excerpt:
      'Solana has no single dominant marketplace for hiring auditors, developers or marketing agencies. Where teams look today, what each option is good for, and how to check any provider you find.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-25',
    dateModified: '2026-10-25',
    tags: ['Guides', 'Hiring', 'Marketplace', 'Audits', 'Development'],
    faqs: [
      {
        q: 'Is there a marketplace for Solana service providers?',
        a: 'Yes, several, but none dominates. Teams combine ecosystem directories, bounty boards, audit contest platforms and general freelance sites, plus a few vetted marketplaces such as Orivions. Which one fits depends on whether you need an auditor, a development team or a marketing agency.',
      },
      {
        q: 'Where do Solana projects find auditors?',
        a: 'Mostly through referrals from other teams, the audit firms own sites and public report archives. Competitive audit platforms suit well-documented programs. A vetted marketplace saves the time of checking firms one by one.',
      },
      {
        q: 'Are freelance marketplaces good for Solana development?',
        a: 'General freelance sites have the largest pool but few people with real on-chain Solana experience, and verification is up to you. They work for small, well-scoped tasks. For a production program, ask for deployed work you can check on-chain.',
      },
      {
        q: 'How do I check a Solana provider I found online?',
        a: 'Check deployed programs on-chain, read public audit reports, ask for a client reference, confirm the company behind the brand, and agree milestone payments. The 30-minute routine in our guide covers each step.',
      },
    ],
  },
  {
    slug: 'how-to-evaluate-a-crypto-market-maker',
    title: 'How to evaluate a crypto market maker before you sign',
    description:
      'How to evaluate a crypto market maker: loan and option vs retainer deals, spread, depth and uptime commitments, end-of-loan terms, verifiable reporting and red flags.',
    excerpt:
      'The costly terms in a market making deal hide in the option schedule and the end-of-loan clause. What to check, what to put in the contract, and the pitches to walk away from.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-22',
    dateModified: '2026-12-28',
    tags: ['Guides', 'Market making', 'Launch', 'Hiring'],
    faqs: [
      {
        q: 'How do I evaluate a crypto market maker?',
        a: 'Check four things before you sign: the deal model (token loan with call options or a retainer), written spread, depth and uptime commitments per venue and pair, reporting you can verify against exchange or onchain data, and a named legal entity with references you contact yourself.',
      },
      {
        q: 'What questions should I ask a market maker before signing a contract?',
        a: 'Ask which venues and pairs are covered, the maximum spread and minimum depth per pair, the uptime they commit to and how it is measured, what happens to loaned tokens at the end of the deal in every price scenario, and whether you get raw reports and read-only access to the accounts.',
      },
      {
        q: 'How do I audit what my market maker is actually doing?',
        a: 'Ask for raw reports on a fixed schedule and read-only access to the accounts, then check spread, depth and uptime against exchange or onchain data yourself. Screenshots and charts only are a red flag.',
      },
      {
        q: 'What does a crypto market maker do?',
        a: 'A market maker quotes buy and sell orders for your token continuously, so people can trade it without moving the price too much. Good market making shows up as a tighter spread and more depth near the mid price, not as price support or high volume.',
      },
      {
        q: 'What is the difference between a loan and option deal and a retainer?',
        a: 'In a loan and option deal you lend tokens to the market maker, who gets the option to buy them later at agreed strike prices. In a retainer you pay a fee and usually keep the inventory in accounts you control. The first ties the market maker to your token price; the second keeps control with you but costs cash.',
      },
      {
        q: 'What should be in a market making contract?',
        a: 'The venues and pairs covered, the maximum spread, the depth on each side of the book, the uptime for those commitments, reporting you can verify, consequences when commitments are missed, and clear terms for the end of any token loan.',
      },
      {
        q: 'How much does a crypto market maker cost?',
        a: 'There is no standard price. It depends on the deal model: a token loan with call options costs you through the strike prices and the loan, a retainer costs a fee plus the inventory you provide. Compare offers by the full terms, not by a headline fee.',
      },
      {
        q: 'How can I tell if a market maker is wash trading?',
        a: 'Watch for large reported volume on a thin order book, repeated trades of the same size and price at regular intervals, and buyer and seller addresses that are the same or linked. A volume target in the pitch is itself a warning. Ask for trade-level data to check.',
      },
      {
        q: 'How do I spot a bad market maker?',
        a: 'Walk away from anyone who guarantees a price, a volume number or a listing, offers "volume support", will not name the legal entity that signs, or sends reports you cannot check against exchange or onchain data.',
      },
      {
        q: 'Is it legal to pay a market maker for trading volume?',
        a: 'Paying for artificial volume is wash trading, a form of market manipulation that is illegal in many jurisdictions. In October 2024 the US Department of Justice charged several crypto market makers with wash trading for clients, and MiCA includes market abuse rules for crypto-assets in the EU.',
      },
    ],
  },
  {
    slug: 'how-to-compare-solana-audit-firms',
    title: 'How to compare Solana audit firms: a neutral framework',
    description:
      'Compare Solana smart contract audit firms on evidence you can check yourself: public Solana reports, Anchor or native Rust experience, engineer-days, fix review and timing.',
    excerpt:
      'Most "best audit firm" lists are written by firms with a stake in the order. Six criteria, a portfolio check you can do in an afternoon, and the questions to put in every scoping call.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-22',
    dateModified: '2026-11-28',
    tags: ['Guides', 'Audits', 'Security'],
    faqs: [
      {
        q: 'How do I compare Solana audit firms?',
        a: 'Check six things you can verify: recent public reports for Solana programs like yours, Anchor or native Rust experience, the methodology, the named engineers and engineer-days in the quote, whether the fix review is included, and a written start date. Ask every firm to quote the same frozen commit.',
      },
      {
        q: 'What is the best Solana smart contract audit firm?',
        a: 'There is no single best firm for every project. The right auditor is one with recent public reports for Solana programs similar to yours, experience with your framework (Anchor or native Rust), named engineers and enough engineer-days in the quote, a fix review included, and a start date that fits your launch.',
      },
      {
        q: 'How do I check a Solana auditor\'s experience?',
        a: 'Open three of their published reports for Solana programs. Check the date, commit and scope, and look for Solana-specific findings such as missing signer or owner checks, unvalidated PDAs or unsafe CPIs. Confirm that the audited project links the same report, and ask for one client reference.',
      },
      {
        q: 'How do I compare audit quotes?',
        a: 'Make every firm quote the same commit, programs and exclusions, convert each quote to engineer-days, then compare price per engineer-day, start date and whether the fix review is included.',
      },
      {
        q: 'Are audit firm rankings trustworthy?',
        a: 'Treat them with care. Many rankings are published by audit firms, infrastructure providers or agencies with commercial relationships. Ask how the order was chosen and verify the evidence yourself.',
      },
      {
        q: 'Should I choose the cheapest Solana audit quote?',
        a: 'Not on price alone. A cheaper quote usually means fewer engineer-days or a smaller scope. Convert every quote to engineer-days and price per engineer-day, check that the fix review is included, then decide on the people and their past Solana reports.',
      },
      {
        q: 'How many audit firms should I ask for a quote?',
        a: 'A short list of firms with recent public reports on Solana code similar to yours, not every firm you can find. Each should quote the same commit, programs and exclusions, so that you can compare the quotes line by line.',
      },
    ],
  },
  {
    slug: 'breakpoint-2026-pre-launch-checklist',
    title: 'Breakpoint 2026 launch-week checklist: what Solana teams should sort out',
    description:
      'Launching around Solana Breakpoint 2026 (15-17 November, Olympia London)? A checklist for security, authorities, token launch, legal and growth, and what to book before the event.',
    excerpt:
      'Breakpoint is a deadline for many Solana teams. The work that decides whether a launch goes well happens weeks before and depends on outside teams. What to sort out now.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-10-22',
    dateModified: '2026-12-14',
    tags: ['Guides', 'Launch', 'Security', 'Audits'],
    faqs: [
      {
        q: 'When and where is Solana Breakpoint 2026?',
        a: 'Breakpoint 2026 takes place on 15-17 November 2026 at Olympia London, with official side events around the main conference.',
      },
      {
        q: 'Can I get a Solana audit done before Breakpoint?',
        a: 'Only if you book now. Established Solana auditors are often booked weeks ahead, and the full process including fixes and the fix review usually takes longer than the review itself. If the dates do not fit, cut scope or launch after the event with audited code.',
      },
      {
        q: 'What should a Solana team check before a mainnet launch?',
        a: 'An audit with a completed fix review on a frozen commit, upgrade authority in a multisig or removed on purpose, a verifiable build, token authorities set deliberately, an incident plan, a legal view on the token or product, and one clear launch message.',
      },
    ],
  },
  {
    slug: 'solana-audit-readiness-checklist',
    title: 'Solana audit readiness checklist: 12 things to prepare before the audit starts',
    description:
      'What to prepare before a Solana audit: a frozen commit, a short spec, invariants, tests that run in one command, agreed scope and a developer on call.',
    excerpt:
      'Every hour an auditor spends on setup is an hour not spent finding bugs. Twelve things to hand over before the start date so the audit time counts.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-30',
    dateModified: '2026-12-08',
    tags: ['Guides', 'Audits', 'Security', 'Launch'],
    faqs: [
      {
        q: 'How do I prepare for a Solana smart contract audit?',
        a: 'Freeze a tagged commit, finish the features in scope, write a short spec with the invariants that must always hold, make the tests run in one command, agree the scope and exclusions in writing, and keep a developer available to answer questions.',
      },
      {
        q: 'What do auditors need from me before they start?',
        a: 'The repository and exact commit hash, build instructions with pinned versions, a description of each instruction and who may call it, the trust model for keys and upgrade authority, and a working test suite.',
      },
      {
        q: 'Does preparing for an audit make it cheaper or faster?',
        a: 'It rarely removes the booking wait, but it avoids extra review days and back-and-forth, so the audit is less likely to overrun. Less time lost on setup means more time on your logic.',
      },
      {
        q: 'Should I fix known bugs before the audit?',
        a: 'Yes, and tell the auditors about the ones you know of. Paying for a review of issues you already knew about wastes engineer-days that should go to the problems you have not found.',
      },
      {
        q: 'What is the difference between an audit readiness checklist and a Solana audit checklist?',
        a: 'A readiness checklist is what your team prepares before the review: a frozen commit, a spec, invariants, tests and an agreed scope. A Solana audit checklist is what reviewers check in the code, such as signers, account owners, PDA seeds and cross-program calls.',
      },
    ],
  },
  {
    slug: 'how-long-does-a-solana-audit-take',
    title: 'How long does a Solana audit take? Timeline from first call to final report',
    description:
      'How long a Solana smart contract audit takes: booking, waiting for a slot, the review, fixes and the fix review. Typical timelines and how to get audited sooner.',
    excerpt:
      'The review itself takes one to four weeks, but the whole process usually takes six to twelve. Where the time goes, what makes it longer, and how to plan an audit around a launch date.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-10-20',
    dateModified: '2026-12-09',
    tags: ['Guides', 'Audits', 'Security', 'Launch'],
    faqs: [
      {
        q: 'Does a re-audit take as long as the first audit?',
        a: 'No. In 20 public reports of incremental reviews of previously audited code, the median review window was 5 days, against 9.5 days across all 76 reports we analysed.',
      },
      {
        q: 'Why does my audit take months if the review is two weeks?',
        a: 'Most of the time sits around the review: finding and booking a firm, waiting for a start date, fixing the findings and the fix review. In public reports the review itself had a median of 9.5 calendar days.',
      },
      {
        q: 'How long does a Solana smart contract audit take?',
        a: 'The review of a single Anchor program of a few thousand lines typically takes one to three weeks with two engineers; large DeFi protocols can take a month or more. Including booking, waiting for a slot and the fix review, plan six to twelve weeks from first call to final report.',
      },
      {
        q: 'How far in advance should I book a Solana auditor?',
        a: 'Contact auditors four to eight weeks before you need the report, as soon as the scope is stable. Established Solana security firms are often booked several weeks ahead.',
      },
      {
        q: 'Can a Solana audit be done in a week?',
        a: 'For a small, simple program with a clear spec and tests, sometimes. For complex protocols, a one-week review usually means less engineer time on your code; ask how many engineers, for how many days, and what is out of scope.',
      },
      {
        q: 'How long does the fix review take?',
        a: 'Usually three to ten days after your team has fixed the findings. Include it in the quote and the schedule; the first report is not the end of the audit.',
      },
      {
        q: 'How many days does a Solana audit take?',
        a: 'Measured in engineer-days, from about 3.5 for a 500-line simple Anchor program to about 23 for a 3,000-line lending protocol with an oracle, by our calculator method with the fix review included. Two engineers working in parallel roughly halve the calendar time, so a small audit can finish in 1-2 weeks.',
      },
      {
        q: 'Why does it take so long to start a Solana audit?',
        a: 'Because established Solana auditors are booked ahead. The wait for a start date is typically 2 to 8 weeks, longer before big launches, and it is often longer than the review itself. Contact auditors when the scope is stable, typically 4 to 8 weeks before you need the report.',
      },
      {
        q: 'What affects how long a Solana audit takes?',
        a: 'Mainly the size of the code in scope, measured in lines of program code, and its complexity: custom math, liquidations and calls into other programs take longer per line. Native Rust takes longer than Anchor, a changing codebase forces re-reading, and the fix review adds days at the end.',
      },
      {
        q: 'Is a re-audit needed after the fixes?',
        a: 'Usually the auditors only re-check each fix and update the report. A broader re-audit is needed when the fixes or new features change a lot of code. Agree what the fix review covers before you sign.',
      },
    ],
  },
  {
    slug: 'anchor-security-checklist',
    title: 'Solana Anchor security checklist: 16 code checks before your audit',
    description:
      'A practical Anchor security checklist: signers, has_one, UncheckedAccount, PDA seeds, init_if_needed, closing accounts, token constraints, CPIs, math and remaining_accounts.',
    excerpt:
      'Anchor prevents many Solana bugs, but only the checks you declare. Sixteen checks on signers, PDAs, tokens, CPIs and math to run on any Anchor program before it goes to an auditor.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-20',
    dateModified: '2026-12-16',
    tags: ['Guides', 'Security', 'Audits', 'Development', 'Anchor'],
    faqs: [
      {
        q: 'What is in a Solana Anchor security checklist?',
        a: 'Sixteen code checks in four groups. Accounts and signers: Signer and has_one on every authority, a reason for every UncheckedAccount, no account passed twice. PDAs and initialization: seeds and bump, seeds that cannot collide, careful init_if_needed, the close constraint. Tokens and CPIs: mint and authority constraints, typed program accounts, a Token-2022 decision, narrow PDA signer seeds. Math, upgrades and testing: checked arithmetic, hand-validated remaining_accounts, planned account layout changes, failure-path tests and fuzzing.',
      },
      {
        q: 'Is Anchor secure by default?',
        a: 'Anchor removes whole classes of bugs, such as missing owner checks on typed accounts and type confusion through discriminators, but only for what you declare. Missing signer, authority and token constraints are still the most common critical findings in Anchor programs.',
      },
      {
        q: 'What is the most common vulnerability in Anchor programs?',
        a: 'Missing authorization: an authority that is not a Signer, or a signer that is never compared to the authority stored in the state account. has_one or an explicit constraint fixes it.',
      },
      {
        q: 'Is init_if_needed dangerous?',
        a: 'It can be. If the instruction can run on an account that already exists, make sure it cannot reset state such as balances or owners. Anchor puts it behind a feature flag for this reason.',
      },
      {
        q: 'Does Anchor validate remaining_accounts?',
        a: 'No. Accounts in ctx.remaining_accounts are not validated at all; check owner, key and type for each one you use.',
      },
      {
        q: 'What does Anchor check automatically?',
        a: 'For typed accounts, Anchor checks the owner program and the account discriminator, and it enforces the constraints you declare, such as Signer, has_one, seeds with bump, token mint and authority, and Program types for CPIs. Anything you do not declare, and every UncheckedAccount or remaining_accounts entry, is not checked.',
      },
      {
        q: 'Do I still need an audit if I use Anchor?',
        a: 'Yes, for any program that holds user funds. Anchor removes whole classes of bugs, but logic errors, missing constraints and economic issues remain. Use this checklist to prepare, so the audit time goes into your logic instead of basic findings.',
      },
    ],
  },
  {
    slug: 'solana-token-launch-checklist',
    title: 'Solana token launch checklist: authorities, metadata, liquidity and legal',
    description:
      'A practical Solana token launch checklist: mint and freeze authority, metadata, Token-2022 extensions, supply and vesting, liquidity, audits, legal review and launch-day communication.',
    excerpt:
      'Most token launch problems are decided before launch day. A step-by-step checklist for the on-chain settings, liquidity, legal and communication work that has to be done first.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-19',
    dateModified: '2026-12-14',
    tags: ['Guides', 'Launch', 'Security', 'Marketing'],
    faqs: [
      {
        q: 'Should I revoke the mint authority on my Solana token?',
        a: 'If the supply is meant to be fixed, yes: revoking the mint authority proves no more tokens can be created, and many buyers and listing tools check for it. If you need to mint later, for example for emissions, keep it under a multisig and say so publicly.',
      },
      {
        q: 'What is the freeze authority and should I keep it?',
        a: 'The freeze authority can freeze any token account for that mint. Unless you have a clear compliance reason, revoke it before launch. Many traders and tools treat an active freeze authority as a red flag.',
      },
      {
        q: 'Do I need an audit to launch a token on Solana?',
        a: 'A plain SPL token created with the standard token program does not need its own audit. Any custom program around it, such as staking, vesting, a launchpad or a bonding curve, should be audited before real money touches it.',
      },
    ],
  },
  {
    slug: 'smart-contract-audit-vs-bug-bounty',
    title: 'Smart contract audit vs bug bounty: which do you need, and when?',
    description:
      'Audits and bug bounties catch different bugs at different times. How each works on Solana, what they cost, and how to combine them before and after mainnet launch.',
    excerpt:
      'An audit is a focused review before launch; a bug bounty is a standing reward for anyone who finds a bug later. Most protocols holding real value need both, in that order.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-19',
    dateModified: '2026-12-04',
    tags: ['Guides', 'Security', 'Audits'],
    faqs: [
      {
        q: 'Can a bug bounty replace a smart contract audit?',
        a: 'No. A bounty only pays when someone chooses to look, usually after launch when funds are already at risk. An audit is a guaranteed, structured review of a fixed scope before launch. A bounty complements an audit; it does not replace it.',
      },
      {
        q: 'How big should a bug bounty reward be?',
        a: 'Large enough that reporting is clearly better than exploiting. A common approach is to scale critical rewards with the value at risk, often a percentage of funds that could be lost, with a fixed maximum. Smaller rewards apply to high and medium findings.',
      },
      {
        q: 'When should a Solana project launch a bug bounty?',
        a: 'After the audit and fix review, at or shortly after mainnet launch, and before total value locked grows. Keep it running for as long as the programs hold value, and update the scope when the code changes.',
      },
    ],
  },
  {
    slug: 'how-to-read-a-smart-contract-audit-report',
    title: 'How to read a smart contract audit report (without being an auditor)',
    description:
      'What the parts of a Solana smart contract audit report mean: scope and commit, severity levels, finding statuses, the fix review, and the questions to ask before you call the code audited.',
    excerpt:
      'An audit report is only useful if you can read it. A plain-English walkthrough of scope, severities, statuses and the small print that decides what "audited" really means.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-18',
    dateModified: '2026-10-18',
    tags: ['Guides', 'Security', 'Audits'],
    faqs: [
      {
        q: 'What do critical, high, medium and low mean in an audit report?',
        a: 'They rank findings by impact and likelihood. Critical and high usually mean funds can be stolen or locked, or the protocol broken; medium means real but limited damage; low and informational are hardening and code-quality notes. Each auditor defines the levels in the report, so read their definitions.',
      },
      {
        q: 'What does "acknowledged" mean on an audit finding?',
        a: 'The team saw the finding and chose not to fix it, usually with an explanation. It is not the same as "resolved". Acknowledged critical or high findings deserve a careful look before you rely on the code.',
      },
      {
        q: 'How do I know the deployed program is the audited code?',
        a: 'Check that the report names the commit, that every finding is resolved or explained in a fix review, and that the deployed program has a verifiable build pointing at that commit or a later reviewed one.',
      },
    ],
  },
  {
    slug: 'freelancer-vs-agency-solana-development',
    title: 'Freelancer or agency for Solana development? How to decide',
    description:
      'When to hire a Solana freelancer and when an agency or development company is the better choice: scope, risk, cost, speed, continuity and how to combine both.',
    excerpt:
      'Freelancers can be faster and cheaper; agencies bring more roles and continuity. The right choice depends on your scope and risk, not on price alone. A practical comparison.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-10-18',
    dateModified: '2026-10-18',
    tags: ['Guides', 'Development', 'Hiring'],
    faqs: [
      {
        q: 'Is it cheaper to hire a Solana freelancer than an agency?',
        a: 'Per hour, usually yes. Per finished outcome, not always: on larger projects you also need design, frontend, DevOps and project management, which an agency includes and you would otherwise coordinate yourself.',
      },
      {
        q: 'When is a freelancer the better choice?',
        a: 'For a well-scoped task one person can own: a single program or feature, a code review, a prototype, or extra capacity next to your own engineers who can review the work.',
      },
      {
        q: 'When should I hire an agency instead?',
        a: 'When you need several roles at once, a fixed deadline, one accountable contract, and continuity if someone leaves, for example a full dApp with programs, frontend and infrastructure.',
      },
    ],
  },
  {
    slug: 'solana-project-brief-template',
    title: 'How to write a project brief for a Solana development team (free template)',
    description:
      'A one-page brief that gets you accurate quotes from Solana development teams: goals, scope, on-chain and off-chain parts, constraints, budget and timeline, with a copyable template.',
    excerpt:
      'Vague briefs get vague quotes. A one-page structure that lets any Solana team estimate your project properly, and makes their quotes comparable.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-18',
    dateModified: '2026-10-18',
    tags: ['Guides', 'Development', 'Hiring'],
    faqs: [
      {
        q: 'What should a brief for a Solana development project include?',
        a: 'The problem and the outcome you want, who the users are, what must happen on-chain versus off-chain, integrations with other protocols, constraints such as deadlines and audits, a budget range, and what you already have (designs, code, a specification).',
      },
      {
        q: 'Should I share my budget in a project brief?',
        a: 'Yes, a range. It lets teams propose a scope that fits instead of guessing, and it filters out teams that are far outside your budget before anyone spends time on a detailed estimate.',
      },
      {
        q: 'How long should a project brief be?',
        a: 'One to two pages is usually enough to get a first estimate. Detailed specifications come later, ideally in a short paid discovery phase with the team you choose.',
      },
    ],
  },
  {
    slug: 'milestone-payments-web3-service-contracts',
    title: 'Milestone payments and escrow for Web3 service contracts: how to structure them',
    description:
      'How to pay Web3 agencies, developers and auditors safely: milestones with acceptance criteria, deposits, escrow options, payment in stablecoins, and what to do when a milestone is disputed.',
    excerpt:
      'Paying a whole project upfront puts all the risk on you; paying everything at the end puts it on the provider. Milestones split the risk fairly. How to set them up for Web3 work.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-18',
    dateModified: '2026-10-18',
    tags: ['Guides', 'Hiring', 'Payments'],
    faqs: [
      {
        q: 'How should I pay a Web3 development agency?',
        a: 'Split the work into milestones with written acceptance criteria and pay per accepted milestone. A modest deposit for the first milestone is common; paying the full project upfront is not.',
      },
      {
        q: 'What is a milestone escrow?',
        a: 'An arrangement where the client deposits funds for a milestone with a neutral party or smart contract, and the funds are released to the provider when the milestone is accepted, or handled by an agreed dispute process if it is not.',
      },
      {
        q: 'What makes a good acceptance criterion?',
        a: 'Something both sides can check without arguing: a deployed program at a given address passing listed tests, a report delivered at a stated commit, or a feature working on devnet as described in the specification.',
      },
    ],
  },
  {
    slug: 'red-flags-hiring-web3-service-providers',
    title: '15 red flags when hiring a Web3 agency, developer or auditor',
    description:
      'Warning signs to watch for when hiring Web3 service providers: unverifiable portfolios, guaranteed results, upfront payment, key custody, anonymous teams and contract tricks.',
    excerpt:
      'Most bad Web3 hires announce themselves early. Fifteen warning signs, grouped by stage, that are worth walking away from, or at least asking hard questions about.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-18',
    dateModified: '2026-10-18',
    tags: ['Guides', 'Hiring', 'Security'],
    faqs: [
      {
        q: 'What is the biggest red flag when hiring a Web3 developer?',
        a: 'Asking to hold your program upgrade authority, treasury keys or deployment keys. Your team, ideally through a multisig, should control every key that can change or move what you own.',
      },
      {
        q: 'Is an anonymous Web3 team always a red flag?',
        a: 'Not always; some reputable contributors are pseudonymous with long public track records. It is a red flag when a team is anonymous and also has no verifiable history, no references and wants large payments upfront.',
      },
      {
        q: 'How can I check a Web3 provider before hiring?',
        a: 'Verify their work on-chain or in public repositories, speak to past clients, check that the people on the call are the people doing the work, and prefer providers whose identity and portfolio were verified by a third party.',
      },
    ],
  },
  {
    slug: 'how-to-verify-a-web3-agency',
    title: 'How to verify a Web3 agency or development company in 30 minutes',
    description:
      'A practical 30-minute due-diligence routine for Web3 service providers: checking on-chain work, repositories, audit reports, references, company details and the people behind it.',
    excerpt:
      'Logos on a landing page prove nothing. A fast, repeatable routine to check whether a Web3 agency really did the work it shows, using public, verifiable sources.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-18',
    dateModified: '2026-10-18',
    tags: ['Guides', 'Hiring', 'Verification'],
    faqs: [
      {
        q: 'How do I check if a Web3 agency actually built what it claims?',
        a: 'Ask for program addresses, repositories and named contacts at past clients. Check deployments in an explorer, commit history in the repositories, and confirm with the client that the agency did the work.',
      },
      {
        q: 'How can I verify a smart contract auditor?',
        a: 'Read their published reports, confirm the reports appear on the audited project’s own site or repository, and check that the findings are specific and technical rather than generic.',
      },
      {
        q: 'What does "verified" mean on Orivions?',
        a: 'A person at Orivions checked that the provider is a real company, that its portfolio and services hold up, and that its price ranges are specific, before the Verified badge was granted. It lowers risk but does not replace your own checks.',
      },
    ],
  },
  {
    slug: 'solana-smart-contract-audit-cost',
    title: 'How much does a Solana smart contract audit cost? What drives the price',
    description:
      'What a Solana smart contract audit costs, why quotes for the same project differ, and how to get a better audit for the same budget: scope, complexity, timing and fix reviews.',
    excerpt:
      'Two auditors can quote very different prices for the same program, and both can be reasonable. Here is what actually drives the cost of a Solana audit, and how to spend the budget well.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-17',
    dateModified: '2026-12-30',
    tags: ['Guides', 'Security', 'Audits', 'Pricing'],
    faqs: [
      {
        q: 'How much does a smart contract audit cost in 2026?',
        a: 'For Solana programs, about $5,500-10,000 for a small 500-line program, $12,000-21,000 for a 1,500-line staking program and $37,000-64,500 for a 3,000-line DeFi protocol by our calculator method. Large multi-program protocols can pass $90,000. The price follows engineer-days, so code size and complexity matter most.',
      },
      {
        q: 'How much does a Solana smart contract audit cost?',
        a: 'It depends mostly on the size and complexity of the code in scope. Small, single-purpose programs start at around $5,000, while large DeFi protocols with several interacting programs can cost tens of thousands. Ask several verified auditors for a quote against the same frozen commit.',
      },
      {
        q: 'How much does it cost to audit a smart contract?',
        a: 'For a Solana program, about $5,500-10,000 for a simple 500-line program and $37,000-64,500 for a 3,000-line DeFi protocol by our calculator method, with the fix review included. The cost follows engineer-days, so code size, complexity and framework matter more than the chain name.',
      },
      {
        q: 'What is the average Solana audit cost?',
        a: 'There is no single average, because quotes follow the size and complexity of the code. Our calculator method gives about $5,500-10,000 for 500 lines, $12,000-21,000 for 1,500 lines and $37,000-64,500 for 3,000 lines. Use the calculator with your own line count and ask several auditors for a quote against the same frozen commit.',
      },
      {
        q: 'Why do audit quotes for the same project differ so much?',
        a: 'Auditors estimate effort differently: how many engineers, how many days, whether a fix review is included, how much time goes to economic design versus code, and how busy they are. Compare quotes by scope, engineer-days and deliverables, not only by the total.',
      },
      {
        q: 'How can I reduce the cost of an audit?',
        a: 'Freeze the code before the audit starts, cut unnecessary code from scope, write a short specification, ship good tests and fix the obvious issues yourself first. Auditors then spend their time on the hard problems instead of on understanding the code.',
      },
      {
        q: 'How much does a Solana auditor charge per day?',
        a: 'Our calculator uses $1,600 to $2,800 per engineer-day as an indicative range for Solana security engineers. Most quotes are engineer-days multiplied by a day rate, so ask every firm for both numbers and compare them against the same frozen commit and scope.',
      },
      {
        q: 'Is a Solidity audit cheaper than a Solana audit?',
        a: 'The language alone does not set the price. Quotes follow the size and complexity of the code, how many engineers are needed and how busy the auditor is. Solana programs are written in Rust and use an account model, so you need auditors with Solana experience, which narrows the pool. If you ship on both chains, ask for separate quotes.',
      },
      {
        q: 'Is a Solana audit cheaper for Anchor than for native Rust?',
        a: 'Usually, for the same features. Anchor generates much of the account validation that auditors otherwise have to review by hand. Our calculator adds 15% to the review effort for native Rust programs.',
      },
      {
        q: 'What does an audit cost for a small Solana program?',
        a: 'By our calculator method, about $5,500 to $10,000 for a simple 500-line program, with the fix review included. Cost grows with lines of code, complexity, framework and integrations, so use the calculator with your own numbers.',
      },
    ],
  },
  {
    slug: 'anchor-vs-native-rust-solana',
    title: 'Anchor vs native Rust for Solana programs: how to choose',
    description:
      'Anchor or native Rust for your Solana program? The real trade-offs in safety, speed of development, compute usage, tooling and hiring, and when each choice makes sense.',
    excerpt:
      'Most Solana programs are written with Anchor, but not all of them should be. A practical comparison of Anchor and native Rust, and the questions that decide it for your project.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-10-17',
    dateModified: '2026-10-17',
    tags: ['Guides', 'Development', 'Anchor', 'Rust'],
    faqs: [
      {
        q: 'Is Anchor or native Rust better for Solana development?',
        a: 'Neither is better in general. Anchor is the default for most applications because it removes boilerplate and prevents many account-validation mistakes. Native Rust makes sense when compute units, account size or binary size matter more than development speed, for example in high-throughput DeFi primitives.',
      },
      {
        q: 'Is Anchor less secure than native Rust?',
        a: 'No. Anchor makes several common mistakes harder, such as missing owner or discriminator checks. Native programs can be equally secure, but every check must be written by hand, so they depend more on the experience of the team and the quality of the audit.',
      },
      {
        q: 'Can I switch from Anchor to native Rust later?',
        a: 'Yes, but it is a rewrite of the program logic, and the account layout and client code may change. If you expect to need native performance, decide early or isolate the hot paths in a separate program.',
      },
    ],
  },
  {
    slug: 'solana-pre-launch-security-checklist',
    title: 'Solana pre-launch security checklist: 15 checks before mainnet',
    description:
      'A practical checklist for launching a Solana program on mainnet: upgrade authority, multisig, verifiable builds, token authorities, monitoring, incident response and the audit.',
    excerpt:
      'Most incidents at launch are not clever exploits. They are a hot wallet holding the upgrade authority, a missing alert or an untested migration. Fifteen checks to run before you go live.',
    category: 'Guides',
    readingMinutes: 9,
    datePublished: '2026-10-17',
    dateModified: '2026-12-16',
    tags: ['Guides', 'Security', 'Launch'],
    faqs: [
      {
        q: 'What is in a Solana security checklist?',
        a: 'It depends on the stage. While writing an Anchor program, check signers, PDAs, token accounts, CPIs and math. Before the audit, freeze the commit, write a short spec, make the tests run in one command and agree the scope. Before mainnet, run the 15 checks on this page: upgrade authority in a multisig, a verifiable build of the audited commit, token authorities set on purpose, monitoring, a second RPC provider and an incident response plan.',
      },
      {
        q: 'Who should hold the upgrade authority of a Solana program?',
        a: 'A multisig controlled by several people from your team, not a single hot wallet and never the development agency. When the program is stable, many teams make it immutable or put upgrades behind a timelock.',
      },
      {
        q: 'What is a verifiable build on Solana?',
        a: 'A verifiable build lets anyone confirm that the program deployed on-chain was compiled from a specific public commit of your source code. It builds trust with users and lets auditors confirm that the audited code is the code running on mainnet.',
      },
      {
        q: 'Do I still need a bug bounty after an audit?',
        a: 'For anything holding meaningful user funds, yes. An audit covers one commit at one point in time; a bug bounty gives independent researchers a reason to report issues to you instead of exploiting them.',
      },
      {
        q: 'What should I check before deploying a Solana program to mainnet?',
        a: 'That the upgrade authority and admin roles are in a multisig, the deployed code is exactly the audited commit with reviewed fixes, a verifiable build is published, token authorities are set on purpose, and monitoring, a second RPC provider and an incident plan are ready before users arrive.',
      },
      {
        q: 'How do I check that a deployed Solana program matches the audited code?',
        a: 'Build the audited commit and compare it with the program onchain, using solana-verify get-program-hash and solana-verify verify-from-repo. Once a remote verification succeeds, explorers such as Solana Explorer, SolanaFM and Solscan show the program as verified.',
      },
      {
        q: 'Is this the same as a Solana token launch checklist?',
        a: 'No. This checklist covers launching a program on mainnet: authorities, multisig, builds, monitoring and the audit. A token launch also needs metadata, liquidity and legal checks, which our token launch checklist covers.',
      },
    ],
  },
  {
    slug: 'how-to-choose-a-solana-marketing-agency',
    title: 'How to choose a Solana marketing agency without paying for fake growth',
    description:
      'How to evaluate crypto and Solana marketing agencies: what to ask, which metrics matter, KOL campaigns, red flags like guaranteed followers, and how to structure the contract.',
    excerpt:
      'Crypto marketing is full of vanity metrics that look great in a report and do nothing for your product. How to pick a Solana marketing agency that moves the numbers that matter.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-17',
    dateModified: '2026-10-17',
    tags: ['Guides', 'Marketing', 'Hiring'],
    faqs: [
      {
        q: 'How much does a Solana marketing agency cost?',
        a: 'It depends on scope. A single campaign push often starts around $2,000-5,000, while ongoing growth or community management retainers commonly run $3,000-10,000 or more per month. KOL budgets are usually on top of the agency fee.',
      },
      {
        q: 'Are KOL campaigns worth it for Solana projects?',
        a: 'They can be, when the creators genuinely fit your audience, disclose paid promotion and are measured on outcomes such as wallet connects, deposits or retained users rather than impressions alone. Spreading budget across many unvetted accounts rarely works.',
      },
      {
        q: 'What are red flags when hiring a crypto marketing agency?',
        a: 'Guaranteed follower or price outcomes, reports built only on impressions, no named team, unwillingness to share past client results you can verify, and any suggestion of undisclosed paid promotion or bot activity.',
      },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-build-a-solana-dapp',
    title: 'How much does it cost to build a Solana dApp? A breakdown by component',
    description:
      'What a Solana dApp costs to build: on-chain programs, frontend, indexing and infrastructure, audit and maintenance, plus the scope decisions that move the budget most.',
    excerpt:
      'A Solana dApp is not one thing to price. It is programs, a frontend, off-chain infrastructure, an audit and maintenance. A breakdown of where the money goes and how to keep scope under control.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-17',
    dateModified: '2026-12-03',
    tags: ['Guides', 'Development', 'Pricing'],
    faqs: [
      {
        q: 'How much does it cost to build a Solana dApp?',
        a: 'A simple program with a basic interface might start around $3,000-5,500, while a full protocol with several programs, a production frontend and integrations commonly runs $20,000 or more, before the audit. Scope, not the blockchain, is what moves the number.',
      },
      {
        q: 'How long does it take to build a Solana dApp?',
        a: 'A small, well-scoped MVP can take a few weeks. A production protocol with multiple programs, an audit and fixes usually takes several months, and the audit slot itself often has a waiting list.',
      },
      {
        q: 'What costs do teams forget when budgeting a Solana dApp?',
        a: 'The independent audit and fix review, RPC and indexing infrastructure, monitoring, post-launch maintenance, and the time your own team spends on reviews and decisions.',
      },
      {
        q: 'How much does it cost to maintain a Solana dApp?',
        a: 'Plan for 15-25% of the build cost per year as a rule of thumb, which is what our dApp cost calculator uses. It covers dependency upgrades, network changes, new wallets, bug fixes and support after launch. Re-audits of meaningful upgrades come on top.',
      },
      {
        q: 'How much does it cost to build a Solana staking dApp?',
        a: 'By our calculator method, a staking dApp with one standard program, a basic API or indexer and a production frontend is about 34 build days including testing and project management: roughly $12,000-24,000 with a freelancer or $24,000-47,500 with an agency of three, before the audit. The frontend is the largest block, about 43% of the build, ahead of the program at 36%.',
      },
      {
        q: 'Is a freelancer or an agency cheaper for a Solana dApp?',
        a: 'Per day, usually a freelancer: our calculator uses $350-700 per day for a freelancer and $700-1,400 for an agency. An agency brings several people working in parallel, plus design, QA and project management, so it often ships sooner.',
      },
    ],
  },
  {
    slug: 'what-makes-a-solana-development-company-trustworthy',
    title: 'What makes a Solana development company trustworthy? 8 signals you can check',
    description:
      'How to tell if a Solana development company is trustworthy: on-chain programs, public commits, named engineers, client references, code ownership and milestone payments.',
    excerpt:
      'Trust in Web3 services should not rest on logos and follower counts. Eight signals you can verify yourself before you hire a Solana development team.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-10-30',
    dateModified: '2026-10-30',
    tags: ['Guides', 'Development', 'Hiring', 'Verification'],
    faqs: [
      {
        q: 'How do I know if a Solana development company is trustworthy?',
        a: 'Check evidence you can verify yourself: Solana programs on-chain that the team built, a public commit history from the engineers you meet, a registered company with named people, and past clients who confirm delivery when you contact them directly.',
      },
      {
        q: 'Are anonymous Solana developers a red flag?',
        a: 'Not automatically, since many strong engineers work pseudonymously. But anonymity raises the risk when you pay up front or hand over keys. Compensate with milestone payments, a verifiable public track record and an independent audit.',
      },
      {
        q: 'What should be in a contract with a Solana development company?',
        a: 'A defined scope and deliverables, milestone-based payment, transfer of all code and IP to you, a repository in your organisation, upgrade authority held by you, and a plan for testing and an independent audit.',
      },
      {
        q: 'Is a verified provider badge enough to trust a team?',
        a: 'It is a head start, not a guarantee. A badge such as Verified on Orivions means a person checked that the company is real and its portfolio holds up. For a large engagement you should still speak to past clients.',
      },
    ],
  },
  {
    slug: 'how-to-hire-a-solana-development-company',
    title: 'How to hire a Solana development company: 12 questions to ask before you sign',
    description:
      'A practical guide to hiring a Solana development team: what to ask about Rust and Anchor experience, scoping, testing, audits, ownership of code and how to compare quotes.',
    excerpt:
      'Most bad outsourcing outcomes are visible in the first call if you ask the right questions. Here are the twelve we would ask any team before letting them write a Solana program for us.',
    category: 'Guides',
    readingMinutes: 8,
    datePublished: '2026-10-16',
    dateModified: '2026-10-16',
    tags: ['Guides', 'Development', 'Hiring'],
    faqs: [
      {
        q: 'Should I hire a Solana development company or freelancers?',
        a: 'A company is usually the safer choice when you need several roles at once (on-chain Rust, frontend, DevOps), a single accountable contract and continuity if one engineer leaves. Experienced freelancers can be faster and cheaper for a well-scoped, single-person task.',
      },
      {
        q: 'Do I need a separate audit if my development company tests its code?',
        a: 'Yes. Internal testing and an independent audit catch different problems. A team reviewing its own code shares the same assumptions; an external auditor does not. For any program that holds user funds, budget for an independent audit before mainnet.',
      },
      {
        q: 'Who should own the code and the program upgrade authority?',
        a: 'You should. The contract should state that all code and IP transfer to you, the repository should live in your organisation, and the program upgrade authority should be a wallet or multisig you control, not the developer.',
      },
    ],
  },
  {
    slug: 'how-to-choose-a-solana-smart-contract-auditor',
    title: 'How to choose a Solana smart contract auditor: a practical checklist',
    description:
      'What actually matters when picking a Solana auditor: Anchor and native Rust experience, methodology, scope, timelines, red flags in quotes and what a good report looks like.',
    excerpt:
      'When your mainnet date depends on it, "who do you know?" is not a selection process. A checklist for comparing Solana auditors on what actually predicts a useful audit.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-10-16',
    dateModified: '2026-10-16',
    tags: ['Guides', 'Security', 'Audits'],
    faqs: [
      {
        q: 'When should I book a Solana smart contract audit?',
        a: 'Contact auditors as soon as your scope is stable, typically several weeks before you want to launch. Reputable firms are often booked out, and the code should be feature-complete and frozen when the audit starts.',
      },
      {
        q: 'Is one audit enough?',
        a: 'For a small, simple program, one thorough audit plus a fix review is often enough. For complex or high-value protocols, many teams use more than one auditor, add a bug bounty after launch and re-audit significant upgrades.',
      },
      {
        q: 'Does a clean audit report mean my program is secure?',
        a: 'No. An audit reduces risk for the code and commit that were reviewed, within the agreed scope and time. It is not a guarantee, and any change after the audited commit is not covered.',
      },
    ],
  },
  {
    slug: 'solana-program-upgrade-authority-multisig',
    title: 'Solana program upgrade authority: how to secure it with a multisig',
    description:
      'Who should hold a Solana program upgrade authority, how to move it to a multisig, when to add a timelock or make the program immutable, and the mistakes to avoid.',
    excerpt:
      'The upgrade authority can replace your program with any code. It is the most powerful key in a Solana launch and often the least protected. How to secure it, step by step.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-11-05',
    dateModified: '2026-11-05',
    tags: ['Guides', 'Security', 'Launch'],
    faqs: [
      {
        q: 'What is the upgrade authority of a Solana program?',
        a: 'It is the key that is allowed to replace the code of a deployed program. Programs deployed with the upgradeable loader store it in a program data account. Whoever controls it can change what the program does, including its handling of user funds.',
      },
      {
        q: 'How do I check who holds the upgrade authority?',
        a: 'Run solana program show with the program ID, or look the program up in a block explorer. The output lists the upgrade authority address. If it is a normal wallet instead of a multisig, or it is not a key your team controls, fix that before launch.',
      },
      {
        q: 'How do I move the upgrade authority to a multisig?',
        a: 'Create the multisig, copy its vault address and run solana program set-upgrade-authority with the program ID and --new-upgrade-authority set to that address. Then check the result with solana program show and rehearse one upgrade through the multisig on devnet.',
      },
      {
        q: 'Should a Solana program be immutable?',
        a: 'Once the code is stable and audited, making it immutable removes the upgrade risk entirely, but it also removes your ability to fix bugs. Many teams keep a multisig with a timelock first and revoke the authority later. Revoking is irreversible.',
      },
      {
        q: 'Can the development agency keep the upgrade authority?',
        a: 'It should not. Put the handover of the upgrade authority and the repository into the contract and confirm it on-chain at delivery.',
      },
    ],
  },
  {
    slug: 'how-to-choose-a-solana-rpc-provider',
    title: 'How to choose a Solana RPC provider: 10 questions to ask',
    description:
      'How to pick a Solana RPC provider: shared vs dedicated nodes, rate limits, streaming, transaction landing, failover and security, with questions to ask and a way to test.',
    excerpt:
      'Your RPC provider sits between your app and the chain. A slow or flaky one looks like a bug in your product. How to choose one, what to ask and how to test before you commit.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-11-05',
    dateModified: '2026-11-05',
    tags: ['Guides', 'Infrastructure', 'Launch'],
    faqs: [
      {
        q: 'Can I use the public Solana RPC endpoint in production?',
        a: 'No. The public endpoints are rate limited and are meant for development and light use. A production app needs a provider with documented limits, support and an agreement on uptime.',
      },
      {
        q: 'What is the difference between shared and dedicated Solana RPC nodes?',
        a: 'Shared plans split capacity between customers and are cheaper, but a busy neighbour or a traffic spike can slow you down. A dedicated node is reserved for you, costs much more, and gives steady performance and fewer limits on heavy calls.',
      },
      {
        q: 'Do I need more than one RPC provider?',
        a: 'For anything that holds user funds or runs keepers, yes. One provider is a single point of failure. Configure a second one as a fallback and test the switch.',
      },
      {
        q: 'How do I test a Solana RPC provider before committing?',
        a: 'Run your own real workload against it for a week and record median and slow latency, error rate, rate-limit responses and how far its reported slot lags behind a second source. A benchmark of simple calls tells you little about your use case.',
      },
    ],
  },
  {
    slug: 'solana-indexer-vs-rpc-what-to-use',
    title: 'Solana indexer vs RPC: what to use, and when to add an indexer',
    description:
      'When RPC is enough on Solana and when you need an indexer: history, filters and totals, Geyser streaming, decoding, build or buy, and questions to ask a provider.',
    excerpt:
      'RPC answers one question at a time and is not a database. When a Solana app needs an indexer, how it works, whether to build or buy it, and what to ask before you commit.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-10',
    dateModified: '2026-11-10',
    tags: ['Guides', 'Infrastructure', 'Development'],
    faqs: [
      {
        q: 'Do I need an indexer for my Solana app?',
        a: 'Only if you show history, lists, totals or search, or if account scans such as getProgramAccounts become slow or costly. If you read balances and send transactions, an RPC provider is enough.',
      },
      {
        q: 'What is the difference between an RPC node and an indexer on Solana?',
        a: 'An RPC node returns current chain state and sends transactions, one request at a time. An indexer reads and decodes chain data into a database you can filter, sort and aggregate.',
      },
      {
        q: 'What is a Geyser plugin?',
        a: 'A validator plugin interface that streams account, slot and transaction updates to an external system. Providers commonly expose it as a gRPC stream that indexers consume to stay current.',
      },
      {
        q: 'Should I build my own Solana indexer or use a hosted one?',
        a: 'A hosted indexer is the fastest start but ties you to its schema and uptime. Your own gives full control at scale but means running a stream consumer, a database, monitoring and backfills. Many teams mix both.',
      },
    ],
  },
  {
    slug: 'solana-program-monitoring-and-alerts',
    title: 'Solana program monitoring: what to watch and alert on',
    description:
      'What to monitor on a live Solana program: failed transactions, upgrade and authority changes, keeper balances, oracle freshness and RPC lag, plus how to get the data and who should own each alert.',
    excerpt:
      'Monitoring is part of the launch. Five things to watch on a live Solana program, how to get the data, and how to give every alert an owner and a runbook.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-12',
    dateModified: '2026-11-30',
    tags: ['Guides', 'Infrastructure', 'Operations', 'Launch'],
    faqs: [
      {
        q: 'What should I monitor on a Solana program?',
        a: 'Failed transactions per instruction, upgrade and authority changes, balances of your keeper and fee-payer wallets, oracle freshness, and how far your RPC lags behind the chain. Start with these five and add more only when you need them.',
      },
      {
        q: 'How do I get alerts on a Solana program?',
        a: 'Small programs can use RPC WebSocket subscriptions for accounts and logs. Larger setups stream updates through Geyser-based gRPC feeds or read from an indexer, then send alerts to the person who owns each one.',
      },
      {
        q: 'How do I know if someone upgraded my program?',
        a: 'Watch the program data account, which stores the upgrade authority, and the authority accounts your program uses. Alert on any change you did not schedule, and put the upgrade authority behind a multisig.',
      },
      {
        q: 'Should I test my monitoring before mainnet?',
        a: 'Yes. Cause each failure on devnet on purpose and confirm that the alert fires, reaches a named person and comes with a short runbook.',
      },
    ],
  },
  {
    slug: 'dao-legal-structure-wrapper-options',
    title: 'DAO legal structure: wrapper options and how to choose',
    description:
      'Why a DAO may need a legal wrapper and how the common options compare: Wyoming DAO LLC, Marshall Islands DAO LLC, Cayman foundation company and Swiss structures, plus questions to ask a lawyer.',
    excerpt:
      'A DAO that signs contracts or pays people needs someone the law recognises. What a legal wrapper does, the common options, how to choose, and what it does not solve.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-11',
    dateModified: '2026-11-11',
    tags: ['Guides', 'Legal', 'DAO', 'Compliance'],
    faqs: [
      {
        q: 'Does a DAO need a legal entity?',
        a: 'Not to exist on-chain, but a DAO that signs contracts, holds off-chain assets, pays contributors or wants to limit member liability usually needs a legal wrapper. Without one, some jurisdictions may treat it as a general partnership.',
      },
      {
        q: 'What is a DAO legal wrapper?',
        a: 'A legal entity, such as an LLC or foundation, that acts for the DAO in the off-chain world: it signs contracts, holds a bank account and intellectual property, pays people and can limit liability.',
      },
      {
        q: 'What are the common legal structures for a DAO?',
        a: 'Commonly discussed options are a Wyoming DAO LLC, a Marshall Islands DAO LLC, a Cayman Islands foundation company and a Swiss association or foundation. Many projects also pair a foundation with a separate operating company.',
      },
      {
        q: 'Does a legal wrapper solve token and securities questions?',
        a: 'No. Token regulation, tax and anti-money-laundering duties are separate questions that need their own legal advice, whatever structure the DAO uses.',
      },
    ],
  },
  {
    slug: 'how-to-write-an-rfp-for-a-smart-contract-audit',
    title: 'How to write an RFP for a smart contract audit',
    description:
      'How to write an RFP for a smart contract audit: scope and commit, out-of-scope items, materials, dates, deliverables, fix review and the questions to ask every firm.',
    excerpt:
      'Five audit firms, five different quotes? Send them the same brief. What to put in an audit RFP, the questions to ask every firm and how to compare the answers.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-13',
    dateModified: '2026-11-13',
    tags: ['Guides', 'Security', 'Audits', 'Hiring'],
    faqs: [
      {
        q: 'What is an RFP for a smart contract audit?',
        a: 'A short written brief that you send unchanged to every audit firm. It names the code and commit to review, what is out of scope, the materials you provide, your dates and the deliverables, so the quotes can be compared.',
      },
      {
        q: 'What should I include in an audit RFP?',
        a: 'The project and what it controls, repository and commit hash, programs and framework, what is out of scope, specs and tests you will provide, code freeze and launch dates, report format, fix review terms and questions about the reviewing team and price.',
      },
      {
        q: 'How do I compare audit quotes?',
        a: 'Compare engineer-days and day rate, not only the total. Check that each quote covers the same scope, who the named reviewers are, whether fix review is included and when the firm can start.',
      },
      {
        q: 'When should I send the RFP?',
        a: 'Once the code is frozen and the specification exists, and early enough to fit the firms booking time. Good firms are often booked for weeks, so asking only a few weeks before launch narrows your choice.',
      },
    ],
  },
  {
    slug: 'how-to-hire-a-crypto-community-manager',
    title: 'How to hire a crypto community manager: tasks, test and access',
    description:
      'How to hire a crypto community manager: define the tasks, choose in-house, freelancer or agency, run a paid test, limit access to accounts and agree how results are measured.',
    excerpt:
      'A community manager speaks for your project every day and holds moderator rights. How to define the role, test a candidate and keep control of your accounts.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    tags: ['Guides', 'Marketing', 'Community', 'Hiring'],
    faqs: [
      {
        q: 'What does a crypto community manager do?',
        a: 'Answers questions in your channels, moderates and removes scams, runs announcements and calls, collects feedback for the team and escalates incidents. Growth campaigns and paid creators are usually a separate job.',
      },
      {
        q: 'Should I hire in-house, a freelancer or an agency?',
        a: 'Hire in-house when the product changes often and the community is a core channel. Use a freelancer for a defined set of hours, and an agency when you need coverage across time zones or several languages.',
      },
      {
        q: 'What access should a community manager get?',
        a: 'Only moderator and posting roles they need, with their own login and two-factor authentication. Ownership of accounts, servers and domains stays with the project, and no one in this role needs wallet keys.',
      },
      {
        q: 'How do I measure community management?',
        a: 'Track response time, unanswered questions, removed scam messages, returning participants and feedback that reached the team. Member count alone is easy to inflate.',
      },
    ],
  },
  {
    slug: 'how-to-run-a-crypto-kol-campaign',
    title: 'How to run a crypto KOL campaign: brief, contract and tracking',
    description:
      'How to run a crypto KOL campaign: set one measurable goal, choose creators who fit your users, pick a payment model, write the brief and disclosure terms, and track results per creator.',
    excerpt:
      'KOL campaigns can bring real users or a pile of impressions. How to set a goal, choose creators, agree terms and disclosure, and measure what each one delivered.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-11',
    dateModified: '2026-11-11',
    tags: ['Guides', 'Marketing', 'KOL', 'Hiring'],
    faqs: [
      {
        q: 'What is a KOL campaign in crypto?',
        a: 'A campaign where a project pays creators, called key opinion leaders, to post, thread or stream about it to an audience that trusts their picks. Results depend on audience fit, written terms and tracking.',
      },
      {
        q: 'How do I measure a KOL campaign?',
        a: 'Give each creator a unique tracked link or code and count one action you defined in advance, such as wallet connects, sign-ups or first deposits. Compare creators by cost per action, not by impressions.',
      },
      {
        q: 'How should I pay a crypto KOL?',
        a: 'Common models are a flat fee, a payment per verified action, a hybrid of both, or tokens with vesting. Pay in stages and keep the last part until the posts are live and checked.',
      },
      {
        q: 'Do KOLs have to disclose paid posts?',
        a: 'Regulators in several countries, including the US and the UK, expect paid promotion to be clearly labelled. Rules differ by country, so write disclosure into the agreement and check your target markets with a lawyer.',
      },
    ],
  },
  {
    slug: 'how-to-choose-a-web3-lawyer-for-a-token-launch',
    title: 'How to choose a Web3 lawyer for a token launch',
    description:
      'How to choose a crypto lawyer or compliance firm for a Solana token launch: what to cover, questions to ask, jurisdiction, MiCA, fee structure and red flags. Not legal advice.',
    excerpt:
      'Token launches go wrong in legal as often as in code. What a Web3 lawyer should cover, how to choose one for your jurisdiction and the warning signs to watch for.',
    category: 'Guides',
    readingMinutes: 8,
    datePublished: '2026-11-05',
    dateModified: '2026-11-05',
    tags: ['Guides', 'Legal', 'Launch'],
    faqs: [
      {
        q: 'When should I talk to a lawyer about a token launch?',
        a: 'Before the token exists and before you promise anything to buyers, partners or exchanges. Structure, token design and the wording of your marketing all affect how the token is classified, and they are expensive to change after launch.',
      },
      {
        q: 'Does MiCA apply to my Solana token?',
        a: 'It can. MiCA applies across the EU and depends on the type of token, who issues or offers it and where. Some tokens need a published white paper and notification, and some services need a licence. Ask counsel in the member state you target.',
      },
      {
        q: 'Fixed fee or hourly rate for a crypto lawyer?',
        a: 'For a clear piece of work such as a token classification memo, terms of service or a sale agreement, ask for a fixed fee or a capped estimate. For open-ended advice or regulator contact, hourly billing with a monthly cap is common.',
      },
      {
        q: 'Can I use a template instead of a lawyer?',
        a: 'Templates can help for simple documents such as basic terms, but they do not fit a token sale, a licence question or a cross-border structure. Use a lawyer for the parts where a mistake exposes you or your buyers.',
      },
    ],
  },
  {
    slug: 'solana-incident-response-plan',
    title: 'Solana incident response plan: what to write before launch',
    description:
      'How to write an incident response plan for a live Solana program: roles, severity levels, what you can pause, the emergency fix path, contacts, communication and a first-hour checklist.',
    excerpt:
      'Incidents do not wait for a good moment. The seven parts of a short response plan for a live Solana program, and a first-hour checklist you can use as a start.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-20',
    dateModified: '2026-12-04',
    tags: ['Guides', 'Operations', 'Infrastructure', 'Launch'],
    faqs: [
      {
        q: 'What is an incident response plan for a Solana program?',
        a: 'A short written document that says who decides, what you can pause or switch off, whom you contact, what you tell users and how you ship a fix when something goes wrong on a live program. It is written and tested before launch.',
      },
      {
        q: 'What should a Solana incident response plan include?',
        a: 'Named roles with backups, severity levels, the list of containment options and who holds them, the emergency fix and deploy path, a tested contact list, communication templates and an official channel, and a post-incident review.',
      },
      {
        q: 'Should a Solana program have a pause switch?',
        a: 'It depends on the design. A pause lets you contain a problem quickly but is also a trust decision, because someone holds the power to use it. Decide before launch, have it reviewed and tell users who can use it and when.',
      },
      {
        q: 'How do a timelock and a multisig affect incident response?',
        a: 'They slow upgrades on purpose, which protects users from a rogue or compromised key but also delays an urgent fix. Plan an emergency path in advance and make sure the multisig signers can be reached quickly.',
      },
    ],
  },
  {
    slug: 'solana-verifiable-builds-explained',
    title: 'Solana verifiable builds explained: what they prove and how to set one up',
    description:
      'What a Solana verifiable build proves and what it does not, how to set one up with solana-verify and Docker, multisig upgrade authorities, hash mismatches and how to check a program.',
    excerpt:
      'A verifiable build links the program on-chain to one commit of public source code. What it proves, what it does not, and the five steps to set one up.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    tags: ['Guides', 'Security', 'Audits', 'Launch'],
    faqs: [
      {
        q: 'What is a verifiable build on Solana?',
        a: 'A build made in a fixed Docker environment from a specific commit of a public repository, so anyone can rebuild it and get the same hash as the program on-chain. The repository, commit and build arguments are stored on-chain.',
      },
      {
        q: 'Does a verified program mean it is safe?',
        a: 'No. Verification only confirms that the deployed program matches the published source. It says nothing about bugs. Check the audit report for the same commit, and check who holds the upgrade authority.',
      },
      {
        q: 'Why does my local build hash not match the on-chain hash?',
        a: 'Usually a different Rust or Solana toolchain, changed dependencies, a build outside Docker or the wrong commit. Build with solana-verify build from the exact commit you deployed and compare again.',
      },
      {
        q: 'Do I need to verify again after an upgrade?',
        a: 'Yes. An upgrade removes the verified status. Update the on-chain verification data with the new commit, signed by the upgrade authority, and submit a new remote verification job.',
      },
      {
        q: 'Can I verify a program from a private repository?',
        a: 'No. Verification needs public source code, because anyone must be able to rebuild the commit and read what the program does.',
      },
    ],
  },
  {
    slug: 'solana-audit-subsidy-program',
    title: 'Solana audit subsidy programs: how they work and how to apply',
    description:
      'How Solana audit subsidy programs work: who decides, what they usually pay, how cohorts and vouchers work, how to prepare a strong application and how to compare quotes before you apply.',
    excerpt:
      'An audit subsidy can cut the bill, but only on a quote you already have. How the programs work, what reviewers look for, and how to prepare so the subsidy and the audit both land on time.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    tags: ['Guides', 'Audits', 'Security', 'Launch'],
    faqs: [
      {
        q: 'What is a Solana audit subsidy program?',
        a: 'A program that pays part of a security audit for selected Solana projects. In the model used on Solana, participating audit firms fund a pool of discounts, a review board picks projects in cohorts, and approved teams redeem their award against a quote from one of the participating firms.',
      },
      {
        q: 'How much does an audit subsidy cover?',
        a: 'Usually a share of the quote, not the whole audit. Public descriptions of the best-known Solana program mention awards capped at around 30% of the quote, with past awards between about $5,000 and $50,000. Check the current terms before you plan your budget around it.',
      },
      {
        q: 'Who is eligible for a Solana audit subsidy?',
        a: 'Programs are generally open to Solana builders and choose projects by relevance to the ecosystem, team experience, technical readiness and expected impact. A frozen scope, tests and documentation make an application stronger.',
      },
      {
        q: 'Should I get audit quotes before applying?',
        a: 'Yes. The subsidy is applied to a quote, so you need to know your scope, price range and start date anyway. Comparable quotes on the same brief also show reviewers that your project is ready to be audited.',
      },
      {
        q: 'What if my application is not accepted?',
        a: 'Keep your audit date. Reduce cost with a tighter scope, better preparation and comparable quotes, apply to the next cohort if the program runs one, and check whether ecosystem grants you already hold can cover security work.',
      },
    ],
  },
  {
    slug: 'solana-audit-reports',
    title: 'Solana audit reports: where to find them and how to check they match the live program',
    description:
      'Where to find Solana audit reports (project docs, repositories, auditor publications, the on-chain security.txt) and how to check that a report covers the code that is actually deployed.',
    excerpt:
      'An audit report only protects users if it covers the code that runs on mainnet. Where to find Solana audit reports and five checks that tie a report to the live program.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    tags: ['Guides', 'Audits', 'Security'],
    faqs: [
      {
        q: 'Where can I find a Solana audit report?',
        a: 'Start with the project: its docs, website security page or GitHub repository, often in an audits folder. Many audit firms also publish reports on their own site or repository. Some programs list their auditors in an on-chain security.txt that explorers can show.',
      },
      {
        q: 'How do I know an audit report covers the deployed program?',
        a: 'Find the commit the report reviewed, then check that the program on mainnet was built from that commit or a later one covered by a fix review. A verifiable build makes this checkable by anyone.',
      },
      {
        q: 'Does an audit report mean a Solana program is safe?',
        a: 'No. It means one team reviewed one commit for a limited time. Check which findings were fixed, whether a fix review was done, and who can upgrade the program today.',
      },
      {
        q: 'What if a project has no public audit report?',
        a: 'Ask the team for the report and the audited commit. If they cannot share either, treat the program as unaudited and size your exposure accordingly.',
      },
    ],
  },
  {
    slug: 'solana-oracle-risks',
    title: 'Solana oracle risks: eight checks for protocol teams',
    description:
      'Solana oracle risks for protocol teams: stale prices, wrong feed IDs, fake accounts, confidence intervals, exponents, thin sources, update choice and outages.',
    excerpt:
      'Most oracle bugs come from a program trusting a price it should have rejected. Eight checks to run before mainnet, with a Pyth example and what to tell your auditor.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-11-30',
    dateModified: '2026-11-30',
    tags: ['Guides', 'Security', 'Audits', 'DeFi', 'Launch'],
    faqs: [
      {
        q: 'What is an oracle on Solana?',
        a: 'A service that brings off-chain data, usually asset prices, on-chain. The oracle network writes signed prices into accounts, and a Solana program reads those accounts and decides whether to trust them.',
      },
      {
        q: 'What is a stale price and how do I prevent it?',
        a: 'A price that was correct some time ago but not now. Set a maximum age that fits your product and reject older updates on every read. With Pyth, get_price_no_older_than takes that age and the expected feed ID.',
      },
      {
        q: 'How should a protocol use the Pyth confidence interval?',
        a: 'Pyth documents the lower bound as protection against a price pushed down and the upper bound against a price pushed up, and suggests pausing new activity when confidence divided by price passes a threshold you choose.',
      },
      {
        q: 'Can I use an AMM pool price as an oracle?',
        a: 'Not for lending, liquidations or anything that moves funds on the price. A single pool spot price can be moved inside one transaction. Use a feed that aggregates many sources.',
      },
      {
        q: 'What should happen when the oracle stops updating?',
        a: 'Decide before launch. Usually new borrowing, trading or liquidations that need a fresh price stop, while actions that reduce risk, such as repaying debt, keep working. Write it into the incident plan.',
      },
    ],
  },
  {
    slug: 'how-to-set-up-a-bug-bounty-for-a-solana-program',
    title: 'How to set up a bug bounty for a Solana program: eight steps',
    description:
      'How to set up a bug bounty for a Solana program: scope, severity levels, rewards, rules, safe harbor, security.txt, triage, payment and disclosure.',
    excerpt:
      'A bounty page that only says we pay for bugs does not work. Eight steps to define scope, severity, rewards, rules and a contact path, and to plan the fix before the first report.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-12-04',
    dateModified: '2026-12-04',
    tags: ['Guides', 'Security', 'Bug bounty', 'Launch'],
    faqs: [
      {
        q: 'How do I set up a bug bounty for a Solana program?',
        a: 'Fix the scope (program addresses and the matching commit), define severity levels, set rewards that grow with the value at risk, write the testing and reporting rules and a safe harbor, publish a contact path such as a security.txt, and name who triages and pays. Launch it after the audit and fix review.',
      },
      {
        q: 'What is a security.txt on Solana?',
        a: 'A small block of contact data embedded in a program binary, usually with the solana-security-txt crate. It can hold a contact, a policy link, the source code location and the auditors, and explorers show it on the program page when it is present.',
      },
      {
        q: 'Where should researchers test a bug in a Solana program?',
        a: 'On a local validator with cloned accounts or on devnet, not on mainnet. Say so in the rules and ask for steps to reproduce, ideally a test, so your team can verify the bug quickly.',
      },
      {
        q: 'Who should receive bug bounty reports?',
        a: 'A named person with a backup, reached through a monitored address that is published in the policy and the security.txt. State a response target and keep to it.',
      },
      {
        q: 'What happens after a valid report?',
        a: 'Reproduce the bug, patch it, have the patch reviewed, deploy it through your upgrade process, pay the researcher and publish a short note on the agreed date. Plan the emergency fix path in your incident response plan before the first report.',
      },
    ],
  },
  {
    slug: 'web3-service-agreement-clauses',
    title: 'Web3 service agreement clauses: 12 things to check before you sign',
    description:
      'The clauses that matter in a contract with a Web3 auditor, developer or agency: scope, IP, keys, warranty, liability, confidentiality, termination and disputes.',
    excerpt:
      'Twelve clauses to check before you sign with a Web3 auditor, developer or agency: scope, payment, ownership, keys, security, warranty, liability and exit. A checklist for your lawyer, not legal advice.',
    category: 'Guides',
    readingMinutes: 7,
    datePublished: '2026-12-04',
    dateModified: '2026-12-04',
    tags: ['Guides', 'Contracts', 'Hiring'],
    faqs: [
      {
        q: 'Do I need a written contract for a small job?',
        a: 'Yes. A short agreement with scope, price, acceptance, ownership and who holds the keys is enough for a small job, and it protects both sides.',
      },
      {
        q: 'Who should own the code in a Web3 service contract?',
        a: 'You should, once you have paid for it. Exceptions such as open-source libraries and the provider\'s own tools should be listed in the contract with the licence that applies.',
      },
      {
        q: 'Is an audit report a guarantee that the program is safe?',
        a: 'No. It is a review of one commit by one team in a limited time. Code changed after the audit is unaudited, so freeze the commit and agree who handles the fix review.',
      },
      {
        q: 'Can the provider keep the upgrade authority until I pay in full?',
        a: 'It is better not to. Hand the authority to a wallet or multisig you control and tie the final payment to acceptance instead.',
      },
      {
        q: 'Is Orivions a party to the agreement?',
        a: 'No. Orivions helps teams find and compare providers. You agree scope, price and terms directly with the provider you choose, and this guide is general information, not legal advice.',
      },
    ],
  },
  {
    slug: 'how-to-plan-a-solana-mainnet-launch-timeline',
    title: 'How to plan a Solana mainnet launch timeline, working backwards',
    description:
      'How to plan a Solana mainnet launch timeline: put the audit on the critical path, count back from launch day, run legal, infrastructure and community work in parallel.',
    excerpt:
      'Start from the launch date and count back. The audit and its queue set the earliest realistic day, and everything else fits around them. A ten-week example and a go or no-go list.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    tags: ['Guides', 'Launch', 'Audits', 'Planning'],
    faqs: [
      {
        q: 'How far in advance should I plan a Solana mainnet launch?',
        a: 'Start at least as early as your audit needs. From the first auditor call to the final report most teams should plan six to twelve weeks, and keep at least one more week of buffer before launch day.',
      },
      {
        q: 'What is on the critical path of a mainnet launch?',
        a: 'Usually the audit chain: booking an auditor, waiting for the start date, the review, your fixes and the fix review. Each step waits for the one before it, so a delay moves the launch.',
      },
      {
        q: 'Can I change code after the audit and keep the launch date?',
        a: 'Changed code is unaudited code. A small fix can often be added to the fix review if you agree it with the auditor. A new feature should wait for a later release or move the date.',
      },
      {
        q: 'What can run in parallel with the audit?',
        a: 'Legal review, RPC and indexing setup, monitoring and alerts, the incident response plan, the deployment rehearsal on devnet and community work. Finish anything that can change the code before the code freeze.',
      },
      {
        q: 'Should the bug bounty start on launch day?',
        a: 'Have the contact path ready on launch day and open the bounty once the audit fixes are deployed and someone is assigned to answer reports.',
      },
    ],
  },
  {
    slug: 'in-house-solana-team-or-outsourcing',
    title: 'In-house Solana team or outsourcing? How to decide',
    description:
      'In-house Solana team or outsourcing: when each fits, the hybrid most teams use, five questions to decide, and what to keep control of whoever writes the program.',
    excerpt:
      'Build a team when the program is your product and will change for years. Outsource a defined build with a deadline. A comparison table, five deciding questions and what to own either way.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-09',
    dateModified: '2026-12-09',
    tags: ['Guides', 'Development', 'Hiring', 'Team'],
    faqs: [
      {
        q: 'Should a Solana startup hire developers or outsource?',
        a: 'Hire when the program is your core product and will change for years. Outsource when the scope is defined, the deadline is fixed and nobody on the team has shipped a Solana program. Many teams keep one or two engineers in-house and outsource a defined part.',
      },
      {
        q: 'Can I outsource Solana development without a technical founder?',
        a: 'It is possible but risky. Without someone who can read the code and judge the tests, you cannot tell progress from activity. Add an independent reviewer or a technical advisor, and tie payments to accepted milestones.',
      },
      {
        q: 'Who should own the code and the upgrade authority?',
        a: 'You should. The repository belongs in your organisation, the contract should assign the code to you, and the program upgrade authority should sit in a wallet or multisig you control.',
      },
      {
        q: 'Do I still need an audit if my own team wrote the program?',
        a: 'Yes. A team shares its own assumptions, so an independent review catches problems it misses. This applies equally to an in-house and an outsourced team.',
      },
      {
        q: 'What is the safest way to start with an outside team?',
        a: 'Begin with a small, paid and well-defined task, such as one feature or a code review. It shows how the team communicates and tests before you rely on it for the whole program.',
      },
    ],
  },
  {
    slug: 'use-of-proceeds-audits-raise-announcement',
    title: "Writing 'use of proceeds: audits' in a raise announcement: what a realistic audit budget line looks like",
    description:
      'What an audit budget line in a raise announcement should cover on Solana: realistic ranges, example wording, and how to state timing without promising a date.',
    excerpt:
      'A 1,500-line staking program: $17,500-31,000 for the launch audit and one later review, by our calculator. The four budget parts, three example sentences and what readers want to see.',
    category: 'Guides',
    readingMinutes: 5,
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    tags: ['Guides', 'Audit', 'Budget', 'Fundraising'],
    faqs: [
      {
        q: 'How much of a raise should a Solana team set aside for audits?',
        a: 'Work it out from the code, not from a share of the round. By our calculator, the launch audit plus one later review is about $11,000-20,000 for a 500-line vesting program, $17,500-31,000 for a 1,500-line staking program and $42,500-74,500 for a 3,000-line lending protocol with two programs. Bug bounty and monitoring come on top.',
      },
      {
        q: 'Should we name the audit firm in the announcement?',
        a: 'Only if the contract is signed and the firm agrees to be named. Until then, say that you are scoping or booking the audit.',
      },
      {
        q: 'Can we announce the date the audit will be finished?',
        a: 'It is safer not to. Announce when you expect the review to start and what it depends on, such as a code freeze. Findings and fixes can move the end date.',
      },
      {
        q: 'Do we need to publish the audit report?',
        a: 'No rule here makes it mandatory, but investors and users will usually ask. Agree publication with the auditor before signing, and say in the announcement what you plan to publish.',
      },
    ],
  },
  {
    slug: 'raise-closed-first-30-days-solana',
    title: 'Your raise closed: treasury multisig, signers, spending policy, audit and legal in the first 30 days',
    description:
      'A day-by-day plan for Solana teams after a raise: multisig and signers, spending policy, upgrade authority, audit scope and budget, legal questions and investor updates.',
    excerpt:
      'Secure the money before you spend it. A 30-day plan in four blocks: treasury and signers, spending rules and program keys, audit scope and budget, then legal questions and investor updates.',
    category: 'Guides',
    readingMinutes: 6,
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    tags: ['Guides', 'Security', 'Legal', 'Launch'],
    faqs: [
      {
        q: 'How many signers should a treasury multisig have?',
        a: 'Three of five is a common starting point, and two of three works for a very small team. What matters is that the signers are different people on different devices and that losing one key does not lock the funds.',
      },
      {
        q: 'Should the treasury and the program upgrade authority use the same multisig?',
        a: 'They can use the same tool, but treat them as separate decisions. Separate vaults let you require more signatures, or different signers, for a program upgrade than for a monthly payment.',
      },
      {
        q: 'When should we contact an auditor after a raise?',
        a: 'As soon as you can describe the scope, even if the code is not finished. Start dates depend on the auditor queue, and fixes and the fix review come after the review itself.',
      },
      {
        q: 'Do launchpad rules replace our own spending policy?',
        a: 'No. A platform may cap monthly spending or require proposals for large payments, but it does not decide who in your team approves a payment, how it is recorded or how keys are stored.',
      },
    ],
  },
  {
    slug: 'why-we-are-building-orivions',
    title: "Why we're building Orivions, and why the Solana services market is broken",
    description:
      "Thousands of funded Solana teams, thousands of service companies, yet the main way they find each other is asking strangers on Discord. Here's the problem we're solving and how.",
    excerpt:
      "Thousands of funded teams, thousands of service companies, yet the main way they find each other is asking strangers on Discord. Here's the problem we're solving, how, and what we'll share along the way.",
    category: 'Building in public',
    readingMinutes: 5,
    datePublished: '2026-10-10',
    dateModified: '2026-10-22',
    tags: ['Building in public', 'Announcement'],
  },
];

/** Newest first. */
export function sortedPosts(): Post[] {
  return [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

/** Up to `limit` other posts, ranked by shared tags (ignoring the generic "Guides"), then by recency. */
export function relatedPosts(slug: string, limit = 3): Post[] {
  const post = getPost(slug);
  const tags = new Set(post.tags.filter((t) => t !== 'Guides'));
  return sortedPosts()
    .filter((p) => p.slug !== slug)
    .map((p) => ({ p, score: p.tags.filter((t) => tags.has(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

/** Per-post social card, rendered by app/og/route.tsx. */
export function ogImageUrl(title: string, label = 'Orivions Blog'): string {
  return `${SITE_URL}/og?title=${encodeURIComponent(title)}&label=${encodeURIComponent(label)}`;
}

export function getPost(slug: string): Post {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

export function postUrl(slug: string): string {
  return `${SITE_URL}/blog/${slug}`;
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
