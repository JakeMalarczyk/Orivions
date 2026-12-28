import { timingSafeEqual } from 'crypto';

// Constant-time check of "Authorization: Bearer <secret>" against a list of accepted secrets.
// Secrets shorter than 24 characters are never accepted.
export function bearerMatches(request: Request, secrets: (string | undefined)[]): boolean {
  const given = Buffer.from(request.headers.get('authorization') ?? '');
  let ok = false;
  for (const secret of secrets) {
    if (!secret || secret.length < 24) continue;
    const expected = Buffer.from(`Bearer ${secret}`);
    if (given.length === expected.length && timingSafeEqual(given, expected)) ok = true;
  }
  return ok;
}
