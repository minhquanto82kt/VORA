export interface ArrivalProcedurePlatform {
  country: string;
  countryCode: string;
  systemName: string;
  authority: string;
  officialUrl: string;
  timeframe: string;
  purpose: string;
  steps: string[];
  notes: string[];
}

export const ARRIVAL_PROCEDURES: ArrivalProcedurePlatform[] = [
  {
    country: 'Trung Quốc',
    countryCode: 'CN',
    systemName: 'Online Arrival Card',
    authority: 'National Immigration Administration (NIA)',
    officialUrl: 'https://s.nia.gov.cn/ArrivalCardFillingPC/',
    timeframe: 'Có thể khai báo trực tuyến trước chuyến đi. Kiểm tra hướng dẫn hiện hành của NIA.',
    purpose: 'Khai báo thông tin nhập cảnh dành cho người nước ngoài thuộc diện phải khai báo.',
    steps: [
      'Chuẩn bị hộ chiếu và thông tin chuyến đi.',
      'Mở cổng NIA chính thức và chọn khai báo Arrival Card.',
      'Điền thông tin cá nhân, chuyến đi và nơi lưu trú theo biểu mẫu.',
      'Kiểm tra kỹ thông tin, gửi khai báo và lưu lại xác nhận nếu được cấp.'
    ],
    notes: [
      'Một số nhóm hành khách được miễn khai báo; hãy kiểm tra hướng dẫn NIA trước khi đi.',
      'Nếu không khai báo online trước, có thể có phương án khai báo tại cửa khẩu theo hướng dẫn của cơ quan chức năng.',
      'Cảnh giác website giả mạo thu phí; dùng đúng tên miền s.nia.gov.cn.'
    ]
  },
  {
    country: 'Nhật Bản',
    countryCode: 'JP',
    systemName: 'Visit Japan Web',
    authority: 'Digital Agency, Government of Japan',
    officialUrl: 'https://www.vjw.digital.go.jp/',
    timeframe: 'Hoàn thành trước khi đến để thuận tiện làm thủ tục; kiểm tra hướng dẫn chính thức mới nhất.',
    purpose: 'Đăng ký thông tin cho thủ tục nhập cảnh và khai báo hải quan điện tử.',
    steps: [
      'Tạo tài khoản hoặc đăng nhập Visit Japan Web.',
      'Đăng ký thông tin người đi và hộ chiếu.',
      'Đăng ký lịch trình đến Nhật và thông tin lưu trú.',
      'Hoàn thành phần thủ tục nhập cảnh/hải quan được hệ thống yêu cầu và lưu mã QR nếu có.'
    ],
    notes: [
      'Visit Japan Web không phải hệ thống cấp visa và không bảo đảm được phép nhập cảnh.',
      'Kiểm tra hướng dẫn chính thức về cách sử dụng mã QR và yêu cầu áp dụng cho chuyến đi của bạn.'
    ]
  },
  {
    country: 'Hàn Quốc',
    countryCode: 'KR',
    systemName: 'e-Arrival Card',
    authority: 'Korea Immigration Service, Ministry of Justice',
    officialUrl: 'https://www.e-arrivalcard.go.kr/',
    timeframe: 'Cổng chính thức cho phép nộp trong vòng 3 ngày trước ngày đến Hàn Quốc.',
    purpose: 'Khai báo điện tử thông tin hộ chiếu, hành trình và nơi lưu trú khi nhập cảnh.',
    steps: [
      'Kiểm tra trên cổng chính thức xem bạn có thuộc diện cần nộp e-Arrival Card hay không.',
      'Chuẩn bị hộ chiếu, email, thông tin chuyến bay và địa chỉ lưu trú.',
      'Điền thông tin cá nhân và hành trình trên cổng chính thức.',
      'Kiểm tra, gửi tờ khai và lưu số xác nhận hoặc bản sao theo hướng dẫn.'
    ],
    notes: [
      'Dịch vụ e-Arrival Card chính thức miễn phí.',
      'Website chính thức cảnh báo các trang giả mạo; không nhập thông tin thanh toán trên website khác.',
      'Một số diện hành khách có thể được miễn; hãy dùng công cụ hướng dẫn chính thức để kiểm tra.'
    ]
  }
];
