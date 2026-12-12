export interface SiteConfig {
  name: string;
  legalName: string;
  shortName: string;
  domain: string;
  url: string;
  taxId: string;
  slogan: string;
  description: string;
  emails: {
    contact: string;
    b2b: string;
  };
  phones: {
    hotline: string;
    hotlineDisplay: string;
    office: string;
    south: string;
    southDisplay: string;
    north: string;
    northDisplay: string;
  };
  zalo: {
    url: string;
    display: string;
  };
  addresses: {
    title: string;
    street: string;
    city: string;
    isPrimary?: boolean;
  }[];
  colors: {
    primaryTeal: string;
    deepNavy: string;
    slateDark: string;
    accentGold: string;
  };
  social: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
  };
  apps: {
    googlePlay: string;
    appStore: string;
  };
}

const resolvedUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NEXT_PUBLIC_BASE_PATH === '/rockylens'
    ? 'https://25phongsusu.github.io/rockylens'
    : 'https://rockylens.com');

export const siteConfig: SiteConfig = {
  name: 'Rocky Lens',
  legalName: 'Công ty TNHH Tầm Nhìn Sáng Việt Nam',
  shortName: 'Rocky Lens',
  domain: 'rockylens.com',
  url: resolvedUrl,
  taxId: '0316499823',
  slogan: 'Nhà phân phối tròng kính từ Canada',
  description: 'Rocky Lens – Trung tâm phân phối tròng kính B2B & gia công Lab công nghệ quốc tế tại Việt Nam. Cung cấp sỉ tròng cận, đổi màu, chống ánh sáng xanh cho cửa hàng kính.',
  emails: {
    contact: 'contact@rockylens.com',
    b2b: 'contact@rockylens.com',
  },
  phones: {
    hotline: '0384826368',
    hotlineDisplay: '0384 826 368',
    office: '0384 826 368 (Miền Nam) | 0968 202 265 (Miền Bắc)',
    south: '0384826368',
    southDisplay: '0384 826 368',
    north: '0968202265',
    northDisplay: '0968 202 265',
  },
  zalo: {
    url: 'https://zalo.me/0384826368',
    display: '0384 826 368 (Zalo Miền Nam)',
  },
  addresses: [
    {
      title: 'Địa chỉ 1 — TP. Hồ Chí Minh',
      street: '324/1 Lý Thường Kiệt, Phường Diên Hồng',
      city: 'TP. Hồ Chí Minh',
      isPrimary: true,
    },
    {
      title: 'Địa chỉ 2 — Hà Nội',
      street: '90A Đặng Tiến Đông, Phường Ô Chợ Dừa',
      city: 'Hà Nội',
    },
    {
      title: 'Địa chỉ 3 — TP. Đà Nẵng',
      street: '16 Ngô Gia Tự, Phường Hải Châu',
      city: 'TP. Đà Nẵng',
    },
  ],
  colors: {
    primaryTeal: 'var(--button-middle)',
    deepNavy: 'var(--b2b-end)',
    slateDark: 'var(--b2b-end)',
    accentGold: 'var(--button-start)',
  },
  social: {
    facebook: 'https://www.facebook.com/rockylensvietnam',
    instagram: 'https://www.instagram.com/rocky.lens',
    youtube: 'https://www.youtube.com/@RockyLens',
  },
  apps: {
    googlePlay: 'https://play.google.com/store/apps/details?id=com.eggstech.rocky.app',
    appStore: 'https://apps.apple.com/vn/app/rocky/id6749456460',
  },
};
