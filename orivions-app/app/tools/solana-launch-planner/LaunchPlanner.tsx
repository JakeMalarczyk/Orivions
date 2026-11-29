'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Choice, Field } from '@/components/CalculatorControls';
import { trackEvent } from '@/lib/analytics';
import { COMPLEXITY, type AuditInput } from '@/lib/auditEstimate';
import { formatDate } from '@/lib/auditTimeline';
import { NEEDS, launchPlan, type Need } from '@/lib/launchPlan';

const VERDICT = {
  comfortable: { title: 'You have room', tone: 'border-ok/40' },
  tight: { title: 'Tight: start this week', tone: 'border-warn/50' },
  late: { title: 'Not realistic as planned', tone: 'border-danger/40' },
} as const;

const todayUtc = () => {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
};
// A step whose comfortable date has passed is due now; one whose latest date has passed is overdue.
function when(dates: [Date, Date]): string {
  const today = todayUtc();
  if (dates[1] < today) return 'Overdue';
  if (dates[0] < today) return 'Now';
  return formatDate(dates[0]);
}

function parseDate(v: string): Date | null {
  const d = new Date(`${v}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export default function LaunchPlanner() {
  const [launch, setLaunch] = useState('');
  const [lines, setLines] = useState(1500);
  const [complexity, setComplexity] = useState<AuditInput['complexity']>('standard');
  const [needs, setNeeds] = useState<Need[]>(['audit', 'legal', 'infra', 'marketing']);
  const [tracked, setTracked] = useState(false);

  const plan = useMemo(() => {
    const l = parseDate(launch);
    if (!l || needs.length === 0) return null;
    const today = todayUtc();
    const input: AuditInput = { lines, programs: 1, complexity, framework: 'anchor', integrations: 'none', fixReview: true, rush: false };
    return launchPlan(input, l, today, needs);
  }, [launch, lines, complexity, needs]);

  function onLaunch(v: string) {
    setLaunch(v);
    if (!tracked && v) {
      trackEvent('calculator_used', { label: 'launch-planner' });
      setTracked(true);
    }
  }
  function toggle(id: Need, on: boolean) {
    setNeeds((prev) => (on ? [...prev, id] : prev.filter((n) => n !== id)));
  }

  const brief = plan
    ? [
        `Mainnet launch planned for ${formatDate(parseDate(launch)!)}.`,
        needs.includes('audit') && `About ${lines.toLocaleString('en-US')} lines of Rust, ${COMPLEXITY.find((c) => c.id === complexity)!.label.toLowerCase()} protocol.`,
        `We need ${NEEDS.filter((n) => needs.includes(n.id)).map((n) => n.smartMatch).join(', ')}.`,
        ...plan.steps.filter((s) => s.need !== 'launch').map((s) => `${s.title}: ${when(s.dates) === 'Now' || when(s.dates) === 'Overdue' ? `as soon as possible (latest ${formatDate(s.dates[1])})` : `by ${formatDate(s.dates[0])}`}.`),
      ]
        .filter(Boolean)
        .join(' ')
    : '';

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <div className="space-y-5 rounded-2xl border border-line p-6">
        <Field label="Planned mainnet launch date">
          <input
            type="date"
            value={launch}
            onChange={(e) => onLaunch(e.target.value)}
            aria-label="Planned mainnet launch date"
            className="w-full rounded-lg border border-line px-3 py-2.5 text-sm"
          />
        </Field>
        <Field label="What do you still need before launch?">
          {NEEDS.map((n) => (
            <Check key={n.id} checked={needs.includes(n.id)} onChange={(v) => toggle(n.id, v)}>
              {n.label}
            </Check>
          ))}
        </Field>
        {needs.includes('audit') && (
          <>
            <Field label="Lines of Rust in scope" hint="Program code only, excluding tests and generated code.">
              <input
                type="number"
                min={0}
                max={50000}
                value={lines}
                onChange={(e) => setLines(Math.min(50000, Math.max(0, Number(e.target.value) || 0)))}
                aria-label="Lines of Rust in scope"
                className="w-32 rounded-lg border border-line px-3 py-2.5 text-sm tabular-nums"
              />
            </Field>
            <Field label="What kind of protocol?">
              <div className="grid gap-2 sm:grid-cols-2">
                {COMPLEXITY.map((c) => (
                  <Choice key={c.id} active={complexity === c.id} onClick={() => setComplexity(c.id)}>
                    <span className="font-semibold">{c.label}</span>
                    <span className="block text-xs text-gray-soft">{c.examples}</span>
                  </Choice>
                ))}
              </div>
            </Field>
          </>
        )}
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl bg-ink p-6 text-white" aria-live="polite">
          <div className="text-xs font-bold uppercase tracking-wide text-blue-light">Your launch plan</div>
          {!plan ? (
            <p className="mt-3 text-sm text-white/75">Pick your launch date and what you still need to see the latest date for each step.</p>
          ) : (
            <>
              {needs.includes('audit') && (
                <div className={`mt-3 rounded-xl border bg-white p-3 text-sm font-semibold text-ink ${VERDICT[plan.status].tone}`}>
                  {VERDICT[plan.status].title}
                </div>
              )}
              <ol className="mt-4 space-y-3">
                {plan.steps.map((s) => (
                  <li key={s.need} className="border-b border-white/10 pb-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold">{s.title}</span>
                      <span className="whitespace-nowrap text-sm tabular-nums text-blue-light">{s.need === 'launch' ? formatDate(s.dates[0]) : when(s.dates)}</span>
                    </div>
                    {s.need !== 'launch' && s.dates[1].getTime() !== s.dates[0].getTime() && (
                      <div className="mt-0.5 text-xs text-white/60">Latest: {formatDate(s.dates[1])}</div>
                    )}
                    <p className="mt-1 text-xs leading-relaxed text-white/70">{s.note}</p>
                  </li>
                ))}
              </ol>
              <Link
                href={`/smart-match?ref=launch-planner&need=${encodeURIComponent(brief.slice(0, 1000))}`}
                data-cta="smart-match-launch-planner"
                onClick={() => trackEvent('cta_click', { label: 'launch-planner' })}
                className="mt-5 block rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Get providers for this plan →
              </Link>
              <p className="mt-2 text-center text-xs text-white/60">Opens a brief with your plan filled in. Free for teams.</p>
            </>
          )}
          <p className="mt-5 text-xs leading-relaxed text-white/60">A planning range, not a booking. Nothing you enter leaves your browser until you send a brief.</p>
        </div>
      </div>
    </div>
  );
}
