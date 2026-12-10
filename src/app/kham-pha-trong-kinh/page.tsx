import type { Metadata } from 'next';
import CongNghePage, { metadata as baseMetadata } from '@/app/cong-nghe/page';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: typeof baseMetadata.title === 'string' ? baseMetadata.title : undefined,
  description: baseMetadata.description ?? undefined,
  path: '/kham-pha-trong-kinh/',
  canonicalPath: '/cong-nghe/',
  noIndex: true,
});

export default CongNghePage;
