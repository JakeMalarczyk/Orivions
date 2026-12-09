-- Clients no longer read leads by email match (security audit, 9.12.2026).
-- Signup does not require email confirmation, so anyone could register with someone else's
-- address and read the messages sent from it. Providers and admins keep their own policies.
-- Applied in the Supabase SQL editor on 9.12.2026.
drop policy if exists "clients can view leads they submitted" on public.leads;
