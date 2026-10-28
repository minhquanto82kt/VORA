import React from 'react';
import { Plane, Building, Car, UserCheck, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { TourPackage } from '../types';

interface TourCardProps {
  tour: TourPackage;
  onViewDetail: (tour: TourPackage) => void;
  onBookNow: (tour: TourPackage) => void;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, onViewDetail, onBookNow }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-gold-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col h-full min-h-[420px]">
      {/* Product Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 shrink-0">
        <img
          src={tour.image}
          alt={tour.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute top-3 left-3 text-xs font-semibold text-white bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md">
          {tour.destination} · {tour.duration}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1 text-xs font-bold text-white bg-black/40 backdrop-blur-md px-2 py-1 rounded-md">
          {tour.reviewCount > 0 ? (
            <>
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
              <span className="tabular-nums">{tour.rating.toFixed(1)}</span>
              <span className="text-white/80 font-normal">({tour.reviewCount})</span>
            </>
          ) : (
            <span>Chưa có đánh giá</span>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="text-xs font-medium text-emerald-300 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Cẩm nang tham khảo · đối chiếu nguồn chính thức</span>
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-base font-bold text-navy-950 group-hover:text-gold-600 transition-colors line-clamp-2 leading-snug mb-2">
            {tour.title}
          </h3>
          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
            {tour.tagline}
          </p>

          <div className="space-y-1.5 py-3 border-y border-slate-100 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <Plane className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug">
                <strong className="font-semibold">Vé bay:</strong> {tour.flight.airline} khứ hồi ({tour.flight.baggage})
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Building className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug">
                <strong className="font-semibold">Khách sạn:</strong> {tour.hotel.name} ({tour.hotel.roomType})
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Car className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug">
                <strong className="font-semibold">Di chuyển:</strong> {tour.transfer.vehicleType} (cần xác nhận)
              </span>
            </div>
            <div className="flex items-start gap-2">
              <UserCheck className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="leading-snug">
                <strong className="font-semibold">HDV:</strong> {tour.guide.name} ({tour.guide.languages.join(', ')})
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & CTA — stack on mobile */}
        <div className="mt-4 pt-1 flex flex-col gap-3">
          <div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Giá tham khảo</div>
            <div className="text-lg font-extrabold text-navy-950 tabular-nums">
              {formatPrice(tour.pricePerPerson)}
              <span className="text-xs font-normal text-slate-600 ml-1">/người</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => onViewDetail(tour)}
              className="flex-1 px-3 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              Xem chi tiết
            </button>
            <button
              onClick={() => onBookNow(tour)}
              className="flex-1 px-3.5 py-2.5 text-xs font-semibold text-white bg-navy-950 hover:bg-navy-800 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
            >
              <span>Yêu cầu đặt tour</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
