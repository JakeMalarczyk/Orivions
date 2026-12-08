import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { allowRequest } from '@/lib/rateLimit';
import { base58Decode } from '@/lib/solanaProgram';
import { readMint, type MintFacts } from '@/lib/solanaToken';
import { readMarket, type MarketResult } from '@/lib/coingeckoToken';
import { buildFindings, type Finding } from '@/lib/tokenFindings';

// Free tool: who can still change a Solana token, next to its market and holder data.
// Chain facts come from public RPC, market data from the CoinGecko API (server-side key).
// Rate limited per IP, and market lookups are also limited in total to protect the API quota.

export const maxDuration = 30;

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const WINDOW_SECONDS = 3600;
const MAX_PER_IP = 30;
// rate_limit_hit() accepts at most 100 per window. Each market lookup costs up to 6 API calls.
const MAX_MARKET_LOOKUPS = 100;
const CACHE_MS = 5 * 60 * 1000;

export interface TokenCheck {
  address: string;
  checkedAt: string;
  facts: MintFacts;
  market: MarketResult;
  findings: Finding[];
}

const cache = new Map<string, { at: number; result: TokenCheck }>();
const noStore = { 'Cache-Control': 'no-store' };

export async function POST(request: Request) {
  let body: { address?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  const address = typeof body.address === 'string' ? body.address.trim() : '';
  if (!address || address.length > 60) {
    return NextResponse.json({ error: 'Enter a token mint address.' }, { status: 400 });
  }
  if (!base58Decode(address)) {
    return NextResponse.json({ error: 'That does not look like a Solana address.' }, { status: 400 });
  }
  const supabase = SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
  if (supabase) {
    const ip = (request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0]!.trim();
    if (!(await allowRequest(supabase, `token-check:${ip}`, MAX_PER_IP, WINDOW_SECONDS))) {
      return NextResponse.json({ error: 'Too many checks from this connection. Try again later.' }, { status: 429 });
    }
  }
  const hit = cache.get(address);
  if (hit && Date.now() - hit.at < CACHE_MS) {
    return NextResponse.json(hit.result, { headers: noStore });
  }
  const mint = await readMint(address);
  if (mint.status !== 'ok') {
    return NextResponse.json({ error: mint.message }, { status: mint.status === 'error' ? 502 : 404, headers: noStore });
  }
  // Only real token mints count here. Over the limit the chain facts are still returned.
  const withinQuota = !supabase || (await allowRequest(supabase, 'token-check:market', MAX_MARKET_LOOKUPS, WINDOW_SECONDS));
  const market: MarketResult = withinQuota ? await readMarket(address) : { status: 'unavailable' };
  const result: TokenCheck = {
    address,
    checkedAt: new Date().toISOString(),
    facts: mint.facts,
    market,
    findings: buildFindings(mint.facts, market),
  };
  // Do not keep a result with missing market data: the next request should try again.
  if (market.status !== 'unavailable') {
    if (cache.size > 500) cache.clear();
    cache.set(address, { at: Date.now(), result });
  }
  return NextResponse.json(result, { headers: noStore });
}
