create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create index if not exists idx_bookings_tour_id on public.bookings(tour_id);
create index if not exists idx_csat_reviews_user_id on public.csat_reviews(user_id);
create index if not exists idx_support_requests_booking_id on public.support_requests(booking_id);