// Read-only check of a Solana token mint: who can still change it. Uses public RPC data only.
// Used by /api/token-check and /tools/solana-token-check.
import { createHash } from 'node:crypto';
import { base58Decode, base58Encode, isOnCurve } from '@/lib/solanaProgram';

const RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
const METADATA_PROGRAM = 'metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s';
const SYSTEM_PROGRAM = '11111111111111111111111111111111';
const TOKEN_PROGRAMS = ['TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb'];

// wallet: an ordinary key. token-multisig: the token program's own M of N account.
// program-address: a PDA or an account owned by another program (multisig vault, governance, launchpad).
export type HolderKind = 'wallet' | 'token-multisig' | 'program-address';

export interface Authority {
  address: string;
  kind: HolderKind;
}

export interface Extension {
  id: string;
  label: string;
  detail: string;
  level: 'risk' | 'watch' | 'info';
}

export interface MintFacts {
  program: 'Token' | 'Token-2022';
  decimals: number;
  supply: string;
  mintAuthority: Authority | null;
  freezeAuthority: Authority | null;
  metadata: { checked: boolean; found: boolean; mutable?: boolean; updateAuthority?: Authority | null; source?: 'Metaplex' | 'Token-2022' };
  extensions: Extension[];
}

export type MintResult =
  | { status: 'ok'; facts: MintFacts }
  | { status: 'not-found' | 'not-a-token' | 'error'; message: string };

async function rpc<T>(method: string, params: unknown[]): Promise<T> {
  const res = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`rpc ${res.status}`);
  const json = (await res.json()) as { result?: T; error?: unknown };
  if (json.error || json.result === undefined) throw new Error('rpc error');
  return json.result;
}

interface ExtensionState {
  extension: string;
  state?: Record<string, unknown>;
}

interface ParsedAccount {
  owner: string;
  data:
    | [string, string]
    | {
        program: string;
        parsed: {
          type: string;
          info: {
            decimals: number;
            supply: string;
            mintAuthority: string | null;
            freezeAuthority: string | null;
            extensions?: ExtensionState[];
          };
        };
      };
}

const str = (v: unknown): string | null => (typeof v === 'string' && v ? v : null);

// Program derived address of the Metaplex metadata account for a mint.
export function metadataAddress(mint: Uint8Array): string | null {
  const program = base58Decode(METADATA_PROGRAM)!;
  for (let bump = 255; bump >= 0; bump--) {
    const hash = createHash('sha256')
      .update(Buffer.from('metadata'))
      .update(program)
      .update(mint)
      .update(Uint8Array.of(bump))
      .update(program)
      .update(Buffer.from('ProgramDerivedAddress'))
      .digest();
    if (!isOnCurve(hash)) return base58Encode(hash);
  }
  return null;
}

// Borsh layout of the Metaplex metadata account, read only as far as the is_mutable flag.
export function parseMetaplex(buf: Buffer): { updateAuthority: string; mutable: boolean } | null {
  try {
    let at = 1 + 32 + 32; // key, update authority, mint
    for (let i = 0; i < 3; i++) at += 4 + buf.readUInt32LE(at); // name, symbol, uri
    at += 2; // seller fee
    const hasCreators = buf.readUInt8(at);
    at += 1;
    if (hasCreators === 1) at += 4 + buf.readUInt32LE(at) * 34;
    at += 1; // primary sale happened
    const mutable = buf.readUInt8(at) === 1;
    return { updateAuthority: base58Encode(new Uint8Array(buf.subarray(1, 33))), mutable };
  } catch {
    return null;
  }
}

// Which kind of account holds each authority.
async function classify(addresses: string[]): Promise<Map<string, HolderKind>> {
  const unique = [...new Set(addresses)];
  const out = new Map<string, HolderKind>();
  if (!unique.length) return out;
  const res = await rpc<{ value: ({ owner: string; space?: number } | null)[] }>('getMultipleAccounts', [
    unique,
    { encoding: 'base64', dataSlice: { offset: 0, length: 0 } },
  ]);
  unique.forEach((address, i) => {
    const account = res.value[i];
    const bytes = base58Decode(address);
    if (account && TOKEN_PROGRAMS.includes(account.owner) && account.space === 355) out.set(address, 'token-multisig');
    else if (account && account.owner !== SYSTEM_PROGRAM) out.set(address, 'program-address');
    else out.set(address, bytes && isOnCurve(bytes) ? 'wallet' : 'program-address');
  });
  return out;
}

export function describeExtensions(list: ExtensionState[]): Extension[] {
  const out: Extension[] = [];
  for (const { extension, state = {} } of list) {
    if (extension === 'permanentDelegate' && str(state.delegate)) {
      out.push({ id: extension, level: 'risk', label: 'Permanent delegate', detail: 'One address can move or burn this token from any holder’s account.' });
    } else if (extension === 'transferHook') {
      if (str(state.programId)) {
        out.push({ id: extension, level: 'watch', label: 'Transfer hook', detail: 'Every transfer also runs another program, which can reject it.' });
      } else if (str(state.authority)) {
        out.push({ id: extension, level: 'watch', label: 'Transfer hook can be added', detail: 'No hook program is set today, but an authority can set one.' });
      }
    } else if (extension === 'transferFeeConfig') {
      const fee = state.newerTransferFee as { transferFeeBasisPoints?: number } | undefined;
      const percent = (fee?.transferFeeBasisPoints ?? 0) / 100;
      const canChange = Boolean(str(state.transferFeeConfigAuthority));
      if (percent > 0 || canChange) {
        out.push({
          id: extension,
          level: percent > 0 ? 'watch' : 'info',
          label: `Transfer fee: ${percent}%`,
          detail: canChange ? 'An authority can change the fee.' : 'The fee cannot be changed.',
        });
      }
    } else if (extension === 'defaultAccountState' && state.accountState === 'frozen') {
      out.push({ id: extension, level: 'risk', label: 'New accounts start frozen', detail: 'A holder cannot transfer until the freeze authority unfreezes the account.' });
    } else if (extension === 'pausableConfig' && str(state.authority)) {
      out.push({ id: extension, level: 'watch', label: state.paused ? 'Paused now' : 'Can be paused', detail: 'An authority can stop all transfers of this token.' });
    } else if (extension === 'nonTransferable') {
      out.push({ id: extension, level: 'watch', label: 'Non-transferable', detail: 'Holders cannot send this token to anyone.' });
    } else if (extension === 'scaledUiAmountConfig' && str(state.authority)) {
      out.push({ id: extension, level: 'info', label: 'Displayed balances can be rescaled', detail: 'An authority can change the multiplier that wallets show.' });
    } else if (extension === 'mintCloseAuthority' && str(state.closeAuthority)) {
      out.push({ id: extension, level: 'info', label: 'Mint can be closed', detail: 'An authority can close the mint once its supply is zero.' });
    }
  }
  return out;
}

export async function readMint(mint: string): Promise<MintResult> {
  const key = base58Decode(mint);
  if (!key) return { status: 'error', message: 'That does not look like a Solana address.' };
  try {
    const { value } = await rpc<{ value: ParsedAccount | null }>('getAccountInfo', [mint, { encoding: 'jsonParsed' }]);
    if (!value) return { status: 'not-found', message: 'No account with this address exists on Solana mainnet.' };
    const data = value.data;
    if (Array.isArray(data) || data.parsed?.type !== 'mint' || !TOKEN_PROGRAMS.includes(value.owner)) {
      return { status: 'not-a-token', message: 'This account exists but is not a token mint. Paste the mint address of a token.' };
    }
    const info = data.parsed.info;
    const extensions = info.extensions ?? [];

    let metadata: MintFacts['metadata'] = { checked: false, found: false };
    let updateAuthority: string | null = null;
    const own = extensions.find((e) => e.extension === 'tokenMetadata')?.state;
    if (own) {
      updateAuthority = str(own.updateAuthority);
      metadata = { checked: true, found: true, mutable: Boolean(updateAuthority), source: 'Token-2022' };
    } else {
      try {
        const pda = metadataAddress(key);
        if (pda) {
          const meta = await rpc<{ value: { data: [string, string]; owner: string } | null }>('getAccountInfo', [pda, { encoding: 'base64' }]);
          const parsed = meta.value?.owner === METADATA_PROGRAM ? parseMetaplex(Buffer.from(meta.value.data[0], 'base64')) : null;
          if (parsed) {
            updateAuthority = parsed.mutable ? parsed.updateAuthority : null;
            metadata = { checked: true, found: true, mutable: parsed.mutable, source: 'Metaplex' };
          } else {
            metadata = { checked: !meta.value, found: false };
          }
        }
      } catch {
        // Metadata is optional: the rest of the check still stands.
      }
    }

    const kinds = await classify([info.mintAuthority, info.freezeAuthority, updateAuthority].filter((a): a is string => Boolean(a)));
    const authority = (a: string | null): Authority | null => (a ? { address: a, kind: kinds.get(a) ?? 'program-address' } : null);
    if (metadata.found) metadata.updateAuthority = authority(updateAuthority);

    return {
      status: 'ok',
      facts: {
        program: data.program === 'spl-token-2022' ? 'Token-2022' : 'Token',
        decimals: info.decimals,
        supply: info.supply,
        mintAuthority: authority(info.mintAuthority),
        freezeAuthority: authority(info.freezeAuthority),
        metadata,
        extensions: describeExtensions(extensions),
      },
    };
  } catch {
    return { status: 'error', message: 'The Solana network did not answer in time. Try again in a moment.' };
  }
}
