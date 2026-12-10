export type ArticleCategory = 'kien-thuc' | 'cong-nghe' | 'huong-dan';

export interface ArticleMeta {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  categoryName: string;
  coverImage: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  readTime: string;
  relatedProductIds: string[];
  relatedArticleIds?: string[];
  tags: string[];
}

export interface Article extends ArticleMeta {
  content: string; // Markdown body
}

export const ARTICLE_CATEGORIES: { id: ArticleCategory; name: string; description: string }[] = [
  {
    id: 'kien-thuc',
    name: 'Chọn Tròng & Hiểu Thông Số',
    description: 'Cách đọc đơn kính cận viễn loạn, chọn chiết suất mỏng nhẹ, chọn phôi cho gọng khoan và kiểm soát cận thị trẻ em.',
  },
  {
    id: 'cong-nghe',
    name: 'Bảo Vệ Mắt Theo Lối Sống',
    description: 'Giải pháp lọc ánh sáng xanh màn hình, chống chói đèn pha lái xe ban đêm, kính đổi màu và tròng phân cực đi nắng.',
  },
  {
    id: 'huong-dan',
    name: 'Sử Dụng & Chăm Sóc Kính',
    description: 'Nhận biết dấu hiệu lão thị đeo đa tròng, cách làm quen kính mới hết chóng mặt, lịch đo mắt và mẹo vệ sinh bền lớp phủ.',
  },
];
