// Market, pool and holder data for a Solana token from the CoinGecko API (onchain endpoints).
// Server only: the key is read from COINGECKO_API_KEY and never reaches the browser.

import { base58Decode } from '@/lib/solanaProgram';

const BASE = 'https://pro-api.coingecko.com/api/v3/onchain/networks/solana';

export interface Pool {
  address: string;
  name: string;
  dex: string;
  liquidityUsd: number | null;
  volume24hUsd: number | null;
  createdAt: string | null;
}

export interface Holder {
  rank: number;
  address: string;
  label: string | null;
  percent: number;
}

export interface Market {
  name: string | null;
  symbol: string | null;
  image: string | null;
  coingeckoId: string | null;
  priceUsd: number | null;
  fdvUsd: number | null;
  marketCapUsd: number | null;
  liquidityUsd: number | null;
  volume24hUsd: number | null;
  pools: Pool[];
  holderCount: number | null;
  top10Percent: number | null;
  developerPercent: number | null;
  gtScore: number | null;
  // CoinGecko's own authority flags, shown only to compare with the chain.
  mintFlag: 'yes' | 'no' | null;
  freezeFlag: 'yes' | 'no' | null;
  topHolders: Holder[];
  holderHistory: [string, number][];
  priceHistory: [number, number][];
}

export type MarketResult =
  | { status: 'ok'; data: Market; fetchedAt: string }
  | { status: 'not-listed' | 'unavailable' };

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const text = (v: unknown, max = 80): string | null => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);
const flag = (v: unknown): 'yes' | 'no' | null => (v === 'yes' || v === 'no' ? v : null);

type Json = Record<string, any>;

async function get(path: string, key: string): Promise<{ status: number; body: Json | null }> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { Accept: 'application/json', 'x-cg-pro-api-key': key },
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    return { status: res.status, body: res.ok ? ((await res.json()) as Json) : null };
  } catch {
    return { status: 0, body: null };
  }
}

export async function readMarket(mint: string): Promise<MarketResult> {
  const key = process.env.COINGECKO_API_KEY;
  if (!key) return { status: 'unavailable' };

  const [token, info, pools, holders, history] = await Promise.all([
    get(`/tokens/${mint}`, key),
    get(`/tokens/${mint}/info`, key),
    get(`/tokens/${mint}/pools?include=dex&sort=h24_volume_usd_desc`, key),
    get(`/tokens/${mint}/top_holders?holders=10`, key),
    get(`/tokens/${mint}/holders_chart?days=30`, key),
  ]);
  if (token.status === 404) return { status: 'not-listed' };
  const t: Json | undefined = token.body?.data?.attributes;
  if (!t) return { status: 'unavailable' };

  const i: Json = info.body?.data?.attributes ?? {};
  const dexNames = new Map<string, string>(
    ((pools.body?.included ?? []) as Json[]).filter((x) => x.type === 'dex').map((x) => [x.id, x.attributes?.name ?? x.id]),
  );
  // Ordered by 24h volume: ranking by reported depth puts pools with inflated, untraded reserves first.
  const poolList: Pool[] = ((pools.body?.data ?? []) as Json[])
    .map((p) => {
      const a: Json = p.attributes ?? {};
      const dex: string = p.relationships?.dex?.data?.id ?? '';
      return {
        address: String(a.address ?? ''),
        name: text(a.name) ?? 'Pool',
        dex: dexNames.get(dex) ?? dex,
        liquidityUsd: num(a.reserve_in_usd),
        volume24hUsd: num(a.volume_usd?.h24),
        createdAt: text(a.pool_created_at),
      };
    })
    .slice(0, 5);

  // Price history comes from the most traded pool, priced for this token.
  let priceHistory: [number, number][] = [];
  // The pool address comes from the API response, so check it before it goes into a URL.
  if (poolList[0] && base58Decode(poolList[0].address)) {
    const ohlcv = await get(`/pools/${poolList[0].address}/ohlcv/day?limit=30&token=${mint}`, key);
    priceHistory = ((ohlcv.body?.data?.attributes?.ohlcv_list ?? []) as number[][])
      .map((row): [number, number] => [row[0]!, row[4]!])
      .sort((a, b) => a[0] - b[0]);
  }

  return {
    status: 'ok',
    fetchedAt: new Date().toISOString(),
    data: {
      name: text(t.name),
      symbol: text(t.symbol, 20),
      image: typeof t.image_url === 'string' && t.image_url.startsWith('https://') ? t.image_url : null,
      coingeckoId: text(t.coingecko_coin_id),
      priceUsd: num(t.price_usd),
      fdvUsd: num(t.fdv_usd),
      marketCapUsd: num(t.market_cap_usd),
      liquidityUsd: num(t.total_reserve_in_usd),
      volume24hUsd: num(t.volume_usd?.h24),
      pools: poolList,
      holderCount: num(i.holders?.count),
      top10Percent: num(i.holders?.distribution_percentage?.top_10),
      developerPercent: num(i.developer_holding_percentage),
      gtScore: num(i.gt_score),
      mintFlag: flag(i.mint_authority),
      freezeFlag: flag(i.freeze_authority),
      topHolders: ((holders.body?.data?.attributes?.holders ?? []) as Json[]).slice(0, 10).map((h) => ({
        rank: num(h.rank) ?? 0,
        address: String(h.address ?? ''),
        label: text(h.label, 60),
        percent: num(h.percentage) ?? 0,
      })),
      holderHistory: ((history.body?.data?.attributes?.token_holders_list ?? []) as [string, number][]).slice(-31),
      priceHistory,
    },
  };
}
