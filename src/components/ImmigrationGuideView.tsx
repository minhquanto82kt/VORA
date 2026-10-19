import React, { useState } from 'react';
import {
  ShieldCheck, ExternalLink, CheckCircle2, AlertTriangle, FileText,
  Lock, BookOpen, Globe2, Clock3
} from 'lucide-react';
import { ARRIVAL_PROCEDURES } from '../data/arrivalProcedures';

export const ImmigrationGuideView: React.FC = () => {
  const [selectedCountryCode, setSelectedCountryCode] = useState('CN');
  const selected = ARRIVAL_PROCEDURES.find(
    (item) => item.countryCode === selectedCountryCode
  ) ?? ARRIVAL_PROCEDURES[0];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <header className="pb-6 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
          <BookOpen className="w-4 h-4" />
          <span>CẨM NANG DU LỊCH SỐ VORA</span>
          <span aria-hidden="true">·</span>
          <span>NGUỒN CHÍNH THỨC</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
          Hướng Dẫn Khai Báo Nhập Cảnh Trực Tuyến
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">
          Chọn quốc gia để xem cổng khai báo chính thức, thời điểm thực hiện và các bước chuẩn bị.
          VORA hướng dẫn bạn tự khai báo trên website của cơ quan chức năng; không thu thập ảnh hộ chiếu
          và không thay thế tư vấn visa hoặc quyết định nhập cảnh của cơ quan biên phòng.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ARRIVAL_PROCEDURES.map((item) => (
          <button
            key={item.countryCode}
            type="button"
            onClick={() => setSelectedCountryCode(item.countryCode)}
            aria-pressed={selectedCountryCode === item.countryCode}
            className={`text-left p-5 rounded-2xl border transition-all ${
              selectedCountryCode === item.countryCode
                ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold tracking-widest text-slate-500">{item.countryCode}</span>
              {selectedCountryCode === item.countryCode && (
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
              )}
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 mt-2">{item.country}</h2>
            <p className="text-xs font-semibold text-indigo-700 mt-1">{item.systemName}</p>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.authority}</p>
          </button>
        ))}
      </div>

      <section className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Cổng thông tin chính thức</span>
              </div>
              <h2 className="text-2xl font-black mt-2">{selected.systemName}</h2>
              <p className="text-sm text-slate-300 mt-1">{selected.authority}</p>
              <p className="text-sm text-slate-100 mt-4 leading-relaxed">{selected.purpose}</p>
            </div>
            <a
              href={selected.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors"
            >
              Mở website chính thức
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-5 sm:p-8">
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-indigo-950">
                <Clock3 className="w-4 h-4" />
                Thời điểm khai báo
              </div>
              <p className="text-sm text-indigo-950 mt-2 leading-relaxed">{selected.timeframe}</p>
            </div>

            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                Các bước chuẩn bị
              </h3>
              <ol className="mt-4 space-y-3">
                {selected.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="rounded-xl border border-amber-200 bg-amber-50 p-4 h-fit">
            <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Lưu ý quan trọng
            </h3>
            <ul className="mt-3 space-y-3">
              {selected.notes.map((note) => (
                <li key={note} className="text-xs leading-relaxed text-amber-950 flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-emerald-100 p-2 text-emerald-800">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">Bảo vệ thông tin cá nhân</h3>
            <p className="text-sm text-emerald-950 mt-1 leading-relaxed">
              Chỉ nhập số hộ chiếu, ngày sinh, thông tin chuyến bay và địa chỉ lưu trú trên đúng cổng chính thức.
              Không gửi ảnh hộ chiếu qua khung chat hoặc biểu mẫu không cần thiết của bên thứ ba.
            </p>
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-500 leading-relaxed">
        Thông tin trên trang là hướng dẫn tham khảo, có thể thay đổi theo quy định của từng quốc gia.
        Hoàn thành tờ khai không đồng nghĩa được cấp visa hoặc chắc chắn được nhập cảnh. Hãy kiểm tra lại
        hướng dẫn của cơ quan chức năng trước mỗi chuyến đi.
      </p>
    </div>
  );
};
