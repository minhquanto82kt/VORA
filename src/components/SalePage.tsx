import React, { useMemo, useState } from 'react';
import {
  ArrowRight, BadgePercent, CalendarClock, CheckCircle2, ChevronDown,
  CircleHelp, MapPin, Search, ShieldCheck, Sparkles, Tag
} from 'lucide-react';
import type { TourPackage } from '../types';

interface SalePageProps {
  tours: TourPackage[];
  onBookNow: (tour: TourPackage) => void;
}

const DISCOUNT_RATES = [10, 12, 15, 8, 10, 12];

const formatPrice = (price: number) =>
  new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(price) + ' ₫';

export const SalePage: React.FC<SalePageProps> = ({ tours, onBookNow }) => {
  const [destination, setDestination] = useState('Tất cả điểm đến');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const destinations = useMemo(
    () => ['Tất cả điểm đến', ...Array.from(new Set(tours.map((tour) => tour.destination)))],
    [tours]
  );

  const offers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('vi-VN');
    return tours
      .map((tour, index) => {
        const discount = DISCOUNT_RATES[index % DISCOUNT_RATES.length];
        return { tour, discount, previewPrice: Math.round((tour.pricePerPerson * (100 - discount)) / 100) };
      })
      .filter(({ tour }) => destination === 'Tất cả điểm đến' || tour.destination === destination)
      .filter(({ tour }) => !normalizedQuery || `${tour.title} ${tour.destination} ${tour.tagline}`.toLocaleLowerCase('vi-VN').includes(normalizedQuery))
      .sort((a, b) => {
        if (sort === 'price-low') return a.previewPrice - b.previewPrice;
        if (sort === 'discount') return b.discount - a.discount;
        return 0;
      });
  }, [tours, destination, query, sort]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0C1B2E]">
      <section className="relative isolate overflow-hidden bg-[#0C1B2E] text-white">
        <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#C4A35A]/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8BD82]/35 bg-white/[0.06] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#E7D3A5]">
              <Sparkles className="h-4 w-4" /> VORA · Ưu đãi du lịch
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Đi xa hơn, <span className="text-[#D8BD82]">chi tiêu thông minh hơn.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Khám phá các hành trình Trung Quốc, Nhật Bản và Hàn Quốc. So sánh giá tham khảo, xem mức ưu đãi minh họa và gửi yêu cầu để được xác nhận điều kiện trước khi đặt.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#sale-offers" className="inline-flex items-center gap-2 rounded-xl bg-[#D8BD82] px-5 py-3 text-sm font-extrabold text-[#0C1B2E] transition hover:bg-[#E8D5A8]">
                Khám phá ưu đãi <ArrowRight className="h-4 w-4" />
              </a>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-xs font-semibold text-slate-200">
                <ShieldCheck className="h-4 w-4 text-emerald-300" /> Xác nhận trước khi thanh toán
              </div>
            </div>
            <div className="mt-9 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-6">
              <div><p className="text-xl font-black text-white">03</p><p className="mt-1 text-[11px] leading-4 text-slate-400">Điểm đến nổi bật</p></div>
              <div><p className="text-xl font-black text-white">Linh hoạt</p><p className="mt-1 text-[11px] leading-4 text-slate-400">Chọn hành trình phù hợp</p></div>
              <div><p className="text-xl font-black text-white">Rõ ràng</p><p className="mt-1 text-[11px] leading-4 text-slate-400">Giá và điều kiện cần xác nhận</p></div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl">
              <img src={tours[0]?.image || '/VORA-logo.webp'} alt={tours[0]?.destination ? `Khám phá ${tours[0].destination}` : 'VORA Travel'} className="h-64 w-full rounded-2xl object-cover sm:h-80" />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-[#0C1B2E]/85 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E7D3A5]"><Tag className="h-4 w-4" /> GỢI Ý HÀNH TRÌNH</div>
                <p className="mt-2 text-lg font-extrabold">{tours[0]?.title || 'Hành trình tiếp theo của bạn'}</p>
                <p className="mt-1 text-xs text-slate-300">Giá và dịch vụ thực tế được xác nhận theo ngày khởi hành.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { icon: BadgePercent, title: 'Ưu đãi dễ so sánh', text: 'Xem giá tham khảo và mức giảm minh họa ngay trên từng hành trình.' },
            { icon: CalendarClock, title: 'Linh hoạt theo lịch đi', text: 'Ngày khởi hành và khả năng cung ứng cần được xác nhận trước khi đặt.' },
            { icon: CircleHelp, title: 'Thông tin minh bạch', text: 'Không coi giá mô phỏng là cam kết giá bán hoặc chương trình đang chạy.' },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 rounded-2xl border border-[#E4E0D7] bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0EDE5] text-[#9F7D35]"><item.icon className="h-5 w-5" /></span>
              <div><h2 className="text-sm font-extrabold">{item.title}</h2><p className="mt-1 text-xs leading-5 text-slate-500">{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="sale-offers" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9F7D35]">Chọn chuyến đi của bạn</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Hành trình đang được quan tâm</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Tìm theo điểm đến hoặc sắp xếp theo giá để chọn hành trình phù hợp ngân sách.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm tour..." aria-label="Tìm tour ưu đãi" className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-3 text-sm outline-none transition focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 sm:w-52" />
            </label>
            <label className="relative block">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select value={destination} onChange={(event) => setDestination(event.target.value)} aria-label="Lọc theo điểm đến" className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-9 text-sm outline-none transition focus:border-[#C4A35A] sm:w-48">
                {destinations.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </label>
            <label className="relative block">
              <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sắp xếp ưu đãi" className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-3 pr-9 text-sm outline-none transition focus:border-[#C4A35A] sm:w-44">
                <option value="featured">Gợi ý</option>
                <option value="price-low">Giá thấp đến cao</option>
                <option value="discount">Mức giảm cao nhất</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </label>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900" role="note">
          <CircleHelp className="mt-0.5 h-4 w-4 shrink-0" />
          <p><strong>Lưu ý:</strong> Tỷ lệ giảm và giá sau giảm trên trang này là dữ liệu minh họa để hoàn thiện giao diện, chưa phải khuyến mãi đã được nhà cung cấp xác nhận. Giá cuối cùng, ngày áp dụng, số lượng chỗ và điều kiện đi kèm sẽ được xác minh trước khi thanh toán.</p>
        </div>

        {offers.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <Search className="mx-auto h-8 w-8 text-slate-300" />
            <h3 className="mt-3 text-base font-bold">Chưa tìm thấy hành trình phù hợp</h3>
            <p className="mt-1 text-sm text-slate-500">Thử từ khóa khác hoặc chọn tất cả điểm đến.</p>
            <button type="button" onClick={() => { setQuery(''); setDestination('Tất cả điểm đến'); }} className="mt-4 rounded-lg bg-[#0C1B2E] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#142C45]">Xóa bộ lọc</button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {offers.map(({ tour, discount, previewPrice }) => (
              <article key={tour.id} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D8BD82] hover:shadow-xl">
                <div className="relative aspect-[5/3] overflow-hidden bg-slate-100">
                  <img src={tour.image} alt={tour.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1B2E]/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-[#C4A35A] px-3 py-1.5 text-xs font-black text-[#0C1B2E]"><BadgePercent className="h-4 w-4" /> -{discount}% mẫu</span>
                  <span className="absolute bottom-4 left-4 rounded-md border border-white/20 bg-black/30 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">{tour.destination} · {tour.duration}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-extrabold leading-snug text-slate-900">{tour.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{tour.tagline}</p>
                  <div className="mt-5 rounded-xl bg-[#FAF9F6] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Giá tham khảo / người</p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-black tabular-nums text-[#0C1B2E]">{formatPrice(previewPrice)}</span>
                      <span className="text-xs text-slate-400 line-through">{formatPrice(tour.pricePerPerson)}</span>
                    </div>
                    <p className="mt-1 text-[11px] font-semibold text-emerald-700">Tiết kiệm minh họa {formatPrice(tour.pricePerPerson - previewPrice)}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> Tư vấn điều kiện và lịch khởi hành</div>
                  <button type="button" onClick={() => onBookNow(tour)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#142C45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A35A] focus-visible:ring-offset-2">
                    Yêu cầu tư vấn ưu đãi <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
