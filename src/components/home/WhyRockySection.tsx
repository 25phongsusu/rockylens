'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

const allCerts = [
  { src: '/images/bangkhen/11.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Thao Nguyen)' },
  { src: '/images/bangkhen/12.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Ha Vu)' },
  { src: '/images/bangkhen/13.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Tan Dang)' },
  { src: '/images/bangkhen/14.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Tiep Truong)' },
  { src: '/images/bangkhen/15.webp', title: 'Georgian College of Applied Arts and Technology - Bằng tốt nghiệp Optician Canada' },
  { src: '/images/bangkhen/16.webp', title: 'National Association of Canadian Optician Regulators (NACOR Certificate)' },
  { src: '/images/bangkhen/1.webp', title: 'Giấy chứng nhận ISO 13485:2016 - Hệ thống quản lý chất lượng thiết bị y tế quốc tế' },
  { src: '/images/bangkhen/2.webp', title: 'Diễn đàn hợp tác kinh tế Việt Nam - Asia 2024: Thương hiệu uy tín hội nhập Châu Á' },
  { src: '/images/bangkhen/3.webp', title: 'Chứng nhận Sản phẩm & Dịch vụ chất lượng Châu Á 2024 (Asia Quality Products & Services)' },
  { src: '/images/bangkhen/4.webp', title: 'The Best of Vietnam 2024 - Top 20 Sản phẩm dịch vụ chất lượng tốt nhất Việt Nam' },
  { src: '/images/bangkhen/31.webp', title: 'Giấy khen Hội cứu trợ trẻ em tàn tật Việt Nam - Tích cực vì sức khỏe thị lực trẻ em' },
  { src: '/images/bangkhen/32.webp', title: 'Giấy khen Hội nạn nhân chất độc da cam / Dioxin Việt Nam - Hoạt động thiện nguyện' },
];

const CERT_GROUPS = [
  {
    start: 0,
    end: 6,
    caption: 'Đội ngũ nhân sự tốt nghiệp và có chứng chỉ hành nghề tại Canada (Bấm vào để xem lớn)',
    gridClass: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3',
    aspectClass: 'aspect-[3/4]',
    sizes: '(max-width: 768px) 50vw, 16vw',
  },
  {
    start: 6,
    end: 10,
    caption: 'Sản phẩm đạt Tiêu chuẩn quốc tế và vinh dự đạt giải thưởng chất lượng châu Á',
    gridClass: 'grid-cols-2 sm:grid-cols-4 gap-4',
    aspectClass: 'aspect-[3/4]',
    sizes: '(max-width: 768px) 50vw, 25vw',
  },
  {
    start: 10,
    end: 12,
    caption: 'Tích cực tham gia hoạt động vì cộng đồng',
    gridClass: 'grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto',
    aspectClass: 'aspect-[4/3]',
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
];

const partnerLogos = [
  { src: '/uploads/partners/partner_1.webp', alt: 'Đối tác Mắt Kính Văn Nguyên (MKVN)' },
  { src: '/uploads/partners/partner_2.webp', alt: 'Đối tác Quang Optic - Kính Thuốc Chuyên Nghiệp' },
  { src: '/uploads/partners/partner_3.webp', alt: 'Đối tác Huân Kính Since 1995' },
  { src: '/uploads/partners/partner_4.webp', alt: 'Đối tác Mắt Kính Sài Gòn Optic' },
  { src: '/uploads/partners/partner_5.webp', alt: 'Đối tác Mắt Kính Tâm Đức' },
  { src: '/uploads/partners/partner_6.webp', alt: 'Đối tác Mắt Kính Ánh Sáng' },
  { src: '/uploads/partners/partner_7.webp', alt: 'Đối tác Mắt Kính Bệnh Viện Mắt' },
  { src: '/uploads/partners/partner_8.webp', alt: 'Đối tác Mắt Kính Khúc Xạ' },
  { src: '/uploads/partners/partner_9.webp', alt: 'Đối tác Chuỗi Cửa Hàng Kính' },
  { src: '/uploads/partners/partner_10.webp', alt: 'Đối tác Nhãn Khoa Đối Tác' },
];

export default function WhyRockySection() {
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);
  const { whyRocky } = homeContent;

  const stepCert = (delta: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev + delta + allCerts.length) % allCerts.length
    );
  };

  useEffect(() => {
    if (selectedCertIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCertIndex(null);
      if (e.key === 'ArrowLeft') stepCert(-1);
      if (e.key === 'ArrowRight') stepCert(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCertIndex]);

  return (
    <section id="vi-sao-rocky" className="relative py-20 px-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Part A: Brand Story & Certificates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div data-seo-geo="geo-entity-block" className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight">
              {whyRocky.title}
            </h2>
            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              {whyRocky.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {whyRocky.values.map((val, idx) => (
                <div key={idx} className="p-4 rounded-2xl card-surface flex items-center gap-3 shadow-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--button-middle)] shrink-0" />
                  <span className="text-sm font-bold text-heading">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div data-seo-geo="geo-eeat-certs" className="lg:col-span-7 space-y-8">
            {CERT_GROUPS.map((group) => (
              <div key={group.caption} className="space-y-3">
                <div className={`grid ${group.gridClass}`}>
                  {allCerts.slice(group.start, group.end).map((cert, idx) => (
                    <button
                      key={cert.src}
                      type="button"
                      onClick={() => setSelectedCertIndex(group.start + idx)}
                      aria-label={`Xem phóng to ${cert.title}`}
                      className={`rounded-2xl shadow-xs ${group.aspectClass} w-full overflow-hidden group relative cursor-pointer hover:shadow-md transition-all duration-300 bg-slate-100 text-left`}
                    >
                      <Image
                        src={assetUrl(cert.src)}
                        alt={cert.title}
                        fill
                        className="object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                        sizes={group.sizes}
                      />
                      <div className="absolute inset-0 bg-[var(--b2b-end)]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl pointer-events-none">
                        <div className="w-9 h-9 rounded-full bg-white/95 text-primary flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-transform">
                          <ZoomIn className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <p className="text-center text-sm font-bold text-heading">{group.caption}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Đối tác của chúng tôi */}
        <div className="pt-12 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
              Đối tác của chúng tôi
            </h3>
            <p className="text-brand-muted text-sm max-w-xl mx-auto">
              Đồng hành cùng hệ thống các chuỗi mắt kính và phòng khám khúc xạ uy tín trên toàn quốc
            </p>
          </div>

          <div className="relative w-full overflow-hidden py-6 sm:py-8">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[var(--site-bg-start)] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[var(--site-bg-start)] to-transparent z-10" />

            <div className="flex items-center gap-6 sm:gap-8 w-max animate-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((dup) =>
                partnerLogos.map((p, idx) => (
                  <div
                    key={`p${dup}-${idx}`}
                    className="bg-white/95 p-2 rounded-2xl shadow-xs border border-slate-200/80 flex items-center justify-center h-28 sm:h-36 min-w-[260px] sm:min-w-[320px] group hover:shadow-md hover:border-[var(--button-middle)]/50 transition-all shrink-0 cursor-pointer"
                  >
                    <div className="relative w-56 sm:w-72 h-24 sm:h-28">
                      <Image
                        src={assetUrl(p.src)}
                        alt={p.alt}
                        fill
                        className="object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                        sizes="(max-width: 768px) 260px, 320px"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedCertIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={allCerts[selectedCertIndex].title}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedCertIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedCertIndex(null)}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-900/90 hover:bg-red-600 text-white border-2 border-white/40 shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 z-50 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => stepCert(-1, e)}
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-slate-900/90 hover:bg-[var(--button-middle)] text-white border-2 border-white/40 shadow-2xl flex items-center justify-center transition-all duration-200 z-50 hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Bằng khen trước"
          >
            <ChevronLeft className="w-7 h-7 sm:w-9 sm:h-9 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => stepCert(1, e)}
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-slate-900/90 hover:bg-[var(--button-middle)] text-white border-2 border-white/40 shadow-2xl flex items-center justify-center transition-all duration-200 z-50 hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Bằng khen tiếp theo"
          >
            <ChevronRight className="w-7 h-7 sm:w-9 sm:h-9 stroke-[2.5]" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center justify-center space-y-4 max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[75vh] w-auto max-w-full rounded-2xl overflow-hidden bg-black/60 flex items-center justify-center p-2 shadow-2xl border border-white/10">
              <img
                src={assetUrl(allCerts[selectedCertIndex].src)}
                alt={allCerts[selectedCertIndex].title}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />
            </div>
            <div className="text-center space-y-1.5">
              <div className="text-base sm:text-lg font-bold text-white max-w-2xl px-4 drop-shadow-md">
                {allCerts[selectedCertIndex].title}
              </div>
              <div className="inline-block px-3.5 py-1 rounded-full bg-slate-900/80 border border-white/20 text-xs sm:text-sm font-bold text-[var(--button-start)] shadow-md">
                Chứng nhận {selectedCertIndex + 1} / {allCerts.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
