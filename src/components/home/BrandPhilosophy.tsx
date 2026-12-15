'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Monitor, Car, Sun, MoveHorizontal, Flashlight } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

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
    hint: 'Bấm vào ảnh hoặc nút Bật đèn UV để xem hiệu ứng đổi màu mô phỏng',
  },
];

export default function BrandPhilosophy() {
  const { philosophy } = homeContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const [split, setSplit] = useState(48);
  const [isDragging, setIsDragging] = useState(false);
  const [uvOn, setUvOn] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const scene = DEMO_SCENES[activeIdx] || DEMO_SCENES[0];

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
                <img
                  src={assetUrl(scene.image)}
                  alt={scene.alt}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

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

                <div
                  className="absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_10px_rgba(15,23,42,0.45)] pointer-events-none"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[var(--button-middle)] shadow-lg ring-2 ring-white/70 flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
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
                onClick={() => setUvOn((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setUvOn((v) => !v);
                  }
                }}
                aria-label={uvOn ? 'Tắt đèn UV' : 'Bật đèn UV chiếu lên tròng kính'}
                className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden shadow-md bg-slate-100 select-none cursor-pointer group"
              >
                {/* Base Studio Glasses Image smoothly darkening under UV */}
                <img
                  src={assetUrl(scene.image)}
                  alt={scene.alt}
                  draggable={false}
                  style={{
                    filter: uvOn
                      ? 'brightness(0.58) contrast(1.18) saturate(0.85)'
                      : 'brightness(1) contrast(1) saturate(1)',
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out"
                />

                {/* Soft Violet UV Light Beam from Top-Left */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    uvOn ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 70% at 22% 18%, rgba(168, 85, 247, 0.50) 0%, rgba(124, 58, 237, 0.22) 38%, rgba(15, 23, 42, 0.28) 100%)',
                  }}
                />

                {/* Interactive Status & Toggle Button */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-bold text-slate-700 shadow-xs">
                  {uvOn ? 'Chiếu đèn UV · Đang sậm màu' : 'Trong nhà · Trong suốt'}
                </div>

                <div
                  className={`absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shadow-lg transition-all duration-300 ${
                    uvOn
                      ? 'bg-violet-600 text-white ring-2 ring-violet-300/70'
                      : 'bg-slate-900/90 text-white group-hover:bg-violet-700'
                  }`}
                >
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
                      if (item.type !== 'uv') setUvOn(false);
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
