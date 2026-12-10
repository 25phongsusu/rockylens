import React from 'react';
import Link from 'next/link';
import { getAllProducts } from '@/lib/content/load-products';
import ProductCatalogView from '@/features/products/ProductCatalogView';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { siteConfig } from '@/config/site';

interface CatalogPageShellProps {
  breadcrumbHref: string;
}

const QUICK_LENS_GUIDE = [
  {
    group: 'Chống ánh sáng xanh (BlueCut / Smart BlueControl)',
    indices: '1.56, 1.61 MR-8, 1.67, 1.74',
    priceRange: '560.000 ₫ – 3.680.000 ₫',
    bestFor: 'Dân văn phòng, lập trình viên, designer cần tròng trong suốt 99.8% không ám vàng',
    href: '/trong-kinh/rocky-156-bluecut-shmc/',
  },
  {
    group: 'Đổi màu quang học (Trendy / Smart / Chameleon / Edition)',
    indices: '1.56, 1.60 / 1.61 MR-8, 1.67',
    priceRange: '688.000 ₫ – 3.399.000 ₫',
    bestFor: 'Người hay di chuyển trong nhà – ngoài trời, đổi màu sau 30–45 giây bằng phủ xoay Spin-Coating',
    href: '/trong-kinh/rocky-trendy-photochromic-grey/',
  },
  {
    group: 'Lái xe ban đêm & Chống chói (DriveShield / Polarized HD)',
    indices: '1.50, 1.56, 1.60 / 1.61 MR-8, 1.67',
    priceRange: '1.000.000 ₫ – 1.696.000 ₫',
    bestFor: 'Tài xế gặp đèn pha LED ban đêm (lọc 440–460nm) hoặc chạy nắng ban ngày cần phân cực Polarized',
    href: '/trong-kinh/rocky-driveshield-night-vision/',
  },
  {
    group: 'Gọng khoan không viền & Chống va đập (MR-8 / Polycarbonate)',
    indices: '1.58, 1.60 / 1.61 MR-8',
    priceRange: '790.000 ₫ – 3.399.000 ₫',
    bestFor: 'Gọng khoan bắt ốc, gọng xẻ cước cần phôi Mitsui MR-8 (Abbe 41) dẻo dai hạn chế nứt chân ốc',
    href: '/trong-kinh/rocky-160-mr8-aspheric/',
  },
  {
    group: 'Đa tròng & Hai tròng lão thị (Freeform HD / Short Corridor / Invisible)',
    indices: '1.56, 1.60 / 1.61, 1.67',
    priceRange: '590.000 ₫ – 1.468.000 ₫',
    bestFor: 'Người sau tuổi 40 cần nhìn liền mạch Xa – Trung gian – Gần không cần tháo kính',
    href: '/trong-kinh/rocky-freeform-progressive-hd/',
  },
  {
    group: 'Kiểm soát cận thị trẻ em (MyoControl D.I.M.S / Myopia Control)',
    indices: '1.56, 1.59 Polycarbonate, 1.60 MR-8',
    priceRange: '960.000 ₫ – 1.680.000 ₫',
    bestFor: 'Học sinh 6–16 tuổi tăng độ nhanh, hỗ trợ làm chậm tiến triển cận thị 50–60%',
    href: '/trong-kinh/rocky-myocontrol-dims-kids/',
  },
];

export default function CatalogPageShell({ breadcrumbHref }: CatalogPageShellProps) {
  const products = getAllProducts();

  return (
    <div className="bg-[var(--site-bg-start)] min-h-screen">
      <Breadcrumbs items={[{ label: 'Sản phẩm tròng kính', href: breadcrumbHref }]} />

      <section className="py-10 sm:py-14 px-4 sm:px-6 relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto relative z-10 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur-md border border-[var(--color-border)] dark:border-white/15 text-primary dark:text-cyan-300 text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[var(--button-middle)]" />
            <span className="tracking-wide uppercase font-semibold">Giải Pháp Thị Lực Theo Đối Tượng &amp; Nhu Cầu</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-heading">
            Catalogue Tròng Kính Chính Hãng{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--button-start)] via-[var(--button-middle)] to-[var(--button-end)]">
              Rocky Lens
            </span>
          </h1>

          <p className="text-brand-muted text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Hệ sinh thái 24 dòng tròng kính quang học Rocky Canada Opticians đạt tiêu chuẩn ISO 13485:2016, phân phối chính hãng bởi {siteConfig.legalName}. Chọn lọc theo nhu cầu sử dụng hoặc tính năng — từ dân văn phòng, thiết kế đồ họa, tài xế lái xe ban đêm đến người lão thị và trẻ em cận thị.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-14">
        <ProductCatalogView initialProducts={products} />

        {/* Self-contained SSR Reference Table for End-Users & AI Search Crawlers */}
        <section className="rounded-3xl bg-white border border-[var(--color-border)]/70 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-xl sm:text-2xl font-black text-heading tracking-tight">
              Bảng Tóm Tắt Các Nhóm Tròng Kính Rocky Lens &amp; Khoảng Giá Niêm Yết
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Tròng kính Rocky Lens gồm 4 mức chiết suất phổ biến (1.56, 1.60/1.61 MR-8 với chỉ số Abbe 41, 1.67 và 1.74 siêu mỏng) kết hợp màng phủ đa tầng Nano SHMC đạt độ truyền quang 99.8%, góc trượt nước lá sen trên 115° và bảo hành bong tróc váng phủ 24 tháng chính hãng. Mức giá bán lẻ niêm yết bên dưới đã bao gồm công cắt mài tại hệ thống đại lý ủy quyền trên 34 tỉnh thành.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase text-[11px] sm:text-xs">
                <tr>
                  <th className="py-3 px-4">Nhóm Giải Pháp</th>
                  <th className="py-3 px-4">Chiết Suất</th>
                  <th className="py-3 px-4">Giá Tham Khảo / Cặp</th>
                  <th className="py-3 px-4">Nhu Cầu Phù Hợp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {QUICK_LENS_GUIDE.map((row) => (
                  <tr key={row.group} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-heading">
                      <Link href={row.href} className="hover:text-[var(--color-primary)] underline-offset-2 hover:underline">
                        {row.group}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[var(--color-primary)]">{row.indices}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">{row.priceRange}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
