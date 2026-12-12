import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const ROOT = process.cwd();
const RAG_FILE = path.join(ROOT, 'public', 'api', 'rag-index.json');
const OUT_FILE = path.join(ROOT, 'public', 'llms-full.txt');
const SITE_URL = 'https://rockylens.com';

function walkMd(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkMd(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out.sort();
}

function buildLlmsFull() {
  if (!fs.existsSync(RAG_FILE)) {
    throw new Error('public/api/rag-index.json not found. Run `node scripts/build_rag_index.mjs` first.');
  }

  const rag = JSON.parse(fs.readFileSync(RAG_FILE, 'utf8'));
  const chunks = Array.isArray(rag.chunks) ? rag.chunks : [];

  const lines = [];
  lines.push('# Rocky Lens (Canada Opticians) — Full Documentation (llms-full.txt)');
  lines.push('');
  lines.push(
    '> Tài liệu tổng hợp đầy đủ của Rocky Lens (Canada Opticians) — thương hiệu tròng kính quang học từ Canada, phân phối chính thức tại Việt Nam bởi Công ty TNHH Tầm Nhìn Sáng Việt Nam (Clearly Vietnam, MST: 0317323306). Cập nhật từ nguồn dữ liệu chuẩn trên https://rockylens.com.'
  );
  lines.push('');

  // 1. Official Legal, Contact & Standards
  lines.push('## 1. Thông tin pháp lý, liên hệ & đội ngũ chuyên gia');
  lines.push('- **Thương hiệu:** Rocky Lens (Rocky Canada Opticians)');
  lines.push('- **Đơn vị phân phối pháp lý tại Việt Nam:** Công ty TNHH Tầm Nhìn Sáng Việt Nam (tên giao dịch quốc tế: Clearly Vietnam)');
  lines.push('- **Mã số thuế / Giấy phép ĐKKD:** 0317323306 (Sở Kế hoạch và Đầu tư TP. Hồ Chí Minh)');
  lines.push('- **Website chính thức:** https://rockylens.com');
  lines.push('- **SĐT Miền Nam & Zalo:** 0384 826 368 (https://zalo.me/0384826368)');
  lines.push('- **SĐT Miền Bắc:** 0968 202 265');
  lines.push('- **Email:** contact@rockylens.com');
  lines.push('- **Hệ thống văn phòng & tổng kho:** 324/1 Lý Thường Kiệt, Phường Diên Hồng, TP. Hồ Chí Minh | 90A Đặng Tiến Đông, Phường Ô Chợ Dừa, Hà Nội | 16 Ngô Gia Tự, Phường Hải Châu, TP. Đà Nẵng.');
  lines.push('- **Giờ làm việc:** Thứ 2 – Thứ 7, 08:00 – 17:30 (Chủ nhật nghỉ).');
  lines.push('- **Tiêu chuẩn chất lượng & Bảo hành:** ISO 13485:2016, ISO 9001:2015, CE Marking, FDA Standard; bảo hành lớp váng phủ Nano SHMC chính hãng 24 tháng.');
  lines.push('- **Đội ngũ Chuyên gia Khúc xạ (Registered Opticians — The College of Opticians of Ontario, Canada):** Thao Nguyen, Ha Vu, Tan Dang, Tiep Truong (COO & NACOR).');
  lines.push('- **Trang chính sách pháp lý, bảo mật & miễn trừ y khoa:** https://rockylens.com/chinh-sach-bao-mat/');
  lines.push('- **Kênh YouTube chính thức:** https://www.youtube.com/@RockyLens');
  lines.push('- **Fanpage Facebook chính thức:** https://www.facebook.com/rockylensvietnam');
  lines.push('- **Ứng dụng Rocky (Android — Google Play):** https://play.google.com/store/apps/details?id=com.eggstech.rocky.app');
  lines.push('- **Ứng dụng Rocky (iOS — App Store):** https://apps.apple.com/vn/app/rocky/id6749456460');
  lines.push('');

  // 2. Core Static Pages
  lines.push('## 2. Tổng quan thương hiệu, công nghệ, Lab RX & chính sách');
  const staticIds = ['home-overview', 'home-partner', 'page-cong-nghe', 'page-rx-lab', 'page-doi-tac', 'page-ve-chung-toi', 'page-bao-mat', 'page-su-kien'];
  for (const id of staticIds) {
    const ch = chunks.find((c) => c.id === id);
    if (!ch) continue;
    lines.push(`### ${ch.title}`);
    lines.push(`URL: ${SITE_URL}${ch.url}`);
    lines.push('');
    lines.push(ch.text);
    lines.push('');
  }

  // 3. All 24 Products & Retail Pricing
  const productChunks = chunks.filter((c) => c.id.startsWith('product-'));
  lines.push(`## 3. Danh mục ${productChunks.length} dòng tròng kính Rocky Lens & Bảng giá niêm yết`);
  lines.push('');
  for (const p of productChunks) {
    lines.push(`### ${p.title}`);
    lines.push(`URL: ${SITE_URL}${p.url}`);
    lines.push('');
    lines.push(p.text);
    lines.push('');
  }

  // 4. All 12 End-User Articles (Full Markdown + FAQs)
  const mdFiles = walkMd(path.join(ROOT, 'content', 'articles'));
  const faqChunks = new Map(
    chunks
      .filter((c) => c.id.startsWith('article-faq-'))
      .map((c) => [c.id.replace('article-faq-', ''), c.text])
  );

  lines.push(`## 4. Cẩm nang Người Đeo Kính (${mdFiles.length} bài viết chuyên sâu chia theo 3 Content Pillar)`);
  lines.push('');
  for (const file of mdFiles) {
    const raw = fs.readFileSync(file, 'utf8');
    const { data, content } = matter(raw);
    const url = `${SITE_URL}/blog/${data.slug}/`;
    lines.push(`### ${data.title}`);
    lines.push(`- **URL:** ${url}`);
    lines.push(`- **Chuyên mục (Pillar):** ${data.categoryName || data.category}`);
    lines.push(`- **Cập nhật:** ${data.updatedAt || data.publishedAt}`);
    lines.push(`- **Tóm tắt:** ${data.description}`);
    lines.push('');
    lines.push(content.trim());
    lines.push('');
    const faqText = faqChunks.get(data.slug);
    if (faqText) {
      lines.push('#### Câu hỏi thường gặp (FAQ)');
      lines.push(faqText);
      lines.push('');
    }
    lines.push('---');
    lines.push('');
  }

  const output = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  fs.writeFileSync(OUT_FILE, output, 'utf8');
  const kb = (Buffer.byteLength(output, 'utf8') / 1024).toFixed(1);
  console.log(`[LLMS-FULL BUILD OK] Generated public/llms-full.txt (${kb} KB, ${productChunks.length} products, ${mdFiles.length} articles)`);
}

buildLlmsFull();
