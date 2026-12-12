import { siteConfig } from '@/config/site';

export interface ScenarioSource {
  title: string;
  url: string;
}

export interface ChatScenarioItem {
  id: string;
  question: string;
  answer: string;
  sources: ScenarioSource[];
}

export interface ChatScenarioGroup {
  id: string;
  title: string;
  subtitle: string;
  items: ChatScenarioItem[];
}

export const CHAT_SCENARIO_GROUPS: ChatScenarioGroup[] = [
  {
    id: 'prices-index',
    title: 'Chọn tròng & Bảng giá',
    subtitle: '6 kịch bản phổ biến về giá, chiết suất, đổi màu, lái xe',
    items: [
      {
        id: 'bluecut-156',
        question: 'Giá tròng chống ánh sáng xanh BlueCut 1.56 & 1.61 / 1.67?',
        answer:
          '**Rocky BlueCut UV420 Pure Clear (1.56)** có giá bán lẻ niêm yết (đã gồm công cắt mài):\n• **1.56 ASP BlueCut (Độ chuẩn):** 560.000 ₫ (Loạn cao: 660.000 ₫)\n• **1.61 MR-8 ASP BlueCut Luxury:** 1.238.000 ₫\n• **1.67 ASP BlueCut:** 1.228.000 ₫\n• **1.61 ASP Smart BlueControl:** 886.000 ₫\nTất cả đều bảo hành lớp phủ Nano SHMC **12 tháng**.',
        sources: [
          { title: 'Rocky BlueCut UV420', url: '/trong-kinh/rocky-anh-sang-xanh-bluecut/' },
          { title: 'Bảng giá Catalogue', url: '/trong-kinh/' },
        ],
      },
      {
        id: 'myopia-3-6',
        question: 'Cận 3–6 độ nên chọn chiết suất 1.60 MR-8 hay 1.67?',
        answer:
          'Với độ cận từ **-3.00D đến -6.00D**, bạn có thể chọn:\n• **Chiết suất 1.60 / 1.61 MR-8** (chỉ số Abbe **41**, mỏng nhẹ hơn ~20–25% so với 1.56, phôi Mitsui siêu dai hợp cả gọng khoan).\n• **Chiết suất 1.67 Aspheric** (mỏng nhẹ hơn ~30–35%, thẩm mỹ hơn khi lắp gọng bản lớn hoặc độ trên -5.00D).',
        sources: [
          { title: 'So sánh chiết suất 1.56 - 1.74', url: '/blog/so-sanh-chiet-suat-trong-kinh/' },
          { title: 'Rocky 1.60 MR-8 Aspheric', url: '/trong-kinh/rocky-160-mr8-aspheric/' },
        ],
      },
      {
        id: 'high-index-174',
        question: 'Cận nặng 7–10 độ trở lên chọn tròng siêu mỏng 1.74?',
        answer:
          'Với độ cận/viễn nặng (từ **-6.50D đến -20.00D**), Rocky Lens có dòng **Ultra High Index 1.67 – 1.74 Aspheric**:\n• Giảm độ dày rìa kính tới **40–45%** so với tròng thường.\n• Giảm hiệu ứng "thu nhỏ mắt" khi nhìn qua kính, nhẹ sống mũi khi đeo cả ngày.\n• Nếu vượt dải có sẵn, có thể đặt đánh riêng qua **Lab RX Freeform**.',
        sources: [
          { title: 'Độ Cận Viễn Nặng 1.67 - 1.74', url: '/trong-kinh/rocky-174-ultra-high-index/' },
          { title: 'Trung tâm Lab RX', url: '/rx-lab/' },
        ],
      },
      {
        id: 'photochromic',
        question: 'Tròng đổi màu khi ra nắng có những loại & màu nào?',
        answer:
          'Rocky Lens có các dòng **Đổi Màu Photochromic** (Edition, Smart, Trendy & Chameleon đa sắc):\n• Trong nhà trong suốt như kính cận thường; ra nắng chuyển màu đậm bảo vệ **UV400**.\n• Tùy chọn màu thời trang: **Khói (Grey)**, **Trà (Brown)** và bộ sưu tập **Chameleon đa sắc**.\n• Kết hợp lọc ánh sáng xanh & váng phủ **Nano SHMC** chống bám nước.',
        sources: [
          { title: 'Tròng Đổi Màu Trendy', url: '/trong-kinh/rocky-doi-mau-trendy/' },
          { title: 'Cơ chế tròng đổi màu', url: '/blog/co-che-hoat-dong-trong-doi-mau/' },
        ],
      },
      {
        id: 'driveshield',
        question: 'Tròng lái xe ban đêm chống chói đèn pha DriveShield?',
        answer:
          '**Rocky DriveShield Ruby AR** chuyên dụng cho tài xế lái xe đêm & trời mưa:\n• Giảm quầng chói đèn pha LED đối diện, tăng độ tương phản vạch đường & biển báo.\n• Phủ **Ruby AR Multi-Matrix** & siêu trượt nước lá sen góc **>115°**.\n• Giá niêm yết: **1.56 ASP** (1.000.000 ₫) và **1.61 MR-8 ASP** (1.696.000 ₫).',
        sources: [
          { title: 'Rocky DriveShield', url: '/trong-kinh/rocky-driveshield-night-vision/' },
          { title: 'Công nghệ DriveShield', url: '/blog/cong-nghe-kinh-lai-xe-driveshield/' },
        ],
      },
      {
        id: 'kids-myocontrol',
        question: 'Tròng kiểm soát tăng độ cận cho trẻ em (MyoControl)?',
        answer:
          'Dành cho trẻ em & học sinh đang tăng độ cận nhanh, Rocky Lens có dòng **MyoControl D.I.M.S Kids**:\n• Ứng dụng công nghệ vi thấu kính **D.I.M.S** hỗ trợ làm chậm tiến trình tăng độ cận.\n• Phôi vật liệu an toàn, chịu va đập tốt cho sinh hoạt học đường.\n• Nên đưa bé đi đo khám trực tiếp để xác định đúng tâm đồng tử & chiều cao mắt kính.',
        sources: [
          { title: 'Rocky MyoControl D.I.M.S Kids', url: '/trong-kinh/rocky-myocontrol-dims-kids/' },
          { title: 'Kiểm soát cận thị trẻ em', url: '/blog/kiem-soat-can-thi-tre-em-myocontrol/' },
        ],
      },
    ],
  },
  {
    id: 'special-needs',
    title: 'Nhu cầu đặc biệt & Lão thị',
    subtitle: '4 kịch bản: đa tròng, kính râm cận, gọng khoan, dân văn phòng',
    items: [
      {
        id: 'progressive-presbyopia',
        question: 'Người lớn tuổi (lão thị) chọn đa tròng Freeform hay hai tròng?',
        answer:
          '• **Đa tròng Freeform HD:** Nhìn mượt cả 3 vùng **Xa – Trung – Gần** trên cùng 1 tròng kính, **không có đường ngấn** gây già mắt, có cả phiên bản **Compact Pro 1.67** cho gọng mắt nhỏ.\n• **Hai tròng Invisible:** Phù hợp người đã quen nhìn rõ 2 vùng xa/gần tách biệt với chi phí tiết kiệm hơn.',
        sources: [
          { title: 'Đa Tròng Freeform HD', url: '/trong-kinh/rocky-freeform-progressive-hd/' },
          { title: 'Khi nào nên dùng đa tròng', url: '/blog/khi-nao-nen-dung-kinh-da-trong/' },
        ],
      },
      {
        id: 'polarized-sun',
        question: 'Kính râm cận & tròng phân cực Polarized đi nắng, thể thao?',
        answer:
          '**Rocky Polarized HD (1.50 / 1.60)** cắt bỏ tia sáng phản xạ chói lòa từ mặt đường, mặt nước và kính xe:\n• Phù hợp lái xe ban ngày, đi biển, câu cá, chơi golf & thể thao ngoài trời.\n• Hỗ trợ làm có độ cận/loạn theo đơn kính cá nhân hóa.',
        sources: [
          { title: 'Rocky Polarized HD', url: '/trong-kinh/rocky-polarized-driving-sports/' },
          { title: 'Kính râm cận Polarized', url: '/blog/kinh-ram-can-va-trong-phan-cuc-polarized-di-nang/' },
        ],
      },
      {
        id: 'rimless-mr8',
        question: 'Gọng khoan không viền (bắt ốc) nên dùng loại tròng nào?',
        answer:
          'Gọng khoan không viền bắt buộc phải dùng phôi tròng **dẻo dai, chịu lực khoan ốc tốt** để không bị nứt vỡ quanh lỗ khoan:\n• Lựa chọn tối ưu nhất là **Mitsui MR-8 (chiết suất 1.60 / 1.61)** hoặc **Polycarbonate 1.59**.\n• Tránh dùng phôi 1.56 thông thường vì dễ mẻ cạnh khi lắp gọng khoan.',
        sources: [
          { title: 'Kính Khoan & Chống Va Đập', url: '/trong-kinh/rocky-kinh-khoan-chong-va-dap/' },
          { title: 'Chọn tròng cho gọng khoan', url: '/blog/chon-trong-kinh-cho-gong-khoan-khong-vien-va-gong-manh/' },
        ],
      },
      {
        id: 'office-bluecut',
        question: 'Dân văn phòng, thiết kế đồ họa chọn BlueCut hay Smart BlueControl?',
        answer:
          '• **Designer / Nhiếp ảnh / Làm việc màu sắc chuẩn:** Chọn **1.56 / 1.61 BlueCut Pure Clear** hoặc **Smart BlueControl** để lọc ánh sáng xanh có hại mà **không bị ám vàng**, giữ màu sắc trung thực.\n• **Làm việc máy tính + hay di chuyển ngoài nắng:** Chọn **Trendy Sun Grey 1.60 MR-8** (vừa lọc ánh sáng xanh vừa đổi màu).',
        sources: [
          { title: 'Smart BlueControl SHMC', url: '/trong-kinh/rocky-smart-bluecontrol/' },
          { title: 'Digital Relax chống mỏi', url: '/trong-kinh/rocky-antifatigue-relax/' },
        ],
      },
    ],
  },
  {
    id: 'rx-warranty',
    title: 'Lab RX, Bảo hành & Chăm sóc',
    subtitle: '4 kịch bản về gia công độ cao, bảo hành 12 tháng, thích nghi kính',
    items: [
      {
        id: 'rx-lab-time',
        question: 'Thời gian gia công đặt đánh Lab RX theo đơn bác sĩ bao lâu?',
        answer:
          'Trung tâm **Lab RX Freeform (CanRx)** hoàn thiện đơn kính cá nhân hóa trong **24h – 48h** làm việc:\n• Nhận độ cầu từ **-20.00D đến +10.00D**, độ loạn đến **-6.00D**, lăng kính Prism đến **10Δ**.\n• Độ chính xác cao với dung sai **< 0.01D**.',
        sources: [
          { title: 'Trung tâm Lab RX', url: '/rx-lab/' },
          { title: 'Công nghệ quang học', url: '/cong-nghe/' },
        ],
      },
      {
        id: 'warranty-24m',
        question: 'Chính sách bảo hành lớp váng phủ 12 tháng áp dụng ra sao?',
        answer:
          `Tất cả tròng kính Rocky Lens chính hãng phân phối bởi **${siteConfig.legalName}** được bảo hành **12 tháng** đối với lỗi bong tróc lớp váng phủ **Nano SHMC** (lỗi kỹ thuật từ nhà sản xuất).\n• Nếu cần hỗ trợ kiểm tra bảo hành, liên hệ Miền Nam **${siteConfig.phones.southDisplay}** hoặc Miền Bắc **${siteConfig.phones.northDisplay}**.`,
        sources: [
          { title: 'Chính sách Bảo mật & Bảo hành', url: '/chinh-sach-bao-mat/' },
          { title: 'Liên hệ hỗ trợ', url: '/lien-he/' },
        ],
      },
      {
        id: 'new-glasses-dizzy',
        question: 'Mới đeo kính mới bị mỏi mắt, hơi choáng có bình thường không?',
        answer:
          'Khi mới đổi sang độ mới, chiết suất mỏng hơn hoặc kính đa tròng, mắt cần khoảng **3 – 7 ngày** để não bộ thích nghi.\n• Nếu sau **1 tuần** vẫn thấy nhức đầu, méo hình hoặc nhìn mờ, bạn nên quay lại cửa hàng đo kiểm tra lại tâm đồng tử (PD) và số độ.',
        sources: [
          { title: 'Mỏi mắt khi đeo kính mới', url: '/blog/moi-mat-khi-deo-kinh-moi-nguyen-nhan-va-cach-thich-nghi/' },
          { title: 'Cách đọc đơn kính SPH/CYL/PD', url: '/blog/cach-doc-don-kinh-can-vien-loan-sph-cyl-pd/' },
        ],
      },
      {
        id: 'clean-care',
        question: 'Cách vệ sinh & bảo quản tròng kính phủ Nano SHMC đúng cách?',
        answer:
          '• **Rửa dưới vòi nước mát** kết hợp 1 giọt nước rửa kính chuyên dụng (tránh nước nóng >45°C làm rạn lớp phủ).\n• **Lau bằng khăn microfiber sạch**, không lau khô bằng vạt áo.\n• Không để kính úp mặt tròng xuống bàn hoặc trong cốp xe máy nóng.',
        sources: [
          { title: 'Hướng dẫn vệ sinh & bảo quản', url: '/blog/huong-dan-ve-sinh-bao-quan-trong-kinh/' },
          { title: 'Bao lâu nên thay tròng kính', url: '/blog/bao-lau-nen-do-mat-va-thay-trong-kinh-mot-lan/' },
        ],
      },
    ],
  },
  {
    id: 'b2b-company',
    title: 'Đại lý B2B & Hệ thống',
    subtitle: '4 kịch bản hợp tác mở đại lý, kho hàng, chứng nhận & cửa hàng',
    items: [
      {
        id: 'b2b-partner',
        question: 'Chính sách chiết khấu & hỗ trợ POSM cho cửa hàng / đại lý mới?',
        answer:
          'Rocky Lens đồng hành cùng **500+ đại lý tại 34 tỉnh thành** với chính sách B2B minh bạch:\n• Chiết khấu nhập sỉ theo sản lượng & bảng giá niêm yết rõ ràng.\n• Hỗ trợ **POSM trưng bày**, khay mẫu thử, đèn test ánh sáng xanh & đào tạo kỹ thuật.\n• Giao phôi & hàng gia công Lab RX nhanh chóng từ kho TP.HCM và Hà Nội.',
        sources: [
          { title: 'Dành cho Đối tác B2B', url: '/danh-cho-doi-tac/' },
          { title: 'Liên hệ hợp tác', url: '/lien-he/' },
        ],
      },
      {
        id: 'warehouses-hotline',
        question: 'Địa chỉ tổng kho TP.HCM, Hà Nội & Hotline liên hệ trực tiếp?',
        answer:
          `• **Pháp nhân phân phối:** ${siteConfig.legalName} (MST: ${siteConfig.taxId})\n• **SĐT Miền Nam:** **${siteConfig.phones.southDisplay}**\n• **SĐT Miền Bắc:** **${siteConfig.phones.northDisplay}**\n• **Email:** ${siteConfig.emails.b2b}\n• **Hệ thống văn phòng:** TP. Hồ Chí Minh, Hà Nội & TP. Đà Nẵng (08:00 – 17:30, Thứ 2 – Thứ 7).`,
        sources: [
          { title: 'Thông tin Liên hệ & Kho', url: '/lien-he/' },
          { title: 'Về chúng tôi', url: '/ve-chung-toi/' },
        ],
      },
      {
        id: 'brand-certs',
        question: 'Rocky Lens của nước nào? Có chứng nhận quốc tế gì?',
        answer:
          '**Rocky Lens (Canada Opticians)** là thương hiệu tròng kính quang học từ Canada:\n• Đạt chuẩn quản lý thiết bị y tế quốc tế **ISO 13485:2016**, **CE** & **FDA**.\n• Đội ngũ chuyên môn tốt nghiệp & có chứng chỉ hành nghề Optician tại Canada (**COO**, **NACOR**).\n• Top 20 **The Best of Vietnam 2024** & Thương hiệu uy tín hội nhập Châu Á.',
        sources: [
          { title: 'Về chúng tôi & Chứng nhận', url: '/ve-chung-toi/' },
          { title: 'Trang chủ E-E-A-T', url: '/#vi-sao-rocky' },
        ],
      },
      {
        id: 'find-store',
        question: 'Tìm cửa hàng / đại lý Rocky Lens gần nhất ở đâu?',
        answer:
          `Bạn có thể xem thông tin hệ thống đại lý hoặc nhắn trực tiếp khu vực bạn đang ở qua SĐT Miền Nam **${siteConfig.phones.southDisplay}** / Miền Bắc **${siteConfig.phones.northDisplay}** để được chỉ dẫn tới cửa hàng mắt kính đối tác chính hãng gần nhất.`,
        sources: [
          { title: 'Tìm Đại Lý Gần Nhất', url: '/lien-he/' },
          { title: 'Chat Zalo Tư Vấn', url: siteConfig.zalo.url },
        ],
      },
    ],
  },
];

export function buildConversationSummary(
  messages: { role: 'user' | 'assistant'; content: string }[]
): string {
  const userQuestions = messages
    .filter((m) => m.role === 'user')
    .map((m, idx) => `${idx + 1}. ${m.content.trim()}`);
  if (userQuestions.length === 0) {
    return 'Khách hàng từ website Rocky Lens muốn nhắn tin tư vấn trực tiếp.';
  }
  return `Khách hàng từ website Rocky Lens vừa tìm hiểu:\n${userQuestions.join('\n')}`;
}

export function triggerBitrix24Open(summaryText?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;

  if (summaryText && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(summaryText).catch(() => {});
  }

  document.body.classList.add('bitrix-handoff-active');

  const w = window as unknown as {
    BX?: {
      SiteButton?: {
        show?: () => void;
        toggle?: () => void;
        open?: () => void;
      };
    };
  };

  if (w.BX?.SiteButton?.open) {
    w.BX.SiteButton.open();
    return true;
  }

  const openlineBtn = document.querySelector(
    '.b24-widget-button-openline, .b24-widget-button-social-item, .b24-widget-button-inner-container, [data-b24-crm-button]'
  ) as HTMLElement | null;

  if (openlineBtn) {
    openlineBtn.click();
    return true;
  }

  if (w.BX?.SiteButton?.show) {
    w.BX.SiteButton.show();
    return true;
  }

  return false;
}
