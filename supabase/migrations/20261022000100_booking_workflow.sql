create extension if not exists pgcrypto;

create table if not exists public.destinations (
  slug text primary key,
  state text not null,
  name text not null,
  content jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tour_packages (
  slug text primary key,
  state text not null,
  title text not null,
  content jsonb not null,
  availability text not null default 'ENQUIRY_ONLY' check (availability in ('ENQUIRY_ONLY', 'AVAILABLE', 'UNAVAILABLE')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tour_package_itinerary (
  package_slug text not null references public.tour_packages(slug) on delete cascade,
  day_number integer not null check (day_number > 0),
  title text not null,
  description text not null,
  primary key (package_slug, day_number)
);

create table if not exists public.booking_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  idempotency_key uuid not null unique,
  lookup_token_hash text not null unique,
  package_slug text not null references public.tour_packages(slug),
  package_snapshot jsonb not null,
  departure_date date not null,
  return_date date,
  adults integer not null check (adults between 1 and 30),
  children integer not null default 0 check (children between 0 and 30),
  rooms integer not null default 1 check (rooms between 1 and 20),
  customer_name text not null,
  customer_email text not null,
  email_verification_token_hash text not null,
  email_verification_expires_at timestamptz not null,
  email_verified_at timestamptz,
  customer_phone text not null,
  pickup_location text not null,
  preferred_transport text not null,
  accommodation_preference text not null,
  special_requirements text not null default '',
  add_ons jsonb not null default '[]'::jsonb,
  estimated_amount numeric(12,2),
  status text not null default 'PENDING' check (status in ('PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED')),
  payment_status text not null default 'NOT_IMPLEMENTED',
  admin_notes text not null default '',
  terms_accepted boolean not null check (terms_accepted),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (return_date is null or return_date >= departure_date)
);

create index if not exists booking_requests_status_created_idx on public.booking_requests (status, created_at desc);
create index if not exists booking_requests_package_idx on public.booking_requests (package_slug, departure_date);

create table if not exists public.booking_status_history (
  id bigserial primary key,
  booking_id uuid not null references public.booking_requests(id) on delete cascade,
  previous_status text,
  new_status text not null check (new_status in ('PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED')),
  actor text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists booking_status_history_booking_idx on public.booking_status_history (booking_id, created_at desc);

create table if not exists public.booking_notification_logs (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.booking_requests(id) on delete cascade,
  kind text not null,
  channel text not null check (channel in ('email', 'whatsapp')),
  status text not null check (status in ('QUEUED', 'SENDING', 'ACCEPTED', 'DELIVERED', 'READ', 'FAILED', 'MOCK')),
  attempts integer not null default 0,
  provider_message_id text,
  last_error text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (booking_id, kind, channel)
);

create index if not exists booking_notification_retry_idx on public.booking_notification_logs (status, updated_at);

create table if not exists public.booking_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null
);

create table if not exists public.admin_login_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null
);

create or replace function public.create_booking_request(payload jsonb, client_hash text)
returns public.booking_requests
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  current_window public.booking_rate_limits%rowtype;
  result public.booking_requests%rowtype;
  package_content jsonb;
  computed_amount numeric(12,2);
  request_time timestamptz := now();
begin
  perform pg_advisory_xact_lock(hashtextextended(client_hash, 0));
  perform pg_advisory_xact_lock(hashtextextended(payload->>'idempotency_key', 2));
  select * into result from public.booking_requests where idempotency_key = (payload->>'idempotency_key')::uuid;
  if found then return result; end if;
  select content into package_content from public.tour_packages
  where slug = payload->>'package_slug' and availability in ('ENQUIRY_ONLY', 'AVAILABLE')
  for share;
  if not found then raise exception 'package_not_available' using errcode = '22023'; end if;
  if package_content ? 'startingPrice' and package_content->>'startingPrice' <> '' then
    computed_amount := (package_content->>'startingPrice')::numeric;
    if package_content->>'pricingBasis' = 'per-person' then computed_amount := computed_amount * (payload->>'adults')::integer; end if;
  end if;
  select * into current_window from public.booking_rate_limits where ip_hash = client_hash for update;
  if not found then
    insert into public.booking_rate_limits (ip_hash, window_started_at, request_count)
    values (client_hash, request_time, 1);
  elsif current_window.window_started_at < request_time - interval '1 minute' then
    update public.booking_rate_limits set window_started_at = request_time, request_count = 1 where ip_hash = client_hash;
  elsif current_window.request_count >= 5 then
    raise exception 'rate_limit_exceeded' using errcode = 'P0001';
  else
    update public.booking_rate_limits set request_count = request_count + 1 where ip_hash = client_hash;
  end if;

  insert into public.booking_requests (
    reference, idempotency_key, lookup_token_hash, package_slug, package_snapshot, departure_date, return_date,
    adults, children, rooms, customer_name, customer_email, email_verification_token_hash, email_verification_expires_at, customer_phone, pickup_location,
    preferred_transport, accommodation_preference, special_requirements, add_ons, estimated_amount, terms_accepted
  ) values (
    payload->>'reference', (payload->>'idempotency_key')::uuid, payload->>'lookup_token_hash', payload->>'package_slug', payload->'package_snapshot',
    (payload->>'departure_date')::date, nullif(payload->>'return_date', '')::date,
    (payload->>'adults')::integer, (payload->>'children')::integer, (payload->>'rooms')::integer,
    payload->>'customer_name', payload->>'customer_email', payload->>'email_verification_token_hash', (payload->>'email_verification_expires_at')::timestamptz, payload->>'customer_phone', payload->>'pickup_location',
    payload->>'preferred_transport', payload->>'accommodation_preference', coalesce(payload->>'special_requirements', ''),
    coalesce(payload->'add_ons', '[]'::jsonb), computed_amount, coalesce((payload->>'terms_accepted')::boolean, false)
  ) returning * into result;

  insert into public.booking_status_history (booking_id, previous_status, new_status, actor, note)
  values (result.id, null, 'PENDING', 'customer', 'Booking request created');
  insert into public.booking_notification_logs (booking_id, kind, channel, status)
  values
    (result.id, 'NEW_REQUEST', 'email', 'QUEUED'),
    (result.id, 'NEW_REQUEST', 'whatsapp', 'QUEUED'),
    (result.id, 'VERIFY_EMAIL', 'email', 'QUEUED');
  return result;
end;
$$;

create or replace function public.transition_booking(
  booking_reference text,
  next_status text,
  admin_actor text,
  admin_note text default ''
)
returns public.booking_requests
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  current_booking public.booking_requests%rowtype;
  updated_booking public.booking_requests%rowtype;
begin
  select * into current_booking from public.booking_requests where reference = booking_reference for update;
  if not found then raise exception 'booking_not_found' using errcode = 'P0002'; end if;
  if next_status not in ('PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED') then raise exception 'invalid_status' using errcode = '22023'; end if;
  if current_booking.status = next_status then return current_booking; end if;
  if not ((current_booking.status = 'PENDING' and next_status in ('CONFIRMED', 'REJECTED', 'CANCELLED')) or (current_booking.status = 'CONFIRMED' and next_status = 'CANCELLED')) then
    raise exception 'invalid_status_transition' using errcode = '22023';
  end if;
  if next_status = 'CONFIRMED' and current_booking.email_verified_at is null then
    raise exception 'booking_email_not_verified' using errcode = '22023';
  end if;

  update public.booking_requests
  set status = next_status, admin_notes = admin_note, updated_at = now()
  where id = current_booking.id returning * into updated_booking;

  insert into public.booking_status_history (booking_id, previous_status, new_status, actor, note)
  values (updated_booking.id, current_booking.status, next_status, admin_actor, admin_note);
  if next_status = 'CONFIRMED' then
    insert into public.booking_notification_logs (booking_id, kind, channel, status)
    values
      (updated_booking.id, 'CONFIRMED', 'email', 'QUEUED'),
      (updated_booking.id, 'CONFIRMED', 'whatsapp', 'QUEUED'),
      (updated_booking.id, 'CUSTOMER_CONFIRMED', 'email', 'QUEUED');
  elsif next_status in ('REJECTED', 'CANCELLED') then
    insert into public.booking_notification_logs (booking_id, kind, channel, status)
    values (updated_booking.id, next_status, 'email', 'QUEUED');
  end if;
  return updated_booking;
end;
$$;

create or replace function public.verify_booking_email(token_hash text)
returns public.booking_requests
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  updated_booking public.booking_requests%rowtype;
begin
  update public.booking_requests
  set email_verified_at = now(), email_verification_token_hash = '', updated_at = now()
  where email_verification_token_hash = token_hash
    and email_verification_expires_at > now()
    and status = 'PENDING'
  returning * into updated_booking;
  if not found then raise exception 'invalid_or_expired_verification' using errcode = '22023'; end if;
  return updated_booking;
end;
$$;

create or replace function public.claim_booking_notification(target_booking uuid, notification_kind text, notification_channel text)
returns uuid
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  claimed_id uuid;
begin
  insert into public.booking_notification_logs (booking_id, kind, channel, status, attempts)
  values (target_booking, notification_kind, notification_channel, 'SENDING', 1)
  on conflict (booking_id, kind, channel) do update
  set status = 'SENDING', attempts = public.booking_notification_logs.attempts + 1, last_error = '', updated_at = now()
  where public.booking_notification_logs.status in ('FAILED', 'QUEUED')
  returning id into claimed_id;
  return claimed_id;
end;
$$;

create or replace function public.check_admin_login_rate(client_hash text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  current_window public.admin_login_rate_limits%rowtype;
  request_time timestamptz := now();
begin
  perform pg_advisory_xact_lock(hashtextextended(client_hash, 1));
  select * into current_window from public.admin_login_rate_limits where ip_hash = client_hash for update;
  if not found then
    insert into public.admin_login_rate_limits (ip_hash, window_started_at, request_count) values (client_hash, request_time, 1);
    return true;
  end if;
  if current_window.window_started_at < request_time - interval '15 minutes' then
    update public.admin_login_rate_limits set window_started_at = request_time, request_count = 1 where ip_hash = client_hash;
    return true;
  end if;
  if current_window.request_count >= 10 then return false; end if;
  update public.admin_login_rate_limits set request_count = request_count + 1 where ip_hash = client_hash;
  return true;
end;
$$;

revoke all on function public.create_booking_request(jsonb, text) from public, anon, authenticated;
revoke all on function public.transition_booking(text, text, text, text) from public, anon, authenticated;
revoke all on function public.verify_booking_email(text) from public, anon, authenticated;
revoke all on function public.claim_booking_notification(uuid, text, text) from public, anon, authenticated;
revoke all on function public.check_admin_login_rate(text) from public, anon, authenticated;
grant execute on function public.create_booking_request(jsonb, text) to service_role;
grant execute on function public.transition_booking(text, text, text, text) to service_role;
grant execute on function public.verify_booking_email(text) to service_role;
grant execute on function public.claim_booking_notification(uuid, text, text) to service_role;
grant execute on function public.check_admin_login_rate(text) to service_role;

revoke all on public.destinations, public.tour_packages, public.tour_package_itinerary,
  public.booking_requests, public.booking_status_history, public.booking_notification_logs,
  public.booking_rate_limits, public.admin_login_rate_limits from anon, authenticated;
grant all on public.destinations, public.tour_packages, public.tour_package_itinerary,
  public.booking_requests, public.booking_status_history, public.booking_notification_logs,
  public.booking_rate_limits, public.admin_login_rate_limits to service_role;

alter table public.destinations enable row level security;
alter table public.tour_packages enable row level security;
alter table public.tour_package_itinerary enable row level security;
alter table public.booking_requests enable row level security;
alter table public.booking_status_history enable row level security;
alter table public.booking_notification_logs enable row level security;
alter table public.booking_rate_limits enable row level security;
alter table public.admin_login_rate_limits enable row level security;