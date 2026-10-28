import React, { useState, useEffect } from 'react';
import {
  UserRound, Compass, FileText, PlaneTakeoff, Menu, X, ChevronDown,
  Headset, CalendarDays, PackageCheck, MapPin, BadgePercent, CircleHelp, Info
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type AppTab = 'tours' | 'sales' | 'digital-package' | 'guidebook' | 'timeline' | 'csat' | 'guide-services' | 'support' | 'about';

interface HeaderProps {
  currentTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenProfile: () => void;
}

const navItems: { id: AppTab; label: string; shortLabel: string; icon: React.ElementType; group?: 'primary' | 'secondary' }[] = [
  { id: 'tours', label: 'Khám phá', shortLabel: 'Tour', icon: Compass, group: 'primary' },
  { id: 'guide-services', label: 'HDV & hỗ trợ', shortLabel: 'HDV', icon: MapPin, group: 'primary' },
  { id: 'digital-package', label: 'Chuyến đi của tôi', shortLabel: 'Chuyến đi', icon: PackageCheck, group: 'primary' },
  { id: 'guidebook', label: 'Cẩm nang', shortLabel: 'Cẩm nang', icon: FileText, group: 'primary' },
  { id: 'sales', label: 'Ưu đãi', shortLabel: 'Ưu đãi', icon: BadgePercent, group: 'secondary' },
  { id: 'timeline', label: 'Lịch trình', shortLabel: 'Lịch trình', icon: CalendarDays, group: 'secondary' },
  { id: 'support', label: 'Q&A', shortLabel: 'Q&A', icon: CircleHelp, group: 'secondary' },
  { id: 'about', label: 'Về chúng tôi', shortLabel: 'Về VORA', icon: Info, group: 'secondary' },
  { id: 'csat', label: 'Đánh giá', shortLabel: 'Đánh giá', icon: Headset, group: 'secondary' },
];

const primaryNavItems = navItems.filter((i) => i.group === 'primary');

export const Header: React.FC<HeaderProps> = ({ currentTab, onSelectTab, onOpenProfile }) => {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [mobileMenuOpen]);

  const navigate = (tab: AppTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy-950 text-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-8 flex items-center justify-between gap-3 text-[11px] sm:text-xs">
          <p className="flex items-center gap-2">
            <PlaneTakeoff className="w-3.5 h-3.5 text-gold-300" />
            <span>VORA · Lên kế hoạch chuyến đi, gọn trong một nơi</span>
          </p>
          <button
            onClick={() => navigate('guidebook')}
            className="hidden sm:inline-flex items-center gap-1.5 text-gold-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
          >
            Cẩm nang trước chuyến đi <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] flex items-center justify-between gap-4">
            <button
              onClick={() => navigate('tours')}
              aria-label="Về trang khám phá tour VORA"
              className="flex items-center gap-3 text-left shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <img
                src="/VORA-logo.webp"
                alt="VORA Travel"
                className="block h-16 sm:h-[68px] w-auto max-w-[240px] object-contain"
              />
            </button>

            <nav aria-label="Điều hướng chính" className="hidden lg:flex h-full min-w-0 flex-1 items-center justify-center gap-0.5">
              {primaryNavItems.map((item) => {
                const active = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative h-full px-2.5 xl:px-3 flex items-center gap-1.5 text-xs xl:text-[13px] font-semibold whitespace-nowrap transition-colors after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[3px] after:rounded-t-full after:transition-colors ${
                      active
                        ? 'text-navy-950 after:bg-gold-300'
                        : 'text-slate-600 hover:text-navy-950 after:bg-transparent'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${active ? 'text-gold-500' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onOpenProfile}
                className="hidden sm:flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2 hover:border-gold-300 hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                title="Mở tài khoản và hồ sơ hành khách"
              >
                <span className="w-8 h-8 rounded-full bg-slate-100 text-navy-950 flex items-center justify-center overflow-hidden ring-1 ring-gold-100">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : user?.fullName ? (
                    <span className="text-xs font-bold">{user.fullName.charAt(0).toUpperCase()}</span>
                  ) : (
                    <UserRound className="w-4 h-4" />
                  )}
                </span>
                <span className="text-left max-w-28">
                  <span className="block text-xs font-bold text-slate-800 truncate">{user?.fullName || 'Tài khoản'}</span>
                  <span className="block text-[10px] text-slate-600">Hồ sơ của tôi</span>
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                onClick={onOpenProfile}
                aria-label="Mở tài khoản"
                className="sm:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              >
                <UserRound className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
                aria-expanded={mobileMenuOpen}
                className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 lg:hidden"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile menu with overlay */}
          {mobileMenuOpen && (
            <>
              <div
                className="fixed inset-0 top-[calc(2rem+72px)] bg-black/40 z-30 lg:hidden"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
              />
              <nav
                aria-label="Điều hướng di động"
                className="relative z-40 pb-5 pt-3 border-t border-slate-100 bg-white lg:hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {navItems.map((item) => {
                    const active = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(item.id)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-colors ${
                          active ? 'bg-slate-100 text-navy-950' : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                            active ? 'bg-white text-gold-500 shadow-sm' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <item.icon className="w-4 h-4" />
                        </span>
                        <span>{item.label}</span>
                        {active && (
                          <span className="ml-auto text-[10px] uppercase tracking-wider text-gold-500">
                            Đang xem
                          </span>
                        )}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenProfile();
                    }}
                    className="sm:hidden flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <span className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
                      <UserRound className="w-4 h-4" />
                    </span>
                    Tài khoản & hồ sơ hành khách
                  </button>
                </div>
              </nav>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
