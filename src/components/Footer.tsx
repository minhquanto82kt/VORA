import React from 'react';
import { ShieldCheck, PhoneCall, Mail, Globe, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand & Security Commitment */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-extrabold text-base">
                V
              </div>
              <span className="text-xl font-bold text-white tracking-tight">VORA Travel</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              Nền tảng du lịch quốc tế tự túc tiên phong gom trọn Vé máy bay, Khách sạn trung tâm, Xe đưa đón riêng, Hướng dẫn viên bản địa và Bộ công cụ tự khai báo nhập cảnh số chuẩn 100%.
            </p>
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 max-w-md">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-white">Cam kết Bảo mật Dữ liệu Hộ chiếu 100%</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Khách chủ động tự khai trên cổng chính thức của nước sở tại thông qua cẩm nang dịch thuật chuẩn của VORA, không qua bên thứ ba, loại bỏ hoàn toàn nguy cơ lộ lọt thông tin cá nhân.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">Điểm Đến Yêu Thích</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Tour Tự Túc Singapore (4N3Đ)
              </li>
              <li className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Tour Tự Túc Hàn Quốc: Seoul & Nami (5N4Đ)
              </li>
              <li className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Tour Tự Túc Nhật Bản: Tokyo & Phú Sĩ (5N4Đ)
              </li>
              <li className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Bộ Hướng Dẫn SG Arrival Card / Visit Japan Web
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">Hỗ Trợ Khách Hàng 24/7</h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Hotline: 1900 6868 (Phím 1)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Email: support@vora.travel</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Trụ sở: Tòa nhà Landmark 81, TP. Hồ Chí Minh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 VORA International Travel Platform. Mọi quyền được bảo lưu.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Điều khoản dịch vụ</span>
            <span aria-hidden="true">·</span>
            <span>Chính sách bảo mật</span>
            <span aria-hidden="true">·</span>
            <span>Quy trình giải quyết khiếu nại</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
