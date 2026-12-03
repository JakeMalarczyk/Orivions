import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { allowRequest } from '@/lib/rateLimit';
import { writeClient } from '@/lib/supabaseServer';
import { checkProgram, base58Decode, type ProgramCheck } from '@/lib/solanaProgram';

// Free tool: who can upgrade a Solana program. Public chain data only, no keys involved.
// Rate limited per IP (shared Postgres counter, see lib/rateLimit.ts).
// Each valid query is logged without IP or any personal data (supabase/migrations/23_program_checks.sql).

export const maxDuration = 30;

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const WINDOW_SECONDS = 3600;
const MAX_REQUESTS = 30;
const CACHE_MS = 10 * 60 * 1000;

// Per-instance cache: the same public program is not re-read for 10 minutes.
const cache = new Map<string, { at: number; result: ProgramCheck }>();

function cleanRef(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase().slice(0, 40);
  return /^[a-z0-9_-]+$/.test(v) ? v : null;
}

async function logCheck(result: ProgramCheck, ref: string | null, cached: boolean) {
  const db = writeClient();
  if (!db) return;
  try {
    await db.from('program_checks').insert({
      program_id: result.address,
      status: result.status,
      authority_kind: result.authorityKind ?? null,
      verified_build: result.verifiedBuild?.checked ? result.verifiedBuild.verified : null,
      security_txt: result.securityTxt?.checked ? result.securityTxt.found : null,
      ref,
      cached,
    });
  } catch {
    // Logging must never break the check.
  }
}

export async function POST(request: Request) {
  let body: { address?: unknown; ref?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  const address = typeof body.address === 'string' ? body.address.trim() : '';
  if (!address || address.length > 60) {
    return NextResponse.json({ error: 'Enter a program address.' }, { status: 400 });
  }
  if (!base58Decode(address)) {
    return NextResponse.json({ error: 'That does not look like a Solana address.' }, { status: 400 });
  }
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    const ip = (request.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0]!.trim();
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    if (!(await allowRequest(supabase, `program-check:${ip}`, MAX_REQUESTS, WINDOW_SECONDS))) {
      return NextResponse.json({ error: 'Too many checks from this connection. Try again later.' }, { status: 429 });
    }
  }
  const ref = cleanRef(body.ref);
  const hit = cache.get(address);
  if (hit && Date.now() - hit.at < CACHE_MS) {
    await logCheck(hit.result, ref, true);
    return NextResponse.json(hit.result, { headers: { 'Cache-Control': 'no-store' } });
  }
  const result = await checkProgram(address);
  if (result.status !== 'error') {
    if (cache.size > 500) cache.clear();
    cache.set(address, { at: Date.now(), result });
    await logCheck(result, ref, false);
  }
  return NextResponse.json(result, { headers: { 'Cache-Control': 'no-store' } });
}
