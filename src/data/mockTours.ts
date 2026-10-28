import type { TourPackage, ItineraryDay } from '../types';

const image = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1600&q=85`;

const officialEntryUrl: Record<string, string> = {
  'Trung Quốc': 'https://www.visaforchina.cn/',
  'Nhật Bản': 'https://www.mofa.go.jp/j_info/visit/visa/',
  'Hàn Quốc': 'https://www.visa.go.kr/',
};

type TourSeed = {
  id: string;
  slug: string;
  title: string;
  destination: string;
  duration: string;
  image: string;
  price: number;
  tagline: string;
  highlights: string[];
  itinerary: Array<{ title: string; highlights: string[]; stay: string }>;
};

function createTour(seed: TourSeed): TourPackage {
  const officialUrl = officialEntryUrl[seed.destination];
  const days: ItineraryDay[] = seed.itinerary.map((day, index) => ({
    day: index + 1,
    title: day.title,
    highlights: day.highlights,
    meals: 'Tự túc; chọn theo ngân sách và nhu cầu cá nhân',
    stay: day.stay,
  }));

  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title,
    destination: seed.destination,
    duration: seed.duration,
    image: seed.image,
    pricePerPerson: seed.price,
    rating: 0,
    reviewCount: 0,
    tagline: `Ngân sách dự toán tham khảo/người; chưa phải báo giá dịch vụ đã xác nhận. ${seed.tagline}`,
    highlights: seed.highlights,
    departureDates: [],
    flight: {
      airline: 'Tự đặt theo ngày khởi hành',
      flightNumberOutbound: 'Chưa đặt',
      flightNumberReturn: 'Chưa đặt',
      route: `Việt Nam ⇄ ${seed.destination}`,
      departureTime: 'Theo vé do khách tự chọn',
      arrivalTime: 'Theo vé do khách tự chọn',
      baggage: 'Theo điều kiện vé tự đặt',
      class: 'Khách tự lựa chọn',
    },
    hotel: {
      name: 'Khách tự lựa chọn nơi lưu trú',
      stars: 0,
      location: seed.destination,
      roomType: 'Tùy nơi lưu trú khách tự đặt',
      amenities: ['Kiểm tra tiện ích trực tiếp với nơi lưu trú'],
      checkInTime: 'Theo chính sách nơi lưu trú',
      checkOutTime: 'Theo chính sách nơi lưu trú',
      breakfastIncluded: false,
    },
    transfer: {
      vehicleType: 'Tự di chuyển bằng phương tiện công cộng hoặc taxi',
      pickupAirport: 'Khách tự sắp xếp',
      dropoffHotel: 'Khách tự sắp xếp',
      includedTrips: 'Không bao gồm phương tiện đưa đón',
      driverNote: 'Đây là lịch trình tự túc tham khảo, không phải dịch vụ xe đã xác nhận.',
    },
    guide: {
      name: 'Không bao gồm hướng dẫn viên riêng',
      languages: ['Tự túc'],
      role: 'Khách chủ động tham quan theo lịch trình tham khảo',
      phone: 'Không áp dụng',
      avatar: '',
      experienceYears: 0,
    },
    itinerary: days,
    immigrationGuide: {
      country: seed.destination,
      systemName: `Hướng dẫn kiểm tra visa và nhập cảnh ${seed.destination}`,
      officialUrl,
      requiredTimeframe: 'Kiểm tra quy định theo quốc tịch, loại hộ chiếu, mục đích và ngày đi; xác minh tại nguồn chính thức trước khi đặt dịch vụ.',
      steps: [
        {
          stepNumber: 1,
          title: 'Kiểm tra điều kiện visa và nhập cảnh',
          description: 'Đối chiếu yêu cầu hiện hành theo quốc tịch, loại hộ chiếu, mục đích và thời gian lưu trú.',
          vietnameseTranslation: 'Điều kiện nhập cảnh có thể khác nhau theo từng trường hợp.',
          sampleValue: 'Mở cổng thông tin chính thức được liên kết trên trang này.',
          tip: 'Không quyết định dựa trên bài viết cũ hoặc thông tin truyền miệng.',
        },
        {
          stepNumber: 2,
          title: 'Chuẩn bị lịch trình và xác nhận dịch vụ',
          description: 'Kiểm tra vé, nơi lưu trú, phương tiện và yêu cầu giấy tờ trước ngày đi.',
          vietnameseTranslation: 'Chỉ coi đặt chỗ là hoàn tất khi nhà cung cấp xác nhận.',
          sampleValue: 'Lưu bản sao xác nhận vé và nơi lưu trú.',
          tip: 'Không cung cấp dữ liệu cá nhân cho website không chính thức.',
        },
        {
          stepNumber: 3,
          title: 'Kiểm tra thông báo mới nhất trước khởi hành',
          description: 'Đọc hướng dẫn của cơ quan có thẩm quyền và hãng vận chuyển gần ngày đi.',
          vietnameseTranslation: 'Cẩm nang VORA chỉ mang tính tham khảo, không thay thế hướng dẫn chính thức.',
          sampleValue: 'Kiểm tra lại trước ngày khởi hành.',
          tip: 'Liên hệ cơ quan có thẩm quyền nếu trường hợp của bạn chưa rõ.',
        },
      ],
      requiredDocuments: [
        'Hộ chiếu và giấy tờ còn hiệu lực theo yêu cầu áp dụng',
        'Visa hoặc giấy phép nhập cảnh nếu trường hợp của bạn cần',
        'Xác nhận vé và nơi lưu trú nếu được yêu cầu',
        'Giấy tờ bổ sung theo hướng dẫn chính thức',
      ],
      faq: [{
        question: 'Giá hiển thị có phải báo giá dịch vụ trọn gói không?',
        answer: 'Không. Đây là ngân sách dự toán tham khảo cho chuyến đi tự túc, chưa phải báo giá vé, khách sạn hay dịch vụ đã xác nhận. Hãy kiểm tra giá thực tế trước khi đặt.',
      }],
    },
  };
}

export const HERO_IMAGE = image('photo-1464822759023-fed622ff2c3b');

export const MOCK_TOURS: TourPackage[] = [
  createTour({
    id: 'tour-china-beijing-01',
    slug: 'beijing-forbidden-city-great-wall-4d3n',
    title: 'Bắc Kinh: Dấu Ấn Hoàng Cung & Vạn Lý Trường Thành',
    destination: 'Trung Quốc',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1500297726361-1715d90aec00'),
    price: 14500000,
    tagline: 'Lịch trình lịch sử, kiến trúc cổ và điểm tham quan nổi bật tại Bắc Kinh.',
    highlights: ['Tử Cấm Thành và khu vực trung tâm lịch sử', 'Vạn Lý Trường Thành', 'Thiên Đàn hoặc phố cổ theo thời gian thực tế'],
    itinerary: [
      { title: 'Đến Bắc Kinh và khám phá khu vực trung tâm', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Làm quen tuyến tàu điện gần nơi ở'], stay: 'Bắc Kinh' },
      { title: 'Tử Cấm Thành và dấu ấn hoàng cung', highlights: ['Kiểm tra yêu cầu đặt vé trước', 'Tham quan theo khung giờ được xác nhận'], stay: 'Bắc Kinh' },
      { title: 'Vạn Lý Trường Thành', highlights: ['Chọn đoạn tham quan phù hợp thể lực', 'Tính trước thời gian di chuyển khứ hồi'], stay: 'Bắc Kinh' },
      { title: 'Thiên Đàn và kết thúc hành trình', highlights: ['Chọn điểm tham quan theo giờ khởi hành', 'Tự di chuyển ra sân bay hoặc ga'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-china-zhangjiajie-02',
    slug: 'zhangjiajie-national-forest-tianmen-5d4n',
    title: 'Trương Gia Giới: Núi Đá Trong Mây & Thiên Môn Sơn',
    destination: 'Trung Quốc',
    duration: '5 Ngày 4 Đêm',
    image: image('photo-1561031454-4f1331bd2a34'),
    price: 18500000,
    tagline: 'Lịch trình thiên nhiên dành cho người thích đi bộ, ngắm cảnh và chụp ảnh.',
    highlights: ['Công viên rừng quốc gia Trương Gia Giới', 'Khu vực Thiên Môn Sơn', 'Sắp xếp điểm tham quan theo thời tiết và sức khỏe'],
    itinerary: [
      { title: 'Đến Trương Gia Giới', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Kiểm tra dự báo thời tiết và vé'], stay: 'Trương Gia Giới' },
      { title: 'Khám phá công viên rừng quốc gia', highlights: ['Chọn tuyến tham quan phù hợp', 'Dự trù thời gian xếp hàng và di chuyển'], stay: 'Trương Gia Giới' },
      { title: 'Các điểm ngắm cảnh trong khu bảo tồn', highlights: ['Ưu tiên tuyến theo tình trạng hoạt động', 'Chuẩn bị giày phù hợp địa hình'], stay: 'Trương Gia Giới' },
      { title: 'Thiên Môn Sơn', highlights: ['Xác nhận giờ vận hành cáp treo', 'Tuân thủ hướng dẫn an toàn tại điểm tham quan'], stay: 'Trương Gia Giới' },
      { title: 'Trả phòng và khởi hành', highlights: ['Kiểm tra giờ tàu hoặc chuyến bay', 'Dự phòng thời gian ra nhà ga/sân bay'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-china-xian-03',
    slug: 'xian-terracotta-warriors-silk-road-4d3n',
    title: 'Tây An: Đội Quân Đất Nung & Con Đường Tơ Lụa',
    destination: 'Trung Quốc',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1527922891260-918d42a4efc8'),
    price: 13500000,
    tagline: 'Hành trình lịch sử, kiến trúc cổ và ẩm thực địa phương theo nhịp tự túc.',
    highlights: ['Bảo tàng Đội quân đất nung', 'Tường thành cổ Tây An', 'Khu phố Hồi giáo và ẩm thực địa phương'],
    itinerary: [
      { title: 'Đến Tây An và phố cổ', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Dạo khu phố trung tâm'], stay: 'Tây An' },
      { title: 'Bảo tàng Đội quân đất nung', highlights: ['Kiểm tra yêu cầu đặt vé và giờ vào', 'Dự trù thời gian di chuyển ngoại thành'], stay: 'Tây An' },
      { title: 'Tường thành cổ và khu phố Hồi giáo', highlights: ['Tham quan tường thành theo thời gian mở cửa', 'Khám phá ẩm thực địa phương'], stay: 'Tây An' },
      { title: 'Buổi sáng tự do và khởi hành', highlights: ['Mua quà địa phương', 'Tự di chuyển ra nhà ga hoặc sân bay'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-china-hangzhou-suzhou-04',
    slug: 'hangzhou-suzhou-west-lake-gardens-4d3n',
    title: 'Hàng Châu – Tô Châu: Hồ Tây & Vườn Cổ Giang Nam',
    destination: 'Trung Quốc',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1749517581452-a5463ae198b0'),
    price: 14500000,
    tagline: 'Tuyến kết hợp cảnh hồ, vườn cổ và nhịp sống thư thái vùng Giang Nam.',
    highlights: ['Hồ Tây ở Hàng Châu', 'Vườn cổ và kênh đào tại Tô Châu', 'Trải nghiệm trà và kiến trúc truyền thống'],
    itinerary: [
      { title: 'Đến Hàng Châu và dạo Hồ Tây', highlights: ['Chọn tuyến đi bộ ven hồ', 'Kiểm tra thời tiết trước khi đi thuyền'], stay: 'Hàng Châu' },
      { title: 'Hồ Tây và trải nghiệm trà', highlights: ['Tham quan theo khu vực để giảm di chuyển', 'Tìm hiểu văn hóa trà địa phương'], stay: 'Hàng Châu' },
      { title: 'Di chuyển đến Tô Châu', highlights: ['Tự đặt vé tàu liên tỉnh', 'Khám phá vườn cổ theo giờ mở cửa'], stay: 'Tô Châu' },
      { title: 'Kênh đào và khởi hành', highlights: ['Dạo khu phố cổ', 'Tự di chuyển ra ga hoặc sân bay'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-japan-tokyo-05',
    slug: 'tokyo-city-pop-culture-4d3n',
    title: 'Tokyo: Văn Hóa Đại Chúng, Phố Cổ & Mua Sắm',
    destination: 'Nhật Bản',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1540959733332-eab4deabeeaf'),
    price: 22000000,
    tagline: 'Lịch trình đô thị linh hoạt cho người đi Nhật lần đầu và người yêu văn hóa đại chúng.',
    highlights: ['Shibuya và Shinjuku', 'Asakusa và khu phố truyền thống', 'Akihabara hoặc khu mua sắm theo sở thích'],
    itinerary: [
      { title: 'Đến Tokyo và làm quen hệ thống giao thông', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Mua thẻ hoặc vé đi lại phù hợp'], stay: 'Tokyo' },
      { title: 'Asakusa và Tokyo truyền thống', highlights: ['Tham quan khu phố cổ', 'Thử ẩm thực địa phương'], stay: 'Tokyo' },
      { title: 'Shibuya, Shinjuku và mua sắm', highlights: ['Gom điểm theo khu vực', 'Chọn Akihabara nếu yêu thích anime và công nghệ'], stay: 'Tokyo' },
      { title: 'Buổi sáng tự do và khởi hành', highlights: ['Kiểm tra giờ tàu ra sân bay', 'Dự phòng thời gian chuyển tuyến'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-japan-kansai-06',
    slug: 'kyoto-nara-osaka-kansai-5d4n',
    title: 'Kyoto – Nara – Osaka: Ba Sắc Thái Vùng Kansai',
    destination: 'Nhật Bản',
    duration: '5 Ngày 4 Đêm',
    image: image('photo-1493976040374-85c8e12f0c0e'),
    price: 21500000,
    tagline: 'Kết hợp kiến trúc truyền thống, di tích lịch sử và ẩm thực đường phố.',
    highlights: ['Đền chùa và phố cổ Kyoto', 'Công viên Nara và các di tích', 'Dotonbori và ẩm thực Osaka'],
    itinerary: [
      { title: 'Đến Osaka và khám phá khu trung tâm', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Dạo khu vực gần nơi ở'], stay: 'Osaka' },
      { title: 'Kyoto: đền chùa và phố cổ', highlights: ['Chọn cụm điểm gần nhau', 'Kiểm tra giờ mở cửa và quy tắc tham quan'], stay: 'Kyoto hoặc Osaka' },
      { title: 'Nara: công viên và di tích', highlights: ['Đi tàu đến Nara', 'Giữ khoảng cách an toàn với động vật'], stay: 'Osaka' },
      { title: 'Osaka: thành phố và ẩm thực', highlights: ['Khám phá Dotonbori', 'Tự chọn trải nghiệm theo ngân sách'], stay: 'Osaka' },
      { title: 'Trả phòng và khởi hành', highlights: ['Kiểm tra tuyến ra sân bay', 'Dự phòng thời gian nối chuyến'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-japan-fuji-hakone-07',
    slug: 'fuji-kawaguchiko-hakone-nature-3d2n',
    title: 'Núi Phú Sĩ – Kawaguchiko – Hakone: Nhật Bản Thiên Nhiên',
    destination: 'Nhật Bản',
    duration: '3 Ngày 2 Đêm',
    image: image('photo-1752395480128-8c15c9364a03'),
    price: 17500000,
    tagline: 'Chuyến đi ngắn ngắm núi, hồ và cảnh quan thiên nhiên; tầm nhìn phụ thuộc thời tiết.',
    highlights: ['Hồ Kawaguchiko và điểm ngắm núi Phú Sĩ', 'Hakone và cảnh quan núi', 'Tự chọn trải nghiệm suối nước nóng phù hợp'],
    itinerary: [
      { title: 'Di chuyển đến khu vực Kawaguchiko', highlights: ['Tự đặt vé xe hoặc tàu', 'Kiểm tra dự báo thời tiết'], stay: 'Kawaguchiko' },
      { title: 'Ngắm cảnh Phú Sĩ và khám phá Hakone', highlights: ['Chọn điểm ngắm cảnh theo thời tiết', 'Xác nhận phương tiện giữa các điểm'], stay: 'Hakone hoặc khu vực lân cận' },
      { title: 'Buổi sáng tự do và trở về', highlights: ['Dự phòng thời gian di chuyển', 'Kiểm tra chuyến nối tiếp'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-japan-takayama-08',
    slug: 'takayama-shirakawago-old-villages-4d3n',
    title: 'Takayama – Shirakawa-go: Làng Cổ Giữa Núi Nhật Bản',
    destination: 'Nhật Bản',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1528360983277-13d401cdc186'),
    price: 24500000,
    tagline: 'Dành cho người thích làng cổ, kiến trúc gỗ và cảnh quan vùng núi.',
    highlights: ['Phố cổ Takayama', 'Làng Shirakawa-go với nhà mái tranh', 'Lên kế hoạch xe buýt và nối chuyến trước'],
    itinerary: [
      { title: 'Đến Takayama', highlights: ['Tự đặt vé tàu hoặc xe liên tỉnh', 'Nhận phòng nơi lưu trú tự đặt'], stay: 'Takayama' },
      { title: 'Phố cổ Takayama', highlights: ['Khám phá khu phố lịch sử', 'Thử món địa phương theo ngân sách'], stay: 'Takayama' },
      { title: 'Tham quan Shirakawa-go', highlights: ['Kiểm tra lịch xe buýt và yêu cầu đặt chỗ', 'Tuân thủ quy tắc tại khu dân cư'], stay: 'Takayama hoặc khu vực lân cận' },
      { title: 'Khởi hành', highlights: ['Dự phòng thời gian nối chuyến', 'Kiểm tra điều kiện thời tiết theo mùa'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-korea-seoul-09',
    slug: 'seoul-palaces-kculture-shopping-4d3n',
    title: 'Seoul: Cung Điện, Phố Mua Sắm & K-Culture',
    destination: 'Hàn Quốc',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1768006378015-2cb810dbeb90'),
    price: 13500000,
    tagline: 'Khám phá Seoul theo từng khu vực, từ di sản đến thời trang và văn hóa đại chúng.',
    highlights: ['Gyeongbokgung và khu Bukchon', 'Hongdae, Myeongdong hoặc Seongsu', 'Quán cà phê, mỹ phẩm và địa điểm K-culture'],
    itinerary: [
      { title: 'Đến Seoul và khám phá khu lưu trú', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Kiểm tra tuyến tàu điện gần nhất'], stay: 'Seoul' },
      { title: 'Cung điện và khu phố truyền thống', highlights: ['Kiểm tra giờ mở cửa cung điện', 'Tham quan Bukchon với ý thức tôn trọng cư dân'], stay: 'Seoul' },
      { title: 'Hongdae, Seongsu hoặc Myeongdong', highlights: ['Chọn khu vực theo sở thích', 'Dự trù thời gian mua sắm'], stay: 'Seoul' },
      { title: 'Buổi sáng tự do và khởi hành', highlights: ['Kiểm tra tuyến ra sân bay', 'Dự phòng thời gian làm thủ tục'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-korea-busan-10',
    slug: 'busan-coast-gamcheon-food-4d3n',
    title: 'Busan: Thành Phố Biển, Làng Nghệ Thuật & Ẩm Thực',
    destination: 'Hàn Quốc',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1538485399081-7191377e8241'),
    price: 14500000,
    tagline: 'Một lựa chọn khác Seoul với biển, cảnh quan đô thị và ẩm thực địa phương.',
    highlights: ['Làng văn hóa Gamcheon', 'Haeundae và khu vực ven biển', 'Chợ địa phương và món ăn vùng biển'],
    itinerary: [
      { title: 'Đến Busan và dạo khu vực ven biển', highlights: ['Nhận phòng nơi lưu trú tự đặt', 'Kiểm tra tuyến tàu và xe buýt'], stay: 'Busan' },
      { title: 'Làng văn hóa Gamcheon', highlights: ['Đi bộ theo tuyến tham quan', 'Tôn trọng không gian sinh hoạt cư dân'], stay: 'Busan' },
      { title: 'Haeundae và ẩm thực địa phương', highlights: ['Kiểm tra điều kiện thời tiết', 'Khám phá chợ hoặc khu ẩm thực'], stay: 'Busan' },
      { title: 'Buổi sáng tự do và khởi hành', highlights: ['Kiểm tra giờ tàu hoặc chuyến bay', 'Dự phòng thời gian ra sân bay'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-korea-jeju-11',
    slug: 'jeju-volcanic-coast-nature-4d3n',
    title: 'Jeju: Đảo Núi Lửa, Cung Đường Ven Biển & Thiên Nhiên',
    destination: 'Hàn Quốc',
    duration: '4 Ngày 3 Đêm',
    image: image('photo-1570789210967-2cac24afeb00'),
    price: 16500000,
    tagline: 'Hành trình thiên nhiên; cần tính kỹ phương án di chuyển giữa các điểm trên đảo.',
    highlights: ['Seongsan Ilchulbong', 'Bãi biển và cung đường ven biển', 'Có thể cân nhắc đảo Udo nếu thời tiết và lịch trình phù hợp'],
    itinerary: [
      { title: 'Đến Jeju và nhận phòng', highlights: ['Tự sắp xếp di chuyển từ sân bay', 'Kiểm tra phương tiện cho các ngày tiếp theo'], stay: 'Jeju' },
      { title: 'Seongsan Ilchulbong và phía đông đảo', highlights: ['Kiểm tra giờ mở cửa và điều kiện thời tiết', 'Tính thời gian giữa các điểm'], stay: 'Jeju' },
      { title: 'Cung đường ven biển và bãi biển', highlights: ['Chọn điểm theo mùa và thời tiết', 'Cân nhắc xe buýt, taxi hoặc thuê xe hợp lệ'], stay: 'Jeju' },
      { title: 'Khởi hành', highlights: ['Dự phòng thời gian ra sân bay', 'Kiểm tra lại phương tiện đã đặt'], stay: 'Kết thúc hành trình' },
    ],
  }),
  createTour({
    id: 'tour-korea-gyeongju-12',
    slug: 'gyeongju-silla-heritage-3d2n',
    title: 'Gyeongju: Di Sản Cổ & Văn Hóa Vương Quốc Silla',
    destination: 'Hàn Quốc',
    duration: '3 Ngày 2 Đêm',
    image: image('photo-1715634200890-71de4e5f53cb'),
    price: 14500000,
    tagline: 'Lịch trình thiên về di sản và lịch sử, phù hợp với người muốn khám phá Hàn Quốc sâu hơn.',
    highlights: ['Các di tích lịch sử thời Silla', 'Chùa Bulguksa', 'Khu Donggung và Wolji vào buổi tối'],
    itinerary: [
      { title: 'Đến Gyeongju và khám phá khu di sản', highlights: ['Tự đặt phương tiện liên tỉnh', 'Đi bộ theo cụm điểm tham quan'], stay: 'Gyeongju' },
      { title: 'Bulguksa và các di tích lịch sử', highlights: ['Kiểm tra giờ mở cửa', 'Tôn trọng quy định tại địa điểm tôn giáo'], stay: 'Gyeongju' },
      { title: 'Donggung và Wolji, sau đó khởi hành', highlights: ['Kiểm tra giờ tham quan buổi tối', 'Dự phòng thời gian nối chuyến'], stay: 'Kết thúc hành trình' },
    ],
  }),
];
