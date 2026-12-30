# Solana incidents in 2026: 27 incidents, $379M lost, and 94% of it through keys, upgrades and governance

**Short answer:** DeFiLlama lists 27 security incidents on Solana alone in 2026 (to 30 December), with $379.0M lost. Six of them, $356.0M (94%), involved keys, upgrade authority or governance: a hijacked proxy upgrade, a compromised private key, a malicious proposal. Twelve incidents, $17.3M (5%), were bugs in program or protocol logic. By count, logic bugs are the largest group. By money, one compromised key does more damage than all the logic bugs combined.

## Key numbers

| Cause (DeFiLlama technique, grouped by Orivions) | Incidents | Lost | Share of money |
| --- | --- | --- | --- |
| Keys, upgrade hijack, malicious proposal | 6 | $356.0M | 93.9% |
| Program and protocol logic, validation, oracle | 12 | $17.3M | 4.6% |
| Supply chain, DNS hijack, impersonation | 4 | $2.8M | 0.7% |
| Cause not published | 5 | $2.9M | 0.8% |
| **Total (Solana only)** | **27** | **$379.0M** | **100%** |

- Six more incidents list Solana next to other chains (exchanges, multi-chain bridges and platforms). They add another $51.0M and are left out of the table.
- Three incidents make up $355M of the $379M: Drift Trade (1 April, $295M, proxy upgrade hijack), Step Finance (31 January, $40M, private key compromised) and BonkDAO (6 July, $20M, malicious proposal). Without them, the largest group by money is logic bugs.
- Twelve of the 27 incidents are under $500,000 (three of them with no published amount). Most of the small incidents are logic or validation bugs, the kind an audit is designed to catch.

## Why it matters

An audit reviews one commit of the code. It does not say who holds the upgrade authority, where the deploy keys live, how a governance proposal is executed or what happens when one device is lost. In this data, those questions decided the three largest incidents of the year.

Before you pay for an audit, answer two questions first: who can upgrade the program today, and how many signatures does it take. You can check the first one for any program in seconds: [upgrade authority check](/tools/solana-program-check). Our own scan found that 44% of verified Solana programs can be replaced by a single key: [upgrade authority study](/research/solana-upgrade-authority).

## What to do before a launch

1. Move the upgrade authority to a multisig with signers on separate devices, or make the program immutable. Guide: [how to move a Solana upgrade authority to a multisig](/blog/solana-program-upgrade-authority-multisig).
2. Add a delay between a governance vote and its execution, and publish who can propose.
3. Keep deploy and admin keys off developer laptops and out of CI secrets.
4. Ask the audit team to include admin instructions and what a single key can do with them. Plan the date early: [audit timeline planner](/tools/solana-audit-timeline-planner).

## Method

1. **Source:** the public DeFiLlama hacks API (api.llama.fi/hacks), read on 30 December 2026.
2. **Selection:** incidents dated 2026 whose chain list is exactly Solana (27). Incidents that also list other chains (6) are excluded from the table and reported separately.
3. **Grouping:** Orivions grouped DeFiLlama's own technique label. Keys: private key compromised, proxy upgrade hijack, malicious proposal, key leaked via infrastructure. Logic: swap, withdrawal and liquidation logic flaws, infinite mint, rounding error, missing input validation, arbitrary external call, spot price manipulation, spoofed event log. Other: supply chain attack, DNS hijack, impersonation scam. Unknown and unlabelled techniques form the last group.
4. **Amounts:** as reported by DeFiLlama at loss time, in USD, before recovered funds. Incidents without a published amount count as zero.

## Limits

- **We did not investigate the incidents.** The cause and amount are DeFiLlama's classification of public reports and can change when a postmortem is published.
- **Three incidents dominate the money.** The 94% share moves a lot if one large incident is reclassified or added. Read the counts next to the dollars.
- **Not every incident is a program bug or a key failure.** The list covers protocols, tokens, wallets, bots and platforms.
- **Partial data.** Incidents that were never reported publicly are not in the list, and recent ones may still be missing.
- **A snapshot.** We re-read the data every month and update this page.

## FAQ

**How much was lost to hacks on Solana in 2026?** DeFiLlama lists 27 incidents on Solana alone with $379.0M lost, and six more incidents that also list other chains with another $51.0M, through 30 December 2026.

**What causes the most losses on Solana?** By money, keys, upgrade authority and governance: six incidents and $356.0M (94%). By count, program and protocol logic bugs: twelve incidents and $17.3M.

**Does an audit prevent these incidents?** An audit covers the code at one commit, so it can find logic and validation bugs. It does not protect against a compromised key or a hijacked upgrade unless the review also covers key management and admin instructions, so ask for that scope.

**What was the largest Solana incident of 2026?** According to DeFiLlama, Drift Trade on 1 April 2026, $295M, classified as a proxy upgrade hijack.

**How can I check who can upgrade a Solana program?** Open the [upgrade authority check](/tools/solana-program-check), or run `solana program show <PROGRAM_ID>` and read the authority line.

*Data: DeFiLlama hacks API, read on 30 December 2026. Grouping and analysis by Orivions. Next update: late January 2027.*
