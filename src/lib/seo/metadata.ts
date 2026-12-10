import { Metadata } from 'next';
import { siteConfig } from '@/config/site';

interface MetadataProps {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  path?: string;
  canonicalPath?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

function inferImageMimeType(imageUrl: string): string {
  const clean = imageUrl.split('?')[0].toLowerCase();
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  ogTitle,
  ogDescription,
  path = '',
  canonicalPath,
  image = '/assets/og-banner.jpg',
  keywords = [
    'tròng kính rocky lens',
    'canada opticians',
    'tròng kính phân phối chính hãng',
    'tròng kính đơn tròng',
    'tròng kính đa tròng freeform',
    'tròng đổi màu photochromic',
    'tròng chống ánh sáng xanh uv420',
    'tròng lái xe driveshield',
    'đại lý tròng kính',
  ],
  noIndex = false,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
}: MetadataProps = {}): Metadata {
  const fullTitle = title
    ? (title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`)
    : `${siteConfig.name} - ${siteConfig.slogan}`;
  const effectiveOgTitle = ogTitle || fullTitle;
  const effectiveOgDescription = ogDescription || description;
  const rawPath = canonicalPath ?? path;
  const normalizedPath = !rawPath || rawPath === '/' ? '/' : (rawPath.startsWith('/') ? rawPath : `/${rawPath}`);
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const absoluteImageUrl = image.startsWith('http')
    ? image
    : `${baseUrl}${image.startsWith('/') ? image : `/${image}`}`;

  const openGraph: NonNullable<Metadata['openGraph']> =
    type === 'article'
      ? {
          title: effectiveOgTitle,
          description: effectiveOgDescription,
          url: canonicalUrl,
          siteName: siteConfig.name,
          images: [
            {
              url: absoluteImageUrl,
              width: 1200,
              height: 630,
              alt: effectiveOgTitle,
              type: inferImageMimeType(absoluteImageUrl),
            },
          ],
          locale: 'vi_VN',
          type: 'article',
          publishedTime,
          modifiedTime,
          authors,
        }
      : {
          title: effectiveOgTitle,
          description: effectiveOgDescription,
          url: canonicalUrl,
          siteName: siteConfig.name,
          images: [
            {
              url: absoluteImageUrl,
              width: 1200,
              height: 630,
              alt: effectiveOgTitle,
              type: inferImageMimeType(absoluteImageUrl),
            },
          ],
          locale: 'vi_VN',
          type: 'website',
        };

  return {
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.legalName,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: effectiveOgTitle,
      description: effectiveOgDescription,
      images: [absoluteImageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}
