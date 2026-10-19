insert into public.tours
(slug,title,destination,duration,description,image_url,price_per_person,currency,rating,review_count,highlights, itinerary, flight_info, hotel_info, transfer_info, guide_info, immigration_guide,status)
values
('seoul-nami-hanok-5n4d','Tour Tự Túc Hàn Quốc: Seoul & Trải Nghiệm Văn Hóa','Hàn Quốc','4 Ngày 3 Đêm','Khám phá Seoul với gói dịch vụ du lịch và cẩm nang nhập cảnh tích hợp.',null,15990000,'VND',4.8,267,
'["Vé bay khứ hồi","Khách sạn trung tâm","Xe đón tiễn sân bay","HDV bản địa","Cẩm nang nhập cảnh Hàn Quốc"]'::jsonb,
'[]'::jsonb,'{}'::jsonb,'{}'::jsonb,'{}'::jsonb,'{}'::jsonb,
'{"country":"Hàn Quốc","systemName":"Hướng dẫn nhập cảnh Hàn Quốc"}'::jsonb,'published'),
('tokyo-fuji-kyoto-5n4d','Tour Tự Túc Nhật Bản: Tokyo & Kyoto','Nhật Bản','5 Ngày 4 Đêm','Hành trình Nhật Bản kết hợp Tokyo, Kyoto và hướng dẫn chuẩn bị nhập cảnh.',null,22990000,'VND',4.9,312,
'["Vé bay khứ hồi","Khách sạn tiện di chuyển","Hỗ trợ xe đưa đón","HDV bản địa","Cẩm nang nhập cảnh Nhật Bản"]'::jsonb,
'[]'::jsonb,'{}'::jsonb,'{}'::jsonb,'{}'::jsonb,'{}'::jsonb,
'{"country":"Nhật Bản","systemName":"Visit Japan Web"}'::jsonb,'published')
on conflict (slug) do update set
 title=excluded.title,destination=excluded.destination,duration=excluded.duration,
 description=excluded.description,price_per_person=excluded.price_per_person,
 currency=excluded.currency,rating=excluded.rating,review_count=excluded.review_count,
 highlights=excluded.highlights,flight_info=excluded.flight_info,hotel_info=excluded.hotel_info,
 transfer_info=excluded.transfer_info,guide_info=excluded.guide_info,
 immigration_guide=excluded.immigration_guide,status='published',updated_at=now();