import React, { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BookingProvider, useBooking } from './context/BookingContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TourCard } from './components/TourCard';
import { TourDetailModal } from './components/TourDetailModal';
import { BookingModal } from './components/BookingModal';
import { DigitalPackageView } from './components/DigitalPackageView';
import { ImmigrationGuideView } from './components/ImmigrationGuideView';
import { SmartTravelTimeline } from './components/SmartTravelTimeline';
import { CSATModal } from './components/CSATModal';
import { ProfileModal } from './components/ProfileModal';
import { MOCK_TOURS, HERO_IMAGE } from './data/mockTours';
import { getTourCatalog } from './lib/tourCatalog';
import { TourPackage, Booking } from './types';
import {
  ShieldCheck, Plane, Building, Car, UserCheck, CheckCircle2,
  ArrowRight, Search, Sparkles, BookOpen, Clock, HeartHandshake
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { user } = useAuth();
  const { bookings, activeBooking, setActiveBooking } = useBooking();

  const [currentTab, setCurrentTab] = useState<'tours' | 'digital-package' | 'guidebook' | 'timeline' | 'csat'>('tours');
  const [selectedDestinationFilter, setSelectedDestinationFilter] = useState<string>('all');
  const [catalogTours, setCatalogTours] = useState<TourPackage[]>(MOCK_TOURS);
  const [catalogSource, setCatalogSource] = useState<'supabase' | 'fallback'>('fallback');
  const [catalogMessage, setCatalogMessage] = useState<string | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    getTourCatalog().then((result) => {
      if (cancelled) return;
      setCatalogTours(result.tours);
      setCatalogSource(result.source);
      setCatalogMessage(result.message);
    });
    return () => { cancelled = true; };
  }, []);
  
  // Modals state
  const [selectedTourForDetail, setSelectedTourForDetail] = useState<TourPackage | null>(null);
  const [selectedTourForBooking, setSelectedTourForBooking] = useState<TourPackage | null>(null);
  const [bookingDate, setBookingDate] = useState<string>('2026-11-15');
  const [bookingGuests, setBookingGuests] = useState<number>(2);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [guideInitialTour, setGuideInitialTour] = useState<TourPackage | undefined>(undefined);

  // Filtered tours
  const filteredTours = selectedDestinationFilter === 'all'
    ? catalogTours
    : catalogTours.filter(t => t.destination.toLowerCase() === selectedDestinationFilter.toLowerCase());

  const handleStartBooking = (tour: TourPackage, date?: string, guests?: number) => {
    setSelectedTourForDetail(null);
    setSelectedTourForBooking(tour);
    if (date) setBookingDate(date);
    if (guests) setBookingGuests(guests);
  };

  const handleOpenGuideFromTour = (tour: TourPackage) => {
    setSelectedTourForDetail(null);
    setGuideInitialTour(tour);
    setCurrentTab('guidebook');
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    setSelectedTourForBooking(null);
    setActiveBooking(newBooking);
    setCurrentTab('digital-package');
  };

  const completedBookings = bookings.filter(b => b.status === 'completed');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Bar Header adhering to 3-zone contract */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {/* VIEW 1: TOURS CATALOG & 6-STEP SHOWCASE */}
        {currentTab === 'tours' && (
          <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-white border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left Column: Value Proposition & Anti-slop Typography */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Nền Tảng Du Lịch Quốc Tế Tự Túc Trọn Gói VORA</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                      Tìm Kiếm & "Gom" Mọi Thứ Vào Một Chỗ
                    </h1>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                      Bạn không cần phải mở hàng chục tab trình duyệt để săn vé máy bay hãng này, chọn khách sạn hãng kia, rồi loay hoay tìm xe đón hay người hướng dẫn. Mọi cấu phần gồm <strong>Vé máy bay</strong>, <strong>Khách sạn trung tâm</strong>, <strong>Xe riêng</strong>, <strong>HDV bản địa</strong> và <strong>Lịch trình chi tiết</strong> đã được VORA tích hợp sẵn gọn gàng.
                    </p>

                    {/* 4 Feature Highlights */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                        <Plane className="w-4 h-4 text-indigo-600 mb-1" />
                        <span className="font-bold text-slate-900 block">Vé Bay Khứ Hồi</span>
                        <span className="text-[11px] text-slate-500">Thông tin vé sau khi xác nhận</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                        <Building className="w-4 h-4 text-indigo-600 mb-1" />
                        <span className="font-bold text-slate-900 block">Khách Sạn 4-5★</span>
                        <span className="text-[11px] text-slate-500">Gần MRT · Buffet sáng</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                        <Car className="w-4 h-4 text-indigo-600 mb-1" />
                        <span className="font-bold text-slate-900 block">Xe Đón Tiễn Riêng</span>
                        <span className="text-[11px] text-slate-500">Cầm biển đón tận cổng</span>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                        <span className="font-bold text-emerald-900 block">Tặng Cẩm Nang Số</span>
                        <span className="text-[11px] text-emerald-700">Tự khai nhập cảnh 100%</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href="#tour-collection"
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-2"
                      >
                        <span>Khám Phá Các Gói Tour Quốc Tế</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <button
                        onClick={() => setCurrentTab('guidebook')}
                        className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-2"
                      >
                        <BookOpen className="w-4 h-4 text-emerald-600" />
                        <span>Xem Cẩm Nang Tự Khai Báo</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Hero Visual Asset */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[16/10] bg-slate-100 border border-slate-200">
                      <img
                        src={HERO_IMAGE}
                        alt="VORA du lịch quốc tế tự túc"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Hồ Sơ Du Lịch Số Tích Hợp Sẵn</span>
                        </div>
                        <p className="text-xs text-slate-200 mt-0.5">
                          E-Voucher QR Code · Thông tin tài xế đón · Zalo kết nối HDV bản địa
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6-Step Workflow Roadmap: Trực Quan 6 Bước */}
            <section className="bg-slate-100/70 border-b border-slate-200 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                    Trải Nghiệm Trọn Vẹn Cùng VORA
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    Quy Trình 6 Bước Đưa Bạn Ra Thế Giới
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      step: '01',
                      title: 'Tìm Kiếm & "Gom" Mọi Thứ',
                      desc: 'Vé bay, khách sạn, xe riêng, HDV và lịch trình hiển thị trên 1 màn hình duy nhất.',
                      action: () => {
                        const el = document.getElementById('tour-collection');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      },
                      actionLabel: 'Chọn tour ngay'
                    },
                    {
                      step: '02',
                      title: 'Gửi yêu cầu đặt tour',
                      desc: 'Chọn ngày khởi hành, nhập thông tin liên hệ và gửi yêu cầu. VORA kiểm tra dịch vụ rồi liên hệ xác nhận.',
                      action: () => { if (catalogTours[0]) handleStartBooking(catalogTours[0]); },
                      actionLabel: 'Thử đặt vé'
                    },
                    {
                      step: '03',
                      title: 'Nhận Hồ Sơ Du Lịch Số',
                      desc: 'Sau khi nhà cung cấp xác nhận, hồ sơ chuyến đi và chứng từ liên quan mới được cập nhật.',
                      action: () => setCurrentTab('digital-package'),
                      actionLabel: 'Xem Hồ sơ số'
                    },
                    {
                      step: '04',
                      title: 'Chủ Động Tự Khai Báo Thủ Tục',
                      desc: 'Bảo mật 100% dữ liệu hộ chiếu với cẩm nang dịch chuẩn SGAC, Visit Japan Web, K-ETA.',
                      action: () => setCurrentTab('guidebook'),
                      actionLabel: 'Mở cẩm nang'
                    },
                    {
                      step: '05',
                      title: 'Xách Balo Lên & Đón Tại Sân Bay',
                      desc: 'Hệ thống tự động đếm ngược, nhắc check-in T-24h và chuẩn bị biển đón tại sân bay đến.',
                      action: () => setCurrentTab('timeline'),
                      actionLabel: 'Xem đếm ngược'
                    },
                    {
                      step: '06',
                      title: 'Khép Lại Chuyến Đi & Nhận Quà',
                      desc: 'Hỏi thăm và đánh giá độ hài lòng CSAT, tặng voucher 500K cho hành trình tiếp theo.',
                      action: () => setCurrentTab('csat'),
                      actionLabel: 'Đánh giá CSAT'
                    }
                  ].map((s) => (
                    <div
                      key={s.step}
                      className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all"
                    >
                      <div>
                        <div className="text-xl font-black text-indigo-600 font-mono mb-2">{s.step}</div>
                        <h3 className="text-sm font-bold text-slate-900 mb-1">{s.title}</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                      </div>
                      <div className="pt-4 mt-3 border-t border-slate-100">
                        <button
                          onClick={s.action}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
                        >
                          <span>{s.actionLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Product Collection Grid */}
            <section id="tour-collection" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Điểm Đến Nổi Bật 2026
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    Các Tour Du Lịch Quốc Tế Tự Túc Đã "Gom" Trọn Gói
                  </h2>
                </div>

                {/* Destination Filter Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-medium">
                  {[
                    { id: 'all', label: 'Tất Cả' },
                    { id: 'Singapore', label: 'Singapore' },
                    { id: 'Hàn Quốc', label: 'Hàn Quốc' },
                    { id: 'Nhật Bản', label: 'Nhật Bản' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedDestinationFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                        selectedDestinationFilter === f.id
                          ? 'bg-white text-indigo-700 font-bold shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Card Grid */}
              {catalogMessage && (
                <div className={`mb-4 rounded-xl border px-4 py-3 text-xs ${catalogSource === 'supabase' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`} role="status">
                  {catalogSource === 'supabase' ? 'Đang tải danh sách tour từ Supabase.' : catalogMessage}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredTours.map((tour) => (
                  <TourCard
                    key={tour.id}
                    tour={tour}
                    onViewDetail={(t) => setSelectedTourForDetail(t)}
                    onBookNow={(t) => handleStartBooking(t)}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: DIGITAL TOUR PACKAGE (Step 3) */}
        {currentTab === 'digital-package' && (
          <div className="py-10 px-4 sm:px-6 lg:px-8">
            <DigitalPackageView
              bookings={bookings}
              activeBookingId={activeBooking?.id}
              onSelectBooking={(b) => setActiveBooking(b)}
              onOpenGuideBook={(t) => {
                setGuideInitialTour(t);
                setCurrentTab('guidebook');
              }}
              onGoToTimeline={() => setCurrentTab('timeline')}
            />
          </div>
        )}

        {/* VIEW 3: IMMIGRATION GUIDEBOOK & LIVE CSKH (Step 4) */}
        {currentTab === 'guidebook' && (
          <div className="py-10 px-4 sm:px-6 lg:px-8">
            <ImmigrationGuideView initialTour={guideInitialTour} />
          </div>
        )}

        {/* VIEW 4: SMART TIMELINE & AIRPORT PICKUP (Step 5) */}
        {currentTab === 'timeline' && (
          <div className="py-10 px-4 sm:px-6 lg:px-8">
            <SmartTravelTimeline
              bookings={bookings}
              activeBookingId={activeBooking?.id}
              onOpenGuide={() => setCurrentTab('guidebook')}
            />
          </div>
        )}

        {/* VIEW 5: CSAT REVIEWS & REWARD VOUCHER (Step 6) */}
        {currentTab === 'csat' && (
          <div className="py-10 px-4 sm:px-6 lg:px-8">
            <CSATModal
              completedBookings={completedBookings.length > 0 ? completedBookings : bookings}
              onDone={() => setIsProfileOpen(true)}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onSelectTab={setCurrentTab} />

      {/* Step 1 Modal: Tour Detail All-In-One */}
      <TourDetailModal
        tour={selectedTourForDetail}
        onClose={() => setSelectedTourForDetail(null)}
        onProceedToBooking={(t, date, guests) => handleStartBooking(t, date, guests)}
        onOpenGuide={(t) => handleOpenGuideFromTour(t)}
      />

      {/* Step 2 Modal: Instant Booking & Passport Form & Payment */}
      {selectedTourForBooking && (
        <BookingModal
          tour={selectedTourForBooking}
          departureDate={bookingDate}
          guestCount={bookingGuests}
          onClose={() => setSelectedTourForBooking(null)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

      {/* Profile & Account Registration Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onViewBooking={(b) => {
          setActiveBooking(b);
          setCurrentTab('digital-package');
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <MainAppContent />
      </BookingProvider>
    </AuthProvider>
  );
}
