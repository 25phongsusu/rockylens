'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Intentional scroll-triggered reveal:
 * keeps each section hidden until it actually scrolls well into view
 * (~28% above the bottom edge of the viewport), then glides cleanly in.
 * Resets only when scrolled back above so re-scrolling down replays smoothly.
 */
export default function ScrollRevealSection({
  children,
  className = '',
  delayMs = 0,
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
            // Reset only when the section is below the viewport so scrolling
            // down again replays the reveal, without hiding sections already passed.
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -28% 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-14 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
