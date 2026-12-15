'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  RotateCcw,
  Shield,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

type AudienceId = 'adult' | 'senior40' | 'kids' | 'everyday';
type ContextId = 'screen_color' | 'office_outdoor' | 'outdoor_style' | 'night_drive';
type PriorityId = 'clear_color' | 'two_in_one' | 'anti_glare' | 'slim_rimless';

interface OptionCard<T extends string> {
  id: T;
  title: string;
  subtitle: string;
}

const STEP_LABELS = ['1. Đối tượng', '2. Hoàn cảnh', '3. Ưu tiên', '4. Gợi ý'];

const AUDIENCE_OPTIONS: OptionCard<AudienceId>[] = [
  {
    id: 'adult',
    title: 'Người trưởng thành làm việc & học tập',
    subtitle: 'Cần tầm nhìn rõ nét, êm dịu và thoải mái suốt ngày dài.',
  },
  {
    id: 'senior40',
    title: 'Người từ 40 tuổi trở lên',
    subtitle: 'Muốn nhìn liền mạch từ đọc gần, làm việc màn hình đến đi lại xa.',
  },
  {
    id: 'kids',
    title: 'Trẻ em & học sinh',
    subtitle: 'Cần giải pháp bảo vệ và chăm sóc thị lực học đường hằng ngày.',
  },
  {
    id: 'everyday',
    title: 'Đeo hằng ngày & bảo vệ mắt',
    subtitle: 'Tìm cặp kính nhẹ, dễ chịu, phù hợp nhu cầu sinh hoạt linh hoạt.',
  },
];

const CONTEXT_OPTIONS: OptionCard<ContextId>[] = [
  {
    id: 'screen_color',
    title: 'Làm việc máy tính & thiết kế đồ họa',
    subtitle: 'Tiếp xúc màn hình nhiều giờ, cần hình ảnh trong trẻo và màu sắc trung thực.',
  },
  {
    id: 'office_outdoor',
    title: 'Văn phòng & thường xuyên ra ngoài',
    subtitle: 'Chuyển đổi liên tục giữa ánh sáng trong nhà và ánh nắng ngoài trời.',
  },
  {
    id: 'outdoor_style',
    title: 'Hoạt động ngoài trời & du lịch',
    subtitle: 'Muốn dịu mắt dưới nắng gắt và thể hiện phong cách thời trang riêng.',
  },
  {
    id: 'night_drive',
    title: 'Hay lái xe ban đêm & đi trời mưa',
    subtitle: 'Cần giảm chói đèn pha ngược chiều và giữ tầm nhìn rõ ràng khi di chuyển.',
  },
];

const PRIORITY_OPTIONS: OptionCard<PriorityId>[] = [
  {
    id: 'clear_color',
    title: 'Trong suốt & chuẩn màu tự nhiên',
    subtitle: 'Giữ nguyên sắc độ màu gốc, không ám vàng khi làm việc hoặc giải trí.',
  },
  {
    id: 'two_in_one',
    title: 'Tiện lợi 2 trong 1 (trong nhà & ra nắng)',
    subtitle: 'Một cặp kính duy nhất tự động thích ứng khi bước ra ngoài trời.',
  },
  {
    id: 'anti_glare',
    title: 'Chống chói lóa & trượt nước mưa',
    subtitle: 'Dịu mắt hơn ban đêm, hạn chế bám hơi nước và dễ vệ sinh bề mặt.',
  },
  {
    id: 'slim_rimless',
    title: 'Gọn nhẹ, thẩm mỹ hoặc gọng không viền',
    subtitle: 'Ưu tiên sự thanh thoát, đeo nhẹ êm trên sống mũi suốt cả ngày.',
  },
];

export default function LensFinderWizard() {
  const [step, setStep] = useState(1);
  const [audience, setAudience] = useState<AudienceId>('adult');
  const [context, setContext] = useState<ContextId>('screen_color');
  const [priority, setPriority] = useState<PriorityId>('clear_color');

  const productMap = useMemo(() => {
    const map = new Map<string, (typeof homeContent.products.items)[number]>();
    homeContent.products.items.forEach((item) => {
      map.set(item.link, item);
    });
    return map;
  }, []);

  const result = useMemo(() => {
    const pick = (link: string) => productMap.get(link) || homeContent.products.items[0];

    let primaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
    let secondaryLink = '/trong-kinh/rocky-trendy-photochromic-grey/';

    if (audience === 'kids') {
      primaryLink = '/trong-kinh/rocky-myocontrol-dims-kids/';
      secondaryLink = '/trong-kinh/rocky-160-mr8-aspheric/';
    } else if (audience === 'senior40') {
      primaryLink = '/trong-kinh/rocky-freeform-progressive-hd/';
      secondaryLink =
        context === 'night_drive'
          ? '/trong-kinh/rocky-driveshield-night-vision/'
          : '/trong-kinh/rocky-trendy-photochromic-grey/';
    } else if (context === 'night_drive' || priority === 'anti_glare') {
      primaryLink = '/trong-kinh/rocky-driveshield-night-vision/';
      secondaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
    } else if (context === 'outdoor_style') {
      primaryLink =
        priority === 'two_in_one'
          ? '/trong-kinh/rocky-chameleon-photochromic/'
          : '/trong-kinh/rocky-167-ultra-thin-bluecut/';
      secondaryLink = '/trong-kinh/rocky-trendy-photochromic-grey/';
    } else if (context === 'office_outdoor' || priority === 'two_in_one') {
      primaryLink = '/trong-kinh/rocky-trendy-photochromic-grey/';
      secondaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
    } else if (priority === 'slim_rimless') {
      primaryLink = '/trong-kinh/rocky-160-mr8-aspheric/';
      secondaryLink = '/trong-kinh/rocky-174-ultra-high-index/';
    } else {
      primaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
      secondaryLink = '/trong-kinh/rocky-167-ultra-thin-bluecut/';
    }

    const primary = pick(primaryLink);
    const secondary = pick(secondaryLink);

    return {
      primary,
      secondary: secondary.link === primary.link ? null : secondary,
      audienceLabel: AUDIENCE_OPTIONS.find((o) => o.id === audience)?.title || '',
      contextLabel: CONTEXT_OPTIONS.find((o) => o.id === context)?.title || '',
      priorityLabel: PRIORITY_OPTIONS.find((o) => o.id === priority)?.title || '',
    };
  }, [audience, context, priority, productMap]);

  const resetAll = () => {
    setAudience('adult');
    setContext('screen_color');
    setPriority('clear_color');
    setStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 space-y-8">
      {/* Intro Header */}
      <div className="text-center space-y-3 pt-2">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[var(--color-border)] text-primary text-xs font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          Tìm Hiểu Nhu Cầu Của Bạn
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight">
          Chọn Giải Pháp Tròng Kính Phù Hợp
        </h1>
        <p className="text-brand-muted text-sm sm:text-base max-w-xl mx-auto">
          Chỉ 3 câu hỏi ngắn về thói quen sinh hoạt để gợi ý dòng tròng kính Rocky Lens phù hợp nhất với bạn.
        </p>
      </div>

      {/* 4-Step Progress Indicator */}
      <div className="bg-white/95 rounded-2xl border border-slate-200/80 p-3 sm:p-4 shadow-xs">
        <div className="grid grid-cols-4 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const isCurrent = step === stepNum;
            const isCompleted = step > stepNum;
            const canClick = stepNum <= step;
            return (
              <button
                key={label}
                type="button"
                disabled={!canClick}
                onClick={() => canClick && setStep(stepNum)}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all text-center ${
                  canClick ? 'cursor-pointer' : 'cursor-default opacity-60'
                } ${isCurrent ? 'bg-[var(--site-bg-middle)]' : ''}`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                    isCurrent
                      ? 'bg-[var(--button-middle)] text-white shadow-md scale-105'
                      : isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
                </span>
                <span
                  className={`text-[11px] sm:text-xs font-bold leading-tight ${
                    isCurrent ? 'text-heading' : 'text-slate-500'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Panel */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-10 space-y-7">
        {step === 1 && (
          <StepOptionGrid
            icon={<Users className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 1 / 3 • ĐỐI TƯỢNG SỬ DỤNG"
            title="Bạn đang tìm tròng kính cho ai?"
            options={AUDIENCE_OPTIONS}
            selected={audience}
            onSelect={(id) => {
              setAudience(id);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <StepOptionGrid
            icon={<Sun className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 2 / 3 • HOÀN CẢNH SỬ DỤNG"
            title="Bạn sử dụng kính trong hoàn cảnh nào nhiều nhất?"
            options={CONTEXT_OPTIONS}
            selected={context}
            onSelect={(id) => {
              setContext(id);
              setStep(3);
            }}
          />
        )}

        {step === 3 && (
          <StepOptionGrid
            icon={<Shield className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 3 / 3 • TRẢI NGHIỆM ƯU TIÊN"
            title="Điều gì quan trọng nhất với bạn khi đeo kính?"
            options={PRIORITY_OPTIONS}
            selected={priority}
            onSelect={(id) => {
              setPriority(id);
              setStep(4);
            }}
          />
        )}

        {step === 4 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                <Check className="w-3.5 h-3.5" />
                Gợi Ý Dành Riêng Cho Bạn
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-heading">
                Giải pháp Rocky Lens phù hợp với nhu cầu của bạn
              </h2>
            </div>

            {/* 3 Needs Summary Chips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)] space-y-1">
                <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                  Đối tượng
                </div>
                <div className="text-sm font-bold text-heading">{result.audienceLabel}</div>
              </div>
              <div className="p-4 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)] space-y-1">
                <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                  Hoàn cảnh
                </div>
                <div className="text-sm font-bold text-heading">{result.contextLabel}</div>
              </div>
              <div className="p-4 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)] space-y-1">
                <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                  Ưu tiên
                </div>
                <div className="text-sm font-bold text-heading">{result.priorityLabel}</div>
              </div>
            </div>

            {/* Primary & Secondary Real Rocky Lens Products */}
            <div className="space-y-4">
              <div className="rounded-3xl border-2 border-[var(--button-middle)] bg-gradient-to-br from-white to-[var(--site-bg-middle)]/60 p-5 sm:p-6 shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
                      <img
                        src={assetUrl(result.primary.image)}
                        alt={result.primary.alt || result.primary.productName}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--button-middle)] text-white text-[11px] font-bold shadow">
                        Phù Hợp Nhất
                      </span>
                    </div>
                  </div>
                  <div className="md:col-span-7 space-y-3">
                    <div className="text-xs font-bold text-primary uppercase tracking-wider">
                      {result.primary.subTag}
                    </div>
                    <h3 className="text-2xl font-black text-heading leading-tight">
                      {result.primary.productName}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {result.primary.desc}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={result.primary.link}
                        className="button-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                      >
                        <span>Xem chi tiết &amp; Bảng giá</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/lien-he/"
                        className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
                      >
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>Tìm đại lý gần bạn</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {result.secondary && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={assetUrl(result.secondary.image)}
                      alt={result.secondary.productName}
                      className="w-20 h-14 rounded-xl object-cover shrink-0 bg-white border border-slate-200"
                    />
                    <div>
                      <div className="text-[11px] font-bold text-primary uppercase">
                        Lựa chọn khác đáng cân nhắc
                      </div>
                      <div className="font-bold text-heading text-base">
                        {result.secondary.productName}
                      </div>
                    </div>
                  </div>
                  <Link
                    href={result.secondary.link}
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-300 hover:border-[var(--button-middle)] text-xs font-bold text-heading transition-colors"
                  >
                    <span>Xem sản phẩm</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
          ) : (
            <span className="text-xs text-slate-500">Chọn 1 phương án để tự động chuyển bước</span>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--button-middle)] hover:bg-[var(--button-end)] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <span>{step === 3 ? 'Xem gợi ý' : 'Tiếp tục'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại khảo sát</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepOptionGrid<T extends string>({
  icon,
  eyebrow,
  title,
  options,
  selected,
  onSelect,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  options: OptionCard<T>[];
  selected: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
          {icon}
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">{title}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt) => {
          const isSelected = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 group ${
                isSelected
                  ? 'border-[var(--button-middle)] bg-[var(--site-bg-middle)]/70 shadow-md'
                  : 'border-slate-200 bg-white hover:border-[var(--button-start)] hover:-translate-y-0.5 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-base sm:text-lg font-extrabold text-heading leading-snug">
                  {opt.title}
                </div>
                <span
                  className={`w-5 h-5 mt-0.5 shrink-0 rounded-full flex items-center justify-center border ${
                    isSelected
                      ? 'bg-[var(--button-middle)] border-[var(--button-middle)] text-white'
                      : 'border-slate-300 group-hover:border-[var(--button-middle)]'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3" />}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{opt.subtitle}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
