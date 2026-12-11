'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  Maximize2,
  Minimize2,
  ScanSearch,
  Sparkles,
  X,
} from 'lucide-react';
import {
  HOME_SEO_GEO_ANNOTATIONS,
  SEO_GEO_CATEGORIES,
  SeoGeoAnnotation,
  SeoGeoCategory,
} from './seoGeoAnnotations';

interface MeasuredBox {
  annotation: SeoGeoAnnotation;
  top: number;
  left: number;
  width: number;
  height: number;
  useFixed: boolean;
  badgeIndexOffset: number;
}

const CATEGORY_ORDER: SeoGeoCategory[] = ['SEO', 'GEO', 'MEDIA', 'AI_UX'];

export default function SeoGeoModeOverlay() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'ALL' | SeoGeoCategory>('ALL');
  const [selectedId, setSelectedId] = useState<string>(HOME_SEO_GEO_ANNOTATIONS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [boxes, setBoxes] = useState<MeasuredBox[]>([]);

  const filteredAnnotations = useMemo(() => {
    if (activeCategory === 'ALL') return HOME_SEO_GEO_ANNOTATIONS;
    return HOME_SEO_GEO_ANNOTATIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedAnnotation = useMemo(() => {
    return (
      filteredAnnotations.find((item) => item.id === selectedId) ??
      filteredAnnotations[0] ??
      null
    );
  }, [filteredAnnotations, selectedId]);

  const measureElements = useCallback(() => {
    if (!isEnabled || typeof document === 'undefined') {
      setBoxes([]);
      return;
    }

    const scrollX = window.scrollX || window.pageXOffset || 0;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const nextBoxes: MeasuredBox[] = [];
    const seenPositions = new Map<string, number>();

    for (const annotation of filteredAnnotations) {
      let el = document.querySelector(annotation.selector) as HTMLElement | null;
      if (!el && annotation.fallbackSelector) {
        el = document.querySelector(annotation.fallbackSelector) as HTMLElement | null;
      }
      if (!el) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;

      const isStickyNav = annotation.id === 'seo-nav';
      const useFixed = Boolean(annotation.isFixed || isStickyNav);
      const top = useFixed ? rect.top : rect.top + scrollY;
      const left = useFixed ? rect.left : rect.left + scrollX;

      const posKey = `${useFixed ? 'F' : 'A'}:${Math.round(left)}:${Math.round(top)}`;
      const offsetCount = seenPositions.get(posKey) ?? 0;
      seenPositions.set(posKey, offsetCount + 1);

      nextBoxes.push({
        annotation,
        top,
        left,
        width: rect.width,
        height: rect.height,
        useFixed,
        badgeIndexOffset: offsetCount,
      });
    }

    setBoxes(nextBoxes);
  }, [isEnabled, filteredAnnotations]);

  useEffect(() => {
    if (!isEnabled) return;

    let rafId = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measureElements);
    };

    measureElements();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    const observer = new MutationObserver(scheduleMeasure);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style', 'aria-expanded'],
    });

    const timer = window.setInterval(measureElements, 1000);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [isEnabled, measureElements]);

  useEffect(() => {
    if (!isEnabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsEnabled(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEnabled]);

  const handleSelectAnnotation = (item: SeoGeoAnnotation, shouldScroll = true) => {
    setSelectedId(item.id);
    if (!shouldScroll || typeof document === 'undefined') return;

    let el = document.querySelector(item.selector) as HTMLElement | null;
    if (!el && item.fallbackSelector) {
      el = document.querySelector(item.fallbackSelector) as HTMLElement | null;
    }
    if (el && !item.isFixed && item.id !== 'seo-nav') {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (item.id === 'seo-nav' || item.id === 'geo-topbar') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.setTimeout(measureElements, 350);
  };

  const handleStep = (delta: number) => {
    if (!filteredAnnotations.length) return;
    const currentIndex = filteredAnnotations.findIndex((i) => i.id === selectedAnnotation?.id);
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + delta + filteredAnnotations.length) % filteredAnnotations.length;
    handleSelectAnnotation(filteredAnnotations[nextIndex], true);
  };

  if (!isEnabled) {
    return (
      <div className="fixed bottom-5 left-5 z-40">
        <button
          type="button"
          onClick={() => setIsEnabled(true)}
          aria-label="Bật chế độ xem SEO / GEO trên trang chủ"
          className="group flex items-center gap-2.5 rounded-full bg-slate-900/95 hover:bg-slate-900 text-white px-4 py-3 shadow-xl hover:shadow-2xl border border-white/15 backdrop-blur-md transition-all cursor-pointer active:scale-95"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-teal-500 via-violet-500 to-amber-500 text-white">
            <ScanSearch className="w-3.5 h-3.5" />
          </span>
          <span className="text-xs sm:text-sm font-bold tracking-tight">
            Chế độ SEO / GEO
          </span>
          <span className="hidden sm:inline-flex items-center rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-teal-200">
            12 điểm
          </span>
        </button>
      </div>
    );
  }

  const renderOverlayItem = ({
    annotation,
    top,
    left,
    width,
    height,
    useFixed,
    badgeIndexOffset,
  }: MeasuredBox) => {
    const meta = SEO_GEO_CATEGORIES[annotation.category];
    const isSelected = selectedAnnotation?.id === annotation.id;
    const isHovered = hoveredId === annotation.id;
    const showFrame = isSelected || isHovered;

    const badgeTop = annotation.isFixed
      ? Math.max(8, top - 28)
      : top < 28
        ? top + 4
        : top - 14;
    const badgeLeft = annotation.isFixed
      ? Math.max(8, left - badgeIndexOffset * 76)
      : Math.max(8, left + 8 + badgeIndexOffset * 76);

    const posClass = useFixed ? 'fixed' : 'absolute';
    const zFrame = useFixed ? 'z-[41]' : 'z-[25]';
    const zBadge = useFixed ? 'z-[42]' : isSelected ? 'z-[35]' : 'z-[26]';

    return (
      <React.Fragment key={annotation.id}>
        {showFrame && (
          <div
            style={{
              top: `${top}px`,
              left: `${left}px`,
              width: `${width}px`,
              height: `${height}px`,
              borderColor: meta.borderColor,
              backgroundColor: isSelected ? meta.bgSoft : 'transparent',
              boxShadow: isSelected
                ? `0 0 0 2px ${meta.borderColor}40, inset 0 0 0 1px ${meta.borderColor}`
                : undefined,
            }}
            className={`${posClass} ${zFrame} rounded-xl border-2 transition-all duration-150 pointer-events-none ${
              isSelected ? 'border-solid' : 'border-dashed opacity-75'
            }`}
          />
        )}
        <button
          type="button"
          onClick={() => handleSelectAnnotation(annotation, false)}
          onMouseEnter={() => setHoveredId(annotation.id)}
          onMouseLeave={() => setHoveredId((prev) => (prev === annotation.id ? null : prev))}
          style={{
            top: `${badgeTop}px`,
            left: `${badgeLeft}px`,
            backgroundColor: meta.color,
            color: meta.badgeText,
          }}
          className={`${posClass} ${zBadge} pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-md transition-transform cursor-pointer hover:scale-105 ${
            isSelected ? 'ring-2 ring-white scale-105 shadow-xl' : 'opacity-90 hover:opacity-100'
          }`}
          title={`${meta.label}: ${annotation.title}`}
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/25 text-[10px] font-black">
            {annotation.number}
          </span>
          <span>{meta.label}</span>
        </button>
      </React.Fragment>
    );
  };

  return (
    <>
      {/* Document-flow markers (scroll naturally with page content, never smear on scroll) */}
      <div aria-hidden="true" className="pointer-events-none">
        {boxes.filter((b) => !b.useFixed).map(renderOverlayItem)}
      </div>

      {/* Fixed / sticky markers */}
      <div aria-hidden="true" className="pointer-events-none">
        {boxes.filter((b) => b.useFixed).map(renderOverlayItem)}
      </div>

      {/* Floating Inspector Drawer */}
      <aside
        aria-label="Bảng giải thích chế độ SEO / GEO trang chủ"
        className="fixed bottom-4 left-4 z-50 w-[380px] max-w-[calc(100vw-2rem)] rounded-2xl bg-slate-950/95 text-slate-100 shadow-2xl border border-white/15 backdrop-blur-xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-teal-500 via-violet-500 to-amber-500 text-white">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-bold text-white truncate">
                  Chế độ SEO / GEO
                </span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-teal-300">
                  Trang chủ
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                Bấm từng nhãn hoặc chọn mục bên dưới để soi vùng
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setIsMinimized((prev) => !prev)}
              aria-label={isMinimized ? 'Mở rộng bảng SEO/GEO' : 'Thu gọn bảng SEO/GEO'}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title={isMinimized ? 'Mở rộng' : 'Thu gọn'}
            >
              {isMinimized ? (
                <Maximize2 className="w-4 h-4" />
              ) : (
                <Minimize2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsEnabled(false)}
              aria-label="Tắt chế độ SEO / GEO"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-rose-500/80 text-xs font-semibold text-white transition-colors cursor-pointer"
              title="Tắt chế độ (Esc)"
            >
              <X className="w-3.5 h-3.5" />
              <span>Tắt</span>
            </button>
          </div>
        </div>

        {isMinimized && selectedAnnotation && (
          <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-white/[0.04]">
            <div className="flex items-center gap-2 min-w-0">
              <span
                style={{
                  backgroundColor:
                    SEO_GEO_CATEGORIES[selectedAnnotation.category].color,
                }}
                className="inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-2 text-[10px] font-bold text-white"
              >
                <span>#{selectedAnnotation.number}</span>
                <span>{SEO_GEO_CATEGORIES[selectedAnnotation.category].label}</span>
              </span>
              <span className="text-xs font-semibold text-white truncate">
                {selectedAnnotation.title}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Điểm trước"
                title="Điểm trước"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Điểm tiếp theo"
                title="Điểm tiếp theo"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {!isMinimized && (
          <div className="p-3.5 space-y-3">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveCategory('ALL')}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  activeCategory === 'ALL'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Tất cả ({HOME_SEO_GEO_ANNOTATIONS.length})</span>
              </button>

              {CATEGORY_ORDER.map((cat) => {
                const meta = SEO_GEO_CATEGORIES[cat];
                const count = HOME_SEO_GEO_ANNOTATIONS.filter((i) => i.category === cat).length;
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    style={
                      active
                        ? { backgroundColor: meta.color, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                      active ? 'shadow-sm' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: active ? '#FFFFFF' : meta.color }}
                      className="h-2 w-2 rounded-full"
                    />
                    <span>
                      {meta.label} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Annotation Detail Card */}
            {selectedAnnotation && (
              <div
                style={{
                  borderColor: `${SEO_GEO_CATEGORIES[selectedAnnotation.category].color}66`,
                }}
                className="rounded-xl bg-white/[0.06] border p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        backgroundColor:
                          SEO_GEO_CATEGORIES[selectedAnnotation.category].color,
                      }}
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold text-white"
                    >
                      <span>#{selectedAnnotation.number}</span>
                      <span>{SEO_GEO_CATEGORIES[selectedAnnotation.category].label}</span>
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {selectedAnnotation.sectionLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Điểm trước"
                      className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Điểm tiếp theo"
                      className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white leading-snug">
                  {selectedAnnotation.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedAnnotation.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                    {SEO_GEO_CATEGORIES[selectedAnnotation.category].summary}
                  </span>
                  {selectedAnnotation.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300 border border-white/10"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Jump List */}
            <div className="max-h-44 overflow-y-auto pr-1 space-y-1">
              {filteredAnnotations.map((item) => {
                const meta = SEO_GEO_CATEGORIES[item.category];
                const isSelected = selectedAnnotation?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectAnnotation(item, true)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                    className={`w-full text-left flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: meta.color }}
                      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-black text-white"
                    >
                      {item.number}
                    </span>
                    <span className="truncate flex-1">{item.title}</span>
                    <span
                      style={{ color: meta.color }}
                      className="text-[10px] font-bold uppercase shrink-0 bg-white/90 px-1.5 py-0.5 rounded"
                    >
                      {meta.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer Note */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/10">
              <span className="inline-flex items-center gap-1">
                {boxes.length > 0 ? (
                  <Eye className="w-3.5 h-3.5 text-teal-400" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span>Đang đánh dấu {boxes.length} vùng trên trang chủ</span>
              </span>
              <span className="text-slate-500">Esc để tắt</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
