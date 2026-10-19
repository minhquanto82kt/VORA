-- Customer support staff workflow for VORA.
-- Staff access is granted only through trusted Supabase app_metadata, never user-editable user_metadata.

alter table public.travel_support_requests
  add column if not exists staff_response text;

drop policy if exists "Staff can read all travel support requests" on public.travel_support_requests;
create policy "Staff can read all travel support requests"
  on public.travel_support_requests for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('staff', 'admin'));

drop policy if exists "Staff can update travel support requests" on public.travel_support_requests;
create policy "Staff can update travel support requests"
  on public.travel_support_requests for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('staff', 'admin'))
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') in ('staff', 'admin'));

comment on column public.travel_support_requests.staff_response is
  'Reply from authorized VORA support staff. Access is protected by row-level security.';
