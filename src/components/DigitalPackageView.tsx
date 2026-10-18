import React, { useState } from 'react';
import {
  QrCode, Plane, Building, Car, UserCheck, Download, Printer,
  ShieldCheck, ExternalLink, Calendar, MapPin, PhoneCall, Copy, Check
} from 'lucide-react';
import { Booking, TourPackage } from '../types';
import { MOCK_TOURS } from '../data/mockTours';

interface DigitalPackageViewProps {
  bookings: Booking[];
  activeBookingId?: string;
  onSelectBooking: (booking: Booking) => void;
  onOpenGuideBook: (tour: TourPackage) => void;
  onGoToTimeline: (booking: Booking) => void;
}

export const DigitalPackageView: React.FC<DigitalPackageViewProps> = ({
  bookings,
  activeBookingId,
  onSelectBooking,
  onOpenGuideBook,
  onGoToTimeline
}) => {
  const [copiedPnr, setCopiedPnr] = useState(false);
  const [copiedHotel, setCopiedHotel] = useState(false);

  const currentBooking = bookings.find(b => b.id === activeBookingId) || bookings[0];
  const tour = MOCK_TOURS.find(t => t.id === currentBooking?.tourId) || MOCK_TOURS[0];

  if (!currentBooking) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center bg-white rounded-2xl border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800">Chưa có yêu cầu đặt tour nào</h3>
        <p className="text-xs text-slate-500 mt-1">Sau khi đăng nhập và gửi yêu cầu đặt tour, trạng thái đơn sẽ xuất hiện tại đây.</p>
      </div>
    );
  }

  if (!currentBooking.pnrCode || !currentBooking.hotelVoucherCode) {
    const statusLabel = currentBooking.status === 'cancelled'
      ? 'Đã hủy'
      : currentBooking.status === 'completed'
        ? 'Đã hoàn thành'
        : currentBooking.status === 'confirmed'
          ? 'Đã xác nhận dịch vụ'
          : 'Chờ VORA xác nhận';
    const paymentLabel = currentBooking.paymentStatus === 'paid'
      ? 'Đã thanh toán'
      : currentBooking.paymentStatus === 'failed'
        ? 'Thanh toán thất bại'
        : currentBooking.paymentStatus === 'refunded' || currentBooking.paymentStatus === 'partially_refunded'
          ? 'Đã hoàn tiền / hoàn tiền một phần'
          : 'Chưa thanh toán';
    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-indigo-600 uppercase tracking-wide">Yêu cầu đặt tour VORA</p>
              <h1 className="text-2xl font-black text-slate-900 mt-1">{currentBooking.tourTitle}</h1>
              <p className="text-sm text-slate-600 mt-2">Mã booking: <strong className="font-mono">{currentBooking.id}</strong></p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Khởi hành</p>
              <p className="font-bold mt-1">{currentBooking.departureDate}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Trạng thái đơn</p>
              <p className="font-bold text-amber-700 mt-1">{statusLabel}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs text-slate-500">Thanh toán</p>
              <p className="font-bold mt-1">{paymentLabel}</p>
            </div>
          </div>
          <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600 leading-relaxed">
            Yêu cầu đã được lưu. Mã PNR, voucher khách sạn và thông tin đón chỉ xuất hiện sau khi dịch vụ được xác nhận và chứng từ thật được cập nhật. Việc gửi yêu cầu này chưa thực hiện thanh toán.
          </div>
          {bookings.length > 1 && (
            <div className="mt-5">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Chọn booking khác</label>
              <select value={currentBooking.id} onChange={(e) => {
                const selected = bookings.find((item) => item.id === e.target.value);
                if (selected) onSelectBooking(selected);
              }} className="w-full sm:w-auto text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg">
                {bookings.map((item) => <option key={item.id} value={item.id}>{item.id} — {item.tourTitle}</option>)}
              </select>
            </div>
          )}
        </div>
      </div>
    );
  }

  const copyToClipboard = (text: string, type: 'pnr' | 'hotel') => {
    navigator.clipboard?.writeText(text);
    if (type === 'pnr') {
      setCopiedPnr(true);
      setTimeout(() => setCopiedPnr(false), 2000);
    } else {
      setCopiedHotel(true);
      setTimeout(() => setCopiedHotel(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header and Booking Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">
            <span>Hồ Sơ Du Lịch Số</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-600 flex items-center gap-1 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Đã Xuất Mã PNR & E-Voucher Toàn Diện
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 mt-1">
            Digital Tour Package: {currentBooking.destination}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Mã đặt chỗ: <strong className="text-slate-800 font-mono">{currentBooking.id}</strong> · Khởi hành:{' '}
            <strong className="text-slate-800">{currentBooking.departureDate}</strong>
          </p>
        </div>

        {/* Switcher & Print Actions */}
        <div className="flex items-center gap-3">
          {bookings.length > 1 && (
            <select
              value={currentBooking.id}
              onChange={(e) => {
                const b = bookings.find(item => item.id === e.target.value);
                if (b) onSelectBooking(b);
              }}
              className="text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
            >
              {bookings.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.id} - {b.destination} ({b.departureDate})
                </option>
              ))}
            </select>
          )}

          <button
            onClick={handlePrint}
            className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>In E-Voucher</span>
          </button>
        </div>
      </div>

      {/* Main Digital E-Voucher Card */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Ticket Header Ribbon */}
        <div className="bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 px-6 py-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-indigo-200 uppercase tracking-wider">
              Thẻ Du Lịch Điện Tử / Digital Tour Voucher
            </span>
            <h2 className="text-lg font-extrabold">{currentBooking.tourTitle}</h2>
            <div className="flex items-center gap-3 text-xs text-slate-200">
              <span>Hành khách chính: <strong>{currentBooking.passengers[0].fullName}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Tổng khách: <strong>{currentBooking.passengers.length} người</strong></span>
            </div>
          </div>

          <div className="text-right sm:text-right shrink-0">
            <div className="text-[11px] text-indigo-200 font-medium">Trạng Thái Hệ Thống</div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-400/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>ĐÃ XÁC NHẬN & SẴN SÀNG</span>
            </div>
          </div>
        </div>

        {/* Voucher Body: 4 Core Columns */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Col 1 & 2: Flight, Hotel, Transfer, Guide */}
          <div className="md:col-span-2 space-y-6">
            {/* 1. Vé máy bay PNR */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-900">1. Vé Máy Bay Điện Tử (PNR)</span>
                </div>
                <button
                  onClick={() => copyToClipboard(currentBooking.pnrCode, 'pnr')}
                  className="flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  {copiedPnr ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedPnr ? 'Đã sao chép' : 'Sao chép mã'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-slate-700">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Mã PNR Chuyến Bay</div>
                  <div className="text-base font-black font-mono text-indigo-700 mt-0.5">{currentBooking.pnrCode}</div>
                  <div className="text-slate-500 text-[11px] mt-1">{tour.flight.airline} · {tour.flight.baggage}</div>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Lịch Trình Chặng Bay</div>
                  <div className="font-semibold text-slate-900 mt-0.5">{tour.flight.flightNumberOutbound}</div>
                  <div className="text-slate-500 text-[11px] mt-1">{tour.flight.flightNumberReturn}</div>
                </div>
              </div>
            </div>

            {/* 2. Voucher Khách Sạn */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-900">2. Giữ Phòng Khách Sạn Đã Thanh Toán</span>
                </div>
                <button
                  onClick={() => copyToClipboard(currentBooking.hotelVoucherCode, 'hotel')}
                  className="flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  {copiedHotel ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedHotel ? 'Đã sao chép' : 'Sao chép'}</span>
                </button>
              </div>

              <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-900">{tour.hotel.name}</span>
                  <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                    {currentBooking.hotelVoucherCode}
                  </span>
                </div>
                <p className="text-slate-500 text-[11px]">{tour.hotel.location}</p>
                <div className="pt-1 text-slate-600 flex items-center gap-3 text-[11px]">
                  <span>Hạng: <strong>{tour.hotel.roomType}</strong></span>
                  <span aria-hidden="true">·</span>
                  <span>Ăn sáng: <strong>Buffet quốc tế mỗi ngày</strong></span>
                </div>
              </div>
            </div>

            {/* 3. Xe Đón & HDV Bản Địa */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Xe riêng */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 pb-1 border-b border-slate-200">
                  <Car className="w-4 h-4 text-sky-600" />
                  <span>3. Tài Xế Đón Sân Bay</span>
                </div>
                <div><strong>Tài xế:</strong> {currentBooking.driverInfo.name}</div>
                <div><strong>Biển số xe:</strong> <span className="font-mono font-semibold">{currentBooking.driverInfo.licensePlate}</span></div>
                <div><strong>Hotline xe:</strong> {currentBooking.driverInfo.phone}</div>
                <div className="p-2 rounded bg-sky-50 border border-sky-100 text-sky-900 text-[11px] mt-1">
                  <strong>Biển đón tại sân bay:</strong> {currentBooking.driverInfo.pickupSign}
                </div>
              </div>

              {/* HDV bản địa */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900 pb-1 border-b border-slate-200">
                  <UserCheck className="w-4 h-4 text-indigo-600" />
                  <span>4. HDV Tiếng Việt Đồng Hành</span>
                </div>
                <div><strong>HDV:</strong> {currentBooking.guideInfo.name}</div>
                <div><strong>Điện thoại:</strong> {currentBooking.guideInfo.phone}</div>
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={`#`}
                    onClick={(e) => { e.preventDefault(); alert(`Đang kết nối Zalo với HDV ${currentBooking.guideInfo.name}!`); }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-600 text-white rounded font-medium text-[11px] hover:bg-blue-700"
                  >
                    <span>Nhắn tin Zalo với HDV</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: QR Code & Fast Access to Immigration Guide */}
          <div className="space-y-4">
            {/* Integrated QR Code Card */}
            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 text-center space-y-3">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                Mã QR Check-In Tích Hợp
              </span>
              
              <div className="w-40 h-40 bg-white mx-auto p-2.5 rounded-xl border border-slate-200 flex flex-col items-center justify-center shadow-xs">
                {/* SVG QR Code Simulation */}
                <div className="relative w-full h-full flex flex-col justify-between">
                  <div className="flex justify-between">
                    <div className="w-8 h-8 border-4 border-slate-900 rounded-sm p-1">
                      <div className="w-full h-full bg-slate-900" />
                    </div>
                    <div className="w-8 h-8 border-4 border-slate-900 rounded-sm p-1">
                      <div className="w-full h-full bg-slate-900" />
                    </div>
                  </div>
                  {/* QR matrix dots */}
                  <div className="grid grid-cols-6 gap-1 my-1 px-2">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-1.5 h-1.5 rounded-[1px] ${i % 2 === 0 ? 'bg-slate-900' : 'bg-transparent'}`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between">
                    <div className="w-8 h-8 border-4 border-slate-900 rounded-sm p-1">
                      <div className="w-full h-full bg-slate-900" />
                    </div>
                    <div className="w-6 h-6 bg-slate-900 rounded-sm flex items-center justify-center text-white text-[9px] font-bold">
                      V
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-500">
                Xuất trình mã QR tại quầy check-in sân bay hoặc cửa xe để quét nhận dạng tức thì.
              </div>
            </div>

            {/* Quick Link to Step 4: Digital Guide Book */}
            <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/70 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Bộ Hướng Dẫn Số (Digital Guide Book)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Hướng dẫn từng bước cách tự khai báo xuất nhập cảnh <strong>{tour.immigrationGuide.systemName}</strong> kèm bản dịch tiếng Việt đối chiếu và form điền sẵn.
              </p>
              <button
                onClick={() => onOpenGuideBook(tour)}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow-xs"
              >
                <span>Mở Cẩm Nang & Tự Khai Báo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Link to Step 5: Timeline & Countdown */}
            <button
              onClick={() => onGoToTimeline(currentBooking)}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <span>Xem Đếm Ngược & Thẻ Đón Sân Bay</span>
              <Calendar className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
