import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  HelpCircle,
  Cpu,
  Layers,
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';
import FaqAccordion from '@/components/shared/FaqAccordion';
import RefractiveIndexSelector from '@/features/technologies/RefractiveIndexSelector';
import { constructMetadata } from '@/lib/seo/metadata';
import { FAQItem } from '@/lib/seo/structured-data';
import { assetUrl } from '@/lib/utils';

export const metadata: Metadata = constructMetadata({
  title: 'Công Nghệ Tròng Kính Rocky Lens — Dễ Hiểu & Thực Tiễn',
  description:
    'Tìm hiểu cách hoạt động và lợi ích thực tế của vật liệu quang học, thiết kế phi cầu Aspheric, lớp phủ đa tầng SHMC, màng trượt nước và công nghệ Freeform 4K.',
  path: '/cong-nghe/',
  keywords: [
    'công nghệ tròng kính Rocky Lens',
    'công nghệ tròng kính Freeform 4K',
    'lớp phủ SHMC',
    'thiết kế phi cầu Aspheric',
    'công cụ chọn chiết suất tròng kính',
  ],
});

interface TechCardItem {
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  howItWorks: string;
  benefit: string;
  productLabel: string;
  productHref: string;
}

const heroMetrics = [
  {
    value: '99.8%*',
    label: 'Độ truyền quang tham khảo',
    note: 'Tùy cấu hình lớp phủ & bước sóng đo',
  },
  {
    value: '>115°*',
    label: 'Góc trượt nước bề mặt',
    note: 'Nước đọng tròn và dễ trôi khi đi mưa',
  },
  {
    value: 'Abbe 41',
    label: 'Chỉ số tán sắc phôi MR-8',
    note: 'Hỗ trợ hình ảnh rõ nét, ít viền màu',
  },
  {
    value: '< 0.01D*',
    label: 'Độ chính xác gia công Lab',
    note: 'Hệ thống phay kỹ thuật số Freeform 4K',
  },
];

const coreTechnologies: TechCardItem[] = [
  {
    number: '01',
    badge: 'Thiết Kế Hình Học',
    title: 'Thiết Kế Phi Cầu Aspheric',
    subtitle: 'Aspheric Lens Geometry',
    image: '/images/technologies/tech_aspheric_design.webp',
    imageAlt: 'So sánh thiết kế tròng cầu thông thường và phi cầu Aspheric',
    howItWorks:
      'Bề mặt tròng được làm phẳng dần về phía rìa thay vì cong đều như tròng cầu truyền thống.',
    benefit:
      'Mở rộng vùng nhìn sắc nét, giảm méo hình ngoại vi và giúp dáng kính gọn, tự nhiên hơn.',
    productLabel: 'Rocky Aspheric 1.60 / 1.67 / 1.74',
    productHref: '/trong-kinh/rocky-160-mr8-aspheric/',
  },
  {
    number: '02',
    badge: 'Lớp Phủ Đa Tầng',
    title: 'Lớp Phủ Đa Tầng SHMC',
    subtitle: 'Super Hydrophobic Multi-Coating',
    image: '/images/technologies/tech_shmc_multilayer.webp',
    imageAlt: 'Cấu trúc lớp phủ đa tầng SHMC trên bề mặt tròng kính',
    howItWorks:
      'Nhiều lớp màng mỏng quang học giúp kiểm soát phản xạ ánh sáng trên cả hai mặt tròng.',
    benefit:
      'Giảm bóng phản chiếu gây chói, hỗ trợ hạn chế bám bẩn và giúp lau chùi hằng ngày dễ dàng hơn.',
    productLabel: 'Trang bị trên các dòng tròng Rocky',
    productHref: '/trong-kinh/',
  },
  {
    number: '03',
    badge: 'Bề Mặt Kỵ Nước',
    title: 'Màng Trượt Nước & Kháng Bẩn',
    subtitle: 'Super Hydrophobic Top Coat',
    image: '/images/technologies/tech_super_hydrophobic.webp',
    imageAlt: 'Hiệu ứng giọt nước tròn trượt trên bề mặt kỵ nước Super Hydrophobic',
    howItWorks:
      'Lớp phủ ngoài cùng tạo năng lượng bề mặt thấp, khiến nước và dầu khó bám loang trên mặt kính.',
    benefit:
      'Nước mưa gom giọt và dễ trôi hơn, giảm dấu vân tay và giữ tròng sáng trong suốt ngày dài.',
    productLabel: 'Tối ưu cho người hay di chuyển ngoài trời',
    productHref: '/trong-kinh/rocky-driveshield-night-vision/',
  },
  {
    number: '04',
    badge: 'Chống Tĩnh Điện & UV',
    title: 'Chống Tĩnh Điện EMI & Lọc BlueCut',
    subtitle: 'Anti-Static, UV420 & Blue-Violet Filter',
    image: '/images/technologies/tech_emi_coating.webp',
    imageAlt: 'Minh họa lớp phủ chống tĩnh điện và lọc UV420 BlueCut',
    howItWorks:
      'Tách biệt rõ tính năng chống tĩnh điện bề mặt (giảm hút bụi mịn) với phôi hấp thụ tia UV và lọc một phần ánh sáng xanh tím.',
    benefit:
      'Giữ bề mặt ít bám bụi, bảo vệ mắt khỏi tia UV ngoài trời và duy trì màu sắc tự nhiên.',
    productLabel: 'Rocky BlueCut UV420 & Văn phòng',
    productHref: '/trong-kinh/rocky-156-bluecut-shmc/',
  },
];

const refractiveIndexTable = [
  {
    index: '1.56 Tiêu Chuẩn',
    type: 'Vật liệu tiêu chuẩn',
    diopter: 'Dưới -2.50D',
    thickness: 'Cân đối chi phí',
    abbe: '38',
    frames: 'Gọng nguyên khung (nhựa hoặc kim loại)',
  },
  {
    index: '1.60 MR-8',
    type: 'Mitsui MR-8 (Japan)',
    diopter: '-2.50D đến -5.00D',
    thickness: 'Mỏng & dẻo dai hơn',
    abbe: '41',
    frames: 'Gọng khoan ốc, gọng cước & gọng thanh mảnh',
  },
  {
    index: '1.67 MR-7',
    type: 'Mitsui MR-7 (Japan)',
    diopter: '-5.00D đến -8.00D',
    thickness: 'Gọn rõ cho độ cao',
    abbe: '32',
    frames: 'Gọng titan, gọng nguyên khung vừa phải',
  },
  {
    index: '1.74 Ultra High',
    type: 'Ultra High Index',
    diopter: 'Trên -8.00D',
    thickness: 'Tối ưu độ mỏng mép',
    abbe: '33',
    frames: 'Gọng khung nhỏ vừa để tối ưu thẩm mỹ',
  },
];

const faqs: FAQItem[] = [
  {
    question: 'Tròng kính chiết suất cao có thực sự giúp kính mỏng hơn không?',
    answer:
      'Có. Với cùng một đơn độ và kích thước gọng, chiết suất càng cao thì ánh sáng bị bẻ cong mạnh hơn, giúp giảm độ dày mép kính (đối với độ cận) hoặc tâm kính (đối với độ viễn). Tuy nhiên, độ dày thực tế còn phụ thuộc vào kiểu gọng và khoảng cách đồng tử (PD).',
  },
  {
    question: 'Lớp phủ SHMC khác gì lớp phủ chống chói thông thường?',
    answer:
      'Ngoài khả năng giảm phản xạ ánh sáng như lớp phủ chống chói cơ bản, lớp phủ SHMC (Super Hydrophobic Multi-Coating) bổ sung tầng trượt nước, kháng dầu và hạn chế bám bụi mịn — giúp việc vệ sinh hằng ngày nhẹ nhàng hơn và giữ bề mặt kính trong lâu hơn.',
  },
  {
    question: 'Tròng kính BlueCut UV420 phù hợp với những đối tượng nào?',
    answer:
      'Phù hợp với người muốn lọc tia UV và một phần ánh sáng xanh tím năng lượng cao khi sử dụng thiết bị số hoặc di chuyển ngoài trời, đồng thời vẫn muốn giữ màu sắc hiển thị tự nhiên. Hiệu quả giảm mỏi mắt có thể khác nhau tùy từng người; nên kết hợp thói quen nghỉ mắt định kỳ (20-20-20).',
  },
  {
    question: 'Khi nào nên chọn tròng kính gia công Freeform?',
    answer:
      'Công nghệ Freeform phù hợp khi bạn cần độ chính xác cao ở mặt sau tròng kính, ví dụ: tròng đa tròng cho người 40+, độ loạn hoặc độ chênh lệch hai mắt cao, hoặc muốn cá nhân hóa vùng nhìn theo tư thế đeo và thông số gọng thực tế.',
  },
  {
    question: 'Làm sao phân biệt tròng kính chính hãng Rocky Lens?',
    answer:
      'Bạn nên cắt kính tại hệ thống đại lý chính thức của Rocky Lens (phân phối bởi Công ty TNHH Tầm Nhìn Sáng Việt Nam), kiểm tra bao bì niêm phong nguyên gốc, thẻ/phiếu bảo hành lớp phủ 12 tháng và dấu khắc laser chìm trên bề mặt tròng (tùy dòng sản phẩm).',
  },
];

export default function CongNghePage() {
  return (
    <div className="bg-[var(--site-bg-start)] min-h-screen">
      <Breadcrumbs items={[{ label: 'Công nghệ', href: '/cong-nghe/' }]} />

      {/* 1. HERO SECTION */}
      <section className="b2b-gradient text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-[var(--button-start)]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-72 h-72 bg-[var(--button-end)]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-[var(--button-start)] border border-white/20 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Công nghệ tròng kính Rocky Lens
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.14]">
              Nhìn rõ hơn. Trải nghiệm tốt hơn.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A5F3FC] via-[#67E8F9] to-[#E0F7FA]">
                Bảo vệ đôi mắt mỗi ngày.
              </span>
            </h1>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Khám phá sự kết hợp giữa vật liệu quang học chất lượng cao, lớp phủ đa tầng SHMC và công nghệ gia công Freeform kỹ thuật số — tạo nên những tròng kính đáp ứng đa dạng nhu cầu thị lực và lối sống hiện đại.
            </p>
          </div>

          {/* 4 Metric Cards with Clear Meaning */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-2">
            {heroMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-sm p-4 space-y-1"
              >
                <div className="text-xl sm:text-2xl font-black text-white">{m.value}</div>
                <div className="text-xs font-bold text-cyan-200">{m.label}</div>
                <div className="text-[11px] text-slate-300 leading-snug">{m.note}</div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-300/80">
            * Thông số mang tính tham khảo theo điều kiện đo phòng thí nghiệm và dữ liệu kỹ thuật của từng dòng phôi/lớp phủ.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* 2. FOUR CORE TECHNOLOGIES (HOW IT WORKS -> BENEFIT -> PRODUCT) */}
        <section id="tru-cot-cong-nghe" className="space-y-8 scroll-mt-24">
          <div className="max-w-4xl mx-auto space-y-5">
            <div className="text-center space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold uppercase tracking-widest border border-sky-200/80">
                ROCKY LENS TECHNOLOGY
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-heading tracking-tight uppercase">
                4 nền tảng công nghệ cốt lõi
              </h2>
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Khám phá cách mỗi công nghệ hoạt động, lợi ích mang lại khi đeo kính và các dòng sản phẩm được ứng dụng tại Rocky Lens.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-left max-w-3xl mx-auto">
              <div>
                <div className="text-sm sm:text-base font-bold text-heading">01. Công nghệ quang học</div>
                <div className="text-xs sm:text-sm text-brand-muted">Tối ưu chất lượng hình ảnh.</div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-heading">02. Công nghệ lớp phủ</div>
                <div className="text-xs sm:text-sm text-brand-muted">Tăng cường khả năng bảo vệ bề mặt.</div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-heading">03. Công nghệ vật liệu</div>
                <div className="text-xs sm:text-sm text-brand-muted">Đáp ứng nhu cầu sử dụng đa dạng.</div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-bold text-heading">04. Công nghệ gia công</div>
                <div className="text-xs sm:text-sm text-brand-muted">Tối ưu độ chính xác của tròng kính.</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreTechnologies.map((tech) => (
              <div
                key={tech.number}
                className="rounded-3xl p-5 bg-white border border-[var(--color-border)]/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/70">
                    <Image
                      src={assetUrl(tech.image)}
                      alt={tech.imageAlt}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-primary tracking-wider uppercase">
                      CÔNG NGHỆ {tech.number}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {tech.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-heading leading-snug">
                      {tech.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                      {tech.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs leading-relaxed">
                    <div>
                      <span className="font-bold text-heading">Hoạt động: </span>
                      <span className="text-slate-600">{tech.howItWorks}</span>
                    </div>
                    <div>
                      <span className="font-bold text-teal-700">Lợi ích: </span>
                      <span className="text-slate-600">{tech.benefit}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href={tech.productHref}
                  className="mt-5 pt-3 border-t border-slate-100 inline-flex items-center justify-between gap-2 text-xs font-bold text-primary hover:underline"
                >
                  <span className="truncate">{tech.productLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-500 max-w-2xl mx-auto">
            Hệ thống quản lý chất lượng tuân thủ tiêu chuẩn <strong>ISO 13485:2016</strong> đối với thiết bị y tế (áp dụng cho phạm vi phân phối &amp; kiểm soát chất lượng được chứng nhận).
          </p>
        </section>

        {/* 3. DEDICATED FREEFORM 4K SPOTLIGHT */}
        <section className="rounded-3xl bg-[#F4FAFC] border border-[var(--color-border)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] bg-slate-100">
            <Image
              src={assetUrl('/images/technologies/tech_sec3_3.webp')}
              alt="Gia công kỹ thuật số Freeform 4K mặt sau tròng kính"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Công nghệ gia công cá nhân hóa</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
              Phay kỹ thuật số Freeform 4K
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Thay vì dùng khuôn đúc cố định, công nghệ Freeform 4K tạo hình chính xác bề mặt sau của tròng kính bằng điều khiển kỹ thuật số dựa trên đơn độ và thông số gọng thực tế của từng người đeo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 pt-1">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80">
                <strong className="text-heading block mb-0.5">Phù hợp với ai?</strong>
                Người đeo đa tròng 40+, độ loạn hoặc chênh lệch hai mắt cao.
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/80">
                <strong className="text-heading block mb-0.5">Lợi ích thực tế</strong>
                Chuyển vùng nhìn êm dịu hơn và tối ưu theo đúng dáng gọng đã chọn.
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/rx-lab/"
                className="button-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold"
              >
                <span>Khám phá trung tâm Lab RX</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/trong-kinh/rocky-freeform-progressive-hd/"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[var(--button-middle)] text-xs sm:text-sm font-bold text-heading transition-colors"
              >
                <span>Xem tròng đa tròng Freeform</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE REFRACTIVE INDEX SELECTOR + SUMMARY TABLE */}
        <section id="tra-cuu-chiet-suat" className="space-y-6 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200/80">
              <Cpu className="w-3.5 h-3.5" />
              <span>Công cụ tham khảo nhanh</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
              Tìm hiểu chiết suất phù hợp
            </h2>
            <p className="text-brand-muted text-xs sm:text-sm">
              Chọn khoảng độ và kiểu gọng bạn thích để xem gợi ý chiết suất tham khảo ngay bên dưới.
            </p>
          </div>

          <RefractiveIndexSelector />

          {/* Compact Reference Table */}
          <div className="rounded-3xl overflow-hidden border border-[var(--color-border)]/70 shadow-xs bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4 sm:px-6">Chiết suất</th>
                    <th className="py-3 px-4 sm:px-6">Vật liệu</th>
                    <th className="py-3 px-4 sm:px-6">Khoảng độ tham khảo</th>
                    <th className="py-3 px-4 sm:px-6">Độ mỏng</th>
                    <th className="py-3 px-4 sm:px-6 hidden sm:table-cell">Abbe</th>
                    <th className="py-3 px-4 sm:px-6">Kiểu gọng gợi ý</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {refractiveIndexTable.map((row) => (
                    <tr key={row.index} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 font-bold text-heading">{row.index}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-slate-600">{row.type}</td>
                      <td className="py-3.5 px-4 sm:px-6 font-semibold text-primary">{row.diopter}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-teal-700 font-medium">{row.thickness}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-slate-600 hidden sm:table-cell">{row.abbe}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-600">{row.frames}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 5. FAQ */}
        <section id="faq-quang-hoc" className="max-w-4xl mx-auto space-y-6 scroll-mt-24">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1 rounded-full border border-sky-200/80">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Giải đáp nhanh</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-heading">
              Câu hỏi thường gặp về công nghệ tròng kính
            </h2>
          </div>

          <FaqAccordion items={faqs} variant="card" />
        </section>

        {/* 6. DUAL JOURNEY CTA (OWN LOCAL VERIFIED IMAGES) */}
        <section className="space-y-6 pt-2">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black text-heading tracking-tight">
              Khám phá giải pháp tròng kính Rocky Lens
            </h2>
            <p className="text-brand-muted text-sm">
              Công nghệ phù hợp với nhu cầu. Trải nghiệm phù hợp với bạn.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Link
              href="/tim-hieu-nhu-cau/"
              className="group rounded-3xl overflow-hidden bg-white border border-[var(--color-border)] shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <Image
                  src={assetUrl('/images/company/t.webp')}
                  alt="Khách hàng cá nhân tìm tròng kính Rocky Lens phù hợp"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-extrabold text-heading">Khách hàng cá nhân</div>
                  <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
                    Tìm tròng kính phù hợp với nhu cầu &amp; lối sống.
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[var(--button-middle)] text-white text-xs font-bold">
                  <span>Tìm tròng kính</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/danh-cho-doi-tac/"
              className="group rounded-3xl overflow-hidden bg-white border border-[var(--color-border)] shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <Image
                  src={assetUrl('/images/company/partner-ioves-2026.webp')}
                  alt="Đối tác cửa hàng hợp tác phân phối cùng Rocky Lens"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-extrabold text-heading">Đối tác cửa hàng</div>
                  <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
                    Khám phá chính sách hợp tác và phân phối.
                  </p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-bold">
                  <span>Hợp tác đại lý</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
