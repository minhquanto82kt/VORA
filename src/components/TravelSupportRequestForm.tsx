import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, FileText, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { Booking } from '../types';

interface TravelSupportRequestFormProps {
  initialDestination?: string;
  relatedBooking?: Booking | null;
  onSubmitted?: () => void;
}

interface SupportDraft {
  destination: string;
  arrivalDate: string;
  requestType: string;
  fullName: string;
  email: string;
  phone: string;
  details: string;
}

const LOCAL_STORAGE_KEY = 'vora-travel-support-requests-v1';
const REQUEST_TYPES = [
  { value: 'immigration', label: 'Thủ tục nhập cảnh / tờ khai điện tử' },
  { value: 'visa_documents', label: 'Hồ sơ visa và giấy tờ cần chuẩn bị' },
  { value: 'accommodation_registration', label: 'Thủ tục lưu trú / đăng ký cư trú' },
  { value: 'local_transport', label: 'Phương tiện và di chuyển tại điểm đến' },
  { value: 'other', label: 'Nội dung hỗ trợ khác trước chuyến đi' },
];

export const TravelSupportRequestForm: React.FC<TravelSupportRequestFormProps> = ({
  initialDestination = 'Singapore',
  relatedBooking = null,
  onSubmitted,
}) => {
  const { user } = useAuth();
  const [draft, setDraft] = useState<SupportDraft>({
    destination: initialDestination,
    arrivalDate: '',
    requestType: 'immigration',
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    details: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const update = (field: keyof SupportDraft, value: string) => {
    setDraft((previous) => ({ ...previous, [field]: value }));
    setSuccessMessage('');
    setErrorMessage('');
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!draft.fullName.trim() || !draft.email.trim() || !draft.phone.trim() || !draft.details.trim()) {
      setErrorMessage('Vui lòng điền đầy đủ thông tin liên hệ và nội dung cần hỗ trợ.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      setErrorMessage('Email chưa đúng định dạng. Hãy kiểm tra lại.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        destination: draft.destination,
        expected_arrival_date: draft.arrivalDate || null,
        request_type: draft.requestType,
        contact_name: draft.fullName.trim(),
        contact_email: draft.email.trim().toLowerCase(),
        contact_phone: draft.phone.trim(),
        request_details: draft.details.trim(),
        related_booking_id: relatedBooking?.dbId || null,
      };

      if (supabase && isSupabaseConfigured && user) {
        const { error } = await supabase.from('travel_support_requests').insert({
          ...payload,
          user_id: user.id,
        });
        if (error) throw error;
        setSuccessMessage('Đã gửi yêu cầu lên hệ thống VORA. Yêu cầu đang chờ đội ngũ phụ trách phản hồi.');
        onSubmitted?.();
      } else {
        const oldRequests = (() => {
          try {
            const value: unknown = JSON.parse(window.localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
            return Array.isArray(value) ? value : [];
          } catch {
            return [];
          }
        })();
        const localRequest = {
          ...payload,
          id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
          booking_code: relatedBooking?.id || null,
          created_at: new Date().toISOString(),
          status: 'saved_on_this_device',
        };
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([localRequest, ...oldRequests]));
        setSuccessMessage('Đã lưu yêu cầu trên thiết bị này để trình diễn. Yêu cầu chưa được gửi tới đội ngũ VORA; đăng nhập và kết nối hệ thống để gửi trực tuyến.');
      }

      setDraft((previous) => ({ ...previous, details: '' }));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Chưa gửi được yêu cầu. Vui lòng thử lại sau.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="travel-support-request" className="rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0EDE5] text-[#9F7D35]">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9F7D35]">Hỗ trợ trước chuyến đi</p>
          <h2 className="mt-1 text-xl font-black text-slate-900">Gửi yêu cầu hỗ trợ thủ tục</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Dùng biểu mẫu này để hỏi về tờ khai nhập cảnh, hồ sơ visa hoặc thủ tục lưu trú tại điểm đến.
            Không nhập số hộ chiếu, thông tin thẻ thanh toán hay dữ liệu nhạy cảm vào phần mô tả.
          </p>
        </div>
      </div>

      {relatedBooking && (
        <div className="mb-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
          Yêu cầu có thể liên kết với booking <strong className="font-mono">{relatedBooking.id}</strong> ({relatedBooking.destination}).
        </div>
      )}

      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Quốc gia / điểm đến</span>
          <select value={draft.destination} onChange={(event) => update('destination', event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#C4A35A]">
            {['Singapore', 'Nhật Bản', 'Hàn Quốc', 'Thái Lan', 'Đài Loan', 'Khác'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Ngày dự kiến nhập cảnh (nếu có)</span>
          <input type="date" value={draft.arrivalDate} onChange={(event) => update('arrivalDate', event.target.value)} min={new Date().toISOString().slice(0, 10)} className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#C4A35A]" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Nội dung cần hỗ trợ</span>
          <select value={draft.requestType} onChange={(event) => update('requestType', event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#C4A35A]">
            {REQUEST_TYPES.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Họ và tên</span>
          <input value={draft.fullName} onChange={(event) => update('fullName', event.target.value)} autoComplete="name" maxLength={120} required className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#C4A35A]" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Email</span>
          <input type="email" value={draft.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" maxLength={254} required className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#C4A35A]" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Số điện thoại liên hệ</span>
          <input type="tel" value={draft.phone} onChange={(event) => update('phone', event.target.value)} autoComplete="tel" maxLength={32} required className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#C4A35A]" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Mô tả câu hỏi / tình huống</span>
          <textarea value={draft.details} onChange={(event) => update('details', event.target.value)} maxLength={2000} rows={4} required placeholder="Ví dụ: Tôi cần biết trang chính thức để khai báo nhập cảnh và thời điểm nên hoàn tất." className="w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm leading-6 outline-none focus:border-[#C4A35A]" />
          <span className="mt-1 block text-xs text-slate-400">{draft.details.length}/2000 ký tự</span>
        </label>

        {errorMessage && <p role="alert" className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 sm:col-span-2"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{errorMessage}</p>}
        {successMessage && <p role="status" className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 sm:col-span-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />{successMessage}</p>}

        <button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#142C45] disabled:cursor-wait disabled:opacity-60 sm:col-span-2">
          <Send className="h-4 w-4" />{submitting ? 'Đang gửi...' : 'Gửi yêu cầu hỗ trợ'}
        </button>
        <p className="text-xs leading-5 text-slate-500 sm:col-span-2">
          Yêu cầu trực tuyến cần đăng nhập và cấu hình Supabase. Nếu chưa có kết nối, biểu mẫu chỉ lưu dữ liệu trên trình duyệt này.
          VORA không thay thế tư vấn pháp lý hoặc quyết định của cơ quan xuất nhập cảnh.
        </p>
      </form>
    </section>
  );
};
