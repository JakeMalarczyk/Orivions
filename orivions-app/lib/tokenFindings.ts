// Puts the two sources side by side: control facts from the chain, money and holders from CoinGecko.
// Findings are plain statements with their source. There is deliberately no score or "safe" verdict.
import type { Authority, MintFacts } from '@/lib/solanaToken';
import type { Market, MarketResult } from '@/lib/coingeckoToken';

export interface Finding {
  level: 'risk' | 'watch' | 'ok' | 'info';
  title: string;
  detail: string;
  source: 'Solana' | 'CoinGecko' | 'Solana + CoinGecko';
}

export const KIND_LABEL: Record<Authority['kind'], string> = {
  wallet: 'a single wallet',
  'token-multisig': 'a token program multisig',
  'program-address': 'a program address',
};

export function usd(n: number | null): string {
  if (n === null) return 'n/a';
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  if (n >= 1) return `$${n.toFixed(2)}`;
  return `$${n.toPrecision(3)}`;
}

function control(power: string, can: string, cannot: string, a: Authority | null, atStake: string): Finding {
  if (!a) return { level: 'ok', title: `${power} is revoked`, detail: cannot, source: 'Solana' };
  return {
    level: a.kind === 'wallet' ? 'risk' : 'watch',
    title: `${power}: ${KIND_LABEL[a.kind]}`,
    detail: `${can}${atStake}`,
    source: atStake ? 'Solana + CoinGecko' : 'Solana',
  };
}

export function buildFindings(facts: MintFacts, market: MarketResult): Finding[] {
  const m: Market | null = market.status === 'ok' ? market.data : null;
  const atStake = m?.liquidityUsd ? ` Pools currently hold ${usd(m.liquidityUsd)} of liquidity for this token.` : '';
  const out: Finding[] = [
    control('Mint authority', 'It can create new tokens and dilute every holder.', 'Nobody can create more of this token.', facts.mintAuthority, atStake),
    control('Freeze authority', 'It can freeze any holder’s token account, which blocks selling.', 'Nobody can freeze holder accounts.', facts.freezeAuthority, atStake),
  ];

  for (const e of facts.extensions) out.push({ level: e.level, title: e.label, detail: e.detail, source: 'Solana' });

  const meta = facts.metadata;
  if (meta.found && meta.mutable && meta.updateAuthority) {
    out.push({ level: 'info', title: `Name and image can change: ${KIND_LABEL[meta.updateAuthority.kind]}`, detail: `The ${meta.source} metadata is still mutable.`, source: 'Solana' });
  } else if (meta.found) {
    out.push({ level: 'ok', title: 'Name and image are fixed', detail: `The ${meta.source} metadata cannot be changed.`, source: 'Solana' });
  }

  if (!m) return out;

  if (m.liquidityUsd !== null && m.fdvUsd) {
    const share = (m.liquidityUsd / m.fdvUsd) * 100;
    out.push({
      level: share < 2 ? 'watch' : 'info',
      title: `Liquidity is ${share < 0.01 ? 'under 0.01' : share.toFixed(share < 1 ? 2 : 1)}% of fully diluted value`,
      detail: `${usd(m.liquidityUsd)} in pools against ${usd(m.fdvUsd)}.${share < 2 ? ' A large sale would move the price a lot.' : ''}`,
      source: 'CoinGecko',
    });
  }
  if (m.top10Percent !== null) {
    out.push({
      level: m.top10Percent >= 50 ? 'watch' : 'info',
      title: `Top 10 holders own ${m.top10Percent.toFixed(1)}%`,
      detail: 'This can include exchanges, pools and locked or treasury accounts, so check the addresses before drawing conclusions.',
      source: 'CoinGecko',
    });
  }
  const deepest = m.pools[0];
  if (deepest?.liquidityUsd && m.liquidityUsd && deepest.liquidityUsd / m.liquidityUsd >= 0.8) {
    out.push({
      level: 'watch',
      title: 'Most liquidity sits in one pool',
      detail: `${deepest.name} on ${deepest.dex} holds at least 80% of it.`,
      source: 'CoinGecko',
    });
  }

  const mismatch = [
    m.mintFlag && (m.mintFlag === 'yes') !== Boolean(facts.mintAuthority) ? 'mint authority' : null,
    m.freezeFlag && (m.freezeFlag === 'yes') !== Boolean(facts.freezeAuthority) ? 'freeze authority' : null,
  ].filter(Boolean);
  if (mismatch.length) {
    out.push({
      level: 'info',
      title: 'The two sources differ',
      detail: `CoinGecko’s flag for ${mismatch.join(' and ')} does not match the chain right now. The chain value shown here was read just now.`,
      source: 'Solana + CoinGecko',
    });
  }
  return out;
}
