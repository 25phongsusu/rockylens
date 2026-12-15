import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

export default function BlogSection() {
  const { blog } = homeContent;

  return (
    <section id="blog-insights" className="relative py-16 sm:py-20 px-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-7 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-bold text-primary tracking-wider uppercase">
              {blog.tag}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight leading-[1.14]">
              {blog.title} <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--button-start)] via-[var(--button-middle)] to-[var(--button-end)]">
                {blog.highlight}
              </span>
            </h2>
          </div>

          <Link
            href="/blog/"
            className="text-xs sm:text-sm font-bold text-primary hover:text-[var(--color-primary-hover)] inline-flex items-center gap-1.5 transition-all shrink-0 pb-1"
          >
            <span>Xem tất cả bài viết</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Magazine-Style 3-Card Grid (Image + Category + Title Only) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blog.articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}/`}
              className="group block rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={assetUrl(article.image)}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 sm:p-5 space-y-2">
                <div className="text-[11px] font-bold text-primary uppercase tracking-wider">
                  {article.category}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-heading group-hover:text-primary transition-colors leading-snug line-clamp-2">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
