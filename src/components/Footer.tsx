import React from 'react';
import {
  Compass, FileText, PackageCheck, CalendarDays,
  Headset, ArrowUpRight, ShieldCheck, MapPin, Sparkles, UserRound, BadgePercent
} from 'lucide-react';

type AppTab = 'tours' | 'sales' | 'digital-package' | 'guidebook' | 'timeline' | 'csat' | 'guide-services';

interface FooterProps {
  onSelectTab: (tab: AppTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  const navigate = (tab: AppTab) => {
    onSelectTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linkClass = 'group inline-flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-[#D8BD82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD82] rounded-sm';

  return (
    <footer className="relative mt-20 overflow-hidden bg-[#0B1726] text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-[#0B1726] via-[#C4A35A] to-[#F0EDE5]" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C4A35A]/[0.06] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-7 pt-12 sm:px-8 sm:pt-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="max-w-sm text-sm leading-7 text-slate-400">Lên kế hoạch chuyến đi, khám phá dịch vụ và chuẩn bị hành trang cần thiết — trong một trải nghiệm rõ ràng, dễ theo dõi.</p>
            <a href="https://www.facebook.com/profile.php?id=61595092066212" target="_blank" rel="noopener noreferrer" aria-label="Theo dõi VORA trên Facebook" className="mt-5 inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.035] px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-[#D8BD82]/50 hover:text-[#D8BD82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD82]"><img src="/facebook-icon.svg" alt="" aria-hidden="true" className="h-4 w-4 shrink-0" />Theo dõi VORA trên Facebook <ArrowUpRight className="h-3.5 w-3.5" /></a>
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D8BD82]" />
              <div>
                <p className="text-sm font-semibold text-slate-100">Đặt dịch vụ có thông tin rõ ràng</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Kiểm tra giá, điều kiện và xác nhận của nhà cung cấp trước khi giao dịch. Các bước mô phỏng trên website không thay thế xác nhận dịch vụ thực tế.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 lg:pl-3">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">Khám phá</h2>
            <ul className="space-y-4">
              <li><button type="button" onClick={() => navigate('tours')} className={linkClass}><Compass className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Khám phá tour</button></li>
              <li><button type="button" onClick={() => navigate('sales')} className={linkClass}><BadgePercent className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Ưu đãi du lịch</button></li>
              <li><button type="button" onClick={() => navigate('guide-services')} className={linkClass}><UserRound className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />HDV & hỗ trợ tự túc</button></li>
              <li><button type="button" onClick={() => navigate('guidebook')} className={linkClass}><FileText className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Cẩm nang du lịch</button></li>
              <li><button type="button" onClick={() => navigate('timeline')} className={linkClass}><CalendarDays className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Lịch trình</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">Quản lý chuyến đi</h2>
            <ul className="space-y-4">
              <li><button type="button" onClick={() => navigate('digital-package')} className={linkClass}><PackageCheck className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Đơn & hồ sơ</button></li>
              <li><button type="button" onClick={() => navigate('csat')} className={linkClass}><Headset className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Đánh giá dịch vụ</button></li>
              <li><button type="button" onClick={() => navigate('guidebook')} className={linkClass}><Sparkles className="h-4 w-4 text-slate-500 transition-colors group-hover:text-[#D8BD82]" />Chuẩn bị khởi hành</button></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">Trước khi bạn đặt</h2>
            <p className="max-w-md text-sm leading-7 text-slate-400">Đọc kỹ lịch trình, dịch vụ bao gồm, khoản phụ thu và chính sách đổi hoặc hủy. Điều kiện có thể khác nhau tùy tour và nhà cung cấp.</p>
            <button type="button" onClick={() => navigate('guidebook')} className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#C4A35A]/40 px-4 py-3 text-sm font-semibold text-[#D8BD82] transition-all hover:border-[#D8BD82] hover:bg-[#C4A35A]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD82]">
              Xem cẩm nang du lịch <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-slate-500"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />Thông tin liên hệ chính thức sẽ được cập nhật sau khi xác minh.</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VORA. Dự án học thuật.</p>
          <p className="max-w-2xl leading-5 sm:text-right">Nội dung mang tính tham khảo. Vui lòng xác minh thông tin và điều kiện dịch vụ với nhà cung cấp trước khi giao dịch thực tế.</p>
        </div>
      </div>
    </footer>
  );
};