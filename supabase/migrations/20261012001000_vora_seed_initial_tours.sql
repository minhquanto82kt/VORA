insert into public.tours
(slug,title,destination,duration,description,image_url,price_per_person,currency,rating,review_count,highlights, itinerary, flight_info, hotel_info, transfer_info, guide_info, immigration_guide,status)
values
('singapore-marina-gardens-4n3d','Tour Tự Túc Singapore: Marina Bay & Gardens by the Bay','Singapore','4 Ngày 3 Đêm','Gói du lịch Singapore tích hợp vé bay, khách sạn, xe riêng, hướng dẫn viên và cẩm nang nhập cảnh.',null,11990000,'VND',4.9,384,
'["Bay thẳng Vietnam Airlines / Singapore Airlines (23kg ký gửi)","Khách sạn 4 sao gần ga MRT","Xe riêng đón tiễn sân bay Changi","HDV bản địa nói tiếng Việt hỗ trợ 24/7","Tặng bộ cẩm nang SG Arrival Card"]'::jsonb,
'[]'::jsonb,
'{"airline":"Vietnam Airlines","flightNumberOutbound":"VN651 (SGN 09:15 - SIN 12:20)","flightNumberReturn":"VN650 (SIN 13:25 - SGN 14:35)","route":"SGN / HAN ⇄ SIN","departureTime":"09:15","arrivalTime":"12:20","baggage":"23kg ký gửi + 12kg xách tay","class":"Phổ thông tiêu chuẩn"}'::jsonb,
'{"name":"Hotel Jen Orchardgateway Singapore by Shangri-La (4 Sao)","stars":4,"location":"277 Orchard Road, Singapore","roomType":"Phòng Deluxe King / Twin City View","amenities":["Buffet sáng","Hồ bơi vô cực","Wi-Fi miễn phí"],"checkInTime":"15:00","checkOutTime":"12:00","breakfastIncluded":true}'::jsonb,
'{"vehicleType":"Xe Toyota Alphard / HiAce 7-10 chỗ đưa đón riêng","pickupAirport":"Sân bay Quốc tế Changi Terminal 3","dropoffHotel":"Hotel Jen Orchardgateway","includedTrips":"Đón sân bay và tiễn sân bay","driverNote":"Tài xế cầm biển đón tên VORA"}'::jsonb,
'{"name":"Kenji Nguyễn (Nguyễn Hoàng Long)","languages":["Tiếng Việt","Tiếng Anh","Tiếng Hoa"],"role":"HDV thường trú tại Singapore, hỗ trợ 24/7","phone":"+65 9123 4567","avatar":"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80","experienceYears":8}'::jsonb,
'{"country":"Singapore","systemName":"Singapore Arrival Card (SGAC)","officialUrl":"https://eservices.ica.gov.sg/sgarrivalcard/","requiredTimeframe":"Trong vòng 3 ngày trước khi hạ cánh"}'::jsonb,'published'),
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