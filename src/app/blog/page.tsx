import React from 'react';
import { Metadata } from 'next';
import { getAllArticles } from '@/lib/content/load-articles';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import ContactCTA from '@/components/shared/ContactCTA';
import BlogPillarView from '@/components/content/BlogPillarView';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Cẩm Nang Chọn Kính & Bảo Vệ Thị Lực Cho Người Dùng | Rocky Lens',
  description: '12 bài hướng dẫn thực tế dành cho người đeo kính: cách đọc đơn kính, chọn chiết suất, chống ánh sáng xanh, lái xe đêm, đa tròng lão thị và mẹo bảo quản kính.',
  path: '/blog/',
});

export default function BlogIndexPage() {
  const articles = getAllArticles();

  return (
    <div className="site-background min-h-screen">
      <Breadcrumbs items={[{ label: 'Cẩm Nang Người Đeo Kính', href: '/blog/' }]} />

      {/* Header Banner */}
      <section className="b2b-gradient text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[var(--button-start)]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white/10 text-white border border-white/25">
            Cẩm Nang Thị Lực Dành Cho Người Đeo Kính
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Hiểu Đúng Về Tròng Kính &amp; Cách Bảo Vệ Mắt Hằng Ngày
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-3xl leading-relaxed">
            Tổng hợp 3 nhóm kiến thức thực tế giúp bạn đọc hiểu đơn khám mắt, chọn đúng tròng kính theo thói quen ngồi máy tính, lái xe hay đi nắng, và sử dụng kính bền đẹp lâu dài.
          </p>
        </div>
      </section>

      {/* Main Articles Listing grouped by 3 Content Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <BlogPillarView articles={articles} />
      </section>

      {/* Global CTA Box */}
      <ContactCTA />
    </div>
  );
}
