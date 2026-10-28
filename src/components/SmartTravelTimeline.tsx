import React, { useState, useEffect } from 'react';
import {
  Plane, Clock, MapPin, PhoneCall, CheckCircle2, AlertCircle,
  Car, UserCheck, ShieldCheck, MessageCircle, ExternalLink, Search
} from 'lucide-react';
import { Booking } from '../types';
import { MOCK_TOURS } from '../data/mockTours';

interface SmartTravelTimelineProps {
  bookings: Booking[];
  activeBookingId?: string;
  onOpenGuide: () => void;
}

export const SmartTravelTimeline: React.FC<SmartTravelTimelineProps> = ({
  bookings,
  activeBookingId,
  onOpenGuide
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [selectedSearchBookingId, setSelectedSearchBookingId] = useState('');
  const normalizedSearchCode = searchCode.trim().toLowerCase();
  const matchingBookings = normalizedSearchCode
    ? bookings.filter((booking) =>
        booking.id.toLowerCase().includes(normalizedSearchCode) ||
        booking.pnrCode.toLowerCase().includes(normalizedSearchCode)
      )
    : [];
  const currentBooking = normalizedSearchCode
    ? bookings.find((booking) =>
        booking.id === selectedSearchBookingId &&
        matchingBookings.some((match) => match.id === booking.id)
      ) || (matchingBookings.length === 1 ? matchingBookings[0] : null)
    : bookings.find(b => b.id === activeBookingId) || bookings[0];
  const tour = MOCK_TOURS.find(t => t.id === currentBooking?.tourId || t.slug === currentBooking?.tourId) || MOCK_TOURS.find(t => t.destination === currentBooking?.destination) || MOCK_TOURS[0];

  const searchPanel = (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3" aria-label="Tra cứu lịch trình">
      <label htmlFor="itinerary-code-search" className="block text-sm font-bold text-slate-900">
        Tra cứu lịch trình theo mã
      </label>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSelectedSearchBookingId('');
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            id="itinerary-code-search"
            type="search"
            value={searchCode}
            onChange={(event) => {
              setSearchCode(event.target.value);
              setSelectedSearchBookingId('');
            }}
            placeholder="Nhập mã lịch trình (bắt buộc)..."
            autoComplete="off"
            required
            aria-required="true"
            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#142C45] focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Tra cứu
        </button>
      </form>
      {normalizedSearchCode && (
        matchingBookings.length > 1 ? (
          <div className="space-y-2" role="list" aria-label="Kết quả tra cứu">
            <p className="text-xs text-slate-500">Tìm thấy {matchingBookings.length} lịch trình. Chọn mã cần xem:</p>
            {matchingBookings.map((booking) => (
              <button
                key={booking.id}
                type="button"
                onClick={() => setSelectedSearchBookingId(booking.id)}
                className={`flex w-full flex-col gap-1 rounded-xl border px-3 py-3 text-left transition sm:flex-row sm:items-center sm:justify-between ${selectedSearchBookingId === booking.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}`}
              >
                <span className="font-mono text-xs font-bold text-indigo-700">{booking.id}</span>
                <span className="text-xs text-slate-600">{booking.tourTitle} · {booking.departureDate}</span>
              </button>
            ))}
          </div>
        ) : matchingBookings.length === 0 ? (
          <p className="text-sm text-amber-700" role="status">Không tìm thấy lịch trình có mã “{searchCode.trim()}”. Hãy kiểm tra lại mã và thử lại.</p>
        ) : (
          <p className="text-xs text-emerald-700" role="status">Đã tìm thấy lịch trình {matchingBookings[0].id}.</p>
        )
      )}
    </section>
  );

  // Checklist state for reminders
  const checklistKey = `vora-checklist-${currentBooking?.id || 'no-booking'}`;
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(checklistKey);
      setCompletedSteps(saved ? JSON.parse(saved) as Record<string, boolean> : {});
    } catch {
      setCompletedSteps({});
    }
  }, [checklistKey]);

  useEffect(() => {
    if (!currentBooking) return;
    try {
      window.localStorage.setItem(checklistKey, JSON.stringify(completedSteps));
    } catch {
      // Keep checklist usable in private browsing/storage-restricted contexts.
    }
  }, [checklistKey, completedSteps, currentBooking]);

  // Countdown state
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 3,
    hours: 14,
    minutes: 42,
    seconds: 15
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!currentBooking) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        {searchPanel}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center">
          <h3 className="text-lg font-bold text-slate-800">
            {normalizedSearchCode ? (matchingBookings.length > 1 ? 'Chọn lịch trình từ kết quả tra cứu' : 'Không có kết quả phù hợp') : 'Chưa có chuyến đi nào sắp khởi hành'}
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            {normalizedSearchCode
              ? (matchingBookings.length > 1 ? 'Chọn một mã trong danh sách để mở chi tiết lịch trình.' : 'Hãy kiểm tra mã lịch trình hoặc đăng nhập đúng tài khoản đã đặt tour.')
              : 'Nhập mã lịch trình ở phía trên để tra cứu chuyến đi đã đặt.'}
          </p>
        </div>
      </div>
    );
  }

  const toggleStep = (key: string) => {
    setCompletedSteps(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const checklistItems = [
    { id: 'passport-check', label: 'Kiểm tra hộ chiếu còn hiệu lực và điều kiện nhập cảnh theo quốc tịch', timing: 'Trước khi đặt dịch vụ' },
    { id: 'visa-check', label: 'Xác minh visa/giấy phép nhập cảnh trên nguồn chính thức', timing: 'Ngay sau khi chọn điểm đến' },
    { id: 'flight-confirm', label: 'Xác nhận vé máy bay, sân bay, terminal và hành lý', timing: 'Sau khi tự đặt vé' },
    { id: 'stay-confirm', label: 'Lưu địa chỉ nơi lưu trú bằng ngôn ngữ địa phương', timing: 'Trước chuyến đi' },
    { id: 'arrival-route', label: 'Lập tuyến từ sân bay/ga đến nơi lưu trú và kiểm tra chuyến cuối', timing: 'Trước chuyến đi' },
    { id: 'internet-payment', label: 'Chuẩn bị internet, bản đồ ngoại tuyến và phương thức thanh toán', timing: 'Trước chuyến đi' },
    { id: 'immigration-done', label: 'Hoàn tất khai báo điện tử nếu điểm đến yêu cầu', timing: 'Theo hạn chót chính thức' },
    { id: 'online-checkin', label: 'Check-in online nếu hãng bay hỗ trợ', timing: 'Theo giờ mở check-in của hãng' },
    { id: 'luggage-pack', label: 'Kiểm tra hành lý, pin dự phòng, thuốc và vật dụng bị hạn chế', timing: 'Tối trước ngày đi' },
    { id: 'emergency-info', label: 'Lưu bảo hiểm, số khẩn cấp và bản sao xác nhận đặt chỗ', timing: 'Trước khi rời nhà' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-sky-600">
            <Plane className="w-4 h-4" />
            <span>Xách Balo Lên & Đi</span>
            <span aria-hidden="true">·</span>
            <span>Trải Nghiệm Mượt Mà Không Bỡ Ngỡ</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 mt-1">
            Hành Trình Khởi Hành: {currentBooking.destination}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Lịch bay: <strong className="text-slate-800">{currentBooking.departureDate}</strong> · Mã chuyến đi VORA:{' '}
            <strong className="text-slate-800 font-mono">{currentBooking.pnrCode}</strong>
          </p>
        </div>
      </div>

      {searchPanel}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#9F7D35]">Checklist cá nhân</p>
            <h2 className="mt-1 text-lg font-black text-slate-900">Chuẩn bị cho chuyến đi {currentBooking.destination}</h2>
            <p className="mt-1 text-sm text-slate-600">Tiến độ được lưu trên trình duyệt này theo mã chuyến đi. Đăng nhập trên thiết bị khác sẽ không tự đồng bộ checklist.</p>
          </div>
          <span className="text-sm font-bold text-slate-700">{checklistItems.filter(item => completedSteps[item.id]).length}/{checklistItems.length} việc đã xong</span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{width: `${checklistItems.filter(item => completedSteps[item.id]).length / checklistItems.length * 100}%`}} /></div>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          {checklistItems.map(item => <label key={item.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
            <input type="checkbox" checked={!!completedSteps[item.id]} onChange={() => toggleStep(item.id)} className="mt-1 h-4 w-4 accent-emerald-600" />
            <span><span className={`block text-sm font-semibold ${completedSteps[item.id] ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{item.label}</span><span className="mt-1 block text-xs text-slate-500">{item.timing}</span></span>
          </label>)}
        </div>
      </section>

      {/* Countdown Card (Single-elevation, Tabular figures) */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
              Bộ đếm minh họa (chưa đồng bộ giờ bay)
            </span>
            <h3 className="text-xl font-bold">Thời gian mẫu trước khởi hành:</h3>
            <p className="text-xs text-slate-300">
              Đây chưa phải đồng hồ tính theo giờ bay thực tế và VORA chưa gửi SMS/Zalo tự động.
            </p>
          </div>

          {/* Time digits */}
          <div className="flex items-center gap-3">
            {[
              { val: timeLeft.days, label: 'Ngày' },
              { val: timeLeft.hours, label: 'Giờ' },
              { val: timeLeft.minutes, label: 'Phút' },
              { val: timeLeft.seconds, label: 'Giây' }
            ].map((unit, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl sm:text-3xl font-black font-mono tabular-nums text-white shadow-inner">
                  {String(unit.val).padStart(2, '0')}
                </div>
                <span className="text-[11px] font-medium text-slate-300 mt-1.5">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid: 1. Smart Timeline Reminders + 2. Meet & Greet Airport Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Col 1: Smart Timeline Reminders */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              <span>Timeline Nhắc Nhở Tự Động</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">Nhắc việc tham khảo</span>
          </div>

          <div className="space-y-4">
            {/* T-72h */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 font-mono text-[10px] font-bold">
                    T - 72 Giờ
                  </span>
                  <span className="font-bold text-xs text-slate-900">Tự khai báo nhập cảnh điện tử</span>
                </div>
                <button
                  onClick={() => toggleStep('immigration-done')}
                  className={`text-xs flex items-center gap-1 font-semibold ${
                    completedSteps['immigration-done'] ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{completedSteps['immigration-done'] ? 'Đã khai báo' : 'Chưa khai'}</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-600">
                Truy cập cổng chính thức để điền {tour.immigrationGuide.systemName} theo cẩm nang VORA.
              </p>
              <button
                onClick={onOpenGuide}
                className="text-[11px] font-bold text-indigo-600 hover:underline flex items-center gap-1"
              >
                <span>Mở cẩm nang nhập cảnh</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>

            {/* T-24h */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-700 font-mono text-[10px] font-bold">
                    T - 24 Giờ
                  </span>
                  <span className="font-bold text-xs text-slate-900">Check-in online chuyến bay {tour.flight.airline}</span>
                </div>
                <button
                  onClick={() => toggleStep('online-checkin')}
                  className={`text-xs flex items-center gap-1 font-semibold ${
                    completedSteps['online-checkin'] ? 'text-emerald-600' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{completedSteps['online-checkin'] ? 'Đã check-in' : 'Chưa làm'}</span>
                </button>
              </div>
              <p className="text-[11px] text-slate-600">
                Dùng mã đặt chỗ của hãng bay sau khi vé đã được phát hành. Mã chuyến đi VORA không thay thế PNR của hãng.
              </p>
            </div>

            {/* T-3h */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-700 font-mono text-[10px] font-bold">
                    T - 3 Giờ
                  </span>
                  <span className="font-bold text-xs text-slate-900">Có mặt tại ga quốc tế sân bay Việt Nam</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-600">
                Kiểm tra hạn mức hành lý trên vé thực tế và chuẩn bị giấy tờ theo yêu cầu chính thức của hãng bay/điểm đến.
              </p>
            </div>
          </div>
        </div>

        {/* Col 2: Airport Meet & Greet (Thẻ Đón Tại Sân Bay Nước Ngoài) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Car className="w-4 h-4 text-emerald-600" />
              <span>Tự tổ chức di chuyển từ sân bay</span>
            </h3>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Kiểm tra tuyến trước ngày đi
            </span>
          </div>

          {/* Realistic Physical Pickup Sign Mockup */}
          <div className="p-6 rounded-2xl bg-amber-50/60 border-2 border-dashed border-amber-300 text-center space-y-2">
            <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wider">
              Minh họa điểm đón (chưa phải dịch vụ đã đặt):
            </span>
            <div className="p-4 rounded-xl bg-white shadow-xs border border-amber-200">
              <div className="text-xs font-bold text-indigo-700 tracking-widest">★ VORA TRAVEL ★</div>
              <div className="text-base font-black text-slate-900 mt-1 uppercase">
                {currentBooking.driverInfo.pickupSign}
              </div>
              <div className="text-[11px] text-slate-500 mt-1 font-mono">
                Xe: {currentBooking.driverInfo.licensePlate} · Chuyến bay {currentBooking.pnrCode}
              </div>
            </div>
          </div>

          {/* Driver & Guide Contact details */}
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">Vị trí điểm hẹn tại sân bay đến:</strong>
                <p className="text-slate-600 mt-0.5">{tour.transfer.pickupAirport}</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <div className="font-bold text-slate-900">{currentBooking.guideInfo.name} (HDV Bản Địa)</div>
                <div className="text-slate-500 text-[11px]">Chỉ liên hệ khi thông tin HDV/xe đã được xác nhận trong booking.</div>
              </div>
              <a
                href={`tel:${currentBooking.guideInfo.phone}`}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-xs flex items-center gap-1"
              >
                <PhoneCall className="w-3 h-3" />
                <span>Gọi HDV</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
