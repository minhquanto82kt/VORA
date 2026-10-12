import React, { useState } from 'react';
import {
  X, User, Users, ShieldCheck, Ticket, Award, Plus, Trash2,
  CheckCircle2, LogOut, ArrowRight, Sparkles, KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { Booking } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewBooking: (booking: Booking) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  onViewBooking
}) => {
  const { user, isAuthenticated, login, register, logout, updateProfile, addCompanion, removeCompanion } = useAuth();
  const { bookings } = useBooking();

  const [activeTab, setActiveTab] = useState<'profile' | 'companions' | 'history' | 'auth'>('profile');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  
  // Register form state
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassport, setRegPassport] = useState('');
  const [regPassportExpiry, setRegPassportExpiry] = useState('');

  // Profile edit state
  const [editFullName, setEditFullName] = useState(user?.fullName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editPassport, setEditPassport] = useState(user?.passportNumber || '');
  const [editPassportExpiry, setEditPassportExpiry] = useState(user?.passportExpiry || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // New Companion state
  const [showAddCompanion, setShowAddCompanion] = useState(false);
  const [compName, setCompName] = useState('');
  const [compRelation, setCompRelation] = useState('Vợ / Chồng');
  const [compPassport, setCompPassport] = useState('');
  const [compExpiry, setCompExpiry] = useState('');

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: editFullName,
      phone: editPhone,
      passportNumber: editPassport,
      passportExpiry: editPassportExpiry
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleAddCompanionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compName || !compPassport) return;
    addCompanion({
      fullName: compName.toUpperCase(),
      relation: compRelation,
      passportNumber: compPassport.toUpperCase(),
      passportExpiry: compExpiry || '2030-01-01',
      nationality: 'Việt Nam'
    });
    setCompName('');
    setCompPassport('');
    setCompExpiry('');
    setShowAddCompanion(false);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail) {
      login(loginEmail);
      setActiveTab('profile');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (regFullName && regEmail && regPassport) {
      register(regFullName, regEmail, regPhone, regPassport, regPassportExpiry);
      setActiveTab('profile');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/70 backdrop-blur-xs">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {isAuthenticated ? user?.fullName : 'Đăng Ký & Quản Lý Hồ Sơ VORA'}
              </h3>
              <p className="text-xs text-slate-500">
                {isAuthenticated
                  ? `Thành viên VORA · ${user?.rewardPoints || 0} Điểm thưởng`
                  : 'Lưu sẵn thông tin hộ chiếu để gom tour chỉ với 1 chạm'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        {isAuthenticated && (
          <div className="px-6 py-2 bg-slate-100/70 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                activeTab === 'profile'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hồ Sơ & Hộ Chiếu
            </button>
            <button
              onClick={() => setActiveTab('companions')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1.5 ${
                activeTab === 'companions'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Người Đồng Hành ({user?.companions.length || 0})</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1.5 ${
                activeTab === 'history'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Lịch Sử Chuyến Đi ({bookings.length})</span>
            </button>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* TAB: NOT LOGGED IN / AUTHENTICATION */}
          {(!isAuthenticated || activeTab === 'auth') && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center space-y-1">
                <h4 className="text-lg font-bold text-slate-900">
                  {authMode === 'login' ? 'Đăng Nhập Thành Viên' : 'Đăng Ký Tài Khoản VORA Mới'}
                </h4>
                <p className="text-xs text-slate-500">
                  {authMode === 'login'
                    ? 'Nhập email để truy cập hồ sơ du lịch số và các ưu đãi'
                    : 'Tạo tài khoản để lưu thông tin hộ chiếu và nhận ngay 500 điểm thưởng!'}
                </p>
              </div>

              {/* Mode switch */}
              <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
                <button
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-1.5 rounded-lg transition-colors ${
                    authMode === 'login' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Đăng Nhập
                </button>
                <button
                  onClick={() => setAuthMode('register')}
                  className={`flex-1 py-1.5 rounded-lg transition-colors ${
                    authMode === 'register' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Đăng Ký Mới (+500 Điểm)
                </button>
              </div>

              {/* Login Form */}
              {authMode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Email tài khoản</label>
                    <input
                      type="email"
                      required
                      placeholder="tominhquan.kt@gmail.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-colors"
                  >
                    Đăng Nhập Ngay
                  </button>

                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        login('tominhquan.kt@gmail.com', 'Tô Minh Quân');
                        setActiveTab('profile');
                      }}
                      className="text-xs text-indigo-600 hover:underline font-semibold"
                    >
                      ⚡ Đăng nhập nhanh với tài khoản Demo (Tô Minh Quân)
                    </button>
                  </div>
                </form>
              ) : (
                /* Registration Form */
                <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Họ và Tên (Theo Hộ Chiếu) *</label>
                    <input
                      type="text"
                      required
                      placeholder="VD: TO MINH QUAN"
                      value={regFullName}
                      onChange={(e) => setRegFullName(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none uppercase"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="email@example.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Số điện thoại *</label>
                      <input
                        type="tel"
                        required
                        placeholder="0908 123 456"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Số Hộ Chiếu *</label>
                      <input
                        type="text"
                        required
                        placeholder="VD: C8921472"
                        value={regPassport}
                        onChange={(e) => setRegPassport(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Hạn Hộ Chiếu *</label>
                      <input
                        type="date"
                        required
                        value={regPassportExpiry}
                        onChange={(e) => setRegPassportExpiry(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Hoàn Tất Đăng Ký & Nhận 500 Điểm</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 1: PROFILE MANAGEMENT */}
          {isAuthenticated && activeTab === 'profile' && user && (
            <div className="space-y-6">
              {/* Reward Points Strip */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 border border-indigo-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <div>
                    <span className="font-bold text-slate-900">Điểm Thưởng Tích Lũy VORA</span>
                    <p className="text-slate-500 text-[11px]">Được quy đổi trực tiếp giảm giá khi book tour</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-indigo-700 tabular-nums">{user.rewardPoints} Điểm</span>
                </div>
              </div>

              {/* Profile Details Edit Form */}
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <h4 className="font-bold text-slate-900 text-sm pb-1 border-b border-slate-100">
                  Thông Tin Cá Nhân & Hộ Chiếu Đã Lưu
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Họ và Tên</label>
                    <input
                      type="text"
                      required
                      value={editFullName}
                      onChange={(e) => setEditFullName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Email</label>
                    <input
                      type="email"
                      disabled
                      value={user.email}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500 cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Số điện thoại</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Quốc tịch</label>
                    <input
                      type="text"
                      disabled
                      value={user.nationality}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Số Hộ Chiếu Lưu Sẵn (Tự điền khi book)</label>
                    <input
                      type="text"
                      value={editPassport}
                      onChange={(e) => setEditPassport(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Ngày Hết Hạn Hộ Chiếu</label>
                    <input
                      type="date"
                      value={editPassportExpiry}
                      onChange={(e) => setEditPassportExpiry(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3">
                  {savedSuccess ? (
                    <span className="text-emerald-600 font-bold flex items-center gap-1 text-xs">
                      <CheckCircle2 className="w-4 h-4" /> Đã lưu thông tin hồ sơ!
                    </span>
                  ) : <div />}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={logout}
                      className="px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-lg font-bold text-xs flex items-center gap-1"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Đăng xuất</span>
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-xs transition-colors"
                    >
                      Lưu Thay Đổi
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: COMPANIONS (BẠN ĐỒNG HÀNH) */}
          {isAuthenticated && activeTab === 'companions' && user && (
            <div className="space-y-5 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Danh Sách Bạn Đồng Hành (Frequent Travelers)</h4>
                  <p className="text-slate-500">Lưu thông tin người thân để auto-fill khi đặt tour gia đình</p>
                </div>
                <button
                  onClick={() => setShowAddCompanion(!showAddCompanion)}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm Người Thân</span>
                </button>
              </div>

              {/* Add form */}
              {showAddCompanion && (
                <form onSubmit={handleAddCompanionSubmit} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="font-bold text-slate-900">Thêm Người Đồng Hành Mới</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Họ và tên (Theo hộ chiếu)</label>
                      <input
                        type="text"
                        required
                        placeholder="VD: NGUYEN THI B"
                        value={compName}
                        onChange={(e) => setCompName(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Mối quan hệ</label>
                      <select
                        value={compRelation}
                        onChange={(e) => setCompRelation(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Vợ / Chồng">Vợ / Chồng</option>
                        <option value="Con">Con</option>
                        <option value="Bố / Mẹ">Bố / Mẹ</option>
                        <option value="Bạn bè">Bạn bè</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Số Hộ Chiếu</label>
                      <input
                        type="text"
                        required
                        placeholder="VD: C9923145"
                        value={compPassport}
                        onChange={(e) => setCompPassport(e.target.value.toUpperCase())}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg uppercase bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Ngày Hết Hạn</label>
                      <input
                        type="date"
                        required
                        value={compExpiry}
                        onChange={(e) => setCompExpiry(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddCompanion(false)}
                      className="px-3 py-1.5 text-slate-600 hover:text-slate-900"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg"
                    >
                      Lưu Người Đồng Hành
                    </button>
                  </div>
                </form>
              )}

              {/* List */}
              <div className="space-y-3">
                {user.companions.map((comp) => (
                  <div
                    key={comp.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-xs">
                        {comp.fullName} <span className="font-normal text-slate-500">({comp.relation})</span>
                      </div>
                      <div className="text-slate-500 text-[11px] mt-0.5 font-mono">
                        Hộ chiếu: {comp.passportNumber} · Hạn: {comp.passportExpiry}
                      </div>
                    </div>
                    <button
                      onClick={() => removeCompanion(comp.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Xóa người đồng hành"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {user.companions.length === 0 && (
                  <div className="text-center py-6 text-slate-400">
                    Chưa có bạn đồng hành nào. Bấm "Thêm Người Thân" ở trên để lưu.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: BOOKING HISTORY */}
          {isAuthenticated && activeTab === 'history' && (
            <div className="space-y-4 text-xs">
              <h4 className="font-bold text-slate-900 text-sm pb-1 border-b border-slate-100">
                Lịch Sử Các Chuyến Đi Quốc Tế
              </h4>

              <div className="space-y-3">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-indigo-700">{b.id}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            b.status === 'upcoming'
                              ? 'bg-sky-50 text-sky-700 border border-sky-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {b.status === 'upcoming' ? 'Sắp Khởi Hành' : 'Đã Hoàn Thành'}
                        </span>
                      </div>
                      <div className="font-bold text-slate-900 text-xs mt-1">{b.tourTitle}</div>
                      <div className="text-slate-500 text-[11px] mt-0.5">
                        Ngày bay: {b.departureDate} · Mã PNR: <strong className="font-mono">{b.pnrCode}</strong> · Khách: {b.passengers.length} người
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          onViewBooking(b);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg transition-colors"
                      >
                        Xem E-Voucher
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
