import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Compass, Send, PackageCheck, FileText, PlaneTakeoff, HeartHandshake } from 'lucide-react';

export interface JourneyStep {
  id: number;
  step: string;
  shortTitle: string;
  title: string;
  desc: string;
  actionLabel: string;
  icon: React.ElementType;
  image?: string;
  imageAlt?: string;
}

interface JourneyStepsProps {
  steps: JourneyStep[];
  onStepAction: (stepId: number) => void;
}

const spring = { type: 'spring' as const, stiffness: 320, damping: 28, mass: 0.8 };
const softSpring = { type: 'spring' as const, stiffness: 260, damping: 30 };

export const JourneySteps: React.FC<JourneyStepsProps> = ({ steps, onStepAction }) => {
  const [activeStep, setActiveStep] = useState(0);
  const active = steps[activeStep];
  const progressPct = steps.length > 1 ? (activeStep / (steps.length - 1)) * 84 : 0;

  return (
    <section className="bg-[#F0EDE5] border-b border-[#E4E0D7] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">
            Trải Nghiệm Trọn Vẹn Cùng VORA
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-navy-950 mt-1">
            Quy Trình 6 Bước Đưa Bạn Ra Thế Giới
          </h2>
        </motion.div>

        {/* ========== DESKTOP: Horizontal Timeline + Detail Panel (≥ lg) ========== */}
        <div className="hidden lg:block">
          <div className="relative mb-10">
            <div className="absolute top-5 left-[8%] right-[8%] h-0.5 bg-slate-300 rounded-full" aria-hidden="true" />
            <motion.div
              className="absolute top-5 left-[8%] h-0.5 bg-gold-400 rounded-full origin-left"
              aria-hidden="true"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={softSpring}
            />

            <ol className="relative flex justify-between" role="list">
              {steps.map((s, idx) => {
                const isActive = idx === activeStep;
                const isPast = idx < activeStep;
                const Icon = s.icon;
                return (
                  <li key={s.id} className="flex flex-col items-center w-[14%]">
                    <motion.button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      aria-label={`Bước ${s.step}: ${s.shortTitle}`}
                      className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 ${
                        isActive
                          ? 'border-gold-400 bg-gold-400 text-navy-950 shadow-md'
                          : isPast
                            ? 'border-gold-400 bg-white text-gold-600'
                            : 'border-slate-300 bg-white text-slate-400 hover:border-gold-300 hover:text-gold-600'
                      }`}
                      initial={false}
                      animate={{
                        scale: isActive ? 1.12 : 1,
                        boxShadow: isActive
                          ? '0 8px 20px rgba(196, 163, 90, 0.35)'
                          : '0 0 0 rgba(0,0,0,0)',
                      }}
                      whileHover={{ scale: isActive ? 1.14 : 1.06 }}
                      whileTap={{ scale: 0.96 }}
                      transition={spring}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {isActive && (
                        <motion.span
                          layoutId="step-ring"
                          className="absolute -inset-1 rounded-full border-2 border-gold-300/60"
                          transition={spring}
                        />
                      )}
                    </motion.button>
                    <motion.span
                      className={`mt-3 text-center text-xs font-bold leading-tight ${
                        isActive ? 'text-navy-950' : 'text-slate-500'
                      }`}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0.75, y: isActive ? 0 : 2 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {s.step}
                      </span>
                      {s.shortTitle}
                    </motion.span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Detail panel with crossfade */}
          <div className="rounded-2xl border border-white/80 bg-white shadow-sm overflow-hidden">
            <div className="grid grid-cols-12 gap-0 min-h-[260px]">
              <div className="col-span-5 relative min-h-[260px] bg-slate-100 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {active.image && (
                      <img
                        src={active.image}
                        alt={active.imageAlt || active.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-flex items-center rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                        Bước {active.step} · VORA Journey
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="col-span-7 flex flex-col justify-center p-8 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="font-mono text-4xl font-black text-gold-500 mb-2">{active.step}</div>
                    <h3 className="text-xl font-extrabold text-navy-950 mb-3">{active.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600 mb-6 max-w-lg">{active.desc}</p>
                    <div className="flex items-center gap-3">
                      <motion.button
                        type="button"
                        onClick={() => onStepAction(active.id)}
                        className="inline-flex items-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
                        whileHover={{ scale: 1.02, x: 2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={spring}
                      >
                        {active.actionLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </motion.button>
                      <div className="flex gap-1.5" role="tablist" aria-label="Chọn bước">
                        {steps.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            role="tab"
                            aria-selected={idx === activeStep}
                            onClick={() => setActiveStep(idx)}
                            className="relative h-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                            aria-label={`Chuyển đến bước ${idx + 1}`}
                          >
                            <motion.span
                              className="block h-2 rounded-full bg-slate-300"
                              initial={false}
                              animate={{
                                width: idx === activeStep ? 24 : 8,
                                backgroundColor: idx === activeStep ? '#C4A35A' : '#CBD5E1',
                              }}
                              transition={spring}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ========== MOBILE / TABLET: Horizontal scroll-snap cards (< lg) ========== */}
        <div className="lg:hidden">
          <motion.div
            className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4"
            style={{ scrollbarWidth: 'thin' }}
            role="list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-20px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <motion.article
                  key={s.id}
                  role="listitem"
                  className="snap-center shrink-0 w-[min(85vw,320px)] rounded-2xl border border-white/70 bg-white shadow-sm overflow-hidden flex flex-col"
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.96 },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  whileHover={{ y: -3, boxShadow: '0 12px 28px rgba(12, 27, 46, 0.1)' }}
                  transition={spring}
                >
                  <div className="relative h-32 bg-slate-100 overflow-hidden">
                    {s.image && (
                      <motion.img
                        src={s.image}
                        alt={s.imageAlt || s.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-400 text-navy-950">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/90">
                        Bước {s.step}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-sm font-extrabold text-navy-950 leading-snug mb-1.5">{s.shortTitle}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-4 flex-1">{s.desc}</p>
                    <motion.button
                      type="button"
                      onClick={() => onStepAction(s.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-950 hover:text-gold-600"
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.97 }}
                      transition={spring}
                    >
                      {s.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
          <p className="mt-2 text-center text-[11px] text-slate-500">Vuốt ngang để xem các bước →</p>
        </div>
      </div>
    </section>
  );
};

/** Helper to build default 6 steps from tour images */
export function buildDefaultJourneySteps(
  heroImage: string,
  tourImages: string[]
): JourneyStep[] {
  const img = (i: number) => tourImages[i] || heroImage;
  return [
    {
      id: 1,
      step: '01',
      shortTitle: 'Tìm & chọn tour',
      title: 'Tìm Kiếm & "Gom" Mọi Thứ',
      desc: 'Vé bay, khách sạn, xe riêng, HDV, SIM/eSIM và lịch trình được giới thiệu trong cùng một trải nghiệm.',
      actionLabel: 'Xem tour',
      icon: Compass,
      image: img(0),
      imageAlt: 'Điểm đến du lịch quốc tế',
    },
    {
      id: 2,
      step: '02',
      shortTitle: 'Gửi yêu cầu',
      title: 'Gửi yêu cầu đặt tour',
      desc: 'Chọn ngày khởi hành, nhập thông tin liên hệ và gửi yêu cầu. VORA kiểm tra dịch vụ rồi liên hệ xác nhận.',
      actionLabel: 'Bắt đầu',
      icon: Send,
      image: img(1),
      imageAlt: 'Khám phá và lựa chọn tour',
    },
    {
      id: 3,
      step: '03',
      shortTitle: 'Nhận hồ sơ số',
      title: 'Nhận Hồ Sơ Du Lịch Số',
      desc: 'Sau khi nhà cung cấp xác nhận, hồ sơ chuyến đi và chứng từ liên quan được cập nhật trên tài khoản của bạn.',
      actionLabel: 'Xem hồ sơ',
      icon: PackageCheck,
      image: img(2),
      imageAlt: 'Hành trình du lịch được chuẩn bị',
    },
    {
      id: 4,
      step: '04',
      shortTitle: 'Khai báo thủ tục',
      title: 'Chủ Động Tự Khai Báo Thủ Tục',
      desc: 'Tham khảo hướng dẫn nhập cảnh và luôn đối chiếu nguồn chính thức trước khi khai báo.',
      actionLabel: 'Mở cẩm nang',
      icon: FileText,
      image: heroImage,
      imageAlt: 'Chuẩn bị hành trình trước khi khởi hành',
    },
    {
      id: 5,
      step: '05',
      shortTitle: 'Chuẩn bị khởi hành',
      title: 'Xách Balo Lên & Đón Tại Sân Bay',
      desc: 'Xem lịch trình và thông tin hỗ trợ sau khi booking được xác nhận.',
      actionLabel: 'Xem lịch trình',
      icon: PlaneTakeoff,
      image: img(0),
      imageAlt: 'Trải nghiệm tại điểm đến',
    },
    {
      id: 6,
      step: '06',
      shortTitle: 'Đánh giá & nhận quà',
      title: 'Khép Lại Chuyến Đi & Nhận Quà',
      desc: 'Đánh giá độ hài lòng CSAT và nhận voucher ưu đãi cho hành trình tiếp theo.',
      actionLabel: 'Đánh giá',
      icon: HeartHandshake,
      image: img(1),
      imageAlt: 'Kỷ niệm trong chuyến đi',
    },
  ];
}
