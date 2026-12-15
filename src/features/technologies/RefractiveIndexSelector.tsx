'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

type DiopterRangeId = 'low' | 'mid' | 'high' | 'very-high';
type FrameStyleId = 'full' | 'rimless' | 'thin-metal';

const DIOPTER_OPTIONS: { id: DiopterRangeId; label: string }[] = [
  { id: 'low', label: 'Dưới -2.50D' },
  { id: 'mid', label: 'Từ -2.50D đến -5.00D' },
  { id: 'high', label: 'Từ -5.00D đến -8.00D' },
  { id: 'very-high', label: 'Trên -8.00D' },
];

const FRAME_OPTIONS: { id: FrameStyleId; label: string }[] = [
  { id: 'full', label: 'Gọng nguyên khung' },
  { id: 'rimless', label: 'Gọng khoan / gọng cước' },
  { id: 'thin-metal', label: 'Gọng kim loại thanh mảnh' },
];

export default function RefractiveIndexSelector() {
  const [diopter, setDiopter] = useState<DiopterRangeId>('mid');
  const [frame, setFrame] = useState<FrameStyleId>('full');

  const recommendation = useMemo(() => {
    if (diopter === 'very-high') {
      return {
        index: '1.74 Ultra High Index',
        material: 'Phôi chiết suất siêu cao',
        reason:
          'Giúp tối ưu độ mỏng mép tròng cho độ cao, đeo gọn gàng và thẩm mỹ hơn khi kết hợp gọng nhỏ vừa phải.',
        link: '/trong-kinh/rocky-174-ultra-high-index/',
        linkText: 'Xem dòng Rocky 1.74',
      };
    }
    if (diopter === 'high') {
      return {
        index: '1.67 MR-7 Siêu Mỏng',
        material: 'Mitsui MR-7 (Japan)',
        reason:
          frame === 'rimless'
            ? 'Cân bằng tốt giữa độ mỏng thẩm mỹ và độ dẻo dai khi gia công gọng khoan hoặc gọng xẻ cước.'
            : 'Giảm độ dày mép tròng rõ rệt so với chiết suất tiêu chuẩn, phù hợp đeo hằng ngày.',
        link: '/trong-kinh/rocky-167-ultra-thin-bluecut/',
        linkText: 'Xem dòng Rocky 1.67',
      };
    }
    if (diopter === 'mid' || frame === 'rimless' || frame === 'thin-metal') {
      return {
        index: '1.60 MR-8 Cao Cấp',
        material: 'Mitsui MR-8 (Japan)',
        reason:
          frame === 'rimless'
            ? 'Vật liệu MR-8 có độ dẻo dai cao, phù hợp hơn cho gọng khoan ốc, gọng cước và gọng mảnh.'
            : 'Độ trong quang học tốt (Abbe 41), tròng gọn nhẹ và hài hòa thẩm mỹ cho độ trung bình.',
        link: '/trong-kinh/rocky-160-mr8-aspheric/',
        linkText: 'Xem dòng Rocky 1.60 MR-8',
      };
    }
    return {
      index: '1.56 Tiêu Chuẩn',
      material: 'Vật liệu quang học tiêu chuẩn',
      reason:
        'Lựa chọn cân đối về chi phí và chất lượng hiển thị cho độ nhẹ kết hợp gọng nguyên khung.',
      link: '/trong-kinh/rocky-156-bluecut-shmc/',
      linkText: 'Xem dòng Rocky 1.56',
    };
  }, [diopter, frame]);

  return (
    <div className="rounded-3xl bg-white border border-[var(--color-border)] shadow-sm p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
      {/* Left: Interactive Controls */}
      <div className="lg:col-span-7 space-y-5">
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            1. Độ cận tham khảo của bạn
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {DIOPTER_OPTIONS.map((opt) => {
              const active = diopter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDiopter(opt.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'border-[var(--button-middle)] bg-[var(--site-bg-middle)] text-[var(--color-heading)] shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="leading-tight">{opt.label}</span>
                  <Check
                    className={`w-4 h-4 text-[var(--button-middle)] shrink-0 transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            2. Kiểu gọng bạn yêu thích
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {FRAME_OPTIONS.map((opt) => {
              const active = frame === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFrame(opt.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'border-[var(--button-middle)] bg-[var(--site-bg-middle)] text-[var(--color-heading)] shadow-2xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="leading-tight">{opt.label}</span>
                  <Check
                    className={`w-4 h-4 text-[var(--button-middle)] shrink-0 transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Live Recommendation Card */}
      <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#F4FAFC] to-white border border-[var(--color-border)] p-6 space-y-3">
        <div className="text-[11px] font-bold text-primary uppercase tracking-wider">
          Chiết suất tham khảo
        </div>
        <div className="text-2xl sm:text-3xl font-black text-heading leading-tight">
          {recommendation.index}
        </div>
        <div className="text-xs font-semibold text-teal-700">
          Vật liệu: {recommendation.material}
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {recommendation.reason}
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href={recommendation.link}
            className="button-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
          >
            <span>{recommendation.linkText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed pt-2 border-t border-slate-200/70">
          Kết quả chỉ mang tính tham khảo; độ dày thực tế phụ thuộc đơn kính, khoảng cách đồng tử (PD), kích thước gọng và tư vấn của chuyên viên quang học.
        </p>
      </div>
    </div>
  );
}
