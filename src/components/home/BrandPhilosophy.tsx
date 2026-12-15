'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Monitor, Car, Sun, MoveHorizontal, Flashlight } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

const UV_COLORS = [
  { id: 'smoke', name: 'Khói Titan', hex: '#334155', opacity: 0.78 },
  { id: 'amber', name: 'Trà Hổ Phách', hex: '#92400e', opacity: 0.74 },
  { id: 'sapphire', name: 'Xanh Sapphire', hex: '#1d4ed8', opacity: 0.72 },
  { id: 'amethyst', name: 'Tím Amethyst', hex: '#7e22ce', opacity: 0.72 },
  { id: 'rose', name: 'Hồng Rose', hex: '#be185d', opacity: 0.68 },
] as const;

// Lens inner contours matched to public/images/home/demo-uv-photochromic.webp (viewBox 0 0 1000 667)
const LEFT_LENS_PATH =
  'M 157 265 C 158 241, 178 236, 218 241 C 262 248, 308 268, 328 304 C 337 324, 333 376, 314 406 C 296 430, 264 434, 228 421 C 190 405, 170 368, 160 322 C 156 294, 156 276, 157 265 Z';
const RIGHT_LENS_PATH =
  'M 415 324 C 420 293, 454 285, 508 290 C 564 294, 619 308, 639 346 C 648 368, 642 420, 622 458 C 601 493, 554 497, 502 479 C 455 459, 430 418, 419 372 C 413 348, 413 334, 415 324 Z';

type DemoScene =
  | {
      id: string;
      type: 'compare';
      title: string;
      icon: typeof Monitor;
      image: string;
      alt: string;
      beforeLabel: string;
      afterLabel: string;
      beforeFilter: string;
      hasGlareOverlay?: boolean;
      productHref: string;
      hint: string;
    }
  | {
      id: string;
      type: 'uv';
      title: string;
      icon: typeof Sun;
      image: string;
      alt: string;
      productHref: string;
      hint: string;
    };

const DEMO_SCENES: DemoScene[] = [
  {
    id: 'screen',
    type: 'compare',
    title: 'Thiết bị số & Ánh sáng xanh',
    icon: Monitor,
    image: '/images/home/demo-screen-clear.webp',
    alt: 'Mô phỏng trải nghiệm tròng kính thiết bị số và ánh sáng xanh Rocky Lens',
    beforeLabel: 'Chưa lọc',
    afterLabel: 'Rocky Lens',
    beforeFilter: 'brightness(1.06) contrast(0.86) sepia(0.28) saturate(1.12)',
    productHref: '/trong-kinh/rocky-156-bluecut-shmc/',
    hint: 'Kéo thanh trượt trên ảnh để so sánh · Hình ảnh minh họa mô phỏng',
  },
  {
    id: 'drive',
    type: 'compare',
    title: 'Lái xe đêm & Chống chói',
    icon: Car,
    image: '/images/home/demo-night-drive.webp',
    alt: 'Mô phỏng trải nghiệm tròng kính lái xe đêm chống chói DriveShield Rocky Lens',
    beforeLabel: 'Bị chói đèn',
    afterLabel: 'Rocky Lens',
    beforeFilter: 'brightness(1.08) contrast(1.02) saturate(1.02)',
    hasGlareOverlay: true,
    productHref: '/trong-kinh/rocky-driveshield-night-vision/',
    hint: 'Kéo thanh trượt trên ảnh để so sánh · Hình ảnh minh họa mô phỏng',
  },
  {
    id: 'uv',
    type: 'uv',
    title: 'Đổi màu UV (Photochromic)',
    icon: Sun,
    image: '/images/home/demo-uv-photochromic.webp',
    alt: 'Mô phỏng tròng kính đổi màu quang học khi chiếu đèn UV',
    productHref: '/trong-kinh/rocky-chameleon-photochromic/',
    hint: 'Chọn màu tròng rồi bấm Bật đèn UV · Hình ảnh minh họa mô phỏng',
  },
];

export default function BrandPhilosophy() {
  const { philosophy } = homeContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const [split, setSplit] = useState(48);
  const [isDragging, setIsDragging] = useState(false);
  const [uvOn, setUvOn] = useState(false);
  const [uvFading, setUvFading] = useState(false);
  const [selectedUvColor, setSelectedUvColor] = useState<(typeof UV_COLORS)[number]>(UV_COLORS[0]);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const scene = DEMO_SCENES[activeIdx] || DEMO_SCENES[0];

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, []);

  const toggleUvLamp = () => {
    setUvOn((prev) => {
      const next = !prev;
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (!next) {
        setUvFading(true);
        fadeTimerRef.current = setTimeout(() => {
          setUvFading(false);
        }, 2400);
      } else {
        setUvFading(false);
      }
      return next;
    });
  };

  const resetUv = () => {
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    setUvOn(false);
    setUvFading(false);
  };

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
          {/* Left Column: Interactive Compare Slider OR Click-to-Shine UV Lamp */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5">
            {scene.type === 'compare' ? (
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
                className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden shadow-md bg-slate-100 select-none touch-none cursor-ew-resize"
              >
                {/* Base Layer: Unfiltered / Glare Before Image */}
                <div className="absolute inset-0">
                  <img
                    src={assetUrl(scene.image)}
                    alt={scene.alt}
                    draggable={false}
                    style={{ filter: scene.beforeFilter }}
                    className="w-full h-full object-cover object-center"
                  />
                  {scene.hasGlareOverlay && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        mixBlendMode: 'screen',
                        backgroundImage: [
                          // Car headlights tight natural glare (smooth exponential falloff, no hard edge)
                          'radial-gradient(ellipse 7.5% 11% at 26.5% 58.2%, rgba(255,255,255,0.58) 0%, rgba(224,242,254,0.22) 24%, rgba(224,242,254,0.05) 55%, rgba(255,255,255,0) 100%)',
                          'radial-gradient(ellipse 8.5% 12.5% at 35.7% 57.3%, rgba(255,255,255,0.62) 0%, rgba(224,242,254,0.24) 24%, rgba(224,242,254,0.05) 55%, rgba(255,255,255,0) 100%)',
                          // Subtle thin horizontal lens flare streak across headlights
                          'radial-gradient(ellipse 22% 1.8% at 31% 57.8%, rgba(255,255,255,0.42) 0%, rgba(186,230,253,0.12) 40%, rgba(255,255,255,0) 100%)',
                          'radial-gradient(ellipse 14% 7% at 31% 63.5%, rgba(255,250,240,0.14) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0) 100%)',
                          // Streetlights delicate natural glow (no visible circle cutoff)
                          'radial-gradient(ellipse 7.5% 11% at 30.6% 24.8%, rgba(255,244,214,0.42) 0%, rgba(251,191,36,0.14) 28%, rgba(251,191,36,0.03) 58%, rgba(255,255,255,0) 100%)',
                          'radial-gradient(ellipse 5% 7.5% at 42.4% 36.2%, rgba(255,255,255,0.34) 0%, rgba(219,234,254,0.10) 30%, rgba(255,255,255,0) 100%)',
                          'radial-gradient(ellipse 6.5% 9.75% at 61.8% 34.5%, rgba(255,255,255,0.38) 0%, rgba(219,234,254,0.12) 28%, rgba(219,234,254,0.02) 58%, rgba(255,255,255,0) 100%)',
                          'radial-gradient(ellipse 6% 9% at 57.5% 51.8%, rgba(255,255,255,0.38) 0%, rgba(254,243,199,0.12) 30%, rgba(255,255,255,0) 100%)',
                          'radial-gradient(ellipse 14% 21% at 79.5% 2%, rgba(255,255,255,0.36) 0%, rgba(219,234,254,0.10) 32%, rgba(255,255,255,0) 100%)',
                        ].join(', '),
                      }}
                    />
                  )}
                </div>

                {/* Clipped Overlay (LEFT): Crisp Rocky Lens After Image */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                >
                  <img
                    src={assetUrl(scene.image)}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </div>

                <div
                  className="absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_10px_rgba(15,23,42,0.45)] pointer-events-none"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[var(--button-middle)] shadow-lg ring-2 ring-white/70 flex items-center justify-center">
                    {!isDragging && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full ring-2 ring-[var(--button-middle)]/65 rocky-breathe-ring pointer-events-none"
                      />
                    )}
                    <MoveHorizontal className={`w-4 h-4 ${isDragging ? '' : 'rocky-nudge-x'}`} />
                  </div>
                </div>

                <span className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-sm text-white text-[11px] font-semibold">
                  {scene.beforeLabel}
                </span>
                <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[var(--button-middle)]/90 backdrop-blur-sm text-white text-[11px] font-semibold">
                  {scene.afterLabel}
                </span>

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
            ) : (
              <div
                role="button"
                tabIndex={0}
                onClick={toggleUvLamp}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleUvLamp();
                  }
                }}
                aria-label={uvOn ? 'Tắt đèn UV' : `Bật đèn UV chiếu màu ${selectedUvColor.name}`}
                className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden shadow-md bg-slate-100 select-none cursor-pointer group"
              >
                {/* Base Crisp Studio Glasses Image */}
                <img
                  src={assetUrl(scene.image)}
                  alt={scene.alt}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Realistic Multi-Color Photochromic Tint Precisely Over Both Lenses */}
                <svg
                  viewBox="0 0 1000 667"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  style={{ mixBlendMode: 'multiply' }}
                >
                  <defs>
                    <filter id="rocky-uv-lens-soft" x="-5%" y="-5%" width="110%" height="110%">
                      <feGaussianBlur stdDeviation="0.8" />
                    </filter>
                    <linearGradient id="rocky-uv-tint-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={selectedUvColor.hex} stopOpacity="1" />
                      <stop offset="65%" stopColor={selectedUvColor.hex} stopOpacity="0.88" />
                      <stop offset="100%" stopColor={selectedUvColor.hex} stopOpacity="0.72" />
                    </linearGradient>
                  </defs>
                  <g
                    filter="url(#rocky-uv-lens-soft)"
                    style={{
                      opacity: uvOn ? selectedUvColor.opacity : 0,
                      transition: uvOn
                        ? 'opacity 2200ms cubic-bezier(0.22, 1, 0.36, 1)'
                        : 'opacity 2400ms cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    <path
                      d={LEFT_LENS_PATH}
                      fill="url(#rocky-uv-tint-grad)"
                      style={{ transition: 'fill 500ms ease' }}
                    />
                    <path
                      d={RIGHT_LENS_PATH}
                      fill="url(#rocky-uv-tint-grad)"
                      style={{ transition: 'fill 500ms ease' }}
                    />
                  </g>
                </svg>

                {/* Soft Specular Glass Sheen on Tinted Lenses */}
                <svg
                  viewBox="0 0 1000 667"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                >
                  <defs>
                    <linearGradient id="rocky-uv-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                      <stop offset="32%" stopColor="#ffffff" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <g
                    style={{
                      opacity: uvOn ? 0.55 : 0,
                      transition: uvOn
                        ? 'opacity 2200ms ease-out'
                        : 'opacity 2400ms ease-in-out',
                    }}
                  >
                    <path d={LEFT_LENS_PATH} fill="url(#rocky-uv-sheen)" />
                    <path d={RIGHT_LENS_PATH} fill="url(#rocky-uv-sheen)" />
                  </g>
                </svg>

                {/* Soft Violet UV Light Beam from Top-Left */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    uvOn ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 66% at 18% 12%, rgba(168, 85, 247, 0.42) 0%, rgba(124, 58, 237, 0.16) 42%, rgba(124, 58, 237, 0) 78%)',
                  }}
                />

                {/* Vertical Color Swatch Column Directly on Image (Zero Layout Shift) */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2 p-1.5 rounded-full bg-white/85 backdrop-blur-md shadow-md ring-1 ring-slate-200/70"
                  role="group"
                  aria-label="Chọn màu tròng kính đổi màu"
                >
                  {UV_COLORS.map((color) => {
                    const isSelected = selectedUvColor.id === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedUvColor(color)}
                        title={color.name}
                        aria-label={`Chọn màu ${color.name}`}
                        aria-pressed={isSelected}
                        className={`w-6 h-6 rounded-full transition-all duration-200 cursor-pointer relative ${
                          isSelected
                            ? 'scale-110 ring-2 ring-[var(--button-middle)] ring-offset-2 ring-offset-white shadow-sm'
                            : 'opacity-85 hover:opacity-100 hover:scale-105 ring-1 ring-black/15'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}
                </div>

                {/* Interactive Status Pill */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[11px] font-bold text-slate-700 shadow-xs flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full shrink-0 transition-colors duration-500"
                    style={{
                      backgroundColor: uvOn
                        ? selectedUvColor.hex
                        : uvFading
                        ? '#a78bfa'
                        : '#cbd5e1',
                    }}
                  />
                  <span>
                    {uvOn
                      ? `Chiếu đèn UV · ${selectedUvColor.name}`
                      : uvFading
                      ? `Tắt đèn UV · Đang nhả màu...`
                      : `Trong nhà · Màu ${selectedUvColor.name}`}
                  </span>
                </div>

                {/* Toggle Lamp Button */}
                <div
                  className={`absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shadow-lg transition-all duration-300 whitespace-nowrap ${
                    uvOn
                      ? 'bg-violet-600 text-white ring-2 ring-violet-300/70'
                      : 'bg-slate-900/90 text-white group-hover:bg-violet-700'
                  }`}
                >
                  {!uvOn && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full ring-2 ring-violet-400/70 rocky-breathe-ring pointer-events-none"
                    />
                  )}
                  <Flashlight className="w-3.5 h-3.5" />
                  <span>{uvOn ? 'Tắt đèn UV' : 'Bật đèn UV'}</span>
                </div>
              </div>
            )}

            <p className="text-center text-[11px] text-slate-400">{scene.hint}</p>
          </div>

          {/* Right Column: Minimalist Heading & Click-Only Need Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight leading-[1.16]">
              {philosophy.title} <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--button-start)] via-[var(--button-middle)] to-[var(--button-end)]">
                {philosophy.highlight}
              </span>
            </h2>

            {/* 3 Click-Only Interactive Need Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {DEMO_SCENES.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      if (item.type !== 'uv') resetUv();
                    }}
                    style={isActive ? undefined : { animationDelay: `${idx * 700}ms` }}
                    className={`p-5 rounded-2xl text-left transition-all duration-200 cursor-pointer border-2 ${
                      isActive
                        ? 'border-[var(--button-middle)] bg-[var(--site-bg-middle)]/70 shadow-sm -translate-y-0.5'
                        : 'border-slate-200/80 bg-white rocky-card-breathe hover:border-[var(--button-start)]/60 hover:shadow-xs'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 mb-3 transition-colors ${
                        isActive ? 'text-[var(--button-middle)]' : 'text-primary/70'
                      }`}
                    />
                    <div className="text-sm sm:text-base font-bold text-heading leading-snug">
                      {item.title}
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
