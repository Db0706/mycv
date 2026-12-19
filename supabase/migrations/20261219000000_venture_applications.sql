-- Dev10 Ventures applications.
--
-- Written only by the website's server code with the service-role key.
-- Row-level security is on with no policies, and the public API roles have no
-- grants, so nothing in a browser can read or write this table.

create table if not exists public.venture_applications (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),
  status             text not null default 'new' check (status in ('new', 'shortlist', 'pass')),
  reviewed_at        timestamptz,

  -- Generated once per application in the browser; makes retries and double
  -- taps idempotent.
  client_key         uuid not null unique,

  name               text not null check (char_length(name) between 1 and 100),
  email              text not null check (char_length(email) between 3 and 254),
  company            text check (company is null or char_length(company) <= 120),
  idea               text not null check (char_length(idea) between 1 and 2000),
  product_url        text check (product_url is null or char_length(product_url) <= 300),
  proof              text not null check (char_length(proof) between 1 and 2000),
  proof_links        text[] not null default '{}' check (cardinality(proof_links) <= 3),
  first_customers    text not null check (char_length(first_customers) between 1 and 2000),
  operator           text not null check (char_length(operator) between 1 and 2000),
  weekly_hours       text not null check (char_length(weekly_hours) between 1 and 80),
  two_week_test      text not null check (char_length(two_week_test) between 1 and 1500),
  acknowledged_terms boolean not null check (acknowledged_terms),

  -- Salted SHA-256 of the submitter's IP, used only for rate limiting.
  ip_hash            text,

  notify_status      text not null default 'pending'
                     check (notify_status in ('pending', 'sent', 'failed', 'not_configured')),
  notify_error       text
);

create index if not exists venture_applications_created_at_idx on public.venture_applications (created_at desc);
create index if not exists venture_applications_ip_recent_idx on public.venture_applications (ip_hash, created_at);

alter table public.venture_applications enable row level security;
revoke all on table public.venture_applications from anon, authenticated;

comment on table public.venture_applications is
  'Dev10 Ventures applications. Private: server access only via the service-role key. Review at /ventures/review.';
