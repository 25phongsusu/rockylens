import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function PartnerSection() {
  return (
    <section
      id="doi-tac"
      className="relative py-8 sm:py-10 w-full text-white overflow-hidden border-y border-cyan-300/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
      style={{ background: 'var(--gradient-b2b)' }}
    >
      <div className="cta-shimmer-beam" aria-hidden="true" />
      <div className="absolute -right-16 -top-16 w-72 h-72 bg-[var(--button-start)]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-72 h-72 bg-cyan-300/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Left: Refined Badge + Hotline + Headline */}
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-300/35 backdrop-blur-sm text-cyan-200 text-[11px] font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                Dành cho đối tác
              </span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-white/20" aria-hidden="true" />
              <span className="text-xs text-cyan-100/85 tracking-wide">
                Hotline B2B:{' '}
                <a href={`tel:${siteConfig.phones.south}`} className="font-semibold text-white hover:text-cyan-200 transition-colors">
                  {siteConfig.phones.southDisplay}
                </a>
                <span className="mx-1.5 text-white/35">•</span>
                <a href={`tel:${siteConfig.phones.north}`} className="font-semibold text-white hover:text-cyan-200 transition-colors">
                  {siteConfig.phones.northDisplay}
                </a>
              </span>
            </div>
            <h2 className="text-xl sm:text-[26px] font-black text-white tracking-tight leading-snug drop-shadow-xs">
              Trở thành đối tác phân phối cùng Rocky Lens
            </h2>
          </div>

          {/* Right: Premium 1-Row Partnership CTAs */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/danh-cho-doi-tac/"
              className="cta-soft-pulse group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[var(--b2b-end)] font-bold text-xs sm:text-sm ring-1 ring-white/80 hover:bg-cyan-50 hover:scale-[1.03] active:scale-95 transition-all"
            >
              <span>Đăng ký hợp tác</span>
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </Link>
            <a
              href={siteConfig.zalo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.18] ring-1 ring-white/30 hover:ring-cyan-200/60 backdrop-blur-md text-white text-xs sm:text-sm font-semibold transition-all"
            >
              <span>Nhắn Zalo tư vấn</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
