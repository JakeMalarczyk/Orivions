-- Traffic quality (3.12.2026). /api/track now drops automated visits and China-direct hits.
-- Existing China page views with no source were scrapers (zero clicks or conversions, bursts of dozens
-- within an hour): they are marked medium = 'suspect' instead of being deleted, and every admin
-- function that reads page_views skips them, so the Traffic and Campaigns tabs show real visitors.
update public.page_views set medium = 'suspect' where country = 'CN' and source is null and medium is null;

do $$
declare
  r record;
  def text;
begin
  for r in
    select p.oid, p.proname
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prokind = 'f' and p.proname not in ('track_page_view', 'track_event')
  loop
    def := pg_get_functiondef(r.oid);
    continue when def not ilike '%public.page_views%' or def ilike '%<> ''suspect''%';
    -- "from public.page_views where ..." gets one more condition in front.
    def := regexp_replace(def, 'from public\.page_views\s+where ', 'from public.page_views where coalesce(medium, '''') <> ''suspect'' and ', 'gi');
    -- "from public.page_views" followed by a closing line has no where yet.
    def := regexp_replace(def, 'from public\.page_views(\s*[\n)])', 'from public.page_views where coalesce(medium, '''') <> ''suspect''\1', 'gi');
    execute def;
    raise notice 'patched %', r.proname;
  end loop;
end $$;
