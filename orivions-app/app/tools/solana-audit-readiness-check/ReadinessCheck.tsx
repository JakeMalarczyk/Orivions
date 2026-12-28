'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Turnstile, { TURNSTILE_ENABLED, type TurnstileHandle } from '@/components/Turnstile';
import { trackEvent } from '@/lib/analytics';
import { READINESS_GROUPS, READINESS_ITEMS } from '@/lib/auditReadiness';

type Answer = 'yes' | 'partly' | 'no';

const OPTIONS: { id: Answer; label: string }[] = [
  { id: 'yes', label: 'Done' },
  { id: 'partly', label: 'Partly' },
  { id: 'no', label: 'Not yet' },
];

const POINTS: Record<Answer, number> = { yes: 1, partly: 0.5, no: 0 };

const BANDS = [
  { min: 85, title: 'Ready to book', text: 'You can ask auditors for quotes now. Send every firm the same brief so the numbers compare.' },
  { min: 60, title: 'Almost ready', text: 'Ask for quotes now and close the open items before the start date. Auditors will price the gaps in.' },
  { min: 0, title: 'Not ready yet', text: 'Fix the items below first. Booking now means paying auditors to wait for code, docs or tests.' },
];

const strip = (t: string) => t.replace(/\.$/, '');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Optional: the visitor asks for the result by email. Goes through /api/concierge (captcha,
// rate limit, admin notification) with source 'readiness-report'; a person sends the email.
function EmailResult({ summary }: { summary: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const captcha = useRef<TurnstileHandle>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const fail = (m: string) => { setStatus('error'); setError(m); };
    if (name.trim().length < 2) return fail('Enter your name.');
    if (!EMAIL_RE.test(email.trim())) return fail('Enter a valid email address.');
    if (!consent) return fail('Tick the box so we can email you.');
    if (TURNSTILE_ENABLED && !token) return fail('Checking that you are human, try again in a moment.');
    setStatus('loading');
    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, need: summary, needCategory: 'Security audit', source: 'readiness-report', captchaToken: token }),
      });
      if (res.status === 429) return fail('Too many requests. Try again later.');
      if (!res.ok) throw new Error('failed');
      trackEvent('concierge_submit', { label: 'readiness-report' });
      setStatus('success');
    } catch {
      fail('Your request did not go through. Try again in a minute, or write to jakub@orivions.com.');
    } finally {
      captcha.current?.reset();
    }
  }

  if (status === 'success') {
    return <p className="mt-5 rounded-xl bg-white/10 p-4 text-sm">Thanks. We will email your result and the fix list within one business day.</p>;
  }
  return (
    <form onSubmit={submit} noValidate className="mt-5 rounded-xl bg-white/10 p-4">
      <div className="text-sm font-semibold">Email me this result</div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" aria-label="Your name" className="mt-3 w-full rounded-lg px-3 py-2 text-sm text-ink" />
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoComplete="email" aria-label="Email" className="mt-2 w-full rounded-lg px-3 py-2 text-sm text-ink" />
      <label className="mt-2 flex gap-2 text-xs text-white/70">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-blue-light" />
        <span>Email me the result. Orivions may follow up once about an audit. See the <Link href="/privacy" className="underline">privacy policy</Link>.</span>
      </label>
      <Turnstile ref={captcha} onToken={setToken} action="readiness-report" className="mt-2" />
      <button type="submit" disabled={status === 'loading'} className="mt-3 w-full rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold disabled:opacity-60">
        {status === 'loading' ? 'Sending…' : 'Send me the result'}
      </button>
      {status === 'error' && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
    </form>
  );
}

export default function ReadinessCheck() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [tracked, setTracked] = useState(false);

  const answered = Object.keys(answers).length;
  const total = READINESS_ITEMS.length;
  const done = answered === total;
  const score = Math.round((READINESS_ITEMS.reduce((n, i) => n + (answers[i.title] ? POINTS[answers[i.title]!] : 0), 0) / total) * 100);
  const band = BANDS.find((b) => score >= b.min)!;
  const gaps = READINESS_ITEMS.filter((i) => answers[i.title] && answers[i.title] !== 'yes');

  const brief = done
    ? `Audit readiness check: ${score}% (${band.title}). ${gaps.length ? `Open items: ${gaps.map((g) => strip(g.title)).join('; ')}.` : 'No open items.'} Looking for audit quotes.`
    : '';

  function answer(title: string, value: Answer) {
    const next = { ...answers, [title]: value };
    setAnswers(next);
    if (!tracked && Object.keys(next).length === total) {
      trackEvent('calculator_used', { label: 'audit-readiness' });
      setTracked(true);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-8">
        {READINESS_GROUPS.map((g) => (
          <fieldset key={g.title}>
            <legend className="font-heading text-lg font-semibold">{g.title}</legend>
            <div className="mt-3 space-y-3">
              {g.items.map(([title, why]) => (
                <div key={title} className="rounded-2xl border border-line p-4">
                  <div className="font-semibold">{strip(title)}</div>
                  <p className="mt-1 text-sm text-gray">{why}</p>
                  <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label={strip(title)}>
                    {OPTIONS.map((o) => {
                      const active = answers[title] === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => answer(title, o.id)}
                          className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition sm:py-2 ${
                            active ? 'border-blue-deep bg-blue-deep text-white' : 'border-line text-ink hover:border-blue-light'
                          }`}
                        >
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-ink p-6 text-white" aria-live="polite">
          <div className="text-xs font-bold uppercase tracking-wide text-blue-light">Your readiness</div>
          {answered === 0 ? (
            <p className="mt-3 text-sm text-white/70">Answer the twelve items to see your score and what to fix before the audit.</p>
          ) : (
            <>
              <div className="mt-2 font-heading text-4xl font-semibold tabular-nums">{score}%</div>
              <p className="mt-1 text-sm text-white/70">
                {done ? 'All twelve items answered.' : `${answered} of ${total} answered.`}
              </p>
              {done && (
                <div className="mt-4 rounded-xl bg-white p-4 text-ink">
                  <div className="font-semibold">{band.title}</div>
                  <p className="mt-1 text-sm text-gray">{band.text}</p>
                </div>
              )}
              {gaps.length > 0 && (
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wide text-white/70">Fix before the start date</div>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {gaps.map((g) => (
                      <li key={g.title} className="flex gap-2">
                        <span className={answers[g.title] === 'no' ? 'text-danger' : 'text-warn'}>●</span>
                        <span>{strip(g.title)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
          {done && (
            <EmailResult
              summary={[
                `Audit readiness result: ${score}% (${band.title}).`,
                gaps.length ? `Open items: ${gaps.map((g) => `${strip(g.title)} (${answers[g.title] === 'no' ? 'not yet' : 'partly'})`).join('; ')}.` : 'No open items.',
              ].join(' ')}
            />
          )}
          <Link
            href={`/solana-audit-quotes?ref=audit-readiness${brief ? `&need=${encodeURIComponent(brief)}` : ''}#request`}
            data-cta="audit-quotes-readiness"
            className="mt-6 block rounded-xl bg-white px-5 py-3 whitespace-nowrap text-center text-sm font-semibold text-ink"
          >
            Get 3 audit quotes in 72 h →
          </Link>
          <p className="mt-3 text-center text-xs text-white/70">Free for teams. Your answers stay in your browser unless you ask us to email the result.</p>
        </div>
      </div>
    </div>
  );
}
