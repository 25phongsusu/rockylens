import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, 'public', 'api', 'rag-index.json');

const SYNONYM_RULES = [
  [/\basx\b/g, 'anh sang xanh'],
  [/\bbluecut\b/g, 'bluecut chong anh sang xanh uv420'],
  [/\bbluecontrol\b/g, 'bluecontrol chong anh sang xanh'],
  [/\bphotochromic\b/g, 'photochromic doi mau'],
  [/\bdriveshield\b/g, 'driveshield lai xe ban dem chong choi den pha'],
  [/\bdims\b/g, 'dims myocontrol kiem soat can thi tre em'],
  [/\bmyocontrol\b/g, 'myocontrol kiem soat can thi tre em dims'],
  [/\bmr8\b|\bmr-8\b/g, 'mr8 gong khoan chong vo chiet suat 160 161'],
  [/\bmr7\b|\bmr-7\b/g, 'mr7 chiet suat 167 sieu mong'],
  [/\bfreeform\b/g, 'freeform da trong lab rx gia cong'],
  [/\bprogressive\b/g, 'progressive da trong lao thi'],
  [/\bpolarized\b/g, 'polarized phan cuc chong loa'],
  [/\bpresbyopia\b/g, 'lao thi da trong'],
  [/\bshmc\b/g, 'shmc sieu truot nuoc chong choi nano'],
  [/\bb2b\b/g, 'b2b dai ly cua hang doi tac gia si chiet khau'],
  [/\bposm\b/g, 'posm trung bay khay mau den test'],
  [/\brx\b/g, 'rx lab gia cong dat danh theo don'],
  [/\bsph\b/g, 'sph do cau can vien'],
  [/\bcyl\b/g, 'cyl do loan thi'],
  [/\bprism\b/g, 'prism lang kinh'],
  [/\b1\.56\b/g, '156'],
  [/\b1\.60\b|\b1\.61\b/g, '160 161'],
  [/\b1\.67\b/g, '167'],
  [/\b1\.74\b/g, '174'],
  [/\b1\.59\b/g, '159 polycarbonate'],
  [/\b1\.50\b/g, '150'],
];

export function normalizeVietnamese(input) {
  if (!input) return '';
  let s = String(input)
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[₫]/g, ' vnd ');
  for (const [re, repl] of SYNONYM_RULES) {
    s = s.replace(re, ` ${repl} `);
  }
  return s
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseVariantPricingMap() {
  const map = new Map();
  const files = [
    path.join(ROOT, 'src', 'features', 'products', 'pricing', 'feature-pricing.ts'),
    path.join(ROOT, 'src', 'features', 'products', 'pricing', 'need-pricing.ts'),
  ];

  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8');
    const blocks = src.split(/^  '([a-z0-9-]+)':\s*\{/gm);
    for (let i = 1; i < blocks.length; i += 2) {
      const slug = blocks[i];
      const body = blocks[i + 1];
      const variantsSection = body.split('calculatePrice')[0] || body;
      const variants = [];
      const itemMatches = variantsSection.matchAll(/\{[^{}]*?name:\s*'([^']+)'[^{}]*?price:\s*(\d+)[^{}]*?formattedPrice:\s*'([^']+)'[^{}]*?\}/gs);
      for (const m of itemMatches) {
        const chunk = m[0];
        const sph = chunk.match(/sphRange:\s*'([^']+)'/)?.[1];
        const cyl = chunk.match(/cylRange:\s*'([^']+)'/)?.[1];
        const add = chunk.match(/addRange:\s*'([^']+)'/)?.[1];
        const extra = [sph ? `SPH ${sph}` : '', cyl ? `CYL ${cyl}` : '', add ? `ADD ${add}` : '']
          .filter(Boolean)
          .join(', ');
        variants.push(`${m[1]}: ${m[3]}${extra ? ` (${extra})` : ''}`);
      }
      if (variants.length > 0) {
        map.set(slug, variants);
      }
    }
  }
  return map;
}

function walkMd(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkMd(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function extractTsxText(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  // Remove import statements, className strings, SVG path strings, and comments
  const cleaned = src
    .replace(/^import\s+[\s\S]*?;\s*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, ' ')
    .replace(/className=\{?["'`][^"'`]*["'`]\}?/g, ' ')
    .replace(/d="[^"]*"/g, ' ')
    .replace(/viewBox="[^"]*"/g, ' ')
    .replace(/sizes="[^"]*"/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]*\b(className|assetUrl|href|src|fill|stroke)\b[^}]*\}/g, ' ')
    .replace(/['"`](?:\/images\/|\/assets\/|\/uploads\/)[^'"`]+['"`]/g, ' ');

  // Extract meaningful Vietnamese string literals + JSX text nodes
  const fragments = [];
  for (const m of src.matchAll(/(?:title|question|answer|desc|description|label|text|highlight|venue|location|summary|partnerCallout|badge|subtitle|index|type|diopter|thickness|abbe|frames|sph|cyl|features|street|city):\s*'([^']{4,})'/g)) {
    fragments.push(m[1]);
  }
  for (const m of src.matchAll(/>\s*([^<>{}\n]{6,})\s*</g)) {
    const t = m[1].replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&bull;/g, '•').replace(/&rarr;/g, '→').trim();
    if (t && !/^(const|return|export|import|\{|\})/.test(t)) {
      fragments.push(t);
    }
  }
  if (fragments.length === 0) {
    fragments.push(cleaned.replace(/\s+/g, ' ').trim());
  }
  return [...new Set(fragments)].join('. ').replace(/\s+/g, ' ').trim();
}

function buildChunks() {
  const chunks = [];
  const addChunk = (id, title, url, category, text) => {
    const cleanText = String(text || '').replace(/\s+/g, ' ').trim();
    if (!cleanText) return;
    chunks.push({
      id,
      title,
      url,
      category,
      text: cleanText,
      normalized: normalizeVietnamese(`${title} ${category} ${cleanText}`),
    });
  };

  // 1. Site & Contact Info
  addChunk(
    'site-info',
    'Thông tin liên hệ, doanh nghiệp & chính sách chung Rocky Lens',
    '/lien-he/',
    'Thương hiệu & Liên hệ',
    [
      'Rocky Lens (Rocky Canada Opticians) là thương hiệu tròng kính quang học từ Canada, phân phối độc quyền tại Việt Nam bởi Công ty TNHH Tầm Nhìn Sáng Việt Nam (Clearly Vietnam).',
      'Mã số thuế / Giấy phép kinh doanh: 0317323306 do Sở Kế hoạch và Đầu tư TP.HCM cấp.',
      'SĐT Miền Nam & Zalo hỗ trợ khách hàng: 0384 826 368 (https://zalo.me/0384826368). SĐT Miền Bắc: 0968 202 265.',
      'Email hỗ trợ & hợp tác đại lý: contact@rockylens.com.',
      'Địa chỉ 1: 324/1 Lý Thường Kiệt, Phường Diên Hồng, TP. Hồ Chí Minh. Địa chỉ 2: 90A Đặng Tiến Đông, Phường Ô Chợ Dừa, Hà Nội. Địa chỉ 3: 16 Ngô Gia Tự, Phường Hải Châu, TP. Đà Nẵng.',
      'Giờ làm việc: Thứ 2 đến Thứ 7 từ 08:00 đến 17:30 (Chủ nhật nghỉ).',
      'Tiêu chuẩn chất lượng: ISO 13485:2016, ISO 9001:2015, CE Marking, FDA Standard. Chính sách bảo hành váng phủ SHMC chính hãng 12 tháng.',
      'Facebook chính thức: https://www.facebook.com/rockylensvietnam. YouTube chính thức: https://www.youtube.com/@RockyLens. Ứng dụng Rocky trên Google Play: https://play.google.com/store/apps/details?id=com.eggstech.rocky.app và App Store: https://apps.apple.com/vn/app/rocky/id6749456460. Website: https://rockylens.com.',
    ].join(' ')
  );

  // 2. Home Content
  const home = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'home_content.json'), 'utf8'));
  addChunk(
    'home-overview',
    'Giới thiệu Rocky Lens & Triết lý sản phẩm',
    '/',
    'Trang chủ',
    [
      `${home.hero?.headlinePrefix || ''} ${home.hero?.headlineHighlight || ''}`,
      home.philosophy?.title,
      home.philosophy?.highlight,
      home.philosophy?.desc,
      ...(home.philosophy?.pillars || []).map((p) => `${p.category} - ${p.title}: ${p.desc}`),
      ...(home.whyRocky?.paragraphs || []),
      ...(home.whyRocky?.values || []),
    ]
      .filter(Boolean)
      .join(' ')
  );

  addChunk(
    'home-partner',
    'Hợp tác đối tác đại lý Rocky Lens',
    '/danh-cho-doi-tac/',
    'Đối tác B2B',
    [
      home.partner?.title,
      home.partner?.desc,
      ...(home.partner?.features || []).map((f) => `${f.title}: ${f.desc}`),
    ]
      .filter(Boolean)
      .join(' ')
  );

  // 3. All 24 Products + Variant Pricing Matrix
  const pricingMap = parseVariantPricingMap();
  const productFiles = fs.readdirSync(path.join(ROOT, 'content', 'products')).filter((f) => f.endsWith('.json'));
  const priceSummaryLines = [];

  for (const file of productFiles) {
    const p = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'products', file), 'utf8'));
    if (p.status !== 'published') continue;
    const variants = pricingMap.get(p.slug);
    const specs = p.specifications || {};
    const specText = [
      specs.refractiveIndex ? `Chiết suất: ${specs.refractiveIndex}` : '',
      specs.designType ? `Thiết kế: ${specs.designType}` : '',
      specs.sphRange ? `Dải độ cầu SPH: ${specs.sphRange}` : '',
      specs.cylRange ? `Dải độ loạn CYL: ${specs.cylRange}` : '',
      specs.addRange ? `Độ cộng ADD: ${specs.addRange}` : '',
      specs.coating ? `Lớp phủ: ${specs.coating}` : '',
      specs.material ? `Vật liệu: ${specs.material}` : '',
      specs.abbeValue ? `Chỉ số Abbe: ${specs.abbeValue}` : '',
      specs.uvProtection ? `Bảo vệ UV: ${specs.uvProtection}` : '',
      specs.sku ? `Mã SKU: ${specs.sku}` : '',
    ]
      .filter(Boolean)
      .join('. ');

    const priceText = variants
      ? `Bảng giá bán lẻ niêm yết theo biến thể (đã gồm công cắt mài): ${variants.join('; ')}.`
      : `Giá bán lẻ niêm yết tham khảo: ${p.formattedPrice || (p.price ? `${p.price} VND` : 'Liên hệ đại lý')}.`;

    const benefitsText = (p.benefits || []).map((b) => `${b.title}: ${b.description}`).join('. ');
    const audienceText = (p.targetAudience || []).join('; ');

    addChunk(
      `product-${p.slug}`,
      p.name,
      `/trong-kinh/${p.slug}/`,
      'Sản phẩm tròng kính',
      [
        p.tagline,
        p.consumerHeadline,
        p.materialSubtitle,
        p.shortDescription,
        priceText,
        specText,
        benefitsText ? `Đặc điểm nổi bật: ${benefitsText}` : '',
        audienceText ? `Đối tượng phù hợp: ${audienceText}` : '',
        'Bảo hành lớp phủ 12 tháng chính hãng. Đạt chuẩn ISO 13485:2016, CE & FDA.',
      ]
        .filter(Boolean)
        .join(' ')
    );

    const minVariantPrice = variants?.[0] || (p.formattedPrice ? `${p.name}: ${p.formattedPrice}` : '');
    if (minVariantPrice) {
      priceSummaryLines.push(`${p.name} (/trong-kinh/${p.slug}/) — ${variants ? variants[0] : p.formattedPrice}`);
    }
  }

  addChunk(
    'catalog-overview',
    'Tổng quan catalogue & bảng giá các dòng tròng kính Rocky Lens',
    '/trong-kinh/',
    'Bảng giá & Catalogue',
    `Catalogue chính hãng Rocky Lens gồm 24 mã sản phẩm chia theo nhu cầu sử dụng (làm việc đồ họa, văn phòng, ngoài trời, lái xe đêm, lão thị, kiểm soát cận thị trẻ em, gọng khoan MR-8, cận nặng 1.67-1.74) và theo tính năng. Giá khởi điểm một số dòng tiêu biểu: ${priceSummaryLines.join(' | ')}`
  );

  // 4. All 12 Blog Articles (split by ## sections) + FAQs
  const articleFiles = walkMd(path.join(ROOT, 'content', 'articles'));
  for (const file of articleFiles) {
    const raw = fs.readFileSync(file, 'utf8');
    const { data, content } = matter(raw);
    const url = `/blog/${data.slug}/`;
    const sections = content.split(/\n(?=##\s+)/);
    sections.forEach((sec, idx) => {
      const cleanSec = sec
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
        .replace(/[#*`>|]/g, ' ')
        .replace(/-{3,}/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (!cleanSec) return;
      addChunk(
        `article-${data.slug}-${idx}`,
        idx === 0 ? data.title : `${data.title} (Phần ${idx + 1})`,
        url,
        data.categoryName || 'Blog Kiến thức',
        idx === 0 ? `${data.description} ${cleanSec}` : cleanSec
      );
    });
  }

  // Article FAQs
  const faqSrc = fs.readFileSync(path.join(ROOT, 'src', 'features', 'articles', 'article-faqs.ts'), 'utf8');
  const faqBlocks = faqSrc.split(/\n\s+'([a-z0-9-]+)':\s*\[/);
  for (let i = 1; i < faqBlocks.length; i += 2) {
    const slug = faqBlocks[i];
    const body = faqBlocks[i + 1];
    const qas = [];
    for (const m of body.matchAll(/question:\s*'([^']+)'[\s\S]*?answer:\s*\n?\s*'([^']+)'/g)) {
      qas.push(`Hỏi: ${m[1]} Trả lời: ${m[2]}`);
    }
    if (qas.length > 0) {
      addChunk(
        `article-faq-${slug}`,
        `FAQ bài viết ${slug}`,
        `/blog/${slug}/`,
        'Hỏi đáp kiến thức',
        qas.join(' ')
      );
    }
  }

  // 5. Static Pages & Events
  const staticPages = [
    { id: 'page-cong-nghe', title: 'Công nghệ quang học & Bảng tra chiết suất Rocky Lens', url: '/cong-nghe/', cat: 'Công nghệ', file: 'src/app/cong-nghe/page.tsx' },
    { id: 'page-rx-lab', title: 'Trung tâm gia công Lab RX Freeform & Đặt đánh theo đơn', url: '/rx-lab/', cat: 'Gia công Lab RX', file: 'src/app/rx-lab/page.tsx' },
    { id: 'page-doi-tac', title: 'Chính sách phân phối B2B cho đại lý & cửa hàng mắt kính', url: '/danh-cho-doi-tac/', cat: 'Đối tác B2B', file: 'src/app/danh-cho-doi-tac/page.tsx' },
    { id: 'page-ve-chung-toi', title: 'Về chúng tôi — Rocky Canada Opticians, Satisloh CanRx, IOVES & giá trị R-O-C-K-Y', url: '/ve-chung-toi/', cat: 'Về chúng tôi', file: 'src/app/ve-chung-toi/page.tsx' },
    { id: 'page-bao-mat', title: 'Chính sách bảo mật, bảo hành 12 tháng & tiêu chuẩn biên tập Rocky Lens', url: '/chinh-sach-bao-mat/', cat: 'Chính sách & Bảo hành', file: 'src/app/chinh-sach-bao-mat/page.tsx' },
    { id: 'page-su-kien', title: 'Sự kiện & Hoạt động thương hiệu Rocky Lens (VOS, khám mắt cộng đồng, đào tạo)', url: '/su-kien/', cat: 'Sự kiện', file: 'src/features/events/event-data.ts' },
  ];

  for (const sp of staticPages) {
    const text = extractTsxText(path.join(ROOT, sp.file));
    addChunk(sp.id, sp.title, sp.url, sp.cat, text);
  }

  return chunks;
}

const chunks = buildChunks();
fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(
  OUT_FILE,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      chunkCount: chunks.length,
      chunks,
    },
    null,
    2
  ),
  'utf8'
);

console.log(`[RAG BUILD OK] Indexed ${chunks.length} knowledge chunks -> public/api/rag-index.json`);
