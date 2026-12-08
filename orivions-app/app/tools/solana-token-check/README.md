# Solana token check (Long Tail hackathon entry)

Paste a mint address and see who can still change a token, next to what that puts at stake.

- Live: https://orivions.com/tools/solana-token-check
- Track: Analytics, Data & Media
- No signup, no wallet connection, no score and no "safe" verdict. Every finding names its source.

![Findings: control facts next to the money at stake](../../../docs/token-check/findings.png)

![30 day history, most traded pools and top holders](../../../docs/token-check/market.png)

## What was built from 1 December

Orivions already had a checker for the upgrade authority of Solana programs. The token check is new,
built on 8 December and separate from it:

| File | What it does |
| --- | --- |
| `app/tools/solana-token-check/` | Page and result view |
| `app/api/token-check/route.ts` | Server route, rate limits, 5 minute cache |
| `lib/solanaToken.ts` | Reads the mint, metadata and account kinds from Solana |
| `lib/coingeckoToken.ts` | Market, pool and holder data from CoinGecko API |
| `lib/tokenFindings.ts` | Combines both sources into plain findings |

It reuses the base58 and ed25519 helpers, the rate limiter and the page layout of the existing app.

## How CoinGecko API is used

Server side only, base `https://pro-api.coingecko.com/api/v3`, header `x-cg-pro-api-key`, network `solana`.

| Endpoint | Used for |
| --- | --- |
| `/onchain/networks/solana/tokens/{mint}` | Name, price, FDV, total liquidity, 24h volume |
| `/onchain/networks/solana/tokens/{mint}/info` | Holder count, top 10 share, authority flags to compare with the chain |
| `/onchain/networks/solana/tokens/{mint}/pools` | Most traded pools, their DEX, depth, volume and age |
| `/onchain/networks/solana/tokens/{mint}/top_holders` | Ten largest holders with labels |
| `/onchain/networks/solana/tokens/{mint}/holders_chart` | Holder count over 30 days |
| `/onchain/networks/solana/pools/{pool}/ohlcv/day` | 30 day price line from the most traded pool |

The data drives the findings: an authority that is still active is shown together with the liquidity it can
affect, liquidity is compared with fully diluted value, and holder concentration is flagged.

## How Solana is used

Read only calls to mainnet RPC:

- `getAccountInfo` (jsonParsed) for the mint: mint authority, freeze authority, Token or Token-2022, extensions
  (permanent delegate, transfer hook, transfer fee, default frozen state, pausable and others).
- The Metaplex metadata account (derived address) or Token-2022 metadata: can name and image still change.
- `getMultipleAccounts` for each authority: single wallet, token program multisig or program address.

## Run it

Needs Node 20 or newer.

```bash
git clone https://github.com/JakeMalarczyk/Orivions.git
cd Orivions/orivions-app
npm install
cp .env.example .env.local   # add COINGECKO_API_KEY
npm run dev
```

Open http://localhost:3000/tools/solana-token-check. Without a key the page still shows the facts read from
Solana. Supabase variables are not needed for this tool (they only enable the shared rate limit).

## Limits

- An address "controlled by a program" can be a multisig vault, governance or a launchpad. The check does
  not tell them apart or read signer thresholds.
- A "single wallet" is one key on chain. A custodian may split or guard it off chain, which the chain cannot show.
- Market lookups are limited to 100 new tokens per hour to protect the API quota. Chain facts keep working.
- Large holders can be exchanges, pools or treasuries.
- It does not read or review any program code, and it is not investment advice.

Market data: [Powered by CoinGecko API](https://www.coingecko.com/en/api?utm_source=orivions&utm_medium=referral).
