'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn, Handshake } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

const allCerts = [
  { src: '/images/bangkhen/11.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Thao Nguyen)', groupIdx: 0 },
  { src: '/images/bangkhen/12.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Ha Vu)', groupIdx: 0 },
  { src: '/images/bangkhen/13.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Tan Dang)', groupIdx: 0 },
  { src: '/images/bangkhen/14.webp', title: 'The College of Opticians of Ontario - Chứng chỉ hành nghề Optician Canada (Tiep Truong)', groupIdx: 0 },
  { src: '/images/bangkhen/15.webp', title: 'Georgian College of Applied Arts and Technology - Bằng tốt nghiệp Optician Canada', groupIdx: 0 },
  { src: '/images/bangkhen/16.webp', title: 'National Association of Canadian Optician Regulators (NACOR Certificate)', groupIdx: 0 },
  { src: '/images/bangkhen/1.webp', title: 'Giấy chứng nhận ISO 13485:2016 - Hệ thống quản lý chất lượng thiết bị y tế quốc tế', groupIdx: 1 },
  { src: '/images/bangkhen/2.webp', title: 'Diễn đàn hợp tác kinh tế Việt Nam - Asia 2024: Thương hiệu uy tín hội nhập Châu Á', groupIdx: 1 },
  { src: '/images/bangkhen/3.webp', title: 'Chứng nhận Sản phẩm & Dịch vụ chất lượng Châu Á 2024 (Asia Quality Products & Services)', groupIdx: 1 },
  { src: '/images/bangkhen/4.webp', title: 'The Best of Vietnam 2024 - Top 20 Sản phẩm dịch vụ chất lượng tốt nhất Việt Nam', groupIdx: 1 },
  { src: '/images/bangkhen/31.webp', title: 'Giấy khen Hội cứu trợ trẻ em tàn tật Việt Nam - Tích cực vì sức khỏe thị lực trẻ em', groupIdx: 2 },
  { src: '/images/bangkhen/32.webp', title: 'Giấy khen Hội nạn nhân chất độc da cam / Dioxin Việt Nam - Hoạt động thiện nguyện', groupIdx: 2 },
];

const CERT_PILLS = [
  { label: 'Chứng chỉ Canada', startIndex: 0, groupIdx: 0 },
  { label: 'Tiêu chuẩn & Giải thưởng', startIndex: 6, groupIdx: 1 },
  { label: 'Hoạt động cộng đồng', startIndex: 10, groupIdx: 2 },
];

const partnerCollaborations = [
  {
    src: '/images/company/partner-satisloh-canrx-2026.webp',
    tag: 'Wetzlar, Germany',
    title: 'Hợp tác công nghệ CanRx cùng Satisloh',
  },
  {
    src: '/images/company/partner-ioves-2026.webp',
    tag: 'TP.HCM • Italy',
    title: 'Hợp tác chiến lược cùng IOVES Italy',
  },
  {
    src: '/images/events/vos-2026-da-nang-1.webp',
    tag: 'VOS 2026 • Đà Nẵng',
    title: 'Đồng hành cùng Bác sĩ & Đối tác toàn quốc',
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

type LightboxState = {
  items: { src: string; title: string }[];
  index: number;
} | null;

export default function WhyRockySection() {
  const [certSlide, setCertSlide] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const { whyRocky } = homeContent;

  const activeCert = allCerts[certSlide];

  const stepCertSlide = (delta: number) => {
    setCertSlide((prev) => (prev + delta + allCerts.length) % allCerts.length);
  };

  useEffect(() => {
    if (isSliderHovered || lightbox !== null) return;
    const timer = window.setInterval(() => {
      setCertSlide((prev) => (prev + 1) % allCerts.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isSliderHovered, lightbox]);

  const stepLightbox = (delta: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightbox((prev) =>
      prev === null
        ? null
        : {
            ...prev,
            index: (prev.index + delta + prev.items.length) % prev.items.length,
          }
    );
  };

  useEffect(() => {
    if (lightbox === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  return (
    <section id="vi-sao-rocky" className="relative py-20 px-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Part A: Brand Story & Single-Image Certificate Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div data-seo-geo="geo-entity-block" className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight">
              {whyRocky.title}
            </h2>
            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              {whyRocky.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div
            data-seo-geo="geo-eeat-certs"
            className="lg:col-span-7 space-y-4"
            onMouseEnter={() => setIsSliderHovered(true)}
            onMouseLeave={() => setIsSliderHovered(false)}
          >
            {/* Compact Group Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {CERT_PILLS.map((pill) => {
                const isActive = activeCert.groupIdx === pill.groupIdx;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    onClick={() => setCertSlide(pill.startIndex)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[var(--button-middle)] text-white border-transparent shadow-xs'
                        : 'bg-white/75 text-slate-600 border-slate-200 hover:border-[var(--button-middle)]/50 hover:text-[var(--button-middle)]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {/* Compact Editorial Auto-Slideshow (Image + Text, no bulky card) */}
            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 py-2">
              <button
                type="button"
                onClick={() => setLightbox({ items: allCerts, index: certSlide })}
                aria-label={`Xem phóng to ${activeCert.title}`}
                className="relative h-[230px] sm:h-[260px] w-full sm:w-[220px] shrink-0 rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden group cursor-pointer focus:outline-none"
              >
                <Image
                  src={assetUrl(activeCert.src)}
                  alt={activeCert.title}
                  fill
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, 220px"
                />
                <div className="absolute inset-0 bg-[var(--b2b-end)]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <div className="w-9 h-9 rounded-full bg-white/95 text-primary flex items-center justify-center shadow">
                    <ZoomIn className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </button>

              <div className="flex-1 text-center sm:text-left space-y-3 min-w-0">
                <div className="text-[11px] font-bold text-primary uppercase tracking-wider">
                  {CERT_PILLS[activeCert.groupIdx]?.label} • {certSlide + 1}/{allCerts.length}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-heading leading-snug min-h-[3.5rem] transition-opacity duration-300">
                  {activeCert.title}
                </h3>

                <div className="flex items-center justify-center sm:justify-start gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => stepCertSlide(-1)}
                    aria-label="Chứng nhận trước"
                    className="w-8 h-8 rounded-full bg-white hover:bg-[var(--button-middle)] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1">
                    {allCerts.map((cert, idx) => (
                      <button
                        key={cert.src}
                        type="button"
                        onClick={() => setCertSlide(idx)}
                        aria-label={`Chứng nhận ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === certSlide
                            ? 'w-5 bg-[var(--button-middle)]'
                            : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => stepCertSlide(1)}
                    aria-label="Chứng nhận tiếp theo"
                    className="w-8 h-8 rounded-full bg-white hover:bg-[var(--button-middle)] text-slate-700 hover:text-white border border-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightbox({ items: allCerts, index: certSlide })}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Bấm để xem phóng to →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Dấu Ấn Hợp Tác */}
        <div className="pt-8 space-y-5">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <Handshake className="w-5 h-5 text-primary shrink-0" />
            <h3 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
              Dấu ấn hợp tác
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {partnerCollaborations.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() =>
                  setLightbox({
                    items: partnerCollaborations.map((c) => ({ src: c.src, title: c.title })),
                    index: idx,
                  })
                }
                className="group relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={assetUrl(item.src)}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-[var(--color-heading)] shadow-xs">
                    {item.tag}
                  </span>
                </div>
                <div className="p-3.5 sm:p-4 bg-white">
                  <p className="text-xs sm:text-sm font-bold text-heading leading-snug line-clamp-2">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Part C: Đối tác của chúng tôi (Logos Marquee) */}
        <div className="pt-4 space-y-4">
          <h3 className="text-center text-2xl sm:text-3xl font-black text-heading tracking-tight">
            Đối tác của chúng tôi
          </h3>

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
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.items[lightbox.index].title}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-900/90 hover:bg-red-600 text-white border-2 border-white/40 shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 z-50 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => stepLightbox(-1, e)}
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-slate-900/90 hover:bg-[var(--button-middle)] text-white border-2 border-white/40 shadow-2xl flex items-center justify-center transition-all duration-200 z-50 hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Ảnh trước"
          >
            <ChevronLeft className="w-7 h-7 sm:w-9 sm:h-9 stroke-[2.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => stepLightbox(1, e)}
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-slate-900/90 hover:bg-[var(--button-middle)] text-white border-2 border-white/40 shadow-2xl flex items-center justify-center transition-all duration-200 z-50 hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight className="w-7 h-7 sm:w-9 sm:h-9 stroke-[2.5]" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center justify-center space-y-4 max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[75vh] w-auto max-w-full rounded-2xl overflow-hidden bg-black/60 flex items-center justify-center p-2 shadow-2xl border border-white/10">
              <img
                src={assetUrl(lightbox.items[lightbox.index].src)}
                alt={lightbox.items[lightbox.index].title}
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />
            </div>
            <div className="text-center space-y-1.5">
              <div className="text-base sm:text-lg font-bold text-white max-w-2xl px-4 drop-shadow-md">
                {lightbox.items[lightbox.index].title}
              </div>
              <div className="inline-block px-3.5 py-1 rounded-full bg-slate-900/80 border border-white/20 text-xs sm:text-sm font-bold text-[var(--button-start)] shadow-md">
                {lightbox.index + 1} / {lightbox.items.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
