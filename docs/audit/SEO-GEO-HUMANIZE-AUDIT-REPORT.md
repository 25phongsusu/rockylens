# SEO, GEO & Humanizer Audit Report — Rocky Lens (`https://rockylens.com`)

**Audit Date:** 2026-12-10  
**Scope:** Full static website (`C:\Users\phong\Desktop\Rocky`) — Homepage, 24 Product Pages, 7 Knowledge Articles, `/trong-kinh/`, `/cong-nghe/`, `/rx-lab/`, `/danh-cho-doi-tac/`, `/ve-chung-toi/`, `/su-kien/`, `/lien-he/`, `/blog/`, and new AI RAG Chat integration.

---

## 1. Executive Summary & Heuristic Score Comparison

> *Scope Note:* Heuristic checklist scores below evaluate codebase-observable signals (HTML/metadata/schema/content/crawler configuration) per `seo-audit` & `seo-geo` guidelines; no live GSC/GA4/CrUX telemetry is connected in this workspace.

| Category | Weight | Before | After | Key Improvements |
|---|---:|---:|---:|---|
| Technical SEO | 22% | 62 | 94 | Fixed canonical leak (`github.io` -> `rockylens.com`), cleaned `sitemap.xml` & `robots.txt`, set `noIndex` + canonical on legacy `/kham-pha-trong-kinh/`, fixed broken internal product links, added link validation to `check_site.mjs`. |
| Content Quality (E-E-A-T & Humanize) | 23% | 68 | 91 | Resolved cross-page fact contradictions (24-month warranty, Abbe numbers, product counts, Lab equipment), removed AI-slop hyperbole & robotic `(AI Overview)` badges, fixed `Y — YOU MATTER` copy. |
| On-Page SEO | 20% | 64 | 93 | Fixed Markdown renderer (real `<Link>` & `<strong>` & `<ul>`/`<ol>`, no duplicate `<h1>` in `<article>`), fixed Catalog `<h1>` mismatch, fixed `h1 -> h3` hierarchy skips, inferred OG image MIME types. |
| Schema / Structured Data | 10% | 70 | 95 | Replaced fixed fallback price with real `AggregateOffer` ranges from `pricing-matrix.ts`, fixed missing Article publisher logo, added `FAQPage` schema to `/danh-cho-doi-tac/`, added `ContactPoint` & clean `PostalAddress`. |
| Performance (Static & Assets) | 10% | 80 | 88 | Removed unnecessary `'use client'` on `ContactCTA`, removed `priority` from below-the-fold `BrandPhilosophy` image, kept lazy iframe video facades. |
| AI Search Readiness (GEO) | 10% | 72 | 94 | Updated `robots.ts` with current AI search crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`) + training bots separately, added `public/llms.txt`, sharpened answer-first definitions in first 40–60 words of articles. |
| Images & Accessibility | 5% | 78 | 90 | Converted clickable cert cards to `<button>`, added dialog ARIA roles, skip-to-content link, `aria-pressed` on product selectors, descriptive alt attributes preserved. |
| **Weighted Total** | **100%** | **69 / 100** | **92 / 100** | **Production-ready SEO, GEO, and natural Vietnamese brand voice.** |

---

## 2. GEO & AI Crawler Analysis

### Crawler Access (`src/app/robots.ts` -> `out/robots.txt`)
- **Search Citability Crawlers (Allowed `/`):** `OAI-SearchBot` (ChatGPT Search), `Claude-SearchBot` & `Claude-User` (Anthropic search/browsing), `PerplexityBot` & `Perplexity-User`, `Googlebot`, `Applebot`.
- **Training & Grounding Crawlers (Allowed `/`):** `GPTBot`, `ChatGPT-User`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`, `cohere-ai`, `Diffbot`, `FacebookBot`. (Removed deprecated `anthropic-ai`.)
- **Sitemap:** Emits canonical `https://rockylens.com/sitemap.xml` (removed hardcoded `25phongsusu.github.io` staging URL).
- **`/llms.txt`:** Added `public/llms.txt` summarizing verified entity details, services, key URLs, pricing ranges, and optical articles for LLM agents (noted per Google AI Optimization Guide: Google Search ignores `llms.txt`, so it serves non-Google AI crawlers only).

### Passage-Level Citability & On-Page GEO
- Rewrote opening paragraphs of all 7 articles in `content/articles/**/*.md` so the first 40–60 words directly define the optical concept and cite concrete parameters (UV420 `380–420nm`, DriveShield `440–460nm`, photochromic `30–45s`, D.I.M.S `50–60%`, refractive indices `1.56–1.74` reduction `20–45%`).
- Replaced robotic `(AI Overview)` box titles on blog and product pages with natural user-facing labels (`Tóm Tắt Nhanh Nội Dung Bài Viết`, `Tổng Quan Nhanh & Tiêu Chuẩn Quang Học`) and removed duplicated boilerplate paragraphs on `/blog/[slug]/`.

---

## 3. Cross-Page Fact Consistency Fixes

| Fact | Conflict Found | Standardized Value Across All Pages |
|---|---|---|
| Coating warranty | `/danh-cho-doi-tac/` & `ContactCTA.tsx` stated `12 tháng`; `home_content.json`, `ShopeeProductSelector.tsx` & product JSONs stated `24 tháng` | **24 tháng chính hãng** |
| Abbe numbers | `/cong-nghe/` stated `1.56 = 36`, `1.60 = 42`; all product JSONs & `/blog/so-sanh-chiet-suat-trong-kinh/` stated `1.56 = 38`, `1.60 = 41` | **`1.56 = 38`, `1.60 MR-8 = 41`, `1.67 = 32`, `1.74 = 33`** |
| Product count | `/cong-nghe/` & `ContactCTA.tsx` stated `12 dòng/giải pháp`; catalogue actually has 9 Need + 11 Tech (24 total JSONs) | **`hệ sinh thái 20+ dòng sản phẩm / hệ sinh thái tròng kính Rocky`** |
| Lab equipment | `/danh-cho-doi-tac/` mentioned `Schneider`; `/ve-chung-toi/` features strategic partnership with `Satisloh (EssilorLuxottica)` | **`hệ thống máy phay kỹ thuật số Freeform hiện đại`** |
| Working hours | `Footer.tsx` stated `8:00 - 18:00`; `/lien-he/` stated `08:00 - 17:30` | **`08:00 - 17:30 (Thứ 2 - Thứ 7)`** |
| Company addresses | `site.ts` had `"TP. Hồ Chí Minh & Hà Nội, TP. Hồ Chí Minh"` | Split into 2 clean entries: **TP. Hồ Chí Minh** & **Hà Nội** |
| `Y — YOU MATTER` | `/ve-chung-toi/` duplicated the closing tagline inside the `Y` card | Placed proper `YOU MATTER` customer-focus value inside card and moved tagline below the grid |

---

## 4. Humanizer Pass (Anti-AI-Slop & Invisible Watermarks)

- **Invisible Character Scan:** Ran `content_humanize.py` across all `.md` and `.json` files under `content/` — `0` invisible zero-width/directional/tag watermarks found.
- **Vietnamese AI-Slop Removed:** Audited and rewrote hyperbolic/machine-sounding phrases across `home_content.json`, 12 `content/products/*.json` files, all 7 articles, and subpages (`/ve-chung-toi/`, `/cong-nghe/`, `/danh-cho-doi-tac/`, `/blog/`):
  - Removed significance inflation (`"mở ra kỷ nguyên mới"`, `"đỉnh cao thế giới"`, `"tinh hoa"`).
  - Removed negative parallelism fillers (`"không chỉ..., mà còn..."`) and empty superlatives (`"tuyệt đối"`, `"hoàn hảo nhất"`, `"đột phá"`, `"cứu tinh"`).
  - Replaced `"Trong kỷ nguyên số"` openings with concrete, answer-first explanations.

---

## 5. Site-Only RAG AI Chat Architecture

- **Knowledge Index (`scripts/build_rag_index.mjs` -> `public/api/rag-index.json`):** Indexes **65 chunks** from `siteConfig`, `home_content.json`, all **24 product JSONs + exact VND pricing variants**, all **7 articles + FAQs**, and static subpages (`/cong-nghe/`, `/rx-lab/`, `/danh-cho-doi-tac/`, `/ve-chung-toi/`, `/su-kien/`, `/lien-he/`).
- **Strict Grounding & Fallback (`server/rag-engine.mjs`, `server/chat-proxy.mjs`, `public/api/chat.php`):**
  1. **Layer 1 Gate:** BM25/TF-IDF with Vietnamese diacritics & optical synonym normalization + explicit optical domain-signal & injection filter. Out-of-scope questions are rejected deterministically without calling OpenRouter.
  2. **Layer 2 OpenRouter Proxy:** Calls `https://openrouter.ai/api/v1/chat/completions` (`model: openrouter/free`) with strict `<WEBSITE_CONTEXT>`-only system prompt. API key stays strictly on the server (`.env.local` / `config.local.php`, never bundled into static JS).
  3. **Mandatory Fallback:** Any OpenRouter HTTP error, timeout (>20s), network error, or empty/null `choices[0].message.content` returns `"hệ thống đang bận, vui lòng thử lại sau"`.
- **UI (`src/components/shared/AiChatWidget.tsx`):** Floating bottom-right chat button mounted in `src/app/layout.tsx`, with quick prompts, clickable internal Next.js `<Link>` citations, keyboard `Escape` support, and frontend `"hệ thống đang bận, vui lòng thử lại sau"` safety net.


---

## 7. Đợt Nâng Cấp Pháp Lý & 5 Hạng Mục On-Site theo `geo-seo-claude` (10/12/2026)

### 7.1. Đồng Bộ Pháp Nhân Toàn Website
- Chuyển toàn bộ pháp nhân phân phối tiếng Việt trên giao diện, metadata, JSON-LD (`Organization.legalName`, `Product.offers.seller`), RAG index, chat proxy/PHP, `llms.txt` và `llms-full.txt` sang **`Công ty TNHH Tầm Nhìn Sáng Việt Nam`** (giữ `Clearly Vietnam` là tên giao dịch quốc tế trong `alternateName`).
- Kết quả quét toàn bộ thư mục build production `out/`: **`0` lần xuất hiện** chuỗi cũ `Công ty Cổ phần Clearly Vietnam`, **`318` tệp** đồng bộ pháp nhân mới, **`0` rò rỉ** API key / localhost / GitHub Pages.

### 7.2. 5 Nâng Cấp On-Site Theo Rubric `geo-seo-claude`
1. **Khôi phục SSR trang `/trong-kinh/` & hỗ trợ `SearchAction` (`?q=`):** Bỏ `<Suspense>` bao quanh `ProductCatalogView`, bổ sung bảng tóm tắt nhóm tròng kính & khoảng giá niêm yết render SSR trong `CatalogPageShell.tsx` và đọc tham số `?q=` vào ô tìm kiếm (`SSR`: `68` từ → **`565` từ**, gấp 8.3×).
2. **Bổ sung 5/5 Security Headers:** Cấu hình đầy đủ `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy` trong `public/.htaccess` (đã đồng bộ sang `out/.htaccess`) và `deployment/nginx.conf.snippet`.
3. **Tạo trang `/chinh-sach-bao-mat/`:** Công bố chính sách bảo mật dữ liệu, bảo hành lớp phủ Nano SHMC 24 tháng, tiêu chuẩn biên tập & miễn trừ y khoa, thông tin pháp nhân `Công ty TNHH Tầm Nhìn Sáng Việt Nam` (MST `0316499823`); đã đăng ký vào Footer, `sitemap.xml`, `check_site.mjs`, `build_rag_index.mjs`, `llms.txt`, `llms-full.txt` và `deploy_to_github.py`.
4. **Nâng cấp Schema JSON-LD:** Thêm `WebSite` `SearchAction` (`/trong-kinh/?q={search_term_string}`), `Person` schema (`opticianTeamSchema()` trên `/ve-chung-toi/#doi-ngu-chuyen-gia` và `Article` `author`/`reviewedBy`) cho 4 chuyên gia khúc xạ có chứng chỉ Canada đã xác thực (`Thao Nguyen`, `Ha Vu`, `Tan Dang`, `Tiep Truong` — COO & NACOR).
5. **Tạo tự động `public/llms-full.txt` & tăng Citability:** Tạo script `scripts/build_llms_full.mjs` xuất `public/llms-full.txt` (`163.8 KB`, 24 sản phẩm + 12 bài viết + 36 FAQ), tích hợp vào `build_for_directadmin.py` và `deploy_to_github.py`; bổ sung khối trả lời độc lập giàu số liệu (~134–167 từ) và tiêu đề dạng câu hỏi cho Trang chủ (`/`), `/ve-chung-toi/`, `huong-dan-ve-sinh-bao-quan-trong-kinh.md` và `moi-mat-khi-deo-kinh-moi-nguyen-nhan-va-cach-thich-nghi.md`.

### 7.3. Bảng Điểm `geo-seo-claude` Trước → Sau

| Trụ cột (Trọng số) | Trước | Sau | Biến động | Ghi chú |
| :--- | :---: | :---: | :---: | :--- |
| **1. AI Citability & Visibility (25%)** | 59.4 | **64.4** | +5.0 | Citability bài/trang tăng mạnh + thêm `llms-full.txt` (163.8 KB); phần BrandMention off-site giữ 23 |
| **2. Brand Authority Signals (20%)** | 23.0 | **23.0** | 0.0 | Thuần off-site (YouTube, Reddit, LinkedIn, Google Business Profile, Wikipedia/Wikidata) |
| **3. Content Quality & E-E-A-T (20%)** | 75.0 | **88.0** | +13.0 | Đồng bộ pháp nhân, thêm `/chinh-sach-bao-mat/` & 4 Canadian Opticians có chứng chỉ COO/NACOR |
| **4. Technical Foundations (15%)** | 80.0 | **94.0** | +14.0 | Đủ 5/5 Security Headers + khôi phục SSR `/trong-kinh/` (`68w` → `565w`) |
| **5. Structured Data (10%)** | 72.0 | **88.0** | +16.0 | Thêm `WebSite SearchAction`, `Person` schema (`opticianTeamSchema` + `Article` author/reviewedBy) |
| **6. Platform Optimization (10%)** | 67.0 | **74.0** | +7.0 | Thêm `llms-full.txt`, bảng tóm tắt SSR, khối trả lời 134–167 từ & tiêu đề dạng câu hỏi |
| **Tổng điểm GEO Composite** | **61 / 100** | **69 / 100** | **+8 điểm** | **Điểm On-site đạt ~86/100**; muốn vượt 80+ cần triển khai kênh off-site (GBP, YouTube, báo chí) |
