# Cẩm nang khai báo nhập cảnh trực tuyến — VORA

Thư mục này lưu tài liệu tham khảo và đường dẫn đến các cổng khai báo nhập cảnh chính thức dành cho khách đi **Trung Quốc, Nhật Bản và Hàn Quốc**.

## Cổng thông tin chính thức

| Quốc gia | Hệ thống | Website chính thức | Ghi chú |
|---|---|---|---|
| Trung Quốc | Online Arrival Card — National Immigration Administration (NIA) | https://s.nia.gov.cn/ArrivalCardFillingPC/ | Kiểm tra hướng dẫn NIA và các trường hợp được miễn khai báo. |
| Nhật Bản | Visit Japan Web — Digital Agency | https://www.vjw.digital.go.jp/ | Hỗ trợ thủ tục nhập cảnh và khai báo hải quan điện tử. Không phải hệ thống cấp visa. |
| Hàn Quốc | e-Arrival Card — Korea Immigration Service | https://www.e-arrivalcard.go.kr/ | Cổng chính thức ghi nhận có thể nộp trong vòng 3 ngày trước ngày đến; dịch vụ chính thức miễn phí. |

## Thành phần liên quan trong mã nguồn

- Dữ liệu nền tảng và hướng dẫn: `src/data/arrivalProcedures.ts`
- Giao diện cẩm nang: `src/components/ImmigrationGuideView.tsx`
- Điểm mở giao diện: `src/App.tsx`, tab `guidebook`

## Quy tắc nội dung và an toàn

1. Chỉ liên kết trực tiếp đến tên miền chính thức của cơ quan quản lý.
2. Không tuyên bố thời hạn khai báo là giống nhau ở cả ba quốc gia. Hiển thị thời điểm theo từng hệ thống và yêu cầu người dùng kiểm tra hướng dẫn mới nhất.
3. Không yêu cầu khách gửi ảnh hộ chiếu qua VORA nếu không cần thiết; dữ liệu hộ chiếu cần được nhập trực tiếp trên cổng chính thức.
4. Không khẳng định khai báo điện tử thay thế visa, giấy tờ nhập cảnh khác hoặc bảo đảm được phép nhập cảnh.
5. Không quảng cáo dịch vụ khai báo chính thức là có phí nếu cơ quan quản lý công bố miễn phí. Đặc biệt, cổng e-Arrival Card của Hàn Quốc cảnh báo website giả mạo thu thập thông tin thanh toán.
6. Trước khi thay đổi URL hoặc quy định, xác minh lại trên nguồn chính phủ/cơ quan nhập cảnh chính thức.

## Nguồn chính thức để kiểm tra lại

- Trung Quốc — thông báo của cơ quan ngoại giao Trung Quốc về khai báo Arrival Card: https://np.china-embassy.gov.cn/eng/News/202512/t20251203_11766077.htm
- Nhật Bản — Digital Agency: https://www.digital.go.jp/en/policies/visit_japan_web
- Hàn Quốc — e-Arrival Card: https://www.e-arrivalcard.go.kr/

> Tài liệu này là hướng dẫn tham khảo cho website VORA, không phải tư vấn pháp lý hoặc quyết định nhập cảnh. Quy định có thể thay đổi; hành khách cần kiểm tra điều kiện áp dụng theo quốc tịch, loại hộ chiếu, visa và hành trình cụ thể.
