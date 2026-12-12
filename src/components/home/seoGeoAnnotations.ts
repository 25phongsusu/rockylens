export type SeoGeoCategory = 'SEO' | 'GEO' | 'MEDIA' | 'AI_UX';

export interface SeoGeoCategoryMeta {
  id: SeoGeoCategory;
  label: string;
  color: string;
  bgSoft: string;
  borderColor: string;
  badgeText: string;
  summary: string;
  meaning: string;
}

export const SEO_GEO_CATEGORIES: Record<SeoGeoCategory, SeoGeoCategoryMeta> = {
  SEO: {
    id: 'SEO',
    label: 'SEO',
    color: '#0F766E',
    bgSoft: 'rgba(15, 118, 110, 0.10)',
    borderColor: '#0F766E',
    badgeText: '#FFFFFF',
    summary: '13/13 tiêu chí On-page',
    meaning: 'Giúp Google hiểu cấu trúc trang, lập chỉ mục & xếp hạng từ khóa.',
  },
  GEO: {
    id: 'GEO',
    label: 'GEO',
    color: '#6D28D9',
    bgSoft: 'rgba(109, 40, 217, 0.10)',
    borderColor: '#6D28D9',
    badgeText: '#FFFFFF',
    summary: '9/9 tiêu chí AI-Ready',
    meaning: 'Giúp ChatGPT, Gemini, Perplexity trích xuất đúng giá, thông số & chuyên gia.',
  },
  MEDIA: {
    id: 'MEDIA',
    label: 'MEDIA',
    color: '#D97706',
    bgSoft: 'rgba(217, 119, 6, 0.10)',
    borderColor: '#D97706',
    badgeText: '#FFFFFF',
    summary: '-86.8% dung lượng WebP',
    meaning: 'Nén WebP, ưu tiên LCP & lazy-load giúp trang mở nhanh trên 4G.',
  },
  AI_UX: {
    id: 'AI_UX',
    label: 'AI / UX',
    color: '#0284C7',
    bgSoft: 'rgba(2, 132, 199, 0.10)',
    borderColor: '#0284C7',
    badgeText: '#FFFFFF',
    summary: '285 chunks RAG',
    meaning: 'Trợ lý AI RAG bám sát dữ liệu web & luồng chuyển đổi B2B/B2C.',
  },
};

export interface SeoGeoAnnotation {
  id: string;
  number: number;
  category: SeoGeoCategory;
  sectionLabel: string;
  title: string;
  description: string;
  metrics: string[];
  selector: string;
  fallbackSelector?: string;
  isFixed?: boolean;
}

export const HOME_SEO_GEO_ANNOTATIONS: SeoGeoAnnotation[] = [
  {
    id: 'geo-topbar',
    number: 1,
    category: 'GEO',
    sectionLabel: 'Header & Hero',
    title: 'Topbar Định Danh Pháp Nhân & Hotline',
    description:
      "Hiển thị rõ 'Công ty TNHH Tầm Nhìn Sáng Việt Nam', Hotline 0384 826 368 (Miền Nam) & Tư vấn Zalo ngay trên cùng — tăng tín hiệu thực thể (Entity) và chuyển đổi.",
    metrics: ['Entity Signal', 'Hotline 0384 826 368', 'Zalo CTA'],
    selector: '[data-seo-geo="geo-topbar"]',
  },
  {
    id: 'seo-nav',
    number: 2,
    category: 'SEO',
    sectionLabel: 'Header & Hero',
    title: 'Menu Điều Hướng 1 Hàng Chuẩn Semantic',
    description:
      '8 đường dẫn rõ nghĩa (Sản Phẩm, Về Chúng Tôi, RX & Lab, Công Nghệ, Blog, Sự Kiện, Đối tác) giúp bot Google hiểu cấu trúc site mà không rớt dòng.',
    metrics: ['Semantic <nav>', '8 liên kết chính', 'Internal Linking'],
    selector: '[data-seo-geo="seo-nav"]',
  },
  {
    id: 'seo-h1',
    number: 3,
    category: 'SEO',
    sectionLabel: 'Header & Hero',
    title: 'Duy Nhất 1 Thẻ <h1> Giàu Từ Khóa',
    description:
      "Tiêu đề chính chứa thương hiệu + giá trị cốt lõi ('Rocky Lens - trọn vẹn tầm nhìn, chuẩn sắc nét Canada'). Toàn trang chỉ có 1 H1 chuẩn SEO.",
    metrics: ['1 H1 / trang', 'Brand + Core Value', 'Heading Hierarchy'],
    selector: '[data-seo-geo="seo-h1"]',
  },
  {
    id: 'media-hero-webp',
    number: 4,
    category: 'MEDIA',
    sectionLabel: 'Header & Hero',
    title: 'Ảnh Hero WebP Thay Thế Video Nền Nặng',
    description:
      "Dùng ảnh tĩnh banner_hero_mode.webp kết hợp fetchPriority='high' và decoding='async' giúp trình duyệt tải ngay vùng nhìn đầu tiên (tối ưu LCP).",
    metrics: ['WebP', 'fetchPriority="high"', 'Tối ưu LCP'],
    selector: '[data-seo-geo="media-hero-webp"]',
  },
  {
    id: 'ai-chat-fab',
    number: 5,
    category: 'AI_UX',
    sectionLabel: 'Header & Hero',
    title: 'Nút Mở Trợ Lý AI RAG Nổi Góc Phải',
    description:
      'Khách bấm vào hỏi ngay về bảng giá, chiết suất, Lab RX — hệ thống trả lời bám sát 100% dữ liệu nội bộ website.',
    metrics: ['RAG 100% nội bộ', 'Bảng giá & RX', 'Hỗ trợ 24/7'],
    selector: '[data-seo-geo="ai-chat-fab"]',
    isFixed: true,
  },
  {
    id: 'geo-entity-block',
    number: 6,
    category: 'GEO',
    sectionLabel: 'Uy tín E-E-A-T & Sản phẩm',
    title: 'Khối Định Nghĩa Thực Thể Giàu Số Liệu (GEO)',
    description:
      'Tóm tắt súc tích bằng 2 câu: Rocky Lens, Công ty TNHH Tầm Nhìn Sáng Việt Nam (MST 0316499823), 24 dòng, ISO 13485, bảo hành 24 tháng, 34 tỉnh, 500+ đại lý.',
    metrics: ['MST 0316499823', '24 dòng SP', 'ISO 13485', '500+ đại lý'],
    selector: '[data-seo-geo="geo-entity-block"]',
  },
  {
    id: 'geo-eeat-certs',
    number: 7,
    category: 'GEO',
    sectionLabel: 'Uy tín E-E-A-T & Sản phẩm',
    title: 'Chứng Nhận Optician Canada, ISO & Giải Thưởng (E-E-A-T)',
    description:
      'Hiển thị trực quan chứng chỉ hành nghề tại Canada (COO, NACOR), ISO 13485:2016 kèm pop-up phóng to — tăng độ tin cậy y khoa & thương hiệu.',
    metrics: ['COO & NACOR', 'ISO 13485:2016', 'E-E-A-T Trust'],
    selector: '[data-seo-geo="geo-eeat-certs"]',
  },
  {
    id: 'ux-filter-tabs',
    number: 8,
    category: 'AI_UX',
    sectionLabel: 'Uy tín E-E-A-T & Sản phẩm',
    title: 'Bộ Lọc 4 Tab Theo Nhu Cầu Đeo Kính (UX)',
    description:
      'Thay thuật ngữ AR/SHMC khó hiểu bằng nhóm trực quan: Tất cả · Làm việc · Ngoài trời · Chuyên biệt giúp khách tự chọn nhanh.',
    metrics: ['4 nhóm nhu cầu', 'Ngôn ngữ dễ hiểu', 'Tăng chuyển đổi'],
    selector: '[data-seo-geo="ux-filter-tabs"]',
  },
  {
    id: 'media-solutions-webp',
    number: 9,
    category: 'MEDIA',
    sectionLabel: 'Uy tín E-E-A-T & Sản phẩm',
    title: '9 Ảnh Giải Pháp Đã Nén WebP + Lazy Loading',
    description:
      "Các ảnh uploads/solutions/*.png (1.2–1.66 MB) được nén sang WebP chỉ còn 49–157 KB kèm loading='lazy' decoding='async'.",
    metrics: ['49–157 KB / ảnh', 'loading="lazy"', 'decoding="async"'],
    selector: '[data-seo-geo="media-solutions-webp"]',
  },
  {
    id: 'ai-rag-widget',
    number: 10,
    category: 'AI_UX',
    sectionLabel: 'Chân trang & AI Chat',
    title: 'Trợ Lý AI RAG Nội Bộ (Chỉ Trả Lời Theo Website)',
    description:
      'Huấn luyện trên 285 chunks (24 SP + 42 bài + FAQ). 4 câu hỏi mở đầu trả lời tức thì (0ms) kèm link nguồn; câu hỏi thêm đi qua proxy bảo mật & fallback khi AI bận.',
    metrics: ['285 chunks', '4 câu hỏi 0ms', 'Proxy + Fallback'],
    selector: '[data-seo-geo="ai-rag-widget"]',
    fallbackSelector: '[data-seo-geo="ai-chat-fab"]',
    isFixed: true,
  },
  {
    id: 'geo-sameas',
    number: 11,
    category: 'GEO',
    sectionLabel: 'Chân trang & AI Chat',
    title: 'Đồng Bộ 4 Kênh Chính Thức (Organization.sameAs)',
    description:
      'Gắn Facebook, YouTube @RockyLens, Google Play & App Store vào cả giao diện Footer, trang Liên hệ và trường sameAs trong Schema Organization.',
    metrics: ['Schema sameAs', 'Facebook & YouTube', 'App Store & Play'],
    selector: '[data-seo-geo="geo-sameas"]',
  },
  {
    id: 'geo-footer-entity',
    number: 12,
    category: 'GEO',
    sectionLabel: 'Chân trang & AI Chat',
    title: 'Thống Nhất Pháp Nhân Ở Footer Toàn Website',
    description:
      "Hiển thị nhất quán 'Công ty TNHH Tầm Nhìn Sáng Việt Nam' + GPKD 0316499823 cùng link Về chúng tôi, Chính sách đối tác & Bảo mật - Bảo hành.",
    metrics: ['GPKD 0316499823', 'Entity Consistency', 'Policy Links'],
    selector: '[data-seo-geo="geo-footer-entity"]',
  },
];
