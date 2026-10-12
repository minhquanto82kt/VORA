import { TourPackage } from '../types';
import heroImage from '../assets/images/vora_hero_travel_1791808407832.jpg';
import singaporeImage from '../assets/images/tour_singapore_allinone_1791808422416.jpg';
import koreaImage from '../assets/images/tour_korea_allinone_1791808434075.jpg';
import japanImage from '../assets/images/tour_japan_allinone_1791808444301.jpg';

export const HERO_IMAGE = heroImage;

export const MOCK_TOURS: TourPackage[] = [
  {
    id: 'tour-singapore-01',
    slug: 'singapore-marina-gardens-4n3d',
    title: 'Tour Tự Túc Singapore: Marina Bay & Gardens by the Bay',
    destination: 'Singapore',
    duration: '4 Ngày 3 Đêm',
    image: singaporeImage,
    pricePerPerson: 11990000,
    rating: 4.9,
    reviewCount: 384,
    tagline: 'Gom trọn Vé bay Vietnam Airlines + Khách sạn 4 sao Orchard + Xe đón tiễn + HDV tiếng Việt + Bộ khai SG Arrival Card',
    highlights: [
      'Bay thẳng Vietnam Airlines / Singapore Airlines (23kg ký gửi)',
      'Khách sạn 4 sao Jen Orchardgateway hoặc tương đương (kế trạm MRT)',
      'Xe riêng đón tiễn sân bay Changi & tài xế đợi đúng giờ',
      'HDV bản địa nói tiếng Việt đồng hành hỗ trợ check-in & hướng dẫn 24/7',
      'Tặng kèm Bộ cẩm nang tự khai SG Arrival Card chuẩn 100% tiếng Việt'
    ],
    departureDates: ['2026-11-15', '2026-11-22', '2026-12-05', '2026-12-18', '2026-12-25'],
    flight: {
      airline: 'Vietnam Airlines',
      flightNumberOutbound: 'VN651 (SGN 09:15 - SIN 12:20)',
      flightNumberReturn: 'VN650 (SIN 13:25 - SGN 14:35)',
      route: 'SGN / HAN ⇄ SIN',
      departureTime: '09:15',
      arrivalTime: '12:20',
      baggage: '23kg ký gửi + 12kg xách tay',
      class: 'Phổ thông tiêu chuẩn (Economy Flex)'
    },
    hotel: {
      name: 'Hotel Jen Orchardgateway Singapore by Shangri-La (4 Sao)',
      stars: 4,
      location: '277 Orchard Road, Singapore (kết nối trực tiếp ga MRT Somerset)',
      roomType: 'Phòng Deluxe King / Twin City View',
      amenities: ['Buffet sáng quốc tế hàng ngày', 'Hồ bơi vô cực ngắm vịnh Marina', 'Wi-Fi tốc độ cao miễn phí'],
      checkInTime: '15:00',
      checkOutTime: '12:00',
      breakfastIncluded: true
    },
    transfer: {
      vehicleType: 'Xe Toyota Alphard / HiAce 7-10 chỗ đưa đón riêng',
      pickupAirport: 'Sân bay Quốc tế Changi Terminal 3 (Cột đón số 4)',
      dropoffHotel: 'Cửa sảnh Hotel Jen Orchardgateway',
      includedTrips: 'Đón sân bay ngày 1 + Tiễn sân bay ngày 4 + Xe di chuyển Sentosa',
      driverNote: 'Tài xế cầm biển đón tên VORA & họ tên bạn ngay cửa Arrival Hall'
    },
    guide: {
      name: 'Kenji Nguyễn (Nguyễn Hoàng Long)',
      languages: ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Hoa'],
      role: 'HDV thường trú tại Singapore 8 năm, hỗ trợ 24/7 qua Zalo/WhatsApp',
      phone: '+65 9123 4567',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      experienceYears: 8
    },
    itinerary: [
      {
        day: 1,
        title: 'Hạ cánh Changi - Xe riêng đón về khách sạn - Khám phá Jewel Changi & Thác nước HSBC',
        highlights: [
          'Tài xế đón tại Changi T3, hỗ trợ hành lý',
          'Check-in Hotel Jen Orchardgateway, nghỉ ngơi',
          'Buổi chiều tự do dạo phố mua sắm Orchard Road hoặc ngắm thác nước Jewel Changi'
        ],
        meals: 'Tự do thưởng thức ẩm thực Hawker Chan (Cơm gà Michelin)',
        stay: 'Hotel Jen Orchardgateway'
      },
      {
        day: 2,
        title: 'Gardens by the Bay - Flower Dome & Cloud Forest - Chiêm ngưỡng Nhạc nước Marina Bay',
        highlights: [
          'Vé tham quan Siêu cây Supertree Grove, Flower Dome & Cloud Forest',
          'Check-in cầu đi bộ Helix Bridge tuyệt đẹp',
          'Tối xem show ánh sáng Spectra Light & Water Show tại vịnh Marina'
        ],
        meals: 'Buffet sáng tại khách sạn · Bữa trưa & tối tự túc gợi ý'
      ,
        stay: 'Hotel Jen Orchardgateway'
      },
      {
        day: 3,
        title: 'Đảo Sentosa - Universal Studios / Thủy cung S.E.A Aquarium - Bãi biển Siloso',
        highlights: [
          'Xe đưa đến Sentosa Boardwalk',
          'Vui chơi tự do tại Universal Studios hoặc S.E.A Aquarium lớn nhất thế giới',
          'Ngắm hoàng hôn nhiệt đới tại bãi biển Siloso'
        ],
        meals: 'Buffet sáng tại khách sạn'
      ,
        stay: 'Hotel Jen Orchardgateway'
      },
      {
        day: 4,
        title: 'Chinatown - Mua sắm quà lưu niệm - Xe tiễn sân bay Changi về Việt Nam',
        highlights: [
          'Thăm Chùa Răng Phật Chinatown & Phố tranh tường sống động',
          'Xe đón tại khách sạn lúc 10:30 ra sân bay Changi T3 làm thủ tục xuất cảnh',
          'Bay về TP.HCM / Hà Nội khép lại chuyến đi trọn vẹn'
        ],
        meals: 'Buffet sáng tại khách sạn'
      ,
        stay: 'Chuyến bay VN650 về Việt Nam'
      }
    ],
    immigrationGuide: {
      country: 'Singapore',
      systemName: 'Singapore Arrival Card (SGAC) with Electronic Health Declaration',
      officialUrl: 'https://eservices.ica.gov.sg/sgarrivalcard/',
      requiredTimeframe: 'Bắt buộc khai báo trực tuyến trong vòng 3 ngày trước khi hạ cánh Changi',
      steps: [
        {
          stepNumber: 1,
          title: 'Truy cập cổng chính thức Cục Xuất Nhập Cảnh Singapore (ICA)',
          description: 'Vào link chính thức https://eservices.ica.gov.sg/sgarrivalcard và chọn "Submit SG Arrival Card" -> "Foreign Visitors".',
          vietnameseTranslation: 'Khai báo Thẻ Nhập Cảnh Singapore cho Khách Nước Ngoài (Miễn phí 100%, không mất tiền qua trang lừa đảo).',
          sampleValue: 'Chọn "Individual Submission" nếu đi 1 mình, hoặc "Group Submission" cho cả gia đình.',
          tip: 'Không trả tiền cho bất kỳ trang nào bắt trả phí! Khai trực tiếp tại ICA là hoàn toàn MIỄN PHÍ.'
        },
        {
          stepNumber: 2,
          title: 'Điền Thông Tin Cá Nhân (Personal Details)',
          description: 'Họ tên viết hoa không dấu, Số hộ chiếu, Quốc tịch, Ngày hết hạn hộ chiếu.',
          vietnameseTranslation: 'Name in Passport (Họ tên theo hộ chiếu), Passport No (Số hộ chiếu), Date of Birth (Ngày sinh).',
          sampleValue: 'VD: NGUYEN VAN A | C1234567 | Vietnamese',
          tip: 'Hộ chiếu phải còn hạn ít nhất 6 tháng tính từ ngày nhập cảnh.'
        },
        {
          stepNumber: 3,
          title: 'Thông Tin Chuyến Bay & Nơi Lưu Trú (Trip Information)',
          description: 'Ngày đến, Phương tiện bay (Commercial Flight), Hãng hàng không, Khách sạn lưu trú.',
          vietnameseTranslation: 'Mode of Travel: Air | Flight Code: VN651 | Accommodation: Hotel Jen Orchardgateway Singapore.',
          sampleValue: 'Điền chính xác tên khách sạn VORA đã đặt cho bạn trong E-Voucher.',
          tip: 'Mục "Type of Accommodation" chọn HOTEL, điền tên Hotel Jen Orchardgateway.'
        },
        {
          stepNumber: 4,
          title: 'Xác Nhận & Lưu Mã PDF / QR Code',
          description: 'Sau khi submit, hệ thống ICA cấp file PDF mã QR xác nhận SGAC gửi về email của bạn.',
          vietnameseTranslation: 'Tải file PDF hoặc chụp ảnh màn hình mã QR lưu vào điện thoại để qua cổng tự động (Automated Clearance).',
          sampleValue: 'Mã DE No. (Disembarkation/Embarkation Number)',
          tip: 'Tại sân bay Changi, công dân Việt Nam có hộ chiếu gắn chip được quét cổng tự động cực kỳ nhanh chỉ 30 giây!'
        }
      ],
      requiredDocuments: [
        'Hộ chiếu gốc còn hạn trên 6 tháng',
        'Ảnh chụp mã QR xác nhận SG Arrival Card trên điện thoại',
        'E-Voucher vé máy bay khứ hồi (có mã PNR do VORA cấp)',
        'Xác nhận đặt phòng khách sạn (có trong Hồ sơ du lịch số VORA)'
      ],
      faq: [
        {
          question: 'Tôi có cần in giấy tờ ra không hay để điện thoại được?',
          answer: 'Singapore áp dụng 100% thủ tục giấy tờ số, bạn chỉ cần lưu trên điện thoại hoặc mở app VORA là được. Tuy nhiên để an tâm dự phòng, VORA khuyến khích lưu offline 1 bản.'
        },
        {
          question: 'Trẻ em đi cùng có phải khai SGAC không?',
          answer: 'Có. Tất cả mọi thành viên dù là em bé sơ sinh đều phải khai báo. Bạn có thể chọn "Group Submission" để khai một lần cho cả nhà.'
        }
      ]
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
