create extension if not exists pgcrypto;

create table if not exists public.marketplace_listings (
  id uuid primary key default gen_random_uuid(),

  listing_type text not null
    check (listing_type in ('sale', 'free', 'service')),

  animal_type text not null
    check (animal_type in ('dogs', 'cats', 'puppies', 'other', 'services')),

  title text not null
    check (char_length(title) between 1 and 120),

  breed text not null default ''
    check (char_length(breed) <= 120),

  location_label text not null
    check (char_length(location_label) between 2 and 180),

  price_label text not null default 'CONTACT'
    check (char_length(price_label) <= 80),

  description text not null default ''
    check (char_length(description) <= 2500),

  contact text not null
    check (char_length(contact) between 2 and 320),

  image_path text not null
    check (char_length(image_path) between 1 and 500),

  latitude double precision
    check (latitude is null or latitude between -90 and 90),

  longitude double precision
    check (longitude is null or longitude between -180 and 180),

  status text not null default 'pending_payment'
    check (
      status in (
        'pending_payment',
        'published',
        'rejected',
        'refunded'
      )
    ),

  stripe_session_id text unique,
  stripe_payment_intent_id text unique,

  amount_paid integer not null default 0
    check (amount_paid >= 0),

  currency text not null default 'gbp'
    check (currency = 'gbp'),

  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint marketplace_published_requires_confirmed_payment
    check (
      status <> 'published'
      or (
        stripe_session_id is not null
        and amount_paid = 100
        and currency = 'gbp'
        and paid_at is not null
      )
    )
);

create index if not exists marketplace_listings_public_feed_idx
  on public.marketplace_listings (status, created_at desc);

alter table public.marketplace_listings enable row level security;

revoke all on public.marketplace_listings from anon, authenticated;

grant select on public.marketplace_listings to anon, authenticated;
grant all on public.marketplace_listings to service_role;

drop policy if exists "Anyone can read published marketplace listings"
  on public.marketplace_listings;

create policy "Anyone can read published marketplace listings"
  on public.marketplace_listings
  for select
  to anon, authenticated
  using (status = 'published');

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'marketplace-listing-photos',
  'marketplace-listing-photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
