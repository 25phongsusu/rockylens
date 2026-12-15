import React from 'react';
import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';
import HeroSection from '@/components/home/HeroSection';
import BrandPhilosophy from '@/components/home/BrandPhilosophy';
import ProductCategories from '@/components/home/ProductCategories';
import WhyRockySection from '@/components/home/WhyRockySection';
import PartnerSection from '@/components/home/PartnerSection';
import SeoGeoModeOverlay from '@/components/home/SeoGeoModeOverlay';
import BlogSection from '@/components/home/BlogSection';
import ScrollRevealSection from '@/components/shared/ScrollRevealSection';

export const metadata: Metadata = constructMetadata({
  title: 'Tròng Kính Chuẩn Canada • Giải Pháp Thị Lực Toàn Diện',
  description:
    'Tròng kính Rocky Lens chuẩn Canada - Giải pháp thị lực toàn diện: lọc ánh sáng xanh, đổi màu Trendy, lái xe đêm DriveShield, kiểm soát cận thị MyoControl.',
  ogDescription:
    'Thương hiệu tròng kính quang học Canada, phân phối độc quyền bởi Công ty TNHH Tầm Nhìn Sáng Việt Nam. Miền Nam: 0384 826 368 • Miền Bắc: 0968 202 265.',
  path: '/',
  image: '/assets/og-banner.jpg',
  keywords: [
    'tròng kính rocky lens',
    'tròng kính canada',
    'kính lái xe ban đêm',
    'tròng đổi màu',
    'tròng kiểm soát cận thị',
    'Rocky Lens',
    'Rocky Canada Opticians',
    'tròng kính chính hãng',
  ],
});

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--site-bg-start)]">
      {/* SECTION 1 — BRAND HERO */}
      <HeroSection />

      {/* SECTION 2 — WHY ROCKY, CERTIFICATE SLIDER & HỢP TÁC ĐỐI TÁC */}
      <ScrollRevealSection>
        <WhyRockySection />
      </ScrollRevealSection>

      {/* SECTION 3 — BRAND PHILOSOPHY (HIỂU TỪNG NHU CẦU) */}
      <ScrollRevealSection>
        <BrandPhilosophy />
      </ScrollRevealSection>

      {/* SECTION 4 — EXPLORE ROCKY LENSES (SẢN PHẨM TRÒNG KÍNH) */}
      <ScrollRevealSection>
        <ProductCategories />
      </ScrollRevealSection>

      {/* SECTION 5 — BLOG & CUSTOMER INSIGHTS */}
      <ScrollRevealSection>
        <BlogSection />
      </ScrollRevealSection>

      {/* SECTION 6 — PARTNER WITH ROCKY (COMPACT 1-ROW CTA) */}
      <ScrollRevealSection>
        <PartnerSection />
      </ScrollRevealSection>

      {/* HOME-ONLY SEO / GEO VISUAL AUDIT MODE */}
      <SeoGeoModeOverlay />
    </div>
  );
}
