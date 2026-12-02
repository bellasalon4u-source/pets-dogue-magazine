-- Persistent cache for Pet-Friendly provider responses.
create table if not exists public.pet_friendly_api_cache (
  cache_key text primary key,
  response jsonb not null,
  expires_at timestamptz not null,
  updated_at timestamptz not null default now()
);

create index if not exists pet_friendly_api_cache_expires_at_idx
  on public.pet_friendly_api_cache (expires_at);

-- Daily Geoapify credit ledger, shared across all serverless instances.
create table if not exists public.pet_friendly_geoapify_usage (
  usage_day date primary key,
  credits integer not null default 0 check (credits >= 0),
  updated_at timestamptz not null default now()
);

alter table public.pet_friendly_api_cache enable row level security;
alter table public.pet_friendly_geoapify_usage enable row level security;

revoke all on table public.pet_friendly_api_cache from public, anon, authenticated;
revoke all on table public.pet_friendly_geoapify_usage from public, anon, authenticated;

grant select, insert, update, delete
  on table public.pet_friendly_api_cache
  to service_role;

grant select, insert, update, delete
  on table public.pet_friendly_geoapify_usage
  to service_role;

-- Reserve credits atomically before each Geoapify request.
-- The API will use a 2,500-credit daily cap, leaving a safety margin
-- below Geoapify's published 3,000-credit free allowance.
create or replace function public.reserve_pet_friendly_geoapify_credits(
  p_credits integer,
  p_daily_limit integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
  v_day date := (now() at time zone 'UTC')::date;
  v_reserved integer;
begin
  if p_credits is null
     or p_daily_limit is null
     or p_credits < 1
     or p_daily_limit < 1
     or p_credits > p_daily_limit then
    return false;
  end if;

  insert into public.pet_friendly_geoapify_usage (
    usage_day,
    credits,
    updated_at
  )
  values (
    v_day,
    p_credits,
    now()
  )
  on conflict (usage_day)
  do update
    set credits =
          public.pet_friendly_geoapify_usage.credits
          + excluded.credits,
        updated_at = now()
    where public.pet_friendly_geoapify_usage.credits
          + excluded.credits <= p_daily_limit
  returning credits into v_reserved;

  return v_reserved is not null;
end;
$function$;

revoke all
  on function public.reserve_pet_friendly_geoapify_credits(integer, integer)
  from public, anon, authenticated;

grant execute
  on function public.reserve_pet_friendly_geoapify_credits(integer, integer)
  to service_role;
