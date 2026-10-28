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
import { GuideServicesView } from './components/GuideServicesView';
import { CustomerSupportView } from './components/CustomerSupportView';
import { SalePage } from './components/SalePage';
import { JourneySteps, buildDefaultJourneySteps } from './components/JourneySteps';
import { MOCK_TOURS, HERO_IMAGE } from './data/mockTours';
import { getTourCatalog } from './lib/tourCatalog';
import { TourPackage, Booking } from './types';
import {
  ShieldCheck, Plane, Building, CheckCircle2,
  ArrowRight, Sparkles, BookOpen, HeartHandshake, Smartphone
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { bookings, activeBooking, setActiveBooking } = useBooking();

  const [currentTab, setCurrentTab] = useState<'tours' | 'sales' | 'digital-package' | 'guidebook' | 'timeline' | 'csat' | 'guide-services' | 'support' | 'about'>('tours');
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

  const [selectedTourForDetail, setSelectedTourForDetail] = useState<TourPackage | null>(null);
  const [selectedTourForBooking, setSelectedTourForBooking] = useState<TourPackage | null>(null);
  const [bookingDate, setBookingDate] = useState<string>(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  });
  const [bookingGuests, setBookingGuests] = useState<number>(2);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [guideInitialTour, setGuideInitialTour] = useState<TourPackage | undefined>(undefined);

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

  const journeySteps = buildDefaultJourneySteps(
    HERO_IMAGE,
    [MOCK_TOURS[0]?.image, MOCK_TOURS[1]?.image, MOCK_TOURS[2]?.image].filter(Boolean) as string[]
  );

  const handleStepAction = (stepId: number) => {
    if (stepId === 1) {
      document.getElementById('tour-collection')?.scrollIntoView({ behavior: 'smooth' });
    } else if (stepId === 2) {
      if (catalogTours[0]) handleStartBooking(catalogTours[0]);
    } else if (stepId === 3) {
      setCurrentTab('digital-package');
    } else if (stepId === 4) {
      setCurrentTab('guidebook');
    } else if (stepId === 5) {
      setCurrentTab('timeline');
    } else if (stepId === 6) {
      setCurrentTab('csat');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans text-[#1A2A3A]">
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      <main className="flex-1">
        {currentTab === 'tours' && (
          <div>
            <section className="relative overflow-hidden bg-[#FAF9F6] border-b border-[#E4E0D7]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#9F7D35] bg-[#F0EDE5] px-3 py-1.5 rounded-lg border border-[#EAE1CA]">
                      <Sparkles className="w-3.5 h-3.5 text-[#9F7D35]" />
                      <span>Trung Quốc · Nhật Bản · Hàn Quốc | VORA Travel Guide</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                      Tìm Kiếm & "Gom" Mọi Thứ Vào Một Chỗ
                    </h1>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                      VORA tập trung vào ba điểm đến: Trung Quốc, Nhật Bản và Hàn Quốc. Khách hàng có thể tham khảo tour, gửi yêu cầu hướng dẫn viên, xây dựng lịch trình riêng và tìm hướng dẫn chuẩn bị thủ tục trước chuyến đi. Mọi dịch vụ cần được xác nhận khả năng cung ứng trước khi đặt chính thức.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                        <Plane className="w-4 h-4 text-indigo-600 mb-1" />
                        <span className="font-bold text-slate-900 block">Tour trọn gói</span>
                        <span className="text-[11px] text-slate-500">Tham khảo lịch trình và dịch vụ đi kèm</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                        <Building className="w-4 h-4 text-indigo-600 mb-1" />
                        <span className="font-bold text-slate-900 block">Hướng dẫn viên</span>
                        <span className="text-[11px] text-slate-500">Gửi yêu cầu theo giờ hoặc theo ngày</span>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                        <span className="font-bold text-emerald-900 block">Lịch trình riêng</span>
                        <span className="text-[11px] text-emerald-700">Du lịch tự túc hoặc công tác ngắn hạn</span>
                      </div>
                      <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs">
                        <Smartphone className="w-4 h-4 text-sky-700 mb-1" />
                        <span className="font-bold text-sky-950 block">Hỗ trợ thủ tục</span>
                        <span className="text-[11px] text-sky-800">Thông tin nhập cảnh và đăng ký lưu trú</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href="#tour-collection"
                        className="px-6 py-3 bg-[#0C1B2E] hover:bg-[#142C45] text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center gap-2"
                      >
                        <span>Khám Phá Tour Trung · Nhật · Hàn</span>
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
                          Theo dõi booking · Trạng thái thanh toán · Hướng dẫn trước chuyến đi
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <JourneySteps steps={journeySteps} onStepAction={handleStepAction} />

            <section id="tour-collection" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Điểm Đến Nổi Bật 2026
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 mt-1">
                    Tour Trung Quốc, Nhật Bản và Hàn Quốc
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl text-xs font-medium">
                  {[
                    { id: 'all', label: 'Tất Cả' },
                    { id: 'Trung Quốc', label: 'Trung Quốc' },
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

              {catalogMessage && (
                <div className={`mb-4 rounded-xl border px-4 py-3 text-xs ${catalogSource === 'supabase' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`} role="status">
                  {catalogSource === 'supabase' ? 'Đang tải danh sách tour từ Supabase.' : catalogMessage}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTours.map((tour) => (
                  <TourCard
                    key={tour.id}
                    tour={tour}
                    onViewDetail={setSelectedTourForDetail}
                    onBookNow={handleStartBooking}
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {currentTab === 'sales' && (
          <SalePage tours={catalogTours} onBookNow={(tour) => handleStartBooking(tour)} />
        )}

        {currentTab === 'digital-package' && (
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
        )}

        {currentTab === 'guidebook' && <ImmigrationGuideView />}

        {currentTab === 'timeline' && (
          <SmartTravelTimeline
            bookings={bookings}
            activeBookingId={activeBooking?.id}
            onOpenGuide={() => setCurrentTab('guidebook')}
          />
        )}

        {currentTab === 'guide-services' && (
          <GuideServicesView bookings={bookings} activeBookingId={activeBooking?.id} />
        )}

        {currentTab === 'support' && <CustomerSupportView />}

        {currentTab === 'about' && (
          <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl font-black text-[#0C1B2E]">Về VORA</h1>
              <p className="mt-4 text-slate-600 leading-relaxed">
                VORA là nền tảng hỗ trợ lên kế hoạch du lịch quốc tế tập trung vào Trung Quốc, Nhật Bản và Hàn Quốc.
                Dự án mang tính học thuật, minh họa quy trình thương mại điện tử dịch vụ du lịch.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-3 text-left">
                <div className="rounded-2xl border border-[#E4E0D7] bg-white p-6">
                  <ShieldCheck className="mb-4 h-6 w-6 text-[#9F7D35]" />
                  <h2 className="font-bold text-[#0C1B2E]">Minh bạch thông tin</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Giá và điều kiện mang tính tham khảo, cần xác nhận trước khi giao dịch.</p>
                </div>
                <div className="rounded-2xl border border-[#E4E0D7] bg-white p-6">
                  <BookOpen className="mb-4 h-6 w-6 text-[#9F7D35]" />
                  <h2 className="font-bold text-[#0C1B2E]">Chuẩn bị chủ động</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Tham khảo cẩm nang và checklist trước chuyến đi.</p>
                </div>
                <div className="rounded-2xl border border-[#E4E0D7] bg-white p-6">
                  <HeartHandshake className="mb-4 h-6 w-6 text-[#9F7D35]" />
                  <h2 className="font-bold text-[#0C1B2E]">Hỗ trợ xuyên suốt</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Gửi yêu cầu và theo dõi thông tin chuyến đi tại một nơi.</p>
                </div>
              </div>
              <button onClick={() => setCurrentTab('tours')} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0C1B2E] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#142C45]">
                Khám phá tour <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {currentTab === 'csat' && (
          <div className="py-10 px-4 sm:px-6 lg:px-8">
            <CSATModal
              completedBookings={completedBookings.length > 0 ? completedBookings : bookings}
              onDone={() => setIsProfileOpen(true)}
            />
          </div>
        )}
      </main>

      <Footer onSelectTab={setCurrentTab as any} />

      <TourDetailModal
        tour={selectedTourForDetail}
        onClose={() => setSelectedTourForDetail(null)}
        onProceedToBooking={(t, date, guests) => handleStartBooking(t, date, guests)}
        onOpenGuide={(t) => handleOpenGuideFromTour(t)}
      />

      {selectedTourForBooking && (
        <BookingModal
          tour={selectedTourForBooking}
          departureDate={bookingDate}
          guestCount={bookingGuests}
          onClose={() => setSelectedTourForBooking(null)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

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
