// Read-only check of a Solana program: who can upgrade it. Uses public RPC data only.
// Used by /api/program-check and /tools/solana-program-check.

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export const UPGRADEABLE_LOADER = 'BPFLoaderUpgradeab1e11111111111111111111111';

export function base58Decode(s: string): Uint8Array | null {
  if (!s || s.length < 32 || s.length > 44) return null;
  let n = BigInt(0);
  for (const ch of s) {
    const i = ALPHABET.indexOf(ch);
    if (i < 0) return null;
    n = n * BigInt(58) + BigInt(i);
  }
  const bytes: number[] = [];
  while (n > BigInt(0)) {
    bytes.unshift(Number(n & BigInt(255)));
    n >>= BigInt(8);
  }
  let zeros = 0;
  for (const ch of s) {
    if (ch === '1') zeros++;
    else break;
  }
  const out = new Uint8Array(zeros + bytes.length);
  out.set(bytes, zeros);
  return out.length === 32 ? out : null;
}

export function base58Encode(bytes: Uint8Array): string {
  let n = BigInt(0);
  for (const b of bytes) n = (n << BigInt(8)) | BigInt(b);
  let s = '';
  while (n > BigInt(0)) {
    s = ALPHABET[Number(n % BigInt(58))] + s;
    n /= BigInt(58);
  }
  for (const b of bytes) {
    if (b === 0) s = '1' + s;
    else break;
  }
  return s;
}

// Whether 32 bytes are a valid ed25519 point. A normal wallet key is on the curve;
// a program derived address (PDA) never is.
const P = BigInt(2) ** BigInt(255) - BigInt(19);
const D = (-BigInt(121665) * modPow(BigInt(121666), P - BigInt(2), P)) % P;
function modPow(b: bigint, e: bigint, m: bigint): bigint {
  let r = BigInt(1);
  b %= m;
  while (e > BigInt(0)) {
    if (e & BigInt(1)) r = (r * b) % m;
    b = (b * b) % m;
    e >>= BigInt(1);
  }
  return r;
}
export function isOnCurve(bytes: Uint8Array): boolean {
  let y = BigInt(0);
  for (let i = 31; i >= 0; i--) y = (y << BigInt(8)) | BigInt(bytes[i]!);
  y &= (BigInt(1) << BigInt(255)) - BigInt(1);
  if (y >= P) return false;
  const u = (y * y - BigInt(1) + P) % P;
  const v = (D * y * y + BigInt(1)) % P;
  const x2 = (u * modPow(v, P - BigInt(2), P)) % P;
  if (x2 === BigInt(0)) return true;
  return modPow(x2, (P - BigInt(1)) / BigInt(2), P) === BigInt(1);
}

export type AuthorityKind = 'single-key' | 'program-controlled' | 'immutable';

export interface SecurityTxt {
  checked: boolean;
  found: boolean;
  name?: string;
  contacts?: string[];
  policy?: string;
}

export interface VerifiedBuild {
  checked: boolean;
  verified: boolean;
  repoUrl?: string;
}

export interface AuditStatus {
  checked: boolean;
  found: boolean;
  /** Public GitHub folder with audit reports, when one was found. */
  folderUrl?: string;
  /** Up to 8 report file names from that folder. */
  reports?: { name: string; url: string }[];
}

export interface ProgramCheck {
  status: 'ok' | 'not-found' | 'not-a-program' | 'not-upgradeable' | 'error';
  address: string;
  authority?: string;
  authorityKind?: AuthorityKind;
  lastDeploySlot?: number;
  lastDeployTime?: string;
  securityTxt?: SecurityTxt;
  verifiedBuild?: VerifiedBuild;
  auditStatus?: AuditStatus;
  message?: string;
}

const RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';

async function rpc<T>(method: string, params: unknown[]): Promise<T | null> {
  const res = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`rpc ${res.status}`);
  const json = (await res.json()) as { result?: T; error?: unknown };
  if (json.error) throw new Error('rpc error');
  return json.result ?? null;
}

interface AccountValue {
  executable: boolean;
  owner: string;
  data: [string, string];
}

async function account(address: string, length: number): Promise<AccountValue | null> {
  const r = await rpc<{ value: AccountValue | null }>('getAccountInfo', [
    address,
    { encoding: 'base64', dataSlice: { offset: 0, length } },
  ]);
  return r?.value ?? null;
}

function bytesOf(v: AccountValue): Uint8Array {
  return new Uint8Array(Buffer.from(v.data[0], 'base64'));
}

// security.txt (solana-security-txt crate) is embedded in the program binary between two markers:
// key\0value\0 pairs. It only exists in ProgramData, so the whole account is read. Failure is not fatal.
const SEC_BEGIN = Buffer.from('=======BEGIN SECURITY.TXT V1=======\0');
const SEC_END = Buffer.from('=======END SECURITY.TXT V1=======');

export function parseSecurityTxt(buf: Buffer): SecurityTxt {
  const start = buf.indexOf(SEC_BEGIN);
  if (start < 0) return { checked: true, found: false };
  const from = start + SEC_BEGIN.length;
  const end = buf.indexOf(SEC_END, from);
  if (end < 0) return { checked: true, found: false };
  const parts = buf.subarray(from, end).toString('utf8').split('\0');
  const fields: Record<string, string> = {};
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const k = parts[i]!.trim();
    if (k) fields[k] = parts[i + 1]!.trim();
  }
  const clip = (v: string | undefined, n: number) => (v ? v.slice(0, n) : undefined);
  const contacts = (fields.contacts ?? '')
    .split(',')
    .map((c) => c.trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 6);
  return { checked: true, found: true, name: clip(fields.name, 80), contacts: contacts.length ? contacts : undefined, policy: clip(fields.policy, 200) };
}

async function readSecurityTxt(programData: string): Promise<SecurityTxt> {
  try {
    const res = await fetch(RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getAccountInfo', params: [programData, { encoding: 'base64' }] }),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    if (!res.ok) return { checked: false, found: false };
    const json = (await res.json()) as { result?: { value?: AccountValue | null } };
    const v = json.result?.value;
    if (!v) return { checked: false, found: false };
    return parseSecurityTxt(Buffer.from(v.data[0], 'base64'));
  } catch {
    return { checked: false, found: false };
  }
}

// Public Solana verified builds registry. A 404 means "not in the registry".
async function readVerifiedBuild(address: string): Promise<VerifiedBuild> {
  try {
    const res = await fetch(`https://verify.osec.io/status/${address}`, {
      signal: AbortSignal.timeout(6000),
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (res.status === 404) return { checked: true, verified: false };
    if (!res.ok) return { checked: false, verified: false };
    const j = (await res.json()) as { is_verified?: boolean; repo_url?: string };
    const repo = typeof j.repo_url === 'string' && /^https:\/\//.test(j.repo_url) ? j.repo_url.slice(0, 200) : undefined;
    return { checked: true, verified: j.is_verified === true, repoUrl: j.is_verified === true ? repo : undefined };
  } catch {
    return { checked: false, verified: false };
  }
}


// Looks for an "audits" folder (or audit report files in the root) in the public GitHub repo of the verified build.
// This only shows what the team published in the repo. It is not a statement about whether the program was audited.
interface GhItem {
  name: string;
  type: string;
  html_url: string;
}

async function ghList(path: string): Promise<GhItem[] | null> {
  const res = await fetch(`https://api.github.com/repos/${path}`, {
    signal: AbortSignal.timeout(5000),
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'orivions-program-check' },
    next: { revalidate: 21600 },
  });
  if (!res.ok) return null;
  const j = (await res.json()) as unknown;
  return Array.isArray(j) ? (j as GhItem[]) : null;
}

async function readAuditStatus(repoUrl: string | undefined): Promise<AuditStatus> {
  const m = repoUrl?.match(/^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?(?:[/?#]|$)/);
  if (!m) return { checked: false, found: false };
  const slug = `${m[1]}/${m[2]}`;
  try {
    const root = await ghList(`${slug}/contents`);
    if (!root) return { checked: false, found: false };
    const folder = root.find((i) => i.type === 'dir' && /^audits?$/i.test(i.name));
    if (folder) {
      const inside = await ghList(`${slug}/contents/${folder.name}`);
      const reports = (inside ?? [])
        .filter((i) => i.type === 'file' && /\.(pdf|md)$/i.test(i.name) && /^https:\/\/github\.com\//.test(i.html_url))
        .slice(0, 8)
        .map((i) => ({ name: i.name.slice(0, 100), url: i.html_url }));
      return { checked: true, found: true, folderUrl: folder.html_url, reports: reports.length ? reports : undefined };
    }
    const files = root
      .filter((i) => i.type === 'file' && /^(security[-_ ]?)?audit.*\.(pdf|md)$/i.test(i.name) && /^https:\/\/github\.com\//.test(i.html_url))
      .slice(0, 8)
      .map((i) => ({ name: i.name.slice(0, 100), url: i.html_url }));
    if (files.length) return { checked: true, found: true, reports: files };
    return { checked: true, found: false };
  } catch {
    return { checked: false, found: false };
  }
}

// The extras (deploy date, security.txt, verified build) must never hold back the main answer:
// the public RPC can be slow for them, and the API route is cut off after 30 seconds.
function within<T>(ms: number, work: Promise<T>, fallback: T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<T>((resolve) => {
    timer = setTimeout(() => resolve(fallback), ms);
  });
  return Promise.race([work.catch(() => fallback), limit]).finally(() => clearTimeout(timer));
}

async function deployDate(slot: number): Promise<string | undefined> {
  // The deploy slot can be a skipped slot with no block time, so try a few later ones.
  for (let i = 0; i < 4; i++) {
    try {
      const t = await rpc<number>('getBlockTime', [slot + i]);
      if (typeof t === 'number') return new Date(t * 1000).toISOString().slice(0, 10);
    } catch {
      // The block time is a nice extra, not required.
    }
  }
  return undefined;
}

export async function checkProgram(address: string): Promise<ProgramCheck> {
  const key = base58Decode(address);
  if (!key) return { status: 'error', address, message: 'That does not look like a Solana address.' };
  try {
    const prog = await account(address, 36);
    if (!prog) return { status: 'not-found', address, message: 'No account with this address exists on Solana mainnet.' };
    if (!prog.executable) {
      return { status: 'not-a-program', address, message: 'This account exists but is not a program (it may be a wallet, token or data account).' };
    }
    if (prog.owner !== UPGRADEABLE_LOADER) {
      return {
        status: 'not-upgradeable',
        address,
        authorityKind: 'immutable',
        message: 'This is a built-in or older-loader program. It has no upgrade authority, so its code is fixed.',
      };
    }
    const pd = base58Encode(bytesOf(prog).slice(4, 36));
    const data = await account(pd, 45);
    if (!data) return { status: 'error', address, message: 'The program data account could not be read.' };
    const d = bytesOf(data);
    const slot = Number(new DataView(d.buffer, d.byteOffset + 4, 8).getBigUint64(0, true));
    const hasAuthority = d[12] === 1;
    const [lastDeployTime, securityTxt, verifiedBuild] = await Promise.all([
      within<string | undefined>(4000, deployDate(slot), undefined),
      within<SecurityTxt>(8000, readSecurityTxt(pd), { checked: false, found: false }),
      within<VerifiedBuild>(6000, readVerifiedBuild(address), { checked: false, verified: false }),
    ]);
    const auditStatus = await within<AuditStatus>(7000, readAuditStatus(verifiedBuild.repoUrl), { checked: false, found: false });
    if (!hasAuthority) {
      return { status: 'ok', address, authorityKind: 'immutable', lastDeploySlot: slot, lastDeployTime, securityTxt, verifiedBuild, auditStatus };
    }
    const authBytes = d.slice(13, 45);
    return {
      status: 'ok',
      address,
      authority: base58Encode(authBytes),
      authorityKind: isOnCurve(authBytes) ? 'single-key' : 'program-controlled',
      lastDeploySlot: slot,
      lastDeployTime,
      securityTxt,
      verifiedBuild,
      auditStatus,
    };
  } catch {
    return { status: 'error', address, message: 'The Solana network did not answer in time. Try again in a moment.' };
  }
}
