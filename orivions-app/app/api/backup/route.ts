import { NextResponse } from 'next/server';
import { timingSafeEqual } from 'crypto';

// Weekly data export (the Supabase Free plan has no backups).
//
// GET /api/backup with "Authorization: Bearer <CRM_SYNC_SECRET>" returns every table and
// view the API exposes in the public schema as JSON: { exported_at, tables: { name: rows[] } }.
// It reads with the service role key, so it must never be callable without the secret.
// Auth users (logins, passwords) live in the auth schema and are not part of this export.

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const PAGE = 1000;

function authorized(request: Request): boolean {
  const secret = process.env.CRM_SYNC_SECRET;
  if (!secret || secret.length < 24) return false;
  const given = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request: Request) {
  if (!authorized(request)) return NextResponse.json({ ok: false }, { status: 401 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 500 });
  const headers = { apikey: key, Authorization: `Bearer ${key}` };

  // The PostgREST root lists every exposed table and view.
  const spec = await fetch(`${url}/rest/v1/`, { headers, cache: 'no-store' });
  if (!spec.ok) return NextResponse.json({ ok: false, error: 'schema' }, { status: 502 });
  const names = Object.keys(((await spec.json()) as { definitions?: Record<string, unknown> }).definitions ?? {}).sort();

  const tables: Record<string, unknown[]> = {};
  const errors: Record<string, number> = {};
  for (const name of names) {
    const rows: unknown[] = [];
    for (let from = 0; ; from += PAGE) {
      const res = await fetch(`${url}/rest/v1/${encodeURIComponent(name)}?select=*`, {
        headers: { ...headers, Range: `${from}-${from + PAGE - 1}`, 'Range-Unit': 'items' },
        cache: 'no-store',
      });
      if (!res.ok) {
        errors[name] = res.status;
        break;
      }
      const page = (await res.json()) as unknown[];
      rows.push(...page);
      if (page.length < PAGE) break;
    }
    tables[name] = rows;
  }

  return NextResponse.json(
    { ok: true, exported_at: new Date().toISOString(), counts: Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, v.length])), errors, tables },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
