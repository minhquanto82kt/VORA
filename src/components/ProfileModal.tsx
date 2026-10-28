import React, { useState } from 'react';
import {
  X, User, Users, ShieldCheck, Ticket, Award, Plus, Trash2,
  CheckCircle2, LogOut, ArrowRight, Sparkles, KeyRound, Eye, EyeOff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { supabase } from '../lib/supabase';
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
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'reset'>('login');
  const [authNotice, setAuthNotice] = useState('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  
  // Register form state
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');

  // Profile edit state
  const [editFullName, setEditFullName] = useState(user?.fullName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  React.useEffect(() => {
    if (user) {
      setEditFullName(user.fullName);
      setEditPhone(user.phone);
    }
  }, [user]);

  // New Companion state
  const [showAddCompanion, setShowAddCompanion] = useState(false);
  const [compName, setCompName] = useState('');
  const [compRelation, setCompRelation] = useState('Vợ / Chồng');
  const [compPassport, setCompPassport] = useState('');
  const [compExpiry, setCompExpiry] = useState('');

  if (!isOpen) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await updateProfile({ fullName: editFullName, phone: editPhone });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Không thể lưu hồ sơ.');
    }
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

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      await login(loginEmail, loginPassword);
      setActiveTab('profile');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Đăng nhập thất bại.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');
    if (!supabase) {
      setAuthError('Chưa cấu hình kết nối Supabase.');
      return;
    }
    setAuthBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(loginEmail.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      setAuthNotice('Nếu email này đã đăng ký tài khoản VORA, hướng dẫn đặt lại mật khẩu sẽ được gửi đến hộp thư của bạn. Hãy kiểm tra cả thư rác.');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Không thể gửi email khôi phục. Vui lòng thử lại sau.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      await register(regFullName, regEmail, regPhone, regPassword);
      setActiveTab('profile');
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : 'Đăng ký thất bại.');
    } finally {
      setAuthBusy(false);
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
                  ? 'Tài khoản VORA đã xác thực'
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
                    : 'Tạo tài khoản để quản lý thông tin liên hệ và yêu cầu đặt tour.'}
                </p>
              </div>

              {/* Mode switch */}
              {authMode !== 'reset' && <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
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
                  Đăng Ký Mới
                </button>
              </div>}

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
                  <div>
                    <label htmlFor="vora-login-password" className="block text-slate-700 font-semibold mb-1">Mật khẩu</label>
                    <div className="relative">
                      <input id="vora-login-password" type={showLoginPassword ? 'text' : 'password'} required minLength={6} autoComplete="current-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className="w-full px-3 py-2 pr-11 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none" />
                      <button type="button" onClick={() => setShowLoginPassword(value => !value)} aria-label={showLoginPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} title={showLoginPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-slate-500 hover:bg-slate-100 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-600">
                        {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button type="button" onClick={() => { setAuthMode('reset'); setAuthError(''); setAuthNotice(''); }} className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 hover:underline">
                      Quên mật khẩu?
                    </button>
                  </div>
                  {authError && <p role="alert" className="text-rose-600 text-xs">{authError}</p>}
                  <button type="submit" disabled={authBusy} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-colors disabled:opacity-60">
                    {authBusy ? 'Đang xử lý…' : 'Đăng Nhập Ngay'}
                  </button>
                </form>
              ) : authMode === 'reset' ? (
                <form onSubmit={handleForgotPasswordSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Email tài khoản</label>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="email@example.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                  <p className="text-slate-500 leading-5">VORA sẽ gửi liên kết đặt lại mật khẩu đến email này nếu tài khoản tồn tại.</p>
                  {authError && <p role="alert" className="text-rose-600 text-xs">{authError}</p>}
                  {authNotice && <p role="status" className="rounded-lg bg-emerald-50 border border-emerald-100 p-3 text-emerald-800 leading-5">{authNotice}</p>}
                  <button type="submit" disabled={authBusy} className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-colors disabled:opacity-60">
                    {authBusy ? 'Đang gửi…' : 'Gửi liên kết khôi phục'}
                  </button>
                  <button type="button" onClick={() => { setAuthMode('login'); setAuthError(''); setAuthNotice(''); }} className="w-full py-2 text-slate-600 hover:text-slate-900 font-semibold">
                    Quay lại đăng nhập
                  </button>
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
                  <div>
                    <label htmlFor="vora-register-password" className="block text-slate-700 font-semibold mb-1">Mật khẩu (ít nhất 6 ký tự) *</label>
                    <div className="relative">
                      <input id="vora-register-password" type={showRegisterPassword ? 'text' : 'password'} required minLength={6} autoComplete="new-password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} className="w-full px-3 py-2 pr-11 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none" />
                      <button type="button" onClick={() => setShowRegisterPassword(value => !value)} aria-label={showRegisterPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} title={showRegisterPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-slate-500 hover:bg-slate-100 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-600">
                        {showRegisterPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  {authError && <p role="alert" className="text-rose-600 text-xs">{authError}</p>}
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{authBusy ? 'Đang tạo tài khoản…' : 'Tạo Tài Khoản VORA'}</span>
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

              </div>

              {/* Profile Details Edit Form */}
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <h4 className="font-bold text-slate-900 text-sm pb-1 border-b border-slate-100">
                  Thông Tin Cá Nhân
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
                </div>

                {authError && <p role="alert" className="text-rose-600 text-xs">{authError}</p>}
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
