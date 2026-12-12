'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, Phone, MessageSquare } from 'lucide-react';
import { mainNavigation } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { assetUrl } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(href);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-[var(--b2b-end)] focus:font-bold focus:shadow-lg"
      >
        Chuyển đến nội dung chính
      </a>
      {/* TOP SLIM BAR: OFFICIAL IDENTITY & CONTACT */}
      <div data-seo-geo="geo-topbar" className="bg-[var(--b2b-end)] text-white py-1 px-6 text-base">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-[var(--button-start)] font-semibold text-sm sm:text-base whitespace-nowrap">
              Rocky Lens Canada
            </span>
            <span className="text-slate-300 font-medium text-sm hidden xl:inline truncate">
              Phân phối độc quyền bởi {siteConfig.legalName}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs sm:text-sm md:text-base font-medium shrink-0">
            <a
              href={`tel:${siteConfig.phones.south}`}
              className="text-white hover:text-[var(--button-start)] transition-colors whitespace-nowrap"
            >
              Miền Nam: {siteConfig.phones.southDisplay}
            </a>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <a
              href={`tel:${siteConfig.phones.north}`}
              className="text-white hover:text-[var(--button-start)] transition-colors whitespace-nowrap hidden sm:inline"
            >
              Miền Bắc: {siteConfig.phones.northDisplay}
            </a>
            <a
              href={siteConfig.zalo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--button-start)] hover:text-white transition-colors whitespace-nowrap"
            >
              Tư Vấn Zalo
            </a>
          </div>
        </div>
      </div>

      {/* APPLE FLUID NAVIGATION: STICKY FROSTED GLASS */}
      <header className="sticky top-0 z-40 bg-[var(--site-bg-start)]/90 backdrop-blur-md border-b border-[var(--color-border)] transition-shadow">
        <div className="max-w-7xl mx-auto px-6 py-1 sm:py-1.5 flex items-center justify-between gap-6">
          
          {/* Brand Logo with Real Rocky Image */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src={assetUrl('/assets/logo_rocky_transparent.webp')}
              alt="Rocky Lens Canada"
              className="h-16 sm:h-[76px] w-auto object-contain transition-transform group-hover:scale-105 logo-default"
            />
            <img
              src={assetUrl('/assets/logo_rocky_white.webp')}
              alt="Rocky Lens Canada"
              className="h-16 sm:h-[76px] w-auto object-contain transition-transform group-hover:scale-105 logo-dark hidden"
            />
          </Link>

          {/* Primary Multi-Page Navigation Items */}
          <nav data-seo-geo="seo-nav" className="hidden lg:flex items-center gap-8 text-base font-semibold text-slate-800 dark:text-white">
            {mainNavigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors ${
                    active ? 'text-[var(--color-primary)] font-bold' : 'hover:text-[var(--color-primary)]'
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Action Button: Tìm Đại Lý Gần Nhất */}
          <div className="flex items-center gap-3">
            <Link
              href="/lien-he/"
              className="button-primary hidden sm:inline-block px-5 py-2.5 rounded-full text-base transition-all text-center cursor-pointer active:scale-95"
            >
              Tìm Đại Lý Gần Nhất
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-200/60 transition-colors"
              aria-label={isMobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileOpen && (
          <div className="lg:hidden border-t border-[var(--color-border)] bg-[var(--site-bg-start)] px-6 py-5 space-y-4 shadow-xl">
            <nav className="flex flex-col space-y-3">
              {mainNavigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex items-center justify-between py-2 text-base font-semibold ${
                      active ? 'text-[var(--color-primary)] font-bold' : 'text-slate-800 dark:text-white'
                    }`}
                  >
                    <span>{item.title}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-[var(--color-border)] space-y-3">
              <Link
                href="/lien-he/"
                onClick={() => setIsMobileOpen(false)}
                className="button-primary w-full py-3 rounded-full text-base text-center transition-all cursor-pointer block"
              >
                Tìm Đại Lý Gần Nhất
              </Link>
              <div className="flex flex-col gap-2 text-sm font-medium text-slate-600 pt-1">
                <div className="flex items-center justify-around">
                  <a href={`tel:${siteConfig.phones.south}`} className="flex items-center gap-1.5 hover:text-[var(--color-primary)]">
                    <Phone className="w-4 h-4 text-[var(--color-primary)]" />
                    <span>MN: {siteConfig.phones.southDisplay}</span>
                  </a>
                  <a href={`tel:${siteConfig.phones.north}`} className="flex items-center gap-1.5 hover:text-[var(--color-primary)]">
                    <Phone className="w-4 h-4 text-[var(--color-primary)]" />
                    <span>MB: {siteConfig.phones.northDisplay}</span>
                  </a>
                </div>
                <a
                  href={siteConfig.zalo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Tư Vấn Zalo</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
