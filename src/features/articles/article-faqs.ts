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

  'phan-biet-trong-cau-va-trong-phi-cau-aspheric': [
    {
      question: 'Tròng phi cầu Aspheric mỏng hơn tròng cầu bao nhiêu phần trăm?',
      answer:
        'Ở cùng độ khúc xạ và cùng chiết suất, thiết kế phi cầu Aspheric giúp tròng phẳng, gọn và mỏng nhẹ hơn khoảng 10% đến 15% so với tròng cầu thông thường.',
    },
    {
      question: 'Đeo tròng Aspheric có giúp mắt đỡ bị thu nhỏ khi cận nặng không?',
      answer:
        'Có. Nhờ độ cong phẳng dần về phía mép ngoài, tròng Aspheric giảm đáng kể hiệu ứng làm mắt trông nhỏ lại ở người cận cao và giảm hiệu ứng lồi mắt ở người viễn thị.',
    },
    {
      question: 'Độ cận bao nhiêu nên chuyển sang dùng tròng phi cầu Aspheric?',
      answer:
        'Người có độ cận hoặc viễn từ 2.00D trở lên, người có độ loạn thị hoặc hay chọn gọng kính bản rộng nên ưu tiên tròng Aspheric để mở rộng vùng nhìn rìa ít méo hình.',
    },
  ],

  'chi-so-abbe-la-gi-tai-sao-anh-huong-do-sac-net': [
    {
      question: 'Chỉ số Abbe bao nhiêu được xem là sắc nét cho mắt?',
      answer:
        'Vật liệu có chỉ số Abbe từ 38 trở lên cho độ trong cao và rất ít viền màu tán sắc. Ví dụ, phôi Nhật Bản 1.60 MR-8 của Rocky Lens đạt chỉ số Abbe 41.',
    },
    {
      question: 'Vì sao tròng 1.67 và 1.74 có chỉ số Abbe thấp hơn 1.60 MR-8?',
      answer:
        'Trong vật lý quang học, khi tăng chiết suất nhựa để làm tròng mỏng hơn, mức độ tán sắc của vật liệu thường tăng nhẹ nên Abbe của 1.67 (32) và 1.74 (33) thấp hơn 1.60 MR-8 (41).',
    },
    {
      question: 'Cận 3 độ nên chọn 1.60 MR-8 hay 1.67?',
      answer:
        'Với độ cận 3 độ, nên ưu tiên 1.60 MR-8 vì độ mỏng đã rất gọn mà chỉ số Abbe đạt 41 giúp hình ảnh trong trẻo, chuẩn màu và dịu mắt hơn.',
    },
  ],

  'trong-kinh-160-mr8-la-gi-uu-diem-cho-gong-khoan': [
    {
      question: 'Phôi nhựa 1.60 MR-8 có nguồn gốc từ đâu?',
      answer:
        'MR-8 là thế hệ monomer quang học cao cấp do tập đoàn Mitsui Chemicals (Nhật Bản) phát triển, nổi bật với độ dẻo dai chịu lực và chỉ số Abbe 41 sắc nét.',
    },
    {
      question: 'Gọng khoan bắt ốc có bắt buộc phải dùng tròng 1.60 MR-8 không?',
      answer:
        'Nên ưu tiên 1.60 MR-8 (hoặc 1.67 MR-7) vì nhựa 1.56 phổ thông rất giòn, dễ rạn nứt chân chim quanh lỗ ốc chỉ sau vài tháng sử dụng.',
    },
    {
      question: 'Tròng Rocky 1.60 MR-8 Aspheric giá bao nhiêu?',
      answer:
        'Dòng Rocky 1.60 MR-8 Aspheric có giá bán lẻ niêm yết từ 790.000 đ (đã gồm công cắt mài) và bảo hành lớp phủ SHMC 12 tháng.',
    },
  ],

  'do-loan-thi-la-gi-cach-chon-trong-cho-nguoi-loan-cao': [
    {
      question: 'Độ loạn thị CYL trên 2.00D có cắt lấy liền được không?',
      answer:
        'Hầu hết tròng cắt sẵn tại tiệm chỉ có dải loạn đến -2.00D. Nếu bạn loạn từ -2.25D đến -6.00D, nên đặt gia công riêng tại Lab RX Freeform trong 24-48 giờ để đảm bảo đúng độ và ít méo hình.',
    },
    {
      question: 'Tại sao người loạn thị hay bị chói đèn xe vào ban đêm?',
      answer:
        'Do giác mạc có độ cong lệch trục nên tia sáng đèn pha LED dễ bị kéo vệt dài. Chọn tròng có lớp phủ SHMC hoặc DriveShield Ruby AR giúp giảm chói và tăng tương phản rõ rệt.',
    },
    {
      question: 'Nếu lắp sai góc trục AXIS khi cắt kính loạn sẽ bị sao?',
      answer:
        'Lắp lệch trục AXIS làm hình ảnh bị nghiêng, méo cạnh khung cửa và gây nhức hốc mắt, căng trán rất nhanh khi đọc chữ hoặc lái xe.',
    },
  ],

  'can-lech-hai-mat-chon-trong-kinh-nhu-the-nao': [
    {
      question: 'Hai mắt lệch nhau 2 độ nên chọn chiết suất nào?',
      answer:
        'Bạn nên chọn chiết suất 1.60 MR-8 hoặc 1.67 Aspheric kết hợp gọng kích thước vừa (46-50mm) để hai bên tròng mỏng cân đối, tránh làm nghiêng sống mũi.',
    },
    {
      question: 'Có nên hạ độ mắt cận nặng xuống cho bằng mắt nhẹ không?',
      answer:
        'Không nên tự ý hạ độ quá mức vì mắt nặng sẽ tiếp tục nhìn mờ và gây mất cân bằng thị giác hai mắt. Hãy cắt đúng độ bác sĩ chỉ định hoặc đặt Lab RX tối ưu độ dày.',
    },
    {
      question: 'Trung tâm Lab RX có hỗ trợ cân bằng độ dày hai mắt lệch độ cao không?',
      answer:
        'Có. Trung tâm CanRx Freeform của Rocky Lens hỗ trợ tính toán tối ưu độ dày tâm-mép cho các đơn kính lệch độ phức tạp trong 24-48 giờ.',
    },
  ],

  'kinh-can-nang-tren-6-do-chon-trong-167-hay-174': [
    {
      question: 'Cận 7 độ chọn tròng 1.67 có bị dày lắm không?',
      answer:
        'Nếu bạn phối với gọng nhựa Acetate viền vừa size 46-49mm, tròng 1.67 vẫn rất gọn đẹp. Tuy nhiên nếu thích gọng thanh mảnh hơn hoặc cận từ 8 độ trở lên, 1.74 sẽ mỏng hơn rõ rệt.',
    },
    {
      question: 'Tròng chiết suất 1.74 có lắp được gọng khoan không viền không?',
      answer:
        'Không khuyến khích. Phôi 1.74 cứng nhưng không dẻo bằng 1.60 MR-8 nên dễ mẻ lỗ ốc khi khoan; người cận nặng trên 6 độ nên dùng gọng nguyên viền để bảo vệ mép tròng.',
    },
    {
      question: 'Tròng Rocky 1.74 siêu mỏng giá bao nhiêu?',
      answer:
        'Dòng Rocky 1.74 Ultra High Index có giá niêm yết tham khảo khoảng 3.680.000 đ (đã gồm công cắt mài) và bảo hành lớp phủ 12 tháng.',
    },
  ],

  'khoang-cach-dong-tu-pd-sai-lech-anh-huong-ra-sao': [
    {
      question: 'Khoảng cách đồng tử PD trung bình của người lớn là bao nhiêu?',
      answer:
        'PD của người trưởng thành thường dao động từ 58mm đến 70mm. Kỹ thuật viên có thể đo tổng PD hoặc đo riêng từng bên mắt (Mono PD) để lắp kính chuẩn nhất.',
    },
    {
      question: 'Đeo kính bị lệch tâm PD có làm tăng độ cận không?',
      answer:
        'Lệch tâm PD tạo ra hiệu ứng lăng kính ngoài ý muốn khiến mắt phải điều tiết bù trừ liên tục, gây nhức đầu, căng trán, nhìn mờ rìa và mỏi mắt kéo dài.',
    },
    {
      question: 'Khi nào cần chấm lại tâm mắt trên gọng mới?',
      answer:
        'Nên chấm tâm trực tiếp khi bạn đeo gọng kính mẫu lên mặt nếu bạn cận từ 3.00D trở lên, có độ loạn cao hoặc cắt kính đa tròng, kính chống mỏi Digital Relax.',
    },
  ],

  'trong-kinh-polycarbonate-159-co-ben-khong-ai-nen-dung': [
    {
      question: 'Tròng Polycarbonate 1.59 chống va đập tốt đến mức nào?',
      answer:
        'Polycarbonate có độ bền va đập cao gấp khoảng 10 lần nhựa 1.56 phổ thông, không vỡ thành mảnh sắc nhọn khi gặp lực va chạm mạnh nên rất an toàn cho trẻ em và thể thao.',
    },
    {
      question: 'Nhược điểm lớn nhất của tròng Polycarbonate 1.59 là gì?',
      answer:
        'Chỉ số Abbe của Polycarbonate chỉ khoảng 30 (dễ tán sắc nhẹ ở mép khi cận cao) và bề mặt dễ trầy hơn nếu không được phủ lớp cứng chống xước chất lượng cao.',
    },
    {
      question: 'Khi nào nên chọn 1.60 MR-8 thay cho Polycarbonate 1.59?',
      answer:
        'Nếu bạn cần kính đeo hằng ngày làm việc văn phòng, thiết kế đồ họa hoặc dùng gọng khoan thanh lịch cần độ trong cao (Abbe 41), 1.60 MR-8 là lựa chọn tối ưu hơn.',
    },
  ],

  'vien-thi-va-lao-thi-khac-nhau-the-nao-khi-cat-kinh': [
    {
      question: 'Người trẻ 25 tuổi đọc chữ gần bị nhức mắt có phải bị lão thị không?',
      answer:
        'Không. Lão thị thường chỉ bắt đầu sau tuổi 40. Người trẻ nhức mắt khi nhìn gần thường do viễn thị tiềm ẩn, loạn thị hoặc căng thẳng điều tiết trước màn hình.',
    },
    {
      question: 'Người bị viễn thị có bị lão thị khi qua tuổi 40 không?',
      answer:
        'Có, thậm chí người viễn thị thường cảm nhận triệu chứng lão thị sớm hơn người cận thị vì mắt vốn đã phải điều tiết nhiều hơn ở cả cự ly xa và gần.',
    },
    {
      question: 'Độ ADD trên đơn kính lão thị nghĩa là gì?',
      answer:
        'ADD (Addition) là độ cộng thêm vào vùng nhìn gần (thường từ +1.00D đến +3.00D) để hỗ trợ đọc sách và xem điện thoại rõ nét khi bước vào tuổi lão thị.',
    },
  ],

  'cong-nghe-phay-freeform-4k-trong-lab-rx-la-gi': [
    {
      question: 'Độ chính xác của công nghệ phay Freeform tại Lab RX Rocky là bao nhiêu?',
      answer:
        'Trung tâm CanRx Freeform phay trực tiếp trên mặt sau phôi tròng với dung sai dưới 0.01D, mở rộng vùng nhìn rõ và giảm tối đa méo hình ngoại vi.',
    },
    {
      question: 'Đặt gia công tròng Freeform Lab RX mất bao lâu thì nhận được kính?',
      answer:
        'Thời gian hoàn thiện đơn Lab RX tại Rocky Lens thông thường từ 24 đến 48 giờ đối với hệ thống cửa hàng mắt kính đối tác trên toàn quốc.',
    },
    {
      question: 'Phạm vi độ khúc xạ tối đa mà Lab RX nhận đặt đánh là bao nhiêu?',
      answer:
        'Lab RX nhận gia công dải độ cầu SPH từ -20.00D đến +10.00D, độ loạn CYL đến -6.00D và lăng kính Prism đến 10Δ.',
    },
  ],

  'phan-biet-bluecut-uv420-va-bluecontrol-chon-loai-nao': [
    {
      question: 'BlueCut UV420 và Smart BlueControl loại nào ít bóng xanh khi chụp ảnh hơn?',
      answer:
        'Rocky Smart BlueControl dùng lớp phủ Crystal Sapphire giúp giảm tối đa bóng phản xạ xanh tím trên mặt kính khi họp Zoom, livestream hoặc chụp ảnh.',
    },
    {
      question: 'Dân thiết kế đồ họa nên chọn BlueCut UV420 hay Smart BlueControl?',
      answer:
        'Cả hai đều giữ độ trong cao, trong đó BlueCut UV420 Pure Clear đạt độ truyền quang 99.8% không ám vàng, rất hợp cho công việc cần chuẩn màu 100%.',
    },
    {
      question: 'Giá chênh lệch giữa BlueCut 1.56 và Smart BlueControl 1.61 là bao nhiêu?',
      answer:
        'Rocky 1.56 BlueCut SHMC niêm yết từ 560.000 đ, còn Rocky 1.61 ASP Smart BlueControl niêm yết từ 886.000 đ (đã gồm công cắt mài và bảo hành 12 tháng).',
    },
  ],

  'trong-kinh-chong-moi-dieu-tiet-digital-relax-cho-ai': [
    {
      question: 'Tròng Digital Relax (+0.60 ADD) dành cho độ tuổi nào?',
      answer:
        'Dòng Rocky Digital Relax thiết kế chuyên cho người trẻ từ 18 đến 38 tuổi làm việc máy tính, điện thoại từ 6-10 tiếng mỗi ngày hay bị mỏi mắt về chiều.',
    },
    {
      question: 'Đeo tròng Digital Relax có bị chóng mặt như kính đa tròng không?',
      answer:
        'Không. Mức cộng +0.60 ADD ở vùng dưới rất nhẹ và chuyển tiếp mượt nên hầu hết người trẻ làm quen ngay trong 1-2 ngày đầu.',
    },
    {
      question: 'Người chưa có độ cận (0 độ) có cắt tròng Digital Relax được không?',
      answer:
        'Có thể đặt cắt với độ nhìn xa 0.00D để tận dụng vùng hỗ trợ điều tiết +0.60 ADD và lọc ánh sáng xanh khi ngồi màn hình kéo dài.',
    },
  ],

  'lop-phu-nano-shmc-la-gi-tac-dung-chong-choi-truot-nuoc': [
    {
      question: 'Góc trượt nước >115° trên lớp phủ Nano SHMC có ý nghĩa gì?',
      answer:
        'Góc tiếp xúc càng lớn thì lực căng bề mặt giúp giọt nước mưa co tròn lại và lăn tuột đi nhanh chóng (hiệu ứng lá sen), không bị loang thành mảng mờ trên kính.',
    },
    {
      question: 'Độ truyền quang 99.8% của SHMC giúp ích gì cho mắt?',
      answer:
        'Giúp gần như toàn bộ ánh sáng hữu ích đi qua tròng thẳng tới mắt, giảm tối đa hiện tượng bóng ma và phản xạ ánh đèn gây chói.',
    },
    {
      question: 'Lớp phủ Nano SHMC của Rocky Lens được bảo hành bao lâu?',
      answer:
        'Toàn bộ tròng kính chính hãng phủ Nano SHMC Rocky Lens được bảo hành lớp váng phủ 12 tháng.',
    },
  ],

  'trong-kinh-khu-buc-xa-emi-la-gi-co-can-thiet-khong': [
    {
      question: 'Lớp phủ EMI trên tròng kính có tác dụng thực tế nhất là gì?',
      answer:
        'Tác dụng rõ rệt nhất của lớp EMI là khử tĩnh điện bề mặt, giúp tròng kính ít hút hạt bụi mịn trong không khí khi bạn đi xe máy hoặc lau kính hằng ngày.',
    },
    {
      question: 'Cắt tròng Rocky Lens có phải trả thêm tiền riêng cho lớp phủ EMI không?',
      answer:
        'Không. Lớp khử tĩnh điện EMI đã được tích hợp sẵn trong hệ thống màng phủ đa tầng Nano SHMC trên các dòng sản phẩm chính hãng của Rocky Lens.',
    },
    {
      question: 'Vì sao mặt kính bỗng nhiên bám bụi nhanh hơn sau vài năm sử dụng?',
      answer:
        'Khi lớp phủ ngoài bị hao mòn do tuổi thọ 2-3 năm hoặc do dùng dung môi mạnh lau kính, khả năng chống tĩnh điện suy giảm khiến bụi dễ bám hơn.',
    },
  ],

  'so-sanh-trong-doi-mau-khoi-tra-va-xanh-sapphire': [
    {
      question: 'Tròng đổi màu Khói Titan và Trà Hổ Phách màu nào dịu nắng gắt hơn?',
      answer:
        'Màu Khói Titan giảm ánh sáng đồng đều giữ màu thật tự nhiên rất hợp nắng trưa gắt, còn màu Trà Hổ Phách tăng độ tương phản cảnh vật rất tốt khi đi đường hoặc chơi thể thao.',
    },
    {
      question: 'Tròng đổi màu Xanh Sapphire khi vào trong phòng có bị xanh mãi không?',
      answer:
        'Không. Khi vào trong nhà không có tia UV, lớp phủ Spin-Coating trên dòng Rocky Trendy và Chameleon sẽ nhả về trạng thái trong suốt để làm việc bình thường.',
    },
    {
      question: 'Rocky Lens có những dòng tròng đổi màu nào?',
      answer:
        'Rocky Lens có các dòng Rocky Trendy Photochromic (Khói, Trà), Rocky Smart đổi màu và bộ sưu tập 7 màu thời trang Rocky Chameleon.',
    },
  ],

  'di-xe-may-ban-dem-troi-mua-chon-trong-kinh-nao-an-toan': [
    {
      question: 'Có nên đeo kính râm hoặc kính Polarized để chống chói đèn pha ban đêm không?',
      answer:
        'Tuyệt đối không. Kính râm và Polarized làm giảm lượng ánh sáng vào mắt khiến tầm nhìn đêm tối đi nguy hiểm; ban đêm chỉ nên dùng tròng trong suốt chống chói như DriveShield Ruby.',
    },
    {
      question: 'Tròng DriveShield chống chói đèn pha LED theo cơ chế nào?',
      answer:
        'Lớp phủ Ruby AR Multi-Matrix lọc chọn lọc dải sáng chói 440-460nm từ đèn pha LED ngược chiều, đồng thời giữ độ tương phản cao cho vạch đường và biển báo.',
    },
    {
      question: 'Tròng Rocky DriveShield giá bao nhiêu?',
      answer:
        'Dòng Rocky DriveShield niêm yết 1.000.000 đ cho bản 1.56 ASP và 1.696.000 đ cho bản 1.61 MR-8 ASP (đã gồm công cắt mài).',
    },
  ],

  'chong-tia-uv400-va-uv420-bao-ve-mat-ngoai-troi-ra-sao': [
    {
      question: 'Tròng kính cận trong suốt có chống được tia UV không?',
      answer:
        'Các dòng tròng chất lượng cao như Rocky BlueCut UV420 và 1.60 MR-8 đều tích hợp sẵn khả năng chặn 100% tia cực tím UVA/UVB đến ngưỡng 400nm-420nm dù tròng hoàn toàn trong suốt.',
    },
    {
      question: 'UV420 khác gì so với chuẩn UV400 thông thường?',
      answer:
        'UV400 chặn tia cực tím đến 400nm, còn UV420 mở rộng ngưỡng lọc tới 420nm để chặn thêm phần rìa ánh sáng xanh tím năng lượng cao từ màn hình và mặt trời.',
    },
    {
      question: 'Vì sao kính râm tối màu không có màng UV400 lại nguy hiểm hơn không đeo kính?',
      answer:
        'Kính tối làm đồng tử mắt giãn to hơn; nếu thiếu màng lọc UV400, tia cực tím sẽ đi xuyên sâu vào thủy tinh thể và võng mạc với lượng nhiều hơn.',
    },
  ],

  'trong-kinh-hai-trong-invisible-la-gi-uu-nhuoc-diem': [
    {
      question: 'Hai tròng Invisible có nhìn rõ màn hình máy tính để bàn không?',
      answer:
        'Hai tròng Invisible chỉ có 2 vùng độ (xa và đọc gần 35-40cm) nên không thoải mái bằng kính đa tròng khi nhìn màn hình máy tính ở khoảng cách trung gian 60-80cm.',
    },
    {
      question: 'Mặt kính hai tròng Invisible có lộ đường vạch ngang như kính cũ không?',
      answer:
        'Không lộ rõ. Đường chuyển vùng trên Rocky Hai Tròng Invisible được làm mờ mịn giúp giữ vẻ ngoài tự nhiên gần như kính đơn tròng.',
    },
    {
      question: 'Giá tròng Rocky Hai Tròng Invisible là bao nhiêu?',
      answer:
        'Rocky Hai Tròng Invisible có giá bán lẻ niêm yết tham khảo từ 590.000 đ (đã gồm công cắt mài).',
    },
  ],

  'designer-nhiep-anh-chon-trong-kinh-khong-am-vang': [
    {
      question: 'Vì sao designer không nên chọn tròng chống ánh sáng xanh bị ngả vàng?',
      answer:
        'Tròng ám vàng làm sai lệch nhận diện cân bằng trắng và tông màu lạnh khi chỉnh sửa ảnh, thiết kế UI hoặc in ấn.',
    },
    {
      question: 'Dòng tròng nào của Rocky Lens chuẩn màu nhất cho dân thiết kế?',
      answer:
        'Rocky BlueCut UV420 Pure Clear (đặc biệt bản 1.61 MR-8 Abbe 41) đạt độ truyền quang 99.8%, lọc vùng hại 380-420nm mà vẫn giữ màu trắng trung thực.',
    },
    {
      question: 'Người làm đồ họa ngồi cạnh cửa sổ có nên dùng tròng đổi màu không?',
      answer:
        'Không nên dùng làm kính chỉnh màu chính, vì tia UV lọt qua cửa sổ có thể kích hoạt tròng hơi sậm nhẹ làm thay đổi độ sáng cảm nhận trên màn hình.',
    },
  ],

  'hoc-sinh-thieu-nien-choi-the-thao-nen-deo-trong-kinh-gi': [
    {
      question: 'Học sinh chơi bóng đá, bóng rổ nên đeo vật liệu tròng kính gì?',
      answer:
        'Nên chọn tròng Polycarbonate 1.59 hoặc phôi dẻo dai Mitsui MR-8 (1.60) kết hợp gọng thể thao dẻo có dây giữ để tránh vỡ tròng khi va chạm.',
    },
    {
      question: 'Trẻ đang kiểm soát cận thị bằng tròng D.I.M.S có chơi thể thao được không?',
      answer:
        'Hoàn toàn được. Tròng kiểm soát cận thị trẻ em như Rocky MyoControl D.I.M.S Kids sử dụng vật liệu an toàn cho sinh hoạt học đường và vận động ngoài trời.',
    },
    {
      question: 'Vận động ngoài trời bao nhiêu phút mỗi ngày giúp hạn chế tăng độ cận ở trẻ?',
      answer:
        'Các chuyên gia nhãn khoa khuyến khích trẻ hoạt động ngoài trời dưới ánh sáng tự nhiên khoảng 90 đến 120 phút mỗi ngày.',
    },
  ],

  'kinh-nghiem-cat-kinh-can-lan-dau-khong-bi-chat-song-mui': [
    {
      question: 'Đi đo mắt cắt kính lần đầu nên đi vào thời điểm nào trong ngày?',
      answer:
        'Nên đi đo mắt vào buổi sáng hoặc đầu giờ chiều khi mắt chưa bị căng thẳng điều tiết sau cả ngày nhìn màn hình, giúp kết quả đo chuẩn xác hơn.',
    },
    {
      question: 'Tại sao không nên chỉ dựa vào phiếu in máy đo khúc xạ tự động?',
      answer:
        'Máy đo tự động chỉ là bước tham khảo ban đầu. Bạn cần được chuyên viên thử gọng kính mẫu (Trial Frame) và đi lại thử 5-10 phút để tìm số độ êm nhất.',
    },
    {
      question: 'Khi nhận kính mới cần kiểm tra những giấy tờ gì?',
      answer:
        'Hãy kiểm tra vỏ bao tròng nguyên seal ghi đúng thông số, phiếu đo mắt có đủ SPH/CYL/AXIS/PD và thẻ bảo hành lớp phủ chính hãng 12 tháng.',
    },
  ],

  'cach-chon-gong-kinh-phu-hop-do-can-cao-che-vien-day': [
    {
      question: 'Người cận trên 5 độ nên chọn chiều rộng mắt gọng bao nhiêu mm?',
      answer:
        'Nên chọn gọng có chiều rộng tròng (Lens Width) từ 45mm đến 49mm dáng tròn, oval hoặc vuông bo góc để cắt bỏ bớt phần rìa dày nhất của tròng cận.',
    },
    {
      question: 'Chất liệu gọng nào giấu viền tròng dày tốt nhất cho người cận nặng?',
      answer:
        'Gọng nhựa Acetate nguyên viền dày 3-4mm hoặc gọng kim loại có vành nhựa lót bên trong (Windsor Rim) che viền dày tốt hơn hẳn gọng khoan hay xẻ cước.',
    },
    {
      question: 'Cận 6 độ phối gọng nhỏ 47mm dùng tròng 1.67 hay 1.74 hợp lý hơn?',
      answer:
        'Với gọng nhỏ 47mm bằng nhựa Acetate, chiết suất 1.67 đã rất gọn đẹp và tiết kiệm chi phí hơn nhiều so với 1.74.',
    },
  ],

  'kinh-bi-tuot-song-mui-dau-vanh-tai-cach-chinh-tai-nha': [
    {
      question: 'Tại sao kính mới đeo vài tháng lại hay bị tuột xuống sống mũi?',
      answer:
        'Thường do thói quen tháo kính bằng một tay làm doãng bản lề, đệm mũi silicon bám dầu mồ hôi trơn trượt hoặc đuôi càng sau tai bị thẳng ra.',
    },
    {
      question: 'Có nên tự bẻ gọng nhựa Acetate tại nhà khi bị chật tai không?',
      answer:
        'Không nên bẻ nguội gọng nhựa vì rất dễ gãy gập bản lề. Hãy mang ra cửa hàng kính mắt để thợ gia nhiệt nhẹ rồi uốn chỉnh chuẩn xác.',
    },
    {
      question: 'Bao lâu nên mang kính ra cửa hàng cân chỉnh gọng và thay ve mũi?',
      answer:
        'Nên mang kính đi siết ốc, vệ sinh siêu âm và cân chỉnh gọng định kỳ mỗi 6 tháng để giữ tâm quang học luôn khớp trước đồng tử.',
    },
  ],

  'deo-kinh-bi-hap-hoi-khi-deo-khau-trang-cach-khac-phuc': [
    {
      question: 'Cách đơn giản nhất để giảm mờ kính khi đeo khẩu trang là gì?',
      answer:
        'Gập nhẹ mép trên khẩu trang vào trong khoảng 0.5cm, bóp khít thanh nẹp mũi và đặt phần đệm mũi của gọng kính đè nhẹ lên mép trên khẩu trang.',
    },
    {
      question: 'Bôi kem đánh răng hoặc nước rửa chén lên kính có chống đọng sương được không?',
      answer:
        'Không nên. Các chất này chứa kiềm và hạt mài mòn gây hỏng lớp phủ Nano SHMC rất nhanh. Hãy dùng khăn hoặc dung dịch Anti-Fog chuyên dụng cho tròng phủ AR.',
    },
    {
      question: 'Lớp phủ Nano SHMC có giúp giảm mờ hơi nước không?',
      answer:
        'Có, bề mặt siêu kỵ nước giúp hơi sương tan và bay hơi nhanh hơn tròng thường, đặc biệt khi kết hợp giữ mặt kính sạch dầu tay.',
    },
  ],

  'tre-em-bao-nhieu-tuoi-nen-do-mat-dinh-ky-phong-can-thi': [
    {
      question: 'Nên cho trẻ đi khám mắt lần đầu vào lúc mấy tuổi?',
      answer:
        'Phụ huynh nên cho trẻ kiểm tra sàng lọc mắt lần đầu lúc 3 tuổi, kiểm tra lại trước khi vào lớp 1 (5-6 tuổi) và duy trì khám mỗi 6 tháng trong độ tuổi đi học.',
    },
    {
      question: 'Dấu hiệu sớm nào cho thấy trẻ có thể đang bị cận thị?',
      answer:
        'Trẻ hay nheo mắt khi nhìn TV hoặc bảng, cúi sát mặt xuống vở dưới 25cm, hay dụi mắt, nghiêng đầu khi đọc chữ hoặc ngại các trò chơi bắt bóng.',
    },
    {
      question: 'Khi trẻ tăng độ cận nhanh mỗi năm nên chọn giải pháp tròng nào?',
      answer:
        'Phụ huynh nên tham khảo bác sĩ nhãn khoa về tròng kiểm soát cận thị trẻ em công nghệ vi thấu kính D.I.M.S (như Rocky MyoControl Kids) kết hợp tăng thời gian ngoài trời.',
    },
  ],

  'thoi-quen-20-20-20-va-anh-sang-ban-hoc-bao-ve-mat': [
    {
      question: 'Quy tắc 20-20-20 bảo vệ mắt thực hiện cụ thể như thế nào?',
      answer:
        'Cứ sau 20 phút làm việc với màn hình hoặc đọc sách gần, hãy nhìn ra một vật ở khoảng cách tối thiểu 20 feet (khoảng 6 mét) trong ít nhất 20 giây.',
    },
    {
      question: 'Khoảng cách và ánh sáng màn hình máy tính chuẩn là bao nhiêu?',
      answer:
        'Nên đặt màn hình cách mắt 55-65cm, mép trên ngang hoặc thấp hơn tầm mắt 10-15° và luôn bật đèn phòng/đèn bàn 4000K-5000K cân bằng với độ sáng màn hình.',
    },
    {
      question: 'Ngoài quy tắc 20-20-20, dòng tròng nào hỗ trợ thêm cho người ngồi máy tính nhiều?',
      answer:
        'Bạn có thể kết hợp tròng lọc ánh sáng xanh UV420 hoặc dòng chống mỏi điều tiết Rocky Digital Relax (+0.60 ADD) nếu hay nhức mắt về chiều.',
    },
  ],

  'cach-phan-biet-trong-kinh-chinh-hang-co-vach-khac-laser': [
    {
      question: 'Làm sao kiểm tra nhanh tròng kính Rocky Lens chính hãng tại cửa hàng?',
      answer:
        'Kiểm tra bao bì nguyên seal ghi đúng dòng sản phẩm/chiết suất/độ trước khi mài, test giọt nước tròn trượt nhanh (>115°) của lớp SHMC và nhận phiếu bảo hành 12 tháng.',
    },
    {
      question: 'Đơn vị nào phân phối chính thức tròng kính Rocky Lens tại Việt Nam?',
      answer:
        'Rocky Lens (Canada Opticians) được phân phối độc quyền tại Việt Nam bởi Công ty TNHH Tầm Nhìn Sáng Việt Nam (MST: 0317323306).',
    },
    {
      question: 'Làm sao tra cứu cửa hàng đại lý Rocky Lens chính hãng gần nhà?',
      answer:
        'Bạn có thể nhắn Zalo hoặc gọi Hotline 0384 826 368 (Miền Nam) / 0968 202 265 (Miền Bắc), hoặc gửi tin nhắn qua trang Liên hệ trên website rockylens.com để được chỉ dẫn điểm bán ủy quyền.',
    },
  ],

  'sau-40-tuoi-bi-mo-khi-doc-gan-nen-dung-kinh-gi': [
    {
      question: 'Sau 40 tuổi mới bị mờ đọc gần nên cắt kính đọc sách hay kính đa tròng?',
      answer:
        'Nếu chỉ đọc sách ngắn lúc tối, kính đọc sách đơn tròng là đủ. Nếu bạn vẫn đi làm, dùng laptop, lái xe và xem điện thoại cả ngày, kính đa tròng Freeform HD tiện lợi hơn nhiều.',
    },
    {
      question: 'Có nên mua kính lão bán sẵn đồng giá ngoài chợ không?',
      answer:
        'Không nên, vì kính bán sẵn luôn đặt hai mắt bằng độ và tâm PD cố định, dễ gây nhức đầu và mỏi mắt nếu hai mắt bạn có chênh lệch độ hoặc kèm loạn thị.',
    },
    {
      question: 'Thời điểm nào cắt kính đa tròng dễ làm quen nhất?',
      answer:
        'Cắt ngay khi độ cộng ADD còn thấp (+1.00D đến +1.50D) giúp vùng nhìn trung gian-gần rộng rãi và người đeo thích nghi nhanh chỉ sau 3-5 ngày.',
    },
  ],

  'cach-bao-quan-kinh-trong-doi-mau-giu-do-nhay-sang-lau': [
    {
      question: 'Vì sao tròng đổi màu ít sậm khi ngồi bên trong xe ô tô?',
      answer:
        'Vì kính chắn gió ô tô thường đã dán phim cản tia UV từ bên ngoài, trong khi phân tử đổi màu thông thường kích hoạt dựa trên cường độ tia cực tím UV.',
    },
    {
      question: 'Nhiệt độ cao có làm tròng đổi màu bị hỏng hoặc đổi chậm không?',
      answer:
        'Có. Để kính trong cốp xe máy hoặc trên táp-lô ô tô nóng trên 60°C làm phân tử Spin-Coating lão hóa sớm, giảm độ nhạy sáng và dễ rạn lớp phủ.',
    },
    {
      question: 'Rửa kính đổi màu bằng nước gì để bền màu nhất?',
      answer:
        'Luôn xả bằng nước mát tự nhiên và dùng nước rửa kính chuyên dụng độ pH trung tính, thấm khô bằng khăn Microfiber sạch.',
    },
  ],

  'deo-kinh-can-khi-boi-loi-hay-chay-bo-nhung-luu-y-can-biet': [
    {
      question: 'Chạy bộ hoặc đạp xe ban ngày nắng gắt nên đeo tròng kính gì?',
      answer:
        'Nên chọn tròng phân cực Rocky Polarized Driving & Sports để chống lóa mặt đường nắng gắt, hoặc tròng đổi màu 1.60 MR-8 nếu chạy từ sáng sớm tới trưa.',
    },
    {
      question: 'Có nên đeo kính cận bình thường khi đi bơi không?',
      answer:
        'Không nên, vì nước clo hồ bơi làm hỏng lớp phủ Nano SHMC và kính dễ tuột rơi. Hãy dùng kính bơi có độ cận chuyên dụng.',
    },
    {
      question: 'Cách vệ sinh kính nhanh sau khi chạy bộ ra nhiều mồ hôi?',
      answer:
        'Xả qua nước mát ngay sau khi tập để rửa trôi muối mồ hôi ở khe ve mũi và ốc bản lề, rồi thấm khô nhẹ bằng khăn Microfiber.',
    },
  ],
};

export function getArticleFaqs(slug: string): FAQItem[] {
  return articleFaqMap[slug] || [];
}
