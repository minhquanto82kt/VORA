import React from 'react';
import { ArrowRight, CalendarDays, MapPin, Route, Star } from 'lucide-react';
import { TourPackage } from '../types';

interface TourCardProps {
  tour: TourPackage;
  onViewDetail: (tour: TourPackage) => void;
  onBookNow: (tour: TourPackage) => void;
}

export const TourCard: React.FC<TourCardProps> = ({ tour, onViewDetail, onBookNow }) => {
  const formatPrice = (price: number) => new Intl.NumberFormat('vi-VN').format(price) + ' ₫';
  const highlights = tour.highlights.slice(0, 2);

  return (
    <article className="group flex h-full min-h-[430px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-200 hover:shadow-xl hover:shadow-slate-900/10">
      <button
        type="button"
        onClick={() => onViewDetail(tour)}
        className="relative block aspect-[5/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold-400"
        aria-label={`Xem chi tiết hành trình ${tour.title}`}
      >
        <img
          src={tour.image}
          alt={tour.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081421]/85 via-[#081421]/10 to-black/10" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#081421]/65 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-gold-200" aria-hidden="true" />
          {tour.destination}
        </span>
        {tour.reviewCount > 0 && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-xs font-bold text-slate-800 shadow-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span>{tour.rating.toFixed(1)}</span>
            <span className="font-normal text-slate-500">({tour.reviewCount})</span>
          </span>
        )}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-200">
            <Route className="h-3.5 w-3.5" aria-hidden="true" />
            Lịch trình tự túc tham khảo
          </p>
          <p className="text-sm font-semibold text-white">{tour.duration}</p>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-5">
        <div className="flex-1">
          <h3 className="mb-2 line-clamp-2 text-base font-bold leading-snug text-navy-950 transition-colors group-hover:text-gold-600 sm:text-[17px]">
            {tour.title}
          </h3>
          <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">{tour.tagline}</p>

          <div className="mb-4 rounded-xl bg-[#FAF9F6] p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700">
              <CalendarDays className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              {tour.itinerary.length} ngày gợi ý
            </div>
            {highlights.length > 0 && (
              <ul className="space-y-1.5">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-xs leading-5 text-slate-600">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
                    <span className="line-clamp-2">{highlight}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-auto border-t border-slate-100 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Ngân sách dự kiến / người</p>
          <p className="mt-1 text-xl font-extrabold tracking-tight text-navy-950 tabular-nums">
            {formatPrice(tour.pricePerPerson)}
          </p>
          <p className="mt-1 text-[11px] leading-5 text-slate-500">Mức tham khảo; cần kiểm tra chi phí thực tế trước khi đi.</p>

          <div className="mt-4 grid grid-cols-[0.85fr_1.15fr] gap-2">
            <button
              type="button"
              onClick={() => onViewDetail(tour)}
              className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              Xem hành trình
            </button>
            <button
              type="button"
              onClick={() => onBookNow(tour)}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-navy-950 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
            >
              Gửi yêu cầu <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
