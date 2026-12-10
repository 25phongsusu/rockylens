import { FAQItem } from '@/lib/seo/structured-data';

export const articleFaqMap: Record<string, FAQItem[]> = {
  'so-sanh-chiet-suat-trong-kinh': [
    {
      question: 'Chiết suất tròng kính là gì và tại sao chiết suất cao lại mỏng hơn?',
      answer:
        'Chiết suất (n) thể hiện khả năng bẻ cong ánh sáng của vật liệu tròng. Chiết suất càng cao (1.56, 1.60, 1.67, 1.74) thì tròng càng cần ít độ cong bề mặt để đạt cùng một độ cận hoặc viễn, giúp mép kính mỏng hơn khoảng 20% đến 45% và nhẹ hơn trên sống mũi.',
    },
    {
      question: 'Cận bao nhiêu độ thì nên chuyển từ 1.56 lên 1.60 MR-8 hoặc 1.67?',
      answer:
        'Dưới -2.50 Diop bạn có thể dùng 1.56 nếu lắp gọng nguyên khung. Từ -2.50 đến -5.00 Diop nên chọn 1.60 MR-8 (Abbe 41, dẻo dai chịu lực). Từ -4.50 đến -8.00 Diop nên chọn 1.67 để mép tròng gọn, và trên -7.00 Diop nên dùng 1.74.',
    },
    {
      question: 'Nếu cận nhẹ -1.00 Diop nhưng thích gọng khoan không viền thì chọn chiết suất nào?',
      answer:
        'Bạn vẫn nên chọn phôi 1.60 MR-8 thay vì 1.56. Vật liệu 1.56 khá giòn quanh lỗ khoan ốc nên dễ bị nứt chân chim, còn MR-8 có độ đàn hồi cao giúp giữ chặt chân ốc khi đeo và tháo kính.',
    },
  ],

  'kiem-soat-can-thi-tre-em-myocontrol': [
    {
      question: 'Vì sao trẻ đeo kính cận thông thường mà độ vẫn tăng nhanh mỗi năm?',
      answer:
        'Kính đơn tròng thường chỉnh nét ở trung tâm võng mạc, nhưng hình ảnh ở vùng rìa chu biên lại rơi ra phía sau võng mạc (viễn thị chu biên). Ở trẻ từ 6–16 tuổi đang phát triển, tín hiệu này kích thích trục nhãn cầu dài ra và làm độ cận tăng nhanh 0.75–1.50 Diop/năm.',
    },
    {
      question: 'Thấu kính D.I.M.S của Rocky MyoControl hỗ trợ hãm độ cận ra sao?',
      answer:
        'Vùng trung tâm đường kính 9mm giúp trẻ nhìn rõ bảng, còn vùng chu biên tích hợp mạng vi thấu kính +3.50 Diop đưa tiêu điểm rìa về phía trước võng mạc. Các dữ liệu lâm sàng cho thấy thiết kế D.I.M.S giúp làm chậm tốc độ tăng độ cận trung bình 50% đến 60% so với kính đơn tròng.',
    },
    {
      question: 'Trẻ mấy tuổi và tăng độ bao nhiêu thì nên cân nhắc kính kiểm soát cận thị?',
      answer:
        'Phụ huynh nên đưa trẻ 6–16 tuổi đi khám bác sĩ nhãn khoa nếu thấy độ cận tăng từ 0.50 Diop/năm trở lên. Ngoài đeo kính đúng tâm, nên cho trẻ hoạt động ngoài trời 90–120 phút/ngày và tái khám mỗi 3–6 tháng.',
    },
  ],

  'cach-doc-don-kinh-can-vien-loan-sph-cyl-pd': [
    {
      question: 'OD, OS và SPH, CYL, AXIS trên phiếu đo mắt nghĩa là gì?',
      answer:
        'OD là mắt phải, OS là mắt trái. SPH là độ cầu (dấu trừ "-" là cận thị, dấu cộng "+" là viễn thị). CYL là độ loạn thị đi kèm, còn AXIS (1–180°) là góc trục loạn để kỹ thuật viên xoay đúng hướng khi mài lắp tròng.',
    },
    {
      question: 'Tại sao cột AXIS để trống khi không có độ loạn CYL?',
      answer:
        'AXIS chỉ xác định góc hướng cho độ loạn thị. Nếu mắt bạn chỉ cận hoặc viễn thuần túy (CYL = 0.00) thì không cần thông số trục AXIS.',
    },
    {
      question: 'Khoảng cách đồng tử PD ảnh hưởng thế nào khi cắt kính mới?',
      answer:
        'PD (thường 58–68mm ở người lớn) là khoảng cách giữa hai tâm con ngươi. Nếu kỹ thuật viên lắp tâm quang học của tròng lệch so với PD thật của bạn, bạn dễ bị nhức đầu, mỏi mắt hoặc cảm giác nền đất bị nghiêng khi đeo kính.',
    },
  ],

  'chon-trong-kinh-cho-gong-khoan-khong-vien-va-gong-manh': [
    {
      question: 'Vì sao không nên dùng tròng 1.56 để làm kính gọng khoan bắt ốc?',
      answer:
        'Phôi nhựa 1.56 thông thường có cấu trúc giòn. Với gọng khoan, toàn bộ lực giữ kính dồn vào hai lỗ khoan nhỏ ở mép tròng nên tròng 1.56 rất dễ bị nứt chân ốc hoặc mẻ viền sau thời gian ngắn sử dụng.',
    },
    {
      question: 'Giữa 1.60 MR-8 và 1.59 Polycarbonate, loại nào hợp cho gọng khoan hơn?',
      answer:
        'Cả hai đều chịu va đập tốt, nhưng 1.60 MR-8 (Mitsui Nhật Bản) có chỉ số Abbe đạt 41 nên hình ảnh sắc nét và ít viền màu cầu vồng hơn so với Polycarbonate (Abbe 30), rất hợp cho người làm văn phòng và người lớn đeo hằng ngày.',
    },
    {
      question: 'Cận nhẹ dưới -1.50 Diop lắp gọng khoan có bị mỏng quá tại lỗ ốc không?',
      answer:
        'Khi gia công gọng khoan cho người cận nhẹ, kỹ thuật viên sẽ điều chỉnh độ dày mép phôi tối thiểu khoảng 1.8–2.0mm tại vị trí khoan để chân ốc bám chắc và không bị rơ lỏng.',
    },
  ],

  'giai-phap-chong-anh-sang-xanh-uv420': [
    {
      question: 'Ánh sáng xanh từ màn hình có phải loại nào cũng có hại cho mắt?',
      answer:
        'Không. Chỉ dải ánh sáng xanh tím năng lượng cao (380–420nm) mới góp phần gây mỏi mắt kỹ thuật số và áp lực oxy hóa lên võng mạc. Còn dải ánh sáng xanh ngọc (455–495nm) giúp điều hòa nhịp sinh học và giữ sự tỉnh táo ban ngày.',
    },
    {
      question: 'Tròng Rocky BlueCut UV420 có bị ngả vàng hay chói tím khi chụp ảnh không?',
      answer:
        'Tròng dùng phôi hấp thụ Monomer UV420 từ bên trong vật liệu nên giữ độ truyền quang tới 99.8%, hạn chế tối đa hiện tượng ngả vàng và không tạo ánh phản chiếu tím gắt khi bạn gọi video hay chụp ảnh.',
    },
    {
      question: 'Người làm thiết kế đồ họa cần chuẩn màu nên chọn dòng tròng nào?',
      answer:
        'Designer nên chọn dòng chống ánh sáng xanh trong suốt không đổi màu như Rocky 1.56 BlueCut SHMC hoặc 1.67 Ultra Thin BlueCut để bảo vệ mắt mà vẫn giữ sắc độ màu thiết kế trung thực.',
    },
  ],

  'cong-nghe-kinh-lai-xe-driveshield': [
    {
      question: 'Vì sao đèn pha LED xe ngược chiều lại dễ gây lóa mắt vào ban đêm?',
      answer:
        'Đèn LED xe đời mới có đỉnh phát xạ mạnh ở bước sóng xanh 450nm với độ tán xạ cao gấp khoảng 10 lần đèn Halogen vàng, tạo quầng sáng che mờ vật cản và làm đồng tử mất 1.5–3 giây để hồi phục thị lực.',
    },
    {
      question: 'Tròng Rocky DriveShield có làm tối khung cảnh khi chạy đường ít đèn không?',
      answer:
        'Không. Khác với kính nhuộm vàng đậm làm giảm sáng, màng phủ Multi-Matrix của DriveShield chỉ lọc chọn lọc dải chói 440–460nm và vẫn cho 92% ánh sáng an toàn đi qua để bạn nhìn rõ vạch đường và biển báo.',
    },
    {
      question: 'Đeo kính DriveShield đi xe máy trời mưa ban đêm có bị đọng nước không?',
      answer:
        'Tròng được phủ lớp Nano SHMC kỵ nước (góc tiếp xúc >115°) giúp giọt nước mưa gom tròn và trôi nhanh khỏi bề mặt, hạn chế tình trạng màng nước gây nhòe đèn xe.',
    },
  ],

  'co-che-hoat-dong-trong-doi-mau': [
    {
      question: 'Tròng kính đổi màu mất bao lâu để sẫm lại ngoài nắng và nhả trong khi vào nhà?',
      answer:
        'Khi ra trời nắng có tia UV (300–400nm), tròng bắt đầu sẫm màu rõ sau 30 đến 45 giây. Khi quay lại trong nhà hoặc bóng râm, tròng trở về trạng thái trong suốt trong khoảng 2 đến 5 phút.',
    },
    {
      question: 'Vì sao công nghệ phủ xoay Spin-Coating lại đều màu hơn tròng trộn phôi cũ?',
      answer:
        'Tròng trộn phôi cũ có nồng độ hạt đổi màu dày hơn ở mép ngoài nên người cận nặng dễ bị viền đen giữa nhạt. Phủ xoay Spin-Coating dàn lớp quang hóa siêu mỏng đều khắp mặt trước nên tròng lên màu đồng nhất và nhả màu nhanh hơn gấp đôi.',
    },
    {
      question: 'Tại sao ngồi trong ô tô kính đổi màu không tối đậm như ngoài trời?',
      answer:
        'Kính chắn gió ô tô hiện đại đã chặn 98–99% tia UV, nên tròng đổi màu tiêu chuẩn chỉ kích hoạt nhẹ trong cabin. Nếu hay lái ô tô ban ngày, bạn nên dùng thêm kính râm cận phân cực Polarized.',
    },
  ],

  'kinh-ram-can-va-trong-phan-cuc-polarized-di-nang': [
    {
      question: 'Tròng phân cực Polarized khác gì kính râm cận nhuộm màu thông thường?',
      answer:
        'Kính râm nhuộm màu chỉ làm tối dịu ánh sáng chung, còn tròng Polarized có thêm lớp phim lọc theo phương dọc giúp triệt tiêu tới 99% tia sáng chói nằm ngang phản xạ từ mặt đường nhựa, kính lái ô tô và mặt nước.',
    },
    {
      question: 'Lái xe ô tô ban ngày nên chọn kính đổi màu hay tròng phân cực Polarized có độ?',
      answer:
        'Nên chọn tròng phân cực Polarized có độ. Kính lái ô tô chặn tia UV khiến tròng đổi màu không sẫm đậm được, trong khi Polarized luôn giữ độ râm ổn định và cắt bóng lóa táp-lô trên kính chắn gió.',
    },
    {
      question: 'Nên chọn kính râm cận màu khói (Grey) hay màu nâu trà (Brown) để ít sai màu?',
      answer:
        'Màu khói (Grey) giữ độ trung thực màu sắc tốt nhất cho đèn giao thông và bảng hiệu khi lái xe. Màu nâu trà (Brown) giúp tăng độ tương phản khi chạy đường đồi núi hoặc trời nhiều mây.',
    },
  ],

  'khi-nao-nen-dung-kinh-da-trong': [
    {
      question: 'Lão thị là gì và thường bắt đầu ở độ tuổi nào?',
      answer:
        'Lão thị là quá trình lão hóa tự nhiên của thể thủy tinh từ sau tuổi 40, làm mắt giảm khả năng điều tiết ở cự ly gần 30–40cm như đọc chữ nhỏ trên điện thoại, sách báo hoặc hóa đơn.',
    },
    {
      question: 'Kính đa tròng Freeform HD khác gì kính hai tròng có đường lằn ngang?',
      answer:
        'Đa tròng Freeform tích hợp liền mạch cả 3 vùng nhìn Xa – Trung gian (máy tính 60–80cm) – Gần (đọc sách) trên mặt tròng trơn nhẵn, không có vạch phân cách lộ tuổi và hạn chế hiện tượng nhảy hình khi bước cầu thang.',
    },
    {
      question: 'Gọng kính dáng dẹt hoặc nhỏ có cắt được kính đa tròng không?',
      answer:
        'Có. Bạn có thể chọn dòng kính đa tròng hành lang ngắn Rocky Progressive Short Corridor được thiết kế thu gọn vùng chuyển tiếp để phù hợp với gọng tròng thấp mà vẫn giữ đủ vùng đọc sách.',
    },
  ],

  'huong-dan-ve-sinh-bao-quan-trong-kinh': [
    {
      question: 'Vì sao lau kính bằng vạt áo hoặc khăn giấy lại làm tròng nhanh trầy?',
      answer:
        'Sợi vải thô, bột gỗ trong khăn giấy cùng hạt bụi mịn bám sẵn trên kính hoạt động như giấy nhám, tạo ra hàng loạt vết xước chân chim làm hỏng lớp phủ chống phản quang.',
    },
    {
      question: 'Có nên rửa mắt kính bằng nước rửa chén hoặc cồn 70 độ không?',
      answer:
        'Không nên. Cồn mạnh và nước rửa chén có tính kiềm cao dễ làm ăn mòn lớp phủ nano SHMC. Cách an toàn nhất là xả qua nước mát rồi dùng nước rửa kính chuyên dụng (hoặc xà phòng dịu nhẹ pH trung tính) và thấm khô bằng khăn Microfiber.',
    },
    {
      question: 'Để kính trên táp-lô ô tô hoặc cốp xe máy có hại gì không?',
      answer:
        'Nhiệt độ trong cốp xe hoặc táp-lô phơi nắng có thể vượt 60°C, khiến phôi nhựa và lớp màng phủ kim loại giãn nở không đều dẫn đến nứt rạn váng bề mặt không thể phục hồi.',
    },
  ],

  'moi-mat-khi-deo-kinh-moi-nguyen-nhan-va-cach-thich-nghi': [
    {
      question: 'Đeo kính mới bị chóng mặt, thấy nền đất hơi cong có bình thường không?',
      answer:
        'Khi mới tăng độ, đổi trục loạn hoặc chuyển lên chiết suất mỏng hơn (như 1.60 / 1.67 Aspheric), não bộ thường cần từ 3 đến 7 ngày để làm quen với kích thước và độ sắc nét mới. Cảm giác bồng bềnh nhẹ sẽ giảm dần sau vài ngày.',
    },
    {
      question: 'Làm sao để làm quen cặp kính mới nhanh hơn mà đỡ nhức đầu?',
      answer:
        'Hãy bắt đầu đeo kính mới vào buổi sáng khi mắt còn khỏe và đeo liên tục, tránh tháo ra đổi qua lại với kính cũ. Nếu lần đầu đeo đa tròng, hãy tập xoay nhẹ mũi theo hướng nhìn thay vì liếc ngang quá mạnh.',
    },
    {
      question: 'Đeo kính mới bao lâu không đỡ thì nên quay lại tiệm kiểm tra?',
      answer:
        'Nếu sau 5 đến 7 ngày đeo đều đặn mà vẫn thấy nhòe chữ, nhìn hai hình, đau hốc mắt hoặc chóng mặt nhiều khi đi lại, hãy mang cả kính mới và kính cũ quay lại cửa hàng hoặc phòng khám để đo lại tâm đồng tử PD, trục loạn AXIS và độ cân của gọng.',
    },
  ],

  'bao-lau-nen-do-mat-va-thay-trong-kinh-mot-lan': [
    {
      question: 'Người trưởng thành và trẻ em bao lâu nên đi đo mắt một lần?',
      answer:
        'Trẻ em và học sinh 6–16 tuổi nên đo kiểm tra thị lực mỗi 3–6 tháng vì độ cận thay đổi nhanh. Người trưởng thành và người trên 40 tuổi nên đo mắt định kỳ mỗi 6–12 tháng.',
    },
    {
      question: 'Tuổi thọ trung bình của một cặp tròng kính là bao lâu?',
      answer:
        'Với người lớn có độ khúc xạ ổn định và giữ gìn tốt, tròng kính thường cho chất lượng quang học tốt trong khoảng 1.5 đến 2.5 năm trước khi lớp phủ bị hao mòn tự nhiên hoặc độ mắt thay đổi.',
    },
    {
      question: 'Những dấu hiệu nào cho thấy cần thay tròng kính ngay dù gọng chưa hỏng?',
      answer:
        'Bạn nên thay tròng khi thấy: phải nheo mắt nhìn bảng/biển báo xa, tròng có nhiều vết xước ngay tâm nhìn, lớp váng bị rạn mạng nhện hoặc loang ố lau không sạch, tròng ngả vàng đục hoặc đèn xe ban đêm bị lóa quầng mạnh hơn trước.',
    },
  ],
};

export function getArticleFaqs(slug: string): FAQItem[] {
  return articleFaqMap[slug] || [];
}
