# Who can change Solana programs? Upgrade authority across 710 verified programs (November 2026)

**Short answer:** Of 710 Solana programs with publicly verified source code, 43% (307) can be replaced by a single key, 35% (251) are controlled by a program address such as a multisig or a governance program, and 21% (152) are immutable. Among programs that can still be upgraded, 55% rely on one key.

## Key numbers

| Who controls upgrades | Programs | Share |
| --- | --- | --- |
| A single key (one wallet signature) | 307 | 43.2% |
| A program address (typically a multisig or governance program) | 251 | 35.4% |
| Nobody: immutable | 152 | 21.4% |
| **Total** | **710** | **100%** |

- The 307 single-key programs are controlled by 230 distinct keys. 39 of those keys each control two or more programs, 116 programs in total.
- Of the 510 programs deployed or upgraded in the last 12 months, 229 (45%) are controlled by a single key.

## Why it matters

The upgrade authority can replace a program's code with anything, including code that moves user funds. An audit covers one commit; it says nothing about who can deploy the next one. A single key means one leaked device or one person can change the program. A multisig, a timelock or immutability narrows that risk.

## Method

1. **Programs:** every program listed in the public Solana verified builds registry on 30 November 2026: 710 programs, all owned by the upgradeable BPF loader.
2. **Authority:** read from each program's ProgramData account on Solana mainnet (public RPC). No authority set = immutable.
3. **Single key vs program address:** an authority that lies on the ed25519 curve is a regular keypair (single key). An authority off the curve is a program-derived address, which is how multisig and governance programs hold control.
4. **Last 12 months:** the slot of the last deployment stored in ProgramData, converted to a date with block time.

We publish aggregate figures only, not a list of individual programs.

## Limits

- **Verified programs only.** Teams that publish verified builds are likely more careful than average, so the share of single-key programs across all of Solana is probably higher, not lower.
- **A single key is not always one person.** It can be held in an MPC wallet or a hardware wallet with internal controls. On-chain data cannot show that.
- **A program address is not always a multisig.** We did not check the threshold or the signers behind each address.
- **Snapshot.** Authorities change. We will repeat the scan every month and publish the trend.

## What to do if you run a Solana program

Move the upgrade authority to a multisig with signers on separate devices, decide in public whether you will upgrade, add a timelock or make the program immutable, and monitor the ProgramData account for authority changes. Step by step: [how to move a Solana upgrade authority to a multisig](/blog/solana-program-upgrade-authority-multisig)

## FAQ

**What is a Solana program upgrade authority?** The account allowed to deploy new code to an upgradeable program. Whoever controls it controls the program.

**How do I check a program's upgrade authority?** Run `solana program show <PROGRAM_ID>` or open the program in a Solana explorer; the authority is listed in the program details.

**Is a single-key upgrade authority a vulnerability?** Not by itself, but it is a single point of failure. Auditors and users treat it as a risk to disclose.

*Data: Solana mainnet and the public verified builds registry, 30 November 2026. Published by Orivions. Next update: early January 2027.*
