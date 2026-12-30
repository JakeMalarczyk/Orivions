'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import { TELEGRAM_HANDLE, TELEGRAM_URL } from '@/lib/contact';
import type { ProgramCheck as Result } from '@/lib/solanaProgram';

const VERDICT = {
  'single-key': {
    label: 'Single key',
    short: 'One wallet signature can replace this program’s code.',
    title: 'A single key can replace this program',
    tone: 'border-danger/40 bg-danger/5',
    text: 'The upgrade authority is an ordinary wallet address. Whoever holds that key can push new code to this program at any time, with no delay and no second signer. If the key leaks, the program can be replaced.',
    ask: [
      'Move the authority to a multisig with signers on different devices.',
      'Add a timelock so users see a change before it runs.',
      'Rehearse one full upgrade through the new setup on devnet.',
    ],
  },
  'program-controlled': {
    label: 'Program address',
    short: 'Upgrades need a program, typically a multisig or governance. Check its threshold and signers.',
    title: 'The authority is controlled by another program',
    tone: 'border-blue-light/50 bg-blue-light/5',
    text: 'The authority is a program derived address, not a wallet. This is how multisig vaults and governance programs hold authority. This check cannot tell which one it is, or how many signers it needs, so ask the team.',
    ask: [
      'Which multisig or governance program holds it, and how many signers does it need?',
      'Is there a timelock, and how long is the delay?',
      'Who are the signers, and are they on separate devices?',
    ],
  },
  immutable: {
    label: 'Immutable',
    short: 'Nobody can change this program’s code.',
    title: 'The program cannot be upgraded',
    tone: 'border-ok/40 bg-ok/5',
    text: 'There is no upgrade authority, so the code is fixed. Nobody can replace it, and nobody can fix a bug in it either. That is safe only if the code was reviewed before it was frozen.',
    ask: [
      'Was the final code audited before the authority was removed?',
      'Is there a published verifiable build that matches the deployed code?',
      'What is the plan if a bug is found?',
    ],
  },
} as const;

export default function ProgramCheck() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    void run(address.trim());
  }

  async function run(target: string) {
    setError('');
    setResult(null);
    if (!target) return setError('Paste a program address first.');
    setLoading(true);
    try {
      const res = await fetch('/api/program-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: target, ref: new URLSearchParams(window.location.search).get('ref') ?? undefined }),
      });
      const data = (await res.json()) as Result & { error?: string };
      if (!res.ok) {
        setError(data.error ?? `The check failed on our side (code ${res.status}). Try again in a minute.`);
      } else {
        setResult(data);
        trackEvent('calculator_used', { label: `program-check:${data.authorityKind ?? data.status}` });
      }
    } catch {
      setError('Could not reach Orivions. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  // A shared link (?program=<address>) opens with the check already run.
  useEffect(() => {
    const program = new URLSearchParams(window.location.search).get('program')?.trim();
    if (!program) return;
    const timer = setTimeout(() => {
      setAddress(program);
      void run(program);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const verdict = result?.status === 'ok' || result?.status === 'not-upgradeable' ? VERDICT[result.authorityKind ?? 'immutable'] : null;

  return (
    <div>
      <form onSubmit={submit} className="rounded-xl border border-line bg-white p-2 shadow-[0_20px_50px_-24px_rgb(var(--c-blue-deep)/0.35)] focus-within:border-blue-deep focus-within:ring-2 focus-within:ring-blue-deep/25">
        <label htmlFor="program-address" className="sr-only">Solana program address</label>
        <textarea
          id="program-address"
          rows={2}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Paste a Solana program address, for example the program ID from your Anchor.toml"
          autoComplete="off"
          spellCheck={false}
          className="block w-full resize-none break-all rounded-xl border-none p-4 font-mono text-sm leading-snug outline-none"
        />
        <div className="flex flex-col gap-3 px-3 pb-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-gray-soft">Reads public mainnet data. We log only the program address and the result.</span>
          <button type="submit" disabled={loading} className="whitespace-nowrap rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 sm:py-2.5">
            {loading ? 'Checking…' : 'Check program'}
          </button>
        </div>
      </form>

      <p className="mt-4 text-sm text-gray">
        <Link href="/research/solana-upgrade-authority" className="text-blue-deep">
          44% of 690 verified Solana programs can be upgraded by a single key
        </Link>
        .
      </p>

      {error && <p className="mt-4 text-sm text-danger">{error}</p>}

      {result && !verdict && result.message && (
        <p className="mt-6 rounded-2xl border border-line p-5 text-sm text-gray">{result.message}</p>
      )}

      {result && verdict && (
        <div className="mt-6 space-y-4">
          <div className={`rounded-2xl border p-6 ${verdict.tone}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-soft">Upgrade control: {verdict.label}</p>
            <h2 className="mt-1 font-heading text-xl font-semibold">{verdict.title}</h2>
            <p className="mt-2 text-[15px] font-medium leading-relaxed text-ink">{verdict.short}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-ink">{verdict.text}</p>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-[auto_1fr]">
              <dt className="font-semibold">Program</dt>
              <dd className="break-all font-mono text-xs">{result.address}</dd>
              {result.authority && (
                <>
                  <dt className="font-semibold">Upgrade authority</dt>
                  <dd className="break-all font-mono text-xs">{result.authority}</dd>
                </>
              )}
              {result.lastDeployTime && (
                <>
                  <dt className="font-semibold">Last deployed</dt>
                  <dd>{result.lastDeployTime}</dd>
                </>
              )}
              {result.securityTxt && (
                <>
                  <dt className="font-semibold">security.txt</dt>
                  <dd>
                    {!result.securityTxt.checked ? (
                      'Could not be checked right now'
                    ) : result.securityTxt.found ? (
                      <>
                        Yes{result.securityTxt.name ? `, ${result.securityTxt.name}` : ''}
                        {result.securityTxt.contacts && (
                          <span className="block break-all font-mono text-xs text-gray">{result.securityTxt.contacts.join(' · ')}</span>
                        )}
                        {result.securityTxt.policy && /^https:\/\//.test(result.securityTxt.policy) && (
                          <a href={result.securityTxt.policy} target="_blank" rel="noopener nofollow" className="block break-all text-xs text-blue-deep">
                            Security policy
                          </a>
                        )}
                      </>
                    ) : (
                      <>
                        No.{' '}
                        <a
                          href="https://github.com/neodyme-labs/solana-security-txt"
                          target="_blank"
                          rel="noopener"
                          className="text-blue-deep"
                        >
                          How to add security.txt
                        </a>
                      </>
                    )}
                  </dd>
                </>
              )}
              {result.verifiedBuild && (
                <>
                  <dt className="font-semibold">Verified build</dt>
                  <dd>
                    {!result.verifiedBuild.checked ? (
                      'Could not be checked right now'
                    ) : result.verifiedBuild.verified ? (
                      <>
                        Yes, listed in the public Solana verified builds registry
                        {result.verifiedBuild.repoUrl && (
                          <a href={result.verifiedBuild.repoUrl} target="_blank" rel="noopener nofollow" className="block break-all text-xs text-blue-deep">
                            {result.verifiedBuild.repoUrl.replace(/^https:\/\//, '')}
                          </a>
                        )}
                      </>
                    ) : (
                      'No, not listed in the public Solana verified builds registry'
                    )}
                  </dd>
                </>
              )}
              {result.auditStatus && (
                <>
                  <dt className="font-semibold">Audit reports in repo</dt>
                  <dd>
                    {!result.auditStatus.checked ? (
                      'Not checked: no public GitHub repo in the verified build, or GitHub did not answer'
                    ) : result.auditStatus.found ? (
                      <>
                        Found{result.auditStatus.folderUrl ? ' an audits folder' : ' audit files'} in the public repo
                        <span className="block text-xs text-gray">Published by the team. Orivions did not read or verify these reports.</span>
                        {result.auditStatus.folderUrl && (
                          <a href={result.auditStatus.folderUrl} target="_blank" rel="noopener nofollow" className="block break-all text-xs text-blue-deep">
                            {result.auditStatus.folderUrl.replace(/^https:\/\//, '')}
                          </a>
                        )}
                        {result.auditStatus.reports?.map((r) => (
                          <a key={r.url} href={r.url} target="_blank" rel="noopener nofollow" className="block break-all text-xs text-blue-deep">
                            {r.name}
                          </a>
                        ))}
                      </>
                    ) : (
                      <>
                        No audit folder or report file found in the repo. That does not mean the program was not audited.{' '}
                        <Link href="/tools/solana-audit-cost-calculator" className="text-blue-deep">
                          Estimate an audit cost
                        </Link>
                      </>
                    )}
                  </dd>
                </>
              )}
            </dl>
          </div>

          {result.authorityKind === 'single-key' && (
            <p className="text-[15px] leading-relaxed text-ink">
              To fix this, read{' '}
              <Link href="/blog/solana-program-upgrade-authority-multisig" className="text-blue-deep">
                how to move the upgrade authority to a multisig
              </Link>
              .
            </p>
          )}

          <div className="rounded-2xl border border-line p-6">
            <h3 className="font-semibold">What to ask or do</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink">
              {verdict.ask.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-ink p-6 text-white">
            <h3 className="font-heading text-lg font-semibold">Preparing an audit or a release?</h3>
            <p className="mt-2 text-sm text-white/70">
              Send a brief and get a shortlist of verified Solana auditors and dev shops. Free for teams.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/smart-match?ref=checker" className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink">
                Get a shortlist →
              </Link>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white">
                Ask on Telegram {TELEGRAM_HANDLE}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
