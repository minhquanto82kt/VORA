import React from 'react';
import { Search, ClipboardList, CreditCard, BadgeCheck, FileText, Headset } from 'lucide-react';

const steps = [
  { icon: Search, number: '01', title: 'Chọn tour phù hợp', detail: 'So sánh điểm đến, lịch khởi hành, thời lượng, dịch vụ bao gồm và điều kiện đổi/hủy.' },
  { icon: ClipboardList, number: '02', title: 'Nhập thông tin hành khách', detail: 'Kiểm tra chính tả họ tên và chỉ cung cấp thông tin cần thiết cho dịch vụ đã chọn.' },
  { icon: CreditCard, number: '03', title: 'Kiểm tra chi phí và thanh toán', detail: 'Xem tổng tiền, các khoản phụ thu và chính sách hoàn tiền. Chỉ thanh toán qua cổng chính thức đã được xác minh.' },
  { icon: BadgeCheck, number: '04', title: 'Chờ xác nhận dịch vụ', detail: 'Theo dõi trạng thái booking. Đơn chỉ được xác nhận khi thanh toán và nhà cung cấp đã phản hồi hợp lệ.' },
  { icon: FileText, number: '05', title: 'Nhận hồ sơ chuyến đi', detail: 'Kiểm tra voucher, vé và thông tin dịch vụ. Mã minh họa trong bản demo không thay thế chứng từ do nhà cung cấp phát hành.' },
  { icon: Headset, number: '06', title: 'Theo dõi và nhận hỗ trợ', detail: 'Lưu mã booking và kênh hỗ trợ đã xác minh; gửi yêu cầu đổi/hủy sớm để được kiểm tra điều kiện áp dụng.' },
];

export const BookingProcess: React.FC = () => <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
  <div className="max-w-3xl mb-10">
    <span className="text-xs font-bold tracking-wider text-indigo-700 uppercase">Quy trình tác nghiệp</span>
    <h1 className="text-3xl font-black text-slate-900 mt-2">Từ chọn tour đến khi kết thúc chuyến đi</h1>
    <p className="text-sm text-slate-600 mt-3 leading-relaxed">Quy trình chuẩn giúp khách biết cần làm gì ở mỗi bước và giúp VORA theo dõi rõ trạng thái đơn hàng, thanh toán, xác nhận nhà cung cấp và hỗ trợ sau bán.</p>
  </div>
  <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {steps.map((step) => <li key={step.number} className="relative rounded-2xl border border-slate-200 bg-white p-5 flex gap-4">
      <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0"><step.icon className="w-5 h-5" /></div>
      <div><div className="text-xs font-bold text-indigo-600">BƯỚC {step.number}</div><h2 className="font-bold text-slate-900 mt-1">{step.title}</h2><p className="text-sm text-slate-600 mt-2 leading-relaxed">{step.detail}</p></div>
    </li>)}
  </ol>
  <div className="mt-6 p-5 rounded-2xl bg-slate-900 text-white">
    <h2 className="font-bold">Nguyên tắc trạng thái đơn hàng</h2>
    <p className="text-sm text-slate-300 mt-2 leading-relaxed">Tạo booking ≠ đã thanh toán ≠ nhà cung cấp đã xác nhận. Hệ thống nên lưu và hiển thị riêng từng trạng thái; không tạo mã PNR/voucher giả để khiến khách hiểu nhầm là dịch vụ đã được đặt thật.</p>
  </div>
</div>;
