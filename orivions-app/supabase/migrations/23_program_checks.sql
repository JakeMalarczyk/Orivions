-- Log of upgrade authority checks from /tools/solana-program-check (public program addresses only).
-- No IP address, no user agent, no personal data. Written by the server with the service role;
-- RLS is on with no policies, so the public keys cannot read or write it.
create table if not exists public.program_checks (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  program_id text not null,
  status text not null,
  authority_kind text,
  verified_build boolean,
  security_txt boolean,
  ref text,
  cached boolean not null default false
);
create index if not exists program_checks_created_idx on public.program_checks (created_at desc);
create index if not exists program_checks_program_idx on public.program_checks (program_id);
alter table public.program_checks enable row level security;
revoke all on public.program_checks from anon, authenticated;
