import React, { useState } from 'react';
import {
  ShieldCheck, ExternalLink, CheckCircle2, AlertTriangle, FileText,
  HelpCircle, MessageSquare, ChevronRight, Lock, BookOpen, Send
} from 'lucide-react';
import { TourPackage } from '../types';
import { MOCK_TOURS } from '../data/mockTours';

interface ImmigrationGuideViewProps {
  initialTour?: TourPackage;
}

export const ImmigrationGuideView: React.FC<ImmigrationGuideViewProps> = ({ initialTour }) => {
  const [selectedTourId, setSelectedTourId] = useState<string>(initialTour?.id || MOCK_TOURS[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'vora'; text: string; time: string }>>([
    {
      sender: 'vora',
      text: 'Xin chào! Tôi là Trợ lý Thủ tục Xuất Nhập Cảnh VORA. Bạn cần hướng dẫn điền mục nào trên tờ khai SG Arrival Card, Visit Japan Web hay K-ETA?',
      time: '10:00'
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState('');

  const currentTour = MOCK_TOURS.find(t => t.id === selectedTourId) || MOCK_TOURS[0];
  const guide = currentTour.immigrationGuide;

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuestion.trim()) return;

    const userText = inputQuestion;
    const newMsg = {
      sender: 'user' as const,
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setInputQuestion('');

    setTimeout(() => {
      let botResponse = 'VORA xin phản hồi: Bạn hãy đối chiếu với mục thông tin khách sạn và mã PNR trong E-Voucher. Hộ chiếu cần còn hạn trên 6 tháng. Nếu cần hỗ trợ khẩn cấp, HDV bản địa luôn sẵn sàng qua Zalo!';

      const lower = userText.toLowerCase();
      if (lower.includes('hạn') || lower.includes('tháng') || lower.includes('hộ chiếu')) {
        botResponse = 'Quy định quốc tế yêu cầu hộ chiếu phải còn hạn ít nhất 6 tháng kể từ ngày khởi hành. Nếu còn dưới 6 tháng, bạn cần làm thủ tục đổi hộ chiếu gắn chip mới trước ngày bay nhé!';
      } else if (lower.includes('khách sạn') || lower.includes('địa chỉ')) {
        botResponse = `Tại mục Address in ${guide.country}, bạn điền tên khách sạn "${currentTour.hotel.name}" và địa chỉ "${currentTour.hotel.location}". Mọi thông tin đã được ghi rõ trong E-Voucher của bạn.`;
      } else if (lower.includes('phí') || lower.includes('tiền')) {
        botResponse = `Lưu ý quan trọng: Tờ khai ${guide.systemName} trên cổng chính thức là hoàn toàn MIỄN PHÍ 100%! Tuyệt đối không nộp tiền cho các website giả mạo.`;
      }

      setChatMessages(prev => [
        ...prev,
        {
          sender: 'vora',
          text: botResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 600);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Title & Country Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
            <BookOpen className="w-4 h-4" />
            <span>Bộ Hướng Dẫn Số (Digital Guide Book)</span>
            <span aria-hidden="true">·</span>
            <span>Cam Kết Chuẩn 100%</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 mt-1">
            Chủ Động Tự Khai Báo Xuất Nhập Cảnh Quốc Tế
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Hướng dẫn step-by-step từng bước, đối chiếu song ngữ Anh - Việt, mẫu điền sẵn và link cổng chính thức.
          </p>
        </div>

        {/* Country Tabs */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
          {MOCK_TOURS.map(t => (
            <button
              key={t.id}
              onClick={() => {
                setSelectedTourId(t.id);
                setActiveStepIndex(0);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedTourId === t.id
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.destination}
            </button>
          ))}
        </div>
      </div>

      {/* Security Value Proposition Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-900 via-slate-900 to-indigo-950 text-white shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Lock className="w-4 h-4" />
            <span>An Toàn & Riêng Tư Tuyệt Đối Cho Dữ Liệu Hộ Chiếu</span>
          </div>
          <h3 className="text-base font-bold">
            Tại sao VORA đồng hành giúp bạn tự khai báo thay vì làm hộ?
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Việc tự thao tác trên cổng chính thức giúp bạn làm chủ 100% dữ liệu nhạy cảm (số hộ chiếu, ảnh chân dung, căn cước), loại bỏ nguy cơ lộ lọt thông tin cá nhân qua bên trung gian thứ ba. VORA cung cấp cẩm nang chi tiết như có chuyên gia ngồi cạnh!
          </p>
        </div>

        <a
          href={guide.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 shrink-0 shadow-md"
        >
          <span>Truy Cập Cổng Chính Thức</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Main Interactive Guide & Side Help */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Step-by-Step Interactive Form Guide */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase">Hệ Thống Thủ Tục</span>
                <h3 className="text-base font-extrabold text-slate-900">{guide.systemName}</h3>
                <p className="text-xs text-indigo-600 font-semibold mt-0.5">
                  ⏱ Thời gian thực hiện: {guide.requiredTimeframe}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400">Bước thực hiện:</span>
                <div className="text-sm font-bold text-slate-900">
                  {activeStepIndex + 1} / {guide.steps.length}
                </div>
              </div>
            </div>

            {/* Step navigation pills */}
            <div className="flex items-center gap-2 py-4 overflow-x-auto">
              {guide.steps.map((st, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    activeStepIndex === idx
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Bước {st.stepNumber}: {st.title.split(' ')[0]}...
                </button>
              ))}
            </div>

            {/* Current Step Detailed Card */}
            {guide.steps[activeStepIndex] && (
              <div className="space-y-4 p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">
                    {guide.steps[activeStepIndex].stepNumber}
                  </span>
                  <span>{guide.steps[activeStepIndex].title}</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-white rounded-lg border border-slate-200">
                    <span className="text-[11px] text-slate-400 font-bold uppercase block mb-1">
                      Mô Tả Quy Trình Trên Màn Hình Cổng Nước Sở Tại:
                    </span>
                    <p className="text-slate-800 leading-relaxed font-medium">
                      {guide.steps[activeStepIndex].description}
                    </p>
                  </div>

                  <div className="p-3 bg-indigo-50/60 rounded-lg border border-indigo-100">
                    <span className="text-[11px] text-indigo-600 font-bold uppercase block mb-1">
                      Bản Dịch Tiếng Việt Chuẩn Nghĩa:
                    </span>
                    <p className="text-indigo-950 font-medium">
                      {guide.steps[activeStepIndex].vietnameseTranslation}
                    </p>
                  </div>

                  <div className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-100">
                    <span className="text-[11px] text-emerald-700 font-bold uppercase block mb-1">
                      Mẫu Điền Sẵn (Theo Gói VORA Của Bạn):
                    </span>
                    <p className="text-emerald-950 font-mono font-semibold">
                      {guide.steps[activeStepIndex].sampleValue}
                    </p>
                  </div>

                  <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200 text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Mẹo & Lưu ý từ HDV VORA:</strong> {guide.steps[activeStepIndex].tip}
                    </div>
                  </div>
                </div>

                {/* Step switcher buttons */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex(Math.max(0, activeStepIndex - 1))}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-40"
                  >
                    ← Bước trước
                  </button>
                  <button
                    disabled={activeStepIndex === guide.steps.length - 1}
                    onClick={() => setActiveStepIndex(Math.min(guide.steps.length - 1, activeStepIndex + 1))}
                    className="px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg disabled:opacity-40 flex items-center gap-1"
                  >
                    <span>Bước tiếp theo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Checklist giấy tờ bắt buộc */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>Checklist Giấy Tờ Cần Mang Theo Khi Xuất Ngoại</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {guide.requiredDocuments.map((doc, i) => (
                <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700 font-medium">{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Live CSKH / Chatbot Trợ Lý Thủ Tục Nhập Cảnh */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col h-[520px]">
            <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">CSKH & Trợ Lý VORA</h4>
                  <p className="text-[10px] text-emerald-600 font-medium">● Trực tuyến giải đáp thủ tục 24/7</p>
                </div>
              </div>
            </div>

            {/* Chat message history */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3 text-xs">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-xs'
                        : 'bg-slate-100 text-slate-800 rounded-bl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-0.5 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Quick suggested questions */}
            <div className="py-2 border-t border-slate-100 flex flex-wrap gap-1.5">
              {[
                'Hộ chiếu còn 5 tháng có bay được không?',
                'Mục địa chỉ khách sạn điền gì?',
                'Thủ tục này có mất tiền không?'
              ].map((q, i) => (
                <button
                  key={i}
                  onClick={() => setInputQuestion(q)}
                  className="text-[10px] px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-slate-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendChat} className="pt-2 flex items-center gap-2">
              <input
                type="text"
                placeholder="Hỏi về thủ tục xuất nhập cảnh..."
                value={inputQuestion}
                onChange={(e) => setInputQuestion(e.target.value)}
                className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              <button
                type="submit"
                className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* FAQ Card */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-indigo-600" />
              <span>Câu Hỏi Thường Gặp (FAQ)</span>
            </h4>
            {guide.faq.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-semibold text-slate-800">Q: {item.question}</div>
                <div className="text-slate-600 leading-relaxed">A: {item.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
