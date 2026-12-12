import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, FileCheck, Award, Phone, Mail } from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import { constructMetadata } from '@/lib/seo/metadata';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = constructMetadata({
  title: 'Chính Sách Bảo Mật, Bảo Hành & Biên Tập',
  description:
    'Thông tin pháp nhân Công ty TNHH Tầm Nhìn Sáng Việt Nam, chính sách bảo mật dữ liệu, bảo hành lớp phủ 12 tháng và tiêu chuẩn nội dung quang học.',
  path: '/chinh-sach-bao-mat/',
  keywords: [
    'chính sách bảo mật rocky lens',
    'bảo hành tròng kính rocky 12 tháng',
    'Công ty TNHH Tầm Nhìn Sáng Việt Nam',
    'tiêu chuẩn biên tập quang học',
  ],
});

export default function PrivacyAndTrustPage() {
  return (
    <div className="bg-[var(--site-bg-start)] min-h-screen">
      <Breadcrumbs items={[{ label: 'Chính sách bảo mật & Bảo hành', href: '/chinh-sach-bao-mat/' }]} />

      <section className="b2b-gradient text-white py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-wider text-cyan-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Minh Bạch Pháp Nhân &amp; Quyền Riêng Tư</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Chính Sách Bảo Mật, Bảo Hành &amp; Tiêu Chuẩn Biên Tập
          </h1>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            Website rockylens.com do <strong>{siteConfig.legalName}</strong> (tên giao dịch quốc tế: Clearly Vietnam, MST: {siteConfig.taxId}) vận hành chính thức tại Việt Nam nhằm cung cấp thông tin minh bạch về sản phẩm tròng kính Rocky Canada Opticians và hướng dẫn chăm sóc thị lực.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[var(--color-border)]/70 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#12586D]">
            <Lock className="w-5 h-5" />
            <h2 className="text-xl font-black text-heading">1. Chính Sách Bảo Mật Thông Tin Người Dùng</h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Website Rocky Lens hoạt động dưới dạng trang thông tin tĩnh (SSG) không yêu cầu đăng ký tài khoản, không lưu trữ thông tin thẻ thanh toán và toàn bộ kết nối được mã hóa qua giao thức HTTPS.
          </p>
          <ul className="list-disc ml-5 space-y-2 text-sm text-slate-700 leading-relaxed">
            <li><strong>Trợ lý AI Chat trên website:</strong> Câu hỏi của bạn chỉ được sử dụng trong phiên làm việc để tra cứu dữ liệu công khai trên website Rocky Lens và trả lời trực tiếp; vui lòng không nhập số CMND/CCCD, hồ sơ bệnh án riêng tư hoặc thông tin tài khoản ngân hàng vào khung chat.</li>
            <li><strong>Liên hệ qua Hotline / Zalo / Email:</strong> Khi bạn chủ động gọi điện tới Miền Nam ({siteConfig.phones.southDisplay}), Miền Bắc ({siteConfig.phones.northDisplay}) hoặc gửi email về {siteConfig.emails.contact}, thông tin liên hệ chỉ được sử dụng để tư vấn đại lý gần nhất, hỗ trợ bảo hành hoặc xử lý đơn Lab RX cho cửa hàng đối tác.</li>
            <li><strong>Cam kết không chia sẻ dữ liệu:</strong> {siteConfig.legalName} không bán, cho thuê hoặc chia sẻ thông tin liên hệ của khách hàng cho bên thứ ba vì mục đích thương mại.</li>
          </ul>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[var(--color-border)]/70 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#12586D]">
            <Award className="w-5 h-5" />
            <h2 className="text-xl font-black text-heading">2. Chính Sách Bảo Hành Lớp Váng Phủ 24 Tháng</h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Toàn bộ các dòng tròng kính Rocky Lens có lớp phủ đa tầng Nano SHMC phân phối qua hệ thống đại lý ủy quyền của {siteConfig.legalName} được áp dụng chế độ <strong>bảo hành lớp váng phủ 12 tháng</strong> (lỗi bong tróc, rạn váng do nhà sản xuất).
          </p>
          <ul className="list-disc ml-5 space-y-2 text-sm text-slate-700 leading-relaxed">
            <li><strong>Điều kiện áp dụng:</strong> Tròng kính còn thẻ/hóa đơn mua hàng từ đại lý chính hãng Rocky Lens tại Việt Nam và có ký hiệu nhận diện khắc laser trên tròng (với các dòng có khắc laser).</li>
            <li><strong>Trường hợp không thuộc phạm vi bảo hành:</strong> Trầy xước cơ học do va đập, lau khô bằng vải thô/khăn giấy hoặc hư hỏng lớp phủ do tiếp xúc nhiệt độ trên 60°C (cốp xe, táp-lô ô tô phơi nắng, phòng xông hơi) và hóa chất tẩy rửa mạnh.</li>
            <li><strong>Tiêu chuẩn chất lượng sản phẩm:</strong> Phôi tròng và quy trình kiểm định tuân thủ ISO 13485:2016, ISO 9001:2015, CE Marking và FDA Standard.</li>
          </ul>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[var(--color-border)]/70 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#12586D]">
            <FileCheck className="w-5 h-5" />
            <h2 className="text-xl font-black text-heading">3. Tiêu Chuẩn Biên Tập &amp; Miễn Trừ Y Khoa</h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Các bài viết trong chuyên mục <Link href="/blog/" className="text-[var(--color-primary)] font-semibold underline">Cẩm nang người đeo kính</Link> được biên soạn và rà soát đối chiếu thông số quang học (chiết suất 1.56–1.74, chỉ số Abbe, dải bước sóng UV420/440–460nm, cơ chế D.I.M.S và Freeform) bởi đội ngũ chuyên viên khúc xạ và các Optician được cấp chứng chỉ tại Canada (<Link href="/ve-chung-toi/#doi-ngu-chuyen-gia" className="text-[var(--color-primary)] font-semibold underline">xem hồ sơ đội ngũ</Link>).
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">
            <strong>Lưu ý y khoa:</strong> Nội dung trên website mang tính giáo dục thị lực và hỗ trợ chọn sản phẩm, <em>không thay thế chẩn đoán hoặc chỉ định điều trị của bác sĩ nhãn khoa</em>. Khi mắt có dấu hiệu đau nhức kéo dài, nhìn đôi, chớp sáng hoặc tăng độ bất thường ở trẻ em, bạn nên thăm khám trực tiếp tại bệnh viện mắt hoặc phòng khám khúc xạ uy tín.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[var(--color-border)]/70 shadow-xs space-y-3">
          <h2 className="text-lg font-black text-heading">4. Thông Tin Đơn Vị Vận Hành</h2>
          <div className="text-sm text-slate-700 space-y-1.5">
            <p><strong>Đơn vị phân phối:</strong> {siteConfig.legalName} (Clearly Vietnam)</p>
            <p><strong>Mã số doanh nghiệp:</strong> {siteConfig.taxId} (Sở Kế hoạch và Đầu tư TP.HCM cấp)</p>
            <p><strong>Khu vực tổng kho &amp; văn phòng:</strong> TP. Hồ Chí Minh, Hà Nội và TP. Đà Nẵng (Giờ làm việc: Thứ 2 – Thứ 7, 08:00 – 17:30)</p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href={`tel:${siteConfig.phones.south}`} className="inline-flex items-center gap-1.5 font-bold text-[var(--color-primary)] hover:underline">
                <Phone className="w-4 h-4" />
                <span>Miền Nam: {siteConfig.phones.southDisplay}</span>
              </a>
              <a href={`tel:${siteConfig.phones.north}`} className="inline-flex items-center gap-1.5 font-bold text-[var(--color-primary)] hover:underline">
                <Phone className="w-4 h-4" />
                <span>Miền Bắc: {siteConfig.phones.northDisplay}</span>
              </a>
              <a href={`mailto:${siteConfig.emails.contact}`} className="inline-flex items-center gap-1.5 font-bold text-[var(--color-primary)] hover:underline">
                <Mail className="w-4 h-4" />
                <span>Email: {siteConfig.emails.contact}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
