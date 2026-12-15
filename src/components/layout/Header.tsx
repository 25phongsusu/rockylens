'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ChevronRight, Phone, MessageSquare } from 'lucide-react';
import { mainNavigation } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { assetUrl } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isActive = (href: string) => {
    const clean = href.split('?')[0];
    if (clean === '/') return pathname === '/' || pathname === '';
    return pathname.startsWith(clean);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-[var(--b2b-end)] focus:font-bold focus:shadow-lg"
      >
        Chuyển đến nội dung chính
      </a>

      {/* SINGLE MINIMALIST STICKY HEADER (ESSILOR / APPLE STYLE) */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/70 transition-shadow">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          {/* Brand Logo (click to go Home) */}
          <Link href="/" className="flex items-center shrink-0 group" aria-label="Rocky Lens Canada - Trang chủ">
            <img
              src={assetUrl('/assets/logo_rocky_transparent.webp')}
              alt="Rocky Lens Canada"
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-[1.03] logo-default"
            />
            <img
              src={assetUrl('/assets/logo_rocky_white.webp')}
              alt="Rocky Lens Canada"
              className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-[1.03] logo-dark hidden"
            />
          </Link>

          {/* Desktop 4-Group Minimalist Navigation with Nested Submenu */}
          <nav
            data-seo-geo="seo-nav"
            aria-label="Menu chính"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700 dark:text-white"
          >
            {mainNavigation.map((item) => {
              const groupActive =
                isActive(item.href) ||
                Boolean(item.children?.some((child) => isActive(child.href)));

              if (!item.children?.length) {
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`py-2 transition-colors ${
                      groupActive
                        ? 'text-[var(--color-primary)] font-semibold'
                        : 'hover:text-[var(--color-primary)]'
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              }

              return (
                <div key={item.title} className="relative group/nav">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 py-2 transition-colors ${
                      groupActive
                        ? 'text-[var(--color-primary)] font-semibold'
                        : 'hover:text-[var(--color-primary)]'
                    }`}
                  >
                    <span>{item.title}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-hover/nav:rotate-180 group-hover/nav:text-[var(--color-primary)]" />
                  </Link>

                  {/* Level-1 Dropdown Panel */}
                  <div className="invisible opacity-0 translate-y-1.5 group-hover/nav:visible group-hover/nav:opacity-100 group-hover/nav:translate-y-0 group-focus-within/nav:visible group-focus-within/nav:opacity-100 group-focus-within/nav:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 z-50 min-w-[270px]">
                    <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-900/8 p-2 space-y-0.5">
                      {item.children.map((child) => {
                        if (child.children?.length) {
                          return (
                            <div key={child.href} className="relative group/sub">
                              <Link
                                href={child.href}
                                className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 hover:bg-slate-50 transition-colors"
                              >
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-slate-800 group-hover/sub:text-[var(--color-primary)] leading-snug">
                                    {child.title}
                                  </div>
                                  {child.description && (
                                    <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                                      {child.description}
                                    </div>
                                  )}
                                </div>
                                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 group-hover/sub:text-[var(--color-primary)]" />
                              </Link>

                              {/* Level-2 Flyout Submenu */}
                              <div className="invisible opacity-0 translate-x-1 group-hover/sub:visible group-hover/sub:opacity-100 group-hover/sub:translate-x-0 group-focus-within/sub:visible group-focus-within/sub:opacity-100 group-focus-within/sub:translate-x-0 transition-all duration-200 absolute left-full top-0 pl-2 z-50 min-w-[240px]">
                                <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xl shadow-slate-900/8 p-2 space-y-0.5">
                                  {child.children.map((sub) => (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:text-[var(--color-primary)] hover:bg-slate-50 transition-colors"
                                    >
                                      {sub.title}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        }

                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-3.5 py-2.5 hover:bg-slate-50 transition-colors"
                          >
                            <div className="text-sm font-semibold text-slate-800 hover:text-[var(--color-primary)] leading-snug">
                              {child.title}
                            </div>
                            {child.description && (
                              <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                                {child.description}
                              </div>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Compact Primary Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/lien-he/"
              className="button-primary hidden sm:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold transition-all text-center cursor-pointer active:scale-95"
            >
              Tìm đại lý
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label={isMobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileOpen && (
          <div className="lg:hidden border-t border-slate-200/80 bg-white px-6 py-5 space-y-4 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav className="flex flex-col space-y-4" aria-label="Menu di động">
              {mainNavigation.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center justify-between py-1 text-sm font-bold text-slate-900 uppercase tracking-wider"
                  >
                    <span>{item.title}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Link>
                  {item.children && (
                    <div className="pl-3 border-l-2 border-slate-100 space-y-1">
                      {item.children.map((child) => (
                        <div key={child.href} className="space-y-1">
                          <Link
                            href={child.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="block py-1.5 text-sm font-semibold text-slate-700 hover:text-[var(--color-primary)]"
                          >
                            {child.title}
                          </Link>
                          {child.children && (
                            <div className="pl-3 border-l border-slate-100 space-y-0.5">
                              {child.children.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setIsMobileOpen(false)}
                                  className="block py-1 text-xs font-medium text-slate-500 hover:text-[var(--color-primary)]"
                                >
                                  {sub.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="pt-3 border-t border-slate-100 space-y-3">
              <Link
                href="/lien-he/"
                onClick={() => setIsMobileOpen(false)}
                className="button-primary w-full py-2.5 rounded-full text-sm font-semibold text-center transition-all cursor-pointer block"
              >
                Tìm đại lý
              </Link>
              <div className="flex flex-col gap-2 text-xs font-medium text-slate-600 pt-1">
                <div className="flex items-center justify-around">
                  <a href={`tel:${siteConfig.phones.south}`} className="flex items-center gap-1.5 hover:text-[var(--color-primary)]">
                    <Phone className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                    <span>MN: {siteConfig.phones.southDisplay}</span>
                  </a>
                  <a href={`tel:${siteConfig.phones.north}`} className="flex items-center gap-1.5 hover:text-[var(--color-primary)]">
                    <Phone className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                    <span>MB: {siteConfig.phones.northDisplay}</span>
                  </a>
                </div>
                <a
                  href={siteConfig.zalo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 text-[var(--color-primary)] font-semibold hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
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
