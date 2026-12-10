import type { Metadata } from 'next';
import BlogArticleDetailPage, {
  generateStaticParams,
  generateMetadata as baseGenerateMetadata,
} from '@/app/blog/[slug]/page';
import { constructMetadata } from '@/lib/seo/metadata';
import { getArticleBySlug } from '@/lib/content/load-articles';

export { generateStaticParams };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return baseGenerateMetadata({ params });
  }
  return constructMetadata({
    title: `${article.title} | Blog Rocky Lens`,
    description: article.description,
    path: `/kham-pha-trong-kinh/bai-viet/${article.slug}/`,
    canonicalPath: `/blog/${article.slug}/`,
    image: article.coverImage,
    keywords: article.tags,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
    noIndex: true,
  });
}

export default BlogArticleDetailPage;
