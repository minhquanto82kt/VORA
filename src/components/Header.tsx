import React from 'react';
import { User, Compass, FileCheck2, Plane, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  currentTab: 'tours' | 'digital-package' | 'guidebook' | 'timeline' | 'csat';
  onSelectTab: (tab: 'tours' | 'digital-package' | 'guidebook' | 'timeline' | 'csat') => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onSelectTab, onOpenProfile }) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Brand Wordmark */}
          <button
            onClick={() => onSelectTab('tours')}
            className="flex items-center gap-2.5 text-left text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-sky-600 flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
              V
            </div>
            <div className="whitespace-nowrap shrink-0">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-900 to-slate-900 bg-clip-text text-transparent">
                VORA
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Du Lịch Tự Túc Trọn Gói
              </span>
            </div>
          </button>

          {/* Zone 2: Navigation Links (Single-line whitespace-nowrap) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              onClick={() => onSelectTab('tours')}
              className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                currentTab === 'tours'
                  ? 'text-indigo-600 border-indigo-600 font-semibold'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Chọn Tour & Gom Gói
            </button>
            <button
              onClick={() => onSelectTab('guidebook')}
              className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 flex items-center gap-1.5 ${
                currentTab === 'guidebook'
                  ? 'text-indigo-600 border-indigo-600 font-semibold'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              <FileCheck2 className="w-4 h-4 text-emerald-600" />
              <span>Cẩm Nang Nhập Cảnh 100%</span>
            </button>
            <button
              onClick={() => onSelectTab('digital-package')}
              className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 flex items-center gap-1.5 ${
                currentTab === 'digital-package'
                  ? 'text-indigo-600 border-indigo-600 font-semibold'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              <span>Hồ Sơ Du Lịch Số</span>
            </button>
            <button
              onClick={() => onSelectTab('timeline')}
              className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 flex items-center gap-1.5 ${
                currentTab === 'timeline'
                  ? 'text-indigo-600 border-indigo-600 font-semibold'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              <Plane className="w-4 h-4 text-sky-600" />
              <span>Xách Balo & Nhắc Nhở</span>
            </button>
            <button
              onClick={() => onSelectTab('csat')}
              className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 flex items-center gap-1.5 ${
                currentTab === 'csat'
                  ? 'text-indigo-600 border-indigo-600 font-semibold'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Đánh Giá CSAT</span>
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action (User Profile & Account) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 transition-colors text-slate-800 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 whitespace-nowrap shrink-0"
              title="Quản lý hồ sơ và người đồng hành"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.fullName}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-slate-200"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                  {user ? user.fullName.charAt(0) : <User className="w-3.5 h-3.5" />}
                </div>
              )}
              <span className="max-w-[130px] truncate text-slate-700">
                {user ? user.fullName : 'Tài Khoản & Hồ Sơ'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
