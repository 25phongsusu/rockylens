'use client';

import React, { useState } from 'react';
import { ARTICLE_CATEGORIES, ArticleCategory, ArticleMeta } from '@/features/articles/article-types';
import ArticleCard from '@/components/content/ArticleCard';

interface BlogPillarViewProps {
  articles: ArticleMeta[];
}

export default function BlogPillarView({ articles }: BlogPillarViewProps) {
  const [activePillar, setActivePillar] = useState<'all' | ArticleCategory>('all');

  const filtered =
    activePillar === 'all'
      ? articles
      : articles.filter((a) => a.category === activePillar);

  const selectedPillarMeta =
    activePillar === 'all'
      ? null
      : ARTICLE_CATEGORIES.find((c) => c.id === activePillar) || null;

  return (
    <div className="space-y-10">
      {/* Pillar Filter Tabs */}
      <div className="space-y-4 border-b border-[var(--color-border)]/40 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
              {selectedPillarMeta ? selectedPillarMeta.name : 'Tất Cả Bài Viết Theo Chủ Đề'}
            </h2>
            <p className="text-[var(--color-muted)] text-sm mt-1 max-w-2xl">
              {selectedPillarMeta
                ? selectedPillarMeta.description
                : '3 nhóm nội dung thiết thực dành cho người đeo kính: chọn thông số chuẩn, bảo vệ mắt theo thói quen sinh hoạt và chăm sóc kính bền đẹp.'}
            </p>
          </div>
          <div className="text-xs sm:text-sm font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-white/10 px-4 py-2 rounded-full border border-sky-200/80 dark:border-white/15 self-start sm:self-auto shadow-2xs shrink-0">
            {filtered.length} bài viết
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2" role="tablist" aria-label="Nhóm chủ đề bài viết">
          <button
            type="button"
            role="tab"
            aria-selected={activePillar === 'all'}
            onClick={() => setActivePillar('all')}
            className={`product-filter-btn ${activePillar === 'all' ? 'active' : ''}`}
          >
            Tất cả ({articles.length})
          </button>

          {ARTICLE_CATEGORIES.map((pillar) => {
            const count = articles.filter((a) => a.category === pillar.id).length;
            const isActive = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePillar(pillar.id)}
                className={`product-filter-btn ${isActive ? 'active' : ''}`}
              >
                {pillar.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
