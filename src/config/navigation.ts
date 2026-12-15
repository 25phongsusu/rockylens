export interface NavSubItem {
  title: string;
  href: string;
  description?: string;
  children?: {
    title: string;
    href: string;
    description?: string;
  }[];
}

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  badge?: string;
  children?: NavSubItem[];
}

export const mainNavigation: NavItem[] = [
  {
    title: 'Sản phẩm',
    href: '/trong-kinh/',
    children: [
      {
        title: 'Tìm tròng kính phù hợp',
        href: '/tim-hieu-nhu-cau/',
        description: 'Trả lời 3 bước theo nhu cầu & lối sống',
      },
      {
        title: 'Tất cả tròng kính',
        href: '/trong-kinh/',
        description: 'Xem toàn bộ danh mục & bảng giá niêm yết',
        children: [
          {
            title: 'Ánh sáng xanh & Văn phòng',
            href: '/trong-kinh/?category=don-trong',
          },
          {
            title: 'Đổi màu Trendy',
            href: '/trong-kinh/?category=doi-mau',
          },
          {
            title: 'Lái xe đêm DriveShield',
            href: '/trong-kinh/?category=lai-xe',
          },
          {
            title: 'Đa tròng & Kiểm soát cận thị',
            href: '/trong-kinh/?category=da-trong',
          },
        ],
      },
    ],
  },
  {
    title: 'Công nghệ',
    href: '/cong-nghe/',
    children: [
      {
        title: 'Công nghệ quang học',
        href: '/cong-nghe/',
        description: 'Lớp phủ SHMC, UV420, chiết suất & Freeform',
      },
      {
        title: 'Trung tâm RX & Lab',
        href: '/rx-lab/',
        description: 'Gia công kỹ thuật số cá nhân hóa 24–48 giờ',
      },
    ],
  },
  {
    title: 'Kiến thức',
    href: '/blog/',
    children: [
      {
        title: 'Blog & Cẩm nang',
        href: '/blog/',
        description: 'Kiến thức chọn tròng & bảo vệ thị lực',
      },
      {
        title: 'Sự kiện & Hoạt động',
        href: '/su-kien/',
        description: 'Hội nghị nhãn khoa VOS & đối tác toàn quốc',
      },
    ],
  },
  {
    title: 'Về Rocky',
    href: '/ve-chung-toi/',
    children: [
      {
        title: 'Về chúng tôi',
        href: '/ve-chung-toi/',
        description: 'Hành trình thương hiệu Rocky Canada Opticians',
      },
      {
        title: 'Hợp tác đối tác',
        href: '/danh-cho-doi-tac/',
        description: 'Chính sách B2B cho cửa hàng mắt kính',
      },
    ],
  },
];

export const footerNavigation = {
  products: [
    { title: 'Tất cả tròng kính', href: '/trong-kinh/' },
    { title: 'Tìm tròng kính phù hợp', href: '/tim-hieu-nhu-cau/' },
    { title: 'Tròng đơn tròng', href: '/trong-kinh/?category=don-trong' },
    { title: 'Tròng đa tròng Freeform', href: '/trong-kinh/?category=da-trong' },
    { title: 'Tròng đổi màu Trendy', href: '/trong-kinh/?category=doi-mau' },
    { title: 'Tròng lái xe DriveShield', href: '/trong-kinh/?category=lai-xe' },
    { title: 'Tròng kiểm soát cận thị', href: '/trong-kinh/?category=kiem-soat-can-thi' },
  ],
  knowledge: [
    { title: 'Blog & Insight thị giác', href: '/blog/' },
    { title: 'Chống ánh sáng xanh không ám vàng', href: '/blog/giai-phap-chong-anh-sang-xanh-uv420/' },
    { title: 'Kính lái xe ban đêm & đi mưa', href: '/blog/cong-nghe-kinh-lai-xe-driveshield/' },
    { title: 'Kiểm soát tăng độ cận ở trẻ em', href: '/blog/kiem-soat-can-thi-tre-em-myocontrol/' },
    { title: 'So sánh chiết suất 1.56, 1.60, 1.67, 1.74', href: '/blog/so-sanh-chiet-suat-trong-kinh/' },
  ],
  partner: [
    { title: 'Chính sách chiết khấu đại lý', href: '/danh-cho-doi-tac/' },
    { title: 'Gia công Lab RX kỹ thuật số', href: '/danh-cho-doi-tac/' },
    { title: 'Bộ kit trưng bày tại điểm bán', href: '/danh-cho-doi-tac/' },
    { title: 'Liên hệ hợp tác phân phối', href: '/lien-he/' },
  ],
  company: [
    { title: 'Về chúng tôi', href: '/ve-chung-toi/' },
    { title: 'Sự kiện & Hoạt động', href: '/su-kien/' },
    { title: 'Dành cho đối tác B2B', href: '/danh-cho-doi-tac/' },
    { title: 'Chính sách bảo mật & Bảo hành', href: '/chinh-sach-bao-mat/' },
    { title: 'Liên hệ hợp tác', href: '/lien-he/' },
  ],
};
