# Who can change Solana programs? Upgrade authority across 690 verified programs (December 2026)

**Short answer:** Of 690 Solana programs with publicly verified source code on 29 December 2026, 44% (307) can be replaced by a single key, 32% (221) are controlled by a program address such as a multisig or a governance program, and 23% (162) are immutable. Among programs that can still be upgraded, 58% rely on one key. In the month since our first scan, none of the 252 single-key programs present in both scans moved to a multisig or became immutable.

## Key numbers

| Who controls upgrades | Programs | Share |
| --- | --- | --- |
| A single key (one wallet signature) | 307 | 44.5% |
| A program address (typically a multisig or governance program) | 221 | 32.0% |
| Nobody: immutable | 162 | 23.5% |
| **Total** | **690** | **100%** |

- The 307 single-key programs are controlled by 232 distinct keys. 37 of those keys each control two or more programs, 112 programs in total. The largest single key controls 9 programs.
- Of the 529 programs deployed or upgraded in the last 12 months, 240 (45%) are controlled by a single key.

## What changed since November

| | 30 November 2026 | 29 December 2026 |
| --- | --- | --- |
| Verified programs in the registry | 710 | 690 |
| Single key | 307 (43.2%) | 307 (44.5%) |
| Program address | 251 (35.4%) | 221 (32.0%) |
| Immutable | 152 (21.4%) | 162 (23.5%) |
| Single key among upgradeable programs | 55.0% | 58.1% |
| Single key among programs deployed in the last 12 months | 229 of 510 (44.9%) | 240 of 529 (45.4%) |

- **Same programs, same keys.** 582 programs were in the registry in both months. 252 of them were controlled by a single key in November, and all 252 still were in December. The only change of control among the 582: 2 programs moved from a program address to immutable.
- **Upgrades continued.** 26 of the 582 programs were redeployed during the month: 20 through a program address and 6 by a single key.
- **The registry changed more than the programs.** 128 programs from November are no longer listed and 108 new ones appeared. Of the new programs, 55 (51%) are controlled by a single key, 34 by a program address and 19 are immutable. Most of the shift in the headline shares comes from this turnover, not from teams changing their setup.

## Why it matters

The upgrade authority can replace a program's code with anything, including code that moves user funds. An audit covers one commit; it says nothing about who can deploy the next one. A single key means one leaked device or one person can change the program. A multisig, a timelock or immutability narrows that risk. One month of data is short, but it suggests that once a program launches with a single key, the setup tends to stay.

## Method

1. **Programs:** every program listed in the public Solana verified builds registry on the scan date (30 November and 29 December 2026), all owned by the upgradeable BPF loader.
2. **Authority:** read from each program's ProgramData account on Solana mainnet (public RPC). No authority set = immutable.
3. **Single key vs program address:** an authority that lies on the ed25519 curve is a regular keypair (single key). An authority off the curve is a program-derived address, which is how multisig and governance programs hold control.
4. **Last 12 months:** the slot of the last deployment stored in ProgramData, compared with the slot produced 365 days before the scan, found from block times. Slots on Solana are now shorter than the often-quoted 400 ms, so we do not assume a fixed slot length.
5. **Month on month:** programs matched by program id across the two scans.

We publish aggregate figures only, not a list of individual programs.

## Limits

- **Verified programs only.** Teams that publish verified builds are likely more careful than average, so the share of single-key programs across all of Solana is probably higher, not lower.
- **The registry changes.** Programs are added to and removed from the public registry between scans, so compare like for like (the 582 programs in both scans) before reading a trend into the headline shares.
- **A single key is not always one person.** It can be held in an MPC wallet or a hardware wallet with internal controls. On-chain data cannot show that.
- **A program address is not always a multisig.** We did not check the threshold or the signers behind each address.
- **Snapshot.** Authorities change. We repeat the scan every month and publish the trend.

## What to do if you run a Solana program

Move the upgrade authority to a multisig with signers on separate devices, decide in public whether you will upgrade, add a timelock or make the program immutable, and monitor the ProgramData account for authority changes. Step by step: [how to move a Solana upgrade authority to a multisig](/blog/solana-program-upgrade-authority-multisig)

## FAQ

**What is a Solana program upgrade authority?** The account allowed to deploy new code to an upgradeable program. Whoever controls it controls the program.

**How many verified Solana programs can be upgraded by a single key?** In our 29 December 2026 scan, 307 of 690 programs in the public verified builds registry (44.5%), or 58% of the programs that can still be upgraded.

**Do teams move their upgrade authority to a multisig after launch?** Rarely, in our data. Of the 252 single-key programs present in both our November and December 2026 scans, none moved to a multisig or became immutable within the month.

**How do I check a program's upgrade authority?** Run `solana program show <PROGRAM_ID>` or open the program in a Solana explorer; the authority is listed in the program details.

**Is a single-key upgrade authority a vulnerability?** Not by itself, but it is a single point of failure. Auditors and users treat it as a risk to disclose.

*Data: Solana mainnet and the public verified builds registry, 30 November and 29 December 2026. Published by Orivions. Next update: late January 2027.*
