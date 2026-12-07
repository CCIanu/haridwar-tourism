alter table public.booking_requests
  alter column package_slug drop not null,
  add column if not exists booking_kind text not null default 'TOUR_PACKAGE',
  add column if not exists service_slug text;

alter table public.booking_requests
  drop constraint if exists booking_requests_source_check;

alter table public.booking_requests
  add constraint booking_requests_source_check check (
    (booking_kind = 'TOUR_PACKAGE' and package_slug is not null and service_slug is null)
    or (booking_kind = 'WATER_EXPERIENCE' and package_slug is null and service_slug is not null)
  );

create index if not exists booking_requests_service_idx
  on public.booking_requests (service_slug, departure_date)
  where service_slug is not null;

create or replace function public.create_water_booking_request(payload jsonb, client_hash text)
returns public.booking_requests
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  current_window public.booking_rate_limits%rowtype;
  result public.booking_requests%rowtype;
  request_time timestamptz := now();
begin
  perform pg_advisory_xact_lock(hashtextextended(client_hash, 0));
  perform pg_advisory_xact_lock(hashtextextended(payload->>'idempotency_key', 2));
  select * into result from public.booking_requests where idempotency_key = (payload->>'idempotency_key')::uuid;
  if found then return result; end if;

  if coalesce(payload->>'service_slug', '') !~ '^[a-z0-9-]{3,100}$'
    or coalesce(payload->'package_snapshot'->>'title', '') = ''
    or coalesce(payload->'package_snapshot'->>'bookingKind', '') <> 'WATER_EXPERIENCE'
    or (payload->>'adults')::integer not between 1 and 30
    or (payload->>'children')::integer not between 0 and 29
    or (payload->>'adults')::integer + (payload->>'children')::integer > 30 then
    raise exception 'invalid_water_experience' using errcode = '22023';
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
    reference, idempotency_key, lookup_token_hash, booking_kind, package_slug, service_slug, package_snapshot,
    departure_date, return_date, adults, children, rooms, customer_name, customer_email,
    email_verification_token_hash, email_verification_expires_at, customer_phone, pickup_location,
    preferred_transport, accommodation_preference, special_requirements, add_ons, estimated_amount, terms_accepted
  ) values (
    payload->>'reference', (payload->>'idempotency_key')::uuid, payload->>'lookup_token_hash', 'WATER_EXPERIENCE', null,
    payload->>'service_slug', payload->'package_snapshot', (payload->>'departure_date')::date, null,
    (payload->>'adults')::integer, (payload->>'children')::integer, 1, payload->>'customer_name', payload->>'customer_email',
    payload->>'email_verification_token_hash', (payload->>'email_verification_expires_at')::timestamptz,
    payload->>'customer_phone', payload->>'pickup_location', payload->>'preferred_transport',
    payload->>'accommodation_preference', coalesce(payload->>'special_requirements', ''), '[]'::jsonb, null,
    coalesce((payload->>'terms_accepted')::boolean, false)
  ) returning * into result;

  insert into public.booking_status_history (booking_id, previous_status, new_status, actor, note)
  values (result.id, null, 'PENDING', 'customer', 'Water experience enquiry created');
  insert into public.booking_notification_logs (booking_id, kind, channel, status)
  values
    (result.id, 'NEW_REQUEST', 'email', 'QUEUED'),
    (result.id, 'NEW_REQUEST', 'whatsapp', 'QUEUED'),
    (result.id, 'VERIFY_EMAIL', 'email', 'QUEUED');
  return result;
end;
$$;

revoke all on function public.create_water_booking_request(jsonb, text) from public, anon, authenticated;
grant execute on function public.create_water_booking_request(jsonb, text) to service_role;