import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Monitor, Sun, Eye } from 'lucide-react';
import homeContent from '@/../content/home_content.json';
import { assetUrl } from '@/lib/utils';

const PILLAR_ICONS = [Monitor, Sun, Eye];

export default function BrandPhilosophy() {
  const { philosophy } = homeContent;

  return (
    <section id="triet-ly" className="relative py-16 sm:py-20 px-6 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clean Visual Storytelling */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-sm bg-slate-100 group">
              <div className="aspect-[4/3] sm:aspect-[16/11] w-full relative">
                <Image
                  src={assetUrl('/images/company/t.webp')}
                  alt="Trải nghiệm thị giác tròng kính Rocky"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Minimalist Heading & Clickable Need Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-heading tracking-tight leading-[1.16]">
              {philosophy.title} <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--button-start)] via-[var(--button-middle)] to-[var(--button-end)]">
                {philosophy.highlight}
              </span>
            </h2>

            {/* 3 Clean Clickable Need Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {philosophy.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <Link
                    key={pillar.title}
                    href="/tim-hieu-nhu-cau/"
                    className="card-surface p-5 rounded-2xl text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--button-middle)]/40 block"
                  >
                    <Icon className="w-6 h-6 text-primary mb-3" />
                    <div className="text-sm sm:text-base font-bold text-heading leading-snug">
                      {pillar.title}
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="pt-1 flex justify-start">
              <Link
                href="/tim-hieu-nhu-cau/"
                className="inline-flex items-center gap-2 text-primary hover:text-[var(--color-primary-hover)] font-bold text-base transition-colors group"
              >
                <span>Khám phá giải pháp tròng kính</span>
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
