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

// Lens inner contours matched to public/images/home/demo-uv-photochromic.jpg (viewBox 0 0 1000 667)
const LEFT_LENS_PATH =
  'M 157 318 C 155 276, 178 259, 232 259 C 288 260, 325 274, 332 308 C 336 334, 328 386, 304 411 C 282 431, 236 434, 200 417 C 168 401, 159 360, 157 318 Z';
const RIGHT_LENS_PATH =
  'M 412 340 C 413 298, 456 286, 520 291 C 582 296, 622 308, 627 352 C 632 396, 616 456, 580 481 C 548 501, 488 494, 452 464 C 424 440, 412 384, 412 340 Z';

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
    image: '/images/home/demo-screen-clear.jpg',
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
    image: '/images/home/demo-night-drive.jpg',
    alt: 'Mô phỏng trải nghiệm tròng kính lái xe đêm chống chói DriveShield Rocky Lens',
    beforeLabel: 'Bị chói đèn',
    afterLabel: 'Rocky Lens',
    beforeFilter: 'brightness(1.26) contrast(0.82) blur(1.4px)',
    productHref: '/trong-kinh/rocky-driveshield-night-vision/',
    hint: 'Kéo thanh trượt trên ảnh để so sánh · Hình ảnh minh họa mô phỏng',
  },
  {
    id: 'uv',
    type: 'uv',
    title: 'Đổi màu UV (Photochromic)',
    icon: Sun,
    image: '/images/home/demo-uv-photochromic.jpg',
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
                {/* Base Layer (RIGHT): Unfiltered / Glare Before Image */}
                <img
                  src={assetUrl(scene.image)}
                  alt={scene.alt}
                  draggable={false}
                  style={{ filter: scene.beforeFilter }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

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
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                <span className="pointer-events-none absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[var(--button-middle)]/90 backdrop-blur-sm text-white text-[11px] font-semibold">
                  {scene.afterLabel}
                </span>
                <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-sm text-white text-[11px] font-semibold">
                  {scene.beforeLabel}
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
              <div className="space-y-3">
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
                        <feGaussianBlur stdDeviation="1.4" />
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
                        ? 'Tắt đèn UV · Đang nhả màu...'
                        : 'Trong nhà · Trong suốt'}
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
                    <Flashlight className="w-3.5 h-3.5" />
                    <span>{uvOn ? 'Tắt đèn UV' : 'Bật đèn UV'}</span>
                  </div>
                </div>

                {/* Color Swatch Selector */}
                <div
                  className="flex flex-wrap items-center justify-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {UV_COLORS.map((color) => {
                    const isSelected = selectedUvColor.id === color.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedUvColor(color)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-[var(--button-middle)] bg-white text-heading shadow-xs ring-1 ring-[var(--button-middle)]/25'
                            : 'border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full shrink-0 ring-1 ring-black/10"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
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
