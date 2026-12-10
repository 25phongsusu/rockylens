import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'content', 'articles');
const FAQS_FILE = path.join(ROOT, 'src', 'features', 'articles', 'article-faqs.ts');

function walkMd(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkMd(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out.sort();
}

const SLOP_RE = /(trong kỷ nguyên số|mở ra kỷ nguyên|đỉnh cao thế giới|tinh hoa|hoàn hảo nhất|cứu tinh|đột phá|tuyệt đối|chưa từng có|không chỉ.{1,40}mà còn)/gi;
const INVISIBLE_RE = /[\u00ad\u180e\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\u3164\ufeff\uffa0]/g;

const productSlugs = new Set(
  fs
    .readdirSync(path.join(ROOT, 'content', 'products'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'products', f), 'utf8')).slug)
);

const faqSrc = fs.readFileSync(FAQS_FILE, 'utf8');
const faqCountMap = new Map();
const faqBlocks = faqSrc.split(/\n\s+'([a-z0-9-]+)':\s*\[/);
for (let i = 1; i < faqBlocks.length; i += 2) {
  const slug = faqBlocks[i];
  const qs = faqBlocks[i + 1].match(/question:\s*'/g) || [];
  faqCountMap.set(slug, qs.length);
}

const files = walkMd(ARTICLES_DIR);
const allSlugs = new Set(files.map((f) => matter(fs.readFileSync(f, 'utf8')).data.slug));

const failures = [];
const rows = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const slug = data.slug;
  const words = content
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*`>|—–-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const h1InBody = /^#\s+/m.test(content);
  const h2Count = (content.match(/^##\s+/gm) || []).length;
  const hasTable = /^\|.+\|\s*\n\|[\s:|-]+\|/m.test(content);
  const internalLinks = [...content.matchAll(/\]\((\/[^)\s]+)\)/g)].map((m) => m[1]);
  const prodLinks = internalLinks.filter((u) => u.startsWith('/trong-kinh/'));
  const blogLinks = internalLinks.filter((u) => u.startsWith('/blog/'));
  const faqCount = faqCountMap.get(slug) || 0;

  const coverPath = path.join(ROOT, 'public', (data.coverImage || '').replace(/^\//, ''));
  const isPinterestCover = (data.coverImage || '').startsWith('/images/articles/pin-');
  const coverExists = fs.existsSync(coverPath);
  const coverBytes = coverExists ? fs.statSync(coverPath).size : 0;

  const slopMatches = raw.match(SLOP_RE) || [];
  const invisibleMatches = raw.match(INVISIBLE_RE) || [];

  const titleLen = (data.title || '').length;
  const descLen = (data.description || '').length;

  const issues = [];
  if (!data.updatedAt) issues.push('missing updatedAt');
  if (titleLen < 35 || titleLen > 78) issues.push(`titleLen=${titleLen}`);
  if (descLen < 115 || descLen > 168) issues.push(`descLen=${descLen}`);
  if (words < 700) issues.push(`lowWords=${words}`);
  if (h1InBody) issues.push('duplicate H1 (# ) in markdown body');
  if (h2Count < 3) issues.push(`lowH2=${h2Count}`);
  if (!hasTable) issues.push('missing Markdown comparison/reference table');
  if (internalLinks.length < 3) issues.push(`lowInternalLinks=${internalLinks.length}`);
  if (prodLinks.length < 1) issues.push('missing product internal link');
  if (blogLinks.length < 1) issues.push('missing sibling blog link');
  if (faqCount < 3) issues.push(`lowFaqs=${faqCount}`);
  if (!isPinterestCover || !coverExists || coverBytes < 10_000) {
    issues.push(`invalidCover=${data.coverImage} (${coverBytes}B)`);
  }
  if (slopMatches.length > 0) issues.push(`slop=[${slopMatches.join(', ')}]`);
  if (invisibleMatches.length > 0) issues.push(`invisible=${invisibleMatches.length}`);

  for (const link of prodLinks) {
    if (link === '/trong-kinh/') continue;
    const ps = link.replace(/^\/trong-kinh\//, '').replace(/\/$/, '');
    if (!productSlugs.has(ps)) issues.push(`brokenProductLink=${link}`);
  }
  for (const link of blogLinks) {
    const bs = link.replace(/^\/blog\//, '').replace(/\/$/, '');
    if (!allSlugs.has(bs)) issues.push(`brokenBlogLink=${link}`);
  }

  if (issues.length > 0) {
    failures.push(`${slug}: ${issues.join('; ')}`);
  }

  rows.push({
    slug,
    category: data.category,
    categoryName: data.categoryName,
    titleLen,
    descLen,
    words,
    h2Count,
    hasTable,
    internalLinks: internalLinks.length,
    faqCount,
    coverBytes,
  });
}

console.log(`Audited ${files.length} articles across 3 pillars:`);
for (const r of rows) {
  console.log(
    `  [${r.category}] ${r.slug} | words=${r.words} | title=${r.titleLen}c | desc=${r.descLen}c | h2=${r.h2Count} | table=${r.hasTable} | links=${r.internalLinks} | faqs=${r.faqCount} | cover=${Math.round(r.coverBytes / 1024)}KB`
  );
}

if (files.length !== 42) {
  failures.push(`Expected 42 articles, found ${files.length}`);
}

const byCat = {};
for (const r of rows) byCat[r.category] = (byCat[r.category] || 0) + 1;
console.log('Pillar counts:', byCat);
for (const c of ['kien-thuc', 'cong-nghe', 'huong-dan']) {
  if (byCat[c] !== 14) failures.push(`Expected 14 articles in ${c}, got ${byCat[c] || 0}`);
}

if (failures.length > 0) {
  console.error('\n[AUDIT FAILED]');
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}

console.log('\n[AUDIT PASSED] 42/42 articles (3x14 Pillars) passed SEO, GEO, Humanizer & Pinterest Cover gates.');
