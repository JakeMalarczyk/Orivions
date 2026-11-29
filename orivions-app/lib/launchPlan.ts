// Backward launch planner used by /tools/solana-launch-planner.
// Every date comes from numbers already published on the site:
//  - audit phases: lib/auditTimeline (article "How long does a Solana audit take")
//  - marketing: start community and content work 4-8 weeks before launch
//    (FAQ on /solana-marketing-growth-agencies)
// Legal and infrastructure have no published durations, so they are tied to audit dates
// instead of inventing numbers: legal is booked together with the auditor (it can change the
// code in scope), infrastructure is ready before the fix review starts.
import { FIX_REVIEW_DAYS, planTimeline } from '@/lib/auditTimeline';
import type { AuditInput } from '@/lib/auditEstimate';

export type Need = 'audit' | 'legal' | 'infra' | 'marketing';

export const NEEDS: { id: Need; label: string; smartMatch: string }[] = [
  { id: 'audit', label: 'Security audit', smartMatch: 'an independent security audit' },
  { id: 'legal', label: 'Legal review (token terms, launch structure)', smartMatch: 'a legal review of token terms and launch structure' },
  { id: 'infra', label: 'RPC, indexing and monitoring', smartMatch: 'RPC, indexing and monitoring' },
  { id: 'marketing', label: 'Launch marketing and community', smartMatch: 'launch marketing and community' },
];

export const MARKETING_WEEKS: [number, number] = [4, 8];

export interface Step {
  need: Need | 'launch';
  title: string;
  note: string;
  /** [comfortable, latest] */
  dates: [Date, Date];
}

const DAY_MS = 86_400_000;
const minus = (d: Date, days: number) => new Date(d.getTime() - days * DAY_MS);

export function launchPlan(input: AuditInput, launch: Date, today: Date, needs: Need[]) {
  const audit = planTimeline(input, launch, today);
  const steps: Step[] = [];
  if (needs.includes('audit')) {
    steps.push({
      need: 'audit',
      title: 'Contact auditors',
      note: `Finding a firm, the wait for a start date, the review, fixes and the fix review take ${Math.round(audit.totalDays[0] / 7)} to ${Math.round(audit.totalDays[1] / 7)} weeks for this code.`,
      dates: audit.contactBy,
    });
  }
  if (needs.includes('legal')) {
    steps.push({
      need: 'legal',
      title: 'Ask a lawyer about token terms and launch structure',
      note: 'Book it together with the auditor: legal answers can change the code in scope, and a change after the audit means another review.',
      dates: audit.contactBy,
    });
  }
  if (needs.includes('marketing')) {
    steps.push({
      need: 'marketing',
      title: 'Start community and content work',
      note: `Many teams start ${MARKETING_WEEKS[0]} to ${MARKETING_WEEKS[1]} weeks before launch, so there is an audience on day one.`,
      dates: [minus(launch, MARKETING_WEEKS[1] * 7), minus(launch, MARKETING_WEEKS[0] * 7)],
    });
  }
  if (needs.includes('infra')) {
    steps.push({
      need: 'infra',
      title: 'RPC, indexing and monitoring in place',
      note: 'Have production infrastructure tested before the auditors re-check your fixes, so the last weeks go to the launch, not to setup.',
      dates: [minus(launch, FIX_REVIEW_DAYS[1]), minus(launch, FIX_REVIEW_DAYS[0])],
    });
  }
  steps.sort((a, b) => a.dates[0].getTime() - b.dates[0].getTime());
  steps.push({ need: 'launch', title: 'Mainnet launch', note: 'Your target date.', dates: [launch, launch] });
  return { steps, status: audit.status };
}
