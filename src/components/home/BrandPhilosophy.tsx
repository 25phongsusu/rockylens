'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Monitor, Sun, Eye, MoveHorizontal } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

const PILLAR_ICONS = [Monitor, Sun, Eye];

const PILLAR_SCENES = [
  {
    image: '/uploads/solutions/trong-kinh-do-hoa-designer-chuan-mau.webp',
    alt: 'Mô phỏng trải nghiệm tròng kính thiết bị số và ánh sáng xanh Rocky Lens',
    beforeLabel: 'Chưa lọc',
    afterLabel: 'Rocky Lens',
    beforeFilter: 'brightness(1.08) contrast(0.86) sepia(0.26) saturate(1.12)',
    productHref: '/trong-kinh/rocky-156-bluecut-shmc/',
  },
  {
    image: '/uploads/solutions/trong-kinh-lai-xe-ban-dem-driveshield.webp',
    alt: 'Mô phỏng trải nghiệm tròng kính lái xe chống chói DriveShield Rocky Lens',
    beforeLabel: 'Bị chói đèn',
    afterLabel: 'Rocky Lens',
    beforeFilter: 'brightness(1.24) contrast(0.84) blur(1.4px)',
    productHref: '/trong-kinh/rocky-driveshield-night-vision/',
  },
  {
    image: '/uploads/solutions/trong-kinh-da-trong-xa-trung-gan.webp',
    alt: 'Mô phỏng trải nghiệm tròng đa tròng nhìn xa trung gần Rocky Lens',
    beforeLabel: 'Chuyển vùng mờ',
    afterLabel: 'Rocky Lens',
    beforeFilter: 'blur(2px) brightness(0.95)',
    productHref: '/trong-kinh/rocky-freeform-progressive-hd/',
  },
];

export default function BrandPhilosophy() {
  const { philosophy } = homeContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const [split, setSplit] = useState(48);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const scene = PILLAR_SCENES[activeIdx] || PILLAR_SCENES[0];

  const updateSplitFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(92, Math.max(8, pct)));
  };

  return (
    <section id="triet-ly" className="relative py-16 sm:py-20 px-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Interactive Before / After Comparison Slider */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
            <div
              ref={frameRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSplitFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDragging) return;
                updateSplitFromClientX(e.clientX);
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
              className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-3xl overflow-hidden shadow-md bg-slate-100 select-none touch-none cursor-ew-resize"
            >
              {/* AFTER Layer (Crisp Rocky Lens Clarity) */}
              <img
                src={assetUrl(scene.image)}
                alt={scene.alt}
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
              />

              {/* BEFORE Layer (Clipped by Split Position) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                <img
                  src={assetUrl(scene.image)}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  style={{ filter: scene.beforeFilter }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>

              {/* Divider Hairline & Handle */}
              <div
                className="absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_10px_rgba(15,23,42,0.45)] pointer-events-none"
                style={{ left: `${split}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[var(--button-middle)] shadow-lg ring-2 ring-white/70 flex items-center justify-center">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>

              {/* Minimal Corner Labels */}
              <span className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-sm text-white text-[11px] font-semibold">
                {scene.beforeLabel}
              </span>
              <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[var(--button-middle)]/90 backdrop-blur-sm text-white text-[11px] font-semibold">
                {scene.afterLabel}
              </span>

              {/* Keyboard-accessible range control */}
              <input
                type="range"
                min={8}
                max={92}
                value={Math.round(split)}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Kéo để so sánh trước và sau khi đeo tròng Rocky Lens"
                className="sr-only"
              />
            </div>

            <p className="text-center text-[11px] text-slate-400">
              Kéo thanh trượt trên ảnh để so sánh · Hình ảnh minh họa mô phỏng
            </p>
          </div>

          {/* Right Column: Minimalist Heading & Interactive Need Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight leading-[1.16]">
              {philosophy.title} <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--button-start)] via-[var(--button-middle)] to-[var(--button-end)]">
                {philosophy.highlight}
              </span>
            </h2>

            {/* 3 Interactive Need Cards (Hover / Click switches left comparison) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {philosophy.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`p-5 rounded-2xl text-left transition-all duration-200 cursor-pointer border-2 ${
                      isActive
                        ? 'border-[var(--button-middle)] bg-[var(--site-bg-middle)]/70 shadow-sm -translate-y-0.5'
                        : 'border-slate-200/80 bg-white hover:border-[var(--button-start)]/60 hover:shadow-xs'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mb-3 transition-colors ${
                        isActive ? 'text-[var(--button-middle)]' : 'text-primary/70'
                      }`}
                    />
                    <div className="text-sm sm:text-base font-bold text-heading leading-snug">
                      {pillar.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-5">
              <Link
                href="/tim-hieu-nhu-cau/"
                className="inline-flex items-center gap-2 text-primary hover:text-[var(--color-primary-hover)] font-bold text-base transition-colors group"
              >
                <span>Khám phá giải pháp tròng kính</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
              <Link
                href={scene.productHref}
                className="text-xs sm:text-sm font-semibold text-slate-500 hover:text-[var(--button-middle)] transition-colors"
              >
                Xem dòng sản phẩm này &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
