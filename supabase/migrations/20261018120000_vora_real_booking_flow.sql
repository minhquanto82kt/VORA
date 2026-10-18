-- Make booking requests durable and keep payment/confirmation separate.
alter table public.bookings
  add column if not exists preferred_payment_method text not null default 'bank_transfer'
  check (preferred_payment_method in ('vnpay','momo','card','bank_transfer'));

create or replace function public.create_vora_booking(
  p_tour_id uuid,
  p_departure_date date,
  p_contact_name text,
  p_contact_email text,
  p_contact_phone text,
  p_special_requests text,
  p_payment_method text,
  p_travelers jsonb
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

  select * into v_tour
  from public.tours
  where id = p_tour_id and status = 'published';
  if not found then
    raise exception 'Tour không còn được mở đăng ký hoặc không tồn tại.' using errcode = 'P0002';
  end if;

  insert into public.bookings (
    user_id, tour_id, departure_date, adults, children,
    contact_name, contact_email, contact_phone, special_requests,
    subtotal, currency, booking_status, payment_status, preferred_payment_method
  ) values (
    v_user_id, v_tour.id, p_departure_date, v_count, 0,
    trim(p_contact_name), lower(trim(p_contact_email)), trim(p_contact_phone), nullif(trim(p_special_requests), ''),
    v_tour.price_per_person * v_count, v_tour.currency, 'pending', 'unpaid', p_payment_method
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

revoke all on function public.create_vora_booking(uuid,date,text,text,text,text,text,jsonb) from public, anon;
grant execute on function public.create_vora_booking(uuid,date,text,text,text,text,text,jsonb) to authenticated;
