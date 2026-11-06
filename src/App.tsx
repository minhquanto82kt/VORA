import React, { useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams,
  useLocation,
} from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider, useBooking } from './context/BookingContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TourCard } from './components/TourCard';
import { TourDetailPage } from './components/TourDetailPage';
import { BookingModal } from './components/BookingModal';
import { DigitalPackageView } from './components/DigitalPackageView';
import { ImmigrationGuideView } from './components/ImmigrationGuideView';
import { SmartTravelTimeline } from './components/SmartTravelTimeline';
import { CSATModal } from './components/CSATModal';
import { ProfileModal } from './components/ProfileModal';
import { ResetPasswordPage } from './components/ResetPasswordPage';
import { AdminDashboard } from './components/AdminDashboard';
import { GuideServicesView } from './components/GuideServicesView';
import { CustomerSupportView } from './components/CustomerSupportView';
import { SalePage } from './components/SalePage';
import { JourneySteps, buildDefaultJourneySteps } from './components/JourneySteps';
import { Toast, ToastMessage } from './components/Toast';
import { MOCK_TOURS, HERO_IMAGE } from './data/mockTours';
import { getTourCatalog } from './lib/tourCatalog';
import { TourPackage, Booking } from './types';
import {
  CheckCircle2, ArrowRight, Sparkles, BookOpen
} from 'lucide-react';

export type AppTab =
  | 'tours'
  | 'sales'
  | 'digital-package'
  | 'guidebook'
  | 'timeline'
  | 'csat'
  | 'guide-services'
  | 'support'
  | 'about';

const TAB_TO_PATH: Record<AppTab, string> = {
  tours: '/',
  sales: '/offers',
  'digital-package': '/my-trips',
  guidebook: '/guidebook',
  timeline: '/timeline',
  'guide-services': '/guides',
  support: '/support',
  about: '/about',
  csat: '/csat',
};

function pathToTab(pathname: string): AppTab {
  if (pathname.startsWith('/tours/')) return 'tours';
  if (pathname.startsWith('/offers')) return 'sales';
  if (pathname.startsWith('/my-trips')) return 'digital-package';
  if (pathname.startsWith('/guidebook')) return 'guidebook';
  if (pathname.startsWith('/timeline')) return 'timeline';
  if (pathname.startsWith('/guides')) return 'guide-services';
  if (pathname.startsWith('/support')) return 'support';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/csat')) return 'csat';
  return 'tours';
}

const MainAppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookings, activeBooking, setActiveBooking } = useBooking();
  const currentTab = pathToTab(location.pathname);

  const [selectedDestinationFilter, setSelectedDestinationFilter] = useState('all');
  const [guideRequestDestination, setGuideRequestDestination] = useState('Trung Quốc');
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

  const [selectedTourForBooking, setSelectedTourForBooking] = useState<TourPackage | null>(null);
  const [bookingDate, setBookingDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  });
  const [bookingGuests, setBookingGuests] = useState(2);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const selectTab = useCallback((tab: AppTab) => {
    navigate(TAB_TO_PATH[tab]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  const filteredTours = selectedDestinationFilter === 'all'
    ? catalogTours
    : catalogTours.filter(t => t.destination.toLowerCase() === selectedDestinationFilter.toLowerCase());

  const handleStartBooking = (tour: TourPackage, date?: string, guests?: number) => {
    setSelectedTourForBooking(tour);
    if (date) setBookingDate(date);
    if (guests) setBookingGuests(guests);
  };

  const handleOpenGuideFromTour = (_tour: TourPackage) => {
    selectTab('guidebook');
  };

  const handleRequestGuideFromTour = (tour: TourPackage) => {
    setGuideRequestDestination(tour.destination);
    selectTab('guide-services');
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    setSelectedTourForBooking(null);
    setActiveBooking(newBooking);
    setToast({
      id: newBooking.id,
      title: 'Đã gửi yêu cầu đặt tour thành công',
      description: `${newBooking.tourTitle} · Mã ${newBooking.pnrCode || newBooking.id.slice(0, 8).toUpperCase()}. Xem trong Chuyến đi của tôi.`,
    });
    navigate('/my-trips');
  };

  const handleViewTourDetail = (tour: TourPackage) => {
    navigate(`/tours/${tour.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completedBookings = bookings.filter(b => b.status === 'completed');
  const journeySteps = buildDefaultJourneySteps(
    HERO_IMAGE,
    [MOCK_TOURS[0]?.image, MOCK_TOURS[1]?.image, MOCK_TOURS[2]?.image].filter(Boolean) as string[]
  );

  const handleStepAction = (stepId: number) => {
    if (stepId === 1) document.getElementById('tour-collection')?.scrollIntoView({ behavior: 'smooth' });
    else if (stepId === 2 && catalogTours[0]) handleStartBooking(catalogTours[0]);
    else if (stepId === 3) selectTab('digital-package');
    else if (stepId === 4) selectTab('guidebook');
    else if (stepId === 5) selectTab('timeline');
    else if (stepId === 6) selectTab('csat');
  };

  const toursHome = (
    <div>
      <section className="relative overflow-hidden border-b border-[#E4E0D7] bg-[#FAF9F6]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D8C69B]/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#EAE1CA] bg-white/80 px-3.5 py-2 text-[11px] font-bold tracking-wide text-[#725A28] shadow-sm sm:text-xs">
              <Sparkles className="h-4 w-4 shrink-0 text-[#9F7D35]" aria-hidden="true" />
              <span>TRUNG QUỐC <span className="mx-1 text-[#C4A35A]">·</span> NHẬT BẢN <span className="mx-1 text-[#C4A35A]">·</span> HÀN QUỐC</span>
            </div>

            <div className="space-y-4">
              <h1 className="max-w-2xl text-[2.35rem] font-black leading-[1.08] tracking-tight text-[#0C1B2E] sm:text-5xl lg:text-[3.6rem]">
                Tự tin khám phá.
                <span className="mt-1 block text-[#9F7D35]">Chủ động từng chặng.</span>
              </h1>
              <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                Khám phá lịch trình tham khảo, chuẩn bị thủ tục và gửi yêu cầu hỗ trợ — tập trung những bước cần thiết trước chuyến đi ở một nơi.
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
              <a
                href="#tour-collection"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#0C1B2E]/10 transition-all hover:-translate-y-0.5 hover:bg-[#142C45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A35A] focus-visible:ring-offset-2"
              >
                Khám phá hành trình <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => selectTab('guidebook')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#D8D3C8] bg-white px-5 py-3 text-sm font-semibold text-[#0C1B2E] transition-colors hover:border-[#C4A35A] hover:bg-[#F4F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A35A] focus-visible:ring-offset-2"
              >
                <BookOpen className="h-4 w-4 text-[#9F7D35]" aria-hidden="true" /> Cẩm nang trước chuyến đi
              </button>
            </div>

            <div className="grid max-w-xl grid-cols-3 gap-2 border-t border-[#E4E0D7] pt-5 sm:gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0C1B2E] sm:text-sm">Lịch trình</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Gợi ý theo điểm đến</p>
              </div>
              <div className="min-w-0 border-x border-[#E4E0D7] px-3 sm:px-4">
                <p className="text-xs font-bold text-[#0C1B2E] sm:text-sm">Cẩm nang</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Kiểm tra thủ tục</p>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0C1B2E] sm:text-sm">Hỗ trợ</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">Gửi yêu cầu trực tuyến</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-2xl overflow-hidden rounded-[1.75rem] border border-white bg-slate-200 shadow-2xl shadow-[#0C1B2E]/15">
              <div className="aspect-[5/4] sm:aspect-[16/11]">
                <img
                  src={HERO_IMAGE}
                  alt="Phong cảnh núi non gợi cảm hứng cho chuyến du lịch"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#081421]/90 via-[#081421]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D8BD82]" aria-hidden="true" />
                  Chuẩn bị trước — trải nghiệm chủ động
                </div>
                <p className="max-w-lg text-xl font-bold leading-snug text-white sm:text-2xl">
                  Một hành trình tốt bắt đầu từ những thông tin rõ ràng.
                </p>
                <p className="mt-2 max-w-lg text-xs leading-6 text-white/75 sm:text-sm">
                  Thông tin và ngân sách trên website mang tính tham khảo; hãy xác minh với nguồn chính thức và nhà cung cấp trước khi khởi hành.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JourneySteps steps={journeySteps} onStepAction={handleStepAction} />

      <section id="tour-collection" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-7 flex flex-col items-start justify-between gap-5 border-b border-[#E4E0D7] pb-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9F7D35]">Chọn điểm đến của bạn</span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0C1B2E] sm:text-3xl">Hành trình đáng khám phá</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">Lịch trình tự túc gợi ý theo từng điểm đến, giúp bạn lên kế hoạch và dự trù ngân sách dễ dàng hơn.</p>
          </div>
          <div aria-label="Lọc hành trình theo điểm đến" className="flex w-full gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 text-xs font-semibold shadow-sm sm:w-auto">
            {[{ id: 'all', label: 'Tất cả' }, { id: 'Trung Quốc', label: 'Trung Quốc' }, { id: 'Nhật Bản', label: 'Nhật Bản' }, { id: 'Hàn Quốc', label: 'Hàn Quốc' }].map((f) => (
              <button key={f.id} type="button" aria-pressed={selectedDestinationFilter === f.id} onClick={() => setSelectedDestinationFilter(f.id)} className={`min-h-9 shrink-0 rounded-lg px-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A35A] ${selectedDestinationFilter === f.id ? 'bg-[#0C1B2E] text-white shadow-sm' : 'text-slate-600 hover:bg-[#FAF9F6] hover:text-[#0C1B2E]'}`}>{f.label}</button>
            ))}
          </div>
        </div>
        {catalogMessage && (
          <div className={`mb-4 rounded-xl border px-4 py-3 text-xs ${catalogSource === 'supabase' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`} role="status">
            {catalogSource === 'supabase' ? 'Đang tải danh sách tour từ Supabase.' : catalogMessage}
          </div>
        )}
        <div className="space-y-12">
          {(selectedDestinationFilter === 'all'
            ? ['Trung Quốc', 'Nhật Bản', 'Hàn Quốc']
            : [selectedDestinationFilter]
          ).map((country) => {
            const countryTours = filteredTours.filter((tour) => tour.destination === country);
            if (countryTours.length === 0) return null;
            return (
              <section key={country} aria-labelledby={`country-${country.replace(/\s+/g, '-')}`}>
                <div className="flex items-center justify-between gap-3 mb-5 border-b border-[#E4E0D7] pb-3">
                  <div>
                    <h3 id={`country-${country.replace(/\s+/g, '-')}`} className="text-xl font-black text-[#0C1B2E]">{country}</h3>
                    <p className="mt-1 text-xs text-slate-500">Tour tự túc · Lịch trình tham khảo</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#F0EDE5] px-3 py-1.5 text-xs font-bold text-[#725A28]">{countryTours.length} tour</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {countryTours.map((tour) => (
                    <TourCard key={tour.id} tour={tour} onViewDetail={handleViewTourDetail} onBookNow={handleStartBooking} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </div>
  );

  if (location.pathname.startsWith('/admin')) return <AdminDashboard />;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans text-[#1A2A3A]">
      <Header currentTab={currentTab} onSelectTab={selectTab} onOpenProfile={() => setIsProfileOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={toursHome} />
          <Route path="/tours/:tourId" element={
            <TourDetailRoute
              tours={catalogTours}
              onClose={() => {
                navigate('/');
                requestAnimationFrame(() => document.getElementById('tour-collection')?.scrollIntoView({ behavior: 'smooth' }));
              }}
              onProceedToBooking={handleStartBooking}
              onOpenGuide={handleOpenGuideFromTour}
              onRequestGuide={handleRequestGuideFromTour}
            />
          } />
          <Route path="/offers" element={<SalePage tours={catalogTours} onBookNow={handleStartBooking} onViewDetail={handleViewTourDetail} />} />
          <Route path="/my-trips" element={
            <DigitalPackageView
              bookings={bookings}
              activeBookingId={activeBooking?.id}
              onSelectBooking={(b) => setActiveBooking(b)}
              onOpenGuideBook={(_tour) => selectTab('guidebook')}
              onGoToTimeline={(_booking) => selectTab('timeline')}
            />
          } />
          <Route path="/guidebook" element={<ImmigrationGuideView />} />
          <Route path="/timeline" element={
            <SmartTravelTimeline bookings={bookings} activeBookingId={activeBooking?.id} onOpenGuide={() => selectTab('guidebook')} />
          } />
          <Route path="/guides" element={<GuideServicesView bookings={bookings} activeBookingId={activeBooking?.id} initialDestination={guideRequestDestination} />} />
          <Route path="/support" element={<CustomerSupportView />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/about" element={
            <section className="py-16 max-w-4xl mx-auto px-4 text-center">
              <h1 className="text-3xl font-black text-[#0C1B2E]">Về VORA</h1>
              <p className="mt-4 text-slate-600">Nền tảng hỗ trợ lên kế hoạch du lịch Trung · Nhật · Hàn.</p>
              <button type="button" onClick={() => selectTab('tours')} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0C1B2E] px-5 py-3 text-sm font-bold text-white">Khám phá tour <ArrowRight className="h-4 w-4" /></button>
            </section>
          } />
          <Route path="/csat" element={
            <div className="py-10 px-4">
              <CSATModal completedBookings={completedBookings.length > 0 ? completedBookings : bookings} onDone={() => setIsProfileOpen(true)} />
            </div>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer onSelectTab={selectTab as any} />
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
        onViewBooking={(b) => { setActiveBooking(b); navigate('/my-trips'); }}
      />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};

const TourDetailRoute: React.FC<{
  tours: TourPackage[];
  onClose: () => void;
  onProceedToBooking: (tour: TourPackage, date: string, guests: number) => void;
  onOpenGuide: (tour: TourPackage) => void;
  onRequestGuide: () => void;
}> = ({ tours, onClose, onProceedToBooking, onOpenGuide, onRequestGuide }) => {
  const { tourId } = useParams<{ tourId: string }>();
  const tour = tours.find((t) => t.id === tourId || t.slug === tourId) || null;
  if (!tour) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="text-xl font-black text-slate-900">Không tìm thấy tour</h1>
        <p className="mt-2 text-sm text-slate-600">Tour có thể đã bị gỡ hoặc link không còn hiệu lực.</p>
        <button type="button" onClick={onClose} className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-bold text-white">Về danh sách tour</button>
      </div>
    );
  }
  return (
    <TourDetailPage tour={tour} onClose={onClose} onProceedToBooking={onProceedToBooking} onOpenGuide={onOpenGuide} onRequestGuide={() => onRequestGuide()} />
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BookingProvider>
          <MainAppContent />
        </BookingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
