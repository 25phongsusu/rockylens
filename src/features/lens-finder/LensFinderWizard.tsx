'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  Glasses,
  MapPin,
  RotateCcw,
  Shield,
  Sparkles,
  Sun,
} from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

type VisionNeedId = 'single' | 'progressive' | 'myocontrol' | 'plano';
type PrescriptionId = 'mild' | 'medium' | 'high' | 'rimless';
type LifestyleId = 'designer' | 'office_photo' | 'outdoor_fashion' | 'night_drive';
type CoatingId = 'bluecut_clear' | 'photochromic' | 'driveshield' | 'nano_shmc';

interface OptionCard<T extends string> {
  id: T;
  title: string;
  subtitle: string;
  badge: string;
}

const STEP_LABELS = [
  '1. Thị lực',
  '2. Độ & Gọng',
  '3. Lối sống',
  '4. Lớp phủ',
  '5. Kết quả',
];

const VISION_OPTIONS: OptionCard<VisionNeedId>[] = [
  {
    id: 'single',
    title: 'Đơn tròng (Cận / Viễn / Loạn thị)',
    subtitle: 'Nhìn rõ một khoảng cách hoặc đeo hằng ngày cho người dưới 40 tuổi.',
    badge: 'PHỔ BIẾN NHẤT',
  },
  {
    id: 'progressive',
    title: 'Đa tròng (Lão thị 40+ nhìn Xa – Trung – Gần)',
    subtitle: 'Chuyển tiếp êm ái mọi cự ly từ đọc sách, máy tính đến lái xe trong 1 cặp kính.',
    badge: 'FREEFORM HD',
  },
  {
    id: 'myocontrol',
    title: 'Trẻ em & Học sinh (Kiểm soát tăng độ cận)',
    subtitle: 'Công nghệ vi thấu kính Defocus 360° giúp làm chậm tốc độ tăng độ cận học đường.',
    badge: 'CHO TRẺ 6–16 TUỔI',
  },
  {
    id: 'plano',
    title: 'Không độ (Bảo vệ mắt & Thời trang)',
    subtitle: 'Chống ánh sáng xanh màn hình, chống tia UV420 hoặc đổi màu sành điệu ngoài nắng.',
    badge: 'BẢO VỆ CHỦ ĐỘNG',
  },
];

const PRESCRIPTION_OPTIONS: OptionCard<PrescriptionId>[] = [
  {
    id: 'mild',
    title: 'Độ nhẹ (0.00D – 2.25D)',
    subtitle: 'Phù hợp chiết suất tiêu chuẩn 1.56 hoặc 1.60 thanh nhẹ, cân đối thẩm mỹ.',
    badge: 'INDEX 1.56 / 1.60',
  },
  {
    id: 'medium',
    title: 'Độ trung bình (2.50D – 4.50D)',
    subtitle: 'Nên chọn chiết suất 1.60 hoặc 1.67 Aspheric giúp mép tròng gọn, mắt nhìn tự nhiên.',
    badge: 'INDEX 1.60 / 1.67',
  },
  {
    id: 'high',
    title: 'Độ cận / viễn / loạn cao (> 4.50D)',
    subtitle: 'Ưu tiên chiết suất siêu mỏng 1.67 – 1.74 mỏng hơn tới 45%, xóa cảm giác đáy chai.',
    badge: 'SIÊU MỎNG 1.67 – 1.74',
  },
  {
    id: 'rimless',
    title: 'Gọng khoan bắt ốc / Xẻ cước không viền',
    subtitle: 'Cần phôi Mitsui MR-8 Nhật Bản siêu dai, chịu lực khoan và chống mẻ vỡ mép tròng.',
    badge: 'CHUYÊN GỌNG KHOAN MR-8',
  },
];

const LIFESTYLE_OPTIONS: OptionCard<LifestyleId>[] = [
  {
    id: 'designer',
    title: 'Ngồi máy tính nhiều & Thiết kế đồ họa',
    subtitle: 'Cần tròng trong suốt 99.8%, chuẩn màu 100% không ám vàng khi làm việc kéo dài.',
    badge: 'CHUẨN MÀU 100%',
  },
  {
    id: 'office_photo',
    title: 'Dân văn phòng & Thường xuyên ra ngoài',
    subtitle: 'Lọc ánh sáng xanh trong nhà và tự động đổi màu râm dịu mắt khi bước ra nắng.',
    badge: '2-IN-1 LINH HOẠT',
  },
  {
    id: 'outdoor_fashion',
    title: 'Hoạt động ngoài trời & Thời trang đổi màu',
    subtitle: 'Chặn tối đa tia UV400/UV420, giảm chói nắng hoặc đổi màu Trendy 7 sắc cá tính.',
    badge: 'UV420 & ĐỔI MÀU',
  },
  {
    id: 'night_drive',
    title: 'Hay lái xe ban đêm & Di chuyển trời mưa',
    subtitle: 'Triệt tiêu quầng sáng đèn pha LED đối diện, tăng độ tương phản và trượt nước nhanh.',
    badge: 'DRIVESHIELD AN TOÀN',
  },
];

const COATING_OPTIONS: OptionCard<CoatingId>[] = [
  {
    id: 'bluecut_clear',
    title: 'Lọc ánh sáng xanh UV420 trong suốt',
    subtitle: 'Hấp thụ tia ánh sáng xanh tím gây mỏi mắt mà vẫn giữ độ trong trẻo trung thực.',
    badge: 'BLUECUT PURE CLEAR',
  },
  {
    id: 'photochromic',
    title: 'Đổi màu quang học nhạy sáng UV',
    subtitle: 'Trong suốt trong nhà, đổi màu nhanh ngoài nắng gắt (Khói, Trà, Xanh Sapphire...).',
    badge: 'TRENDY PHOTOCHROMIC',
  },
  {
    id: 'driveshield',
    title: 'Chống chói đèn pha & Trượt nước Ruby AR',
    subtitle: 'Lớp phủ chuyên biệt giảm lóa đèn xe ngược chiều ban đêm và chống đọng nước mưa.',
    badge: 'RUBY AR MATRIX',
  },
  {
    id: 'nano_shmc',
    title: 'Phủ Nano SHMC siêu trơn chống bám bẩn',
    subtitle: 'Hạn chế bám vân tay, bụi bẩn, hơi nước và hỗ trợ lau chùi nhẹ nhàng hằng ngày.',
    badge: 'NANO SHMC 12 THÁNG',
  },
];

export default function LensFinderWizard() {
  const [step, setStep] = useState(1);
  const [vision, setVision] = useState<VisionNeedId>('single');
  const [prescription, setPrescription] = useState<PrescriptionId>('mild');
  const [lifestyle, setLifestyle] = useState<LifestyleId>('designer');
  const [coating, setCoating] = useState<CoatingId>('bluecut_clear');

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

    if (vision === 'myocontrol') {
      primaryLink = '/trong-kinh/rocky-myocontrol-dims-kids/';
      secondaryLink = '/trong-kinh/rocky-160-mr8-aspheric/';
    } else if (vision === 'progressive') {
      primaryLink = '/trong-kinh/rocky-freeform-progressive-hd/';
      secondaryLink =
        lifestyle === 'night_drive'
          ? '/trong-kinh/rocky-driveshield-night-vision/'
          : '/trong-kinh/rocky-trendy-photochromic-grey/';
    } else if (prescription === 'rimless') {
      primaryLink = '/trong-kinh/rocky-160-mr8-aspheric/';
      secondaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
    } else if (prescription === 'high') {
      primaryLink = '/trong-kinh/rocky-174-ultra-high-index/';
      secondaryLink = '/trong-kinh/rocky-167-ultra-thin-bluecut/';
    } else if (lifestyle === 'night_drive' || coating === 'driveshield') {
      primaryLink = '/trong-kinh/rocky-driveshield-night-vision/';
      secondaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
    } else if (lifestyle === 'outdoor_fashion') {
      primaryLink =
        coating === 'photochromic'
          ? '/trong-kinh/rocky-chameleon-photochromic/'
          : '/trong-kinh/rocky-167-ultra-thin-bluecut/';
      secondaryLink = '/trong-kinh/rocky-trendy-photochromic-grey/';
    } else if (lifestyle === 'office_photo' || coating === 'photochromic') {
      primaryLink = '/trong-kinh/rocky-trendy-photochromic-grey/';
      secondaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
    } else {
      primaryLink = '/trong-kinh/rocky-156-bluecut-shmc/';
      secondaryLink = '/trong-kinh/rocky-167-ultra-thin-bluecut/';
    }

    const indexAdvice =
      prescription === 'high'
        ? 'Chiết suất 1.67 – 1.74 (Siêu mỏng)'
        : prescription === 'rimless'
          ? 'Chiết suất 1.60 MR-8 (Siêu dai gọng khoan)'
          : prescription === 'medium'
            ? 'Chiết suất 1.60 – 1.67 Aspheric (Mỏng gọn)'
            : 'Chiết suất 1.56 – 1.60 (Tiêu chuẩn sắc nét)';

    const primary = pick(primaryLink);
    const secondary = pick(secondaryLink);

    return {
      primary,
      secondary: secondary.link === primary.link ? null : secondary,
      indexAdvice,
      visionLabel: VISION_OPTIONS.find((o) => o.id === vision)?.title || '',
      lifestyleLabel: LIFESTYLE_OPTIONS.find((o) => o.id === lifestyle)?.title || '',
      coatingLabel: COATING_OPTIONS.find((o) => o.id === coating)?.title || '',
    };
  }, [vision, prescription, lifestyle, coating, productMap]);

  const resetAll = () => {
    setVision('single');
    setPrescription('mild');
    setLifestyle('designer');
    setCoating('bluecut_clear');
    setStep(1);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-8">
      {/* Intro Header */}
      <div className="text-center space-y-3 pt-2">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[var(--color-border)] text-primary text-xs font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          Cá Nhân Hóa Tròng Kính Rocky Lens
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight">
          Tìm Tròng Kính Phù Hợp Nhu Cầu Của Bạn
        </h1>
        <p className="text-brand-muted text-sm sm:text-base max-w-2xl mx-auto">
          Trả lời nhanh 4 câu hỏi về thị lực, độ khúc xạ và thói quen sinh hoạt để nhận gợi ý thiết kế, chiết suất và lớp phủ tối ưu theo chuẩn Canada.
        </p>
      </div>

      {/* 5-Step Progress Indicator */}
      <div className="bg-white/95 rounded-2xl border border-slate-200/80 p-3 sm:p-4 shadow-xs">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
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
            icon={<Eye className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 1 / 4 • CHÍNH XÁC THỊ LỰC"
            title="Bạn đang tìm tròng kính cho nhu cầu thị lực nào?"
            options={VISION_OPTIONS}
            selected={vision}
            onSelect={(id) => {
              setVision(id);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <StepOptionGrid
            icon={<Glasses className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 2 / 4 • ĐỘ KHÚC XẠ & KIỂU GỌNG"
            title="Độ khúc xạ hoặc kiểu gọng bạn dự định lắp kính?"
            options={PRESCRIPTION_OPTIONS}
            selected={prescription}
            onSelect={(id) => {
              setPrescription(id);
              setStep(3);
            }}
          />
        )}

        {step === 3 && (
          <StepOptionGrid
            icon={<Sun className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 3 / 4 • BẢO VỆ THEO LỐI SỐNG"
            title="Hoạt động hằng ngày nào chiếm nhiều thời gian của bạn nhất?"
            options={LIFESTYLE_OPTIONS}
            selected={lifestyle}
            onSelect={(id) => {
              setLifestyle(id);
              setStep(4);
            }}
          />
        )}

        {step === 4 && (
          <StepOptionGrid
            icon={<Shield className="w-5 h-5 text-primary" />}
            eyebrow="BƯỚC 4 / 4 • TĂNG CƯỜNG LỚP PHỦ"
            title="Bạn ưu tiên tính năng lớp phủ nào nhất cho cặp kính?"
            options={COATING_OPTIONS}
            selected={coating}
            onSelect={(id) => {
              setCoating(id);
              setStep(5);
            }}
          />
        )}

        {step === 5 && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                <Check className="w-3.5 h-3.5" />
                Tóm Lược Giải Pháp Dành Riêng Cho Bạn
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-heading">
                Cấu hình tròng kính Rocky Lens khuyên dùng
              </h2>
            </div>

            {/* 3 Essilor-Style Summary Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)] space-y-1">
                <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                  01. CHÍNH XÁC
                </div>
                <div className="text-sm font-bold text-heading">{result.visionLabel}</div>
                <div className="text-xs text-brand-muted">{result.indexAdvice}</div>
              </div>
              <div className="p-4 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)] space-y-1">
                <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                  02. BẢO VỆ
                </div>
                <div className="text-sm font-bold text-heading">{result.lifestyleLabel}</div>
                <div className="text-xs text-brand-muted">Tối ưu tương thích môi trường ánh sáng thực tế</div>
              </div>
              <div className="p-4 rounded-2xl bg-[var(--site-bg-middle)]/70 border border-[var(--color-border)] space-y-1">
                <div className="text-[11px] font-black text-primary uppercase tracking-wider">
                  03. TĂNG CƯỜNG
                </div>
                <div className="text-sm font-bold text-heading">{result.coatingLabel}</div>
                <div className="text-xs text-brand-muted">Bảo hành lớp phủ chính hãng 12 tháng</div>
              </div>
            </div>

            {/* Primary & Secondary Recommended Real Rocky Lens Products */}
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
                    <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-700 pt-1">
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200">
                        Chiết suất: {result.primary.indexOption}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white border border-slate-200">
                        Bảo hành: {result.primary.warranty}
                      </span>
                    </div>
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
                        <span>Tìm cửa hàng gần bạn</span>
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
                        Lựa chọn thay thế đáng cân nhắc
                      </div>
                      <div className="font-bold text-heading text-base">
                        {result.secondary.productName}
                      </div>
                      <div className="text-xs text-brand-muted line-clamp-1">
                        {result.secondary.keyFeature}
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

          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--button-middle)] hover:bg-[var(--button-end)] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              <span>{step === 4 ? 'Xem kết quả gợi ý' : 'Tiếp tục'}</span>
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
              className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 group ${
                isSelected
                  ? 'border-[var(--button-middle)] bg-[var(--site-bg-middle)]/70 shadow-md'
                  : 'border-slate-200 bg-white hover:border-[var(--button-start)] hover:-translate-y-0.5 hover:shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-primary">
                    {opt.badge}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      isSelected
                        ? 'bg-[var(--button-middle)] border-[var(--button-middle)] text-white'
                        : 'border-slate-300 group-hover:border-[var(--button-middle)]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                  </span>
                </div>
                <div className="text-base sm:text-lg font-extrabold text-heading leading-snug">
                  {opt.title}
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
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
