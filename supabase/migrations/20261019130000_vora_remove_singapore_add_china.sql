-- VORA only offers travel services for China, Japan, and South Korea.
-- Remove the legacy Singapore demo tour from the live catalog.
delete from public.tours
where lower(trim(destination)) = 'singapore'
   or slug = 'singapore-marina-gardens-4n3d';

-- Clear unverified review metrics from seeded demo tours.
update public.tours
set rating = null, review_count = 0
where destination in ('Trung Quốc', 'Nhật Bản', 'Hàn Quốc');

-- Add a China demo tour so all three supported destinations are represented.
insert into public.tours
(slug, title, destination, duration, description, image_url, price_per_person, currency, rating, review_count, highlights, itinerary, flight_info, hotel_info, transfer_info, guide_info, immigration_guide, status)
values
('shanghai-city-culture-4n3d',
 'Tour Tự Túc Trung Quốc: Thượng Hải & Trải Nghiệm Văn Hóa',
 'Trung Quốc',
 '4 Ngày 3 Đêm',
 'Gói dịch vụ du lịch Thượng Hải gồm hành trình tham khảo, lưu trú, di chuyển và cẩm nang chuẩn bị nhập cảnh. Các điều kiện thực tế cần được xác nhận với nhà cung cấp và cơ quan chính thức trước khi đặt.',
 null,
 16990000, 'VND', null, 0,
 '["Hành trình tham khảo tại Thượng Hải","Gợi ý lưu trú và di chuyển nội thành","Checklist giấy tờ trước chuyến đi","Hỗ trợ chuẩn bị thông tin nhập cảnh từ nguồn chính thức"]'::jsonb,
 '[]'::jsonb,
 '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb,
 '{"country":"Trung Quốc","systemName":"Hướng dẫn chuẩn bị nhập cảnh Trung Quốc","officialUrl":"https://www.visaforchina.cn/","requiredTimeframe":"Kiểm tra yêu cầu visa và nhập cảnh theo quốc tịch, loại hộ chiếu và ngày đi; xác minh trực tiếp từ nguồn chính thức"}'::jsonb,
 'published')
on conflict (slug) do update set
 title=excluded.title,
 destination=excluded.destination,
 duration=excluded.duration,
 description=excluded.description,
 price_per_person=excluded.price_per_person,
 currency=excluded.currency,
 highlights=excluded.highlights,
 immigration_guide=excluded.immigration_guide,
 status='published',
 updated_at=now();