-- VORA Admin Dashboard: role-scoped read policies and narrow operational RPCs.
-- Roles must be assigned server-side in Supabase Auth app_metadata. Never trust user_metadata.
-- This migration is additive; it does not alter customer ownership policies or payment records.

create policy "Admin and staff read all profiles"
on public.profiles for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Admin and staff read all bookings"
on public.bookings for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Admin and staff read booking travelers"
on public.booking_travelers for select to authenticated
using (
  (select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff')
);

create policy "Admin and staff read payments"
on public.payments for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Admin and staff read support requests"
on public.support_requests for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Admin and staff read guide service requests"
on public.guide_service_requests for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Admin and staff read CSAT reviews"
on public.csat_reviews for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Staff can read all tours"
on public.tours for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' in ('admin', 'staff'));

create policy "Admins create tours"
on public.tours for insert to authenticated
with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');

create policy "Admins update tours"
on public.tours for update to authenticated
using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin')
with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');

-- Intentionally no DELETE policy: archive tours by changing status instead.

-- Existing staff update policy was table-wide. Route staff updates through allowlisted RPCs instead.
drop policy if exists "Staff can update travel support requests" on public.travel_support_requests;

create or replace function public.admin_update_booking_status(p_booking_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_role text := (auth.jwt() -> 'app_metadata' ->> 'role');
  v_current_status text;
  v_payment_status text;
begin
  if coalesce(v_role, '') not in ('admin', 'staff') then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'rejected') then
    raise exception 'Invalid booking status' using errcode = '22023';
  end if;
  select booking_status, payment_status
    into v_current_status, v_payment_status
    from public.bookings
   where id = p_booking_id
   for update;
  if not found then raise exception 'Booking not found' using errcode = 'P0002'; end if;
  if p_status <> v_current_status and not (
    (v_current_status = 'pending' and p_status in ('confirmed', 'cancelled', 'rejected')) or
    (v_current_status = 'confirmed' and p_status in ('in_progress', 'cancelled')) or
    (v_current_status = 'in_progress' and p_status in ('completed', 'cancelled'))
  ) then
    raise exception 'Invalid booking status transition' using errcode = '22023';
  end if;
  if p_status = 'completed' and v_payment_status <> 'paid' then
    raise exception 'Cannot complete an unpaid booking' using errcode = '22023';
  end if;
  update public.bookings
     set booking_status = p_status, updated_at = now()
   where id = p_booking_id;
end;
$$;

create or replace function public.admin_update_support_request(
  p_request_id uuid, p_status text, p_priority text, p_staff_response text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_role text := (auth.jwt() -> 'app_metadata' ->> 'role');
begin
  if coalesce(v_role, '') not in ('admin', 'staff') then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if p_status not in ('open', 'in_progress', 'resolved', 'closed') then
    raise exception 'Invalid support status' using errcode = '22023';
  end if;
  if p_priority not in ('low', 'normal', 'high', 'urgent') then
    raise exception 'Invalid support priority' using errcode = '22023';
  end if;
  update public.support_requests
     set status = p_status, priority = p_priority, staff_response = nullif(left(coalesce(p_staff_response, ''), 4000), ''), updated_at = now()
   where id = p_request_id;
  if not found then raise exception 'Support request not found' using errcode = 'P0002'; end if;
end;
$$;

create or replace function public.admin_update_travel_support_request(
  p_request_id uuid, p_status text, p_staff_response text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_role text := (auth.jwt() -> 'app_metadata' ->> 'role');
begin
  if coalesce(v_role, '') not in ('admin', 'staff') then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if p_status not in ('pending', 'in_progress', 'answered', 'closed') then
    raise exception 'Invalid travel support status' using errcode = '22023';
  end if;
  update public.travel_support_requests
     set status = p_status, staff_response = nullif(left(coalesce(p_staff_response, ''), 4000), ''), updated_at = now()
   where id = p_request_id;
  if not found then raise exception 'Travel support request not found' using errcode = 'P0002'; end if;
end;
$$;

create or replace function public.admin_update_guide_service_status(p_request_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_role text := (auth.jwt() -> 'app_metadata' ->> 'role');
begin
  if coalesce(v_role, '') not in ('admin', 'staff') then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if p_status not in ('pending', 'contacted', 'confirmed', 'rejected', 'cancelled', 'completed') then
    raise exception 'Invalid guide service status' using errcode = '22023';
  end if;
  update public.guide_service_requests
     set status = p_status, updated_at = now()
   where id = p_request_id;
  if not found then raise exception 'Guide service request not found' using errcode = 'P0002'; end if;
end;
$$;

revoke all on function public.admin_update_booking_status(uuid, text) from public;
revoke all on function public.admin_update_support_request(uuid, text, text, text) from public;
revoke all on function public.admin_update_travel_support_request(uuid, text, text) from public;
revoke all on function public.admin_update_guide_service_status(uuid, text) from public;
grant execute on function public.admin_update_booking_status(uuid, text) to authenticated;
grant execute on function public.admin_update_support_request(uuid, text, text, text) to authenticated;
grant execute on function public.admin_update_travel_support_request(uuid, text, text) to authenticated;
grant execute on function public.admin_update_guide_service_status(uuid, text) to authenticated;

create index if not exists guide_service_requests_related_booking_id_idx
  on public.guide_service_requests (related_booking_id);
create index if not exists travel_support_requests_related_booking_id_idx
  on public.travel_support_requests (related_booking_id);
