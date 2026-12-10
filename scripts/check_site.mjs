import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const errors = [];

function checkAsset(url, context) {
  if (!url || url.startsWith('http') || url.startsWith('data:')) return;
  const clean = url.replace(/^\//, '');
  const full = path.join('public', clean);
  if (!fs.existsSync(full)) {
    errors.push(`Missing asset [${context}]: public/${clean}`);
  }
}

const VALID_STATIC_ROUTES = new Set([
  '/',
  '/trong-kinh',
  '/san-pham',
  '/cong-nghe',
  '/rx-lab',
  '/blog',
  '/su-kien',
  '/danh-cho-doi-tac',
  '/ve-chung-toi',
  '/lien-he',
  '/chinh-sach-bao-mat',
  '/tim-kinh-phu-hop',
]);

function checkInternalLink(rawHref, context, productSlugs, articleSlugs) {
  if (!rawHref || !rawHref.startsWith('/')) return;
  const pathOnly = rawHref.split('#')[0].split('?')[0];
  const normalized = pathOnly.length > 1 ? pathOnly.replace(/\/+$/, '') : pathOnly;
  if (VALID_STATIC_ROUTES.has(normalized)) return;

  if (normalized.startsWith('/trong-kinh/')) {
    const slug = normalized.slice('/trong-kinh/'.length);
    if (!productSlugs.has(slug)) {
      errors.push(`Broken product link [${context}]: ${rawHref}`);
    }
    return;
  }

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    if (!articleSlugs.has(slug)) {
      errors.push(`Broken article link [${context}]: ${rawHref}`);
    }
    return;
  }

  if (!fs.existsSync(path.join('public', normalized.replace(/^\//, '')))) {
    errors.push(`Unrecognized internal link [${context}]: ${rawHref}`);
  }
}

// 1. Validate content/products/*.json
const productSlugs = new Set();
const productFiles = fs.readdirSync('content/products').filter((f) => f.endsWith('.json'));
for (const file of productFiles) {
  const full = path.join('content/products', file);
  const p = JSON.parse(fs.readFileSync(full, 'utf8'));
  if (!p.slug || !p.name) errors.push(`Invalid product JSON: ${file}`);
  if (productSlugs.has(p.slug)) errors.push(`Duplicate product slug: ${p.slug}`);
  productSlugs.add(p.slug);
  checkAsset(p.featuredImage || p.images?.[0], `product:${p.slug}`);
}

// 2. Verify all catalog slugs in catalog-config.ts exist in content/products/
const catalogSrc = fs.readFileSync('src/features/products/catalog-config.ts', 'utf8');
for (const m of catalogSrc.matchAll(/slug:\s*'([^']+)'/g)) {
  if (!productSlugs.has(m[1])) {
    errors.push(`Catalog references missing product slug: ${m[1]}`);
  }
}

// 3. Validate content/articles/**/*.md
function walkMd(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkMd(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

const articleSlugs = new Set();
const articleContents = [];
const articleFiles = walkMd('content/articles');
for (const file of articleFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  if (!data.title || !data.slug) errors.push(`Article missing title/slug: ${file}`);
  articleSlugs.add(data.slug);
  articleContents.push({ file, slug: data.slug, content });
  if (data.coverImage) checkAsset(data.coverImage, `article:${data.slug}`);
}

for (const art of articleContents) {
  for (const m of art.content.matchAll(/\]\((\/[^)\s]+)\)/g)) {
    checkInternalLink(m[1], `article:${art.slug}`, productSlugs, articleSlugs);
  }
}

// 4. Validate home_content.json & internal links
const home = JSON.parse(fs.readFileSync('content/home_content.json', 'utf8'));
for (const key of ['hero', 'philosophy', 'products', 'technologies', 'whyRocky', 'blog', 'partner']) {
  if (!home[key]) errors.push(`home_content.json missing section: ${key}`);
}
checkAsset(home.hero?.heroImage, 'home_content.hero.heroImage');
checkInternalLink(home.hero?.ctaPrimary?.link, 'home_content.hero.ctaPrimary', productSlugs, articleSlugs);
checkInternalLink(home.hero?.ctaSecondary?.link, 'home_content.hero.ctaSecondary', productSlugs, articleSlugs);
for (const item of home.products?.items || []) {
  checkAsset(item.image, `home_content.products:${item.link}`);
  checkInternalLink(item.link, `home_content.products:${item.productName}`, productSlugs, articleSlugs);
}
for (const card of home.technologies?.cards || []) {
  checkAsset(card.image, `home_content.technologies:${card.title}`);
  checkInternalLink(card.link, `home_content.technologies:${card.title}`, productSlugs, articleSlugs);
}
for (const art of home.blog?.articles || []) {
  checkAsset(art.image, `home_content.blog:${art.slug}`);
  if (!articleSlugs.has(art.slug)) {
    errors.push(`home_content.blog references missing article slug: ${art.slug}`);
  }
}

if (errors.length > 0) {
  console.error(`\n[CHECK FAILED] ${errors.length} issue(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`[CHECK OK] Verified home_content.json, ${productFiles.length} products, ${articleFiles.length} articles, internal links, and all linked assets.`);
