# Orivions

[Orivions](https://orivions.com) is a verified B2B marketplace for onchain teams. A team describes
what it needs, and a person at Orivions matches it with up to three human-verified auditors,
developers and agencies. It is free for clients. Providers pay a 10% success fee only on completed
work.

This repository is the website and admin panel behind orivions.com.

## What is in here

- **Marketplace.** Smart Match (plain-English brief, up to three suggested providers with a reason
  each), verified provider profiles, category pages, client and provider dashboards, and a small
  concierge flow for briefs that need a hand-picked answer.
- **Free tools.** Audit cost, dApp cost, audit timeline and launch planners, an audit readiness
  check, RFP generators, a Solana program upgrade authority checker and a token check that reads
  authorities from the chain.
- **Content.** Guides, a Solana glossary and data reports under `/research`, with structured data,
  a sitemap, RSS, `llms.txt` and `llms-full.txt`.
- **Admin (`/admin`).** Provider verification, lead handling, a CRM for client and provider
  outreach, campaign links with conversion counts, geo and live visitors, and an SEO and GEO
  workspace.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, Supabase (Postgres, Auth, row-level
security), Cloudflare Turnstile, the Anthropic API for matching, deployed on Vercel from `main`.

## Run it locally

```bash
npm install
cp .env.local.example .env.local   # at least the two public Supabase values
npm run dev                        # http://localhost:3000
```

Other scripts: `npm run typecheck`, `npm run lint`, `npm run build`.

The token check works with the public Solana RPC alone. Everything else needs a Supabase project:
run the files in `supabase/migrations/` in numeric order in the Supabase SQL editor. Every variable
is documented in `.env.local.example`. Keys that must stay server-side (the Supabase service role,
the Anthropic key, the Turnstile secret) never carry the `NEXT_PUBLIC_` prefix.

## How access is controlled

- Row-level security is on for every table. Admin access is decided in Postgres by
  `public.is_admin()`, backed by the `admins` table, and is granted only by SQL.
- Public form writes (contact, leads, newsletter, tracking) go through server routes that use the
  service role, verify a Turnstile token and are rate limited in Postgres.
- The AI routes build their prompts on the server. Clients send only their own input, with length
  and rate limits.
- Provider columns that grant status, such as `verified`, can only be changed by the service role.

## Layout

```
app/          routes, page content and API routes (app/api)
components/   shared UI
lib/          data access, blog and glossary content, SEO metadata, helpers
supabase/     SQL migrations
docs/         images used by the token check write-up
```

## Notes

- English only; there is no i18n layer.
- Posts live in `lib/blog.ts` and feed the blog, the sitemap, RSS and the `llms` files.
- A GitHub Action pings IndexNow after each production deploy, and a daily Vercel cron does the
  same for the sitemap.
