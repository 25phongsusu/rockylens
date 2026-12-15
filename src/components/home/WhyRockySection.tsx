'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, Handshake } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

const allCerts = [
  { src: '/images/bangkhen/11.webp', title: 'College of Opticians of Ontario (Truc Nguyen)' },
  { src: '/images/bangkhen/12.webp', title: 'College of Opticians of Ontario (Hai Vu)' },
  { src: '/images/bangkhen/13.webp', title: 'College of Opticians of Ontario (Tho Dang)' },
  { src: '/images/bangkhen/14.webp', title: 'College of Opticians of Ontario (Sujin Hong)' },
  { src: '/images/bangkhen/15.webp', title: 'Georgian College — Bằng Optician Canada' },
  { src: '/images/bangkhen/16.webp', title: 'Chứng nhận NACOR Canada' },
  { src: '/images/bangkhen/1.webp', title: 'Chứng nhận ISO 13485:2016' },
  { src: '/images/bangkhen/2.webp', title: 'Thương hiệu uy tín Việt Nam – Asia 2024' },
  { src: '/images/bangkhen/3.webp', title: 'Sản phẩm & Dịch vụ chất lượng Châu Á 2024' },
  { src: '/images/bangkhen/4.webp', title: 'Top 20 The Best of Vietnam 2024' },
  { src: '/images/bangkhen/31.webp', title: 'Giấy khen Hội cứu trợ trẻ em tàn tật VN' },
  { src: '/images/bangkhen/32.webp', title: 'Giấy khen Hội nạn nhân da cam / Dioxin VN' },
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
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const { whyRocky } = homeContent;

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

          {/* Ultra-Lean Continuous Right-to-Left Certificate Marquee */}
          <div data-seo-geo="geo-eeat-certs" className="lg:col-span-7 relative w-full overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#F4FAFC] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#F4FAFC] to-transparent z-10" />

            <div className="flex items-stretch gap-4 w-max animate-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((dup) =>
                allCerts.map((cert, idx) => (
                  <button
                    key={`c${dup}-${cert.src}`}
                    type="button"
                    onClick={() => setLightbox({ items: allCerts, index: idx })}
                    aria-label={`Xem phóng to ${cert.title}`}
                    className="group w-[180px] sm:w-[205px] shrink-0 rounded-2xl bg-white border border-slate-200/75 shadow-xs hover:shadow-md transition-all p-2.5 text-left cursor-pointer flex flex-col gap-2"
                  >
                    <div className="relative h-[220px] sm:h-[250px] w-full rounded-xl bg-slate-50/70 overflow-hidden">
                      <Image
                        src={assetUrl(cert.src)}
                        alt={cert.title}
                        fill
                        className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
                        sizes="205px"
                      />
                    </div>
                    <p className="text-[11px] font-semibold text-slate-600 leading-snug line-clamp-2 text-center px-1">
                      {cert.title}
                    </p>
                  </button>
                ))
              )}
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

      {/* Minimalist Lightbox Modal rendered on document.body (fixes transform stacking context) */}
      {lightbox !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.items[lightbox.index].title}
            className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <div
              className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Compact Top Bar inside Modal */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                    {lightbox.items[lightbox.index].title}
                  </div>
                  <div className="text-[11px] font-medium text-slate-400">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="w-8 h-8 shrink-0 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Đóng"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Clean Centered Image with Subtle Flanking Arrows */}
              <div className="relative bg-slate-50 flex items-center justify-center p-3 sm:p-5 min-h-[300px]">
                <img
                  src={assetUrl(lightbox.items[lightbox.index].src)}
                  alt={lightbox.items[lightbox.index].title}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg"
                />

                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => stepLightbox(-1, e)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-[var(--button-middle)] text-slate-700 hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Ảnh trước"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => stepLightbox(1, e)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 hover:bg-[var(--button-middle)] text-slate-700 hover:text-white border border-slate-200 shadow-md flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Ảnh tiếp theo"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
