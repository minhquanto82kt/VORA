import React, { useState } from 'react';
import {
  ArrowLeft, Plane, Building, Car, UserCheck, Calendar, ShieldCheck, CheckCircle2,
  Clock, MapPin, Coffee, PhoneCall, ArrowRight, ExternalLink
} from 'lucide-react';
import { TourPackage } from '../types';
import { TourImageSlider, tourGallery } from './TourImageSlider';
import { TourTravelGuide } from './TourTravelGuide';

interface TourDetailModalProps {
  tour: TourPackage | null;
  onClose: () => void;
  onProceedToBooking: (tour: TourPackage, selectedDate: string, guests: number) => void;
  onOpenGuide: (tour: TourPackage) => void;
  onRequestGuide: (tour: TourPackage) => void;
}

export const TourDetailModal: React.FC<TourDetailModalProps> = ({
  tour,
  onClose,
  onProceedToBooking,
  onOpenGuide,
  onRequestGuide
}) => {
  if (!tour) return null;

  const [selectedDate, setSelectedDate] = useState<string>(tour.departureDates[0] || '2026-11-15');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [activeTab, setActiveTab] = useState<'all' | 'flight' | 'hotel' | 'transfer' | 'guide' | 'itinerary' | 'immigration'>('all');

  const formatPrice = (price: number) => new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
  const totalPrice = tour.pricePerPerson * guestsCount;

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button type="button" onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 mb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded">
            <ArrowLeft className="w-3.5 h-3.5" />
            Quay lại danh sách tour
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-600">
            <span>{tour.destination}</span>
            <span aria-hidden="true">·</span>
            <span>{tour.duration}</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-600 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Cẩm nang du lịch tự túc
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">{tour.title}</h1>
        </div>
      </div>

      <div className="bg-white border-b border-slate-200 sticky top-[88px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 overflow-x-auto flex items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'Tổng quan' },
            { id: 'flight', label: 'Vé máy bay · tự đặt' },
            { id: 'hotel', label: 'Lưu trú · tự đặt' },
            { id: 'transfer', label: 'Di chuyển · tự túc' },
            { id: 'guide', label: 'HDV · tùy chọn' },
            { id: 'itinerary', label: 'Lịch trình & cẩm nang' },
            { id: 'immigration', label: 'Visa & nhập cảnh' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <TourImageSlider
            images={tourGallery(tour)}
            alt={tour.title}
            caption="Lên kế hoạch chủ động cùng VORA"
            captionSub="Lịch trình tham khảo, điểm tham quan, gợi ý ăn uống và chặng di chuyển được tổng hợp để bạn tự kiểm tra và đặt dịch vụ."
          />

          {(activeTab === 'all' || activeTab === 'flight') && (
            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><Plane className="w-4 h-4" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Gợi ý chuẩn bị vé máy bay</h4>
                    <p className="text-xs text-slate-500">{tour.flight.airline} · {tour.flight.class}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">Chưa có vé/PNR</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
                <div className="p-3 rounded-lg bg-slate-50">
                  <div className="font-semibold text-slate-900 mb-1 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-indigo-500" /> Chặng Đi:</div>
                  <div>{tour.flight.flightNumberOutbound}</div>
                  <div className="text-slate-500 mt-1">Chặng bay: {tour.flight.route}</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50">
                  <div className="font-semibold text-slate-900 mb-1 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-indigo-500" /> Chặng Về:</div>
                  <div>{tour.flight.flightNumberReturn}</div>
                  <div className="text-slate-500 mt-1">Hành lý: {tour.flight.baggage}</div>
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'hotel') && (
            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><Building className="w-4 h-4" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Gợi ý chọn nơi lưu trú</h4>
                    <p className="text-xs text-slate-500">{tour.hotel.name}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                  {tour.hotel.stars > 0 ? `${tour.hotel.stars} sao (tham khảo)` : 'Hạng khách sạn cần xác nhận'}
                </span>
              </div>
              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" /><span><strong>Vị trí:</strong> {tour.hotel.location}</span></div>
                <div className="flex items-center gap-2"><Coffee className="w-3.5 h-3.5 text-slate-400 shrink-0" /><span><strong>Hạng phòng:</strong> {tour.hotel.roomType} ({tour.hotel.breakfastIncluded ? 'Bao gồm buffet sáng' : 'Bữa sáng cần xác nhận theo gói'})</span></div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {tour.hotel.amenities.map((amenity, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]">✓ {amenity}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'transfer') && (
            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><Car className="w-4 h-4" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Phương án di chuyển tự túc</h4>
                    <p className="text-xs text-slate-500">{tour.transfer.vehicleType}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">Chưa bao gồm xe</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="p-2.5 rounded-lg bg-slate-50"><span className="font-semibold text-slate-900">Điểm đón sân bay:</span><p className="text-slate-600 mt-0.5">{tour.transfer.pickupAirport}</p></div>
                <div className="p-2.5 rounded-lg bg-slate-50"><span className="font-semibold text-slate-900">Điểm trả khách:</span><p className="text-slate-600 mt-0.5">{tour.transfer.dropoffHotel}</p></div>
              </div>
              <p className="text-xs text-indigo-700 mt-2.5 bg-indigo-50/60 p-2 rounded">💡 {tour.transfer.driverNote}</p>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'guide') && (
            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><UserCheck className="w-4 h-4" /></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Hướng dẫn viên (dịch vụ tùy chọn)</h4>
                    <p className="text-xs text-slate-500">{tour.guide.name}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">Chưa có HDV xác nhận</span>
              </div>
              <div className="flex items-start gap-4">
                <img src={tour.guide.avatar} alt={tour.guide.name} referrerPolicy="no-referrer" className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-100" />
                <div className="text-xs space-y-1">
                  <div className="font-semibold text-slate-900">{tour.guide.role}</div>
                  <div className="text-slate-600"><strong>Ngôn ngữ:</strong> {tour.guide.languages.join(' · ')}</div>
                  <div className="text-slate-600">Thông tin đối tác và liên hệ chưa được xác minh; gửi yêu cầu không đồng nghĩa đã có HDV nhận lịch.</div>
                </div>
              </div>
              <button type="button" onClick={() => onRequestGuide(tour)} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#142C45]">
                Gửi yêu cầu hướng dẫn viên <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'itinerary') && (
            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <div className="pb-3 border-b border-slate-100 mb-4 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><Calendar className="w-4 h-4" /></div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Lịch trình mẫu theo ngày</h4>
                  <p className="text-xs text-slate-500">Tự do linh hoạt, không gò bó như tour truyền thống</p>
                </div>
              </div>
              <div className="space-y-4">
                {tour.itinerary.map((day) => (
                  <div key={day.day} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 text-xs">
                    <div className="font-bold text-slate-900 flex items-center gap-2 mb-1.5">
                      <span className="w-5 h-5 rounded-md bg-slate-900 text-white flex items-center justify-center text-[10px]">D{day.day}</span>
                      <span>{day.title}</span>
                    </div>
                    <ul className="space-y-1 ml-7 text-slate-600 list-disc">
                      {day.highlights.map((h, idx) => <li key={idx}>{h}</li>)}
                    </ul>
                    <div className="mt-2 ml-7 pt-2 border-t border-slate-200/60 text-[11px] text-slate-500 flex flex-wrap gap-4">
                      <span><strong>Bữa ăn:</strong> {day.meals}</span>
                      <span><strong>Khách sạn:</strong> {day.stay}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'itinerary') && (
            <TourTravelGuide tour={tour} />
          )}

          {(activeTab === 'all' || activeTab === 'immigration') && (
            <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/40">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide">Cẩm nang tham khảo</span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">Bộ Công Cụ Hướng Dẫn Tự Khai Báo Nhập Cảnh</h4>
                  <p className="text-xs text-slate-600 mt-1">Cẩm nang chi tiết cho thủ tục <strong>{tour.immigrationGuide.systemName}</strong>.</p>
                </div>
                <button onClick={() => onOpenGuide(tour)} className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-300 hover:bg-emerald-50 rounded-lg shrink-0 flex items-center gap-1">
                  <span>Xem Thử Cẩm Nang</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-40 bg-white border border-slate-200 p-5 rounded-2xl space-y-5 shadow-sm">
            <div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Ngân Sách Dự Toán Tự Túc</div>
              <div className="text-2xl font-black text-slate-900 tabular-nums mt-1">
                {formatPrice(tour.pricePerPerson)}
                <span className="text-xs font-normal text-slate-500 ml-1">/ người</span>
              </div>
              <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3 h-3" /> Giá tham khảo · chưa phải báo giá xác nhận
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Ngày dự kiến đi:</label>
              <input type="date" value={selectedDate} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setSelectedDate(e.target.value)} className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Số Lượng Hành Khách:</label>
              <div className="flex items-center gap-3 bg-white border border-slate-300 rounded-lg p-1.5">
                <button type="button" onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))} className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">−</button>
                <span className="flex-1 text-center text-sm font-bold text-slate-900">{guestsCount} Hành Khách</span>
                <button type="button" onClick={() => setGuestsCount(guestsCount + 1)} className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">+</button>
              </div>
            </div>

            <div className="space-y-1.5 text-xs border-t border-slate-200 pt-3">
              <div className="flex justify-between text-slate-600"><span>Giá tour ({guestsCount} khách):</span><span className="font-semibold text-slate-900">{formatPrice(totalPrice)}</span></div>
              <div className="flex justify-between text-slate-600"><span>Cẩm nang lịch trình:</span><span className="font-semibold text-emerald-700">Xem trong trang chi tiết</span></div>
              <div className="flex justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-100"><span>Tổng thanh toán:</span><span>{formatPrice(totalPrice)}</span></div>
            </div>

            <button type="button" onClick={() => onProceedToBooking(tour, selectedDate, guestsCount)} className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2">
              <span>Tiếp tục gửi yêu cầu lịch trình</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-slate-400 text-center leading-relaxed">
              Mức ngân sách hiển thị chỉ để tham khảo, chưa phải giá bán của sản phẩm số hay báo giá dịch vụ. Luồng đặt hiện tại vẫn là bản demo; chưa xác nhận vé, khách sạn hoặc hướng dẫn viên.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
