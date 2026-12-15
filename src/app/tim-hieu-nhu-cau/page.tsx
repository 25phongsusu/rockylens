import React from 'react';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import LensFinderWizard from '@/features/lens-finder/LensFinderWizard';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Tìm Hiểu Nhu Cầu & Chọn Tròng Kính Rocky Lens Phù Hợp',
  description:
    'Trả lời nhanh 3 câu hỏi về đối tượng, hoàn cảnh sử dụng và ưu tiên trải nghiệm để nhận gợi ý dòng tròng kính Rocky Lens phù hợp nhất.',
  path: '/tim-hieu-nhu-cau/',
  keywords: [
    'tìm hiểu nhu cầu tròng kính',
    'chọn tròng kính phù hợp',
    'tư vấn tròng kính rocky lens',
  ],
});

export default function TimHieuNhuCauPage() {
  return (
    <div className="site-background min-h-screen">
      <Breadcrumbs items={[{ label: 'Tìm hiểu nhu cầu', href: '/tim-hieu-nhu-cau/' }]} />
      <LensFinderWizard />
    </div>
  );
}
