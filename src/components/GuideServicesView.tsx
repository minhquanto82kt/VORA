import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays, CheckCircle2, Clock3, Globe2, MapPin, MessageCircle,
  Search, Send, ShieldCheck, Star, UserRound, Wallet, Wifi, BedDouble,
  TrainFront, BookOpen, Plus, Trash2, ClipboardList, Route,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { MOCK_TOURS } from '../data/mockTours';
import { TravelSupportRequestForm } from './TravelSupportRequestForm';
import type { Booking } from '../types';

interface GuideServicesViewProps { bookings: Booking[]; activeBookingId?: string; initialDestination?: string; }
interface GuideProfile {
  id: string; name: string; destination: string; languages: string[]; experience: number;
  hourlyRate: number; dailyRate: number; regions: string[]; bio: string; rating: number; reviews: number;
}
interface Activity { id: string; time: string; title: string; cost: number; }
interface DayPlan { id: string; date: string; activities: Activity[]; }
// Dữ liệu minh họa cho giao diện; chưa phải hồ sơ đối tác đã xác minh.
const guides: GuideProfile[] = [
  { id:'guide-cn-01',name:'Đối tác hướng dẫn viên Trung Quốc (mẫu)',destination:'Trung Quốc',languages:['Tiếng Việt','Tiếng Trung','Tiếng Anh'],experience:0,hourlyRate:500000,dailyRate:3200000,regions:['Thượng Hải','Bắc Kinh','Quảng Châu'],bio:'Hồ sơ mẫu để minh họa yêu cầu hướng dẫn viên cho khách du lịch tự túc; thông tin đối tác cần được VORA xác minh trước khi cung cấp dịch vụ.',rating:0,reviews:0 },
  { id:'guide-jp-01',name:'Đối tác hướng dẫn viên Nhật Bản (mẫu)',destination:'Nhật Bản',languages:['Tiếng Việt','Tiếng Nhật','Tiếng Anh'],experience:0,hourlyRate:600000,dailyRate:3800000,regions:['Tokyo','Osaka','Kyoto'],bio:'Hồ sơ mẫu để minh họa nhu cầu khám phá văn hóa, tuyến tàu và các khu vực địa phương.',rating:0,reviews:0 },
  { id:'guide-kr-01',name:'Đối tác hướng dẫn viên Hàn Quốc (mẫu)',destination:'Hàn Quốc',languages:['Tiếng Việt','Tiếng Hàn','Tiếng Anh'],experience:0,hourlyRate:500000,dailyRate:3200000,regions:['Seoul','Busan','Incheon'],bio:'Hồ sơ mẫu để minh họa hỗ trợ du khách tự túc về phương tiện và lịch trình tại điểm đến.',rating:0,reviews:0 },
];
const destinations = ['Trung Quốc','Nhật Bản','Hàn Quốc'];
const currency = (v:number) => new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}).format(v);
const localDate = (d:Date) => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const newId = () => typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now())+Math.random().toString(36).slice(2);
const sampleActivities = [
  {time:'09:00',title:'Tham quan điểm đến nổi bật',cost:200000},
  {time:'12:00',title:'Ăn trưa món địa phương',cost:180000},
  {time:'14:00',title:'Khám phá khu vực theo sở thích',cost:150000},
];

export const GuideServicesView: React.FC<GuideServicesViewProps> = ({ bookings, activeBookingId, initialDestination }) => {
  const { user } = useAuth();
  const booking = bookings.find((item)=>item.id===activeBookingId) || bookings[0] || null;
  const [tab,setTab] = useState<'guides'|'itinerary'|'essentials'|'support'>('guides');
  const [destination,setDestination] = useState(initialDestination && destinations.includes(initialDestination) ? initialDestination : booking?.destination && destinations.includes(booking.destination) ? booking.destination : 'Trung Quốc');
  const [language,setLanguage] = useState('Tất cả ngôn ngữ');
  const [query,setQuery] = useState('');
  const [selectedGuide,setSelectedGuide] = useState<GuideProfile|null>(null);
  const [serviceType,setServiceType] = useState<'hourly'|'daily'>('hourly');
  const [serviceDate,setServiceDate] = useState('');
  const [hours,setHours] = useState(3);
  const [people,setPeople] = useState(2);
  const [region,setRegion] = useState('');
  const [contactName,setContactName] = useState(user?.fullName || '');
  const [contactEmail,setContactEmail] = useState(user?.email || '');
  const [contactPhone,setContactPhone] = useState(user?.phone || '');
  const [serviceNotes,setServiceNotes] = useState('');
  const [message,setMessage] = useState('');
  const [error,setError] = useState('');
  const [sending,setSending] = useState(false);
  const [dayCount,setDayCount] = useState(3);
  const [startDate,setStartDate] = useState(localDate(new Date(Date.now()+14*86400000)));
  const [pace,setPace] = useState<'relaxed'|'balanced'|'active'>('balanced');
  const [planTitle,setPlanTitle] = useState('Hành trình của tôi');
  const [tripPurpose,setTripPurpose] = useState<'leisure'|'business'>('leisure');
  const [eventLocation,setEventLocation] = useState('');
  const [freeTime,setFreeTime] = useState('');
  const [guideNeeds,setGuideNeeds] = useState('');
  const [planDestination,setPlanDestination] = useState(destination);
  const [planDays,setPlanDays] = useState<DayPlan[]>([]);
  const [savedPlans,setSavedPlans] = useState<Array<{id:string;title:string;destination:string;days:DayPlan[];purpose:'leisure'|'business';eventLocation:string;freeTime:string;guideNeeds:string}>>([]);
  const [planMessage,setPlanMessage] = useState('');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('vora-self-guided-itineraries-v1');
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(parsed)) {
        setSavedPlans(parsed.filter((item): item is {id:string;title:string;destination:string;days:DayPlan[];purpose:'leisure'|'business';eventLocation:string;freeTime:string;guideNeeds:string} =>
          Boolean(item && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.destination === 'string' && Array.isArray(item.days))
        ).map((item) => ({
          ...item,
          purpose: item.purpose ?? 'leisure',
          eventLocation: item.eventLocation ?? '',
          freeTime: item.freeTime ?? '',
          guideNeeds: item.guideNeeds ?? '',
        })));
      }
    } catch {
      setSavedPlans([]);
    }
  }, []);

  const filteredGuides = useMemo(()=>guides.filter((guide)=>
    guide.destination===destination &&
    (language==='Tất cả ngôn ngữ' || guide.languages.includes(language)) &&
    (guide.name+' '+guide.bio+' '+guide.regions.join(' ')).toLowerCase().includes(query.toLowerCase())
  ),[destination,language,query]);
  const estimate = selectedGuide ? (serviceType==='hourly' ? selectedGuide.hourlyRate*hours : selectedGuide.dailyRate)*people : 0;

  const makePlan = () => {
    const count=Math.min(14,Math.max(1,Number(dayCount)||1));
    const activitiesPerDay=pace==='relaxed'?2:pace==='active'?4:3;
    const templates=[...sampleActivities,{time:'16:00',title:'Thời gian tự do / mua sắm',cost:200000}];
    const days:DayPlan[]=Array.from({length:count},(_,i)=>{
      const d=new Date(startDate+'T12:00:00'); d.setDate(d.getDate()+i);
      return {id:newId(),date:localDate(d),activities:Array.from({length:activitiesPerDay},(_,j)=>({...templates[j%templates.length],id:newId()}))};
    });
    setPlanDays(days); setPlanDestination(destination); setPlanTitle(planTitle.trim()||(tripPurpose==='business'?'Chuyến công tác ngắn hạn':'Hành trình tự túc')); setPlanMessage('Đã tạo lịch trình mẫu. Hãy thay tên hoạt động và chi phí theo kế hoạch thực tế.');
  };
  const updateActivity=(dayId:string,activityId:string,field:'time'|'title'|'cost',value:string)=>{
    setPlanDays(old=>old.map(day=>day.id!==dayId?day:{...day,activities:day.activities.map(a=>a.id!==activityId?a:{...a,[field]:field==='cost'?Math.max(0,Number(value)||0):value})}));
  };
  const addActivity=(dayId:string)=>setPlanDays(old=>old.map(day=>day.id!==dayId?day:{...day,activities:[...day.activities,{id:newId(),time:'17:00',title:'Hoạt động mới',cost:0}]}));
  const removeActivity=(dayId:string,activityId:string)=>setPlanDays(old=>old.map(day=>day.id!==dayId?day:{...day,activities:day.activities.filter(a=>a.id!==activityId)}));
  const savePlan=()=>{
    if(!planDays.length){setPlanMessage('Hãy tạo lịch trình trước khi lưu.');return;}
    const item={id:newId(),title:planTitle,destination:planDestination,days:planDays,purpose:tripPurpose,eventLocation:eventLocation.trim(),freeTime:freeTime.trim(),guideNeeds:guideNeeds.trim()};
    const next=[item,...savedPlans];
    setSavedPlans(next);
    try{window.localStorage.setItem('vora-self-guided-itineraries-v1',JSON.stringify(next));setPlanMessage('Đã lưu lịch trình trên trình duyệt này.');}
    catch{setPlanMessage('Không thể lưu vào trình duyệt; lịch trình vẫn đang hiển thị.');}
  };
  const submitGuideRequest=async(e:React.FormEvent)=>{
    e.preventDefault();setMessage('');setError('');
    if(!selectedGuide){setError('Hãy chọn một hướng dẫn viên trước khi gửi.');return;}
    if(!serviceDate||!contactName.trim()||!contactEmail.trim()||!contactPhone.trim()){setError('Vui lòng điền ngày, họ tên, email và số điện thoại.');return;}
    setSending(true);
    try{
      const payload={
        guide_id:selectedGuide.id,destination:selectedGuide.destination,service_date:serviceDate,
        service_type:serviceType,duration_hours:serviceType==='hourly'?hours:null,
        group_size:people,service_region:region.trim()||null,contact_name:contactName.trim(),
        contact_email:contactEmail.trim().toLowerCase(),contact_phone:contactPhone.trim(),
        notes:serviceNotes.trim()||null,estimated_total:estimate,currency:'VND',
        related_booking_id:booking?.dbId||null,
      };
      if(supabase&&isSupabaseConfigured&&user){
        const {error:insertError}=await supabase.from('guide_service_requests').insert({...payload,user_id:user.id});
        if(insertError)throw insertError;
        setMessage('Đã gửi yêu cầu lên VORA. Đây là yêu cầu chờ xác nhận, chưa phải đặt dịch vụ thành công.');
      }else{
        const key='vora-guide-service-requests-v1';
        const old=JSON.parse(window.localStorage.getItem(key)||'[]');
        window.localStorage.setItem(key,JSON.stringify([{...payload,id:newId(),status:'saved_on_this_device',created_at:new Date().toISOString(),related_booking_code:booking?.id||null},...(Array.isArray(old)?old:[])]));
        setMessage('Đã lưu yêu cầu trên thiết bị để trình diễn. Chưa gửi tới hướng dẫn viên/VORA; cần đăng nhập và kết nối Supabase để gửi trực tuyến.');
      }
      setSelectedGuide(null);setServiceNotes('');
    }catch(err){setError(err instanceof Error?err.message:'Không gửi được yêu cầu. Vui lòng thử lại.');}
    finally{setSending(false);}
  };

  const tabs=[
    {id:'guides' as const,label:'Tìm hướng dẫn viên',icon:UserRound},
    {id:'itinerary' as const,label:'Lịch trình tự túc',icon:Route},
    {id:'essentials' as const,label:'Cẩm nang thực tế',icon:BookOpen},
    {id:'support' as const,label:'Hỗ trợ thủ tục',icon:ShieldCheck},
  ];
  return <div className="mx-auto max-w-7xl space-y-7">
    <section className="relative overflow-hidden rounded-3xl bg-[#0C1B2E] px-6 py-8 text-white sm:px-9 sm:py-10">
      <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#C4A35A]/15 blur-3xl"/>
      <div className="relative max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#E8D8B4]"><Globe2 className="h-4 w-4"/>DỊCH VỤ ĐỒNG HÀNH TỰ TÚC</span>
        <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Đi theo cách của bạn. Có người hỗ trợ khi cần.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">Tìm hướng dẫn viên theo ngôn ngữ, kinh nghiệm, khu vực và ngân sách; tự xây dựng lịch trình, xem cẩm nang thực tế và gửi yêu cầu hỗ trợ thủ tục — không bắt buộc mua tour trọn gói.</p>
      </div>
      <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
        {[['Hướng dẫn viên linh hoạt','Theo giờ hoặc theo ngày'],['Tự chủ lịch trình','Thêm, sửa và ước tính chi phí'],['Hỗ trợ thủ tục','Gửi yêu cầu độc lập với tour']].map(([title,desc])=><div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-sm font-bold">{title}</p><p className="mt-1 text-xs text-slate-300">{desc}</p></div>)}
      </div>
    </section>
    <div className="flex gap-2 overflow-x-auto rounded-2xl border border-[#E4E0D7] bg-white p-2">
      {tabs.map(item=><button key={item.id} type="button" onClick={()=>setTab(item.id)} className={'inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition '+(tab===item.id?'bg-[#0C1B2E] text-white':'text-slate-600 hover:bg-slate-100')}><item.icon className="h-4 w-4"/>{item.label}</button>)}
    </div>

    {tab==='guides'&&<div className="space-y-5">
      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 sm:p-6">
        <div className="mb-4"><h2 className="text-xl font-black text-slate-900">Tìm người đồng hành phù hợp</h2><p className="mt-1 text-sm text-slate-500">Hồ sơ và giá hiển thị là dữ liệu mẫu phục vụ bản demo, chưa phải danh sách nhà cung cấp đã xác minh.</p></div>
        <div className="grid gap-3 md:grid-cols-3">
          <label className="text-sm font-semibold text-slate-700">Điểm đến<select value={destination} onChange={e=>setDestination(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal">{destinations.map(d=><option key={d}>{d}</option>)}</select></label>
          <label className="text-sm font-semibold text-slate-700">Ngôn ngữ<select value={language} onChange={e=>setLanguage(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal">{['Tất cả ngôn ngữ','Tiếng Việt','Tiếng Anh','Tiếng Trung','Tiếng Nhật','Tiếng Hàn'].map(l=><option key={l}>{l}</option>)}</select></label>
          <label className="text-sm font-semibold text-slate-700">Tìm khu vực / tên<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ví dụ: Tokyo, MRT..." className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal outline-none focus:border-[#C4A35A]"/></label>
        </div>
      </section>
      {filteredGuides.length===0?<div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">Chưa có hồ sơ phù hợp. Thử chọn ngôn ngữ khác hoặc gửi yêu cầu hỗ trợ.</div>:<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredGuides.map(guide=><article key={guide.id} className="flex flex-col rounded-2xl border border-[#E4E0D7] bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F0EDE5] text-[#9F7D35]"><UserRound className="h-6 w-6"/></div><div className="min-w-0 flex-1"><h3 className="font-black text-slate-900">{guide.name}</h3><p className="mt-0.5 text-xs text-slate-500">{guide.destination} · {guide.experience>0?`${guide.experience} năm kinh nghiệm`:'kinh nghiệm chưa xác minh'}</p>{guide.reviews>0?<p className="mt-1 flex items-center gap-1 text-xs font-bold text-amber-600"><Star className="h-3.5 w-3.5 fill-current"/>{guide.rating.toFixed(1)} <span className="font-normal text-slate-400">({guide.reviews} đánh giá mẫu)</span></p>:<p className="mt-1 text-xs text-slate-500">Chưa có đánh giá được xác minh</p>}</div></div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{guide.bio}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{guide.languages.map(l=><span key={l} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{l}</span>)}</div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500"><MapPin className="mt-0.5 h-4 w-4 shrink-0"/>{guide.regions.join(' · ')}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4"><div><p className="text-xs text-slate-500">Theo giờ</p><p className="mt-1 font-black text-slate-900">{currency(guide.hourlyRate)}<span className="text-xs font-normal text-slate-400">/giờ</span></p></div><div><p className="text-xs text-slate-500">Theo ngày</p><p className="mt-1 font-black text-slate-900">{currency(guide.dailyRate)}<span className="text-xs font-normal text-slate-400">/ngày</span></p></div></div>
          <button type="button" onClick={()=>{setSelectedGuide(guide);setRegion(guide.regions[0]||'');setDestination(guide.destination);setError('');setMessage('');}} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-3 text-sm font-bold text-white hover:bg-[#142C45]"><CalendarDays className="h-4 w-4"/>Gửi yêu cầu đặt HDV</button>
        </article>)}
      </div>}
      {selectedGuide&&<div className="rounded-2xl border border-[#C4A35A]/50 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-[#9F7D35]">Yêu cầu dịch vụ</p><h2 className="mt-1 text-xl font-black text-slate-900">{selectedGuide.name}</h2><p className="mt-1 text-sm text-slate-500">Chưa phải xác nhận đặt chỗ. VORA cần xác minh khả năng cung cấp trước.</p></div><button type="button" onClick={()=>setSelectedGuide(null)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600">Đóng</button></div>
        <form onSubmit={submitGuideRequest} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-slate-700">Hình thức<select value={serviceType} onChange={e=>setServiceType(e.target.value as 'hourly'|'daily')} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal"><option value="hourly">Theo giờ</option><option value="daily">Theo ngày</option></select></label>
          <label className="text-sm font-semibold text-slate-700">Ngày sử dụng<input type="date" required min={localDate(new Date())} value={serviceDate} onChange={e=>setServiceDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          {serviceType==='hourly'&&<label className="text-sm font-semibold text-slate-700">Số giờ (1–12)<input type="number" min={1} max={12} value={hours} onChange={e=>setHours(Math.min(12,Math.max(1,Number(e.target.value)||1)))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>}
          <label className="text-sm font-semibold text-slate-700">Số khách<input type="number" min={1} max={20} value={people} onChange={e=>setPeople(Math.min(20,Math.max(1,Number(e.target.value)||1)))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Khu vực / điểm hẹn<input value={region} onChange={e=>setRegion(e.target.value)} maxLength={180} placeholder="Khu vực gặp mặt hoặc điểm tham quan" className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="text-sm font-semibold text-slate-700">Họ tên liên hệ<input required value={contactName} onChange={e=>setContactName(e.target.value)} maxLength={120} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="text-sm font-semibold text-slate-700">Email<input required type="email" value={contactEmail} onChange={e=>setContactEmail(e.target.value)} maxLength={254} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Số điện thoại<input required type="tel" value={contactPhone} onChange={e=>setContactPhone(e.target.value)} maxLength={32} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Yêu cầu riêng<textarea value={serviceNotes} onChange={e=>setServiceNotes(e.target.value)} rows={3} maxLength={1500} placeholder="Ngôn ngữ ưu tiên, nhu cầu di chuyển hoặc điểm tham quan..." className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <div className="rounded-xl bg-[#F7F5EF] p-4 sm:col-span-2"><p className="text-xs text-slate-500">Chi phí tham khảo theo hồ sơ mẫu · {people} khách</p><p className="mt-1 text-2xl font-black text-slate-900">{currency(estimate)}</p><p className="mt-1 text-xs text-slate-500">Chưa gồm vé vào cửa, ăn uống, đi lại và phụ phí nếu có. Giá cuối cùng cần được xác nhận.</p></div>
          {booking&&<p className="rounded-xl bg-sky-50 p-3 text-sm text-sky-900 sm:col-span-2">Có thể liên kết với booking <strong>{booking.id}</strong>. Khách vẫn có thể gửi yêu cầu độc lập với tour.</p>}
          {error&&<p role="alert" className="text-sm text-rose-700 sm:col-span-2">{error}</p>}{message&&<p role="status" className="text-sm text-emerald-700 sm:col-span-2">{message}</p>}
          <button disabled={sending} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-5 py-3 font-bold text-white disabled:opacity-60 sm:col-span-2"><Send className="h-4 w-4"/>{sending?'Đang gửi...':'Gửi yêu cầu đặt hướng dẫn viên'}</button>
        </form>
      </div>}
    </div>}

    {tab==='itinerary'&&<div className="grid items-start gap-5 lg:grid-cols-[0.75fr_1.25fr]">
      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 sm:p-6"><h2 className="text-xl font-black text-slate-900">Tạo hành trình của riêng bạn</h2><p className="mt-1 text-sm leading-6 text-slate-500">Tạo lịch trình gợi ý, chỉnh sửa từng hoạt động và tự ước tính chi phí. Dữ liệu mẫu không phải lịch trình tối ưu theo giao thông thời gian thực.</p>
        <div className="mt-5 space-y-4">
          <label className="block text-sm font-semibold text-slate-700">Mục đích chuyến đi<select value={tripPurpose} onChange={e=>setTripPurpose(e.target.value as typeof tripPurpose)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal"><option value="leisure">Du lịch tự túc</option><option value="business">Công tác ngắn hạn / hội nghị / sự kiện kết hợp du lịch</option></select></label>
          <label className="block text-sm font-semibold text-slate-700">Tên chuyến đi<input value={planTitle} onChange={e=>setPlanTitle(e.target.value)} maxLength={100} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="block text-sm font-semibold text-slate-700">Điểm đến<select value={destination} onChange={e=>setDestination(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal">{destinations.map(d=><option key={d}>{d}</option>)}</select></label>
          <label className="block text-sm font-semibold text-slate-700">Ngày bắt đầu<input type="date" min={localDate(new Date())} value={startDate} onChange={e=>setStartDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="block text-sm font-semibold text-slate-700">Số ngày (1–14)<input type="number" min={1} max={14} value={dayCount} onChange={e=>setDayCount(Math.min(14,Math.max(1,Number(e.target.value)||1)))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal"/></label>
          <label className="block text-sm font-semibold text-slate-700">Nhịp độ<select value={pace} onChange={e=>setPace(e.target.value as typeof pace)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal"><option value="relaxed">Thư thả · 2 hoạt động/ngày</option><option value="balanced">Cân bằng · 3 hoạt động/ngày</option><option value="active">Khám phá nhiều · 4 hoạt động/ngày</option></select></label>
          {tripPurpose==='business'&&<div className="space-y-4 rounded-xl border border-sky-200 bg-sky-50 p-4">
            <p className="text-sm font-bold text-sky-950">Thông tin bổ sung cho khách công tác</p>
            <label className="block text-sm font-semibold text-slate-700">Địa điểm hội nghị / cuộc họp<input value={eventLocation} onChange={e=>setEventLocation(e.target.value)} maxLength={160} placeholder="Ví dụ: trung tâm hội nghị hoặc địa chỉ văn phòng" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal"/></label>
            <label className="block text-sm font-semibold text-slate-700">Khung giờ rảnh dự kiến<input value={freeTime} onChange={e=>setFreeTime(e.target.value)} maxLength={160} placeholder="Ví dụ: sau 17:00 hoặc chiều ngày cuối" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal"/></label>
            <label className="block text-sm font-semibold text-slate-700">Nhu cầu hướng dẫn viên / di chuyển<textarea value={guideNeeds} onChange={e=>setGuideNeeds(e.target.value)} maxLength={600} rows={2} placeholder="Ví dụ: đón tại khách sạn, hỗ trợ ngôn ngữ, đi cùng sau cuộc họp" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 font-normal"/></label>
          </div>}
          <button type="button" onClick={makePlan} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0C1B2E] px-4 py-3 font-bold text-white"><Route className="h-4 w-4"/>Tạo lịch trình</button>
        </div>
      </section>
      <section className="space-y-4">
        {!planDays.length?<div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><CalendarDays className="mx-auto h-8 w-8 text-slate-300"/><h3 className="mt-3 font-bold text-slate-800">Lịch trình sẽ hiện ở đây</h3><p className="mt-1 text-sm text-slate-500">Nhập thông tin và chọn “Tạo lịch trình”.</p></div>:<>
          <div className="rounded-2xl border border-[#E4E0D7] bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-black text-slate-900">{planTitle}</h2><p className="mt-1 text-sm text-slate-500">{planDestination} · {planDays.length} ngày · {tripPurpose==='business'?'Công tác ngắn hạn':'Du lịch tự túc'}</p>{tripPurpose==='business'&&<div className="mt-3 space-y-1 text-sm text-slate-600">{eventLocation&&<p><strong>Địa điểm sự kiện:</strong> {eventLocation}</p>}{freeTime&&<p><strong>Thời gian rảnh:</strong> {freeTime}</p>}{guideNeeds&&<p><strong>Nhu cầu hỗ trợ:</strong> {guideNeeds}</p>}</div>}</div><button type="button" onClick={savePlan} className="rounded-xl bg-[#C4A35A] px-4 py-2.5 text-sm font-bold text-[#0C1B2E]">Lưu lịch trình</button></div><p className="mt-3 text-sm text-slate-600">Tổng chi phí hoạt động ước tính: <strong>{currency(planDays.reduce((sum,d)=>sum+d.activities.reduce((s,a)=>s+a.cost,0),0))}/người</strong></p></div>
          {planDays.map((day,index)=><section key={day.id} className="rounded-2xl border border-[#E4E0D7] bg-white p-4 sm:p-5"><div className="mb-3 flex items-center justify-between"><h3 className="font-black text-slate-900">Ngày {index+1} · {day.date}</h3><span className="text-xs text-slate-500">{day.activities.length} hoạt động</span></div><div className="space-y-3">{day.activities.map(activity=><div key={activity.id} className="grid gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-[90px_minmax(0,1fr)_130px_32px]"><label className="text-xs text-slate-500">Giờ<input type="time" value={activity.time} onChange={e=>updateActivity(day.id,activity.id,'time',e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800"/></label><label className="text-xs text-slate-500">Hoạt động<input value={activity.title} onChange={e=>updateActivity(day.id,activity.id,'title',e.target.value)} maxLength={140} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800"/></label><label className="text-xs text-slate-500">Chi phí/người<input type="number" min={0} value={activity.cost} onChange={e=>updateActivity(day.id,activity.id,'cost',e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-800"/><span className="mt-1 block text-slate-700">{currency(activity.cost)}</span></label><button type="button" onClick={()=>removeActivity(day.id,activity.id)} aria-label="Xóa hoạt động" className="mt-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4"/></button></div>)}</div><button type="button" onClick={()=>addActivity(day.id)} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-bold text-slate-600"><Plus className="h-4 w-4"/>Thêm hoạt động</button></section>)}
        </>}
        {planMessage&&<p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{planMessage}</p>}
        {savedPlans.length>0&&<section className="rounded-2xl border border-[#E4E0D7] bg-white p-5"><h3 className="font-black text-slate-900">Lịch trình đã lưu trong phiên này</h3><div className="mt-3 space-y-2">{savedPlans.map(p=><div key={p.id} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"><div><p className="text-sm font-bold text-slate-800">{p.title}</p><p className="text-xs text-slate-500">{p.destination} · {p.days.length} ngày</p></div><button type="button" onClick={()=>{setPlanTitle(p.title);setDestination(p.destination);setPlanDestination(p.destination);setPlanDays(p.days);setTripPurpose(p.purpose);setEventLocation(p.eventLocation);setFreeTime(p.freeTime);setGuideNeeds(p.guideNeeds);setPlanMessage('Đã mở lịch trình đã lưu.');}} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold">Mở</button></div>)}</div></section>}
      </section>
    </div>}

    {tab==='essentials'&&<div className="grid gap-5 md:grid-cols-2">
      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 sm:p-6"><div className="flex items-center gap-3"><div className="rounded-xl bg-sky-50 p-3 text-sky-700"><TrainFront className="h-5 w-5"/></div><div><h2 className="font-black text-slate-900">Phương tiện địa phương</h2><p className="text-xs text-slate-500">Gợi ý cần kiểm tra theo thành phố</p></div></div><div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">{[{flag:'🇨🇳',name:'Trung Quốc',desc:'Tàu điện, tàu cao tốc và ứng dụng thanh toán phổ biến; kiểm tra yêu cầu hộ chiếu, ứng dụng và đặt vé trước.'},{flag:'🇯🇵',name:'Nhật Bản',desc:'Tàu điện, IC card và tra tuyến; kiểm tra tuyến cuối ngày và phí đặt chỗ.'},{flag:'🇰🇷',name:'Hàn Quốc',desc:'Tàu điện, xe buýt và thẻ giao thông; kiểm tra tuyến xe đêm.'},].map(({flag,name,desc})=><div key={name} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3"><span aria-hidden="true" className="mt-0.5 text-2xl leading-none">{flag}</span><div className="min-w-0"><p className="font-bold text-slate-800">{name}</p><p className="mt-1">{desc}</p></div></div>)}</div><p className="mt-3 text-xs text-slate-500">Đây là hướng dẫn tổng quát, không phải lịch chạy trực tiếp. Kiểm tra website/ứng dụng chính thức của đơn vị vận tải.</p></section>
      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 sm:p-6"><div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><Wifi className="h-5 w-5"/></div><div><h2 className="font-black text-slate-900">SIM / eSIM quốc tế</h2><p className="text-xs text-slate-500">Checklist trước khi mua</p></div></div><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">{['Kiểm tra điện thoại có hỗ trợ eSIM và không bị khóa mạng.','So sánh dung lượng, số ngày hiệu lực, tốc độ và chính sách chia sẻ hotspot.','Kiểm tra thời điểm kích hoạt: lúc cài đặt hay khi kết nối mạng tại điểm đến.','Giữ mã QR eSIM và hướng dẫn cài đặt ở nơi an toàn; không chia sẻ công khai.','Xác nhận gói có số điện thoại/nhận SMS hay chỉ cung cấp dữ liệu internet.'].map((item)=><li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600"/>{item}</li>)}</ul></section>
      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 sm:p-6"><div className="flex items-center gap-3"><div className="rounded-xl bg-amber-50 p-3 text-amber-700"><BedDouble className="h-5 w-5"/></div><div><h2 className="font-black text-slate-900">Lưu trú & sinh hoạt</h2><p className="text-xs text-slate-500">Điều cần xác nhận trước khi đặt</p></div></div><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">{['Kiểm tra địa chỉ, giờ nhận/trả phòng, tiền đặt cọc và thuế/phí.','Đọc điều kiện hủy, đổi ngày, hành lý gửi trước và lưu giữ hành lý.','Xác nhận cơ sở có yêu cầu hộ chiếu hoặc đăng ký khách lưu trú theo luật địa phương.','Lưu địa chỉ bằng ngôn ngữ địa phương và số điện thoại của nơi lưu trú.','Tuân thủ giờ yên tĩnh, quy định hút thuốc, phân loại rác và nội quy khu dân cư.'].map(item=><li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600"/>{item}</li>)}</ul></section>
      <section className="rounded-2xl border border-[#E4E0D7] bg-white p-5 sm:p-6"><div className="flex items-center gap-3"><div className="rounded-xl bg-violet-50 p-3 text-violet-700"><ClipboardList className="h-5 w-5"/></div><div><h2 className="font-black text-slate-900">Checklist trước chuyến đi</h2><p className="text-xs text-slate-500">Tự kiểm tra trước ngày khởi hành</p></div></div><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">{['Kiểm tra hộ chiếu, visa và điều kiện nhập cảnh theo quốc tịch.','Lưu bản sao vé, xác nhận lưu trú và bảo hiểm ở nơi an toàn.','Kiểm tra thời tiết, cảnh báo địa phương và phương án di chuyển từ sân bay.','Lưu số liên hệ khẩn cấp chính thức và thông tin bảo hiểm.','Kiểm tra giới hạn hành lý, pin dự phòng, thuốc và vật dụng bị hạn chế.'].map(item=><li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600"/>{item}</li>)}</ul></section>
    </div>}

    {tab==='support'&&<div className="space-y-5">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"><strong>Lưu ý:</strong> điều kiện visa, tờ khai điện tử và đăng ký lưu trú thay đổi theo quốc tịch, điểm đến và ngày đi. Cẩm nang này không thay thế hướng dẫn từ cơ quan chính thức. Không có quy tắc hộ chiếu “6 tháng” áp dụng cho mọi quốc gia và mọi trường hợp.</div>
      <div className="grid gap-4 md:grid-cols-2">{MOCK_TOURS.map(tour=><article key={tour.id} className="rounded-2xl border border-[#E4E0D7] bg-white p-5"><p className="text-xs font-bold uppercase tracking-widest text-[#9F7D35]">{tour.destination}</p><h3 className="mt-1 font-black text-slate-900">{tour.immigrationGuide.systemName}</h3><p className="mt-2 text-sm leading-6 text-slate-600">Thời gian tham khảo: {tour.immigrationGuide.requiredTimeframe}. Hãy đọc yêu cầu mới nhất và xác nhận đường dẫn trước khi nhập dữ liệu cá nhân.</p><a href={tour.immigrationGuide.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:underline">Mở nguồn chính thức <MessageCircle className="h-4 w-4"/></a></article>)}</div>
      <TravelSupportRequestForm initialDestination={destination} relatedBooking={booking}/>
    </div>}
    <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs leading-5 text-slate-500"><p className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"/>Các hồ sơ HDV, giá, đánh giá và lịch trình trên giao diện này là dữ liệu minh họa. Không được coi yêu cầu là đặt chỗ đã xác nhận. Dịch vụ thật cần xác minh danh tính/giấy phép, lịch trống, điều kiện cung cấp và giá cuối cùng.</p></div>
  </div>;
};
