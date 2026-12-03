# How long do Solana audits really take? Data from 76 public audit reports (2022-2026)

**Short answer:** In 76 public Solana audit reports, the review window had a median of 9.5 calendar days. Half of the audits fell between 5 and 18 days; 12% took more than four weeks. Incremental reviews of an earlier audited codebase had a median of 5 days. These figures cover the review itself, not booking, waiting for a slot or the fix review.

## Key numbers

| Review window (calendar days) | Audits | Share |
| --- | --- | --- |
| Up to 7 days | 29 | 38% |
| 8 to 14 days | 21 | 28% |
| 15 to 28 days | 17 | 22% |
| More than 28 days | 9 | 12% |
| **Total** | **76** | **100%** |

- **Median 9.5 days**, middle half 5 to 18 days, range 1 to 108 days.
- **Incremental reviews** (new version or a single change to code the same firm audited before): 20 reports, median 5 days.
- **Effort vs calendar time** (22 reports that state person-weeks):

| Effort | Reports | Median review window |
| --- | --- | --- |
| Up to 1.25 person-weeks | 8 | 4 days |
| 1.25 to 2.5 person-weeks | 6 | 8.5 days |
| More than 2.5 person-weeks | 8 | 22.5 days |

## What this means when you plan an audit

- A focused review of one program usually fits in one to two weeks of calendar time.
- Large or multi-program protocols take three to eight weeks; the longest cases in the data were a staking pool, perpetual exchanges, leveraged yield trading and cross-chain infrastructure.
- Add the time around the review: finding and booking a firm, waiting for a slot, fixing findings and the fix review. Our planning guide: [how long does a Solana audit take](/blog/how-long-does-a-solana-audit-take)

## Method

1. **Sources:** public audit report repositories of four established audit firms that state the audit period in the report (42, 21, 10 and 3 audits per firm). Reports dated April 2022 to September 2026.
2. **Included:** reports on Solana programs (Rust, Anchor or native) with a stated start and end date of the review.
3. **Excluded (25):** reports without a stated period (11), non-Solana or mixed EVM and Solana code, fix reviews only, fuzz testing without manual review, one report whose end date precedes its start date, and duplicate reports of the same engagement.
4. **Review window:** calendar days from the stated start to the stated end, both days included.
5. **Incremental reviews** are reported separately and are not in the 76.

Data (review start, review end, calendar days, person-weeks if stated, full audit or incremental review): [solana-audit-durations-2026-11.csv](/research/data/solana-audit-durations-2026-11.csv). Firm and project names are left out.

## Limits

- **Published reports only.** Firms publish a subset of their work, and 55% of the sample comes from one firm.
- **Calendar days are not effort.** Two engineers for one week and one engineer for two weeks can show the same window.
- **Firms define the period differently** (primary review only, or including a kick-off). We used the dates as stated.
- **No prices.** Public reports do not state fees, so this data says nothing about cost.

## FAQ

**How long does a Solana smart contract audit take?** In public reports, the review itself usually takes 5 to 18 calendar days, with a median of 9.5. Large protocols can take more than a month.

**Does a re-audit take as long as the first audit?** No. Incremental reviews of previously audited code had a median of 5 days in this data.

**Why does my audit take months if the review is two weeks?** Most of the time goes into booking and waiting for a slot, then fixing findings and the fix review.

*Data: 76 public Solana audit reports, collected 30 November 2026. Published by Orivions.*
