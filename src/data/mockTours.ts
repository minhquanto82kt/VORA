import { TourPackage } from '../types';
import heroImage from '../assets/images/vora_hero_travel_1791808407832.jpg';
import koreaImage from '../assets/images/tour_korea_allinone_1791808434075.jpg';
import japanImage from '../assets/images/tour_japan_allinone_1791808444301.jpg';

export const HERO_IMAGE = heroImage;

export const MOCK_TOURS: TourPackage[] = [
  {
    id: 'tour-china-01',
    slug: 'shanghai-city-culture-4n3d',
    title: 'Tour Tự Túc Trung Quốc: Thượng Hải & Trải Nghiệm Văn Hóa',
    destination: 'Trung Quốc',
    duration: '4 Ngày 3 Đêm',
    image: heroImage,
    pricePerPerson: 16990000,
    rating: 4.8,
    reviewCount: 0,
    tagline: 'Hành trình tham khảo kết hợp lưu trú, di chuyển và hướng dẫn chuẩn bị trước chuyến đi',
    highlights: [
      'Khám phá các điểm tham quan nổi bật tại Thượng Hải',
      'Gợi ý lưu trú và phương tiện di chuyển nội thành',
      'Checklist giấy tờ cần chuẩn bị trước chuyến đi',
      'Hướng dẫn kiểm tra yêu cầu visa và nhập cảnh từ nguồn chính thức'
    ],
    departureDates: ['2026-11-20', '2026-12-04', '2026-12-18'],
    flight: {
      airline: 'Cần xác nhận theo ngày khởi hành',
      flightNumberOutbound: 'Sẽ được xác nhận khi đặt dịch vụ',
      flightNumberReturn: 'Sẽ được xác nhận khi đặt dịch vụ',
      route: 'Việt Nam ⇄ Thượng Hải',
      departureTime: 'Theo lịch bay được xác nhận',
      arrivalTime: 'Theo lịch bay được xác nhận',
      baggage: 'Theo điều kiện vé của hãng hàng không',
      class: 'Phổ thông'
    },
    hotel: {
      name: 'Khách sạn tại Thượng Hải (sẽ xác nhận trước khi đặt)',
      stars: 4,
      location: 'Thượng Hải, Trung Quốc',
      roomType: 'Phòng tiêu chuẩn đôi / twin, tùy tình trạng',
      amenities: ['Wi-Fi', 'Tiện ích cơ bản theo khách sạn được xác nhận'],
      checkInTime: 'Theo chính sách khách sạn',
      checkOutTime: 'Theo chính sách khách sạn',
      breakfastIncluded: false
    },
    transfer: {
      vehicleType: 'Phương tiện sẽ được xác nhận theo lịch trình',
      pickupAirport: 'Sân bay tại Thượng Hải theo vé đã xác nhận',
      dropoffHotel: 'Khách sạn đã xác nhận',
      includedTrips: 'Cần xác nhận trong báo giá cuối cùng',
      driverNote: 'Không coi thông tin tham khảo là xác nhận dịch vụ thực tế'
    },
    guide: {
      name: 'Điều phối viên VORA',
      languages: ['Tiếng Việt', 'Tiếng Trung (theo tình trạng cung ứng)'],
      role: 'Hỗ trợ chuẩn bị hành trình và kiểm tra thông tin trước chuyến đi',
      phone: 'Xác nhận khi dịch vụ được triển khai',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      experienceYears: 0
    },
    itinerary: [
      { day: 1, title: 'Đến Thượng Hải và nhận phòng', highlights: ['Di chuyển về nơi lưu trú đã xác nhận', 'Kiểm tra thông tin hành trình'], meals: 'Tự túc hoặc theo gói được xác nhận', stay: 'Thượng Hải' },
      { day: 2, title: 'Khám phá khu vực trung tâm Thượng Hải', highlights: ['Tham quan theo lịch trình được chốt trước chuyến đi', 'Kiểm tra giờ mở cửa và điều kiện vé'], meals: 'Tự túc hoặc theo gói được xác nhận', stay: 'Thượng Hải' },
      { day: 3, title: 'Trải nghiệm văn hóa và ẩm thực địa phương', highlights: ['Chọn hoạt động phù hợp với thời gian và ngân sách', 'Xác nhận phương tiện di chuyển trước khi khởi hành'], meals: 'Tự túc hoặc theo gói được xác nhận', stay: 'Thượng Hải' },
      { day: 4, title: 'Trả phòng và khởi hành về Việt Nam', highlights: ['Kiểm tra giờ bay và phương án ra sân bay', 'Lưu giữ xác nhận dịch vụ'], meals: 'Theo lịch trình thực tế', stay: 'Kết thúc hành trình' }
    ],
    immigrationGuide: {
      country: 'Trung Quốc',
      systemName: 'Hướng dẫn chuẩn bị visa và nhập cảnh Trung Quốc',
      officialUrl: 'https://www.visaforchina.cn/',
      requiredTimeframe: 'Kiểm tra yêu cầu theo quốc tịch, loại hộ chiếu và ngày đi; xác minh trực tiếp từ nguồn chính thức',
      steps: [
        { stepNumber: 1, title: 'Kiểm tra yêu cầu visa', description: 'Đối chiếu yêu cầu hiện hành theo loại hộ chiếu và mục đích chuyến đi.', vietnameseTranslation: 'Không sử dụng thông tin visa cũ để quyết định cho chuyến đi mới.', sampleValue: 'Kiểm tra tại cổng thông tin visa chính thức.', tip: 'Điều kiện có thể thay đổi; xác minh trước khi thanh toán dịch vụ.' },
        { stepNumber: 2, title: 'Chuẩn bị hồ sơ', description: 'Chuẩn bị hộ chiếu, lịch trình và giấy tờ theo hướng dẫn chính thức áp dụng cho trường hợp của bạn.', vietnameseTranslation: 'Danh sách giấy tờ cần căn cứ theo hướng dẫn hiện hành.', sampleValue: 'Dùng đúng thông tin trên hộ chiếu và hồ sơ đặt dịch vụ.', tip: 'Không gửi dữ liệu hộ chiếu qua kênh không cần thiết.' },
        { stepNumber: 3, title: 'Xác nhận thông tin chuyến đi', description: 'Đối chiếu vé, nơi lưu trú và lịch trình trước ngày khởi hành.', vietnameseTranslation: 'Dữ liệu đặt dịch vụ phải khớp với hồ sơ cá nhân.', sampleValue: 'Lưu bản sao xác nhận vé và nơi lưu trú.', tip: 'Chỉ dùng booking đã được nhà cung cấp xác nhận.' },
        { stepNumber: 4, title: 'Kiểm tra hướng dẫn mới nhất', description: 'Đọc thông báo từ cơ quan có thẩm quyền trước khi đi.', vietnameseTranslation: 'Cẩm nang VORA không thay thế quyết định của cơ quan xuất nhập cảnh.', sampleValue: 'Kiểm tra lại gần ngày khởi hành.', tip: 'Nếu không chắc, liên hệ cơ quan hoặc đơn vị tư vấn được cấp phép.' }
      ],
      requiredDocuments: ['Hộ chiếu còn hiệu lực theo yêu cầu áp dụng', 'Visa hoặc giấy tờ nhập cảnh phù hợp nếu được yêu cầu', 'Xác nhận vé và nơi lưu trú', 'Các giấy tờ bổ sung theo hướng dẫn chính thức'],
      faq: [{ question: 'Tôi cần visa Trung Quốc không?', answer: 'Điều này phụ thuộc vào quốc tịch, loại hộ chiếu, mục đích và thời gian lưu trú. Hãy xác minh tại nguồn chính thức trước khi đặt.' }]
    }
  },
  {
    id: 'tour-korea-02',
    slug: 'seoul-nami-hanok-5n4d',
    title: 'Tour Tự Túc Hàn Quốc: Seoul & Đảo Nami, Làng Cổ Hanok',
    destination: 'Hàn Quốc',
    duration: '5 Ngày 4 Đêm',
    image: koreaImage,
    pricePerPerson: 14500000,
    rating: 4.88,
    reviewCount: 295,
    tagline: 'Gom trọn Vé bay khứ hồi + Khách sạn 4 sao Myeongdong + Thẻ T-Money & Sim 4G + Xe đưa đón Incheon + Cẩm nang K-ETA & Q-Code',
    highlights: [
      'Bay thẳng Asiana Airlines hoặc Vietnam Airlines đến sân bay Incheon',
      'Khách sạn 4 sao trung tâm Myeongdong (đi bộ 2 phút ra phố ẩm thực)',
      'Xe riêng đón từ sân bay Quốc tế Incheon về tận sảnh khách sạn',
      'Tặng thẻ tàu T-Money nạp sẵn tiền + SIM 4G Data không giới hạn',
      'Bộ công cụ hướng dẫn điền K-ETA / Q-Code y tế chuẩn chỉnh tiếng Việt'
    ],
    departureDates: ['2026-11-18', '2026-11-28', '2026-12-10', '2026-12-24', '2027-01-08'],
    flight: {
      airline: 'Asiana Airlines',
      flightNumberOutbound: 'OZ732 (SGN 23:45 - ICN 06:50+1)',
      flightNumberReturn: 'OZ731 (ICN 19:25 - SGN 22:50)',
      route: 'SGN / HAN ⇄ ICN',
      departureTime: '23:45',
      arrivalTime: '06:50+1',
      baggage: '23kg ký gửi + 10kg xách tay',
      class: 'Economy Standard'
    },
    hotel: {
      name: 'L7 Myeongdong by Lotte (4 Sao)',
      stars: 4,
      location: '137 Toegye-ro, Jung-gu, Seoul (đối diện ga Myeongdong Exit 9)',
      roomType: 'Standard Double / Twin Room with Namsan Tower View',
      amenities: ['Buffet sáng', 'Rooftop Bar ngắm tháp Namsan', 'Giặt ủi tự động', 'Wi-Fi 6 siêu tốc'],
      checkInTime: '15:00',
      checkOutTime: '12:00',
      breakfastIncluded: true
    },
    transfer: {
      vehicleType: 'Xe Staria Limousine 9 chỗ đón tiễn Incheon',
      pickupAirport: 'Sân bay Quốc tế Incheon Terminal 1 (Cửa Gate 12)',
      dropoffHotel: 'L7 Myeongdong Hotel',
      includedTrips: 'Đón sân bay Incheon + Tiễn sân bay ngày về',
      driverNote: 'Tài xế bản địa nói tiếng Anh/Việt cầm bảng đón VORA'
    },
    guide: {
      name: 'Minh Trang (Park Min-hee)',
      languages: ['Tiếng Việt', 'Tiếng Hàn', 'Tiếng Anh'],
      role: 'HDV người Việt định cư tại Seoul 7 năm, am hiểu từng ngóc ngách',
      phone: '+82 10 9876 5432',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      experienceYears: 7
    },
    itinerary: [
      {
        day: 1,
        title: 'Hạ cánh Incheon sáng sớm - Xe đón về Seoul - Cung điện Gyeongbokgung & Mặc Hanbok',
        highlights: ['Tài xế đón tại Incheon Gate 12', 'Ghé quán canh sườn bò ấm nóng', 'Trải nghiệm mặc Hanbok miễn phí vé vào Cung điện'],
        meals: 'Bữa sáng canh truyền thống · Tự do khám phá phố đi bộ Insadong',
        stay: 'L7 Myeongdong'
      },
      {
        day: 2,
        title: 'Đảo Nami mộng mơ - Làng cổ Hanok Bukchon - Tháp Namsan tình yêu',
        highlights: ['Xe riêng đưa đi đảo Nami ngắm hàng cây ngân hạnh rực rỡ', 'Thưởng thức món gà xào bắp cải Dakgalbi nổi tiếng', 'Khóa tình yêu trên đỉnh tháp N Seoul Tower'],
        meals: 'Buffet sáng tại KS · Bữa trưa Gà cay Nami',
        stay: 'L7 Myeongdong'
      },
      {
        day: 3,
        title: 'Tự do mua sắm Hongdae & Gangnam - Trải nghiệm K-Beauty Skincare',
        highlights: ['Phố thanh niên Hongdae tràn ngập nghệ sĩ đường phố', 'Khu phố nhà giàu Gangnam & Thư viện Starfield Coex Mall khổng lồ'],
        meals: 'Buffet sáng tại KS · Bữa tối thịt nướng Samgyeopsal tự do',
        stay: 'L7 Myeongdong'
      },
      {
        day: 4,
        title: 'Suối Cheonggyecheon - Chợ truyền thống Gwangjang - Phố đêm Myeongdong',
        highlights: ['Ăn bánh xèo Bindaetteok & gỏi bò sống chợ Gwangjang', 'Shopping mỹ phẩm & street food Myeongdong về đêm'],
        meals: 'Buffet sáng tại KS · Ẩm thực chợ truyền thống',
        stay: 'L7 Myeongdong'
      },
      {
        day: 5,
        title: 'Trả phòng - Mua sắm siêu thị Lotte Mart - Xe đưa ra sân bay Incheon về nước',
        highlights: ['Mua quà bánh kẹo, rong biển, nhân sâm', 'Xe đón tại khách sạn ra sân bay Incheon làm thủ tục Tax Refund (Hoàn thuế)', 'Bay về Việt Nam với trọn vẹn kỷ niệm'],
        meals: 'Buffet sáng tại KS',
        stay: 'Chuyến bay OZ731 về Việt Nam'
      }
    ],
    immigrationGuide: {
      country: 'Hàn Quốc',
      systemName: 'K-ETA (Korea Electronic Travel Authorization) & Q-Code',
      officialUrl: 'https://www.k-eta.go.kr',
      requiredTimeframe: 'Xin K-ETA trước ít nhất 72 giờ hoặc khai Q-Code trước khi bay',
      steps: [
        {
          stepNumber: 1,
          title: 'Truy cập cổng chính thức K-ETA Chính Phủ Hàn Quốc',
          description: 'Vào www.k-eta.go.kr hoặc app K-ETA chính thức, chọn Apply for K-ETA.',
          vietnameseTranslation: 'Đơn xin giấy phép du lịch điện tử Hàn Quốc K-ETA.',
          sampleValue: 'Chọn Nationality: Vietnam (hoặc quốc tịch áp dụng theo chính sách hiện hành)',
          tip: 'Cảnh báo: Hiện có nhiều website mạo danh thu phí hàng chục USD. Hãy dùng đúng đường dẫn gov.kr do VORA cung cấp!'
        },
        {
          stepNumber: 2,
          title: 'Tải ảnh chân dung & hộ chiếu',
          description: 'Ảnh chân dung nền trắng rõ mặt, dung lượng dưới 100KB, kích thước 700x700px.',
          vietnameseTranslation: 'Upload Facial Photo (Ảnh thẻ) & Passport Biodata Page (Mặt thông tin hộ chiếu).',
          sampleValue: 'Dùng camera điện thoại chụp thẳng trang có ảnh hộ chiếu, không bị lóa đèn.',
          tip: 'Không đeo kính râm, không đội mũ, mắt nhìn thẳng vào ống kính.'
        },
        {
          stepNumber: 3,
          title: 'Điền địa chỉ khách sạn tại Seoul',
          description: 'Nhập mã bưu chính (Postal Code) của khách sạn L7 Myeongdong (04537) và số điện thoại khách sạn.',
          vietnameseTranslation: 'Address in Korea & Contact Number (Đã có sẵn trong E-voucher của VORA).',
          sampleValue: 'Postal Code: 04537 | Address: 137 Toegye-ro, Jung-gu, Seoul',
          tip: 'Nếu hệ thống hỏi mục đích chuyến đi, chọn "Tour / Sightseeing".'
        },
        {
          stepNumber: 4,
          title: 'Khai báo y tế Q-Code (Q-Code Quarantine)',
          description: 'Khai báo trước khi lên máy bay tại qcode.kdca.go.kr để lấy mã QR qua cổng kiểm dịch nhanh.',
          vietnameseTranslation: 'Mã QR Kiểm Dịch Y Tế Hàn Quốc Q-Code (Rút ngắn thời gian qua cửa hải quan từ 45p xuống 2p).',
          sampleValue: 'Khai báo tình trạng sức khỏe: Không sốt, không ho trong 21 ngày qua.',
          tip: 'Chụp lại mã QR Q-Code vào thư viện ảnh máy bay.'
        }
      ],
      requiredDocuments: [
        'Hộ chiếu còn hạn trên 6 tháng',
        'Visa hoặc Giấy phép K-ETA đã được phê duyệt',
        'Mã QR Q-Code y tế',
        'Vé máy bay khứ hồi & E-Voucher khách sạn VORA'
      ],
      faq: [
        {
          question: 'Khai địa chỉ khách sạn bị sai thì có sửa được không?',
          answer: 'Có. Bạn có thể vào mục "K-ETA Application Status" -> "Edit" để cập nhật lại địa chỉ khách sạn mới bất kỳ lúc nào trước khi nhập cảnh.'
        }
      ]
    }
  },
  {
    id: 'tour-japan-03',
    slug: 'tokyo-fuji-kyoto-5n4d',
    title: 'Tour Tự Túc Nhật Bản: Tokyo, Núi Phú Sĩ & Trải Nghiệm Shinkansen',
    destination: 'Nhật Bản',
    duration: '5 Ngày 4 Đêm',
    image: japanImage,
    pricePerPerson: 22800000,
    rating: 4.95,
    reviewCount: 412,
    tagline: 'Gom trọn Vé bay All Nippon Airways + Khách sạn Shinjuku + Tàu Shinkansen + HDV tiếng Nhật-Việt + Hướng dẫn Visit Japan Web',
    highlights: [
      'Hãng hàng không 5 sao All Nippon Airways (ANA) hoặc Japan Airlines',
      'Khách sạn 4 sao cao cấp tại Shinjuku trung tâm Tokyo',
      'Vé tàu siêu tốc Shinkansen trải nghiệm ngắm núi Phú Sĩ',
      'Xe riêng đón tiễn sân bay Narita / Haneda tiện lợi',
      'Bộ hướng dẫn số chuẩn bị hồ sơ & khai báo Visit Japan Web (Hải quan & Nhập cảnh)'
    ],
    departureDates: ['2026-11-20', '2026-12-01', '2026-12-15', '2026-12-30', '2027-01-15'],
    flight: {
      airline: 'All Nippon Airways (ANA 5 Sao)',
      flightNumberOutbound: 'NH892 (SGN 22:45 - HND 06:50+1)',
      flightNumberReturn: 'NH891 (HND 17:50 - SGN 21:55)',
      route: 'SGN / HAN ⇄ HND (Sân bay Haneda trung tâm)',
      departureTime: '22:45',
      arrivalTime: '06:50+1',
      baggage: '2 kiện x 23kg ký gửi + 10kg xách tay',
      class: 'Economy 5-Star'
    },
    hotel: {
      name: 'Keio Plaza Hotel Tokyo Shinjuku (4.5 Sao)',
      stars: 5,
      location: '2-2-1 Nishi-Shinjuku, Shinjuku-ku, Tokyo (cách ga Shinjuku 5 phút đi bộ)',
      roomType: 'Superior Room Twin / King High Floor',
      amenities: ['Buffet sáng Nhật - Âu phong phú', 'Sky Lounge ngắm toàn cảnh Tokyo', 'Tiện ích chăm sóc cá nhân Shiseido cao cấp'],
      checkInTime: '15:00',
      checkOutTime: '11:00',
      breakfastIncluded: true
    },
    transfer: {
      vehicleType: 'Xe Toyota Alphard Executive riêng đón tiễn Haneda',
      pickupAirport: 'Sân bay Quốc tế Haneda Terminal 3 (Cột H)',
      dropoffHotel: 'Keio Plaza Hotel Shinjuku',
      includedTrips: 'Đón sân bay Haneda + Tiễn sân bay ngày về + Vé Shinkansen chặng Phú Sĩ',
      driverNote: 'Tài xế tiếng Nhật kèm thông dịch viên VORA hướng dẫn đón'
    },
    guide: {
      name: 'Kenzo Vũ (Vũ Minh Hoàng)',
      languages: ['Tiếng Việt', 'Tiếng Nhật N1', 'Tiếng Anh'],
      role: 'HDV quốc tế thường trú Tokyo 9 năm, chuyên gia ẩm thực & văn hóa Nhật',
      phone: '+81 80 1234 5678',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      experienceYears: 9
    },
    itinerary: [
      {
        day: 1,
        title: 'Hạ cánh Haneda - Khám phá Chùa cổ Asakusa Sensoji - Ngắm tháp Tokyo Skytree',
        highlights: ['Xe riêng đón tại sân bay Haneda đưa về trung tâm', 'Dạo phố mua sắm truyền thống Nakamise dori', 'Thưởng thức Ramen Ichiran chính gốc'],
        meals: 'Bữa trưa Ramen · Tối dạo phố đêm Shinjuku',
        stay: 'Keio Plaza Hotel Tokyo'
      },
      {
        day: 2,
        title: 'Hồ Kawaguchiko - Ngắm Núi Phú Sĩ linh thiêng - Làng cổ Oshino Hakkai',
        highlights: ['Xe đưa đón tham quan ngắm Phú Sĩ tuyết phủ', 'Thưởng ngoạn làng cổ Oshino Hakkai nước suối tuyết tan thanh khiết', 'Trải nghiệm cáp treo ngắm toàn cảnh hồ'],
        meals: 'Buffet sáng tại KS · Bữa trưa lẩu cá hồi Hoto truyền thống',
        stay: 'Keio Plaza Hotel Tokyo'
      },
      {
        day: 3,
        title: 'Ngã tư Shibuya huyền thoại - Đền Meiji Jingu - Phố thời trang Harajuku',
        highlights: ['Check-in tượng chú chó Hachiko & ngã tư đông nhất hành tinh', 'Không gian tĩnh lặng giữa rừng cây cổ thụ Đền Meiji', 'Thưởng thức bánh crepe Harajuku'],
        meals: 'Buffet sáng tại KS · Tự do ẩm thực Sushi tươi ngon',
        stay: 'Keio Plaza Hotel Tokyo'
      },
      {
        day: 4,
        title: 'Khu công nghệ Akihabara - Trung tâm mua sắm Ginza xa xỉ',
        highlights: ['Thế giới anime, đồ điện tử Akihabara', 'Thánh địa mua sắm Ginza với các flagship store hàng đầu', 'Mua mỹ phẩm, bánh kẹo Tokyo Banana'],
        meals: 'Buffet sáng tại KS',
        stay: 'Keio Plaza Hotel Tokyo'
      },
      {
        day: 5,
        title: 'Chợ cá Tsukiji Outer Market - Xe tiễn sân bay Haneda về Việt Nam',
        highlights: ['Ăn sáng hải sản tươi sống và trứng cuộn Tamagoyaki', 'Xe riêng đón tại Keio Plaza ra Haneda T3 làm thủ tục xuất cảnh', 'Bay ANA về Việt Nam an toàn, thuận lợi'],
        meals: 'Ăn sáng đặc sản Tsukiji',
        stay: 'Chuyến bay NH891 về Việt Nam'
      }
    ],
    immigrationGuide: {
      country: 'Nhật Bản',
      systemName: 'Visit Japan Web (Immigration & Customs Electronic Declaration)',
      officialUrl: 'https://vjw-lp.digital.go.jp/en/',
      requiredTimeframe: 'Tạo tài khoản và khai báo trước giờ bay ít nhất 6 tiếng',
      steps: [
        {
          stepNumber: 1,
          title: 'Đăng ký tài khoản trên cổng số Chính phủ Nhật Visit Japan Web',
          description: 'Truy cập https://vjw-lp.digital.go.jp/en/ tạo tài khoản bằng email cá nhân.',
          vietnameseTranslation: 'Cổng khai báo Nhập cảnh & Hải quan điện tử chính thức của Bộ Kỹ thuật số Nhật Bản.',
          sampleValue: 'Dùng email thật của bạn để nhận mã xác thực OTP.',
          tip: 'Trang web hỗ trợ đa ngôn ngữ bao gồm tiếng Anh và tiếng Nhật.'
        },
        {
          stepNumber: 2,
          title: 'Đăng ký thông tin người nhập cảnh (Your Details)',
          description: 'Chụp hoặc tải ảnh trang thông tin hộ chiếu để hệ thống tự nhận diện bằng OCR.',
          vietnameseTranslation: 'Passport scan & Personal Information (Họ tên, Ngày sinh, Số hộ chiếu).',
          sampleValue: 'Kiểm tra kỹ lại số hộ chiếu sau khi OCR đọc tự động.',
          tip: 'Đảm bảo thông tin khớp 100% với hộ chiếu vật lý.'
        },
        {
          stepNumber: 3,
          title: 'Đăng ký lịch trình chuyến đi (Register Planned Entry/Return)',
          description: 'Nhập ngày đến, số hiệu chuyến bay ANA NH892, địa chỉ Keio Plaza Hotel Shinjuku.',
          vietnameseTranslation: 'Trip Name: "Chuyến đi Tokyo VORA" | Airline: NH | Flight: 892 | Hotel: Keio Plaza Hotel Shinjuku.',
          sampleValue: 'Postal Code: 160-8330 | Shinjuku-ku, Tokyo',
          tip: 'VORA đã ghi sẵn mã bưu chính và địa chỉ chuẩn xác trong E-Voucher.'
        },
        {
          stepNumber: 4,
          title: 'Lấy 2 Mã QR (Nhập cảnh & Tờ khai Hải quan)',
          description: 'Hệ thống sẽ cấp 2 mã QR: 1 mã Vàng cho Nhập cảnh và 1 mã Xanh cho Tờ khai hải quan.',
          vietnameseTranslation: 'Chụp lại 2 mã QR để quét tại kiosk điện tử sân bay Haneda/Narita, không cần xếp hàng khai giấy.',
          sampleValue: 'QR Code Immigration & QR Code Customs',
          tip: 'Tại sân bay Nhật Bản, đi theo làn "Electronic Declaration Gates" để đi thẳng qua cổng tự động!'
        }
      ],
      requiredDocuments: [
        'Hộ chiếu gốc còn hạn trên 6 tháng có Visa Nhật Bản hợp lệ',
        'Ảnh chụp màn hình 2 mã QR Visit Japan Web',
        'E-Voucher vé máy bay khứ hồi (mã PNR ANA)',
        'Xác nhận đặt phòng khách sạn Keio Plaza'
      ],
      faq: [
        {
          question: 'Nếu không có mạng internet tại sân bay Nhật Bản thì quét mã thế nào?',
          answer: 'Bạn hãy chụp ảnh màn hình 2 mã QR (hoặc lưu offline trong app VORA) trước khi lên máy bay từ Việt Nam, không cần kết nối mạng tại sân bay vẫn quét được bình thường.'
        }
      ]
    }
  }
];
