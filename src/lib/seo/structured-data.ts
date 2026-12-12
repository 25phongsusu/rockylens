import { siteConfig } from '@/config/site';
import { Product } from '@/features/products/product-types';
import { Article } from '@/features/articles/article-types';
import { getProductPriceRange } from '@/features/products/pricing-matrix';

export interface FAQItem {
  question: string;
  answer: string;
}

export const CANADIAN_OPTICIANS = [
  {
    name: 'Thao Nguyen',
    role: 'Registered Optician (Canada)',
    credential: 'The College of Opticians of Ontario (COO)',
    certImage: '/images/bangkhen/11.webp',
  },
  {
    name: 'Ha Vu',
    role: 'Registered Optician (Canada)',
    credential: 'The College of Opticians of Ontario (COO)',
    certImage: '/images/bangkhen/12.webp',
  },
  {
    name: 'Tan Dang',
    role: 'Registered Optician (Canada)',
    credential: 'The College of Opticians of Ontario (COO)',
    certImage: '/images/bangkhen/13.webp',
  },
  {
    name: 'Tiep Truong',
    role: 'Registered Optician (Canada)',
    credential: 'The College of Opticians of Ontario (COO) & NACOR',
    certImage: '/images/bangkhen/14.webp',
  },
] as const;

/**
 * Enhanced MedicalBusiness & Optician Schema for Rocky Lens & Công ty TNHH Tầm Nhìn Sáng Việt Nam
 */
export function organizationSchema() {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'Optician', 'MedicalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: 'Rocky Lens Vietnam',
    alternateName: [
      'Rocky Lens',
      'Tròng Kính Rocky',
      'Rocky Canada Opticians',
      'Công ty TNHH Tầm Nhìn Sáng Việt Nam',
      'Clearly Vietnam',
    ],
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${baseUrl}/assets/logo_rocky_transparent.webp`,
    image: `${baseUrl}/assets/og-banner.jpg`,
    description: siteConfig.description,
    telephone: '+84384826368',
    email: siteConfig.emails.contact,
    taxID: siteConfig.taxId,
    priceRange: '$$',
    currenciesAccepted: 'VND',
    paymentAccepted: 'Cash, Credit Card, Bank Transfer',
    medicalSpecialty: 'https://schema.org/Optometry',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+84384826368',
        email: siteConfig.emails.contact,
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: 'Vietnamese',
      },
      {
        '@type': 'ContactPoint',
        telephone: '+84968202265',
        email: siteConfig.emails.contact,
        contactType: 'sales',
        areaServed: 'VN',
        availableLanguage: 'Vietnamese',
      },
    ],
    knowsAbout: [
      'Ophthalmic Lens',
      'Tròng kính thuốc quang học',
      'Tròng kính chống ánh sáng xanh UV420',
      'Tròng kính lái xe ban đêm DriveShield',
      'Tròng kính đổi màu Photochromic Spin-Coating',
      'Thấu kính kiểm soát cận thị trẻ em D.I.M.S',
      'Kính đa tròng kỹ thuật số Freeform HD',
      'Gia công tròng kính kỹ thuật số CanRx Freeform Lab',
      'Chiết suất tròng kính 1.56, 1.60 MR-8, 1.67, 1.74 Aspheric',
    ],
    areaServed: [
      {
        '@type': 'Country',
        name: 'Vietnam',
      },
      {
        '@type': 'Country',
        name: 'Canada',
      },
    ],
    address: siteConfig.addresses.map((addr) => ({
      '@type': 'PostalAddress',
      streetAddress: addr.street,
      addressLocality: addr.city,
      addressCountry: 'VN',
    })),
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.youtube,
      siteConfig.apps.googlePlay,
      siteConfig.apps.appStore,
    ].filter(Boolean),
  };
}

export function opticianTeamSchema() {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': CANADIAN_OPTICIANS.map((opt, idx) => ({
      '@type': 'Person',
      '@id': `${baseUrl}/ve-chung-toi/#optician-${idx + 1}`,
      name: opt.name,
      jobTitle: opt.role,
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Optical License',
        name: opt.credential,
      },
      worksFor: {
        '@id': `${baseUrl}/#organization`,
      },
      url: `${baseUrl}/ve-chung-toi/#doi-ngu-chuyen-gia`,
    })),
  };
}

export function websiteSchema() {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.slogan,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/trong-kinh/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.url.startsWith('/') ? item.url : `/${item.url}`}`,
    })),
  };
}

/**
 * Product & MedicalDevice Schema for Rocky Ophthalmic Lenses
 */
export function productSchema(product: Product) {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  const productUrl = `${baseUrl}/trong-kinh/${product.slug}/`;
  const priceRange = getProductPriceRange(product.slug);

  let offers: Record<string, unknown> | undefined;
  if (priceRange && priceRange.lowPrice !== priceRange.highPrice) {
    offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'VND',
      lowPrice: priceRange.lowPrice,
      highPrice: priceRange.highPrice,
      offerCount: priceRange.offerCount,
      availability: 'https://schema.org/InStock',
      url: productUrl,
      seller: {
        '@type': 'Organization',
        name: siteConfig.legalName,
      },
    };
  } else {
    const unitPrice = priceRange?.lowPrice ?? product.price;
    if (typeof unitPrice === 'number' && unitPrice > 0) {
      offers = {
        '@type': 'Offer',
        priceCurrency: 'VND',
        price: unitPrice,
        availability: 'https://schema.org/InStock',
        url: productUrl,
        seller: {
          '@type': 'Organization',
          name: siteConfig.legalName,
        },
      };
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    additionalType: 'https://schema.org/MedicalDevice',
    name: product.name,
    description: product.shortDescription,
    url: productUrl,
    image: product.images.map((img) => `${baseUrl}${img}`),
    sku: product.specifications.sku || product.id,
    mpn: product.id,
    brand: {
      '@type': 'Brand',
      name: 'Rocky Canada Opticians',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'Rocky Canada Opticians',
      url: siteConfig.url,
    },
    category: 'Tròng kính thuốc quang học',
    isRelatedTo: {
      '@type': 'Product',
      name: 'Gọng kính mắt và kính thuốc khúc xạ',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Chiết suất (Refractive Index)',
        value: product.refractiveIndex || product.specifications.refractiveIndex || '1.56 - 1.74',
      },
      {
        '@type': 'PropertyValue',
        name: 'Lớp váng phủ quang học (Coating)',
        value: product.specifications.coating || 'Nano SHMC / Ruby AR / UV420 BlueCut',
      },
      {
        '@type': 'PropertyValue',
        name: 'Vật liệu chế tạo (Material)',
        value: product.specifications.material || 'Nhựa quang học chất lượng cao / MR-8 Mitsui',
      },
      {
        '@type': 'PropertyValue',
        name: 'Khả năng ngăn tia UV (UV Protection)',
        value: product.specifications.uvProtection || 'UV400 / UV420',
      },
      {
        '@type': 'PropertyValue',
        name: 'Tiêu chuẩn chất lượng (Compliance Standards)',
        value: 'ISO 13485:2016, ISO 9001:2015, CE Marking, FDA Standard',
      },
    ],
    ...(offers ? { offers } : {}),
  };
}

export function articleSchema(article: Article) {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    inLanguage: 'vi-VN',
    image: `${baseUrl}${article.coverImage}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Person',
      name: 'Thao Nguyen',
      jobTitle: 'Registered Optician — The College of Opticians of Ontario (Canada)',
      url: `${baseUrl}/ve-chung-toi/#doi-ngu-chuyen-gia`,
      worksFor: {
        '@id': `${baseUrl}/#organization`,
      },
    },
    reviewedBy: {
      '@type': 'Person',
      name: 'Tiep Truong',
      jobTitle: 'Registered Optician — The College of Opticians of Ontario & NACOR',
      url: `${baseUrl}/ve-chung-toi/#doi-ngu-chuyen-gia`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'Rocky Canada Opticians',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/assets/logo_rocky_transparent.webp`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${article.slug}/`,
    },
  };
}

/**
 * FAQPage Schema for Q&A inside Blog Articles and Guides
 */
export function faqPageSchema(faqs: FAQItem[]) {
  if (!faqs || faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
