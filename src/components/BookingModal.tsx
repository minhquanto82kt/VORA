import React, { useState } from 'react';
import {
  X, ShieldCheck, CheckCircle2, UserCheck, CreditCard, QrCode,
  AlertCircle, ArrowRight, Sparkles, Plane, Building
} from 'lucide-react';
import { TourPackage, Passenger, Booking } from '../types';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';

interface BookingModalProps {
  tour: TourPackage;
  departureDate: string;
  guestCount: number;
  onClose: () => void;
  onBookingSuccess: (booking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  tour,
  departureDate,
  guestCount,
  onClose,
  onBookingSuccess
}) => {
  const { user } = useAuth();
  const { createBooking, simulatePayment } = useBooking();

  const [step, setStep] = useState<'passengers' | 'payment' | 'success'>('passengers');
  const [paymentMethod, setPaymentMethod] = useState<'vnpay' | 'momo' | 'card' | 'bank_transfer'>('bank_transfer');
  const [singleRoomCount, setSingleRoomCount] = useState(0);
  const [addonCodes, setAddonCodes] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [bookingError, setBookingError] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  // Initialize passengers array
  const [passengers, setPassengers] = useState<Passenger[]>(() => {
    const list: Passenger[] = [];
    for (let i = 0; i < guestCount; i++) {
      if (i === 0 && user) {
        // Auto-fill lead passenger from profile
        list.push({
          fullName: user.fullName.toUpperCase(),
          passportNumber: user.passportNumber || '',
          passportExpiry: user.passportExpiry || '',
          dob: '1992-05-15',
          gender: 'male',
          nationality: 'Việt Nam',
          isLead: true
        });
      } else if (i === 1 && user?.companions && user.companions.length > 0) {
        const comp = user.companions[0];
        list.push({
          fullName: comp.fullName.toUpperCase(),
          passportNumber: comp.passportNumber,
          passportExpiry: comp.passportExpiry,
          dob: '1994-08-20',
          gender: 'female',
          nationality: 'Việt Nam',
          isLead: false
        });
      } else {
        list.push({
          fullName: '',
          passportNumber: '',
          passportExpiry: '',
          dob: '1995-01-01',
          gender: 'male',
          nationality: 'Việt Nam',
          isLead: i === 0
        });
      }
    }
    return list;
  });

  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');

  React.useEffect(() => {
    if (user) {
      setContactEmail((current) => current || user.email);
      setContactPhone((current) => current || user.phone);
    }
  }, [user]);

  const updatePassenger = (index: number, field: keyof Passenger, value: any) => {
    setPassengers(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const autofillLeadFromProfile = () => {
    if (!user) return;
    setPassengers(prev => {
      const updated = [...prev];
      updated[0] = {
        ...updated[0],
        fullName: user.fullName.toUpperCase(),
        passportNumber: user.passportNumber,
        passportExpiry: user.passportExpiry,
        nationality: user.nationality
      };
      return updated;
    });
  };

  const autofillCompanion = (passengerIndex: number, companionIndex: number) => {
    if (!user?.companions || !user.companions[companionIndex]) return;
    const comp = user.companions[companionIndex];
    setPassengers(prev => {
      const updated = [...prev];
      updated[passengerIndex] = {
        ...updated[passengerIndex],
        fullName: comp.fullName.toUpperCase(),
        passportNumber: comp.passportNumber,
        passportExpiry: comp.passportExpiry,
        nationality: comp.nationality
      };
      return updated;
    });
  };

  // Validation
  const checkPassportValidity = (expiryDate: string) => {
    if (!expiryDate) return true;
    const expiry = new Date(expiryDate);
    const dep = new Date(departureDate);
    const diffMonths = (expiry.getTime() - dep.getTime()) / (1000 * 60 * 60 * 24 * 30);
    return diffMonths >= 6;
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');
    const invalidPassenger = passengers.find((passenger) => !passenger.fullName.trim() || (passenger.passportExpiry && !checkPassportValidity(passenger.passportExpiry)));
    if (invalidPassenger) {
      setBookingError('Vui lòng kiểm tra họ tên và hạn hộ chiếu (nếu cung cấp) của từng hành khách.');
      return;
    }
    if (!user) {
      setBookingError('Vui lòng đăng nhập hoặc tạo tài khoản trước khi gửi yêu cầu đặt tour.');
      return;
    }
    setStep('payment');
  };

  const handleExecutePayment = async () => {
    setIsProcessing(true);
    setBookingError('');
    try {
      const dep = new Date(`${departureDate}T12:00:00`);
      const durationDays = Number(tour.duration.match(/(\d+)\s*Ngày/i)?.[1] || 1);
      dep.setDate(dep.getDate() + Math.max(0, durationDays - 1));
      const returnDateStr = dep.toISOString().slice(0, 10);
      const newBooking = await createBooking({
        tourId: tour.id,
        tourTitle: tour.title,
        destination: tour.destination,
        departureDate,
        returnDate: returnDateStr,
        passengers,
        totalPrice: estimatedTotal,
        singleRoomCount,
        addonCodes,
        paymentMethod,
        paymentStatus: 'unpaid',
        contactEmail,
        contactPhone,
      });
      setConfirmedBooking(newBooking);
      setStep('success');
    } catch (error) {
      setBookingError(error instanceof Error ? error.message : 'Không thể tạo yêu cầu đặt tour. Vui lòng thử lại.');
    } finally {
      setIsProcessing(false);
    }
  };

  const addonOptions = [
    { code: 'airport_transfer', label: 'Đưa đón sân bay nâng cao', price: 350000 },
    { code: 'travel_insurance', label: 'Bảo hiểm du lịch', price: 150000 },
    { code: 'hotel_upgrade', label: 'Nâng hạng khách sạn', price: 800000 },
  ];
  const roomSupplement = singleRoomCount * 1500000;
  const addonsTotal = addonOptions
    .filter((item) => addonCodes.includes(item.code))
    .reduce((sum, item) => sum + item.price * guestCount, 0);
  const estimatedTotal = tour.pricePerPerson * guestCount + roomSupplement + addonsTotal;

  const handleDemoPayment = async () => {
    if (!confirmedBooking) return;
    setIsPaying(true);
    setBookingError('');
    try {
      const paid = await simulatePayment(confirmedBooking.id);
      setConfirmedBooking(paid);
    } catch (error) {
      setBookingError(error instanceof Error ? error.message : 'Không thể mô phỏng thanh toán.');
    } finally {
      setIsPaying(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/75 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 flex flex-col">
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
              {step === 'passengers' ? 'Bước 1/2: Thông Tin Hộ Chiếu' : step === 'payment' ? 'Bước 2/2: Thanh Toán Nhanh Gọn' : 'Hoàn Tất Đặt Tour'}
            </span>
            <h3 className="text-lg font-bold text-slate-900">{tour.title}</h3>
          </div>
          {step !== 'success' && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto max-h-[75vh]">
          {/* STEP 1: PASSENGERS FORM */}
          {step === 'passengers' && (
            <form onSubmit={handleProceedToPayment} className="space-y-6">
              {/* Tour Brief */}
              <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500">Khởi hành:</span>{' '}
                  <strong className="text-slate-900">{departureDate}</strong>
                  <span className="mx-2 text-slate-300">|</span>
                  <span className="text-slate-500">Số khách:</span>{' '}
                  <strong className="text-slate-900">{guestCount} người</strong>
                </div>
                <div className="font-bold text-indigo-700 tabular-nums">
                  {formatPrice(estimatedTotal)}
                </div>
              </div>

              {/* Autofill quick action */}
              {user && (
                <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                  <UserCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span className="text-slate-600">Điền nhanh từ hồ sơ VORA:</span>
                  <button
                    type="button"
                    onClick={autofillLeadFromProfile}
                    className="px-2.5 py-1 bg-white border border-slate-300 rounded hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 font-medium transition-colors"
                  >
                    Điền {user.fullName}
                  </button>
                  {user.companions.map((c, i) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => autofillCompanion(Math.min(1, passengers.length - 1), i)}
                      className="px-2.5 py-1 bg-white border border-slate-300 rounded hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 font-medium transition-colors"
                    >
                      Điền {c.fullName}
                    </button>
                  ))}
                </div>
              )}

              {/* Passenger cards */}
              <div className="space-y-5">
                {passengers.map((p, idx) => {
                  const isPassportValid = checkPassportValidity(p.passportExpiry);

                  return (
                    <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800 pb-2 border-b border-slate-100">
                        <span>Hành Khách {idx + 1} {p.isLead && '(Trưởng Đoàn)'}</span>
                        <span className="text-[11px] text-slate-400 font-normal">Họ tên viết hoa không dấu</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">
                            Họ và Tên (Theo Hộ Chiếu) *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="VD: NGUYEN VAN A"
                            value={p.fullName}
                            onChange={(e) => updatePassenger(idx, 'fullName', e.target.value.toUpperCase())}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none uppercase"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">
                            Ngày Hết Hạn Hộ Chiếu *
                          </label>
                          <input
                            type="date"
                            value={p.passportExpiry}
                            onChange={(e) => updatePassenger(idx, 'passportExpiry', e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                          />
                          {!isPassportValid && (
                            <p className="text-[11px] text-amber-600 flex items-center gap-1 mt-1 font-medium">
                              <AlertCircle className="w-3.5 h-3.5" />
                              Lưu ý: Hộ chiếu cần còn hạn trên 6 tháng tính từ ngày đi!
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-slate-700 font-semibold mb-1">
                            Giới Tính & Quốc Tịch
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <select
                              value={p.gender}
                              onChange={(e) => updatePassenger(idx, 'gender', e.target.value)}
                              className="w-full px-2 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                            >
                              <option value="male">Nam</option>
                              <option value="female">Nữ</option>
                            </select>
                            <input
                              type="text"
                              value={p.nationality}
                              onChange={(e) => updatePassenger(idx, 'nationality', e.target.value)}
                              className="w-full px-2 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 text-xs">
                <div className="font-bold text-slate-900">Phụ thu và dịch vụ bổ sung</div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Số phòng đơn (phụ thu 1.500.000 ₫/phòng)</label>
                  <select value={singleRoomCount} onChange={(e) => setSingleRoomCount(Math.min(guestCount, Number(e.target.value)))} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
                    {Array.from({ length: guestCount + 1 }, (_, i) => <option key={i} value={i}>{i} phòng đơn</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  {addonOptions.map((item) => (
                    <label key={item.code} className="flex items-center gap-2 p-2 rounded-lg border border-slate-100">
                      <input type="checkbox" checked={addonCodes.includes(item.code)} onChange={(e) => setAddonCodes((current) => e.target.checked ? [...current, item.code] : current.filter((code) => code !== item.code))} />
                      <span className="flex-1">{item.label} · {formatPrice(item.price)}/khách</span>
                    </label>
                  ))}
                </div>
                <div className="border-t pt-3 space-y-1">
                  <div className="flex justify-between"><span>Tour ({guestCount} khách)</span><strong>{formatPrice(tour.pricePerPerson * guestCount)}</strong></div>
                  <div className="flex justify-between"><span>Phụ thu phòng đơn</span><strong>{formatPrice(roomSupplement)}</strong></div>
                  <div className="flex justify-between"><span>Dịch vụ bổ sung</span><strong>{formatPrice(addonsTotal)}</strong></div>
                  <div className="flex justify-between text-sm text-indigo-700 pt-1"><strong>Tổng cộng dự kiến</strong><strong>{formatPrice(estimatedTotal)}</strong></div>
                  <p className="text-[11px] text-slate-500">Giá demo: đưa đón 350.000 ₫/khách, bảo hiểm 150.000 ₫/khách, nâng hạng khách sạn 800.000 ₫/khách. Supabase sẽ tính lại tổng tiền.</p>
                </div>
              </div>

              {/* Contact info for booking */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3 text-xs">
                <div className="font-bold text-slate-900">Thông Tin Nhận E-Voucher & PNR Chuyến Bay</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Email nhận hồ sơ số *</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Số điện thoại liên hệ *</label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 bg-white"
                    />
                  </div>
                </div>
              </div>

              {bookingError && <p role="alert" className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-3">{bookingError}</p>}

              {/* Submit */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Quay lại
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Chuyển Sang Thanh Toán</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PAYMENT METHODS */}
          {step === 'payment' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div className="flex justify-between font-bold text-sm text-slate-900 pb-2 border-b border-slate-200">
                  <span>Số tiền cần thanh toán:</span>
                  <span className="text-indigo-600 tabular-nums">{formatPrice(estimatedTotal)}</span>
                </div>
                <div className="pt-2 text-slate-500">
                  Đây là yêu cầu đặt tour, chưa thu tiền. Nhân viên VORA sẽ kiểm tra chỗ và liên hệ xác nhận trước khi hướng dẫn thanh toán. Chưa tích hợp cổng thanh toán trực tuyến.
                </div>
              </div>

              {/* Payment selector */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-800">
                  Chọn phương thức thanh toán mong muốn (chưa thực hiện thanh toán):
                </label>

                {[
                  {
                    id: 'vnpay',
                    name: 'Cổng VNPAY-QR',
                    desc: 'Quét mã qua app của 40+ ngân hàng (Vietcombank, Techcombank, BIDV...)',
                    icon: QrCode
                  },
                  {
                    id: 'momo',
                    name: 'Ví Điện Tử MoMo',
                    desc: 'Thanh toán tức thì 1 chạm qua ứng dụng MoMo',
                    icon: Sparkles
                  },
                  {
                    id: 'card',
                    name: 'Thẻ Quốc Tế Visa / MasterCard / JCB',
                    desc: 'Miễn phí chuyển đổi ngoại tệ, hỗ trợ trả góp 0%',
                    icon: CreditCard
                  },
                  {
                    id: 'bank_transfer',
                    name: 'Chuyển Khoản Ngân Hàng (VietQR 24/7)',
                    desc: 'Chuyển tiền tự động nhận dạng giao dịch trong 3 giây',
                    icon: Building
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <label
                      key={item.id}
                      onClick={() => setPaymentMethod(item.id as any)}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                        paymentMethod === item.id
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === item.id}
                        onChange={() => setPaymentMethod(item.id as any)}
                        className="mt-1 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-indigo-600" />
                          <span className="font-bold text-xs text-slate-900">{item.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Process button */}
              {bookingError && <p role="alert" className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-3">{bookingError}</p>}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setStep('passengers')}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Quay lại thông tin
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleExecutePayment}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Đang gửi yêu cầu đặt tour...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Gửi yêu cầu đặt tour · {formatPrice(estimatedTotal)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SUCCESS CONFIRMATION */}
          {step === 'success' && confirmedBooking && (
            <div className="text-center py-4 space-y-5">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">VORA đã nhận yêu cầu đặt tour</h3>
                <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
                  Yêu cầu đã được lưu vào hệ thống. Đơn đang chờ VORA kiểm tra lịch khởi hành và xác nhận dịch vụ; bạn chưa bị thu tiền và chưa có vé hoặc voucher nhà cung cấp.
                </p>
              </div>

              {/* Booking reference and actual statuses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-md mx-auto text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-500">Mã Đặt Chỗ:</span>
                  <div className="font-mono font-bold text-indigo-700 text-sm">{confirmedBooking.id}</div>
                </div>
                <div>
                  <span className="text-slate-500">Thanh toán:</span>
                  <div className={`font-bold text-sm ${confirmedBooking.paymentStatus === 'paid' ? 'text-emerald-700' : 'text-amber-700'}`}>{confirmedBooking.paymentStatus === 'paid' ? 'Đã thanh toán (demo)' : 'Chưa thanh toán'}</div>
                </div>
                <div>
                  <span className="text-slate-500">Trạng thái đơn:</span>
                  <div className={`font-bold ${confirmedBooking.status === 'cancelled' ? 'text-rose-700' : confirmedBooking.status === 'confirmed' ? 'text-indigo-700' : 'text-amber-700'}`}>{confirmedBooking.status === 'cancelled' ? 'Đã hủy' : confirmedBooking.status === 'confirmed' ? (confirmedBooking.paymentStatus === 'paid' ? 'Đã thanh toán' : 'Chờ thanh toán') : 'Chờ xác nhận'}</div>
                </div>
                <div>
                  <span className="text-slate-500">Phương thức ưu tiên:</span>
                  <div className="font-bold text-slate-800">{({vnpay:'VNPAY-QR',momo:'MoMo',card:'Thẻ quốc tế',bank_transfer:'Chuyển khoản ngân hàng'})[confirmedBooking.paymentMethod]}</div>
                </div>
              </div>

              {confirmedBooking.paymentStatus !== 'paid' && (
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50 text-left text-xs space-y-2">
                  <p className="font-bold text-amber-900">Thanh toán mô phỏng cho bài demo</p>
                  <p className="text-amber-800">Nút này chỉ lưu giao dịch thử nghiệm thành công vào Supabase. Không kết nối ngân hàng và không thu tiền thật.</p>
                  <button type="button" disabled={isPaying} onClick={handleDemoPayment} className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold disabled:opacity-50">
                    {isPaying ? 'Đang xử lý...' : 'Mô phỏng thanh toán thành công'}
                  </button>
                </div>
              )}
              {bookingError && <p role="alert" className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-3">{bookingError}</p>}
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => onBookingSuccess(confirmedBooking)}
                  className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Mở Hồ Sơ Du Lịch Số Ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
