'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import type { TokenCheck as Result } from '@/app/api/token-check/route';
import { KIND_LABEL, usd, type Finding } from '@/lib/tokenFindings';
import type { Authority } from '@/lib/solanaToken';

const EXAMPLES = [
  { label: 'JUP', address: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN' },
  { label: 'USDC', address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v' },
  { label: 'PYUSD (Token-2022)', address: '2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo' },
];

const LEVEL: Record<Finding['level'], { label: string; card: string; badge: string }> = {
  risk: { label: 'Strong power', card: 'border-danger/40 bg-danger/5', badge: 'bg-danger text-white' },
  watch: { label: 'Check', card: 'border-blue-light/50 bg-blue-light/5', badge: 'bg-blue-deep text-white' },
  ok: { label: 'Closed', card: 'border-ok/40 bg-ok/5', badge: 'bg-ok text-white' },
  info: { label: 'Note', card: 'border-line', badge: 'bg-bg-soft text-gray' },
};
const ORDER: Finding['level'][] = ['risk', 'watch', 'info', 'ok'];

const short = (a: string) => `${a.slice(0, 4)}…${a.slice(-4)}`;
const explorer = (a: string) => `https://explorer.solana.com/address/${a}`;

function Address({ value }: { value: string }) {
  return (
    <a href={explorer(value)} target="_blank" rel="noopener nofollow" className="font-mono text-xs text-blue-deep">
      {short(value)}
    </a>
  );
}

function Control({ label, value }: { label: string; value: Authority | null }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-0">
      <dt className="text-sm font-semibold">{label}</dt>
      <dd className="text-right text-sm">
        {value ? (
          <>
            <span className="block">{KIND_LABEL[value.kind].replace(/^a /, '')}</span>
            <Address value={value.address} />
          </>
        ) : (
          <span className="text-gray">none</span>
        )}
      </dd>
    </div>
  );
}

function Spark({ values, label, format }: { values: number[]; label: string; format: (n: number) => string }) {
  if (values.length < 2) return null;
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 300},${56 - ((v - min) / range) * 52}`).join(' ');
  const change = ((values[values.length - 1]! - values[0]!) / (values[0] || 1)) * 100;
  return (
    <figure className="rounded-2xl border border-line p-4">
      <figcaption className="flex items-baseline justify-between gap-2 text-sm">
        <span className="font-semibold">{label}</span>
        <span className="text-xs text-gray">
          {change >= 0 ? '+' : ''}
          {change.toFixed(1)}%
        </span>
      </figcaption>
      <svg viewBox="0 0 300 60" className="mt-2 h-16 w-full text-blue-deep" role="img" aria-label={`${label}: from ${format(values[0]!)} to ${format(values[values.length - 1]!)}`}>
        <polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <p className="mt-1 flex justify-between text-xs text-gray-soft">
        <span>{format(values[0]!)}</span>
        <span>{format(values[values.length - 1]!)}</span>
      </p>
    </figure>
  );
}

function Attribution() {
  return (
    <p className="text-xs text-gray-soft">
      Market, pool and holder data:{' '}
      <a href="https://www.coingecko.com/en/api?utm_source=orivions&utm_medium=referral" target="_blank" rel="noopener" className="font-semibold text-blue-deep">
        Powered by CoinGecko API
      </a>
    </p>
  );
}

export default function TokenCheck() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');

  async function check(value: string) {
    setError('');
    setResult(null);
    if (!value) return setError('Paste a token mint address first.');
    setLoading(true);
    try {
      const res = await fetch('/api/token-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: value }),
      });
      const data = (await res.json()) as Result & { error?: string };
      if (!res.ok) setError(data.error ?? `The check failed on our side (code ${res.status}). Try again in a minute.`);
      else {
        setResult(data);
        trackEvent('calculator_used', { label: `token-check:${data.market.status}` });
        window.history.replaceState(null, '', `?mint=${data.address}`);
      }
    } catch {
      setError('Could not reach Orivions. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  // A shared link such as ?mint=... runs the check on load.
  useEffect(() => {
    const mint = new URLSearchParams(window.location.search).get('mint');
    if (!mint) return;
    const timer = setTimeout(() => {
      setAddress(mint);
      void check(mint);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function submit(e: FormEvent) {
    e.preventDefault();
    void check(address.trim());
  }

  const market = result?.market.status === 'ok' ? result.market.data : null;
  const findings = result ? [...result.findings].sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level)) : [];

  return (
    <div>
      <form onSubmit={submit} className="rounded-xl border border-line bg-white p-2 shadow-[0_20px_50px_-24px_rgb(var(--c-blue-deep)/0.35)] focus-within:border-blue-deep focus-within:ring-2 focus-within:ring-blue-deep/25">
        <label htmlFor="mint-address" className="sr-only">Solana token mint address</label>
        <textarea
          id="mint-address"
          rows={2}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Paste a Solana token mint address"
          autoComplete="off"
          spellCheck={false}
          className="block w-full resize-none break-all rounded-xl border-none p-4 font-mono text-sm leading-snug outline-none"
        />
        <div className="flex flex-col gap-3 px-3 pb-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-gray-soft">
            Try:{' '}
            {EXAMPLES.map((x) => (
              <button
                key={x.address}
                type="button"
                disabled={loading}
                onClick={() => {
                  setAddress(x.address);
                  void check(x.address);
                }}
                className="mr-3 font-semibold text-blue-deep"
              >
                {x.label}
              </button>
            ))}
          </span>
          <button type="submit" disabled={loading} className="whitespace-nowrap rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:py-2.5">
            {loading ? 'Checking…' : 'Check token'}
          </button>
        </div>
      </form>

      {error && <p className="mt-4 text-sm text-danger" role="alert">{error}</p>}

      {result && (
        <div className="mt-8 space-y-6" aria-live="polite">
          <div className="flex flex-wrap items-center gap-3">
            {market?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={market.image} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
            )}
            <div className="min-w-0">
              <h2 className="font-heading text-xl font-semibold">
                {market?.name ?? 'Token'} {market?.symbol && <span className="text-gray">{market.symbol}</span>}
              </h2>
              <p className="break-all font-mono text-xs text-gray-soft">{result.address}</p>
            </div>
          </div>

          {market ? (
            <div>
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Price', usd(market.priceUsd)],
                  ['Liquidity', usd(market.liquidityUsd)],
                  ['24h volume', usd(market.volume24hUsd)],
                  ['Holders', market.holderCount === null ? 'n/a' : market.holderCount.toLocaleString('en-US')],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-line p-4">
                    <dt className="text-xs uppercase tracking-wider text-gray-soft">{k}</dt>
                    <dd className="mt-1 font-heading text-lg font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2"><Attribution /></div>
            </div>
          ) : (
            <p className="rounded-2xl border border-line p-4 text-sm text-gray">
              {result.market.status === 'not-listed'
                ? 'CoinGecko has no market data for this mint yet. The chain facts below still apply.'
                : 'Market data is not available right now. The chain facts below were read directly from Solana.'}
            </p>
          )}

          <section>
            <h3 className="font-heading text-lg font-semibold">What stands out</h3>
            <ul className="mt-3 space-y-2">
              {findings.map((f) => (
                <li key={f.title} className={`rounded-2xl border p-4 ${LEVEL[f.level].card}`}>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${LEVEL[f.level].badge}`}>{LEVEL[f.level].label}</span>
                    <span className="font-semibold">{f.title}</span>
                  </p>
                  <p className="mt-1.5 text-sm text-ink">{f.detail}</p>
                  <p className="mt-1 text-xs text-gray-soft">Source: {f.source}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-heading text-lg font-semibold">Control, read from Solana</h3>
            <dl className="mt-3 rounded-2xl border border-line">
              <Control label="Mint authority" value={result.facts.mintAuthority} />
              <Control label="Freeze authority" value={result.facts.freezeAuthority} />
              {result.facts.metadata.found && <Control label="Metadata update authority" value={result.facts.metadata.updateAuthority ?? null} />}
              <div className="flex justify-between gap-3 px-4 py-3 text-sm">
                <dt className="font-semibold">Token program</dt>
                <dd>{result.facts.program}</dd>
              </div>
            </dl>
          </section>

          {market && (
            <>
              {(market.priceHistory.length > 1 || market.holderHistory.length > 1) && (
                <section>
                  <h3 className="font-heading text-lg font-semibold">Last 30 days</h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <Spark label="Price" values={market.priceHistory.map((p) => p[1])} format={usd} />
                    <Spark label="Holders" values={market.holderHistory.map((h) => h[1])} format={(n) => n.toLocaleString('en-US')} />
                  </div>
                </section>
              )}

              {market.pools.length > 0 && (
                <section>
                  <h3 className="font-heading text-lg font-semibold">Most traded pools (24h)</h3>
                  <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-line bg-bg-soft text-left text-xs uppercase text-gray-soft">
                          <th className="px-4 py-3 font-semibold">Pool</th>
                          <th className="px-4 py-3 font-semibold">Liquidity</th>
                          <th className="px-4 py-3 font-semibold">24h volume</th>
                          <th className="px-4 py-3 font-semibold">Since</th>
                        </tr>
                      </thead>
                      <tbody>
                        {market.pools.map((p) => (
                          <tr key={p.address} className="border-b border-line last:border-0">
                            <td className="px-4 py-3">
                              <span className="block font-semibold">{p.name}</span>
                              <span className="text-xs text-gray">{p.dex}</span>
                            </td>
                            <td className="px-4 py-3">{usd(p.liquidityUsd)}</td>
                            <td className="px-4 py-3">{usd(p.volume24hUsd)}</td>
                            <td className="px-4 py-3 text-xs">{p.createdAt?.slice(0, 10) ?? 'n/a'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {market.topHolders.length > 0 && (
                <section>
                  <h3 className="font-heading text-lg font-semibold">Top holders</h3>
                  <ol className="mt-3 rounded-2xl border border-line">
                    {market.topHolders.map((h) => (
                      <li key={h.address} className="border-b border-line px-4 py-2.5 last:border-0">
                        <p className="flex items-baseline justify-between gap-3 text-sm">
                          <span className="min-w-0 truncate">
                            <Address value={h.address} />
                            {h.label && <span className="ml-2 text-xs text-gray">{h.label}</span>}
                          </span>
                          <span className="font-semibold">{h.percent.toFixed(2)}%</span>
                        </p>
                        <div className="mt-1 h-1 rounded-full bg-bg-soft">
                          <div className="h-1 rounded-full bg-blue-deep" style={{ width: `${Math.min(100, h.percent)}%` }} />
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              <Attribution />
            </>
          )}

          <p className="text-xs text-gray-soft">
            Checked {result.checkedAt.slice(0, 16).replace('T', ' ')} UTC. This is public data, not a safety rating or investment advice. A token with every authority revoked can still lose all its value.
          </p>

          <div className="rounded-2xl bg-ink p-6 text-white">
            <h3 className="font-heading text-lg font-semibold">Is this your token?</h3>
            <p className="mt-2 text-sm text-white/70">
              If your protocol also runs its own program, check who can upgrade it, then plan the security review.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/tools/solana-program-check?ref=token" className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink">
                Check your program →
              </Link>
              <Link href="/tools/solana-audit-readiness-check" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white">
                Audit readiness check
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
