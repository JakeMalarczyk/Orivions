// Extra content for the per-term pages at /solana-glossary/<id>. The short
// definition stays in lib/glossary.ts; this adds why the term matters to a team
// that builds or hires on Solana, what to check, and related terms (by id).

export interface GlossaryDetail {
  why: string;
  check: string[];
  related: string[];
}

export const GLOSSARY_DETAILS: Record<string, GlossaryDetail> = {
  account: {
    why: 'Almost every Solana security bug is about accounts: a program accepting an account it should have rejected. When you hire developers or auditors, how they validate account owners, signers and types tells you more about their quality than their portfolio.',
    check: [
      'Ask how every instruction validates the owner, signer and type of each account it receives.',
      'Ask whether account sizes and rent were planned for growth, since resizing accounts later is awkward.',
    ],
    related: ['program', 'pda', 'rent', 'discriminator', 'owner-check', 'reinitialization-attack'],
  },
  anchor: {
    why: 'Most Solana teams and auditors work in Anchor, so it is the default when hiring. It removes boilerplate and prevents many account validation mistakes, but its constraints still have to be written correctly, and auditors review them closely.',
    check: [
      'Ask which Anchor version the team uses and how they handle upgrades between versions.',
      'Ask whether they have also shipped native Rust for compute-heavy parts.',
    ],
    related: ['native-rust', 'idl', 'discriminator', 'program'],
  },
  audit: {
    why: 'An audit is the main independent check before users deposit funds, and partners, exchanges and investors often ask for the report. Its value depends on the scope, the auditors’ Solana experience, and whether findings are fixed and re-checked.',
    check: [
      'Ask for the exact scope and commit, the number of engineer-days, and whether a fix review is included.',
      'Ask for previous public reports on Solana programs similar to yours.',
    ],
    related: ['bug-bounty', 'verifiable-build', 'upgrade-authority', 'multisig'],
  },
  'bug-bounty': {
    why: 'A bounty keeps working after launch, when the audit is over and the code keeps changing. Rewards must be high enough that reporting a critical bug is clearly more attractive than exploiting it.',
    check: [
      'Define the scope, severity levels, reward ranges and safe harbor before announcing it.',
      'Launch it after the audit, not instead of it.',
    ],
    related: ['audit', 'upgrade-authority', 'multisig', 'security-txt'],
  },
  'compute-units': {
    why: 'Programs that use too many compute units hit limits in complex transactions, cost users more in priority fees and compose badly with other protocols. Compute efficiency is a common reason teams write hot paths in native Rust.',
    check: [
      'Ask developers to report compute usage per instruction in their tests.',
      'Ask how they would handle a transaction that runs over its compute budget.',
    ],
    related: ['priority-fee', 'native-rust', 'cpi'],
  },
  cpi: {
    why: 'Composability on Solana runs through CPIs, and so do many exploits: calling an unchecked program ID, or passing signer privileges further than intended. Auditors spend a large share of their time on CPI paths.',
    check: [
      'Ask how program IDs passed into CPIs are verified.',
      'Ask how PDA signer seeds are scoped so they cannot be reused elsewhere.',
    ],
    related: ['program', 'pda', 'compute-units', 'account', 'arbitrary-cpi', 'reentrancy'],
  },
  discriminator: {
    why: 'Without a type check, an attacker can pass an account of one type where another is expected, a bug known as type cosplay. Anchor handles this by default; native programs must implement it themselves.',
    check: [
      'In native Rust code, ask how account types are told apart.',
      'Ask how discriminators are handled when account layouts change in an upgrade.',
    ],
    related: ['account', 'anchor', 'native-rust'],
  },
  escrow: {
    why: 'Escrow lowers the risk for both sides of a service engagement: the client knows money is only released for accepted work, and the provider knows the money exists. The terms matter as much as the mechanism, in particular acceptance criteria and dispute handling.',
    check: [
      'Write down what “accepted” means for each deliverable.',
      'Agree on who resolves a dispute and how long it may take.',
    ],
    related: ['milestone-payment', 'success-fee', 'multisig'],
  },
  'freeze-authority': {
    why: 'Many wallets, launchpads and buyers treat an active freeze authority as a red flag, because its holder can stop any account from moving the token. Keep it only for a clear compliance reason, and say so publicly.',
    check: [
      'Confirm the freeze authority status on an explorer before launch.',
      'If you keep it, hold it in a multisig rather than a single wallet.',
    ],
    related: ['mint-authority', 'spl-token', 'token-2022', 'multisig'],
  },
  idl: {
    why: 'The IDL is what frontends, indexers, explorers and integrators use to talk to your program. An accurate, published IDL makes integrations faster and lets explorers decode your transactions.',
    check: ['Ask whether the IDL is published on-chain or in the repository, and kept in sync with every deployment.'],
    related: ['anchor', 'program', 'indexer'],
  },
  indexer: {
    why: 'Solana RPC is not built for history queries or aggregates, so most production dApps need an indexer for dashboards, activity feeds and analytics. Teams choose between hosted indexing services and running their own.',
    check: [
      'Ask how the indexer handles missed slots and backfills.',
      'Ask what the app shows users when the indexer lags behind the chain.',
    ],
    related: ['rpc', 'idl', 'account'],
  },
  kol: {
    why: 'KOL campaigns can move attention quickly, but quality varies widely: fake followers, undisclosed paid posts and audiences outside your market are common. Good agencies show verifiable past results and disclose paid promotion.',
    check: [
      'Ask for past campaign results backed by on-chain or analytics data, not just impressions.',
      'Make sure paid posts are disclosed as paid.',
    ],
    related: ['milestone-payment', 'success-fee', 'verified-provider'],
  },
  lamport: {
    why: 'Programs and transactions work in lamports, not SOL, so fees, rent and balances in code are integers of lamports. Mixing up the two units is a classic source of bugs in client code.',
    check: ['Make sure client code converts between SOL and lamports in one place only.'],
    related: ['rent', 'priority-fee', 'account'],
  },
  'milestone-payment': {
    why: 'Milestones tie payment to progress and limit what either side can lose if an engagement goes wrong. They work best with specific deliverables and written acceptance criteria.',
    check: [
      'Tie each milestone to something you can verify, such as a deployed program or a delivered report.',
      'Keep the first milestone small, so both sides can build trust.',
    ],
    related: ['escrow', 'success-fee', 'verified-provider'],
  },
  'mint-authority': {
    why: 'As long as a mint authority exists, someone can create more tokens and dilute holders. Revoking it, or explaining who holds it and why, is one of the first things buyers and listing partners check.',
    check: [
      'Revoke it after the final mint if the supply is meant to be fixed.',
      'If inflation is planned, put it behind a multisig or program logic.',
    ],
    related: ['freeze-authority', 'spl-token', 'token-2022', 'multisig', 'bonding-curve', 'token-vesting'],
  },
  multisig: {
    why: 'A single private key controlling upgrades or treasury funds is a single point of failure. A multisig spreads that control across people and devices, which is why auditors and investors look for one.',
    check: [
      'Ask who the signers are, what the threshold is, and whether keys sit on separate hardware wallets.',
      'Ask how signers are replaced if someone leaves the team.',
    ],
    related: ['upgrade-authority', 'mint-authority', 'freeze-authority'],
  },
  'native-rust': {
    why: 'Native Rust gives full control over compute and account layout, which matters for high-throughput or compute-heavy protocols. It also means more hand-written validation code, so audits usually take longer per line.',
    check: [
      'Ask why native was chosen over Anchor and what it buys your project.',
      'Expect a higher audit estimate for the same functionality.',
    ],
    related: ['anchor', 'compute-units', 'discriminator'],
  },
  pda: {
    why: 'PDAs are how Solana programs own state and assets without private keys. A poor seed design can let users collide with each other’s accounts, or let an attacker substitute an account they control.',
    check: [
      'Ask how seeds are chosen and whether the canonical bump is stored and checked.',
      'Ask how PDAs are validated in every instruction that uses them.',
    ],
    related: ['account', 'cpi', 'program', 'reinitialization-attack', 'canonical-bump'],
  },
  'priority-fee': {
    why: 'During congestion, transactions without a sensible priority fee can fail or stall, which users experience as a broken app. Good frontends estimate fees dynamically instead of hard-coding them.',
    check: ['Ask how the frontend sets priority fees and compute unit limits.'],
    related: ['compute-units', 'rpc', 'lamport', 'jito-bundle'],
  },
  program: {
    why: 'Because Solana programs are stateless, a program’s security depends on how it validates the accounts passed to it. That is the main thing auditors check.',
    check: [
      'Ask who holds the upgrade authority.',
      'Ask whether a verifiable build is published for the mainnet deployment.',
    ],
    related: ['account', 'upgrade-authority', 'verifiable-build', 'anchor'],
  },
  rent: {
    why: 'Rent-exempt deposits are a real cost for apps that create many accounts, for example one per user or per order. Closing unused accounts returns the deposit; leaving them open locks SOL indefinitely.',
    check: [
      'Ask who pays for account creation: the user or the protocol.',
      'Ask whether accounts can be closed to reclaim rent.',
    ],
    related: ['account', 'lamport'],
  },
  rpc: {
    why: 'RPC quality directly affects how fast and reliable your app feels. Public endpoints are rate-limited and not meant for production traffic.',
    check: [
      'Ask which RPC provider the team uses and what the fallback is.',
      'Ask how RPC errors are monitored in production.',
    ],
    related: ['indexer', 'priority-fee'],
  },
  'spl-token': {
    why: 'The choice between the original Token Program and Token-2022 decides which wallets, exchanges and DeFi protocols support your token on day one.',
    check: ['Confirm that your target exchanges and protocols support the token program and extensions you choose.'],
    related: ['token-2022', 'mint-authority', 'freeze-authority', 'associated-token-account'],
  },
  'token-2022': {
    why: 'Extensions add features without custom programs, but each one changes how integrators must handle your token, and not every extension is supported everywhere. Transfer hooks in particular run code on every transfer, and that code needs an audit.',
    check: [
      'List the extensions you need and confirm support with your key integrations.',
      'Audit transfer hook programs like any other program.',
    ],
    related: ['spl-token', 'transfer-hook', 'mint-authority', 'freeze-authority'],
  },
  'success-fee': {
    why: 'A success fee aligns a marketplace with completed work rather than with signups or listings. For clients it means there is no fee to search for or contact providers.',
    check: ['Agree on what counts as a completed engagement before the work starts.'],
    related: ['milestone-payment', 'escrow', 'verified-provider'],
  },
  'upgrade-authority': {
    why: 'Whoever holds the upgrade authority can change the program’s code, and with it what happens to user funds. It is one of the first things auditors, integrators and careful users check.',
    check: [
      'Confirm the authority on an explorer and check that it is a multisig.',
      'Decide and publish your upgrade policy before launch.',
    ],
    related: ['multisig', 'program', 'verifiable-build'],
  },
  'verifiable-build': {
    why: 'Without a verifiable build, users and auditors cannot be sure the audited source is what is actually deployed. Explorers can show a verified badge when the build matches.',
    check: ['Ask for a verifiable build of every mainnet deployment and the commit it maps to.'],
    related: ['program', 'audit', 'upgrade-authority'],
  },
  'verified-provider': {
    why: 'Verification filters out anonymous or unproven providers before you spend time on calls. It is a starting point for your own due diligence, not a guarantee of the work.',
    check: ['Still ask for references and recent work in your exact category.'],
    related: ['success-fee', 'milestone-payment', 'escrow'],
  },
  'address-lookup-table': {
    why: 'A transaction has a size limit, and every account address costs 32 bytes. Lookup tables are how programs with many accounts, such as swaps across several pools, stay within it. If your team builds that kind of instruction, they need to know how to create, extend and use tables.',
    check: [
      'Ask whether the program needs lookup tables and who creates and maintains them.',
      'Ask how the client falls back when a table is missing or not yet active.',
    ],
    related: ['versioned-transaction', 'program', 'account', 'cpi'],
  },
  'versioned-transaction': {
    why: 'Versioned transactions are the only way to use address lookup tables, so any app with large transactions depends on them. Wallets, RPC providers and indexers have to handle the format, and some older tooling does not.',
    check: [
      'Ask which transaction version the app sends and whether every wallet and RPC provider you rely on supports it.',
      'Ask how the indexer reads version 0 transactions.',
    ],
    related: ['address-lookup-table', 'rpc', 'indexer', 'compute-units'],
  },
  'durable-nonce': {
    why: 'A normal transaction expires if it is not included within about a minute or two. A durable nonce removes that limit, which suits offline signing, custody workflows and multisig approvals that take time. The trade-off is that whoever holds the signed transaction can submit it whenever they like until it is used.',
    check: [
      'Ask who controls the nonce account authority and how signed transactions are stored.',
      'Ask how the team prevents a signed nonce transaction from being replayed or held back.',
    ],
    related: ['multisig', 'account', 'program', 'rpc'],
  },
  'bonding-curve': {
    why: 'A bonding curve is common in token launches, so the quality of its code decides whether buyers get a fair price. The curve formula, rounding, fees and what happens at the end of the curve are all places where bugs and abuse show up.',
    check: [
      'Ask for the curve formula in writing and for test cases at the edges, such as the first and last purchase.',
      'Ask who can change parameters or withdraw the reserve, and under which conditions.',
    ],
    related: ['spl-token', 'token-2022', 'mint-authority', 'upgrade-authority'],
  },
  'jito-bundle': {
    why: 'Bundles are how some teams and traders make several transactions land together or not at all. They matter if your protocol depends on ordering, for example liquidations or arbitrage, and they involve paying a tip to validators.',
    check: [
      'Ask whether the protocol or its keepers rely on bundles, and what happens when a bundle does not land.',
      'Ask how tips are budgeted and who pays them.',
    ],
    related: ['priority-fee', 'compute-units', 'rpc', 'program', 'mev'],
  },
  'commitment-level': {
    why: 'Reading or acting on data that is not yet final is a common source of wrong balances and double actions. The right level depends on the action: a fast UI preview can use a lower level, a payout or a withdrawal should wait for a higher one.',
    check: [
      'Ask which commitment level the app uses for reads and for sending, and why.',
      'Ask how the backend reacts when a transaction seen at a lower level is later dropped.',
    ],
    related: ['rpc', 'indexer', 'geyser-plugin', 'priority-fee', 'slot'],
  },
  'compressed-nft': {
    why: 'Compression makes very large mints affordable, for example for loyalty items or game assets. The trade-off is that the data is not in ordinary accounts, so wallets, marketplaces and your own app depend on indexers to show and transfer it.',
    check: [
      'Ask which indexer or API the app uses to read compressed assets, and what happens if it is unavailable.',
      'Ask who controls the tree and whether the tree authority can be changed.',
    ],
    related: ['indexer', 'account', 'spl-token', 'merkle-distributor'],
  },
  'geyser-plugin': {
    why: 'A Geyser stream delivers chain data with lower delay than polling RPC, which matters for trading tools, alerts and live dashboards. It also means you depend on a validator or a provider that runs the plugin.',
    check: [
      'Ask whether the stream is self-hosted or from a provider, and what the reconnect and backfill plan is.',
      'Ask which commitment level the consumer reads, and how it handles rolled-back slots.',
    ],
    related: ['indexer', 'rpc', 'commitment-level', 'account'],
  },
  'merkle-distributor': {
    why: 'Airdrops and reward programs with many recipients are cheaper and simpler when recipients claim themselves. The contract holds the funds, so the allocation list, the claim logic and the admin rights all need review.',
    check: [
      'Ask how the Merkle root is produced and who can change it after launch.',
      'Ask how the program records claims, so one allocation cannot be claimed twice.',
      'Ask what happens to unclaimed tokens and who can withdraw them.',
    ],
    related: ['spl-token', 'compressed-nft', 'upgrade-authority', 'audit', 'sybil-attack', 'airdrop'],
  },
  timelock: {
    why: 'A timelock limits what a compromised or careless admin key can do, because every sensitive change becomes visible before it takes effect. Users and partners treat it as a sign of mature operations.',
    check: [
      'Ask which actions go through the timelock and how long the delay is.',
      'Ask who can cancel a queued change, and whether the timelock itself can be bypassed or upgraded.',
    ],
    related: ['upgrade-authority', 'multisig', 'program', 'audit'],
  },
  oracle: {
    why: 'Lending, perps, vaults and stablecoins act on prices they cannot see themselves. A wrong price read by the program can trigger bad liquidations or let someone borrow against inflated collateral in a single transaction.',
    check: [
      'Ask which feeds the program reads, the maximum price age it accepts and how it uses the confidence interval.',
      'Ask what stops and what keeps working when the feed is stale, and who can change the oracle settings.',
    ],
    related: ['account', 'audit', 'timelock', 'multisig'],
  },
  'associated-token-account': {
    why: 'Almost every token transfer goes to an associated token account, so programs that accept token accounts have to check them. A token account that is not the expected one, or belongs to another mint, is a classic way to redirect funds.',
    check: [
      'Ask how each instruction checks the mint, owner and token program of every token account it receives.',
      'Ask whether the code handles both the Token program and Token-2022 where it accepts any mint.',
    ],
    related: ['spl-token', 'token-2022', 'pda', 'rent'],
  },
  'recent-blockhash': {
    why: 'Expired blockhashes are a common reason transactions fail under load or in slow signing flows such as multisigs and hardware wallets. How a team retries with a new blockhash also decides whether users risk sending the same action twice.',
    check: [
      'Ask how the client fetches the blockhash and with which commitment level.',
      'Ask how retries work and how the app confirms that an earlier attempt did not land.',
    ],
    related: ['durable-nonce', 'commitment-level', 'priority-fee', 'versioned-transaction', 'slot'],
  },
  'audit-scope': {
    why: 'Price, timeline and the value of the report all follow from the scope. Teams often learn too late that the admin instructions, an off-chain keeper or a later commit were never reviewed.',
    check: [
      'Ask the auditor to confirm the repository, commit and every program in writing before the start.',
      'List what is out of scope and decide whether it needs its own review.',
    ],
    related: ['audit', 'fix-review', 'verifiable-build', 'bug-bounty', 'threat-model'],
  },
  'fix-review': {
    why: 'Fixes are new code written under time pressure, and some of them introduce new bugs. Without a fix review the report shows problems found, not problems solved, and partners reading it will notice.',
    check: [
      'Ask whether the fix review is included in the quote and how long it takes.',
      'Ask the auditor to name the fix commit in the final report, and deploy exactly that commit.',
    ],
    related: ['audit', 'audit-scope', 'verifiable-build', 'upgrade-authority', 'finding-severity'],
  },
  'signer-check': {
    why: 'A missing signer check is one of the oldest and most costly Solana bugs: an instruction that moves funds or changes settings but never confirms that the authority approved it. Auditors check every instruction for it first.',
    check: [
      'Ask which account is the authority in each instruction and where the code requires its signature.',
      'Ask whether admin and withdraw instructions are tested with a transaction that is not signed by the authority.',
    ],
    related: ['account', 'anchor', 'multisig', 'audit', 'owner-check'],
  },
  'arithmetic-overflow': {
    why: 'Token amounts, fees, rewards and prices are all integer maths. An overflow or a rounding error can mint more than intended, zero out a fee or lock funds, and it often shows only with extreme inputs that normal tests never use.',
    check: [
      'Ask whether overflow checks are enabled in the release profile and whether the code uses checked arithmetic.',
      'Ask how rounding is handled in fee and reward calculations, and which side it favours.',
    ],
    related: ['program', 'anchor', 'audit', 'fuzz-testing'],
  },
  'fuzz-testing': {
    why: 'Fuzzing explores input combinations that nobody thought to write a test for, so it is a good complement to an audit and to unit tests. A team that already fuzzes its program gives auditors a head start and usually has fewer findings.',
    check: [
      'Ask which invariants the fuzz tests check, for example that total supply or vault balances stay consistent.',
      'Ask how often the fuzz tests run and whether they run on every change.',
    ],
    related: ['audit', 'anchor', 'arithmetic-overflow', 'bug-bounty', 'formal-verification'],
  },
  devnet: {
    why: 'Devnet is where a team proves that deployment, upgrade and client flows work before real funds are at stake. It does not show how a program behaves under mainnet load, so it supports a launch plan but cannot replace one.',
    check: [
      'Ask for a full rehearsal on devnet: deploy, initialize, run the main flows and perform an upgrade.',
      'Ask what will be re-checked on mainnet at small size before the public launch.',
    ],
    related: ['program', 'verifiable-build', 'upgrade-authority', 'priority-fee'],
  },
  'token-vesting': {
    why: 'Investors, partners and exchanges read the vesting terms to judge a token launch, so the schedule has to match the documents. The program that holds locked tokens is a high-value target and needs the same review as any vault.',
    check: [
      'Ask who can create, change or cancel a schedule, and whether that right sits behind a multisig or timelock.',
      'Ask how the program handles a recipient wallet that is lost or replaced.',
    ],
    related: ['spl-token', 'multisig', 'timelock', 'audit', 'tokenomics'],
  },
  'owner-check': {
    why: 'A Solana program receives accounts chosen by the caller. If it reads balances, settings or prices from an account without checking who owns it, the caller can supply their own version of that data.',
    check: [
      'Ask how each instruction confirms the owner of every account whose data it reads.',
      'Ask for the list of unchecked accounts in the code and the written reason for each one.',
    ],
    related: ['account', 'signer-check', 'discriminator', 'anchor'],
  },
  'reinitialization-attack': {
    why: 'Setup instructions often write who is in charge: the admin, the vault, the fee receiver. If that can happen twice, control of the account can move to someone else without any other bug.',
    check: [
      'Ask whether every setup instruction fails when the account already exists or is already marked as initialized.',
      'Ask for a test that calls setup a second time, and one that closes an account and creates it again.',
    ],
    related: ['account', 'pda', 'discriminator', 'anchor', 'account-revival'],
  },
  'security-txt': {
    why: 'A researcher who finds a bug in a deployed program has to reach the team quickly and privately. Contact details inside the program are tied to the code on chain, so they can be found from the program address alone.',
    check: [
      'Ask whether the deployed program carries a security.txt with a contact that someone actually monitors.',
      'Ask who updates it when the team, the policy or the source repository changes.',
    ],
    related: ['bug-bounty', 'verifiable-build', 'upgrade-authority', 'audit'],
  },
  'finding-severity': {
    why: 'Severity decides what has to be fixed before launch and how partners read the report. Two firms can label the same issue differently, so the definitions in the report matter more than the label alone.',
    check: [
      'Ask for the severity definitions before you sign the audit.',
      'Check the status of every critical and high finding in the final report, and the reason for any that was not fixed.',
    ],
    related: ['audit', 'fix-review', 'audit-scope', 'bug-bounty'],
  },
  slot: {
    why: 'Applications see time and ordering on Solana through slots. Delays, dropped transactions and lagging data providers are usually measured in slots, so a team needs the term to read its own monitoring.',
    check: [
      'Ask the RPC provider how far its nodes may fall behind the latest slot and whether you can monitor it.',
      'Ask developers whether any program rule assumes that a slot always lasts the same time.',
    ],
    related: ['commitment-level', 'recent-blockhash', 'rpc', 'priority-fee'],
  },
  'arbitrary-cpi': {
    why: 'A swap, transfer or oracle call is only as safe as the check on which program receives it. If the call also carries a PDA signature, a fake program can act with the authority your program meant to lend to a trusted one.',
    check: [
      'List every cross-program invocation and how the target program ID is verified.',
      'Ask for a test that passes a fake program and expects the instruction to fail.',
    ],
    related: ['cpi', 'pda', 'owner-check', 'signer-check'],
  },
  'canonical-bump': {
    why: 'Programs often assume there is exactly one account per user or per market. If any bump is accepted, someone can create a second account for the same seeds and, for example, claim something twice.',
    check: [
      'Ask whether any instruction takes the bump as an argument from the client without verifying it.',
      'Check that the bump is saved in the account and reused, not trusted from input.',
    ],
    related: ['pda', 'account', 'reinitialization-attack', 'cpi'],
  },
  'account-revival': {
    why: 'Closed accounts often represent something already spent, such as a claim receipt, an order or an escrow. Bringing one back can let the same action run twice.',
    check: [
      'List every instruction that closes an account and what it does to the data and the owner.',
      'Ask for a test that closes an account, funds it again in the same transaction and tries to reuse it.',
    ],
    related: ['account', 'rent', 'reinitialization-attack', 'owner-check'],
  },
  'threat-model': {
    why: 'Auditors can only judge behaviour against what the system is supposed to guarantee. Without a stated model, trust in an admin key or an oracle may go unquestioned.',
    check: [
      'Ask for the list of privileged roles and what each can do if its key is stolen.',
      'Send the threat model with the audit request, so quotes cover the same risks.',
    ],
    related: ['audit-scope', 'upgrade-authority', 'oracle', 'audit'],
  },
  'formal-verification': {
    why: 'For programs that hold large amounts, a proof of a key property, such as balances always adding up, can cover cases that tests miss. Buyers should know what exactly was proved before relying on the claim.',
    check: [
      'Ask for the list of verified properties and the assumptions behind them.',
      'Check which commit was verified and whether the deployed build matches it.',
    ],
    related: ['fuzz-testing', 'audit', 'threat-model', 'verifiable-build'],
  },
  'liquidity-pool': {
    why: 'For a new token the pool is often where the first buyers trade. Its depth, who supplies it and who can withdraw it affect price swings and how much users trust the launch.',
    check: [
      'Ask who provides the liquidity, who controls the position and whether it can be withdrawn without notice.',
      'Ask what trade size moves the price by a few percent, before and after launch.',
    ],
    related: ['bonding-curve', 'wash-trading', 'token-generation-event', 'slippage', 'market-depth'],
  },
  'wash-trading': {
    why: 'A service that promises volume may be selling this. The project can carry the legal and reputation damage, not only the vendor.',
    check: [
      'Refuse any offer that guarantees a volume number.',
      'Ask a market maker to state in the contract that it does not trade with itself, and how you can check that in the reports.',
    ],
    related: ['liquidity-pool', 'kol', 'statement-of-work', 'bid-ask-spread', 'sybil-attack', 'market-maker'],
  },
  'token-generation-event': {
    why: 'Contracts, vesting terms and marketing plans often count from the TGE. If it is not defined precisely, parties can disagree about when something is due.',
    check: [
      'Write down what counts as the TGE: mint, first claim or first trading.',
      'Settle legal review, authorities and the distribution list before the date is announced.',
    ],
    related: ['token-vesting', 'mint-authority', 'freeze-authority', 'liquidity-pool'],
  },
  'statement-of-work': {
    why: 'Disputes with developers and agencies often start with unclear scope. A short statement of work gives both sides one place that says what done means.',
    check: [
      'Check that each deliverable has a date and a way to accept or reject it.',
      'Check how changes of scope are requested, priced and approved.',
    ],
    related: ['milestone-payment', 'escrow', 'audit-scope'],
  },
  'transfer-hook': {
    why: 'It changes how a token behaves in wallets and apps, and the hook program is code that can block transfers. It belongs in the audit scope.',
    check: [
      'Ask who can change the hook program and whether that authority is held by a multisig.',
      'Test the token in every wallet, exchange and protocol you plan to support.',
    ],
    related: ['token-2022', 'spl-token', 'cpi', 'upgrade-authority'],
  },
  'bid-ask-spread': {
    why: 'Spread is one of the clearest measures of what a market maker delivers. A team can write it into the agreement and check it on the order book, which is far more useful than a volume target.',
    check: [
      'Ask for a maximum spread per venue and trading pair, together with the order size it applies to.',
      'Ask how often you get the data that shows whether the target was met.',
    ],
    related: ['market-depth', 'slippage', 'liquidity-pool', 'wash-trading'],
  },
  'market-depth': {
    why: 'Depth shows whether holders can actually enter or leave. High reported volume with little depth means a single larger order can move the price sharply.',
    check: [
      'Ask for a minimum depth on both the buy and the sell side, at a stated distance from the middle price.',
      'Ask which venues count toward the target and how depth is measured.',
    ],
    related: ['bid-ask-spread', 'slippage', 'liquidity-pool', 'wash-trading'],
  },
  slippage: {
    why: 'If your product swaps tokens for users, slippage settings decide how much worse than quoted a trade may execute. A loose setting exposes users to sandwich attacks, a tight one makes transactions fail.',
    check: [
      'Ask how your app sets the minimum amount out for every swap, including swaps made by the program itself.',
      'Ask what a user sees when a trade fails because the limit was reached.',
    ],
    related: ['liquidity-pool', 'market-depth', 'bid-ask-spread', 'bonding-curve', 'sandwich-attack'],
  },
  reentrancy: {
    why: 'Developers who come from other chains often expect the same reentrancy risk on Solana. The runtime rule removes most of it, but state can still change during a cross-program invocation, so code must not rely on values read before the call.',
    check: [
      'Ask the team which values they read again after a cross-program invocation.',
      'Ask whether any instruction calls its own program, and why.',
    ],
    related: ['cpi', 'arbitrary-cpi', 'account-revival', 'transfer-hook'],
  },
  'sybil-attack': {
    why: 'Any reward given per wallet invites it. Unfiltered sybils take tokens meant for real users and make activity and campaign reports look better than they are.',
    check: [
      'Ask how eligibility is checked before rewards are sent, and who reviews disputed wallets.',
      'Ask an agency or KOL what they measure besides wallet and follower counts.',
    ],
    related: ['token-generation-event', 'merkle-distributor', 'kol', 'wash-trading', 'airdrop'],
  },
  'market-maker': {
    why: 'A market maker is one of the larger agreements a token team signs after launch. Volume is easy to fake, while spread, depth and uptime are what traders actually feel, so the contract should be written around those.',
    check: [
      'Ask for targets in spread, depth and uptime per venue, not in volume.',
      'Ask who owns the tokens and accounts the firm trades with, and what happens to them when the agreement ends.',
      'Ask how the firm reports, and whether you can see the trading data yourself.',
    ],
    related: ['bid-ask-spread', 'market-depth', 'wash-trading', 'liquidity-pool', 'slippage'],
  },
  tokenomics: {
    why: 'Holders, exchanges and partners read the allocation and the unlock schedule first. A clear plan that is kept earns more trust than a generous plan that is vague or changes after launch.',
    check: [
      'Ask for one document that shows supply, allocation, vesting and any future issuance.',
      'Ask who can change supply or unlock terms after launch, and how that is announced.',
      'Ask whether the plan was checked against what is set up on-chain.',
    ],
    related: ['token-vesting', 'token-generation-event', 'mint-authority', 'merkle-distributor', 'airdrop'],
  },
  airdrop: {
    why: 'An airdrop is a marketing decision with a security side. The eligibility rules decide who benefits, the distribution method decides cost and risk, and a weak filter sends the allocation to farmers instead of users.',
    check: [
      'Ask how eligibility is defined and what is done with wallets that look linked.',
      'Ask whether recipients claim or tokens are sent, and who controls tokens nobody claims.',
      'Ask whether a lawyer has looked at the airdrop for the countries it reaches.',
    ],
    related: ['sybil-attack', 'merkle-distributor', 'token-generation-event', 'tokenomics', 'associated-token-account'],
  },
  mev: {
    why: 'If your program lets users swap, borrow or liquidate, someone can profit by placing transactions around theirs, and users pay for it through worse prices. Minimum output amounts and sound price checks limit the damage.',
    check: [
      'Ask which instructions pay out based on a price and how they limit what a reordered transaction can take.',
      'Ask how the interface sets slippage limits and priority fees for users.',
    ],
    related: ['sandwich-attack', 'slippage', 'jito-bundle', 'priority-fee', 'oracle'],
  },
  'sandwich-attack': {
    why: 'Users of a swap feature lose money to it without any visible error: the loss shows up as a worse price than quoted. Teams that build a swap interface, or a program that swaps tokens, decide how exposed their users are.',
    check: [
      'Ask how the app or program sets the minimum amount out, and how wide the default tolerance is.',
      'Ask whether users see the expected price impact before they confirm.',
    ],
    related: ['slippage', 'mev', 'jito-bundle', 'liquidity-pool', 'market-depth'],
  },
  amm: {
    why: 'Most token trading on Solana happens in pools priced by a formula, not on an order book. How a pool is built decides how far a large trade moves the price, who earns fees, and how easily a launch can be manipulated.',
    check: [
      'Ask which pool type the token will trade in, who supplies the liquidity and who holds the pool tokens.',
      'Ask what happens to the price when a trade of a realistic size goes through, and what the program does with a minimum output.',
    ],
    related: ['liquidity-pool', 'slippage', 'market-depth', 'sandwich-attack', 'market-maker'],
  },
  'token-metadata': {
    why: 'Wallets and explorers show the name, symbol and image from the metadata, so it is the first thing users and partners see. Whether it can be changed, and by whom, is a trust question for the project.',
    check: [
      'Check who holds the update authority over the metadata and whether it is a single key.',
      'Host the linked image and details somewhere that will stay available, and check that the link opens.',
    ],
    related: ['token-2022', 'spl-token', 'mint-authority', 'freeze-authority', 'tokenomics'],
  },
  validator: {
    why: 'Validators keep the network running, so teams rarely run one themselves. They matter when a team stakes, runs a node for its own infrastructure, or asks a provider how it reads data from the chain.',
    check: [
      'Ask whether a provider runs voting validators, non-voting RPC nodes, or both, and where they are located.',
      'Ask what the team needs a node for before agreeing to run one, since an RPC plan is often enough.',
    ],
    related: ['rpc', 'slot', 'commitment-level', 'geyser-plugin', 'indexer'],
  },
  'rug-pull': {
    why: 'A token that is later called a rug pull damages its team even when the exit was never planned. Buyers and exchanges check the same on-chain facts you can check before launch, so the setup should show there is nothing to pull.',
    check: [
      'Revoke or move the mint and freeze authorities, or explain in public why they stay.',
      'Lock team and investor tokens with a vesting contract, and publish the addresses.',
      'Lock or burn the liquidity pool tokens, or hold them in a multisig with a stated plan.',
    ],
    related: ['mint-authority', 'freeze-authority', 'liquidity-pool', 'liquidity-lock', 'token-vesting', 'multisig'],
  },
  'liquidity-lock': {
    why: 'A lock is a visible promise that the liquidity will stay for a stated time. Buyers read it as a signal, and exchanges and partners may ask for it, but it says nothing about the rest of the setup.',
    check: [
      'Check the lock contract, the amount locked, the unlock date and who can extend or withdraw.',
      'Check that the lock covers the pool tokens of the main pool, not only a small side pool.',
    ],
    related: ['liquidity-pool', 'rug-pull', 'token-vesting', 'amm', 'tokenomics'],
  },
  'type-cosplay': {
    why: 'A program that owns several account types trusts the data it loads. If it cannot tell the types apart, an attacker can make it read their own account as a privileged one, which often leads to a full takeover.',
    check: [
      'Check that every account type has a unique tag, such as the Anchor discriminator, and that it is checked on every load.',
      'Look for raw AccountInfo or UncheckedAccount fields whose data is deserialized by hand.',
    ],
    related: ['discriminator', 'owner-check', 'account', 'anchor', 'native-rust'],
  },
  'duplicate-mutable-accounts': {
    why: 'Transfers, swaps and settlements usually take two accounts of the same type. Passing one account twice is cheap for an attacker and is easy to miss in tests that always use two different accounts.',
    check: [
      'Check that instructions taking two accounts of the same type require their keys to differ.',
      'Add a test that passes the same account in both positions and expects an error.',
    ],
    related: ['account', 'signer-check', 'owner-check', 'audit', 'fuzz-testing'],
  },
  'remaining-accounts': {
    why: 'Remaining accounts are a common way to pass lists of inputs, such as several token accounts or oracle feeds. Because they skip the checks that declared accounts get, they are a frequent place for spoofed accounts to enter.',
    check: [
      'Check that every remaining account is validated for owner, type and expected address before it is used.',
      'Check that the program limits how many remaining accounts it accepts and in what order.',
    ],
    related: ['owner-check', 'type-cosplay', 'account', 'anchor', 'oracle'],
  },
  'audit-contest': {
    why: 'A contest is one of the two common ways to buy a security review. It brings many reviewers but usually makes the code public and gives no single team that owns the result, so it fits some launches better than others.',
    check: [
      'Check how the prize pool is paid if few valid findings come in, and who judges the findings.',
      'Check whether the code and results will be public, and when.',
      'Plan who reviews your fixes after the contest.',
    ],
    related: ['audit', 'bug-bounty', 'fix-review', 'finding-severity', 'audit-scope'],
  },
};

// Longer practical notes for the terms that teams and auditors ask about most.
// Rendered on /solana-glossary/<id> after "What to check".
export interface GlossaryExtra {
  inPractice: string[];
  mistakes: string[];
}

export const GLOSSARY_EXTRA: Record<string, GlossaryExtra> = {
  account: {
    inPractice: [
      'Every account has one owner program. Only that program can change the account data or take lamports out of it, while anyone can send lamports in. Wallets are accounts owned by the System Program.',
      'An account must hold a minimum balance to stay alive (rent exemption), and its size is chosen when it is created. The owning program can grow it later, within limits, so plan sizes with future fields in mind.',
    ],
    mistakes: [
      'Not checking the owner of an account passed in by the client, so an attacker supplies a lookalike account with fake data.',
      'Not checking that the right account signed, or that an account is the type the instruction expects.',
      'Closing an account without clearing it, which can let it be revived within the same transaction.',
    ],
  },
  pda: {
    inPractice: [
      'A program derived address (PDA) is derived from seeds and a program ID and has no private key. Only the program it was derived for can sign for it, by passing the seeds, so programs use PDAs as vaults and authorities.',
      'Derivation searches for a bump value so the address falls off the signing curve. The canonical bump is the first valid one found counting down from 255, and programs should store and check it.',
    ],
    mistakes: [
      'Accepting a PDA without re-deriving it from the expected seeds, so a different account passes the check.',
      'Using a non-canonical bump, which can produce several valid addresses for the same seeds.',
      'Joining user-controlled seeds without a separator, so two different inputs derive the same address.',
    ],
  },
  'upgrade-authority': {
    inPractice: [
      'A program deployed with the upgradeable loader keeps its code in a program data account, and that account stores the upgrade authority. Run solana program show with the program ID to see the current authority.',
      'solana program set-upgrade-authority moves it to a new address, and the --final option removes it for good, which makes the program immutable and cannot be undone.',
    ],
    mistakes: [
      'Leaving the authority in the deployer wallet, or with the development agency, after launch.',
      'Moving it to a multisig but never rehearsing an upgrade, so the first real one is also the first attempt.',
      'Locking the upgrade key while another admin instruction still lets one key drain the vault.',
    ],
  },
  multisig: {
    inPractice: [
      'A multisig is set up as m of n: for example, three of five signers must approve a transaction. Squads is a common choice on Solana, and it can add a timelock between approval and execution.',
      'The address that holds assets or authorities is the multisig vault, not any member wallet. Members propose, review and approve, and the vault executes.',
    ],
    mistakes: [
      'Signers who are not independent: several keys held by one person, on one device or behind one password manager.',
      'A threshold of one, which is a single key with extra steps.',
      'No rehearsal and no plan for replacing a signer who loses a key.',
    ],
  },
  'verifiable-build': {
    inPractice: [
      'A verifiable build compiles the program in a fixed, reproducible environment, so anyone can rebuild it from a public commit and get the same bytes. The solana-verify tool compares the hash of the on-chain program with the hash built from the repository.',
      'After a successful verification, explorers can show the program as verified, and an auditor can confirm the code on mainnet is the code they reviewed.',
    ],
    mistakes: [
      'Building with a different toolchain than the one used for verification, which gives a different hash.',
      'Deploying a commit that is not the audited one, or not tagging the audited commit.',
      'Keeping the repository private, which makes outside verification impossible.',
    ],
  },
  rpc: {
    inPractice: [
      'Apps read accounts and send transactions through RPC nodes. Reads take a commitment level: processed is fastest but can roll back, confirmed is voted on by most of the cluster, and finalized is the safest.',
      'The public Solana endpoints are rate limited and are not meant for production. Production apps use a paid provider with documented limits and a fallback.',
    ],
    mistakes: [
      'Showing balances or confirming payments at the processed commitment level.',
      'Relying on one provider with no fallback, or putting an unrestricted API key in frontend code.',
      'Calling getProgramAccounts with no filters on a large program, which is slow and often limited.',
    ],
  },
  'priority-fee': {
    inPractice: [
      'Every transaction pays a base fee per signature. A priority fee is extra, set as a price per compute unit with the compute budget instructions, and it raises the chance of being included when the network is busy.',
      'The priority fee is the compute unit price multiplied by the compute unit limit. The default limit is 200,000 compute units per instruction, so setting a limit close to the real usage keeps the fee lower.',
    ],
    mistakes: [
      'Not setting a compute unit limit and paying for far more than the transaction uses.',
      'Using one fixed price at all times instead of reading recent fees.',
      'Treating a failed or expired transaction as final without retrying with a fresh blockhash.',
    ],
  },
  'mint-authority': {
    inPractice: [
      'The mint authority is the only key that can create new units of an SPL token. Setting it to none fixes the supply, and that cannot be undone.',
      'Token-2022 adds further authorities for extensions such as transfer fees or a permanent delegate. Check every authority on a token, not only the mint and freeze ones.',
    ],
    mistakes: [
      'Leaving the mint authority with the deployer wallet, where a leaked key lets anyone inflate the supply.',
      'Revoking it before planned emissions or vesting are in place.',
      'Confusing the mint authority with the freeze authority, or ignoring extension authorities on Token-2022 mints.',
    ],
  },
  anchor: {
    inPractice: [
      'Anchor is a Rust framework for Solana programs. You describe accounts in a struct with constraints, and Anchor generates the checks, the instruction routing and an IDL that clients use to talk to the program.',
      'Anchor adds an 8 byte discriminator to every account type and instruction, which helps stop one account type from being passed in place of another. Many teams start with anchor test and a local validator for fast checks.',
    ],
    mistakes: [
      'Using UncheckedAccount or remaining accounts without writing the checks by hand.',
      'Forgetting constraints such as has_one, owner or seeds, so an account passes that should not.',
      'Using init_if_needed without thinking through what happens when the account already exists.',
    ],
  },
  cpi: {
    inPractice: [
      'A cross-program invocation (CPI) is one program calling another inside the same transaction. A program signs for its own PDAs during a CPI by passing the seeds, which is what invoke_signed does.',
      'Account data held in memory before a CPI can be out of date afterwards, because the called program may have changed it. Reload accounts after a CPI if you read them again.',
    ],
    mistakes: [
      'Not checking the program ID of the program being called, so an attacker substitutes a different one.',
      'Passing along signer or writable privileges to a program that does not need them.',
      'Reading stale account data after a CPI and acting on old balances.',
    ],
  },
  discriminator: {
    inPractice: [
      'A discriminator is a short tag at the start of account data or instruction data that says what type it is. Anchor uses 8 bytes derived from the name of the account or instruction.',
      'When a program reads an account it checks the discriminator first, so data of one type is not read as another.',
    ],
    mistakes: [
      'Writing a native program that reads account bytes without checking a type tag, so a different account type is accepted.',
      'Renaming an account or instruction in Anchor without planning for the discriminator change on existing accounts.',
      'Assuming the discriminator also proves who owns the account, which is a separate check.',
    ],
  },
  'compute-units': {
    inPractice: [
      'Compute units measure how much work a transaction does. The default limit is 200,000 per instruction, there is a larger cap per transaction, and you can request a specific limit with the compute budget program.',
      'A transaction that runs out of compute units fails. Setting the limit close to real usage keeps priority fees lower, because the fee is the price per unit times the limit.',
    ],
    mistakes: [
      'Leaving the default limit when the program uses far less, or far more.',
      'Logging a lot inside a program, which spends compute units.',
      'Writing loops over data whose size a user can grow, so a transaction can become too expensive to run.',
    ],
  },
  rent: {
    inPractice: [
      'An account must hold a minimum balance of lamports based on its size to stay on chain. Accounts that meet it are rent exempt, and the RPC method getMinimumBalanceForRentExemption returns the amount for a given size.',
      'When a program closes an account, the lamports go to an account the program chooses, so check where they are sent.',
    ],
    mistakes: [
      'Creating accounts larger than needed, which locks up more lamports for every user.',
      'Closing an account and sending the lamports to an address a user can choose without checking.',
      'Forgetting that the payer of an account creation must have enough lamports for the rent as well as fees.',
    ],
  },
  'spl-token': {
    inPractice: [
      'The SPL Token program holds token balances. A mint account defines the token, and each holder has a token account for that mint. The usual address for a wallet and a mint is the associated token account.',
      'Amounts are stored as integers and the mint sets the number of decimals, so a balance of 1,000,000 with six decimals is one token.',
    ],
    mistakes: [
      'Sending tokens to the wallet address instead of the associated token account.',
      'Not checking that a token account belongs to the expected mint and owner.',
      'Assuming every token has the same decimals and doing the math with floating point numbers.',
    ],
  },
  'token-2022': {
    inPractice: [
      'Token-2022, also called Token Extensions, is a second token program with a different program ID. It supports extensions such as transfer fees, transfer hooks, confidential transfers, a permanent delegate and an interest bearing display.',
      'Not every wallet, exchange or protocol supports every extension, so check support before choosing extensions for a token you plan to list.',
    ],
    mistakes: [
      'Hard-coding the classic Token program ID in a program that must also accept Token-2022 tokens.',
      'Adding an extension that a key partner or exchange does not support.',
      'Leaving a powerful authority such as a permanent delegate set without telling users.',
    ],
  },
  idl: {
    inPractice: [
      'An IDL is a JSON file that describes a program: its instructions, accounts, arguments and errors. Clients and tools use it to build transactions and decode accounts without reading the source code.',
      'Anchor generates the IDL at build time and can publish it on chain next to the program so explorers and wallets can read it.',
    ],
    mistakes: [
      'Publishing an IDL that no longer matches the deployed program after an upgrade.',
      'Treating the IDL as proof of what the program does, when only the deployed code decides that.',
      'Changing the order of accounts or arguments without updating clients that depend on them.',
    ],
  },
  'freeze-authority': {
    inPractice: [
      'The freeze authority of a token mint can freeze and unfreeze individual token accounts, which blocks transfers from that account. It is set when the mint is created and can be removed.',
      'A token that claims to be fully permissionless should have no freeze authority. Anyone can check it by reading the mint account.',
    ],
    mistakes: [
      'Leaving a freeze authority on a token that is presented as decentralized.',
      'Keeping the freeze authority in a single hot wallet.',
      'Not telling users and exchanges when the freeze authority is part of a compliance design.',
    ],
  },
  lamport: {
    inPractice: [
      'A lamport is the smallest unit of SOL: one SOL is 1,000,000,000 lamports. Balances, fees and rent on chain are counted in lamports as whole numbers.',
      'Programs and clients should do money math in lamports with integer types and convert to SOL only to display a value.',
    ],
    mistakes: [
      'Using floating point numbers for balances, which can introduce rounding errors.',
      'Mixing up SOL and lamports in one calculation, so an amount is off by a factor of a billion.',
      'Not checking for overflow when adding or multiplying large lamport amounts.',
    ],
  },
  audit: {
    inPractice: [
      'An audit is fixed to one commit. Code that changes after the review is not covered, so teams freeze the scope, agree the commit hash with the auditors and re-review anything that changes afterwards.',
      'A typical engagement ends with a report that lists findings by severity, followed by a fix review where the auditors check that each reported issue was actually resolved. Publish the final report, not only a badge or a logo.',
    ],
    mistakes: [
      'Booking the audit late, so findings arrive days before launch and there is no time to fix them properly.',
      'Auditing a moving target, then shipping code that differs from the reviewed commit.',
      'Treating a passed audit as a guarantee. It lowers risk but cannot prove that no bugs remain.',
      'Skipping the fix review and assuming reported issues were closed correctly.',
    ],
  },
  'bug-bounty': {
    inPractice: [
      'A bounty program publishes the scope (which programs and contracts), the severity levels, the reward range for each level and the rules for reporting. Researchers report privately, the team confirms and fixes the issue, then pays the reward.',
      'Programs are usually run through a platform or published on the project site. Safe harbor wording tells researchers that good-faith testing within the rules will not be treated as an attack.',
    ],
    mistakes: [
      'Setting rewards so low that selling or exploiting a critical bug looks more attractive than reporting it.',
      'Launching a bounty with a vague scope, which leads to disputes about what is eligible.',
      'Using a bounty as a replacement for an audit instead of a layer that runs after it.',
      'Leaving reports unanswered, which discourages researchers from reporting again.',
    ],
  },
  program: {
    inPractice: [
      'A Solana program is stateless. It holds no data of its own: every piece of state lives in separate accounts, and a transaction passes in the accounts that the program is allowed to read or write.',
      'Programs are commonly written in Rust, often with the Anchor framework. A deployed program lives in an executable account, and with the upgradeable loader its code can be replaced by whoever holds the upgrade authority.',
    ],
    mistakes: [
      'Assuming a program remembers values between calls, instead of storing them in an account.',
      'Trusting any account the client passes in without checking its owner, type and signer status.',
      'Leaving the upgrade authority with one person after launch, so users depend on a single key.',
    ],
  },
  'native-rust': {
    inPractice: [
      'In a native Rust program there is no framework to parse accounts. The program reads the account list and the instruction data itself, so every owner, signer and size check is code the team wrote and an auditor has to read.',
      'Teams choose native Rust for tight control over compute usage and account layout, and often keep the compute-heavy part native while the rest uses Anchor.',
    ],
    mistakes: [
      'Skipping a check that Anchor would have added automatically, such as the account owner or the discriminator.',
      'Writing instruction parsing by hand without tests for malformed or truncated input.',
      'Choosing native Rust for speed without measuring compute units, so the extra complexity buys nothing.',
    ],
  },
  indexer: {
    inPractice: [
      'An indexer follows the chain, decodes the programs you care about and writes the result to a database. The app then answers questions such as history, rankings or totals with one query instead of many RPC calls.',
      'Many indexers consume a validator stream (Geyser) so data arrives as it happens, and they need a backfill to cover what happened before they started.',
    ],
    mistakes: [
      'Treating processed slots as final, so rolled-back data ends up in the database.',
      'Having no alert when the indexer falls behind the chain, so users see stale numbers.',
      'Forgetting that a program upgrade can change an account layout and break the old decoder.',
    ],
  },
  kol: {
    inPractice: [
      'KOL stands for key opinion leader. In crypto it means a creator whose audience trusts their picks, and campaigns usually pay them to post, thread or stream about a project.',
      'Good campaigns match the creator to the project audience, use tracked links so results can be measured in actions, and make the paid nature of the post clear.',
    ],
    mistakes: [
      'Judging a campaign by impressions only, without wallet connects, sign-ups or deposits.',
      'Hiring many unvetted accounts instead of a few that fit the audience.',
      'Skipping disclosure of paid promotion, which can create legal and reputation problems.',
      'Paying only in tokens without a written agreement on what is delivered.',
    ],
  },
  escrow: {
    inPractice: [
      'In an escrow, the client puts the agreed amount with a neutral holder, which can be a regulated third party or a smart contract. The holder releases it when the agreed condition is met, for example an accepted deliverable.',
      'Escrow is usually paired with milestones: the amount is split by stage and each part is released after review, so neither side carries all the risk.',
    ],
    mistakes: [
      'Agreeing to escrow without written acceptance criteria, which turns release into an argument.',
      'Not defining what happens in a dispute, who decides and how long it takes.',
      'Assuming a smart contract escrow needs no legal agreement around it.',
    ],
  },
  'milestone-payment': {
    inPractice: [
      'A milestone is a defined deliverable with written acceptance criteria and a set amount. Work on the next stage starts after the previous one is accepted or the parties agree otherwise.',
      'Typical splits follow the project stages, for example discovery, build and handover. Sizes should match the real effort, not just a round number.',
    ],
    mistakes: [
      'Writing milestones as dates instead of deliverables, so there is nothing to accept.',
      'Making the last payment so small that the provider has no reason to finish the handover.',
      'Leaving out how long the client has to review before a milestone counts as accepted.',
    ],
  },
  'success-fee': {
    inPractice: [
      'A success fee is charged only when the work is completed, so the party paying it takes no cost upfront. On Orivions the fee is a flat 10% paid by the provider on a completed engagement, and the client pays nothing.',
      'The fee is tied to completion, which is why scope, milestones and acceptance criteria should be written down before the work starts.',
    ],
    mistakes: [
      'Not asking who pays the fee and when it is due.',
      'Leaving the definition of completed vague, so the parties disagree on when the fee is due.',
      'Comparing two quotes without checking whether one of them includes a success fee and the other a fixed price.',
    ],
  },
  'verified-provider': {
    inPractice: [
      'On Orivions, a person checks a provider before it is marked Verified: that the company is real and reachable, that the portfolio holds up, and that services and price ranges are specific.',
      'Verified providers get a public profile with their services, indicative prices and portfolio, so a client can compare them before making contact.',
    ],
    mistakes: [
      'Treating Verified as a guarantee of the work. It lowers risk, but you should still ask for references and recent work in your category.',
      'Skipping your own check of the portfolio because a badge is shown.',
      'Not asking what exactly was checked and when.',
    ],
  },
  'address-lookup-table': {
    inPractice: [
      'A lookup table is created and filled with an on-chain instruction, and a table can hold up to 256 addresses. An address added to a table can be used from a later slot, not in the same slot it was added.',
      'A table has an authority that can extend or close it. Tables that many users rely on are usually controlled by the team that runs the app.',
    ],
    mistakes: [
      'Building the transaction with a table that is not active yet, so it fails right after creation.',
      'Leaving the table authority on a single key with no plan for rotation.',
      'Assuming every wallet will accept a transaction that uses a table.',
    ],
  },
  'versioned-transaction': {
    inPractice: [
      'Legacy transactions list every account in the message. Version 0 transactions can also load accounts through lookup tables, which makes room for more accounts in the same size limit.',
      'Code that reads transactions has to ask for version 0 support explicitly. A client that does not do so can miss or reject these transactions.',
    ],
    mistakes: [
      'Reading transactions with a client that does not request version 0, so some transactions seem to be missing.',
      'Building a version 0 transaction for a wallet that only signs legacy ones.',
      'Not testing the largest realistic transaction before launch.',
    ],
  },
  'durable-nonce': {
    inPractice: [
      'A durable nonce lives in a nonce account owned by the System Program. The transaction uses the stored nonce value instead of a recent blockhash, and its first instruction must advance the nonce.',
      'Each use advances the nonce, so one signed transaction can be used only once. The nonce account also has an authority that you should protect.',
    ],
    mistakes: [
      'Forgetting to advance the nonce, so the transaction is rejected.',
      'Keeping signed nonce transactions in an unprotected place, where anyone who finds them can submit them.',
      'Sharing one nonce account between several pending transactions.',
    ],
  },
  'bonding-curve': {
    inPractice: [
      'The curve is a formula, for example price rising linearly or exponentially with supply. The contract holds a reserve and mints or burns tokens as people buy and sell.',
      'Launches often move to an ordinary liquidity pool after a target is reached. That migration step is where many issues appear, so it needs its own review.',
    ],
    mistakes: [
      'Leaving out slippage limits, so a buyer pays a very different price than quoted.',
      'Rounding errors in the formula that favor one side and can be repeated many times.',
      'Giving an admin key control over the reserve or the curve parameters without a timelock or multisig.',
    ],
  },
  'jito-bundle': {
    inPractice: [
      'A bundle groups up to five transactions that run in order and atomically in the same block: either all of them succeed or none is included.',
      'The sender attaches a tip, paid in a transfer to a designated tip account, to get the bundle considered by validators running the Jito software.',
    ],
    mistakes: [
      'Assuming a bundle always lands. Without the right tip and timing it can be dropped, so the caller needs a retry plan.',
      'Putting more than five transactions in one bundle.',
      'Overpaying tips because the budget was never set against the expected profit.',
    ],
  },
  'commitment-level': {
    inPractice: [
      'Processed means a node has seen the transaction, confirmed means a supermajority of stake has voted on its block, and finalized means it is very unlikely to be rolled back. Higher levels are safer and slower.',
      'The level is set on each RPC request, for both reads and for the checks done while sending a transaction.',
    ],
    mistakes: [
      'Crediting a user after a processed confirmation, so a dropped transaction leaves a wrong balance.',
      'Mixing levels, for example sending at one level and reading the result at a lower one.',
      'Using the highest level for every UI read and making the app feel slow.',
    ],
  },
  'compressed-nft': {
    inPractice: [
      'A compressed NFT is a leaf in a Merkle tree kept on-chain with the account compression program. Only the tree root is stored in an account, which is why a mint costs a small fraction of a regular NFT.',
      'To read or transfer an asset, a client needs the leaf data and a proof. Most apps get them from an indexer that supports the Digital Asset Standard (DAS) API.',
    ],
    mistakes: [
      'Assuming ordinary RPC calls can list the assets of a wallet.',
      'Choosing the tree size too small and running out of capacity, since a tree cannot grow after creation.',
      'Relying on a single indexer without a fallback.',
    ],
  },
  'geyser-plugin': {
    inPractice: [
      'A Geyser plugin runs inside a validator and pushes account updates, transactions, slot status and block data to another system, such as a message queue, a database or a gRPC stream.',
      'Consumers still need a backfill for the period before they connected, and a plan for slots that are rolled back.',
    ],
    mistakes: [
      'Building an indexer on a stream without any backfill, so history starts at the moment it was switched on.',
      'Ignoring slot status and writing data from forks that never finalize.',
      'Running a plugin on a validator that also has to vote, without checking the performance impact.',
    ],
  },
  'merkle-distributor': {
    inPractice: [
      'The team builds a Merkle tree from the list of recipients and amounts and stores the root in the program. A claimant sends their amount and a proof, the program verifies it against the root and pays out.',
      'The program records each claim, for example in a per-claimant account or a bitmap, so the same allocation cannot be claimed twice.',
    ],
    mistakes: [
      'Publishing a wrong or unreviewed allocation list, which cannot be fixed without a new root.',
      'Leaving an admin able to replace the root or drain the vault with no delay or multisig.',
      'Not setting a claim deadline and a plan for unclaimed tokens.',
    ],
  },
  timelock: {
    inPractice: [
      'A change is first queued with a time, then anyone can see it, and only after the delay has passed can it be executed. A cancel path lets the owners stop a change that was queued by mistake.',
      'On Solana a timelock is usually part of a governance or multisig setup that controls the upgrade authority and key parameters.',
    ],
    mistakes: [
      'Setting a delay so short that users cannot react in time.',
      'Leaving a second admin path that skips the timelock.',
      'Queuing changes without telling the community where to watch for them.',
    ],
  },
  oracle: {
    inPractice: [
      'Solana programs usually read a pull oracle: someone posts a signed price update to an account, and the program reads it. With Pyth the program takes a PriceUpdateV2 account and asks for a price no older than a set age for one feed ID.',
      'Each read should check the account owner, the feed ID and the age, then apply the exponent and the confidence interval before the price is used in any formula.',
    ],
    mistakes: [
      'Accepting any price age, so an old price drives a liquidation.',
      'Not checking the feed ID, so a valid update for another asset is accepted.',
      'Using a single AMM pool spot price as a price feed.',
      'Letting one admin key change the feed or the limits without a multisig or timelock.',
    ],
  },
  'associated-token-account': {
    inPractice: [
      'The Associated Token Account program derives the address from the wallet, the token program and the mint. Because the token program is part of the seeds, the same wallet and mint give a different address under Token-2022.',
      'The account has to exist before it can receive tokens. Senders often create it in the same transaction with an idempotent create instruction, which costs rent paid by the creator.',
    ],
    mistakes: [
      'Accepting a token account without checking its mint and owner.',
      'Deriving the address with the Token program for a Token-2022 mint.',
      'Forgetting that a PDA owner is off the curve and needs the matching option in client libraries.',
    ],
  },
  'recent-blockhash': {
    inPractice: [
      'The client fetches a blockhash, builds and signs the transaction, and sends it. If it does not land before the blockhash expires, it has to be rebuilt with a new blockhash and signed again.',
      'For flows where signing takes longer than the blockhash lives, such as offline or multisig signing, a durable nonce replaces the recent blockhash.',
    ],
    mistakes: [
      'Fetching the blockhash with finalized commitment, which leaves less time before it expires.',
      'Resending with a new blockhash without checking whether the first attempt landed.',
      'Building long signing flows on a recent blockhash instead of a durable nonce.',
    ],
  },
  'audit-scope': {
    inPractice: [
      'A scope names the repository URL, the commit hash, the programs or files in review and the documentation the auditor gets. Quotes and dates are given for that scope, so changing it during the audit moves both.',
      'Code freeze means no commits to in-scope code during the review, except agreed fixes.',
    ],
    mistakes: [
      'Changing in-scope code after the audit starts.',
      'Leaving out admin instructions, upgrade scripts or off-chain components that hold keys.',
      'Calling a program audited when the deployed commit is not the one in the scope.',
    ],
  },
  'fix-review': {
    inPractice: [
      'After the first report the team fixes findings in new commits and sends them back. The auditor reviews the changes and marks each finding, for example as fixed, partly fixed or acknowledged.',
      'The final report names the commit after fixes. That commit is the one to deploy and to publish as a verifiable build.',
    ],
    mistakes: [
      'Not including the fix review in the quote or the timeline.',
      'Mixing new features into fix commits, which puts them outside the review.',
      'Deploying a commit other than the one the fix review covered.',
    ],
  },
  'signer-check': {
    inPractice: [
      'In Anchor, declaring an account as Signer makes the program reject the transaction if that account did not sign. In native Rust the program has to check the is_signer flag itself.',
      'The signer must also be the right signer. The program compares it with the authority stored in the state account, for example with an Anchor has_one constraint, so a valid signature from an unrelated wallet does not count.',
    ],
    mistakes: [
      'Taking the authority as a plain account and never checking that it signed.',
      'Checking that someone signed but not that the signer is the stored authority.',
      'Adding admin instructions late and leaving them without the check that other instructions have.',
    ],
  },
  'arithmetic-overflow': {
    inPractice: [
      'Rust only panics on overflow when overflow checks are on. Anchor projects normally set overflow-checks to true in the release profile, and careful code also uses checked_add, checked_sub and checked_mul and returns an error on failure.',
      'Fee and reward formulas also need a rounding rule. Rounding in the user’s favour on every call can drain a pool slowly, so the rounding direction is chosen on purpose.',
    ],
    mistakes: [
      'Leaving overflow checks off in the release profile and assuming debug tests prove safety.',
      'Casting between integer sizes, for example u128 to u64, without a check.',
      'Multiplying before dividing in a way that overflows, or dividing first and losing precision.',
    ],
  },
  'fuzz-testing': {
    inPractice: [
      'A fuzz test generates random sequences of instructions with random arguments and accounts, runs them against the program and checks invariants after each step, for example that a vault balance equals the sum of deposits.',
      'When a run breaks an invariant, the tool saves the input so the team can replay it, fix the bug and keep the case as a regression test.',
    ],
    mistakes: [
      'Writing fuzz tests with no invariants, so they only check that the program does not crash.',
      'Running them once before the audit and never again after code changes.',
      'Using inputs so narrow that the interesting paths are never reached.',
    ],
  },
  devnet: {
    inPractice: [
      'Devnet uses test SOL from a faucet, which has rate limits. Teams deploy the program there, run the full client flow and rehearse upgrades with the same scripts planned for mainnet.',
      'Because devnet has little real traffic, compute limits, priority fees and RPC behaviour under load show only on mainnet, so a small mainnet test with limited funds is a common next step.',
    ],
    mistakes: [
      'Treating a clean devnet run as proof that the program will hold up under mainnet load.',
      'Using different build settings or keys on devnet than the ones planned for mainnet.',
      'Leaving devnet addresses or endpoints in the production client configuration.',
    ],
  },
  'token-vesting': {
    inPractice: [
      'A typical schedule has a start time, a cliff, an end time and a total amount. The locked tokens sit in a vault controlled by the program, and the recipient can claim the part that has unlocked so far.',
      'Teams decide in advance whether a schedule can be cancelled, for example when a team member leaves, and who may do that.',
    ],
    mistakes: [
      'Giving one admin key the power to cancel or change schedules without a multisig or timelock.',
      'Writing a schedule in the contract that differs from the one in the token documents.',
      'Not testing claims at the cliff and at the end date, where off-by-one errors in time calculations appear.',
    ],
  },
  'owner-check': {
    inPractice: [
      'In Anchor, Account<T> checks that the account is owned by the expected program and carries the right type discriminator. UncheckedAccount and AccountInfo check nothing, so the check has to come from a constraint such as owner or address, or from code.',
      'In native Rust the program compares the owner field of the account with the expected program ID before it deserializes the data.',
    ],
    mistakes: [
      'Checking the data layout or the discriminator but not the owner.',
      'Using UncheckedAccount to silence a build error and never adding the check.',
      'Checking the owner of a token account but not its mint and its token authority.',
    ],
  },
  'reinitialization-attack': {
    inPractice: [
      'The Anchor init constraint creates the account and fails if it already exists. init_if_needed has to be enabled on purpose, and the code behind it must handle an account that already holds data.',
      'Native programs store a flag or a type discriminator and refuse to run setup when it is already set.',
    ],
    mistakes: [
      'Using init_if_needed and then overwriting the authority on every call.',
      'Writing a native initialize instruction with no check of the current account state.',
      'Closing an account by hand so that stale data stays behind or the account can be revived.',
    ],
  },
  'security-txt': {
    inPractice: [
      'The team adds the solana-security-txt crate and calls its security_txt macro with fields such as name, project URL, contacts and policy. Optional fields include source code and auditors. The text ships with the next deploy or upgrade.',
      'The macro is usually placed behind a feature check so that another program using the crate as a library does not include a second copy.',
    ],
    mistakes: [
      'Listing an inbox that nobody reads.',
      'Adding it to the repository but never upgrading the deployed program.',
      'Treating it as a bug bounty. It says how to report, not what is paid.',
    ],
  },
  'finding-severity': {
    inPractice: [
      'Critical and high findings usually mean funds can be lost or locked, or control can be taken. Medium and low findings need specific conditions or cause limited harm, and informational notes cover code quality and good practice.',
      'After the fix review each finding gets a status such as fixed, partially fixed or acknowledged. Acknowledged means the team accepted the risk without changing the code.',
    ],
    mistakes: [
      'Counting findings to compare two audits with different scopes and scales.',
      'Launching with acknowledged high findings and not telling users.',
      'Skipping low findings that become serious when combined or after a later change.',
    ],
  },
  slot: {
    inPractice: [
      'A leader schedule assigns validators to slots in advance, a few consecutive slots at a time. A fixed number of slots makes up an epoch.',
      'Programs read the current slot and an estimated Unix time from the Clock sysvar. Because slot length varies, rules based on calendar time normally use the timestamp.',
    ],
    mistakes: [
      'Converting slots to seconds with a fixed number for deadlines, vesting or interest.',
      'Treating the slot number as the block height.',
      'Reading from a node that is several slots behind and acting on old state.',
    ],
  },
  'arbitrary-cpi': {
    inPractice: [
      'In Anchor, declaring the account as Program<T> or Interface<T> checks the program ID before the instruction runs. UncheckedAccount does not, so the code has to compare the key itself.',
      'In native Rust, compare the key of the program account with the expected program ID before calling invoke or invoke_signed.',
    ],
    mistakes: [
      'Accepting the token program as an unchecked account.',
      'Checking the program in one instruction and forgetting it in another that makes the same call.',
      'Letting users choose the target program with no allowlist.',
    ],
  },
  'canonical-bump': {
    inPractice: [
      'find_program_address returns the address together with its canonical bump, while create_program_address accepts any bump it is given that produces a valid address.',
      'In Anchor, the bare bump constraint derives the canonical value. Storing it in the account and writing bump = account.bump on later calls saves compute units.',
    ],
    mistakes: [
      'Calling create_program_address with a bump sent by the user.',
      'Storing a bump at creation without checking that it is the canonical one.',
      'Assuming the seeds alone guarantee a single account.',
    ],
  },
  'account-revival': {
    inPractice: [
      'A safe close moves all lamports out, sets the data length to zero and assigns the account back to the System Program. The close constraint in recent versions of Anchor does this.',
      'The runtime removes an account with no lamports only after the transaction finishes, so later instructions in the same transaction can still see it.',
    ],
    mistakes: [
      'Draining lamports and leaving the data and owner unchanged.',
      'Writing a manual close instead of using the framework constraint, without covering all three steps.',
      'Not checking in other instructions that the account still has the expected owner and type.',
    ],
  },
  'threat-model': {
    inPractice: [
      'A useful first version fits on one or two pages: the funds and permissions at stake, the actors, the external programs and data sources, and the statements that must always hold.',
      'Statements such as "only the depositor can withdraw their funds" can be turned directly into tests.',
    ],
    mistakes: [
      'Writing it after the audit instead of before.',
      'Leaving out insiders and compromised keys.',
      'Not updating it when a new instruction or dependency is added.',
    ],
  },
  'formal-verification': {
    inPractice: [
      'Teams first write the properties, for example that no instruction lets the vault pay out more than was deposited. A tool then either proves them within its limits or returns a counterexample.',
      'It is usually added to an audit and tests for the most critical logic, not used in their place.',
    ],
    mistakes: [
      'Saying a program is verified without saying which properties.',
      'Writing a property so weak that it holds even for broken code.',
      'Changing the code and still citing the old result.',
    ],
  },
  'liquidity-pool': {
    inPractice: [
      'In the simplest pools the product of the two reserves stays constant through a swap, apart from fees. Concentrated liquidity pools let providers choose the price range their tokens work in.',
      'Whoever supplies liquidity earns a share of swap fees and can end up with less value than by holding the two tokens, known as impermanent loss.',
    ],
    mistakes: [
      'Seeding a very shallow pool and announcing the price as if it were stable.',
      'Creating the pool with the wrong starting ratio, which arbitrage traders correct at your cost.',
      'Telling users that liquidity is locked without saying for how long and who can unlock it.',
    ],
  },
  'wash-trading': {
    inPractice: [
      'Typical signs are many trades of similar size, the same wallets buying and selling to each other, and high volume with few holders or a flat price.',
      'Set market maker goals in spread, depth and uptime, which describe whether real users can trade, and not in raw volume.',
    ],
    mistakes: [
      'Paying a vendor based on trading volume.',
      'Assuming that on-chain trades are real because they are visible.',
      'Leaving market conduct out of the agreement with a market maker.',
    ],
  },
  'token-generation-event': {
    inPractice: [
      'On Solana the mint can exist well before holders receive anything, so schedules should name the event they count from.',
      'Before the date, decide what happens to the mint authority, test the claim on devnet and publish the official mint address in one place.',
    ],
    mistakes: [
      'Announcing a date before legal review is done.',
      'Writing vesting as months after TGE with no definition of TGE.',
      'Sharing the mint address late or in several places, which helps impersonators.',
    ],
  },
  'statement-of-work': {
    inPractice: [
      'List what is excluded as well as what is included, and what your team has to provide and by when.',
      'Tie each payment to the acceptance of a named deliverable, not to hours or to the calendar alone.',
    ],
    mistakes: [
      'Describing outcomes as ongoing support or growth with nothing that can be checked.',
      'Changing scope in chat without updating the document.',
      'Not saying which document wins if it conflicts with the service agreement.',
    ],
  },
  'transfer-hook': {
    inPractice: [
      'The extension is added when the mint is created. A client sending the token has to include the extra accounts the hook needs, which are listed in an account derived from the hook program.',
      'Accounts from the original transfer reach the hook as read-only and without the sender signature, so the hook cannot spend with it.',
    ],
    mistakes: [
      'Not checking in the hook that it is being called during a real transfer.',
      'Assuming every protocol accepts tokens with a hook.',
      'Leaving the hook authority or upgrade authority on a single key.',
    ],
  },
  'bid-ask-spread': {
    inPractice: [
      'On an order book, the spread is the distance between the best bid and the best ask. A narrow spread on a tiny order size says little, so read it together with market depth.',
      'Spreads tend to widen when the price moves fast or when few participants are quoting, so agree what happens in those periods.',
    ],
    mistakes: [
      'Setting a spread target without a minimum size and uptime.',
      'Looking at one calm snapshot instead of data over weeks.',
      'Treating a tight spread as proof that large orders can be filled.',
    ],
  },
  'market-depth': {
    inPractice: [
      'Depth is measured separately for bids and asks, at a stated distance from the middle price. In a liquidity pool it follows from the size of the reserves and how they are placed around the price.',
      'Compare depth with the trade sizes you expect from real users and holders.',
    ],
    mistakes: [
      'Counting both sides as one number, which can hide a thin side.',
      'Adding up liquidity far from the current price as if it were usable.',
      'Judging a market by volume alone.',
    ],
  },
  slippage: {
    inPractice: [
      'A swap usually carries a minimum output amount. If the trade would return less, the transaction fails instead of filling at a worse price.',
      'Price impact is the part caused by your own order size against the available liquidity. It can be estimated before sending, while movement by other trades cannot.',
    ],
    mistakes: [
      'Setting the minimum output to zero in a program or script.',
      'Using a very wide default tolerance so that transactions never fail.',
      'Testing swaps only against deep pools.',
    ],
  },
  reentrancy: {
    inPractice: [
      'After a cross-program invocation, account data that your program deserialized earlier may be out of date. In Anchor, call reload on the account before using it again.',
      'Updating your own state before making an external call is still a sensible habit, because it keeps the logic easy to review.',
    ],
    mistakes: [
      'Using a token balance cached before a CPI to calculate what arrived.',
      'Assuming the runtime rule makes every external call safe.',
      'Porting a design from another chain without checking how its guards apply on Solana.',
    ],
  },
  'sybil-attack': {
    inPractice: [
      'Common signals are wallets funded from the same source, identical transaction patterns and activity only around snapshot dates. No single signal is proof.',
      'Filtering is easier when eligibility rewards something that costs time or money to fake.',
    ],
    mistakes: [
      'Publishing exact eligibility rules before the snapshot, which tells farmers what to copy.',
      'Paying campaign fees per wallet or per follower.',
      'Removing wallets on one weak signal with no way to appeal.',
    ],
  },
  'market-maker': {
    inPractice: [
      'The firm keeps buy and sell orders on the venues you agree on and earns when trades fill across them. The project pays for the service in one form or another, so agree the model in writing.',
      'A common setup is that the project lends tokens to the firm. The agreement should say when and how they come back, and what the firm may do with them in the meantime.',
    ],
    mistakes: [
      'Setting targets for volume instead of spread and depth.',
      'Handing over tokens with no written return terms.',
      'Having no way to check the firm’s reports against the order book.',
    ],
  },
  tokenomics: {
    inPractice: [
      'Write the allocation as shares of the total supply, with a cliff and an unlock period for each group, and publish it before the launch.',
      'Compare the plan with the on-chain setup. The mint authority, vesting accounts and distribution programs should match what the document says.',
    ],
    mistakes: [
      'Leaving the mint authority active while promising a fixed supply.',
      'Unlocking a large team or investor allocation all at once.',
      'Changing the published plan after launch without announcing it.',
    ],
  },
  airdrop: {
    inPractice: [
      'Sending directly to every wallet means paying fees for many transactions, and each recipient needs a token account. A claim program moves part of that step to the recipient, who does it when they claim.',
      'Publish the snapshot date, the rules and the claim window. Decide in advance what happens to tokens that nobody claims.',
    ],
    mistakes: [
      'Rewarding activity that is cheap to fake, such as one small transaction.',
      'Keeping the claim open forever with the admin in control of the leftovers.',
      'Skipping a review of the claim program.',
    ],
  },
  mev: {
    inPractice: [
      'MEV is not always harmful. Arbitrage and liquidations keep prices aligned and positions healthy. The harmful forms take value from the trades of ordinary users.',
      'A program cannot control ordering, but it can make profitable reordering smaller by checking minimum outputs and by using fresh prices from a sound source.',
    ],
    mistakes: [
      'Treating slippage settings as only a user interface matter.',
      'Testing only on a quiet network with no adversarial transactions.',
      'Using the spot price of a thin pool as an oracle.',
    ],
  },
  'sandwich-attack': {
    inPractice: [
      'The attack needs a pool where a trade moves the price noticeably and a victim trade with loose limits. A tight minimum output makes the attack unprofitable, or makes the victim’s trade fail instead of filling badly.',
      'Routing transactions so they are harder to see before they land can reduce exposure, but no setup removes the risk completely.',
    ],
    mistakes: [
      'Defaulting to a very wide slippage tolerance.',
      'Swapping a large amount in a thin pool in a single trade.',
      'Having a program swap with a minimum output of zero.',
    ],
  },
  amm: {
    inPractice: [
      'In a constant product pool the price follows from the ratio of the two balances. A small trade barely moves it, a trade that is large compared with the pool moves it a lot, and the difference is the price impact.',
      'Liquidity providers deposit both tokens and receive pool tokens that represent their share. They earn trading fees, and they take on the risk that the price of one token moves against the other.',
    ],
    mistakes: [
      'Launching with a pool so small that a normal trade moves the price sharply.',
      'Ignoring who holds the pool tokens, since whoever holds them can withdraw the liquidity.',
      'Reading a price quote from a thin pool as the fair price of the token.',
    ],
  },
  'token-metadata': {
    inPractice: [
      'Metadata is separate from the mint. The mint holds the supply and decimals, while the metadata holds the name, symbol and a URI that points to a file with the image and description.',
      'The update authority can change the metadata, and it can be given up so the metadata becomes fixed. Decide before launch whether you want it fixed, and say so.',
    ],
    mistakes: [
      'Pointing the URI at a file on a server that later goes offline, so the token loses its image.',
      'Leaving the update authority on a personal wallet after launch.',
      'Using a name and symbol that copy a better known token.',
    ],
  },
  validator: {
    inPractice: [
      'A validator votes on blocks and takes turns producing them according to the leader schedule, which depends on stake. Users delegate stake to a validator and the validator earns rewards, usually keeping a commission.',
      'A node that serves data to applications without voting is an RPC node. Most teams use a provider for this instead of running hardware themselves.',
    ],
    mistakes: [
      'Mixing up validators and RPC nodes when comparing infrastructure offers.',
      'Running a node for an app that a provider plan would serve at lower cost and effort.',
      'Choosing a validator for stake by commission alone, without checking its reliability.',
    ],
  },
  'rug-pull': {
    inPractice: [
      'The usual forms are removing the liquidity, selling a large allocation that was never locked, and minting new tokens to sell. Each one needs a key or a balance that an insider controls.',
      'You cannot prove good intent, but you can make the setup show it: renounced or multisig authorities, locked allocations and locked liquidity, all verifiable by anyone on chain.',
    ],
    mistakes: [
      'Keeping the mint authority on a single wallet after promising a fixed supply.',
      'Holding all liquidity pool tokens in the deployer wallet.',
      'Unlocking a large team allocation shortly after launch without notice.',
    ],
  },
  'liquidity-lock': {
    inPractice: [
      'The pool tokens that prove ownership of the liquidity are sent to a lock contract. Until the unlock date nobody can withdraw the liquidity, and after that date the owner of the lock can.',
      'A lock helps buyers only if they can read it. Publish the lock address, the pool, the amount and the date.',
    ],
    mistakes: [
      'Locking for a very short period and presenting it as a long term commitment.',
      'Using a lock contract that the team can extend or release early without limits.',
      'Treating a lock as a replacement for locking team tokens and renouncing authorities.',
    ],
  },
};
