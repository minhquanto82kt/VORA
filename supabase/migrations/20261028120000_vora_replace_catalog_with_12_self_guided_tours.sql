-- Replace the legacy public catalog with the 12 approved self-guided itineraries.
-- Archive old tours instead of deleting them so existing booking references remain intact.

update public.tours
set status = 'archived',
    updated_at = now()
where status = 'published'
  and destination in ('Trung Quốc', 'Nhật Bản', 'Hàn Quốc')
  and slug not in (
    'beijing-forbidden-city-great-wall-4d3n',
    'zhangjiajie-national-forest-tianmen-5d4n',
    'xian-terracotta-warriors-silk-road-4d3n',
    'hangzhou-suzhou-west-lake-gardens-4d3n',
    'tokyo-city-pop-culture-4d3n',
    'kyoto-nara-osaka-kansai-5d4n',
    'fuji-kawaguchiko-hakone-nature-3d2n',
    'takayama-shirakawago-old-villages-4d3n',
    'seoul-palaces-kculture-shopping-4d3n',
    'busan-coast-gamcheon-food-4d3n',
    'jeju-volcanic-coast-nature-4d3n',
    'gyeongju-silla-heritage-3d2n'
  );

insert into public.tours
(slug, title, destination, duration, description, image_url, price_per_person, currency, rating, review_count, highlights, itinerary, flight_info, hotel_info, transfer_info, guide_info, immigration_guide, status)
values
('beijing-forbidden-city-great-wall-4d3n', 'Bắc Kinh: Dấu Ấn Hoàng Cung & Vạn Lý Trường Thành', 'Trung Quốc', '4 Ngày 3 Đêm', 'Ngân sách dự toán tham khảo cho lịch trình tự túc; không phải báo giá dịch vụ đã xác nhận.', null, 14500000, 'VND', null, 0, '["Tử Cấm Thành và khu vực trung tâm lịch sử","Vạn Lý Trường Thành","Thiên Đàn hoặc phố cổ theo thời gian thực tế"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Trung Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Trung Quốc","officialUrl":"https://www.visaforchina.cn/"}'::jsonb, 'published'),
('zhangjiajie-national-forest-tianmen-5d4n', 'Trương Gia Giới: Núi Đá Trong Mây & Thiên Môn Sơn', 'Trung Quốc', '5 Ngày 4 Đêm', 'Lịch trình thiên nhiên tự túc; kiểm tra thời tiết, giờ hoạt động và phương án di chuyển trước khi đi.', null, 18500000, 'VND', null, 0, '["Công viên rừng quốc gia Trương Gia Giới","Khu vực Thiên Môn Sơn","Sắp xếp điểm tham quan theo thời tiết và sức khỏe"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Trung Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Trung Quốc","officialUrl":"https://www.visaforchina.cn/"}'::jsonb, 'published'),
('xian-terracotta-warriors-silk-road-4d3n', 'Tây An: Đội Quân Đất Nung & Con Đường Tơ Lụa', 'Trung Quốc', '4 Ngày 3 Đêm', 'Hành trình lịch sử, kiến trúc cổ và ẩm thực địa phương theo nhịp tự túc.', null, 13500000, 'VND', null, 0, '["Bảo tàng Đội quân đất nung","Tường thành cổ Tây An","Khu phố Hồi giáo và ẩm thực địa phương"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Trung Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Trung Quốc","officialUrl":"https://www.visaforchina.cn/"}'::jsonb, 'published'),
('hangzhou-suzhou-west-lake-gardens-4d3n', 'Hàng Châu – Tô Châu: Hồ Tây & Vườn Cổ Giang Nam', 'Trung Quốc', '4 Ngày 3 Đêm', 'Tuyến kết hợp cảnh hồ, vườn cổ và nhịp sống thư thái vùng Giang Nam.', null, 14500000, 'VND', null, 0, '["Hồ Tây ở Hàng Châu","Vườn cổ và kênh đào tại Tô Châu","Trải nghiệm trà và kiến trúc truyền thống"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Trung Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Trung Quốc","officialUrl":"https://www.visaforchina.cn/"}'::jsonb, 'published'),
('tokyo-city-pop-culture-4d3n', 'Tokyo: Văn Hóa Đại Chúng, Phố Cổ & Mua Sắm', 'Nhật Bản', '4 Ngày 3 Đêm', 'Lịch trình đô thị linh hoạt cho người đi Nhật lần đầu và người yêu văn hóa đại chúng.', null, 22000000, 'VND', null, 0, '["Shibuya và Shinjuku","Asakusa và khu phố truyền thống","Akihabara hoặc khu mua sắm theo sở thích"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Nhật Bản","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Nhật Bản","officialUrl":"https://www.mofa.go.jp/j_info/visit/visa/"}'::jsonb, 'published'),
('kyoto-nara-osaka-kansai-5d4n', 'Kyoto – Nara – Osaka: Ba Sắc Thái Vùng Kansai', 'Nhật Bản', '5 Ngày 4 Đêm', 'Kết hợp kiến trúc truyền thống, di tích lịch sử và ẩm thực đường phố.', null, 21500000, 'VND', null, 0, '["Đền chùa và phố cổ Kyoto","Công viên Nara và các di tích","Dotonbori và ẩm thực Osaka"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Nhật Bản","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Nhật Bản","officialUrl":"https://www.mofa.go.jp/j_info/visit/visa/"}'::jsonb, 'published'),
('fuji-kawaguchiko-hakone-nature-3d2n', 'Núi Phú Sĩ – Kawaguchiko – Hakone: Nhật Bản Thiên Nhiên', 'Nhật Bản', '3 Ngày 2 Đêm', 'Chuyến đi ngắn ngắm núi, hồ và cảnh quan thiên nhiên; tầm nhìn phụ thuộc thời tiết.', null, 17500000, 'VND', null, 0, '["Hồ Kawaguchiko và điểm ngắm núi Phú Sĩ","Hakone và cảnh quan núi","Tự chọn trải nghiệm suối nước nóng phù hợp"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Nhật Bản","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Nhật Bản","officialUrl":"https://www.mofa.go.jp/j_info/visit/visa/"}'::jsonb, 'published'),
('takayama-shirakawago-old-villages-4d3n', 'Takayama – Shirakawa-go: Làng Cổ Giữa Núi Nhật Bản', 'Nhật Bản', '4 Ngày 3 Đêm', 'Dành cho người thích làng cổ, kiến trúc gỗ và cảnh quan vùng núi.', null, 24500000, 'VND', null, 0, '["Phố cổ Takayama","Làng Shirakawa-go với nhà mái tranh","Lên kế hoạch xe buýt và nối chuyến trước"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Nhật Bản","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Nhật Bản","officialUrl":"https://www.mofa.go.jp/j_info/visit/visa/"}'::jsonb, 'published'),
('seoul-palaces-kculture-shopping-4d3n', 'Seoul: Cung Điện, Phố Mua Sắm & K-Culture', 'Hàn Quốc', '4 Ngày 3 Đêm', 'Khám phá Seoul theo từng khu vực, từ di sản đến thời trang và văn hóa đại chúng.', null, 13500000, 'VND', null, 0, '["Gyeongbokgung và khu Bukchon","Hongdae, Myeongdong hoặc Seongsu","Quán cà phê, mỹ phẩm và địa điểm K-culture"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Hàn Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Hàn Quốc","officialUrl":"https://www.visa.go.kr/"}'::jsonb, 'published'),
('busan-coast-gamcheon-food-4d3n', 'Busan: Thành Phố Biển, Làng Nghệ Thuật & Ẩm Thực', 'Hàn Quốc', '4 Ngày 3 Đêm', 'Một lựa chọn khác Seoul với biển, cảnh quan đô thị và ẩm thực địa phương.', null, 14500000, 'VND', null, 0, '["Làng văn hóa Gamcheon","Haeundae và khu vực ven biển","Chợ địa phương và món ăn vùng biển"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Hàn Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Hàn Quốc","officialUrl":"https://www.visa.go.kr/"}'::jsonb, 'published'),
('jeju-volcanic-coast-nature-4d3n', 'Jeju: Đảo Núi Lửa, Cung Đường Ven Biển & Thiên Nhiên', 'Hàn Quốc', '4 Ngày 3 Đêm', 'Hành trình thiên nhiên; cần tính kỹ phương án di chuyển giữa các điểm trên đảo.', null, 16500000, 'VND', null, 0, '["Seongsan Ilchulbong","Bãi biển và cung đường ven biển","Có thể cân nhắc đảo Udo nếu thời tiết và lịch trình phù hợp"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Hàn Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Hàn Quốc","officialUrl":"https://www.visa.go.kr/"}'::jsonb, 'published'),
('gyeongju-silla-heritage-3d2n', 'Gyeongju: Di Sản Cổ & Văn Hóa Vương Quốc Silla', 'Hàn Quốc', '3 Ngày 2 Đêm', 'Lịch trình thiên về di sản và lịch sử, phù hợp với người muốn khám phá Hàn Quốc sâu hơn.', null, 14500000, 'VND', null, 0, '["Các di tích lịch sử thời Silla","Chùa Bulguksa","Khu Donggung và Wolji vào buổi tối"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{}'::jsonb, '{"country":"Hàn Quốc","systemName":"Hướng dẫn kiểm tra visa và nhập cảnh Hàn Quốc","officialUrl":"https://www.visa.go.kr/"}'::jsonb, 'published')
on conflict (slug) do update set
  title = excluded.title,
  destination = excluded.destination,
  duration = excluded.duration,
  description = excluded.description,
  image_url = excluded.image_url,
  price_per_person = excluded.price_per_person,
  currency = excluded.currency,
  rating = null,
  review_count = 0,
  highlights = excluded.highlights,
  itinerary = excluded.itinerary,
  flight_info = excluded.flight_info,
  hotel_info = excluded.hotel_info,
  transfer_info = excluded.transfer_info,
  guide_info = excluded.guide_info,
  immigration_guide = excluded.immigration_guide,
  status = 'published',
  updated_at = now();
