create extension if not exists pgcrypto;

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  idempotency_key uuid not null unique,
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null,
  phone text not null,
  organisation text,
  registration_type text not null check (registration_type in ('membership', 'event', 'institute')),
  target_slug text,
  target_title text not null,
  message text,
  amount_kobo bigint not null default 0 check (amount_kobo >= 0),
  currency text not null default 'NGN',
  status text not null check (status in ('confirmed', 'created', 'pending_payment', 'payment_failed')),
  paystack_reference text unique,
  payment_url text,
  consent_at timestamptz not null,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists registrations_created_at_idx on public.registrations (created_at desc);
create index if not exists registrations_email_idx on public.registrations (lower(email));

alter table public.registrations enable row level security;
revoke all on table public.registrations from anon, authenticated;
grant select, insert, update on table public.registrations to service_role;
