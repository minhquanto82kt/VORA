import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle, Building, CalendarDays, Car, CheckCircle2, Clock, Compass,
  MapPin, Plane, Plus, Printer, RefreshCw, Save, Sparkles, Trash2, Utensils,
  Users, Wallet,
} from 'lucide-react';

type TravelPace = 'relaxed' | 'balanced' | 'packed';
type NumericDraftKey = 'days' | 'travelers' | 'budgetPerPerson' | 'flightBudget' | 'accommodationBudget' | 'transportBudget' | 'foodBudget' | 'otherBudget';

interface PlannerDraft {
  title: string;
  destination: string;
  startDate: string;
  days: number;
  travelers: number;
  budgetPerPerson: number;
  flightBudget: number;
  accommodationBudget: number;
  transportBudget: number;
  foodBudget: number;
  otherBudget: number;
  interests: string[];
  pace: TravelPace;
  transport: string;
  notes: string;
}
interface ActivityTemplate { time: string; title: string; details: string; category: string; cost: number; }
interface PlanActivity extends ActivityTemplate { id: string; }
interface PlanDay { id: string; date: string; activities: PlanActivity[]; }
interface SavedItinerary extends PlannerDraft { id: string; createdAt: string; updatedAt: string; dayPlans: PlanDay[]; }

const STORAGE_KEY = 'vora-itinerary-plans-v1';
const DESTINATIONS = ['Singapore', 'Nhật Bản', 'Hàn Quốc', 'Thái Lan', 'Đài Loan', 'Khác'];
const INTERESTS = ['Văn hóa', 'Ẩm thực', 'Thiên nhiên', 'Mua sắm', 'Giải trí', 'Nghỉ dưỡng'];
const PACE_OPTIONS: { value: TravelPace; label: string; hint: string }[] = [
  { value: 'relaxed', label: 'Thư thả', hint: '2 hoạt động/ngày' },
  { value: 'balanced', label: 'Cân bằng', hint: '3 hoạt động/ngày' },
  { value: 'packed', label: 'Khám phá nhiều', hint: '4 hoạt động/ngày' },
];

const ACTIVITY_LIBRARY: Record<string, ActivityTemplate[]> = {
  Singapore: [
    { time: '09:00', title: 'Gardens by the Bay', details: 'Dạo khu vườn và kiểm tra vé vào các khu nhà kính trước khi đi.', category: 'Thiên nhiên', cost: 250000 },
    { time: '13:00', title: 'Marina Bay và Merlion Park', details: 'Đi bộ ven vịnh, chụp ảnh đường chân trời và nghỉ uống nước.', category: 'Văn hóa', cost: 100000 },
    { time: '18:30', title: 'Ăn tối tại hawker centre', details: 'Thử món địa phương và kiểm tra giờ hoạt động của quầy hàng.', category: 'Ẩm thực', cost: 220000 },
    { time: '09:00', title: 'Khu Chinatown', details: 'Khám phá phố đi bộ, cửa hàng và các điểm văn hóa.', category: 'Văn hóa', cost: 100000 },
    { time: '12:30', title: 'Thưởng thức ẩm thực Singapore', details: 'Chọn món phù hợp khẩu vị và ngân sách.', category: 'Ẩm thực', cost: 200000 },
    { time: '15:30', title: 'Khu Clarke Quay', details: 'Dạo ven sông và tham khảo các hoạt động giải trí quanh khu vực.', category: 'Giải trí', cost: 180000 },
    { time: '09:30', title: 'Sentosa', details: 'Chọn bãi biển hoặc điểm vui chơi; giá vé phụ thuộc dịch vụ.', category: 'Giải trí', cost: 500000 },
    { time: '13:30', title: 'Bãi biển Siloso', details: 'Thư giãn bên biển, lưu ý thời tiết và thời gian di chuyển.', category: 'Nghỉ dưỡng', cost: 100000 },
    { time: '18:00', title: 'Dạo Orchard Road', details: 'Tham quan trung tâm mua sắm và so sánh giá trước khi mua.', category: 'Mua sắm', cost: 300000 },
    { time: '09:00', title: 'Little India', details: 'Tìm hiểu kiến trúc, cửa hàng gia vị và văn hóa cộng đồng.', category: 'Văn hóa', cost: 100000 },
    { time: '13:00', title: 'Khu Kampong Glam', details: 'Khám phá Haji Lane, cửa hàng thiết kế và quán cà phê.', category: 'Mua sắm', cost: 180000 },
    { time: '19:00', title: 'Ngắm thành phố về đêm', details: 'Chọn điểm ngắm cảnh công cộng và kiểm tra giờ tàu điện.', category: 'Giải trí', cost: 150000 },
  ],
  'Nhật Bản': [
    { time: '09:00', title: 'Asakusa và chùa Sensō-ji', details: 'Khám phá khu phố cổ; cân nhắc đi sớm để tránh đông người.', category: 'Văn hóa', cost: 100000 },
    { time: '12:00', title: 'Thưởng thức ramen hoặc soba', details: 'Chọn quán hợp ngân sách và kiểm tra phương thức thanh toán.', category: 'Ẩm thực', cost: 250000 },
    { time: '15:00', title: 'Ueno Park và khu bảo tàng', details: 'Chọn công viên hoặc bảo tàng theo sở thích.', category: 'Thiên nhiên', cost: 200000 },
    { time: '09:00', title: 'Meiji Jingu', details: 'Tản bộ trong khu rừng đô thị và tìm hiểu quy tắc ứng xử tại đền.', category: 'Văn hóa', cost: 50000 },
    { time: '12:30', title: 'Harajuku và phố Takeshita', details: 'Dạo phố, thử đồ ăn nhẹ và khám phá các cửa hàng trẻ trung.', category: 'Mua sắm', cost: 250000 },
    { time: '17:00', title: 'Shibuya Crossing', details: 'Khám phá khu Shibuya; đài quan sát có thể cần đặt vé riêng.', category: 'Giải trí', cost: 250000 },
    { time: '09:30', title: 'Shinjuku Gyoen', details: 'Thư giãn trong công viên; kiểm tra giờ mở cửa theo mùa.', category: 'Thiên nhiên', cost: 100000 },
    { time: '13:00', title: 'Trải nghiệm ẩm thực địa phương', details: 'Thử một món theo mùa và dành thời gian nghỉ giữa ngày.', category: 'Ẩm thực', cost: 300000 },
    { time: '18:00', title: 'Dạo phố Shinjuku', details: 'Khám phá phố đêm và chú ý giờ tàu cuối để về nơi lưu trú.', category: 'Giải trí', cost: 150000 },
    { time: '09:00', title: 'Tham quan khu đền và vườn Nhật', details: 'Ưu tiên địa điểm gần nơi ở để giảm thời gian đi lại.', category: 'Văn hóa', cost: 150000 },
    { time: '13:30', title: 'Mua sắm đồ điện tử hoặc thời trang', details: 'So sánh giá, chính sách miễn thuế và điều kiện bảo hành.', category: 'Mua sắm', cost: 500000 },
    { time: '18:30', title: 'Bữa tối theo phong cách izakaya', details: 'Chọn nhà hàng phù hợp ngân sách và kiểm tra thực đơn.', category: 'Ẩm thực', cost: 450000 },
  ],
  'Hàn Quốc': [
    { time: '09:00', title: 'Cung điện Gyeongbokgung', details: 'Kiểm tra lịch mở cửa, ngày nghỉ và giờ hoạt động trước chuyến đi.', category: 'Văn hóa', cost: 100000 },
    { time: '12:00', title: 'Làng Bukchon Hanok', details: 'Đi nhẹ, giữ yên tĩnh và tôn trọng cư dân địa phương.', category: 'Văn hóa', cost: 150000 },
    { time: '18:00', title: 'Phố ẩm thực Myeongdong', details: 'Thử món ăn đường phố và theo dõi tổng chi phí.', category: 'Ẩm thực', cost: 300000 },
    { time: '09:00', title: 'Seoul Forest', details: 'Dạo bộ ngoài trời; điều chỉnh kế hoạch theo thời tiết.', category: 'Thiên nhiên', cost: 50000 },
    { time: '12:30', title: 'Thưởng thức bibimbap hoặc mì lạnh', details: 'Tìm nhà hàng gần tuyến tàu điện để tiết kiệm thời gian.', category: 'Ẩm thực', cost: 220000 },
    { time: '16:00', title: 'Khu Hongdae', details: 'Khám phá nghệ thuật đường phố, cửa hàng độc lập và quán cà phê.', category: 'Giải trí', cost: 200000 },
    { time: '09:30', title: 'Tháp N Seoul', details: 'Kiểm tra thời tiết và giá vé nếu muốn lên đài quan sát.', category: 'Giải trí', cost: 300000 },
    { time: '13:00', title: 'Insadong', details: 'Tìm hiểu đồ thủ công, trà truyền thống và cửa hàng lưu niệm.', category: 'Mua sắm', cost: 220000 },
    { time: '18:30', title: 'Dạo suối Cheonggyecheon', details: 'Đi bộ thư giãn ở trung tâm và giữ an toàn vào buổi tối.', category: 'Nghỉ dưỡng', cost: 50000 },
    { time: '09:00', title: 'Chợ truyền thống địa phương', details: 'Khám phá nguyên liệu, món ăn và đời sống thường ngày.', category: 'Văn hóa', cost: 100000 },
    { time: '13:30', title: 'Mua sắm mỹ phẩm và thời trang', details: 'So sánh giá, dung tích và điều kiện hoàn thuế.', category: 'Mua sắm', cost: 450000 },
    { time: '19:00', title: 'Bữa tối BBQ Hàn Quốc', details: 'Kiểm tra giá theo phần và các phụ phí nếu đi nhóm.', category: 'Ẩm thực', cost: 400000 },
  ],
  'Thái Lan': [
    { time: '09:00', title: 'Tham quan đền hoặc di tích nổi bật', details: 'Ăn mặc phù hợp và kiểm tra quy định vào cửa.', category: 'Văn hóa', cost: 150000 },
    { time: '12:00', title: 'Thưởng thức pad thai hoặc món địa phương', details: 'Hỏi rõ giá trước khi gọi món tại quầy hàng.', category: 'Ẩm thực', cost: 150000 },
    { time: '16:00', title: 'Dạo chợ địa phương', details: 'Thương lượng lịch sự khi phù hợp và bảo quản đồ cá nhân.', category: 'Mua sắm', cost: 250000 },
    { time: '09:00', title: 'Khám phá công viên hoặc bờ sông', details: 'Ưu tiên giờ mát và chuẩn bị nước uống.', category: 'Thiên nhiên', cost: 50000 },
    { time: '12:30', title: 'Food tour tự túc', details: 'Chọn một số món muốn thử để kiểm soát chi phí.', category: 'Ẩm thực', cost: 250000 },
    { time: '17:00', title: 'Khu phố mua sắm', details: 'So sánh giá và xem chính sách đổi trả.', category: 'Mua sắm', cost: 350000 },
    { time: '09:30', title: 'Trải nghiệm văn hóa địa phương', details: 'Tìm hiểu trước quy tắc ứng xử và nghi thức địa phương.', category: 'Văn hóa', cost: 120000 },
    { time: '13:30', title: 'Quán cà phê và thời gian nghỉ', details: 'Dành thời gian nghỉ giữa ngày để tránh lịch trình quá dày.', category: 'Nghỉ dưỡng', cost: 180000 },
    { time: '18:00', title: 'Khám phá chợ đêm', details: 'Kiểm tra giờ hoạt động và phương án trở về chỗ ở.', category: 'Giải trí', cost: 250000 },
    { time: '09:00', title: 'Chuyến đi trong ngày gần thành phố', details: 'So sánh chi phí tự đi với tour trong ngày.', category: 'Thiên nhiên', cost: 500000 },
    { time: '13:00', title: 'Massage hoặc chăm sóc sức khỏe', details: 'Chọn cơ sở có giá niêm yết rõ ràng.', category: 'Nghỉ dưỡng', cost: 450000 },
    { time: '18:30', title: 'Bữa tối món Thái', details: 'Thử món địa phương và xác nhận mức cay theo khẩu vị.', category: 'Ẩm thực', cost: 250000 },
  ],
  'Đài Loan': [
    { time: '09:00', title: 'Khám phá khu phố cổ', details: 'Tản bộ, tìm hiểu kiến trúc và cửa hàng truyền thống.', category: 'Văn hóa', cost: 100000 },
    { time: '12:00', title: 'Thử mì bò hoặc món địa phương', details: 'Chọn quán phù hợp lịch trình và ngân sách.', category: 'Ẩm thực', cost: 250000 },
    { time: '18:00', title: 'Chợ đêm', details: 'Lên danh sách món muốn thử để kiểm soát chi tiêu.', category: 'Ẩm thực', cost: 250000 },
    { time: '09:00', title: 'Công viên hoặc đường mòn thiên nhiên', details: 'Kiểm tra thời tiết, độ khó và phương tiện di chuyển.', category: 'Thiên nhiên', cost: 100000 },
    { time: '12:30', title: 'Trà sữa và món ăn nhẹ', details: 'Thử đồ uống địa phương và dành thời gian nghỉ.', category: 'Ẩm thực', cost: 150000 },
    { time: '16:00', title: 'Khu thương mại và thiết kế địa phương', details: 'Khám phá cửa hàng nhỏ và sản phẩm thủ công.', category: 'Mua sắm', cost: 300000 },
    { time: '09:30', title: 'Bảo tàng hoặc công trình văn hóa', details: 'Kiểm tra ngày mở cửa và yêu cầu đặt vé.', category: 'Văn hóa', cost: 180000 },
    { time: '13:00', title: 'Trải nghiệm tàu điện đô thị', details: 'Lên tuyến đường và kiểm tra thẻ giao thông phù hợp.', category: 'Giải trí', cost: 150000 },
    { time: '18:30', title: 'Dạo phố buổi tối', details: 'Ưu tiên tuyến đường thuận tiện để về nơi lưu trú.', category: 'Nghỉ dưỡng', cost: 100000 },
    { time: '09:00', title: 'Chợ truyền thống', details: 'Khám phá thực phẩm, đồ thủ công và đời sống địa phương.', category: 'Văn hóa', cost: 150000 },
    { time: '13:30', title: 'Mua sắm đặc sản làm quà', details: 'Kiểm tra quy định hành lý trước khi mua thực phẩm.', category: 'Mua sắm', cost: 400000 },
    { time: '18:00', title: 'Bữa tối món ăn đường phố', details: 'Kiểm tra vệ sinh thực phẩm và giá niêm yết.', category: 'Ẩm thực', cost: 250000 },
  ],
  Khác: [
    { time: '09:00', title: 'Tham quan địa danh biểu tượng', details: 'Kiểm tra giờ mở cửa, giá vé và tuyến đường.', category: 'Văn hóa', cost: 250000 },
    { time: '12:00', title: 'Thưởng thức món ăn đặc trưng', details: 'Tìm hiểu món địa phương và ước lượng chi phí.', category: 'Ẩm thực', cost: 250000 },
    { time: '16:00', title: 'Dạo khu vực trung tâm', details: 'Khám phá tuyến phố đi bộ và cửa hàng quanh nơi lưu trú.', category: 'Mua sắm', cost: 200000 },
    { time: '09:00', title: 'Công viên hoặc điểm thiên nhiên', details: 'Kiểm tra thời tiết và chuẩn bị trang phục.', category: 'Thiên nhiên', cost: 150000 },
    { time: '13:00', title: 'Tham quan bảo tàng hoặc di tích', details: 'Xác nhận giờ hoạt động và yêu cầu đặt vé.', category: 'Văn hóa', cost: 250000 },
    { time: '18:00', title: 'Khám phá khu ẩm thực buổi tối', details: 'Chọn địa điểm thuận tiện và kiểm tra đường về.', category: 'Ẩm thực', cost: 300000 },
  ],
};

function makeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function toLocalDateString(date: Date): string {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}
function datePlusDays(dateString: string, offset: number): string {
  const parts = dateString.split('-').map(Number);
  const base = parts.length === 3 && parts.every(Number.isFinite) ? new Date(parts[0], parts[1] - 1, parts[2], 12) : new Date();
  base.setDate(base.getDate() + offset);
  return toLocalDateString(base);
}
function formatDate(dateString: string): string {
  if (!dateString) return 'Chưa chọn ngày';
  const date = new Date(dateString + 'T12:00:00');
  return Number.isNaN(date.getTime()) ? dateString : new Intl.DateTimeFormat('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}
function formatCurrency(value: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0);
}
function getCostDefaults(destination: string, days: number) {
  const rules: Record<string, { flight: number; hotelNight: number; localDay: number; foodDay: number; other: number; total: number }> = {
    Singapore: { flight: 4500000, hotelNight: 1100000, localDay: 220000, foodDay: 350000, other: 500000, total: 15000000 },
    'Nhật Bản': { flight: 6800000, hotelNight: 900000, localDay: 250000, foodDay: 350000, other: 700000, total: 18000000 },
    'Hàn Quốc': { flight: 5200000, hotelNight: 850000, localDay: 200000, foodDay: 320000, other: 600000, total: 14000000 },
    'Thái Lan': { flight: 3000000, hotelNight: 650000, localDay: 180000, foodDay: 250000, other: 500000, total: 10000000 },
    'Đài Loan': { flight: 4300000, hotelNight: 700000, localDay: 180000, foodDay: 300000, other: 600000, total: 13000000 },
    Khác: { flight: 6000000, hotelNight: 900000, localDay: 250000, foodDay: 350000, other: 700000, total: 18000000 },
  };
  const rule = rules[destination] || rules.Khác;
  return {
    budgetPerPerson: rule.total,
    flightBudget: rule.flight,
    accommodationBudget: Math.max(0, days - 1) * rule.hotelNight,
    transportBudget: days * rule.localDay,
    foodBudget: days * rule.foodDay,
    otherBudget: rule.other,
  };
}
function createDefaultDraft(): PlannerDraft {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  const destination = 'Singapore';
  return {
    title: 'Chuyến đi Singapore tự túc',
    destination,
    startDate: toLocalDateString(date),
    days: 4,
    travelers: 2,
    ...getCostDefaults(destination, 4),
    interests: ['Văn hóa', 'Ẩm thực'],
    pace: 'balanced',
    transport: 'Giao thông công cộng',
    notes: '',
  };
}
function buildDayPlans(draft: PlannerDraft): PlanDay[] {
  const interests = new Set(draft.interests);
  const templates = (ACTIVITY_LIBRARY[draft.destination] || ACTIVITY_LIBRARY.Khác)
    .map((item, index) => ({ item, index, score: interests.has(item.category) ? 1 : 0 }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
  const fallback: ActivityTemplate[] = [
    { time: '09:00', title: 'Khám phá quanh nơi lưu trú', details: 'Chọn điểm đến gần đó sau khi kiểm tra khoảng cách và thời gian đi lại.', category: 'Tùy chọn', cost: 100000 },
    { time: '13:00', title: 'Thời gian tự do theo sở thích', details: 'Dành thời gian cho hoạt động bạn thích hoặc nghỉ ngơi nếu cần.', category: 'Tùy chọn', cost: 150000 },
    { time: '18:00', title: 'Ăn tối và tổng kết ngày', details: 'Chọn quán phù hợp và chuẩn bị tuyến đường cho ngày tiếp theo.', category: 'Ẩm thực', cost: 250000 },
    { time: '10:00', title: 'Mua quà hoặc trải nghiệm bổ sung', details: 'Điều chỉnh theo ngân sách và thời tiết thực tế.', category: 'Mua sắm', cost: 200000 },
  ];
  const count = draft.pace === 'relaxed' ? 2 : draft.pace === 'packed' ? 4 : 3;
  const timeSlots = ['09:00', '13:00', '18:00', '20:00'];
  return Array.from({ length: draft.days }, (_, dayIndex) => ({
    id: makeId(),
    date: datePlusDays(draft.startDate, dayIndex),
    activities: Array.from({ length: count }, (_, activityIndex) => {
      const index = dayIndex * count + activityIndex;
      const template = index < templates.length ? templates[index] : fallback[(index - templates.length) % fallback.length];
      return { ...template, id: makeId(), time: timeSlots[activityIndex] || template.time };
    }),
  }));
}
function toDraft(plan: SavedItinerary): PlannerDraft {
  return {
    title: plan.title, destination: plan.destination, startDate: plan.startDate, days: plan.days, travelers: plan.travelers,
    budgetPerPerson: plan.budgetPerPerson, flightBudget: plan.flightBudget, accommodationBudget: plan.accommodationBudget,
    transportBudget: plan.transportBudget, foodBudget: plan.foodBudget, otherBudget: plan.otherBudget,
    interests: [...plan.interests], pace: plan.pace, transport: plan.transport, notes: plan.notes,
  };
}
function draftSignature(draft: PlannerDraft): string {
  return JSON.stringify({ ...draft, title: draft.title.trim(), interests: [...draft.interests].sort() });
}

export const ItineraryPlanner: React.FC = () => {
  const [draft, setDraft] = useState<PlannerDraft>(createDefaultDraft);
  const [currentPlan, setCurrentPlan] = useState<SavedItinerary | null>(null);
  const [savedPlans, setSavedPlans] = useState<SavedItinerary[]>([]);
  const [statusMessage, setStatusMessage] = useState('');
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return;
      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        setSavedPlans(parsed.filter((item): item is SavedItinerary =>
          Boolean(item) && typeof item.id === 'string' && typeof item.destination === 'string' &&
          Array.isArray(item.dayPlans) && typeof item.startDate === 'string'
        ));
      }
    } catch {
      setLoadError('Không đọc được lịch trình đã lưu trên trình duyệt này.');
    }
  }, []);

  const isDraftDirty = useMemo(() => Boolean(currentPlan) && draftSignature(draft) !== draftSignature(toDraft(currentPlan as SavedItinerary)), [currentPlan, draft]);
  const activityTotal = useMemo(() => currentPlan ? currentPlan.dayPlans.reduce(
    (total, day) => total + day.activities.reduce((subtotal, activity) => subtotal + Math.max(0, Number(activity.cost) || 0), 0), 0
  ) : 0, [currentPlan]);
  const fixedCostTotal = currentPlan ? currentPlan.flightBudget + currentPlan.accommodationBudget + currentPlan.transportBudget + currentPlan.foodBudget + currentPlan.otherBudget : 0;
  const totalPerPerson = fixedCostTotal + activityTotal;
  const groupTotal = totalPerPerson * (currentPlan?.travelers || 1);
  const budgetDifference = (currentPlan?.budgetPerPerson || 0) - totalPerPerson;

  const updateNumber = (field: NumericDraftKey, value: string, min = 0, max = Number.MAX_SAFE_INTEGER) => {
    const number = Math.min(max, Math.max(min, Number(value) || 0));
    setDraft((previous) => ({ ...previous, [field]: number }));
  };

  const generatePlan = () => {
    const normalized: PlannerDraft = {
      ...draft,
      title: draft.title.trim() || 'Chuyến đi ' + draft.destination + ' tự túc',
      days: Math.min(14, Math.max(1, Number(draft.days) || 1)),
      travelers: Math.min(20, Math.max(1, Number(draft.travelers) || 1)),
      interests: draft.interests.length ? draft.interests : ['Văn hóa'],
    };
    const now = new Date().toISOString();
    setDraft(normalized);
    setCurrentPlan({
      ...normalized,
      id: currentPlan?.id || makeId(),
      createdAt: currentPlan?.createdAt || now,
      updatedAt: now,
      dayPlans: buildDayPlans(normalized),
    });
    setStatusMessage('Đã tạo lịch trình gợi ý. Bạn có thể sửa giờ, hoạt động và chi phí trước khi lưu.');
  };

  const savePlan = () => {
    if (!currentPlan) { setStatusMessage('Hãy tạo lịch trình trước khi lưu.'); return; }
    if (isDraftDirty) { setStatusMessage('Bạn đã đổi thông tin chuyến đi. Hãy nhấn “Cập nhật gợi ý lịch trình” trước khi lưu.'); return; }
    const saved = { ...currentPlan, updatedAt: new Date().toISOString() };
    const next = [saved, ...savedPlans.filter((item) => item.id !== saved.id)];
    setSavedPlans(next);
    setCurrentPlan(saved);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStatusMessage('Đã lưu lịch trình trên trình duyệt này.');
    } catch {
      setStatusMessage('Trình duyệt không cho phép lưu bộ nhớ. Lịch trình vẫn còn hiển thị trong phiên hiện tại.');
    }
  };

  const loadPlan = (plan: SavedItinerary) => {
    setCurrentPlan(plan);
    setDraft(toDraft(plan));
    setStatusMessage('Đã mở lịch trình đã lưu. Bạn có thể chỉnh sửa và lưu thay đổi.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deletePlan = (id: string) => {
    const plan = savedPlans.find((item) => item.id === id);
    if (!plan || !window.confirm('Xóa lịch trình "' + plan.title + '" khỏi trình duyệt này?')) return;
    const next = savedPlans.filter((item) => item.id !== id);
    setSavedPlans(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Keep the in-memory state updated. */ }
    if (currentPlan?.id === id) { setCurrentPlan(null); setDraft(createDefaultDraft()); }
    setStatusMessage('Đã xóa lịch trình.');
  };

  const updateActivity = (dayId: string, activityId: string, changes: Partial<PlanActivity>) => {
    setCurrentPlan((previous) => previous ? {
      ...previous,
      dayPlans: previous.dayPlans.map((day) => day.id !== dayId ? day : {
        ...day,
        activities: day.activities.map((activity) => activity.id === activityId ? { ...activity, ...changes } : activity),
      }),
    } : previous);
  };
  const removeActivity = (dayId: string, activityId: string) => {
    setCurrentPlan((previous) => previous ? {
      ...previous,
      dayPlans: previous.dayPlans.map((day) => day.id === dayId ? { ...day, activities: day.activities.filter((activity) => activity.id !== activityId) } : day),
    } : previous);
  };
  const addActivity = (dayId: string) => {
    const activity: PlanActivity = { id: makeId(), time: '18:00', title: 'Hoạt động tự chọn', details: 'Thêm địa điểm hoặc trải nghiệm bạn muốn tham gia.', category: 'Tùy chọn', cost: 0 };
    setCurrentPlan((previous) => previous ? {
      ...previous,
      dayPlans: previous.dayPlans.map((day) => day.id === dayId ? { ...day, activities: [...day.activities, activity] } : day),
    } : previous);
  };
  const startNewPlan = () => {
    setCurrentPlan(null);
    setDraft(createDefaultDraft());
    setStatusMessage('Nhập thông tin chuyến đi rồi tạo lịch trình mới.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const changeDestination = (destination: string) => {
    setDraft((previous) => ({
      ...previous,
      destination,
      title: 'Chuyến đi ' + destination + ' tự túc',
      ...getCostDefaults(destination, previous.days),
    }));
  };

  return (
    <div className="mx-auto max-w-7xl space-y-7 print:max-w-none print:space-y-4">
      <section className="planner-hero relative overflow-hidden rounded-3xl bg-[#0C1B2E] px-6 py-8 text-white shadow-sm sm:px-9 sm:py-10 print:hidden">
        <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-[#C4A35A]/15 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#E8D8B4]"><Sparkles className="h-4 w-4" /> Công cụ lập kế hoạch tự túc</span>
            <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Tự thiết kế hành trình của bạn</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">Chọn điểm đến, ngân sách và sở thích. VORA gợi ý lịch trình theo ngày để bạn chỉnh sửa, ước tính chi phí và lưu lại chuyến đi.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={startNewPlan} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-bold transition hover:bg-white/10"><Plus className="h-4 w-4" /> Chuyến đi mới</button>
            <button type="button" onClick={() => window.print()} disabled={!currentPlan} className="inline-flex items-center gap-2 rounded-xl bg-[#C4A35A] px-4 py-3 text-sm font-bold text-[#0C1B2E] transition hover:bg-[#D8BD82] disabled:cursor-not-allowed disabled:opacity-50"><Printer className="h-4 w-4" /> In / lưu PDF</button>
          </div>
        </div>
        <div className="relative mt-7 grid gap-3 text-sm sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"><MapPin className="h-5 w-5 text-[#D8BD82]" /><span>Gợi ý theo điểm đến</span></div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"><Wallet className="h-5 w-5 text-[#D8BD82]" /><span>Ước tính chi phí/người</span></div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"><CalendarDays className="h-5 w-5 text-[#D8BD82]" /><span>Lịch trình có thể chỉnh sửa</span></div>
        </div>
      </section>

      {(statusMessage || loadError) && <div className="planner-status rounded-xl border border-[#E4E0D7] bg-white px-4 py-3 text-sm text-slate-700 print:hidden" role="status">
        {loadError && <p className="mb-1 flex items-center gap-2 text-amber-700"><AlertTriangle className="h-4 w-4" />{loadError}</p>}{statusMessage}
      </div>}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.15fr)]">
        <section className="planner-form rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm sm:p-6 print:hidden">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9F7D35]">Bước 1</p><h2 className="mt-1 text-xl font-black text-slate-900">Thông tin chuyến đi</h2><p className="mt-1 text-sm leading-5 text-slate-500">Chi phí tham khảo ban đầu, có thể điều chỉnh.</p></div>
            <div className="rounded-xl bg-[#F0EDE5] p-3 text-[#9F7D35]"><Compass className="h-5 w-5" /></div>
          </div>

          <form onSubmit={(event) => { event.preventDefault(); generatePlan(); }} className="space-y-5">
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Tên chuyến đi</span><input value={draft.title} onChange={(event) => setDraft((previous) => ({ ...previous, title: event.target.value }))} maxLength={80} placeholder="Ví dụ: Khám phá Tokyo cùng bạn bè" className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none transition focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20" /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Điểm đến</span><select value={draft.destination} onChange={(event) => changeDestination(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#C4A35A]">{DESTINATIONS.map((destination) => <option key={destination} value={destination}>{destination}</option>)}</select></label>
              <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Ngày khởi hành</span><input type="date" min={toLocalDateString(new Date())} value={draft.startDate} onChange={(event) => setDraft((previous) => ({ ...previous, startDate: event.target.value }))} required className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#C4A35A]" /></label>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Số ngày (1–14)</span><input type="number" min={1} max={14} value={draft.days} onChange={(event) => updateNumber('days', event.target.value, 1, 14)} className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-[#C4A35A]" /></label>
              <label className="block"><span className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-slate-700"><Users className="h-4 w-4 text-slate-400" /> Số người</span><input type="number" min={1} max={20} value={draft.travelers} onChange={(event) => updateNumber('travelers', event.target.value, 1, 20)} className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-[#C4A35A]" /></label>
            </div>
            <div><span className="mb-2 block text-sm font-bold text-slate-700">Sở thích của bạn</span><div className="flex flex-wrap gap-2">{INTERESTS.map((interest) => {
              const selected = draft.interests.includes(interest);
              return <button type="button" key={interest} onClick={() => setDraft((previous) => ({ ...previous, interests: selected ? previous.interests.filter((item) => item !== interest) : [...previous.interests, interest] }))} aria-pressed={selected} className={"rounded-full border px-3 py-2 text-xs font-bold transition " + (selected ? "border-[#C4A35A] bg-[#F0EDE5] text-slate-900" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300")}>{selected ? '✓ ' : ''}{interest}</button>;
            })}</div></div>
            <div><span className="mb-2 block text-sm font-bold text-slate-700">Nhịp độ khám phá</span><div className="grid grid-cols-1 gap-2 sm:grid-cols-3">{PACE_OPTIONS.map((option) => <button type="button" key={option.value} onClick={() => setDraft((previous) => ({ ...previous, pace: option.value }))} aria-pressed={draft.pace === option.value} className={"rounded-xl border p-3 text-left transition " + (draft.pace === option.value ? "border-[#C4A35A] bg-[#F0EDE5]" : "border-slate-200 hover:border-slate-300")}><span className="block text-sm font-bold text-slate-800">{option.label}</span><span className="mt-1 block text-xs text-slate-500">{option.hint}</span></button>)}</div></div>
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Phương tiện chính</span><select value={draft.transport} onChange={(event) => setDraft((previous) => ({ ...previous, transport: event.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-[#C4A35A]"><option>Giao thông công cộng</option><option>Đi bộ kết hợp tàu/xe buýt</option><option>Taxi hoặc xe công nghệ</option><option>Thuê xe tự lái</option><option>Kết hợp nhiều phương tiện</option></select></label>

            <details className="group rounded-xl border border-slate-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-slate-800"><span className="flex items-center gap-2"><Wallet className="h-4 w-4 text-[#9F7D35]" /> Ngân sách dự kiến (VNĐ/người)</span><span className="text-xs font-medium text-slate-400 group-open:hidden">Mở chi tiết</span><span className="hidden text-xs font-medium text-slate-400 group-open:inline">Thu gọn</span></summary>
              <div className="grid gap-3 border-t border-slate-100 p-4 sm:grid-cols-2">
                {([
                  ['budgetPerPerson', 'Ngân sách tối đa/người'],
                  ['flightBudget', 'Vé máy bay khứ hồi'],
                  ['accommodationBudget', 'Lưu trú cả chuyến'],
                  ['transportBudget', 'Di chuyển tại điểm đến'],
                  ['foodBudget', 'Ăn uống cả chuyến'],
                  ['otherBudget', 'Visa, bảo hiểm, phát sinh'],
                ] as { key: NumericDraftKey; label: string }[]).map((field) => <label className="block" key={field.key}><span className="mb-1.5 block text-xs font-semibold text-slate-600">{field.label}</span><input type="number" min={0} step={50000} value={Number(draft[field.key])} onChange={(event) => updateNumber(field.key, event.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#C4A35A]" /></label>)}
                <p className="text-xs leading-5 text-slate-500 sm:col-span-2">Chi phí hoạt động được cộng từ lịch trình. Công cụ chưa lấy giá vé, khách sạn hay giờ mở cửa theo thời gian thực; hãy kiểm tra với nhà cung cấp trước khi đặt.</p>
              </div>
            </details>
            <label className="block"><span className="mb-1.5 block text-sm font-bold text-slate-700">Ghi chú riêng (không bắt buộc)</span><textarea value={draft.notes} onChange={(event) => setDraft((previous) => ({ ...previous, notes: event.target.value }))} rows={3} maxLength={500} placeholder="Ví dụ: ưu tiên đi tàu điện, cần thời gian nghỉ giữa ngày..." className="w-full resize-y rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-[#C4A35A]" /></label>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#142C45]">{currentPlan ? <RefreshCw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}{currentPlan ? 'Cập nhật gợi ý lịch trình' : 'Tạo lịch trình gợi ý'}</button>
            {isDraftDirty && <p className="text-xs leading-5 text-amber-700">Thông tin đã thay đổi. Hãy cập nhật gợi ý trước khi lưu.</p>}
          </form>
        </section>

        <section className="min-w-0 space-y-5" aria-live="polite">
          {!currentPlan ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D1CCC1] bg-white px-6 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0EDE5] text-[#9F7D35]"><CalendarDays className="h-8 w-8" /></div>
              <h2 className="mt-5 text-xl font-black text-slate-900">Lịch trình sẽ xuất hiện ở đây</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">Chọn điểm đến, số ngày, sở thích và ngân sách ở khung bên trái. VORA sẽ tạo bản nháp để bạn chỉnh sửa từng hoạt động.</p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Không cần kết nối API để sử dụng</div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> Bản nháp có thể chỉnh sửa</span>
                    <h2 className="mt-3 break-words text-2xl font-black text-slate-900">{currentPlan.title}</h2>
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500"><span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{currentPlan.destination}</span><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{currentPlan.days} ngày · bắt đầu {formatDate(currentPlan.startDate)}</span><span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" />{currentPlan.travelers} người</span></p>
                  </div>
                  <div className="planner-actions flex shrink-0 flex-wrap gap-2 print:hidden">
                    <button type="button" onClick={savePlan} disabled={isDraftDirty} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#142C45] disabled:cursor-not-allowed disabled:opacity-40"><Save className="h-4 w-4" /> Lưu lịch trình</button>
                    <button type="button" onClick={() => window.print()} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"><Printer className="h-4 w-4" /> PDF</button>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
                  <div className="rounded-xl bg-[#F7F5EF] p-3.5"><p className="text-xs font-medium text-slate-500">Dự kiến/người</p><p className="mt-1 text-lg font-black text-slate-900">{formatCurrency(totalPerPerson)}</p></div>
                  <div className="rounded-xl bg-[#F7F5EF] p-3.5"><p className="text-xs font-medium text-slate-500">Cả nhóm</p><p className="mt-1 text-lg font-black text-slate-900">{formatCurrency(groupTotal)}</p></div>
                  <div className="rounded-xl bg-[#F7F5EF] p-3.5"><p className="text-xs font-medium text-slate-500">Hoạt động</p><p className="mt-1 text-lg font-black text-slate-900">{formatCurrency(activityTotal)}</p></div>
                  <div className="rounded-xl bg-[#F7F5EF] p-3.5"><p className="text-xs font-medium text-slate-500">So với ngân sách</p><p className={'mt-1 text-lg font-black ' + (budgetDifference >= 0 ? 'text-emerald-700' : 'text-rose-700')}>{budgetDifference >= 0 ? 'Còn ' : 'Vượt '}{formatCurrency(Math.abs(budgetDifference))}</p></div>
                </div>
                {budgetDifference < 0 ? <p className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs leading-5 text-rose-800"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />Dự toán đang vượt ngân sách mục tiêu. Hãy giảm chi phí, bỏ bớt hoạt động hoặc điều chỉnh ngân sách.</p> : <p className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-5 text-emerald-800"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />Dự toán hiện thấp hơn ngân sách mục tiêu. Hãy giữ một khoản dự phòng cho phát sinh.</p>}
                <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3"><Plane className="mt-0.5 h-4 w-4 text-slate-400" /><div><p className="text-xs text-slate-500">Vé máy bay</p><p className="text-sm font-bold text-slate-800">{formatCurrency(currentPlan.flightBudget)}</p></div></div>
                  <div className="flex items-start gap-3"><Building className="mt-0.5 h-4 w-4 text-slate-400" /><div><p className="text-xs text-slate-500">Lưu trú</p><p className="text-sm font-bold text-slate-800">{formatCurrency(currentPlan.accommodationBudget)}</p></div></div>
                  <div className="flex items-start gap-3"><Car className="mt-0.5 h-4 w-4 text-slate-400" /><div><p className="text-xs text-slate-500">Di chuyển</p><p className="text-sm font-bold text-slate-800">{formatCurrency(currentPlan.transportBudget)} · {currentPlan.transport}</p></div></div>
                  <div className="flex items-start gap-3"><Utensils className="mt-0.5 h-4 w-4 text-slate-400" /><div><p className="text-xs text-slate-500">Ăn uống</p><p className="text-sm font-bold text-slate-800">{formatCurrency(currentPlan.foodBudget)}</p></div></div>
                </div>
                {currentPlan.notes && <p className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600"><strong>Ghi chú:</strong> {currentPlan.notes}</p>}
              </div>

              <div className="flex items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9F7D35]">Bước 2</p><h2 className="mt-1 text-xl font-black text-slate-900">Lịch trình theo từng ngày</h2><p className="mt-1 text-sm text-slate-500">Sửa giờ, tên hoạt động, mô tả và chi phí ngay tại đây.</p></div><span className="hidden rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-500 sm:inline-flex">{currentPlan.dayPlans.length} ngày</span></div>

              {currentPlan.dayPlans.map((day, dayIndex) => (
                <section key={day.id} className="itinerary-day rounded-2xl border border-[#E4E0D7] bg-white p-4 shadow-sm sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3"><div className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0C1B2E] text-sm font-black text-white">{String(dayIndex + 1).padStart(2, '0')}</span><div><h3 className="font-black text-slate-900">Ngày {dayIndex + 1}</h3><p className="text-xs text-slate-500">{formatDate(day.date)}</p></div></div><span className="text-xs font-semibold text-slate-500">{day.activities.length} hoạt động</span></div>
                  <div className="space-y-3">
                    {day.activities.map((activity) => <div key={activity.id} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                      <div className="grid gap-2 sm:grid-cols-[88px_minmax(0,1fr)_132px_36px] sm:items-start">
                        <label className="block"><span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-400">Giờ</span><span className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2"><Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" /><input aria-label="Giờ hoạt động" type="time" value={activity.time} onChange={(event) => updateActivity(day.id, activity.id, { time: event.target.value })} className="min-w-0 w-full bg-transparent py-2 text-xs font-semibold text-slate-700 outline-none" /></span></label>
                        <label className="block"><span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-400">Hoạt động / địa điểm</span><input aria-label="Tên hoạt động" value={activity.title} onChange={(event) => updateActivity(day.id, activity.id, { title: event.target.value })} maxLength={120} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800 outline-none focus:border-[#C4A35A]" /><textarea aria-label="Mô tả hoạt động" value={activity.details} onChange={(event) => updateActivity(day.id, activity.id, { details: event.target.value })} rows={2} maxLength={300} className="mt-2 w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-slate-600 outline-none focus:border-[#C4A35A]" /></label>
                        <label className="block"><span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-400">Chi phí/người</span><input aria-label="Chi phí hoạt động mỗi người" type="number" min={0} step={50000} value={activity.cost} onChange={(event) => updateActivity(day.id, activity.id, { cost: Math.max(0, Number(event.target.value) || 0) })} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#C4A35A]" /><span className="mt-1 block text-[10px] text-slate-400">{activity.category}</span></label>
                        <button type="button" onClick={() => removeActivity(day.id, activity.id)} aria-label="Xóa hoạt động" title="Xóa hoạt động" className="mt-5 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 print:hidden"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>)}
                  </div>
                  <button type="button" onClick={() => addActivity(day.id)} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-[#C4A35A] hover:bg-[#F7F5EF] hover:text-slate-900 print:hidden"><Plus className="h-4 w-4" /> Thêm hoạt động</button>
                </section>
              ))}
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900"><p className="flex items-start gap-2 font-bold"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />Lưu ý trước khi khởi hành</p><p className="mt-1">Đây là lịch trình gợi ý, không phải xác nhận đặt chỗ. Hãy kiểm tra giờ mở cửa, giá vé, điều kiện visa/nhập cảnh, phương tiện và thời tiết từ nguồn chính thức trước chuyến đi.</p></div>
            </div>
          )}
        </section>
      </div>

      <section className="saved-plans rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm sm:p-6 print:hidden">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9F7D35]">Bước 3</p><h2 className="mt-1 text-xl font-black text-slate-900">Lịch trình đã lưu</h2><p className="mt-1 text-sm text-slate-500">Các chuyến đi được lưu trong trình duyệt trên thiết bị này.</p></div><span className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#F0EDE5] px-3 py-2 text-xs font-bold text-slate-700">{savedPlans.length} lịch trình</span></div>
        {savedPlans.length === 0 ? <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center"><CalendarDays className="mx-auto h-7 w-7 text-slate-300" /><p className="mt-2 text-sm font-semibold text-slate-600">Chưa có lịch trình nào được lưu</p><p className="mt-1 text-xs text-slate-400">Tạo lịch trình ở trên rồi nhấn “Lưu lịch trình”.</p></div> : <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{savedPlans.map((plan) => <article key={plan.id} className="rounded-xl border border-slate-200 p-4 transition hover:border-[#C4A35A]"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="break-words font-bold text-slate-900">{plan.title}</h3><p className="mt-1 text-xs text-slate-500">{plan.destination} · {plan.days} ngày · {plan.travelers} người</p></div><span className="shrink-0 rounded-lg bg-[#F0EDE5] p-2 text-[#9F7D35]"><MapPin className="h-4 w-4" /></span></div><p className="mt-3 text-xs text-slate-500">Khởi hành: {formatDate(plan.startDate)}</p><p className="mt-1 text-sm font-black text-slate-800">{formatCurrency(plan.budgetPerPerson)} <span className="text-xs font-normal text-slate-400">ngân sách/người</span></p><div className="mt-4 flex gap-2"><button type="button" onClick={() => loadPlan(plan)} className="flex-1 rounded-lg bg-[#0C1B2E] px-3 py-2 text-xs font-bold text-white hover:bg-[#142C45]">Mở lịch trình</button><button type="button" onClick={() => deletePlan(plan.id)} aria-label="Xóa lịch trình đã lưu" title="Xóa lịch trình" className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button></div></article>)}</div>}
      </section>

      <p className="text-center text-xs leading-5 text-slate-400 print:hidden">Lịch trình hiện lưu cục bộ trên trình duyệt, chưa đồng bộ giữa thiết bị hoặc tài khoản. Chi phí là ước tính minh họa, không phải báo giá trực tiếp.</p>
      <style>{'@media print { body { background: #fff !important; } header, footer, button, .planner-hero, .planner-form, .planner-actions, .planner-status, .saved-plans { display: none !important; } .itinerary-day { break-inside: avoid; box-shadow: none !important; } .itinerary-day input, .itinerary-day textarea { border: 0 !important; background: transparent !important; color: #111 !important; resize: none !important; } }'}</style>
    </div>
  );
};
