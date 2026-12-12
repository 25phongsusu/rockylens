import React from 'react';
import Link from 'next/link';
import { footerNavigation } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { assetUrl } from '@/lib/utils';

export default function Footer() {
  return (
    <footer className="bg-[var(--b2b-end)] text-slate-300 font-medium py-16 px-6 text-base border-t border-[var(--b2b-middle)]/30">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <img
              src={assetUrl('/assets/logo_rocky_white.webp')}
              alt={siteConfig.name}
              loading="lazy"
              decoding="async"
              className="h-10 w-auto object-contain"
            />
            <p className="text-slate-400 font-medium text-base leading-relaxed">
              Thương hiệu tròng kính quang học Canada, phân phối độc quyền tại Việt Nam bởi {siteConfig.legalName}.
            </p>
            <div className="text-base text-slate-400 font-medium">
              Giấy phép kinh doanh số: {siteConfig.taxId} do Sở Kế hoạch và Đầu tư TP.HCM cấp.
            </div>
            <div data-seo-geo="geo-sameas" className="pt-2 space-y-2.5 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                {siteConfig.social.facebook && (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {siteConfig.social.youtube && (
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
                  >
                    YouTube
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={siteConfig.apps.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/15 text-slate-200 hover:text-white font-semibold transition-colors"
                >
                  Google Play
                </a>
                <a
                  href={siteConfig.apps.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/15 text-slate-200 hover:text-white font-semibold transition-colors"
                >
                  App Store
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Solutions (wired to footerNavigation + catalog filters) */}
          <div className="space-y-3">
            <span className="text-white font-bold text-lg block">Danh Mục Tròng Kính</span>
            <ul className="space-y-2 text-base">
              {footerNavigation.products.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="text-slate-400 font-medium hover:text-white transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Knowledge & Technology */}
          <div className="space-y-3">
            <span className="text-white font-bold text-lg block">Kiến Thức &amp; Công Nghệ</span>
            <ul className="space-y-2 text-base">
              {footerNavigation.knowledge.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className="text-slate-400 font-medium hover:text-white transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/rx-lab/" className="text-slate-400 font-medium hover:text-white transition-colors">
                  Gia công Lab RX kỹ thuật số
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Distribution & Contact */}
          <div className="space-y-3">
            <span className="text-white font-bold text-lg block">Thông Tin Liên Hệ</span>
            <div className="space-y-2 text-base text-slate-400 font-medium">
              <p>
                <strong>SĐT Miền Nam:</strong>{' '}
                <a href={`tel:${siteConfig.phones.south}`} className="text-slate-300 hover:text-white transition-colors">
                  {siteConfig.phones.southDisplay}
                </a>
              </p>
              <p>
                <strong>SĐT Miền Bắc:</strong>{' '}
                <a href={`tel:${siteConfig.phones.north}`} className="text-slate-300 hover:text-white transition-colors">
                  {siteConfig.phones.northDisplay}
                </a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${siteConfig.emails.contact}`} className="text-slate-300 hover:text-white transition-colors">
                  {siteConfig.emails.contact}
                </a>
              </p>
              <div className="pt-1 space-y-1.5 text-sm leading-relaxed">
                {siteConfig.addresses.map((addr, idx) => (
                  <p key={addr.city}>
                    <strong className="text-slate-300">Địa chỉ {idx + 1}:</strong>{' '}
                    {addr.street}, {addr.city}
                  </p>
                ))}
              </div>
              <p className="text-sm text-slate-400 font-medium pt-1">
                Giờ làm việc: 08:00 - 17:30 (Thứ 2 - Thứ 7)
              </p>
            </div>
          </div>

        </div>

        <div data-seo-geo="geo-footer-entity" className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-base text-slate-400 font-medium">
          <div>
            &copy; 2026 {siteConfig.name} &mdash; {siteConfig.legalName}. Bảo lưu mọi quyền.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/ve-chung-toi/" className="text-slate-400 font-medium hover:text-white transition-colors">
              Về chúng tôi
            </Link>
            <Link href="/cong-nghe/" className="text-slate-400 font-medium hover:text-white transition-colors">
              Tiêu chuẩn kỹ thuật
            </Link>
            <Link href="/danh-cho-doi-tac/" className="text-slate-400 font-medium hover:text-white transition-colors">
              Chính sách đối tác
            </Link>
            <Link href="/chinh-sach-bao-mat/" className="text-slate-400 font-medium hover:text-white transition-colors">
              Bảo mật &amp; Bảo hành
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
