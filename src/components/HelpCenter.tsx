import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, CreditCard, Luggage, Plane, LifeBuoy } from 'lucide-react';

const topics = [
  { category: 'Đặt tour', icon: Plane, items: [
    { q: 'Đặt tour tại VORA gồm những bước nào?', a: 'Chọn tour và ngày khởi hành, nhập thông tin hành khách cần thiết, kiểm tra tổng chi phí rồi gửi yêu cầu đặt tour. Chỉ xem đơn là đã xác nhận khi trạng thái booking hiển thị rõ ràng là “Đã xác nhận”.' },
    { q: 'Tôi cần cung cấp hộ chiếu ngay khi xem tour không?', a: 'Không. Chỉ cung cấp dữ liệu cần thiết khi quy trình đặt tour yêu cầu và sau khi đã hiểu mục đích sử dụng. Không gửi ảnh hộ chiếu qua kênh không an toàn.' },
  ]},
  { category: 'Thanh toán', icon: CreditCard, items: [
    { q: 'VORA hiện đã nhận thanh toán thật chưa?', a: 'Bản demo học thuật có thể mô phỏng bước thanh toán. Nếu màn hình không nêu rõ cổng thanh toán và biên nhận hợp lệ, hãy coi giao dịch là mô phỏng, không nhập thông tin thẻ thật và không xem trạng thái demo là xác nhận thanh toán.' },
    { q: 'Khi nào đơn được xác nhận?', a: 'Đơn chỉ nên được coi là xác nhận sau khi hệ thống nhận được phản hồi thanh toán hợp lệ và nhà cung cấp xác nhận dịch vụ. Mã PNR hoặc voucher tự sinh trong bản demo không thay thế xác nhận từ hãng bay/khách sạn.' },
  ]},
  { category: 'Hành lý & giấy tờ', icon: Luggage, items: [
    { q: 'Hành lý được mang bao nhiêu?', a: 'Hạn mức phụ thuộc hãng bay, hạng vé và hành trình cụ thể. Kiểm tra điều kiện của tour và xác nhận lại với nhà cung cấp trước ngày khởi hành; không mặc định mọi tour đều có cùng hạn mức.' },
    { q: 'VORA có làm thủ tục nhập cảnh thay tôi không?', a: 'Cẩm nang VORA có thể hướng dẫn các bước và liên kết tới cổng chính thức. Điều kiện nhập cảnh thay đổi theo quốc tịch, điểm đến và thời điểm; khách cần kiểm tra nguồn chính thức và tự chịu trách nhiệm về tính chính xác của khai báo.' },
  ]},
  { category: 'Đổi, hủy & hỗ trợ', icon: LifeBuoy, items: [
    { q: 'Tôi muốn đổi hoặc hủy tour thì làm sao?', a: 'Liên hệ bộ phận hỗ trợ kèm mã booking. Phí và khả năng đổi/hủy phụ thuộc điều kiện của từng dịch vụ và nhà cung cấp. Không nên coi yêu cầu đã được xử lý cho tới khi nhận được xác nhận bằng văn bản.' },
    { q: 'Tôi cần hỗ trợ khẩn cấp trong chuyến đi?', a: 'Lưu sẵn thông tin liên hệ chính thức của hãng bay, khách sạn, bảo hiểm và cơ quan khẩn cấp tại điểm đến. Kênh hỗ trợ hiển thị trên bản demo cần được xác minh trước khi sử dụng cho chuyến đi thật.' },
  ]},
];

export const HelpCenter: React.FC = () => {
  const [openItem, setOpenItem] = useState('Đặt tour-0');
  return <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div className="max-w-3xl mb-8">
      <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1.5"><ShieldCheck className="w-4 h-4" /> TRUNG TÂM TRỢ GIÚP VORA</div>
      <h1 className="text-3xl font-black text-slate-900 mt-3">Có câu hỏi? Bắt đầu từ đây.</h1>
      <p className="text-sm text-slate-600 mt-2 leading-relaxed">Tra cứu thông tin đặt tour, thanh toán, giấy tờ và xử lý phát sinh. Điều kiện cuối cùng cần căn cứ vào xác nhận đơn và chính sách của nhà cung cấp.</p>
    </div>
    <div className="space-y-6">
      {topics.map((topic) => <section key={topic.category} className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
        <h2 className="flex items-center gap-2 font-bold text-slate-900 mb-3"><topic.icon className="w-5 h-5 text-indigo-600" />{topic.category}</h2>
        <div className="divide-y divide-slate-100">
          {topic.items.map((item, index) => {
            const key = topic.category + '-' + index;
            const expanded = openItem === key;
            return <div key={key}>
              <button type="button" aria-expanded={expanded} onClick={() => setOpenItem(expanded ? '' : key)} className="w-full py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold text-slate-800 hover:text-indigo-700">
                <span>{item.q}</span><ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
              {expanded && <p className="pb-4 text-sm text-slate-600 leading-relaxed">{item.a}</p>}
            </div>;
          })}
        </div>
      </section>)}
    </div>
    <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><strong>Lưu ý về bản demo:</strong> các nội dung hướng dẫn là thông tin tham khảo; hotline, email, thanh toán và cam kết dịch vụ cần được xác minh trước khi đưa website vào vận hành thật.</div>
  </div>;
};
