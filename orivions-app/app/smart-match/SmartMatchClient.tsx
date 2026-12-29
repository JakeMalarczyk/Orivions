'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import Turnstile, { TURNSTILE_ENABLED, type TurnstileHandle } from '@/components/Turnstile';
import ConciergeForm from '@/components/ConciergeForm';
import { trackEvent } from '@/lib/analytics';
import PageHero from '@/components/PageHero';
import { EarlyAccessBadge } from '@/components/EarlyAccess';

// Shape returned by /api/smart-match, a public subset of the Company row
// (the server deliberately never exposes fields like referral_code here).
interface MatchProvider {
  id: string;
  name: string;
  category: string;
  description: string | null;
  verified: boolean;
  slug?: string | null;
}

interface Match {
  provider: MatchProvider;
  reason: string;
}

const EXAMPLES = [
  { label: 'Smart contract audit', text: 'I need a smart contract auditor for a lending protocol, budget $5k, need it in 2 weeks.' },
  { label: 'Marketing for NFT launch', text: 'Looking for a growth marketing agency to help launch our NFT collection to consumers.' },
  { label: 'Legal / DAO structuring', text: 'Need a legal advisor to help structure our DAO and token launch, based in the EU.' },
];

// 22-second company film. preload="none": only the poster loads until someone presses play.
function Film() {
  return (
    <video
      controls
      playsInline
      preload="none"
      width={1920}
      height={1080}
      // Largest element on mobile (LCP): 960px WebP, 20 KB instead of a 114 KB JPEG.
      // page.tsx preloads the same URL with high priority; keep the two in sync.
      poster="/films/one-form-poster.webp"
      aria-label="22-second video: one form instead of 20 emails"
      className="mx-auto mb-8 h-auto w-full max-w-md rounded-2xl border border-line"
    >
      <source src="/films/one-form.mp4" type="video/mp4" />
    </video>
  );
}

export default function SmartMatchClient({ autoMatch }: { autoMatch: boolean }) {
  // Tools such as the audit cost calculator link here with ?need= prefilled.
  // Read on the client after mount (not via useSearchParams) so the page stays fully
  // server-rendered and nothing shifts when the form hydrates.
  const [need, setNeed] = useState('');
  useEffect(() => {
    // Deferred one tick so state is never set synchronously inside the effect.
    const t = setTimeout(() => {
      const prefill = new URLSearchParams(window.location.search).get('need');
      if (prefill) setNeed(prefill.slice(0, 1000));
    }, 0);
    return () => clearTimeout(t);
  }, []);
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const captcha = useRef<TurnstileHandle>(null);
  // Shown when matching finds nothing or fails, or when the visitor asks for a person.
  const [showConcierge, setShowConcierge] = useState(false);

  // Early access: every shortlist is hand-picked by the Orivions team.
  if (!autoMatch) {
    return (
      <>
      <PageHero
        align="center"
        eyebrow="Smart Match · Early access"
        title="Describe what you need. We'll find your match."
        lede="During early access, every shortlist is hand-picked by our team: up to three verified Solana providers that fit your scope, budget and timeline, with a reason for each."
      />
      <div className="mx-auto max-w-2xl px-8 pb-20 pt-12 text-center">
        <Film />
        <div>
          <ConciergeForm
            need={need.trim()}
            source="smart-match"
            title="Tell us about your project"
            text="Scope, stage, budget and timeline help us pick well. You will get your shortlist by email, usually within two business days. Free for teams, no obligation."
          />
        </div>
        <ol className="mx-auto mt-8 grid max-w-xl gap-3 text-left text-sm text-gray sm:grid-cols-3">
          <li className="rounded-xl border border-line p-4">
            <b className="block text-ink">1. Send your brief</b>
            Two minutes, no account needed.
          </li>
          <li className="rounded-xl border border-line p-4">
            <b className="block text-ink">2. We pick</b>
            A person checks fit, availability and price range.
          </li>
          <li className="rounded-xl border border-line p-4">
            <b className="block text-ink">3. You choose</b>
            Talk to the providers you like. Free for teams.
          </li>
        </ol>
      </div>
      </>
    );
  }

  async function runMatch() {
    setErrorMsg('');
    setMatches(null);
    setShowConcierge(false);
    if (!need.trim()) {
      setErrorMsg('Tell us a bit about what you need first.');
      return;
    }
    if (TURNSTILE_ENABLED && !captchaToken) {
      setErrorMsg('Checking that you are human, try again in a moment.');
      return;
    }

    setLoading(true);
    try {
      // The server builds the prompt and fetches providers itself; the client
      // sends only the raw project description (audit finding 2.4).
      const res = await fetch('/api/smart-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ need: need.trim(), captchaToken }),
      });
      if (res.status === 403) {
        setErrorMsg('We could not confirm you are human. Please try again.');
        return;
      }
      if (res.status === 429) {
        setErrorMsg('Too many requests. Give it a minute and try again.');
        return;
      }
      if (!res.ok) throw new Error('API request failed');
      trackEvent('smart_match_submit');
      const data = (await res.json()) as { matches: { provider: Match['provider']; reason: string }[] };

      if (!data.matches?.length) {
        setErrorMsg('No strong automatic match for that yet. Send us the brief below and a person will hand-pick providers for you.');
        setShowConcierge(true);
      } else {
        setMatches(data.matches);
      }
    } catch {
      setErrorMsg('Automatic matching is unavailable right now. Send us the brief below and a person will hand-pick providers for you.');
      setShowConcierge(true);
    } finally {
      setLoading(false);
      captcha.current?.reset();
    }
  }

  return (
    <>
    <PageHero
      align="center"
      eyebrow="Smart Match"
      title="Describe what you need. We'll find your match."
      lede="No browsing categories. Tell us about your project in plain English and AI recommends the right verified providers."
    />
    <div className="mx-auto max-w-2xl px-8 pb-20 pt-12 text-center">
      <Film />
      <div className="rounded-xl border border-line bg-white p-2 text-left shadow-[0_20px_50px_-24px_rgb(var(--c-blue-deep)/0.35)] focus-within:border-blue-deep focus-within:ring-2 focus-within:ring-blue-deep/25">
        <textarea
          value={need}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setNeed(e.target.value)}
          placeholder="e.g. I need someone to audit my Solana lending protocol before mainnet launch. Budget around $5-8k, need it done in 2 weeks."
          rows={4}
          className="w-full resize-none rounded-xl border-none p-4 text-sm outline-none"
        />
        <div className="flex items-center justify-between px-3 pb-2 pt-1">
          <span className="text-xs text-gray-soft">Be specific: budget, timeline, and scope help a lot.</span>
          <button
            onClick={runMatch}
            disabled={loading}
            className="whitespace-nowrap rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? 'Matching…' : 'Find my match'}
          </button>
        </div>
      </div>

      <Turnstile ref={captcha} onToken={setCaptchaToken} action="smart-match" className="mt-3 flex justify-center" />

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.label}
            onClick={() => setNeed(ex.text)}
            className="rounded-full border border-line px-3.5 py-3 text-xs text-gray sm:py-2 hover:border-blue-light hover:text-blue-deep"
          >
            {ex.label}
          </button>
        ))}
      </div>

      {errorMsg && <p className="mt-6 text-sm text-danger">{errorMsg}</p>}

      {matches && (
        <div className="mt-8 space-y-3.5 text-left">
          <p className="text-center text-xs text-gray-soft">
            {matches.length} match{matches.length > 1 ? 'es' : ''} for your project
          </p>
          {matches.map((m, i) => (
            <div
              key={m.provider.id}
              className={`rounded-2xl border p-5 ${i === 0 ? 'border-blue-light/50 bg-blue-light/5' : 'border-line'}`}
            >
              <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-white">
                {i === 0 ? 'Best match' : `#${i + 1}`}
              </span>
              <div className="mt-2 flex items-start justify-between gap-2">
                <div>
                  <div className="text-base font-semibold">{m.provider.name}</div>
                  <div className="text-xs font-semibold text-blue-deep">{m.provider.category}</div>
                </div>
                {m.provider.verified && (
                  <span className="rounded-full bg-ok/10 px-2 py-0.5 text-xs font-bold text-ok">
                    ✓ Verified
                  </span>
                )}
              </div>
              <div className="mt-3 rounded-lg bg-bg-soft p-3 text-sm text-gray">
                <b className="text-ink">Why this match:</b> {m.reason}
              </div>
              <Link
                href={m.provider.slug ? `/providers/${m.provider.slug}` : '/smart-match'}
                className="mt-3 inline-block rounded-lg border border-line px-4 py-2 text-xs font-semibold hover:border-blue-light"
              >
                View full profile →
              </Link>
            </div>
          ))}
        </div>
      )}

      {showConcierge ? (
        <div className="mt-8">
          <ConciergeForm need={need.trim()} source="smart-match" />
        </div>
      ) : (
        <p className="mt-8 text-sm text-gray">
          Prefer a person to pick for you?{' '}
          <button onClick={() => setShowConcierge(true)} className="-my-2 py-2.5 font-semibold text-blue-deep">
            Get a hand-picked shortlist
          </button>
        </p>
      )}

      <p className="mt-8 text-xs text-gray-soft">
        Matches are AI-generated suggestions based on provider profiles. Always review a
        provider&apos;s portfolio before hiring.
      </p>
    </div>
    </>
  );
}
