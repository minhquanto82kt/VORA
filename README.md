# VORA — Nền tảng thương mại điện tử dịch vụ du lịch

> Dự án học thuật về quản trị tác nghiệp thương mại điện tử, xây dựng website minh họa cho dịch vụ du lịch quốc tế dưới thương hiệu **VORA**.

## Tổng quan

VORA hướng đến nhóm khách hàng trẻ từ 18–35 tuổi, đặc biệt là người tự lên kế hoạch du lịch nước ngoài hoặc lần đầu đi quốc tế. Website định hướng hỗ trợ người dùng tìm hiểu dịch vụ, tham khảo lịch trình và chuẩn bị thông tin cần thiết trước chuyến đi.

Ý tưởng dịch vụ bao gồm tour, khách sạn, vé máy bay/phương tiện di chuyển, thẻ SIM/eSIM quốc tế để khách hàng kết nối khi ở nước ngoài, các dịch vụ bổ sung và nội dung hướng dẫn thủ tục nhập cảnh/lưu trú. Đây là phạm vi định hướng của dự án; các tính năng hoặc tích hợp chỉ được xem là hoạt động thực tế khi đã được triển khai và kiểm thử trong mã nguồn.

## Mục tiêu dự án

- Xây dựng giao diện website thương mại điện tử dịch vụ du lịch rõ ràng, dễ sử dụng.
- Minh họa hành trình khách hàng từ tìm hiểu dịch vụ đến đặt dịch vụ và theo dõi thông tin.
- Vận dụng kiến thức quản trị tác nghiệp thương mại điện tử vào quy trình phục vụ khách hàng.
- Phân tích quy trình, nguồn lực, chất lượng dịch vụ, rủi ro và các chỉ số đánh giá hiệu quả.

## Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Giao diện | React, TypeScript, Vite |
| Kiểu dáng | Tailwind CSS, Sass/SCSS |
| Biểu tượng | Lucide React |
| Hiệu ứng giao diện | Motion |
| Dữ liệu và dịch vụ backend | Supabase JS (khi được cấu hình) |
| Công cụ AI | Google GenAI SDK (khi được cấu hình) |
| Máy chủ phụ trợ | Express (theo cấu hình dự án) |
| Quản lý mã nguồn | Git, GitHub |
| Triển khai | Vercel |

## Nhóm chức năng định hướng

- **Khám phá dịch vụ:** giới thiệu tour, thông tin điểm đến và các dịch vụ bổ sung phù hợp.
- **Kết nối khi đi nước ngoài:** định hướng cung cấp SIM vật lý hoặc eSIM quốc tế, giúp khách hàng chuẩn bị kết nối dữ liệu trước chuyến đi. Nhà mạng, quốc gia hỗ trợ, dung lượng, thời hạn, giá và quy trình kích hoạt cần được xác nhận theo từng gói trước khi bán.
- **Hỗ trợ quyết định:** cung cấp thông tin cần thiết để khách hàng so sánh và chuẩn bị chuyến đi.
- **Đặt dịch vụ:** minh họa luồng đặt tour/dịch vụ và thu thập thông tin đặt chỗ.
- **Thanh toán demo:** phục vụ trình diễn quy trình trong phạm vi bài tập; không mặc định là giao dịch tiền thật.
- **Hỗ trợ trước chuyến đi:** cẩm nang khai báo nhập cảnh trực tuyến cho Trung Quốc, Nhật Bản và Hàn Quốc, kèm hướng dẫn từng bước, thời điểm thực hiện và lưu ý quan trọng. Xem [tài liệu các nền tảng chính thức](docs/arrival-procedures/README.md).
- **Hỗ trợ khách hàng:** định hướng xây dựng FAQ, chính sách dịch vụ, hỗ trợ sự cố và tiếp nhận đánh giá.

> Lưu ý: danh sách trên mô tả phạm vi và định hướng sản phẩm. Hãy kiểm tra trực tiếp website và mã nguồn để xác nhận trạng thái của từng tính năng; không nên hiểu mọi chức năng hoặc cổng thanh toán là đã hoạt động đầy đủ.

## Phạm vi điểm đến và nghiệp vụ theo Chương I

VORA chỉ cung cấp nội dung dịch vụ cho **Trung Quốc, Nhật Bản và Hàn Quốc**. Danh mục tour lấy từ Supabase cũng được lọc theo ba điểm đến này; dữ liệu ngoài phạm vi không hiển thị trong danh mục website.

Website bám theo ba nhóm nhu cầu được xác định trong Chương I:

- **Khách đi tour:** tham khảo gói tour và lịch trình, sau đó gửi yêu cầu để kiểm tra khả năng cung ứng.
- **Khách du lịch tự túc:** tìm hướng dẫn viên theo điểm đến, ngôn ngữ, khu vực và hình thức theo giờ/theo ngày; tự tạo, chỉnh sửa và lưu lịch trình.
- **Khách công tác ngắn hạn:** chọn mục đích công tác/hội nghị/sự kiện trong công cụ lịch trình, nhập địa điểm sự kiện, khung giờ rảnh và nhu cầu hướng dẫn viên/di chuyển để chuẩn bị lịch trình phù hợp.

Biểu mẫu hỗ trợ trước chuyến đi tiếp nhận câu hỏi về visa, nhập cảnh và đăng ký lưu trú khi áp dụng. Đây là chức năng tiếp nhận yêu cầu, không thay thế tư vấn pháp lý hoặc xác nhận của cơ quan chức năng. Hướng dẫn cần được đối chiếu với nguồn chính thức của từng điểm đến.

## Hướng dẫn viên và hỗ trợ du lịch tự túc

- Tìm hồ sơ hướng dẫn viên theo điểm đến, ngôn ngữ, khu vực và mức giá mẫu; gửi yêu cầu theo giờ hoặc theo ngày.
- Tạo, chỉnh sửa, thêm/xóa hoạt động trong lịch trình tự túc; lưu lịch trình trong trình duyệt.
- Cẩm nang thực tế về giao thông, SIM/eSIM, lưu trú và checklist trước chuyến đi.
- Form yêu cầu hỗ trợ nhập cảnh/visa/lưu trú độc lập với tour; có thể liên kết booking nếu có.
- Các hồ sơ hướng dẫn viên và mức giá hiện là dữ liệu minh họa. Yêu cầu trực tuyến cần người dùng đăng nhập và áp dụng migration Supabase tương ứng.

### Migration Supabase cho module hỗ trợ du lịch

Áp dụng `supabase/migrations/20261019080000_vora_guide_and_travel_support.sql` trước khi gửi yêu cầu trực tuyến. Bảng mới có Row Level Security và người dùng chỉ đọc được yêu cầu của chính mình. Khi chưa cấu hình backend hoặc chưa đăng nhập, form chỉ lưu dữ liệu demo trên thiết bị; giao diện cần hiển thị rõ trạng thái này.

## Cấu trúc và quy trình tác nghiệp

Quy trình nghiệp vụ được nghiên cứu theo hành trình:

1. Khách hàng tìm kiếm và xem thông tin dịch vụ.
2. Khách hàng lựa chọn phương án và cung cấp thông tin cần thiết.
3. Hệ thống ghi nhận yêu cầu đặt dịch vụ và hiển thị trạng thái phù hợp.
4. Khách hàng nhận thông tin xác nhận theo phạm vi triển khai.
5. Đơn vị cung cấp dịch vụ thực hiện việc phục vụ; khách hàng nhận hướng dẫn trước chuyến đi.
6. Sau dịch vụ, khách hàng có thể gửi phản hồi để hỗ trợ cải tiến chất lượng.

Trong báo cáo học thuật, quy trình có thể được phân tích bằng mô hình đầu vào – quy trình – đầu ra (I–T–O), mô hình 4Vs, sơ đồ Swimlane, KPI và ma trận rủi ro.

## Cài đặt và chạy trên máy

### Yêu cầu

- Node.js phiên bản tương thích với các dependency trong dự án.
- npm.
- Git.

### Các bước

```bash
git clone https://github.com/minhquanto82kt/VORA.git
cd VORA
npm install
npm run dev
```

Mở địa chỉ được Vite hiển thị trong terminal. Theo cấu hình hiện tại, máy chủ phát triển sử dụng cổng `3000`.

### Kiểm tra trước khi triển khai

```bash
npm run lint
npm run build
```

- `npm run lint`: kiểm tra TypeScript bằng `tsc --noEmit`.
- `npm run build`: tạo bản build production bằng Vite.

Nếu dự án cần biến môi trường cho Supabase, Google GenAI hoặc dịch vụ khác, hãy kiểm tra tên biến được đọc trong mã nguồn và cấu hình chúng trong file `.env.local` theo đúng yêu cầu. Không đưa khóa bí mật vào GitHub hoặc mã nguồn phía trình duyệt.

## Triển khai trên Vercel

1. Kết nối repository GitHub với dự án Vercel.
2. Chọn nhánh `main` làm Production Branch.
3. Kiểm tra Build Command là `npm run build` và Output Directory là `dist` nếu Vercel không tự nhận diện.
4. Đảm bảo các biến môi trường cần thiết đã được cấu hình trong Vercel.
5. Sau mỗi commit được đẩy lên `main`, kiểm tra deployment mới nhất, commit SHA, trạng thái build và log nếu thất bại.

**Lưu ý về quyền triển khai:** nếu Vercel báo commit author không có quyền đóng góp hoặc deployment bị `Blocked`, việc cập nhật README không tự khắc phục được vấn đề quyền. Cần xử lý riêng tài khoản GitHub liên kết, quyền truy cập repository và giới hạn của gói Vercel đang sử dụng.

## Bảo mật và dữ liệu

- Với hướng dẫn nhập cảnh, ưu tiên liên kết đến nền tảng chính thức; quy định và thời hạn có thể thay đổi nên người dùng cần kiểm tra lại trước chuyến đi.

- Không commit `.env`, access token, API key, mật khẩu hoặc dữ liệu khách hàng thật.
- Chỉ sử dụng dữ liệu mẫu khi trình diễn chức năng demo.
- Nếu kết nối Supabase, cần cấu hình Row Level Security (RLS) và chính sách quyền truy cập phù hợp.
- Không tuyên bố thanh toán, đặt chỗ hoặc gửi email là giao dịch thực tế nếu chưa tích hợp và kiểm thử với nhà cung cấp.

## Phạm vi học thuật

Dự án phục vụ bài tập về quản trị tác nghiệp thương mại điện tử. Các nội dung phân tích có thể bao gồm:

- Quy trình cung cấp dịch vụ và phối hợp giữa khách hàng, website, bộ phận hỗ trợ và nhà cung cấp.
- Nguồn lực đầu vào, các bước xử lý và đầu ra của quy trình.
- Chất lượng dịch vụ, thời gian phản hồi và trải nghiệm khách hàng.
- KPI vận hành, rủi ro phát sinh và phương án kiểm soát.
- Đề xuất cải tiến quy trình dựa trên dữ liệu được ghi nhận; không tự tạo số liệu thị trường hoặc kết quả kinh doanh.

## Nhóm thực hiện

Dự án được thực hiện theo nhóm **5 thành viên**. Phân công chi tiết, tên thành viên và phần việc nên được cập nhật theo nhiệm vụ thực tế của nhóm.

## Thông tin repository

- GitHub: https://github.com/minhquanto82kt/VORA
- Nhánh triển khai chính: `main`
- Nền tảng triển khai: Vercel

---

**VORA — Lên kế hoạch rõ ràng hơn, sẵn sàng cho hành trình của bạn.**
