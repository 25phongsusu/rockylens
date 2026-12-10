# Ponytail Quality & Engineering Audit Report — Rocky Lens (`C:\Users\phong\Desktop\Rocky`)

**What this repo does:**
Rocky Lens is a Next.js 16 (App Router, React 19, Tailwind CSS v4) 100% static export (`output: 'export'`) B2B/B2C brand and optical lens catalogue website for **Rocky Lens (Canada Opticians)** / **Công ty Cổ phần Clearly Vietnam**. It renders product specifications, dynamic variant pricing calculators (`ShopeeProductSelector`), optical technology/Lab RX pages, brand events, and 7 Markdown knowledge articles, deployed to DirectAdmin (`rockylens.com`) or GitHub Pages (`Rocky-Deploy`), now augmented with a server-side site-only RAG AI Chat widget.

**Load assumed:**
Low-to-moderate public marketing traffic (hundreds to low-thousands of daily page views on static HTML), plus concurrent public chat widget requests proxied through `server/chat-proxy.mjs` (Node) or `public/api/chat.php` (DirectAdmin PHP) to OpenRouter.

---

## Must Fix (All Resolved)

1. **Production canonical URL leaked staging GitHub Pages domain** (`src/config/site.ts:L42-46`)
   - **What this is:** Resolves `siteConfig.url` used for `<link rel="canonical">`, OpenGraph URLs, `robots.txt`, `sitemap.xml`, and JSON-LD `@id`s.
   - **Problem:** `process.env.NODE_ENV === 'production'` forced `https://25phongsusu.github.io/rockylens` even when building for root domain `https://rockylens.com`.
   - **Fix Applied:** Removed `NODE_ENV === 'production'` condition so GitHub Pages URL is used *only* when `NEXT_PUBLIC_BASE_PATH === '/rockylens'`, and `scripts/build_for_directadmin.py` explicitly sets `NEXT_PUBLIC_SITE_URL="https://rockylens.com"` and `NEXT_PUBLIC_BASE_PATH=""`.
   - **If skipped:** Search engines index and canonicalize `rockylens.com` pages to `github.io`.

2. **Article Markdown body rendered raw `**bold**`, `[links](/url)`, and orphan `<li>` tags** (`src/components/content/MarkdownContent.tsx:L7-130`)
   - **What this is:** Custom Markdown renderer for all 7 articles under `content/articles/`.
   - **Problem:** Paragraphs, list items, and headings did not parse inline `**bold**` or `[text](/url)` links, rendering literal `**...**` and `[...](/trong-kinh/...)` to visitors; consecutive `- ` / `1. ` lines rendered bare `<li>` without `<ul>`/`<ol>`; `# ` rendered a duplicate `<h1>` inside `<article>`.
   - **Fix Applied:** Replaced with a safe inline parser (`renderInline` using Next.js `<Link>` for internal paths and `rel="noopener noreferrer"` for `https://`), proper `<ul>`/`<ol>` grouping, `<blockquote>` support, and `# ` mapped to `<h2>`.
   - **If skipped:** Broken internal SEO links and visible raw Markdown syntax on every blog post.

3. **Broken internal links & unvalidated catalog script check** (`content/articles/**/*.md`, `scripts/check_site.mjs`)
   - **What this is:** Pre-build asset and slug verification script + article product links.
   - **Problem:** `check_site.mjs` searched `ProductCatalogView.tsx` (which no longer defines `NEED_CATALOG`/`TECH_CATALOG` after refactor to `catalog-config.ts`) and never checked article links. Two articles linked to non-existent product slugs (`/trong-kinh/rocky-myopia-control-dims-kids/` and `/trong-kinh/rocky-freeform-office-reading/`).
   - **Fix Applied:** Fixed both article links to valid slugs (`/trong-kinh/rocky-myocontrol-dims-kids/` and `/trong-kinh/rocky-freeform-progressive-hd/`), updated `check_site.mjs` to read `catalog-config.ts`, and added full internal link validation across articles and `home_content.json`.
   - **If skipped:** Visitors hit 404 pages from blog CTAs and `npm run check` gives false confidence.

4. **Nested `<main>` landmark & unsafe video iframe URL handling** (`src/app/su-kien/page.tsx:L83`, `src/components/products/LazyVideoPlayer.tsx:L14-28`)
   - **What this is:** Events page wrapper and lazy-loaded YouTube/Google Drive iframe facade.
   - **Problem:** `su-kien/page.tsx` rendered `<main>` inside `layout.tsx`'s `<main>`, violating HTML landmark rules; `getEmbedVideoUrl` returned arbitrary strings without checking `https:` protocol.
   - **Fix Applied:** Changed inner `<main>` to `<section>` and added `https:` URL parsing + null guard in `LazyVideoPlayer.tsx`.
   - **If skipped:** Accessibility screen-reader landmarks break and malformed video URLs could render unsafe iframes.

5. **Secret protection & server-side RAG proxy with deterministic fallback** (`.gitignore`, `server/chat-proxy.mjs`, `public/api/chat.php`, `public/.htaccess`)
   - **What this is:** New AI RAG Chat backend and DirectAdmin/Apache security rules.
   - **Problem:** Putting `OPENROUTER_API_KEY` in client JS of a static export exposes the secret key to any visitor.
   - **Fix Applied:** Placed API key exclusively in gitignored `.env.local` (Node proxy) / `config.local.php` (DirectAdmin PHP, blocked via `<FilesMatch>` in `.htaccess`), excluded secrets from `rockylens_directadmin.zip`, added per-IP rate limiting + input length validation, and enforced exact `"hệ thống đang bận, vui lòng thử lại sau"` fallback on empty/failed OpenRouter responses.

---

## Should Fix (All Resolved)

6. **Duplicate `ShopeeProductSelector` client state across client navigation** (`src/app/trong-kinh/[slug]/page.tsx:L236`, `src/components/products/ShopeeProductSelector.tsx`)
   - **Problem:** Missing `key={product.slug}` meant React could preserve previous variant `selected` state if navigating directly between product pages; buttons lacked `aria-pressed`.
   - **Fix Applied:** Added `key={product.slug}` and `aria-pressed={isSelected}`.

7. **Hardcoded contact strings, company legal name & working hours mismatch** (`Header.tsx`, `Footer.tsx`, `rx-lab/page.tsx`, `ShopeeProductSelector.tsx`, `site.ts`)
   - **Problem:** Hotline `0933102653`, Zalo URLs, MST `0316499823`, and `"Clearly Vietnam Co., LTD"` were duplicated across files instead of reading `siteConfig`; `siteConfig.addresses` rendered `"TP. Hồ Chí Minh & Hà Nội, TP. Hồ Chí Minh"` on `/lien-he/`.
   - **Fix Applied:** Centralized all references to `siteConfig`, split `siteConfig.addresses` cleanly into TP.HCM and Hà Nội centers, and aligned working hours (`08:00 - 17:30`, Thứ 2 - Thứ 7).

8. **Keyboard accessibility on certificate gallery & lightbox** (`src/components/home/WhyRockySection.tsx:L116-195`)
   - **Problem:** Clickable certificate thumbnails used `<div>` (not keyboard focusable) and modal lacked `role="dialog" aria-modal="true"`.
   - **Fix Applied:** Converted cards to `<button type="button">` with `aria-label` and added dialog ARIA attributes.

9. **Duplicate CTA button & missing FAQ schema on Partner page** (`src/app/danh-cho-doi-tac/page.tsx`)
   - **Problem:** Hero had two buttons both linking to `siteConfig.zalo.url`; FAQ section rendered custom cards instead of `<FaqAccordion>`, missing `FAQPage` JSON-LD.
   - **Fix Applied:** Switched primary hero CTA to `tel:` hotline and reused `<FaqAccordion items={partnerFaqs} variant="card" />`.

10. **JSON-LD Product price fabrication & broken Article publisher logo** (`src/lib/seo/structured-data.ts`)
    - **Problem:** `productSchema` fell back to `product.price || 300000` instead of actual pricing matrix ranges; `articleSchema` referenced a non-existent `/images/brands/partner-Artboard 1.png`.
    - **Fix Applied:** Added `getProductPriceRange(slug)` in `pricing-matrix.ts` emitting `AggregateOffer` when variants differ (no fabricated `300000`), and fixed `articleSchema` logo to `/assets/logo_rocky_transparent.png`.

11. **Duplicate/hardcoded blog card dates & unused `'use client'`** (`BlogSection.tsx`, `ContactCTA.tsx`, `BrandPhilosophy.tsx`, `ProductCard.tsx`)
    - **Fix Applied:** Wired `BlogSection` to `getAllArticles()` for real `publishedAt`/`readTime`; removed unnecessary `'use client'` on `ContactCTA`; removed below-the-fold `priority` on `BrandPhilosophy`; cleaned unused icon imports across `su-kien`, `blog`, `blog/[slug]`, `lien-he`, `danh-cho-doi-tac`, and `ProductCard`.

---

## Nice to Have (Resolved)

12. **Tailwind container class conflict & heading hierarchy skips** (`lien-he/page.tsx`, `blog/[slug]/page.tsx`, `trong-kinh/[slug]/page.tsx`, `ProductSpecifications.tsx`)
    - **Fix Applied:** Removed conflicting `max-w-7xl` + `max-w-3xl` on `lien-he` hero; normalized `h1 -> h2 -> h3` hierarchy across subpages.

---

**Verdict:** Healthy and verified for static production build (`rockylens.com`) and server-proxied RAG AI chat.
**Lean:** Reused existing `FaqAccordion`, `siteConfig`, and `pricing-matrix.ts` (`getProductPriceRange`); deleted dead duplicate FAQ markup and unused imports; zero new npm dependencies added for RAG or chat UI.
**Not checked:** Live Apache/DirectAdmin PHP execution (`php` CLI runtime status verified separately in final check) and live third-party Google Search Console / PSI telemetry (offline workspace).
