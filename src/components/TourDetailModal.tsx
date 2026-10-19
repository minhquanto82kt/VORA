import React, { useState } from 'react';
import {
  X, Plane, Building, Car, UserCheck, Calendar, ShieldCheck, CheckCircle2,
  Clock, MapPin, Luggage, Coffee, PhoneCall, ArrowRight, ExternalLink
} from 'lucide-react';
import { TourPackage } from '../types';

interface TourDetailModalProps {
  tour: TourPackage | null;
  onClose: () => void;
  onProceedToBooking: (tour: TourPackage, selectedDate: string, guests: number) => void;
  onOpenGuide: (tour: TourPackage) => void;
}

export const TourDetailModal: React.FC<TourDetailModalProps> = ({
  tour,
  onClose,
  onProceedToBooking,
  onOpenGuide
}) => {
  if (!tour) return null;

  const [selectedDate, setSelectedDate] = useState<string>(tour.departureDates[0] || '2026-11-15');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [activeTab, setActiveTab] = useState<'all' | 'flight' | 'hotel' | 'transfer' | 'guide' | 'itinerary' | 'immigration'>('all');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
  };

  const totalPrice = tour.pricePerPerson * guestsCount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/70 backdrop-blur-xs">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600">
              <span>{tour.destination}</span>
              <span aria-hidden="true">·</span>
              <span>{tour.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Đã Gom Trọn 5 Cấu Phần
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5 line-clamp-1">{tour.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label="Đóng cửa sổ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Filter */}
        <div className="px-6 py-2 bg-slate-50 border-b border-slate-200 overflow-x-auto flex items-center gap-2 text-xs">
          {[
            { id: 'all', label: 'Tất cả cấu phần' },
            { id: 'flight', label: '1. Vé máy bay' },
            { id: 'hotel', label: '2. Khách sạn' },
            { id: 'transfer', label: '3. Xe đưa đón' },
            { id: 'guide', label: '4. Hướng dẫn viên / điều phối' },
            { id: 'itinerary', label: '5. Lịch trình' },
            { id: 'immigration', label: '6. Cẩm nang khai báo' }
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

        {/* Modal Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Left Content: All 5 Components Gom vào 1 màn hình */}
          <div className="lg:col-span-2 space-y-6">
            {/* Banner Media */}
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-100">
              <img
                src={tour.image}
                alt={tour.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold text-sky-300">Nền Tảng VORA Cam Kết:</p>
                <p className="text-sm font-medium text-slate-100 mt-0.5">
                  Không cần mở hàng chục tab săn vé, chọn phòng hay tìm xe riêng. Mọi thứ đã gom sẵn 100% minh bạch!
                </p>
              </div>
            </div>

            {/* Component 1: Flight */}
            {(activeTab === 'all' || activeTab === 'flight') && (
              <div className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Plane className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">1. Thông Tin Chuyến Bay</h4>
                      <p className="text-xs text-slate-500">{tour.flight.airline} · {tour.flight.class}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Mã PNR Tự Động Xuất
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
                  <div className="p-3 rounded-lg bg-slate-50">
                    <div className="font-semibold text-slate-900 mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" /> Chặng Đi:
                    </div>
                    <div>{tour.flight.flightNumberOutbound}</div>
                    <div className="text-slate-500 mt-1">Chặng bay: {tour.flight.route}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50">
                    <div className="font-semibold text-slate-900 mb-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" /> Chặng Về:
                    </div>
                    <div>{tour.flight.flightNumberReturn}</div>
                    <div className="text-slate-500 mt-1">Hành lý: {tour.flight.baggage}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Component 2: Hotel */}
            {(activeTab === 'all' || activeTab === 'hotel') && (
              <div className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">2. Thông Tin Lưu Trú</h4>
                      <p className="text-xs text-slate-500">{tour.hotel.name}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    {tour.hotel.stars > 0 ? `${tour.hotel.stars} sao (tham khảo)` : 'Hạng khách sạn cần xác nhận'}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-700">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span><strong>Vị trí:</strong> {tour.hotel.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Coffee className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span><strong>Hạng phòng:</strong> {tour.hotel.roomType} ({tour.hotel.breakfastIncluded ? 'Bao gồm buffet sáng' : 'Bữa sáng cần xác nhận theo gói'})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {tour.hotel.amenities.map((amenity, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px]">
                        ✓ {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Component 3: Transfer */}
            {(activeTab === 'all' || activeTab === 'transfer') && (
              <div className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Car className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">3. Phương Tiện Di Chuyển</h4>
                      <p className="text-xs text-slate-500">{tour.transfer.vehicleType}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                    Không Đi Chung Người Lạ
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                  <div className="p-2.5 rounded-lg bg-slate-50">
                    <span className="font-semibold text-slate-900">Điểm đón sân bay:</span>
                    <p className="text-slate-600 mt-0.5">{tour.transfer.pickupAirport}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50">
                    <span className="font-semibold text-slate-900">Điểm trả khách:</span>
                    <p className="text-slate-600 mt-0.5">{tour.transfer.dropoffHotel}</p>
                  </div>
                </div>
                <p className="text-xs text-indigo-700 mt-2.5 bg-indigo-50/60 p-2 rounded">
                  💡 {tour.transfer.driverNote}
                </p>
              </div>
            )}

            {/* Component 4: Guide */}
            {(activeTab === 'all' || activeTab === 'guide') && (
              <div className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">4. Hướng Dẫn Viên Bản Địa Đồng Hành</h4>
                      <p className="text-xs text-slate-500">{tour.guide.name}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                    {tour.guide.experienceYears} năm kinh nghiệm
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <img
                    src={tour.guide.avatar}
                    alt={tour.guide.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-100"
                  />
                  <div className="text-xs space-y-1">
                    <div className="font-semibold text-slate-900">{tour.guide.role}</div>
                    <div className="text-slate-600">
                      <strong>Ngôn ngữ:</strong> {tour.guide.languages.join(' · ')}
                    </div>
                    <div className="text-slate-600 flex items-center gap-1.5">
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Hỗ trợ trực tiếp: {tour.guide.phone} (Zalo/WhatsApp kết nối ngay khi chốt đơn)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Component 5: Itinerary */}
            {(activeTab === 'all' || activeTab === 'itinerary') && (
              <div className="p-5 rounded-xl border border-slate-200 bg-white">
                <div className="pb-3 border-b border-slate-100 mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">5. Lịch Trình Chi Tiết Từng Ngày</h4>
                      <p className="text-xs text-slate-500">Tự do linh hoạt, không gò bó như tour truyền thống</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {tour.itinerary.map((day) => (
                    <div key={day.day} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 text-xs">
                      <div className="font-bold text-slate-900 flex items-center gap-2 mb-1.5">
                        <span className="w-5 h-5 rounded-md bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                          D{day.day}
                        </span>
                        <span>{day.title}</span>
                      </div>
                      <ul className="space-y-1 ml-7 text-slate-600 list-disc">
                        {day.highlights.map((h, idx) => (
                          <li key={idx}>{h}</li>
                        ))}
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

            {/* Component 6: Digital Immigration Guidebook */}
            {(activeTab === 'all' || activeTab === 'immigration') && (
              <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/40">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wide">
                      🎁 Quà Tặng Đặc Quyền VORA
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                      Bộ Công Cụ Hướng Dẫn Tự Khai Báo Nhập Cảnh Chuẩn 100%
                    </h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Hệ thống tự động cung cấp cẩm nang chi tiết cho thủ tục <strong>{tour.immigrationGuide.systemName}</strong> kèm bản dịch tiếng Việt đối chiếu và mẫu điền sẵn.
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenGuide(tour)}
                    className="px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-300 hover:bg-emerald-50 rounded-lg transition-colors shrink-0 flex items-center gap-1 shadow-xs"
                  >
                    <span>Xem Thử Cẩm Nang</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Purchase Module (Right Column) */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-5">
              <div>
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Giá Trọn Gói 5 Cấu Phần</div>
                <div className="text-2xl font-black text-slate-900 tabular-nums mt-1">
                  {formatPrice(tour.pricePerPerson)}
                  <span className="text-xs font-normal text-slate-500 ml-1">/ người</span>
                </div>
                <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3 h-3" /> Đã gồm thuế phí & xuất vé tức thì
                </p>
              </div>

              {/* Date selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Chọn Ngày Khởi Hành:
                </label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                >
                  {tour.departureDates.map((date) => (
                    <option key={date} value={date}>
                      {date} (Khởi hành theo lịch trình đẹp)
                    </option>
                  ))}
                </select>
              </div>

              {/* Guests Count */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Số Lượng Hành Khách:
                </label>
                <div className="flex items-center gap-3 bg-white border border-slate-300 rounded-lg p-1.5">
                  <button
                    onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                    className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-xs tabular-nums text-slate-900">
                    {guestsCount} Hành Khách
                  </span>
                  <button
                    onClick={() => setGuestsCount(guestsCount + 1)}
                    className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total Summary */}
              <div className="pt-3 border-t border-slate-200 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>Giá tour ({guestsCount} khách):</span>
                  <span className="tabular-nums font-semibold">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Bộ cẩm nang số & PNR:</span>
                  <span className="text-emerald-600 font-semibold">Tặng Miễn Phí (0 ₫)</span>
                </div>
                <div className="flex justify-between text-slate-900 font-bold text-sm pt-2 border-t border-slate-200">
                  <span>Tổng thanh toán:</span>
                  <span className="text-indigo-600 tabular-nums">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onProceedToBooking(tour, selectedDate, guestsCount)}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <span>Chốt Đơn & Điền Thông Tin Hộ Chiếu</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-slate-400 text-center leading-relaxed">
                Thanh toán an toàn qua VNPAY, MoMo, Visa/Mastercard. Xuất mã PNR và E-Voucher trong 30 giây!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
