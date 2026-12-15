'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Bidirectional section focus effect (Apple / Clearly / Essilor style):
 * the section currently in the viewport glides into crisp focus while
 * adjacent off-focus sections softly recede — working smoothly both
 * when scrolling down and scrolling back up.
 */
export default function ScrollRevealSection({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsActive(entry.isIntersecting);
        });
      },
      {
        threshold: [0.05, 0.15, 0.3],
        rootMargin: '-12% 0px -12% 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        isActive
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-35 translate-y-12 scale-[0.97]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
