-- Security audit 28.12.2026: a verified provider could change its name, website or account type
-- and keep the "Verified" badge (the person-checked company is no longer the one on the page).
-- Now, for anyone who is not service_role or an admin:
--   * changing name or website removes verified and asks for a new verification;
--   * account_type can no longer be changed after the account is created.
-- verified/featured/founding_provider stay guarded as before (migration 08).
-- "https://www.Acme.xyz/" and "acme.xyz" are the same site: only a real change removes the badge.
create or replace function public.site_key(w text)
returns text language sql immutable set search_path = public as $$
  select lower(regexp_replace(btrim(coalesce(w, '')), '^https?://(www\.)?|/+$', '', 'gi'))
$$;

create or replace function public.prevent_privileged_column_changes()
returns trigger as $$
declare
  privileged boolean := coalesce(auth.role() = 'service_role', false) or coalesce(public.is_admin(), false);
begin
  if (new.verified is distinct from old.verified)
     or (new.featured is distinct from old.featured)
     or (new.featured_until is distinct from old.featured_until)
     or (new.founding_provider is distinct from old.founding_provider) then
    if not privileged then
      raise exception 'verified/featured/founding_provider can only be changed by an administrator';
    end if;
  end if;

  if not privileged then
    if new.account_type is distinct from old.account_type then
      raise exception 'account_type cannot be changed';
    end if;
    if old.verified
       and (lower(btrim(new.name)) is distinct from lower(btrim(old.name))
            or public.site_key(new.website) is distinct from public.site_key(old.website)) then
      new.verified := false;
      new.verification_requested := true;
    end if;
  end if;
  return new;
end;
$$ language plpgsql security definer set search_path = public;
