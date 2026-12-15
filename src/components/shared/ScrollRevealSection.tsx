'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Staggered sequential scroll reveal:
 * waits until the section scrolls ~35% up into the viewport, then reveals
 * its inner blocks from top-to-bottom and grid items from left-to-right.
 */
export default function ScrollRevealSection({
  children,
  className = '',
}: ScrollRevealSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -35% 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-scroll-reveal={isVisible ? 'true' : 'false'}
      className={`scroll-reveal-scope ${className}`}
    >
      {children}
    </div>
  );
}
