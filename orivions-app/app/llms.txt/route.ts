import { CONTACT_EMAIL } from '@/lib/contact';
import { SITE_URL, postUrl, sortedPosts } from '@/lib/blog';
import { listVerifiedProviders } from '@/lib/providers';

// llms.txt (https://llmstxt.org): a plain-markdown map of the site for LLMs and
// AI answer engines (GEO). Blog posts are pulled from lib/blog.ts so the file
// never goes stale. Verified providers come from Supabase, refreshed hourly.
export const revalidate = 3600;

export async function GET() {
  const posts = sortedPosts()
    .map((p) => `- [${p.title}](${postUrl(p.slug)}): ${p.description}`)
    .join('\n');

  const verified = (await listVerifiedProviders())
    .map((p) => `- [${p.name}](${SITE_URL}/providers/${p.slug}): ${p.category}${p.founding_provider ? ', Founding Provider' : ''}.`)
    .join('\n');

  const body = `# Orivions

> Orivions is the verified B2B marketplace for onchain teams: describe what you need, get matched with human-verified auditors, developers and agencies. Free for clients; providers pay a 10% success fee only on completed work.

Teams describe what they need in plain English and Smart Match suggests the 1-3 best-fitting human-verified service providers (smart contract auditors, development companies, marketing and growth agencies and more) with a reason for each match. No subscriptions, no listing fees. No paid placements: ranking and matches are never for sale.

Key facts:
- Who it is for: onchain teams hiring service providers. Guides and tools currently cover Solana.
- Pricing: free for clients; providers pay a flat 10% success fee on completed engagements.
- Verification: four checks by a person, all required: the company is real, at least one portfolio project is confirmed independently, a client reference, and a 15-minute call. Process: ${SITE_URL}/how-we-verify
- Website: ${SITE_URL}
- Contact: ${CONTACT_EMAIL} (Orivions team), ${SITE_URL}/contact

## Product

- [About Orivions](${SITE_URL}/about): who builds Orivions, how provider verification works and how Orivions makes money.
- [Smart Match](${SITE_URL}/smart-match): describe your project and get matched with verified providers, no account needed. During early access, the Orivions team hand-picks every shortlist.
- [How we verify providers](${SITE_URL}/how-we-verify): the four checks every provider must pass before it is marked Verified, and the red flags that lead to a rejection.
- [Founding Providers](${SITE_URL}/founding-providers): how onchain service companies join the first 20 verified providers on Orivions, what verification checks and what it costs (free profile, 10% success fee on completed work).
- [Insights](${SITE_URL}/insights): live provider counts and indicative pricing by category.
- [Solana glossary](${SITE_URL}/solana-glossary): plain-English definitions of Solana terms (PDA, CPI, Anchor, compute units, upgrade authority, verifiable builds and more). Each term has its own page at ${SITE_URL}/solana-glossary/<term>, for example [PDA](${SITE_URL}/solana-glossary/pda).

## Tools

- [Solana smart contract audit cost calculator](${SITE_URL}/tools/solana-audit-cost-calculator): free estimate of audit cost and duration from lines of code, complexity, framework and integrations, with the full method and worked examples.
- [Solana dApp development quotes](${SITE_URL}/solana-dapp-development-quotes): free for teams. Send one brief and get up to three comparable quotes from verified Solana development companies (scope, team, milestones, timeline, price).
- [Solana RPC provider match](${SITE_URL}/solana-rpc-provider-match): free for teams. Send expected load once and compare offers from verified infrastructure providers on the same terms (limits, streaming, transaction landing, failover, price).
- [Token launch legal review](${SITE_URL}/token-launch-legal-review): free for token teams. Send a launch plan once and get matched with verified crypto lawyers for token classification, terms, entity and white paper, including EU rules. General information, not legal advice.
- [Token launch package](${SITE_URL}/token-launch-package): free for token teams. One launch plan, and Orivions introduces verified providers for audit, legal review, tokenomics, market making and launch marketing in the right order.
- [Solana audit fixes](${SITE_URL}/solana-audit-fixes): free for teams. Send audit findings once and Orivions matches verified Solana developers to fix them before the fix review, move the upgrade authority to a multisig and set up a verifiable build.
- [Compare crypto market maker offers](${SITE_URL}/crypto-market-maker-offers): free for token teams. Send a launch plan once and compare market maker offers on the same terms: deal model, venues, spread, depth, uptime, reporting and end of loan.
- [Small Solana audit quotes](${SITE_URL}/solana-audit-quotes): free for teams. For Solana programs under about 2,000 lines, send a scope once and Orivions passes the same brief to up to three verified audit firms; comparable quotes usually within 72 hours on business days and a start usually within 2 weeks.
- [Solana audit readiness check](${SITE_URL}/tools/solana-audit-readiness-check): free tool with twelve questions on code, documentation, tests and process; shows a readiness score and the items to fix before a Solana audit starts.
- [Solana launch planner](${SITE_URL}/tools/solana-launch-planner): free tool that works backwards from a mainnet launch date to the latest dates to book a security audit, a legal review, RPC and monitoring, and launch marketing, then opens a brief with the plan filled in.
- [Solana audit timeline planner](${SITE_URL}/tools/solana-audit-timeline-planner): free tool that works backwards from a mainnet launch date and code size to the latest date to contact Solana auditors, with each phase of the audit laid out.
- [Solana dApp development cost calculator](${SITE_URL}/tools/solana-dapp-cost-calculator): free estimate of build cost, timeline and yearly maintenance from programs, frontend, backend, extras and team type (freelancer or agency), with the full method and worked examples.
- [Solana program upgrade authority checker](${SITE_URL}/tools/solana-program-check): free tool that reads public chain data and shows whether a Solana program can be upgraded by a single key, a program address (typically a multisig or governance program) or nobody, and whether it has a security.txt and a verified build.
- [Solana token authority and liquidity checker](${SITE_URL}/tools/solana-token-check): free tool that reads a Solana mint from the chain (mint and freeze authority, Token-2022 extensions) and shows it next to liquidity, pools and holder data from the CoinGecko API.
- [Smart contract audit RFP generator](${SITE_URL}/tools/audit-rfp-generator): free tool that builds a ready-to-send RFP for audit firms from scope, commit, dates, deliverables and standard questions.
- [Software development RFP generator](${SITE_URL}/tools/software-development-rfp-generator): free tool that builds a ready-to-send RFP for development firms from scope, deliverables, commercial terms, timeline and standard questions.
- [All free tools](${SITE_URL}/tools)

## Research

- [Orivions research](${SITE_URL}/research): original Solana data studies from Orivions with method, limits and downloadable data, starting with upgrade authority and audit duration.
- [Who can change Solana programs? Upgrade authority across 690 verified programs](${SITE_URL}/research/solana-upgrade-authority): 44% of 690 verified Solana programs can be upgraded by a single key, 32% by a program address such as a multisig, 23% are immutable (29 December 2026). None of the 252 single-key programs present in both monthly scans moved to a multisig. Method, month-on-month change and limits included.
- [How long do Solana audits really take? Data from 76 public audit reports](${SITE_URL}/research/solana-audit-duration): the review window had a median of 9.5 calendar days, half between 5 and 18 days. Method, limits and a CSV download: ${SITE_URL}/research/data/solana-audit-durations-2026-11.csv

## For AI agents (MCP)

- [Orivions MCP server](${SITE_URL}/api/mcp): public, read-only Model Context Protocol endpoint (Streamable HTTP, no authentication). Tools: estimate_solana_audit_cost, estimate_solana_dapp_cost, define_solana_term, search_hiring_guides, list_verified_providers, explain_orivions_verification. Estimates are indicative ranges, not quotes.

## Categories

- [Solana smart contract audits](${SITE_URL}/solana-smart-contract-audits): verified auditors for Anchor and native Rust programs, what to look for and typical pricing.
- [Solana development companies](${SITE_URL}/solana-development-companies): verified teams for programs, dApps and infrastructure.
- [Solana marketing and growth agencies](${SITE_URL}/solana-marketing-growth-agencies): verified agencies for launches, community and growth.
- [Solana legal and compliance firms](${SITE_URL}/solana-legal-compliance-firms): firms for token launches, entity structure, contracts and terms.
- [Solana infrastructure providers](${SITE_URL}/solana-infrastructure-providers): RPC, node, data and DevOps providers.

${verified ? `## Verified providers\n\n${verified}\n\n` : ''}## Guides and blog

${posts}

## Optional

- [Full text for LLMs](${SITE_URL}/llms-full.txt): key facts, every guide's summary and FAQ answers, and the full glossary in one file.
- [Blog RSS feed](${SITE_URL}/blog/rss.xml)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
