import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard, Map, CalendarCheck, Users, CreditCard, Headset, ChartNoAxesCombined,
  LogOut, RefreshCw, Search, Plus, Pencil, Archive, ShieldCheck, AlertCircle,
  LoaderCircle, X, Save, Plane, Wallet, TicketCheck, MessageSquareText,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

type Role = 'admin' | 'staff';
type Tour = {
  id: string; slug: string; title: string; destination: string; duration: string;
  description: string | null; image_url: string | null; price_per_person: number;
  currency: string; status: 'draft' | 'published' | 'paused' | 'archived'; created_at: string;
};
type Booking = {
  id: string; booking_code: string; user_id: string; tour_id: string; departure_date: string;
  adults: number; children: number; contact_name: string; contact_email: string; contact_phone: string;
  subtotal: number | string; currency: string; booking_status: string; payment_status: string;
  created_at: string; tours?: { title?: string } | null;
};
type Profile = { id: string; full_name: string | null; phone: string | null; avatar_url: string | null; created_at: string };
type Payment = {
  id: string; booking_id: string; provider: string; provider_transaction_id: string | null;
  amount: number | string; currency: string; status: string; paid_at: string | null; created_at: string;
  bookings?: { booking_code?: string; contact_name?: string; contact_email?: string } | null;
};
type SupportRow = {
  id: string; kind: 'support' | 'travel' | 'guide'; title: string; customer: string;
  email: string; status: string; detail: string; response: string; created_at: string;
  priority?: string;
};
type TourForm = { id?: string; title: string; slug: string; destination: string; duration: string; price_per_person: string; image_url: string; description: string; status: Tour['status']; highlights: string; itinerary: string; flight_info: string; hotel_info: string; transfer_info: string; guide_info: string; immigration_guide: string };
type Tab = 'overview' | 'tours' | 'bookings' | 'customers' | 'payments' | 'support' | 'reports';

const nav: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'tours', label: 'Quản lý tour', icon: Map },
  { id: 'bookings', label: 'Đặt tour', icon: CalendarCheck },
  { id: 'customers', label: 'Khách hàng', icon: Users },
  { id: 'payments', label: 'Thanh toán', icon: CreditCard },
  { id: 'support', label: 'Hỗ trợ', icon: Headset },
  { id: 'reports', label: 'Báo cáo', icon: ChartNoAxesCombined },
];
const bookingStatuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'rejected'];
const tourStatuses: Tour['status'][] = ['draft', 'published', 'paused', 'archived'];
const supportStatuses: Record<SupportRow['kind'], string[]> = {
  support: ['open', 'in_progress', 'resolved', 'closed'],
  travel: ['pending', 'in_progress', 'answered', 'closed'],
  guide: ['pending', 'contacted', 'confirmed', 'rejected', 'cancelled', 'completed'],
};
const money = (value: number | string, currency = 'VND') => new Intl.NumberFormat('vi-VN', { style: 'currency', currency }).format(Number(value || 0));
const dateText = (value?: string | null) => value ? new Date(value).toLocaleString('vi-VN') : '—';
const errorText = (error: unknown) => error instanceof Error ? error.message : 'Có lỗi xảy ra. Vui lòng thử lại.';
const slugify = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const initialTour: TourForm = { title: '', slug: '', destination: '', duration: '', price_per_person: '', image_url: '', description: '', status: 'draft', highlights: '[]', itinerary: '[]', flight_info: '{}', hotel_info: '{}', transfer_info: '{}', guide_info: '{}', immigration_guide: '{}' };

export const AdminDashboard: React.FC = () => {
  const [role, setRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(true);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [search, setSearch] = useState('');
  const [tours, setTours] = useState<Tour[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [support, setSupport] = useState<SupportRow[]>([]);
  const [reviewCount, setReviewCount] = useState(0);
  const [tourForm, setTourForm] = useState<TourForm>(initialTour);
  const [tourEditorOpen, setTourEditorOpen] = useState(false);

  const verifySession = useCallback(async () => {
    if (!supabase) { setError('Chưa cấu hình kết nối Supabase.'); setAuthBusy(false); return; }
    const { data, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) setError(sessionError.message);
    const sessionRole = data.session?.user.app_metadata?.role;
    setRole(sessionRole === 'admin' || sessionRole === 'staff' ? sessionRole : null);
    setEmail(data.session?.user.email || '');
    setAuthBusy(false);
  }, []);

  useEffect(() => {
    void verifySession();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionRole = session?.user.app_metadata?.role;
      setRole(sessionRole === 'admin' || sessionRole === 'staff' ? sessionRole : null);
      setEmail(session?.user.email || '');
    });
    return () => data.subscription.unsubscribe();
  }, [verifySession]);

  const loadData = useCallback(async () => {
    if (!supabase || !role) return;
    setLoading(true); setError(''); setNotice('');
    const results = await Promise.all([
      supabase.from('tours').select('*').order('created_at', { ascending: false }).limit(300),
      supabase.from('bookings').select('id,booking_code,user_id,tour_id,departure_date,adults,children,contact_name,contact_email,contact_phone,subtotal,currency,booking_status,payment_status,created_at,tours(title)').order('created_at', { ascending: false }).limit(500),
      supabase.from('profiles').select('id,full_name,phone,avatar_url,created_at').order('created_at', { ascending: false }).limit(500),
      supabase.from('payments').select('id,booking_id,provider,provider_transaction_id,amount,currency,status,paid_at,created_at,bookings(booking_code,contact_name,contact_email)').order('created_at', { ascending: false }).limit(500),
      supabase.from('support_requests').select('id,subject,message,request_type,status,priority,staff_response,created_at,user_id').order('created_at', { ascending: false }).limit(300),
      supabase.from('travel_support_requests').select('id,destination,request_type,request_details,status,staff_response,contact_name,contact_email,created_at').order('created_at', { ascending: false }).limit(300),
      supabase.from('guide_service_requests').select('id,destination,service_type,status,notes,contact_name,contact_email,created_at').order('created_at', { ascending: false }).limit(300),
      supabase.from('csat_reviews').select('id', { count: 'exact', head: true }),
    ] as const);
    const failures = results.filter((result) => result.error).map((result) => result.error!.message);
    if (results[0].data) setTours(results[0].data as Tour[]);
    if (results[1].data) setBookings(results[1].data as unknown as Booking[]);
    if (results[2].data) setProfiles(results[2].data as Profile[]);
    if (results[3].data) setPayments(results[3].data as unknown as Payment[]);
    const supportRows: SupportRow[] = [
      ...((results[4].data || []) as any[]).map((row) => ({ id: row.id, kind: 'support' as const, title: row.subject, customer: row.user_id, email: '', status: row.status, detail: row.message, response: row.staff_response || '', created_at: row.created_at, priority: row.priority })),
      ...((results[5].data || []) as any[]).map((row) => ({ id: row.id, kind: 'travel' as const, title: row.destination + ' · ' + row.request_type, customer: row.contact_name, email: row.contact_email, status: row.status, detail: row.request_details, response: row.staff_response || '', created_at: row.created_at })),
      ...((results[6].data || []) as any[]).map((row) => ({ id: row.id, kind: 'guide' as const, title: row.destination + ' · ' + row.service_type, customer: row.contact_name, email: row.contact_email, status: row.status, detail: row.notes || 'Yêu cầu dịch vụ hướng dẫn viên', response: '', created_at: row.created_at })),
    ].sort((a, b) => b.created_at.localeCompare(a.created_at));
    setSupport(supportRows);
    setReviewCount(results[7].count || 0);
    if (failures.length) setError('Một số dữ liệu chưa tải được: ' + failures.join(' · ') + '. Kiểm tra migration RLS và quyền app_metadata.role.');
    setLoading(false);
  }, [role]);

  useEffect(() => { if (role) void loadData(); }, [role, loadData]);

  const filteredTours = useMemo(() => tours.filter((item) => [item.title, item.destination, item.slug, item.status].join(' ').toLowerCase().includes(search.toLowerCase())), [tours, search]);
  const filteredBookings = useMemo(() => bookings.filter((item) => [item.booking_code, item.contact_name, item.contact_email, item.booking_status, item.payment_status].join(' ').toLowerCase().includes(search.toLowerCase())), [bookings, search]);
  const filteredProfiles = useMemo(() => profiles.filter((item) => [item.full_name, item.phone, item.id].join(' ').toLowerCase().includes(search.toLowerCase())), [profiles, search]);
  const filteredPayments = useMemo(() => payments.filter((item) => [item.provider, item.status, item.provider_transaction_id, item.bookings?.booking_code].join(' ').toLowerCase().includes(search.toLowerCase())), [payments, search]);
  const filteredSupport = useMemo(() => support.filter((item) => [item.title, item.customer, item.email, item.status, item.detail].join(' ').toLowerCase().includes(search.toLowerCase())), [support, search]);
  const totalRevenue = payments.filter((item) => item.status === 'succeeded').reduce((sum, item) => sum + Number(item.amount), 0);
  const paidBookings = bookings.filter((item) => item.payment_status === 'paid').length;

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setError('');
    if (!supabase) { setError('Chưa cấu hình Supabase.'); setBusy(false); return; }
    const { data, error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (loginError) setError(loginError.message);
    else {
      const sessionRole = data.user?.app_metadata?.role;
      if (sessionRole !== 'admin' && sessionRole !== 'staff') {
        await supabase.auth.signOut();
        setRole(null);
        setError('Tài khoản chưa được cấp quyền Admin hoặc Staff. Hãy liên hệ quản trị viên.');
      } else { setRole(sessionRole); setPassword(''); }
    }
    setBusy(false);
  };

  const signOut = async () => { if (!supabase) return; await supabase.auth.signOut(); setRole(null); setTab('overview'); };

  const saveTour = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase || role !== 'admin') return;
    let structured: Record<string, unknown>;
    try {
      const parseJson = (field: string, value: string, expected: 'array' | 'object') => {
        const parsed: unknown = JSON.parse(value || (expected === 'array' ? '[]' : '{}'));
        if (expected === 'array' && !Array.isArray(parsed)) throw new Error(`${field} phải là JSON array.`);
        if (expected === 'object' && (parsed === null || Array.isArray(parsed) || typeof parsed !== 'object')) throw new Error(`${field} phải là JSON object.`);
        return parsed;
      };
      structured = {
        highlights: parseJson('Highlights', tourForm.highlights, 'array'),
        itinerary: parseJson('Itinerary', tourForm.itinerary, 'array'),
        flight_info: parseJson('Flight info', tourForm.flight_info, 'object'),
        hotel_info: parseJson('Hotel info', tourForm.hotel_info, 'object'),
        transfer_info: parseJson('Transfer info', tourForm.transfer_info, 'object'),
        guide_info: parseJson('Guide info', tourForm.guide_info, 'object'),
        immigration_guide: parseJson('Immigration guide', tourForm.immigration_guide, 'object'),
      };
    } catch (parseError) { setError(errorText(parseError)); return; }
    const payload = {
      title: tourForm.title.trim(), slug: (tourForm.slug || slugify(tourForm.title)).trim(),
      destination: tourForm.destination.trim(), duration: tourForm.duration.trim(),
      price_per_person: Number(tourForm.price_per_person), image_url: tourForm.image_url.trim() || null,
      description: tourForm.description.trim() || null, status: tourForm.status, currency: 'VND',
      ...structured,
    };
    if (!payload.title || !payload.slug || !payload.destination || !payload.duration || !Number.isFinite(payload.price_per_person) || payload.price_per_person < 0) {
      setError('Vui lòng nhập đủ tên, slug, điểm đến, thời lượng và giá hợp lệ.'); return;
    }
    setBusy(true); setError('');
    const result = tourForm.id
      ? await supabase.from('tours').update(payload).eq('id', tourForm.id)
      : await supabase.from('tours').insert(payload);
    if (result.error) setError(result.error.message);
    else { setNotice(tourForm.id ? 'Đã cập nhật tour.' : 'Đã tạo tour.'); setTourEditorOpen(false); setTourForm(initialTour); await loadData(); }
    setBusy(false);
  };

  const archiveTour = async (tour: Tour) => {
    if (!supabase || role !== 'admin' || !window.confirm('Lưu trữ tour này? Tour sẽ không bị xóa khỏi lịch sử.')) return;
    setBusy(true); setError('');
    const { error: updateError } = await supabase.from('tours').update({ status: 'archived' }).eq('id', tour.id);
    if (updateError) setError(updateError.message); else { setNotice('Đã lưu trữ tour.'); await loadData(); }
    setBusy(false);
  };

  const updateBookingStatus = async (id: string, status: string) => {
    if (!supabase) return;
    setBusy(true); setError('');
    const { error: updateError } = await supabase.rpc('admin_update_booking_status', { p_booking_id: id, p_status: status });
    if (updateError) setError(updateError.message); else { setNotice('Đã cập nhật trạng thái booking.'); await loadData(); }
    setBusy(false);
  };

  const updateSupportStatus = async (item: SupportRow, status: string, response = item.response) => {
    if (!supabase) return;
    setBusy(true); setError('');
    const rpc = item.kind === 'support' ? 'admin_update_support_request'
      : item.kind === 'travel' ? 'admin_update_travel_support_request' : 'admin_update_guide_service_status';
    const args = item.kind === 'support'
      ? { p_request_id: item.id, p_status: status, p_priority: item.priority || 'normal', p_staff_response: response }
      : item.kind === 'travel'
        ? { p_request_id: item.id, p_status: status, p_staff_response: response }
        : { p_request_id: item.id, p_status: status };
    const { error: updateError } = await supabase.rpc(rpc, args);
    if (updateError) setError(updateError.message); else { setNotice('Đã cập nhật yêu cầu hỗ trợ.'); await loadData(); }
    setBusy(false);
  };

  if (authBusy) return <div className="min-h-screen grid place-items-center bg-[#FAF9F6] text-slate-500"><LoaderCircle className="animate-spin" /> Đang kiểm tra phiên đăng nhập…</div>;
  if (!role) return (
    <main className="min-h-screen grid place-items-center bg-[#F6F4EF] px-4 py-10">
      <form onSubmit={signIn} className="w-full max-w-md rounded-3xl border border-[#E4E0D7] bg-white p-7 shadow-xl shadow-slate-900/5">
        <div className="mb-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0C1B2E] text-[#D8BD82]"><ShieldCheck /></div><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#9F7D35]">VORA Control</p><h1 className="text-2xl font-black text-[#0C1B2E]">Đăng nhập quản trị</h1></div></div>
        <p className="mb-5 text-sm leading-6 text-slate-500">Sử dụng tài khoản Supabase đã được cấp role <b>admin</b> hoặc <b>staff</b>.</p>
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="admin-email">Email</label>
        <input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className="mb-4 w-full rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-[#9F7D35]" />
        <label className="mb-1 block text-sm font-semibold text-slate-700" htmlFor="admin-password">Mật khẩu</label>
        <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mb-4 w-full rounded-xl border border-slate-300 px-3 py-3 text-sm outline-none focus:border-[#9F7D35]" />
        {error && <p role="alert" className="mb-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-3 font-bold text-white disabled:opacity-60">{busy && <LoaderCircle className="h-4 w-4 animate-spin" />} Đăng nhập</button>
        <a href="/" className="mt-5 block text-center text-sm font-semibold text-slate-500 hover:text-[#9F7D35]">← Quay lại website VORA</a>
      </form>
    </main>
  );

  const Stat = ({ label, value, detail, icon: Icon }: { label: string; value: string | number; detail: string; icon: React.ElementType }) => (
    <div className="rounded-2xl border border-[#E8E4DA] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-500">{label}</span><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F4F1E8] text-[#9F7D35]"><Icon className="h-5 w-5" /></span></div><p className="mt-4 text-2xl font-black tracking-tight text-[#0C1B2E]">{value}</p><p className="mt-1 text-xs text-slate-500">{detail}</p></div>
  );

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#1A2A3A] lg:flex">
      <aside className="w-full shrink-0 bg-[#0C1B2E] text-white lg:min-h-screen lg:w-64">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#D8BD82]">VORA</p><p className="mt-1 text-lg font-black">Admin Console</p></div><span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase">{role}</span></div>
        <nav className="flex gap-1 overflow-x-auto p-3 lg:block lg:space-y-1">{nav.map((item) => <button key={item.id} onClick={() => { setTab(item.id); setSearch(''); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors lg:w-full ${tab === item.id ? 'bg-white text-[#0C1B2E]' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}><item.icon className="h-4 w-4" />{item.label}</button>)}</nav>
        <div className="hidden border-t border-white/10 p-4 lg:block"><p className="truncate text-xs text-white/60">{email}</p><button onClick={signOut} className="mt-3 flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"><LogOut className="h-4 w-4" /> Đăng xuất</button></div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#9F7D35]">Bảng điều khiển</p><h1 className="mt-1 text-2xl font-black text-[#0C1B2E]">{nav.find((item) => item.id === tab)?.label}</h1><p className="mt-1 text-sm text-slate-500">Dữ liệu được đọc trực tiếp từ Supabase.</p></div><div className="flex flex-wrap items-center gap-2"><div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input aria-label="Tìm kiếm" placeholder="Tìm kiếm…" value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-[#DED9CE] bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#9F7D35]" /></div><button onClick={() => void loadData()} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-[#DED9CE] bg-white px-3 py-2.5 text-sm font-semibold hover:bg-[#FAF9F6] disabled:opacity-60"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Làm mới</button><button onClick={signOut} className="inline-flex items-center gap-2 rounded-xl bg-[#0C1B2E] px-3 py-2.5 text-sm font-semibold text-white lg:hidden"><LogOut className="h-4 w-4" /> Thoát</button></div></header>
        {error && <div role="alert" className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{error}</div>}
        {notice && <div role="status" className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</div>}
        {loading && <div className="mb-4 flex items-center gap-2 text-sm text-slate-500"><LoaderCircle className="h-4 w-4 animate-spin" /> Đang đồng bộ dữ liệu…</div>}

        {tab === 'overview' && <section><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Tour" value={tours.length} detail="Tổng tour trong hệ thống" icon={Plane} /><Stat label="Đặt tour" value={bookings.length} detail={`${bookings.filter(x => x.booking_status === 'pending').length} yêu cầu đang chờ`} icon={TicketCheck} /><Stat label="Khách hàng" value={profiles.length} detail="Hồ sơ khách hàng" icon={Users} /><Stat label="Thanh toán thành công" value={money(totalRevenue)} detail={`${paidBookings} booking đã thanh toán`} icon={Wallet} /></div><div className="mt-6 grid gap-4 xl:grid-cols-2"><div className="rounded-2xl border border-[#E8E4DA] bg-white p-5"><h2 className="font-bold text-[#0C1B2E]">Booking mới nhất</h2><div className="mt-4 space-y-3">{bookings.slice(0, 6).map((item) => <div key={item.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"><div className="min-w-0"><p className="truncate text-sm font-bold">{item.booking_code} · {item.contact_name}</p><p className="mt-1 truncate text-xs text-slate-500">{item.tours?.title || 'Tour'} · {dateText(item.created_at)}</p></div><span className="rounded-full bg-[#F4F1E8] px-2.5 py-1 text-xs font-semibold">{item.booking_status}</span></div>)}{bookings.length === 0 && <p className="text-sm text-slate-500">Chưa có booking.</p>}</div></div><div className="rounded-2xl border border-[#E8E4DA] bg-white p-5"><h2 className="font-bold text-[#0C1B2E]">Yêu cầu hỗ trợ gần đây</h2><div className="mt-4 space-y-3">{support.slice(0, 6).map((item) => <div key={item.kind + item.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"><div className="min-w-0"><p className="truncate text-sm font-bold">{item.title}</p><p className="mt-1 truncate text-xs text-slate-500">{item.customer} · {dateText(item.created_at)}</p></div><span className="rounded-full bg-[#F4F1E8] px-2.5 py-1 text-xs">{item.status}</span></div>)}{support.length === 0 && <p className="text-sm text-slate-500">Chưa có yêu cầu hỗ trợ.</p>}</div></div></div></section>}

        {tab === 'tours' && <section className="overflow-hidden rounded-2xl border border-[#E8E4DA] bg-white"><div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center"><div><h2 className="font-bold">Danh sách tour</h2><p className="mt-1 text-xs text-slate-500">Tour lưu trữ được giữ lại, không hard-delete.</p></div>{role === 'admin' && <button onClick={() => { setTourForm(initialTour); setTourEditorOpen(true); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-2.5 text-sm font-bold text-white"><Plus className="h-4 w-4" /> Thêm tour</button>}</div><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#FAF9F6] text-xs uppercase text-slate-500"><tr><th className="p-3">Tour</th><th className="p-3">Điểm đến</th><th className="p-3">Giá/người</th><th className="p-3">Trạng thái</th><th className="p-3">Thao tác</th></tr></thead><tbody>{filteredTours.map((item) => <tr key={item.id} className="border-t border-slate-100"><td className="p-3"><p className="font-bold">{item.title}</p><p className="text-xs text-slate-500">{item.slug} · {item.duration}</p></td><td className="p-3">{item.destination}</td><td className="p-3 font-semibold">{money(item.price_per_person, item.currency)}</td><td className="p-3"><span className="rounded-full bg-[#F4F1E8] px-2.5 py-1 text-xs">{item.status}</span></td><td className="p-3"><div className="flex gap-2">{role === 'admin' && <><button aria-label="Sửa tour" onClick={() => { setTourForm({ id: item.id, title: item.title, slug: item.slug, destination: item.destination, duration: item.duration, price_per_person: String(item.price_per_person), image_url: item.image_url || '', description: item.description || '', status: item.status, highlights: JSON.stringify((item as any).highlights ?? [], null, 2), itinerary: JSON.stringify((item as any).itinerary ?? [], null, 2), flight_info: JSON.stringify((item as any).flight_info ?? {}, null, 2), hotel_info: JSON.stringify((item as any).hotel_info ?? {}, null, 2), transfer_info: JSON.stringify((item as any).transfer_info ?? {}, null, 2), guide_info: JSON.stringify((item as any).guide_info ?? {}, null, 2), immigration_guide: JSON.stringify((item as any).immigration_guide ?? {}, null, 2) }); setTourEditorOpen(true); }} className="rounded-lg border p-2 hover:bg-slate-50"><Pencil className="h-4 w-4" /></button>{item.status !== 'archived' && <button aria-label="Lưu trữ tour" onClick={() => void archiveTour(item)} className="rounded-lg border p-2 text-rose-700 hover:bg-rose-50"><Archive className="h-4 w-4" /></button>}</>}</div></td></tr>)}</tbody></table>{filteredTours.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Không có tour phù hợp.</p>}</div></section>}

        {tab === 'bookings' && <section className="overflow-x-auto rounded-2xl border border-[#E8E4DA] bg-white"><table className="w-full min-w-[1000px] text-left text-sm"><thead className="bg-[#FAF9F6] text-xs uppercase text-slate-500"><tr><th className="p-3">Mã booking</th><th className="p-3">Khách hàng</th><th className="p-3">Tour / Ngày đi</th><th className="p-3">Tổng tiền</th><th className="p-3">Thanh toán</th><th className="p-3">Trạng thái</th></tr></thead><tbody>{filteredBookings.map((item) => <tr key={item.id} className="border-t border-slate-100"><td className="p-3 font-bold">{item.booking_code}</td><td className="p-3"><p className="font-semibold">{item.contact_name}</p><p className="text-xs text-slate-500">{item.contact_email}</p><p className="text-xs text-slate-500">{item.contact_phone}</p></td><td className="p-3">{item.tours?.title || 'Tour'}<p className="text-xs text-slate-500">{item.departure_date}</p></td><td className="p-3 font-semibold">{money(item.subtotal, item.currency)}</td><td className="p-3"><span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{item.payment_status}</span></td><td className="p-3"><select aria-label={`Trạng thái booking ${item.booking_code}`} disabled={busy} value={item.booking_status} onChange={(e) => void updateBookingStatus(item.id, e.target.value)} className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs">{bookingStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></td></tr>)}</tbody></table>{filteredBookings.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Không có booking.</p>}</section>}

        {tab === 'customers' && <section className="overflow-x-auto rounded-2xl border border-[#E8E4DA] bg-white"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#FAF9F6] text-xs uppercase text-slate-500"><tr><th className="p-3">Khách hàng</th><th className="p-3">Điện thoại</th><th className="p-3">Email booking gần nhất</th><th className="p-3">Ngày tạo hồ sơ</th><th className="p-3">ID</th></tr></thead><tbody>{filteredProfiles.map((item) => <tr key={item.id} className="border-t border-slate-100"><td className="p-3 font-semibold">{item.full_name || 'Chưa cập nhật'}</td><td className="p-3">{item.phone || '—'}</td><td className="p-3">{bookings.find((b) => b.user_id === item.id)?.contact_email || '—'}</td><td className="p-3">{dateText(item.created_at)}</td><td className="p-3 font-mono text-xs">{item.id}</td></tr>)}</tbody></table>{filteredProfiles.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Không có hồ sơ khách hàng.</p>}</section>}

        {tab === 'payments' && <section className="overflow-x-auto rounded-2xl border border-[#E8E4DA] bg-white"><div className="border-b border-slate-100 p-4 text-sm text-slate-500">Chỉ tra cứu. Trạng thái giao dịch chỉ được thay đổi bởi cơ chế xác minh thanh toán.</div><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-[#FAF9F6] text-xs uppercase text-slate-500"><tr><th className="p-3">Booking</th><th className="p-3">Nhà cung cấp</th><th className="p-3">Mã giao dịch</th><th className="p-3">Số tiền</th><th className="p-3">Trạng thái</th><th className="p-3">Thời gian trả</th></tr></thead><tbody>{filteredPayments.map((item) => <tr key={item.id} className="border-t border-slate-100"><td className="p-3 font-bold">{item.bookings?.booking_code || item.booking_id}</td><td className="p-3">{item.provider}</td><td className="p-3 font-mono text-xs">{item.provider_transaction_id || '—'}</td><td className="p-3 font-semibold">{money(item.amount, item.currency)}</td><td className="p-3"><span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{item.status}</span></td><td className="p-3">{dateText(item.paid_at)}</td></tr>)}</tbody></table>{filteredPayments.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Chưa có giao dịch.</p>}</section>}

        {tab === 'support' && <section className="space-y-3">{filteredSupport.map((item) => <SupportCard key={item.kind + item.id} item={item} busy={busy} onUpdate={updateSupportStatus} />)}{filteredSupport.length === 0 && <div className="rounded-2xl border border-[#E8E4DA] bg-white p-8 text-center text-sm text-slate-500">Không có yêu cầu hỗ trợ.</div>}</section>}

        {tab === 'reports' && <section><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Doanh thu đã thu" value={money(totalRevenue)} detail="Tổng payment có status succeeded" icon={Wallet} /><Stat label="Booking đã thanh toán" value={paidBookings} detail={`${bookings.length} booking tổng cộng`} icon={TicketCheck} /><Stat label="Đánh giá CSAT" value={reviewCount} detail="Tổng số review ghi nhận" icon={MessageSquareText} /><Stat label="Yêu cầu hỗ trợ" value={support.length} detail="Tất cả loại yêu cầu" icon={Headset} /></div><div className="mt-5 rounded-2xl border border-[#E8E4DA] bg-white p-5"><h2 className="font-bold">Tổng hợp trạng thái booking</h2><div className="mt-4 space-y-3">{bookingStatuses.map((status) => { const count = bookings.filter((b) => b.booking_status === status).length; return <div key={status}><div className="mb-1 flex justify-between text-sm"><span>{status}</span><b>{count}</b></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#9F7D35]" style={{ width: bookings.length ? `${count / bookings.length * 100}%` : '0%' }} /></div></div>})}</div><p className="mt-4 text-xs leading-5 text-slate-500">Báo cáo được tính từ tối đa 500 booking/payment gần nhất và 300 yêu cầu hỗ trợ mỗi loại. Đây là báo cáo vận hành, chưa phải báo cáo kế toán đối soát.</p></div></section>}
      </main>

      {tourEditorOpen && <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/50 p-4"><form onSubmit={saveTour} className="my-6 w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-xl font-black">{tourForm.id ? 'Cập nhật tour' : 'Tạo tour mới'}</h2><p className="mt-1 text-xs text-slate-500">Thông tin cơ bản; các trường JSON chi tiết có thể bổ sung ở bước tiếp theo.</p></div><button type="button" onClick={() => setTourEditorOpen(false)} aria-label="Đóng" className="rounded-lg p-2 hover:bg-slate-100"><X /></button></div><div className="grid gap-4 sm:grid-cols-2">{([['title','Tên tour'],['slug','Slug'],['destination','Điểm đến'],['duration','Thời lượng'],['price_per_person','Giá/người'],['image_url','URL ảnh']] as const).map(([key,label]) => <label key={key} className="text-sm font-semibold text-slate-700">{label}<input required={key !== 'image_url'} type={key === 'price_per_person' ? 'number' : 'text'} min={key === 'price_per_person' ? '0' : undefined} value={tourForm[key]} onChange={(e) => setTourForm((current) => ({ ...current, [key]: e.target.value, ...(key === 'title' && !current.id ? { slug: slugify(e.target.value) } : {}) }))} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#9F7D35]" /></label>)}<label className="text-sm font-semibold text-slate-700 sm:col-span-2">Mô tả<textarea rows={3} value={tourForm.description} onChange={(e) => setTourForm((current) => ({ ...current, description: e.target.value }))} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#9F7D35]" /></label>{([['highlights','Highlights (JSON array)'],['itinerary','Itinerary (JSON array)'],['flight_info','Flight info (JSON object)'],['hotel_info','Hotel info (JSON object)'],['transfer_info','Transfer info (JSON object)'],['guide_info','Guide info (JSON object)'],['immigration_guide','Immigration guide (JSON object)']] as const).map(([key,label]) => <label key={key} className="text-sm font-semibold text-slate-700 sm:col-span-2">{label}<textarea rows={key === 'itinerary' || key === 'immigration_guide' ? 6 : 3} value={tourForm[key]} onChange={(e) => setTourForm((current) => ({ ...current, [key]: e.target.value }))} spellCheck={false} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono text-xs outline-none focus:border-[#9F7D35]" /></label>)}<label className="text-sm font-semibold text-slate-700">Trạng thái<select value={tourForm.status} onChange={(e) => setTourForm((current) => ({ ...current, status: e.target.value as Tour['status'] }))} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm">{tourStatuses.map((status) => <option key={status}>{status}</option>)}</select></label></div><div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setTourEditorOpen(false)} className="rounded-xl border px-4 py-2.5 text-sm font-semibold">Hủy</button><button disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"><Save className="h-4 w-4" /> Lưu tour</button></div></form></div>}
    </div>
  );
};

const SupportCard: React.FC<{ item: SupportRow; busy: boolean; onUpdate: (item: SupportRow, status: string, response?: string) => Promise<void> }> = ({ item, busy, onUpdate }) => {
  const [response, setResponse] = useState(item.response);
  return <article className="rounded-2xl border border-[#E8E4DA] bg-white p-4 sm:p-5"><div className="flex flex-col justify-between gap-3 sm:flex-row"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#F4F1E8] px-2 py-1 text-[10px] font-bold uppercase">{item.kind}</span><span className="text-xs text-slate-500">{dateText(item.created_at)}</span>{item.priority && <span className="text-xs font-semibold text-amber-700">Ưu tiên: {item.priority}</span>}</div><h3 className="mt-2 font-bold text-[#0C1B2E]">{item.title}</h3><p className="mt-1 text-xs text-slate-500">{item.customer} {item.email ? '· ' + item.email : ''}</p><p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{item.detail}</p></div><div className="flex shrink-0 flex-col gap-2 sm:w-48"><label className="text-xs font-semibold text-slate-500">Trạng thái<select value={item.status} disabled={busy} onChange={(e) => void onUpdate(item, e.target.value, response)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm">{supportStatuses[item.kind].map((status) => <option key={status}>{status}</option>)}</select></label>{item.kind !== 'guide' && <><textarea rows={2} value={response} onChange={(e) => setResponse(e.target.value)} placeholder="Phản hồi khách hàng…" className="w-full rounded-lg border border-slate-200 px-2 py-2 text-xs" /><button disabled={busy} onClick={() => void onUpdate(item, item.status, response)} className="rounded-lg bg-[#0C1B2E] px-3 py-2 text-xs font-bold text-white disabled:opacity-60">Lưu phản hồi</button></>}</div></div></article>;
};
