import React from 'react';
import {
  PlaneTakeoff, Compass, FileText, PackageCheck, CalendarDays,
  Headset, ArrowUpRight, ShieldCheck
} from 'lucide-react';

type AppTab = 'tours' | 'digital-package' | 'guidebook' | 'timeline' | 'csat';

interface FooterProps {
  onSelectTab: (tab: AppTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  const navigate = (tab: AppTab) => {
    onSelectTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      <div className="h-1 bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-400" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10">
          <div className="lg:col-span-5">
            <button onClick={() => navigate('tours')} className="inline-flex items-center gap-3 text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-950/40">V</span>
              <span><span className="block text-2xl leading-7 font-black tracking-tight text-white">VORA<span className="text-sky-400">.</span></span><span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400 mt-1">Travel made clearer</span></span>
            </button>
            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">Khám phá tour, quản lý hồ sơ chuyến đi và chuẩn bị thông tin cần thiết trước ngày khởi hành — tập trung trong một giao diện.</p>
            <div className="mt-5 inline-flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 max-w-md">
              <ShieldCheck className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
              <div><p className="text-sm font-semibold text-white">Minh bạch thông tin</p><p className="text-xs leading-5 text-slate-400 mt-1">Vui lòng kiểm tra trạng thái đơn và xác nhận từ nhà cung cấp. Nội dung mô phỏng trong bản demo không thay thế vé hoặc xác nhận dịch vụ thực tế.</p></div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">Khám phá</h2>
            <ul className="space-y-3">
              <li><button onClick={() => navigate('tours')} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"><Compass className="w-4 h-4" />Khám phá tour</button></li>
              <li><button onClick={() => navigate('guidebook')} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"><FileText className="w-4 h-4" />Cẩm nang du lịch</button></li>
              <li><button onClick={() => navigate('timeline')} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"><CalendarDays className="w-4 h-4" />Lịch trình</button></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">Chuyến đi</h2>
            <ul className="space-y-3">
              <li><button onClick={() => navigate('digital-package')} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"><PackageCheck className="w-4 h-4" />Đơn & hồ sơ</button></li>
              <li><button onClick={() => navigate('csat')} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"><Headset className="w-4 h-4" />Đánh giá dịch vụ</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-4">Hỗ trợ & lưu ý</h2>
            <p className="text-sm leading-6 text-slate-400">Trước khi đặt dịch vụ, hãy đọc kỹ giá, điều kiện áp dụng, chính sách đổi/hủy và các khoản phụ thu của từng tour.</p>
            <button onClick={() => navigate('guidebook')} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-white transition-colors">Mở cẩm nang chuẩn bị chuyến đi <ArrowUpRight className="w-4 h-4" /></button>
            <p className="mt-4 text-xs leading-5 text-slate-500">Thông tin liên hệ chính thức sẽ được bổ sung sau khi được xác minh. Không sử dụng thông tin liên hệ minh họa cho giao dịch thực tế.</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} VORA. Bản quyền thuộc về chủ sở hữu tương ứng.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Website dự án học thuật</span><span className="hidden sm:inline text-slate-700">•</span><span>Thông tin cần xác minh trước khi giao dịch thật</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
