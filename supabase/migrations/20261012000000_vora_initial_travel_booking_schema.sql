-- VORA initial Supabase schema
-- Applied to project gmramzaobwebogzrmuef as migration vora_initial_travel_booking_schema.
-- Keep this file in GitHub as the source-controlled SQL migration.
-- Security: RLS is enabled; no service-role key belongs in the frontend.
-- Do not store raw passport numbers, passport scans, or payment-card details in these tables.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create table if not exists public.tours (
 id uuid primary key default gen_random_uuid(),
 slug text not null unique, title text not null, destination text not null,
 duration text not null, description text, image_url text,
 price_per_person numeric(12,2) not null check (price_per_person >= 0),
 currency char(3) not null default 'VND',
 rating numeric(2,1) check (rating between 0 and 5),
 review_count integer not null default 0 check (review_count >= 0),
 highlights jsonb not null default '[]'::jsonb,
 itinerary jsonb not null default '[]'::jsonb,
 flight_info jsonb not null default '{}'::jsonb,
 hotel_info jsonb not null default '{}'::jsonb,
 transfer_info jsonb not null default '{}'::jsonb,
 guide_info jsonb not null default '{}'::jsonb,
 immigration_guide jsonb not null default '{}'::jsonb,
 status text not null default 'draft' check (status in ('draft','published','paused','archived')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text, phone text, avatar_url text,
 preferred_language text not null default 'vi',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
 id uuid primary key default gen_random_uuid(),
 booking_code text not null unique default ('VORA-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))),
 user_id uuid not null references auth.users(id) on delete restrict,
 tour_id uuid not null references public.tours(id) on delete restrict,
 departure_date date not null, adults integer not null default 1 check (adults >= 1),
 children integer not null default 0 check (children >= 0),
 contact_name text not null, contact_email text not null, contact_phone text not null,
 special_requests text, subtotal numeric(12,2) not null check (subtotal >= 0),
 currency char(3) not null default 'VND',
 booking_status text not null default 'pending' check (booking_status in ('pending','confirmed','in_progress','completed','cancelled','rejected')),
 payment_status text not null default 'unpaid' check (payment_status in ('unpaid','pending','paid','failed','refunded','partially_refunded')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.booking_travelers (
 id uuid primary key default gen_random_uuid(),
 booking_id uuid not null references public.bookings(id) on delete cascade,
 full_name text not null,
 traveler_type text not null default 'adult' check (traveler_type in ('adult','child','infant')),
 date_of_birth date, nationality text, passport_expiry date,
 created_at timestamptz not null default now()
);

create table if not exists public.payments (
 id uuid primary key default gen_random_uuid(),
 booking_id uuid not null references public.bookings(id) on delete restrict,
 provider text not null, provider_transaction_id text,
 amount numeric(12,2) not null check (amount >= 0), currency char(3) not null default 'VND',
 status text not null default 'pending' check (status in ('pending','succeeded','failed','cancelled','refunded')),
 paid_at timestamptz, metadata jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique (provider, provider_transaction_id)
);

create table if not exists public.trip_documents (
 id uuid primary key default gen_random_uuid(),
 booking_id uuid not null references public.bookings(id) on delete cascade,
 document_type text not null check (document_type in ('voucher','itinerary','arrival_guide','insurance','other')),
 title text not null, storage_path text, external_url text, notes text,
 created_at timestamptz not null default now(),
 check (storage_path is null or external_url is null)
);

create table if not exists public.support_requests (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete restrict,
 booking_id uuid references public.bookings(id) on delete set null,
 subject text not null, message text not null,
 request_type text not null default 'general' check (request_type in ('general','before_trip','during_trip','change_request','complaint','emergency')),
 status text not null default 'open' check (status in ('open','in_progress','resolved','closed')),
 priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
 staff_response text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.csat_reviews (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete restrict,
 booking_id uuid not null unique references public.bookings(id) on delete restrict,
 overall_score smallint not null check (overall_score between 1 and 5),
 service_score smallint check (service_score between 1 and 5),
 support_score smallint check (support_score between 1 and 5),
 value_score smallint check (value_score between 1 and 5),
 comments text, would_recommend boolean, created_at timestamptz not null default now()
);

create index if not exists idx_tours_status_destination on public.tours(status,destination);
create index if not exists idx_bookings_user_created on public.bookings(user_id,created_at desc);
create index if not exists idx_bookings_status on public.bookings(booking_status,payment_status);
create index if not exists idx_booking_travelers_booking on public.booking_travelers(booking_id);
create index if not exists idx_payments_booking on public.payments(booking_id,created_at desc);
create index if not exists idx_trip_documents_booking on public.trip_documents(booking_id);
create index if not exists idx_support_requests_user_status on public.support_requests(user_id,status,created_at desc);

drop trigger if exists set_tours_updated_at on public.tours;
create trigger set_tours_updated_at before update on public.tours for each row execute function public.set_updated_at();
drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists set_bookings_updated_at on public.bookings;
create trigger set_bookings_updated_at before update on public.bookings for each row execute function public.set_updated_at();
drop trigger if exists set_payments_updated_at on public.payments;
create trigger set_payments_updated_at before update on public.payments for each row execute function public.set_updated_at();
drop trigger if exists set_support_requests_updated_at on public.support_requests;
create trigger set_support_requests_updated_at before update on public.support_requests for each row execute function public.set_updated_at();

alter table public.tours enable row level security;
alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_travelers enable row level security;
alter table public.payments enable row level security;
alter table public.trip_documents enable row level security;
alter table public.support_requests enable row level security;
alter table public.csat_reviews enable row level security;

drop policy if exists "Published tours are readable" on public.tours;
create policy "Published tours are readable" on public.tours for select to anon,authenticated using(status='published');

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select to authenticated using(auth.uid()=id);
drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile" on public.profiles for insert to authenticated with check(auth.uid()=id);
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);

drop policy if exists "Users read own bookings" on public.bookings;
create policy "Users read own bookings" on public.bookings for select to authenticated using(auth.uid()=user_id);
drop policy if exists "Users create own bookings" on public.bookings;
create policy "Users create own bookings" on public.bookings for insert to authenticated with check(auth.uid()=user_id);
drop policy if exists "Users update own pending bookings" on public.bookings;
create policy "Users update own pending bookings" on public.bookings for update to authenticated using(auth.uid()=user_id and booking_status='pending') with check(auth.uid()=user_id and booking_status in ('pending','cancelled'));

drop policy if exists "Users read travelers for own bookings" on public.booking_travelers;
create policy "Users read travelers for own bookings" on public.booking_travelers for select to authenticated using(exists(select 1 from public.bookings b where b.id=booking_id and b.user_id=auth.uid()));
drop policy if exists "Users add travelers to own pending bookings" on public.booking_travelers;
create policy "Users add travelers to own pending bookings" on public.booking_travelers for insert to authenticated with check(exists(select 1 from public.bookings b where b.id=booking_id and b.user_id=auth.uid() and b.booking_status='pending'));

drop policy if exists "Users read payments for own bookings" on public.payments;
create policy "Users read payments for own bookings" on public.payments for select to authenticated using(exists(select 1 from public.bookings b where b.id=booking_id and b.user_id=auth.uid()));
drop policy if exists "Users read documents for own bookings" on public.trip_documents;
create policy "Users read documents for own bookings" on public.trip_documents for select to authenticated using(exists(select 1 from public.bookings b where b.id=booking_id and b.user_id=auth.uid()));

drop policy if exists "Users read own support requests" on public.support_requests;
create policy "Users read own support requests" on public.support_requests for select to authenticated using(auth.uid()=user_id);
drop policy if exists "Users create own support requests" on public.support_requests;
create policy "Users create own support requests" on public.support_requests for insert to authenticated with check(auth.uid()=user_id);

drop policy if exists "Users read own CSAT reviews" on public.csat_reviews;
create policy "Users read own CSAT reviews" on public.csat_reviews for select to authenticated using(auth.uid()=user_id);
drop policy if exists "Users create CSAT for own completed bookings" on public.csat_reviews;
create policy "Users create CSAT for own completed bookings" on public.csat_reviews for insert to authenticated with check(auth.uid()=user_id and exists(select 1 from public.bookings b where b.id=booking_id and b.user_id=auth.uid() and b.booking_status='completed'));
