-- Booking price breakdown and a clearly labelled demo-payment flow.
-- Demo rates are server-authoritative and can be changed here by the project team.

alter table public.bookings
  add column if not exists single_room_count integer not null default 0 check (single_room_count >= 0),
  add column if not exists single_room_supplement numeric(12,2) not null default 0 check (single_room_supplement >= 0),
  add column if not exists addon_services jsonb not null default '[]'::jsonb,
  add column if not exists addons_total numeric(12,2) not null default 0 check (addons_total >= 0);

create or replace function public.create_vora_booking(
  p_tour_id uuid,
  p_departure_date date,
  p_contact_name text,
  p_contact_email text,
  p_contact_phone text,
  p_special_requests text,
  p_payment_method text,
  p_travelers jsonb,
  p_single_room_count integer default 0,
  p_addons jsonb default '[]'::jsonb
)
returns public.bookings
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_tour public.tours%rowtype;
  v_booking public.bookings%rowtype;
  v_count integer;
  v_single_room_count integer := coalesce(p_single_room_count, 0);
  v_addon_codes text[] := array[]::text[];
  v_single_room_supplement numeric(12,2);
  v_addons_total numeric(12,2) := 0;
  v_addon_services jsonb := '[]'::jsonb;
begin
  if v_user_id is null then
    raise exception 'Vui lòng đăng nhập trước khi đặt tour.' using errcode = '28000';
  end if;
  if p_departure_date < current_date then
    raise exception 'Ngày khởi hành không thể nằm trong quá khứ.' using errcode = '22007';
  end if;
  if nullif(trim(p_contact_name), '') is null
     or nullif(trim(p_contact_email), '') is null
     or nullif(trim(p_contact_phone), '') is null then
    raise exception 'Vui lòng nhập đủ tên, email và số điện thoại liên hệ.' using errcode = '22023';
  end if;
  if p_payment_method not in ('vnpay','momo','card','bank_transfer') then
    raise exception 'Phương thức thanh toán không hợp lệ.' using errcode = '22023';
  end if;
  if jsonb_typeof(p_travelers) <> 'array' then
    raise exception 'Danh sách hành khách không hợp lệ.' using errcode = '22023';
  end if;
  v_count := jsonb_array_length(p_travelers);
  if v_count < 1 or v_count > 12 then
    raise exception 'Mỗi yêu cầu cần từ 1 đến 12 hành khách.' using errcode = '22023';
  end if;
  if exists (
    select 1 from jsonb_array_elements(p_travelers) as traveler
    where nullif(trim(traveler->>'full_name'), '') is null
  ) then
    raise exception 'Vui lòng nhập họ tên cho tất cả hành khách.' using errcode = '22023';
  end if;
  if v_single_room_count < 0 or v_single_room_count > v_count then
    raise exception 'Số phòng đơn không hợp lệ.' using errcode = '22023';
  end if;
  if p_addons is null or jsonb_typeof(p_addons) <> 'array' then
    raise exception 'Danh sách dịch vụ bổ sung không hợp lệ.' using errcode = '22023';
  end if;

  select coalesce(array_agg(distinct value), array[]::text[])
    into v_addon_codes
    from jsonb_array_elements_text(p_addons) as addon(value);

  if exists (
    select 1 from unnest(v_addon_codes) as selected(code)
    where selected.code not in ('airport_transfer','travel_insurance','hotel_upgrade')
  ) then
    raise exception 'Có dịch vụ bổ sung không hợp lệ.' using errcode = '22023';
  end if;

  select * into v_tour
  from public.tours
  where id = p_tour_id and status = 'published';
  if not found then
    raise exception 'Tour không còn được mở đăng ký hoặc không tồn tại.' using errcode = 'P0002';
  end if;

  -- Demo price list: single room is per room; add-on services are per traveler.
  v_single_room_supplement := v_single_room_count * 1500000;
  select coalesce(sum(
    case code
      when 'airport_transfer' then 350000 * v_count
      when 'travel_insurance' then 150000 * v_count
      when 'hotel_upgrade' then 800000 * v_count
      else 0
    end
  ), 0)
  into v_addons_total
  from unnest(v_addon_codes) as selected(code);

  select coalesce(jsonb_agg(jsonb_build_object(
    'code', code,
    'label', case code
      when 'airport_transfer' then 'Đưa đón sân bay nâng cao'
      when 'travel_insurance' then 'Bảo hiểm du lịch'
      when 'hotel_upgrade' then 'Nâng hạng khách sạn'
    end,
    'unitPrice', case code
      when 'airport_transfer' then 350000
      when 'travel_insurance' then 150000
      when 'hotel_upgrade' then 800000
    end,
    'quantity', v_count,
    'total', case code
      when 'airport_transfer' then 350000 * v_count
      when 'travel_insurance' then 150000 * v_count
      when 'hotel_upgrade' then 800000 * v_count
    end
  )), '[]'::jsonb)
  into v_addon_services
  from unnest(v_addon_codes) as selected(code);

  insert into public.bookings (
    user_id, tour_id, departure_date, adults, children,
    contact_name, contact_email, contact_phone, special_requests,
    subtotal, currency, booking_status, payment_status, preferred_payment_method,
    single_room_count, single_room_supplement, addon_services, addons_total
  ) values (
    v_user_id, v_tour.id, p_departure_date, v_count, 0,
    trim(p_contact_name), lower(trim(p_contact_email)), trim(p_contact_phone), nullif(trim(p_special_requests), ''),
    (v_tour.price_per_person * v_count) + v_single_room_supplement + v_addons_total,
    v_tour.currency, 'pending', 'unpaid', p_payment_method,
    v_single_room_count, v_single_room_supplement, v_addon_services, v_addons_total
  ) returning * into v_booking;

  insert into public.booking_travelers (booking_id, full_name, traveler_type, nationality, passport_expiry)
  select
    v_booking.id,
    upper(trim(traveler->>'full_name')),
    'adult',
    nullif(trim(traveler->>'nationality'), ''),
    case
      when nullif(traveler->>'passport_expiry', '') is not null
        and (traveler->>'passport_expiry') ~ '^\d{4}-\d{2}-\d{2}$'
      then (traveler->>'passport_expiry')::date
      else null
    end
  from jsonb_array_elements(p_travelers) as traveler;

  return v_booking;
end;
$$;

revoke all on function public.create_vora_booking(uuid,date,text,text,text,text,text,jsonb,integer,jsonb) from public, anon;
grant execute on function public.create_vora_booking(uuid,date,text,text,text,text,text,jsonb,integer,jsonb) to authenticated;

create or replace function public.simulate_vora_payment(p_booking_code text)
returns public.bookings
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_booking public.bookings%rowtype;
  v_transaction_id text := 'DEMO-' || upper(replace(gen_random_uuid()::text, '-', ''));
begin
  if v_user_id is null then
    raise exception 'Vui lòng đăng nhập để thanh toán.' using errcode = '28000';
  end if;

  select * into v_booking
  from public.bookings
  where booking_code = p_booking_code and user_id = v_user_id
  for update;

  if not found then
    raise exception 'Không tìm thấy đơn đặt tour của tài khoản này.' using errcode = 'P0002';
  end if;

  if v_booking.payment_status = 'paid' then
    return v_booking;
  end if;
  if v_booking.booking_status in ('cancelled','rejected') then
    raise exception 'Đơn đã hủy nên không thể thanh toán.' using errcode = '22023';
  end if;

  insert into public.payments (
    booking_id, provider, provider_transaction_id, amount, currency, status, paid_at, metadata
  ) values (
    v_booking.id, 'demo', v_transaction_id, v_booking.subtotal, v_booking.currency,
    'succeeded', now(), jsonb_build_object('simulation', true, 'notice', 'Demo only; no real money charged')
  );

  update public.bookings
  set payment_status = 'paid'
  where id = v_booking.id
  returning * into v_booking;

  return v_booking;
end;
$$;

revoke all on function public.simulate_vora_payment(text) from public, anon;
grant execute on function public.simulate_vora_payment(text) to authenticated;
