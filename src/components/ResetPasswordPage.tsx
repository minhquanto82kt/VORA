import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, KeyRound, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../lib/supabase';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!supabase) {
      setErrorMessage('VORA chưa được cấu hình kết nối Supabase.');
      return;
    }

    let active = true;
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === 'PASSWORD_RECOVERY' && session) {
        setRecoveryReady(true);
        setErrorMessage('');
      }
    });

    // Some redirects establish the recovery session before this page mounts.
    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setErrorMessage('Liên kết khôi phục không hợp lệ hoặc đã hết hạn. Hãy yêu cầu liên kết mới.');
        return;
      }
      const hasRecoveryMarker =
        new URLSearchParams(window.location.search).has('code') ||
        new URLSearchParams(window.location.hash.replace(/^#/, '')).get('type') === 'recovery';
      if (data.session && (hasRecoveryMarker || window.location.pathname === '/reset-password')) {
        setRecoveryReady(true);
      } else if (!data.session) {
        setErrorMessage('Liên kết khôi phục không hợp lệ hoặc đã hết hạn. Hãy quay lại đăng nhập và yêu cầu liên kết mới.');
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!supabase) {
      setErrorMessage('VORA chưa được cấu hình kết nối Supabase.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Mật khẩu mới cần có ít nhất 8 ký tự.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Mật khẩu xác nhận chưa khớp.');
      return;
    }

    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setSuccessMessage('Đổi mật khẩu thành công. Bạn có thể đăng nhập bằng mật khẩu mới.');
      setPassword('');
      setConfirmPassword('');
      window.setTimeout(() => navigate('/', { replace: true }), 1800);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Không thể cập nhật mật khẩu. Hãy yêu cầu liên kết khôi phục mới.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-[#FAF9F6]">
      <section className="w-full max-w-md rounded-2xl border border-[#E4E0D7] bg-white p-6 sm:p-8 shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0EDE5] text-[#0C1B2E]">
          <KeyRound className="h-6 w-6" />
        </div>
        <h1 className="text-center text-2xl font-black text-[#0C1B2E]">Đặt lại mật khẩu</h1>
        <p className="mt-2 text-center text-sm leading-6 text-slate-600">
          Tạo mật khẩu mới cho tài khoản VORA của bạn. Không cần thay đổi cài đặt xác nhận email khi đăng ký.
        </p>

        {recoveryReady ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-password" className="mb-1 block text-sm font-semibold text-slate-700">Mật khẩu mới</label>
              <div className="relative">
                <input id="new-password" type={showPassword ? 'text' : 'password'} required minLength={8} autoComplete="new-password"
                  value={password} onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 pr-11 text-sm outline-none focus:border-[#9F7D35] focus:ring-2 focus:ring-[#EAE1CA]"
                  placeholder="Ít nhất 8 ký tự" />
                <button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Ẩn mật khẩu mới' : 'Hiện mật khẩu mới'} title={showPassword ? 'Ẩn mật khẩu mới' : 'Hiện mật khẩu mới'} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-xl text-slate-500 hover:bg-slate-50 hover:text-[#0C1B2E] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#9F7D35]">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="confirm-password" className="mb-1 block text-sm font-semibold text-slate-700">Xác nhận mật khẩu mới</label>
              <div className="relative">
                <input id="confirm-password" type={showConfirmPassword ? 'text' : 'password'} required minLength={8} autoComplete="new-password"
                  value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 pr-11 text-sm outline-none focus:border-[#9F7D35] focus:ring-2 focus:ring-[#EAE1CA]"
                  placeholder="Nhập lại mật khẩu mới" />
                <button type="button" onClick={() => setShowConfirmPassword(value => !value)} aria-label={showConfirmPassword ? 'Ẩn mật khẩu xác nhận' : 'Hiện mật khẩu xác nhận'} title={showConfirmPassword ? 'Ẩn mật khẩu xác nhận' : 'Hiện mật khẩu xác nhận'} className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-xl text-slate-500 hover:bg-slate-50 hover:text-[#0C1B2E] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#9F7D35]">
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {errorMessage && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{errorMessage}</p>}
            {successMessage && <p role="status" className="flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />{successMessage}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-xl bg-[#0C1B2E] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#142C45] disabled:cursor-not-allowed disabled:opacity-60">
              {busy ? 'Đang cập nhật…' : 'Lưu mật khẩu mới'}
            </button>
          </form>
        ) : (
          <div className="mt-6">
            {errorMessage && <p role="alert" className="rounded-lg bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-800">{errorMessage}</p>}
            <p className="mt-3 text-xs leading-5 text-slate-500">Nếu bạn vừa yêu cầu khôi phục, hãy mở liên kết mới nhất trong email. Liên kết cũ có thể đã hết hạn hoặc đã được sử dụng.</p>
          </div>
        )}

        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0C1B2E] hover:text-[#9F7D35]">
          <ArrowLeft className="h-4 w-4" /> Quay lại VORA
        </Link>
      </section>
    </main>
  );
};
