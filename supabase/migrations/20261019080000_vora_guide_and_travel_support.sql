-- Optional guide service requests and independent travel-support requests for VORA.
-- Profiles/prices displayed by the front end are demo data until a verified supplier catalogue is connected.

create table if not exists public.guide_service_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  guide_id text not null,
  destination text not null,
  service_date date not null,
  service_type text not null check (service_type in ('hourly','daily')),
  duration_hours integer check (duration_hours is null or duration_hours between 1 and 12),
  group_size integer not null default 1 check (group_size between 1 and 20),
  service_region text,
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  notes text,
  estimated_total numeric(12,2) not null default 0 check (estimated_total >= 0),
  currency text not null default 'VND' check (currency = 'VND'),
  related_booking_id uuid references public.bookings(id) on delete set null,
  status text not null default 'pending' check (status in ('pending','contacted','confirmed','rejected','cancelled','completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((service_type = 'hourly' and duration_hours is not null) or (service_type = 'daily' and duration_hours is null))
);

create index if not exists guide_service_requests_user_created_idx
  on public.guide_service_requests(user_id, created_at desc);
create index if not exists guide_service_requests_status_date_idx
  on public.guide_service_requests(status, service_date);

alter table public.guide_service_requests enable row level security;
drop policy if exists "Users can read own guide service requests" on public.guide_service_requests;
create policy "Users can read own guide service requests"
  on public.guide_service_requests for select to authenticated
  using (auth.uid() = user_id);
drop policy if exists "Users can create own guide service requests" on public.guide_service_requests;
create policy "Users can create own guide service requests"
  on public.guide_service_requests for insert to authenticated
  with check (auth.uid() = user_id);
drop policy if exists "Users can cancel own pending guide service requests" on public.guide_service_requests;
create policy "Users can cancel own pending guide service requests"
  on public.guide_service_requests for update to authenticated
  using (auth.uid() = user_id and status = 'pending')
  with check (auth.uid() = user_id and status in ('pending','cancelled'));

create table if not exists public.travel_support_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  destination text not null,
  expected_arrival_date date,
  request_type text not null check (request_type in ('immigration','visa_documents','accommodation_registration','local_transport','other')),
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  request_details text not null check (char_length(request_details) between 1 and 2000),
  related_booking_id uuid references public.bookings(id) on delete set null,
  status text not null default 'pending' check (status in ('pending','in_progress','answered','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists travel_support_requests_user_created_idx
  on public.travel_support_requests(user_id, created_at desc);
create index if not exists travel_support_requests_status_idx
  on public.travel_support_requests(status, created_at desc);

alter table public.travel_support_requests enable row level security;
drop policy if exists "Users can read own travel support requests" on public.travel_support_requests;
create policy "Users can read own travel support requests"
  on public.travel_support_requests for select to authenticated
  using (auth.uid() = user_id);
drop policy if exists "Users can create own travel support requests" on public.travel_support_requests;
create policy "Users can create own travel support requests"
  on public.travel_support_requests for insert to authenticated
  with check (auth.uid() = user_id);
drop policy if exists "Users can update own pending travel support requests" on public.travel_support_requests;
create policy "Users can update own pending travel support requests"
  on public.travel_support_requests for update to authenticated
  using (auth.uid() = user_id and status = 'pending')
  with check (auth.uid() = user_id and status in ('pending','closed'));

comment on table public.guide_service_requests is
  'Requests for optional local guide services. A pending request is not a confirmed reservation.';
comment on table public.travel_support_requests is
  'Independent pre-trip travel, immigration and accommodation assistance requests. Do not collect passport numbers here.';
