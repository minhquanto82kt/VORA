import React, { useCallback, useEffect, useState } from 'react';
import { AlertCircle, ChevronDown, CircleHelp, Headset, RefreshCw, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { TravelSupportRequestForm } from './TravelSupportRequestForm';

type SupportRequest = {
  id: string;
  destination: string;
  request_type: string;
  request_details: string;
  status: 'pending' | 'in_progress' | 'answered' | 'closed';
  created_at: string;
  updated_at: string;
  user_id?: string;
  contact_name?: string;
  contact_email?: string;
  contact_phone?: string;
  staff_response?: string | null;
};

const FAQS = [
  { q: 'Tôi đặt tour xong thì khi nào được xác nhận?', a: 'Yêu cầu đặt tour cần được kiểm tra khả năng cung ứng. Hãy theo dõi trạng thái đơn trong mục “Đơn & hồ sơ chuyến đi”; chỉ xem là xác nhận khi trạng thái đơn được cập nhật tương ứng.' },
  { q: 'Tôi có thể thanh toán trực tuyến ngay trên VORA không?', a: 'Bản hiện tại có luồng thanh toán mô phỏng phục vụ trình diễn. Không nhập thông tin thẻ thật và không xem trạng thái mô phỏng là giao dịch tiền thật.' },
  { q: 'Làm thế nào để hủy hoặc đổi tour?', a: 'Mở chi tiết đơn để kiểm tra trạng thái và lựa chọn đang được hỗ trợ. Điều kiện đổi/hủy phụ thuộc nhà cung cấp và chính sách của dịch vụ; nếu chưa có lựa chọn phù hợp, hãy gửi yêu cầu CSKH kèm mã đơn.' },
  { q: 'Tôi cần chuẩn bị hộ chiếu và giấy tờ gì?', a: 'Yêu cầu khác nhau theo quốc tịch, điểm đến và thời gian khởi hành. Dùng mục Cẩm nang du lịch để mở hướng dẫn và website chính thức; kiểm tra lại quy định mới nhất trước ngày đi.' },
  { q: 'Tôi cần hỗ trợ về nhập cảnh hoặc đăng ký lưu trú?', a: 'Gửi yêu cầu trong biểu mẫu bên dưới, chọn điểm đến và loại thủ tục. Không gửi số hộ chiếu, ảnh giấy tờ hoặc thông tin thẻ thanh toán trong nội dung yêu cầu.' },
  { q: 'Tôi theo dõi phản hồi CSKH ở đâu?', a: 'Đăng nhập đúng tài khoản đã gửi yêu cầu rồi xem mục “Yêu cầu của tôi” trên trang này. Yêu cầu gửi khi chưa kết nối Supabase chỉ được lưu trên thiết bị và không chuyển đến nhân viên.' },
];

const STATUS: Record<SupportRequest['status'], { label: string; className: string }> = {
  pending: { label: 'Chờ tiếp nhận', className: 'bg-amber-50 text-amber-800 border-amber-200' },
  in_progress: { label: 'Đang xử lý', className: 'bg-sky-50 text-sky-800 border-sky-200' },
  answered: { label: 'Đã phản hồi', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  closed: { label: 'Đã đóng', className: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const TYPE_LABELS: Record<string, string> = {
  immigration: 'Thủ tục nhập cảnh / tờ khai điện tử',
  visa_documents: 'Hồ sơ visa và giấy tờ',
  accommodation_registration: 'Thủ tục lưu trú',
  local_transport: 'Di chuyển tại điểm đến',
  other: 'Hỗ trợ khác',
};

export const CustomerSupportView: React.FC = () => {
  const { user } = useAuth();
  const isStaff = user?.role === 'staff' || user?.role === 'admin';
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const loadRequests = useCallback(async () => {
    if (!user || !supabase || !isSupabaseConfigured) {
      setRequests([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      let query = supabase.from('travel_support_requests').select('id,user_id,contact_name,contact_email,contact_phone,destination,request_type,request_details,status,staff_response,created_at,updated_at');
      if (!isStaff) query = query.eq('user_id', user.id);
      const { data, error: queryError } = await query.order('created_at', { ascending: false });
      if (queryError) throw queryError;
      setRequests((data || []) as SupportRequest[]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không tải được yêu cầu hỗ trợ.');
    } finally {
      setLoading(false);
    }
  }, [user, isStaff]);

  useEffect(() => { void loadRequests(); }, [loadRequests]);

  const updateRequest = async (requestId: string, status: SupportRequest['status'], staffResponse: string) => {
    if (!supabase || !isSupabaseConfigured || !isStaff) return;
    setError('');
    try {
      const { error: updateError } = await supabase.from('travel_support_requests')
        .update({ status, staff_response: staffResponse.trim() || null }).eq('id', requestId);
      if (updateError) throw updateError;
      await loadRequests();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không cập nhật được yêu cầu. Kiểm tra quyền staff/admin và migration Supabase.');
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-3xl bg-[#0C1B2E] p-6 text-white sm:p-9">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10"><Headset className="h-6 w-6 text-[#E7C982]" /></div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E7C982]">VORA Customer Care</p>
            <h1 className="mt-2 text-2xl font-black sm:text-3xl">Trung tâm hỗ trợ khách hàng</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">Tìm câu trả lời nhanh, gửi câu hỏi trước chuyến đi và theo dõi trạng thái các yêu cầu đã gửi từ tài khoản của bạn.</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center gap-3"><CircleHelp className="h-5 w-5 text-[#9F7D35]" /><div><h2 className="text-xl font-black text-slate-900">Câu hỏi thường gặp</h2><p className="mt-1 text-sm text-slate-500">Thông tin thực hành cho việc đặt dịch vụ và chuẩn bị chuyến đi.</p></div></div>
        <div className="divide-y divide-slate-100">
          {FAQS.map((faq, index) => (
            <div key={faq.q} className="py-1">
              <button type="button" className="flex w-full items-center justify-between gap-4 py-3 text-left text-sm font-bold text-slate-800" aria-expanded={expandedFaq === index} onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}>
                <span>{faq.q}</span><ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${expandedFaq === index ? 'rotate-180' : ''}`} />
              </button>
              {expandedFaq === index && <p className="pb-4 pr-7 text-sm leading-6 text-slate-600">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <TravelSupportRequestForm onSubmitted={() => { void loadRequests(); }} />

      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="text-xl font-black text-slate-900">{isStaff ? "Hàng đợi xử lý CSKH" : "Yêu cầu của tôi"}</h2><p className="mt-1 text-sm text-slate-500">{isStaff ? "Hàng đợi nhân viên; quyền truy cập được kiểm soát bằng Supabase app_metadata." : "Chỉ hiển thị yêu cầu thuộc tài khoản đang đăng nhập."}</p></div>
          <button type="button" onClick={() => void loadRequests()} disabled={loading || !user} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Làm mới</button>
        </div>
        {!user && <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><AlertCircle className="mr-2 inline h-4 w-4" />Đăng nhập để xem các yêu cầu đã gửi. Yêu cầu demo được lưu trên thiết bị sẽ không xuất hiện trong danh sách trực tuyến.</div>}
        {user && (!supabase || !isSupabaseConfigured) && <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Supabase chưa được cấu hình. Danh sách trực tuyến hiện không khả dụng.</div>}
        {error && <div role="alert" className="mb-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</div>}
        {user && supabase && isSupabaseConfigured && !loading && requests.length === 0 && <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">Bạn chưa có yêu cầu trực tuyến nào. Sau khi gửi biểu mẫu, nhấn “Làm mới” để cập nhật danh sách.</p>}
        <div className="space-y-3">
          {requests.map((request) => {
            const status = STATUS[request.status] || STATUS.pending;
            return <article key={request.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-bold text-slate-900">{TYPE_LABELS[request.request_type] || request.request_type} · {request.destination}</p><p className="mt-1 text-xs text-slate-500">Mã: {request.id.slice(0, 8).toUpperCase()} · Gửi ngày {new Date(request.created_at).toLocaleDateString('vi-VN')}</p>{isStaff && <p className="mt-1 text-xs text-slate-500">Khách: {request.contact_name} · {request.contact_email} · {request.contact_phone}</p>}</div><span className={`rounded-full border px-3 py-1 text-xs font-bold ${status.className}`}>{status.label}</span></div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{request.request_details}</p>
              {request.staff_response && <p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900"><strong>Phản hồi VORA:</strong> {request.staff_response}</p>}
              {isStaff && <div className="mt-4 grid gap-2 sm:grid-cols-[180px_1fr_auto]">
                <select aria-label="Trạng thái yêu cầu" id={"support-status-" + request.id} defaultValue={request.status} className="rounded-lg border border-slate-200 px-3 py-2 text-sm"><option value="pending">Chờ tiếp nhận</option><option value="in_progress">Đang xử lý</option><option value="answered">Đã phản hồi</option><option value="closed">Đã đóng</option></select>
                <textarea aria-label="Phản hồi khách hàng" id={"support-reply-" + request.id} defaultValue={request.staff_response || ""} rows={2} maxLength={2000} placeholder="Nhập phản hồi cho khách hàng..." className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                <button type="button" onClick={() => { const status = document.getElementById("support-status-" + request.id) as HTMLSelectElement | null; const reply = document.getElementById("support-reply-" + request.id) as HTMLTextAreaElement | null; if (status) void updateRequest(request.id, status.value as SupportRequest["status"], reply?.value || ""); }} className="rounded-lg bg-[#0C1B2E] px-3 py-2 text-sm font-bold text-white">Lưu xử lý</button>
              </div>}
              <p className="mt-3 text-xs text-slate-400">Cập nhật lần cuối: {new Date(request.updated_at).toLocaleString('vi-VN')}</p>
            </article>;
          })}
        </div>
        <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />Không chia sẻ mã xác thực, số hộ chiếu hoặc thông tin thẻ. Nhân viên chỉ có thể phản hồi khi hệ thống vận hành và có người phụ trách tiếp nhận.</p>
      </section>
    </div>
  );
};
