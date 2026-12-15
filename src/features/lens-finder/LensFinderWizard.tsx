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
  Sparkles,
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
  image: string;
}

const STEP_LABELS = ['Đối tượng', 'Hoàn cảnh', 'Ưu tiên', 'Gợi ý'];

const AUDIENCE_OPTIONS: OptionCard<AudienceId>[] = [
  {
    id: 'adult',
    title: 'Người trưởng thành',
    subtitle: 'Làm việc, học tập & sinh hoạt hằng ngày',
    image: '/uploads/solutions/trong-kinh-do-hoa-designer-chuan-mau.webp',
  },
  {
    id: 'senior40',
    title: 'Từ 40 tuổi trở lên',
    subtitle: 'Nhìn liền mạch từ gần, trung đến xa',
    image: '/uploads/solutions/trong-kinh-da-trong-xa-trung-gan.webp',
  },
  {
    id: 'kids',
    title: 'Trẻ em & học sinh',
    subtitle: 'Chăm sóc thị lực học đường mỗi ngày',
    image: '/uploads/solutions/trong-kinh-kiem-soat-can-thi-tre-em.webp',
  },
  {
    id: 'everyday',
    title: 'Đeo bảo vệ mắt',
    subtitle: 'Nhẹ êm, linh hoạt trong mọi hoạt động',
    image: '/uploads/solutions/trong-kinh-ngoai-troi-chong-tia-uv.webp',
  },
];

const CONTEXT_OPTIONS: OptionCard<ContextId>[] = [
  {
    id: 'screen_color',
    title: 'Máy tính & thiết kế',
    subtitle: 'Tiếp xúc màn hình nhiều giờ liên tục',
    image: '/uploads/solutions/trong-kinh-do-hoa-designer-chuan-mau.webp',
  },
  {
    id: 'office_outdoor',
    title: 'Văn phòng & ra ngoài',
    subtitle: 'Chuyển đổi giữa trong nhà và ngoài nắng',
    image: '/uploads/solutions/trong-kinh-van-phong-chong-asx-doi-mau.webp',
  },
  {
    id: 'outdoor_style',
    title: 'Ngoài trời & du lịch',
    subtitle: 'Dịu mắt dưới nắng & hợp phong cách riêng',
    image: '/uploads/solutions/trong-kinh-doi-mau-thoi-trang-trendy.webp',
  },
  {
    id: 'night_drive',
    title: 'Lái xe đêm & đi mưa',
    subtitle: 'Giảm chói đèn pha, tầm nhìn rõ ràng',
    image: '/uploads/solutions/trong-kinh-lai-xe-ban-dem-driveshield.webp',
  },
];

const PRIORITY_OPTIONS: OptionCard<PriorityId>[] = [
  {
    id: 'clear_color',
    title: 'Trong suốt & chuẩn màu',
    subtitle: 'Giữ nguyên màu gốc, không ám vàng',
    image: '/uploads/solutions/trong-kinh-do-hoa-designer-chuan-mau.webp',
  },
  {
    id: 'two_in_one',
    title: 'Tiện lợi 2 trong 1',
    subtitle: 'Một cặp kính cho cả trong nhà & ngoài trời',
    image: '/uploads/solutions/trong-kinh-doi-mau-thoi-trang-trendy.webp',
  },
  {
    id: 'anti_glare',
    title: 'Chống chói & trượt nước',
    subtitle: 'Dịu mắt ban đêm, hạn chế bám hơi nước',
    image: '/uploads/solutions/trong-kinh-lai-xe-ban-dem-driveshield.webp',
  },
  {
    id: 'slim_rimless',
    title: 'Gọn nhẹ & không viền',
    subtitle: 'Thanh thoát, êm nhẹ trên sống mũi',
    image: '/uploads/solutions/trong-kinh-gong-khoan-chong-vo-mr8.webp',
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

  const selectedAudience = AUDIENCE_OPTIONS.find((o) => o.id === audience) || AUDIENCE_OPTIONS[0];
  const selectedContext = CONTEXT_OPTIONS.find((o) => o.id === context) || CONTEXT_OPTIONS[0];
  const selectedPriority = PRIORITY_OPTIONS.find((o) => o.id === priority) || PRIORITY_OPTIONS[0];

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
    };
  }, [audience, context, priority, productMap]);

  const advance = (nextStep: number) => {
    window.setTimeout(() => setStep(nextStep), 180);
  };

  const resetAll = () => {
    setAudience('adult');
    setContext('screen_color');
    setPriority('clear_color');
    setStep(1);
  };

  const progressPercent = (step / STEP_LABELS.length) * 100;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-6">
      {/* Minimal Visual Header */}
      <div className="text-center space-y-2 pt-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[var(--color-border)] text-primary text-[11px] font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          Tìm Hiểu Nhu Cầu
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-heading tracking-tight">
          Chọn tròng kính theo lối sống của bạn
        </h1>
      </div>

      {/* Slim Visual Progress Bar */}
      <div className="space-y-2.5">
        <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--button-start)] to-[var(--button-middle)] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const canClick = stepNum <= step;
            const isCurrent = step === stepNum;
            const isDone = step > stepNum;
            return (
              <button
                key={label}
                type="button"
                disabled={!canClick}
                onClick={() => canClick && setStep(stepNum)}
                className={`flex items-center justify-center gap-1.5 py-1 text-xs font-bold transition-colors ${
                  canClick ? 'cursor-pointer' : 'cursor-default opacity-50'
                } ${isCurrent ? 'text-[var(--button-middle)]' : isDone ? 'text-emerald-600' : 'text-slate-500'}`}
              >
                <span
                  className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-black ${
                    isCurrent
                      ? 'bg-[var(--button-middle)] text-white'
                      : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isDone ? <Check className="w-3 h-3" /> : stepNum}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Visual Step */}
      <div className="bg-white/95 rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-6">
        {step === 1 && (
          <VisualOptionGrid
            title="1. Bạn đang tìm kính cho ai?"
            options={AUDIENCE_OPTIONS}
            selected={audience}
            onSelect={(id) => {
              setAudience(id);
              advance(2);
            }}
          />
        )}

        {step === 2 && (
          <VisualOptionGrid
            title="2. Bạn dùng kính trong hoàn cảnh nào nhiều nhất?"
            options={CONTEXT_OPTIONS}
            selected={context}
            onSelect={(id) => {
              setContext(id);
              advance(3);
            }}
          />
        )}

        {step === 3 && (
          <VisualOptionGrid
            title="3. Trải nghiệm nào quan trọng nhất với bạn?"
            options={PRIORITY_OPTIONS}
            selected={priority}
            onSelect={(id) => {
              setPriority(id);
              advance(4);
            }}
          />
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div className="text-center space-y-1">
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                Kết quả gợi ý cho bạn
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-heading">
                Giải pháp Rocky Lens phù hợp nhất
              </h2>
            </div>

            {/* 3 Visual Selection Summary Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'Đối tượng', item: selectedAudience },
                { label: 'Hoàn cảnh', item: selectedContext },
                { label: 'Ưu tiên', item: selectedPriority },
              ].map(({ label, item }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)]"
                >
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 bg-white"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-primary uppercase tracking-wider">
                      {label}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-heading truncate">
                      {item.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hero Recommended Product */}
            <div className="rounded-3xl overflow-hidden border border-[var(--button-middle)]/40 bg-gradient-to-br from-white to-[var(--site-bg-middle)]/60 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-6 h-56 sm:h-72 relative bg-slate-100 overflow-hidden">
                  <img
                    src={assetUrl(result.primary.image)}
                    alt={result.primary.alt || result.primary.productName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-6 p-6 sm:p-8 space-y-4">
                  <div className="text-xs font-bold text-primary uppercase tracking-wider">
                    {result.primary.subTag}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-heading leading-tight">
                    {result.primary.productName}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {result.primary.desc}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={result.primary.link}
                      className="button-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                    >
                      <span>Xem chi tiết &amp; Giá</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/lien-he/"
                      className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>Tìm đại lý</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {result.secondary && (
              <Link
                href={result.secondary.link}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-[var(--button-middle)]/50 p-3.5 sm:p-4 flex items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={assetUrl(result.secondary.image)}
                    alt={result.secondary.productName}
                    className="w-16 h-12 rounded-xl object-cover shrink-0 bg-white"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-primary uppercase tracking-wider">
                      Gợi ý thêm
                    </div>
                    <div className="font-bold text-heading text-sm sm:text-base truncate">
                      {result.secondary.productName}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-primary shrink-0" />
              </Link>
            )}
          </div>
        )}

        {/* Footer Navigation */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
          ) : (
            <span className="text-xs text-slate-400">Bấm trực tiếp vào ảnh để chọn</span>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--button-middle)] hover:bg-[var(--button-end)] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <span>{step === 3 ? 'Xem gợi ý' : 'Tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chọn lại</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function VisualOptionGrid<T extends string>({
  title,
  options,
  selected,
  onSelect,
}: {
  title: string;
  options: OptionCard<T>[];
  selected: T;
  onSelect: (id: T) => void;
}) {
  return (
    <div className="space-y-5">
      <h2 className="text-xl sm:text-2xl font-black text-heading tracking-tight text-center">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt) => {
          const isSelected = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`group rounded-2xl overflow-hidden text-left border-2 transition-all duration-200 cursor-pointer bg-white ${
                isSelected
                  ? 'border-[var(--button-middle)] shadow-lg ring-2 ring-[var(--button-start)]/30'
                  : 'border-slate-200/90 hover:border-[var(--button-start)] hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                <img
                  src={assetUrl(opt.image)}
                  alt={opt.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {isSelected && (
                  <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[var(--button-middle)] text-white flex items-center justify-center shadow-md">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}
              </div>
              <div className="p-4 space-y-0.5">
                <div className="text-base sm:text-lg font-extrabold text-heading leading-snug">
                  {opt.title}
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-snug">
                  {opt.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
