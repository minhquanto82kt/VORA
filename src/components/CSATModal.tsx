import React, { useState } from 'react';
import { Star, Sparkles, CheckCircle2, Gift, Send, ArrowRight, Heart } from 'lucide-react';
import { Booking, CSATFeedback } from '../types';
import { useBooking } from '../context/BookingContext';

interface CSATModalProps {
  completedBookings: Booking[];
  onDone?: () => void;
}

export const CSATModal: React.FC<CSATModalProps> = ({ completedBookings, onDone }) => {
  const { submitCSAT } = useBooking();

  const [selectedBookingId, setSelectedBookingId] = useState<string>(
    completedBookings[0]?.id || ''
  );

  const currentBooking = completedBookings.find(b => b.id === selectedBookingId) || completedBookings[0];

  const [ratings, setRatings] = useState({
    overall: 5,
    flight: 5,
    hotel: 5,
    guide: 5,
    immigration: 5
  });
  const [comment, setComment] = useState('Chuyến đi rất tuyệt vời! Không phải mở nhiều tab săn vé, HDV nhiệt tình và cẩm nang tự khai báo nhập cảnh SGAC cực kỳ dễ hiểu!');
  const [isSubmitted, setIsSubmitted] = useState(currentBooking?.csatReviewed || false);

  if (!currentBooking) {
    return (
      <div className="max-w-3xl mx-auto p-12 text-center bg-white rounded-2xl border border-slate-200">
        <Heart className="w-10 h-10 text-rose-500 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-800">Chưa có chuyến đi nào hoàn thành để đánh giá</h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          Sau khi bạn kết thúc một chuyến đi du lịch quốc tế cùng VORA, hệ thống sẽ mở form khảo sát CSAT để bạn chia sẻ cảm nhận và nhận quà ưu đãi!
        </p>
      </div>
    );
  }

  const handleRatingChange = (category: keyof typeof ratings, value: number) => {
    setRatings(prev => ({ ...prev, [category]: value }));
  };

  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const feedback: CSATFeedback = {
      bookingId: currentBooking.id,
      tourId: currentBooking.tourId,
      ratingOverall: ratings.overall,
      ratingFlight: ratings.flight,
      ratingHotel: ratings.hotel,
      ratingGuide: ratings.guide,
      ratingImmigrationGuide: ratings.immigration,
      comment,
      createdAt: new Date().toISOString()
    };

    setSubmitError('');
    setIsSubmitting(true);
    try {
      await submitCSAT(feedback);
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Không thể lưu đánh giá.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Title */}
      <div className="pb-6 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-500">
          <Sparkles className="w-4 h-4" />
          <span>Khép Lại Chuyến Đi Với Nụ Cười Hài Lòng</span>
          <span aria-hidden="true">·</span>
          <span>Đánh Giá Chất Lượng Dịch Vụ (CSAT)</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 mt-1">
          Khảo Sát Độ Hài Lòng Khách Hàng VORA
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Ý kiến của bạn là động lực để VORA tiếp tục hoàn thiện trải nghiệm du lịch quốc tế tự túc trọn gói.
        </p>
      </div>

      {isSubmitted ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-6 shadow-sm">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Cảm Ơn Bạn Đã Đồng Hành Cùng VORA!
            </h3>
            <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">
              Đánh giá của bạn đã được ghi nhận vào lịch sử du lịch. Chúc bạn có thêm nhiều hành trình khám phá thế giới tuyệt vời!
            </p>
          </div>

          {/* Reward Voucher Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-indigo-500/10 border border-amber-300 max-w-md mx-auto space-y-2 text-left">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
              <Gift className="w-4 h-4 text-amber-600" />
              <span>Quà Tặng Tri Ân Từ VORA</span>
            </div>
            <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-amber-200">
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase">Mã Giảm Giá 500.000 ₫ Cho Chuyến Tiếp Theo</div>
                <div className="text-sm font-black font-mono text-indigo-700">VORA-THANKYOU-500K</div>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                +500 Điểm Thưởng
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Mã voucher đã tự động lưu vào ví ưu đãi trong hồ sơ cá nhân của bạn.
            </p>
          </div>

          {onDone && (
            <button
              onClick={onDone}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors inline-flex items-center gap-1.5"
            >
              <span>Xem Hồ Sơ & Lịch Sử Chuyến Đi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        {submitError && <p role="alert" className="text-sm text-rose-600">{submitError}</p>}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          {/* Trip Selector if multiple */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-slate-500 font-medium">Chuyến đi đánh giá:</span>
              <div className="font-bold text-slate-900 text-sm mt-0.5">{currentBooking.tourTitle}</div>
              <div className="text-slate-500 text-[11px] mt-0.5">
                Mã booking: {currentBooking.id} · Hoàn thành ngày: {currentBooking.returnDate}
              </div>
            </div>

            {completedBookings.length > 1 && (
              <select
                value={selectedBookingId}
                onChange={(e) => setSelectedBookingId(e.target.value)}
                className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700"
              >
                {completedBookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.destination} - {b.id}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Rating Categories */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Đánh Giá Từng Hạng Mục Của Gói Tour:
            </h3>

            {[
              { id: 'overall', label: '1. Mức độ hài lòng tổng quan chuyến đi' },
              { id: 'flight', label: '2. Trải nghiệm bay & xuất mã vé PNR tự động' },
              { id: 'hotel', label: '3. Chất lượng khách sạn trung tâm & tiện nghi' },
              { id: 'guide', label: '4. Sự hỗ trợ nhiệt tình của HDV bản địa & xe riêng' },
              { id: 'immigration', label: '5. Độ rõ ràng & hữu ích của Bộ cẩm nang tự khai báo nhập cảnh' }
            ].map((item) => {
              const currentScore = ratings[item.id as keyof typeof ratings];

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors"
                >
                  <span className="text-xs font-semibold text-slate-800">{item.label}</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => handleRatingChange(item.id as any, star)}
                        className="p-1 text-slate-300 hover:text-amber-400 focus:outline-none transition-colors"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= currentScore
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-2 tabular-nums">
                      {currentScore}/5
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comment text area */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Cảm Nhận Hoặc Góp Ý Của Bạn:
            </label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:outline-none"
              placeholder="Chia sẻ trải nghiệm về chuyến đi, hướng dẫn viên hoặc thủ tục nhập cảnh..."
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
              <Gift className="w-4 h-4" />
              <span>Gửi đánh giá nhận ngay Voucher 500K + 500 điểm thưởng!</span>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Gửi Đánh Giá CSAT</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
