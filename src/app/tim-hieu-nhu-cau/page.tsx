import React from 'react';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import LensFinderWizard from '@/features/lens-finder/LensFinderWizard';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Tìm Hiểu Nhu Cầu & Cá Nhân Hóa Tròng Kính Rocky Lens',
  description:
    'Công cụ tư vấn chọn tròng kính Rocky Lens theo từng bước: chọn nhu cầu thị lực, độ khúc xạ, loại gọng, môi trường ánh sáng và lớp phủ phù hợp nhất.',
  path: '/tim-hieu-nhu-cau/',
  keywords: [
    'tìm hiểu nhu cầu tròng kính',
    'chọn tròng kính phù hợp',
    'tư vấn tròng kính rocky lens',
    'cá nhân hóa tròng kính',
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
