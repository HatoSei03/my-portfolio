# Art brief — Cây · Rễ · Nấm

Dec 15, 2026 @HatoSei

## Tổng quan

Brief gồm 49 asset (26 ưu tiên P0, 21 P1, 2 P2) và 40 khung hoạt hình; sau tối ưu, toàn bộ tranh của trải nghiệm Explorer nặng khoảng 1,5 MB.

Asset phục vụ website portfolio "Cây · Rễ · Nấm" gửi hội đồng AISS: người xem đi từ tán cây xuống thân, rễ, mạng nấm và hầm hạt giống, với một con bot đồng hành. Số khung hoạt hình được giữ rất ít vì mỗi chuyển động phải có việc để làm (dẫn đường, báo trạng thái hoặc kể chuyện).

Cách dùng:

- Vẽ theo thứ tự P0, rồi P1, rồi P2. Bản đầu chỉ cần P0; trong lúc chờ tranh, agent dùng hình khối tạm sạch sẽ.
- Danh sách chưa cố định hoàn toàn: số dự án, tên các ký ức (H04) và loại hoa (F03) sẽ khớp lại sau buổi phỏng vấn nội dung.
- Tranh tham khảo chỉ để lấy cảm giác. Không vẽ lại hay trace tác phẩm của người khác; bot là nhân vật gốc của bạn.
- Phần agent làm bằng code (nền, tông màu theo độ sâu, parallax, bản Low-carbon) không cần vẽ.

## Hướng nghệ thuật

Tranh vẽ tay mềm như bút sáp hoặc gouache: màu phẳng có hạt giấy, nét viền hơi lệch, nhân vật nhỏ giữa cây khổng lồ.

Đặc điểm cần giữ (rút từ bộ ảnh tham khảo của bạn):

- Chất liệu: màu tô phẳng, hạt từ cọ, mép màu không quá sắc; trông như vẽ tay trên giấy, không như đồ hoạ vector bóng.
- Tỉ lệ: người và bot rất nhỏ so với lá và cây, để nói rằng con người là một phần của hệ sinh thái.
- Khuôn mặt đơn giản: mắt chấm tròn, miệng một nét; má hồng là tuỳ chọn.
- Chi tiết duyên dáng: lấp lánh hình sao nhỏ trên tán; nhân vật "khoét" trong chiếc lá làm cửa sổ ký ức.
- Không khí: ấm, yên, tò mò; không ồn ào.

### Bảng màu khởi đầu

| Vai trò | Hex | Dùng cho |
| --- | --- | --- |
| Lá sáng | #A9C27E | Tán cây lớp trước, điểm nhấn |
| Lá olive | #5E7F3A | Tán lớp giữa, lá lớn |
| Xanh rừng | #2F5D3A | Nét viền, chữ trên nền sáng |
| Kem giấy | #F4ECD8 | Nền, thân bot, khung thoại |
| Hồng má | #F2B8A8 | Má, hoa nhỏ |
| Vàng mù tạt | #D9A93B | Đường viền nhấn, ánh sáng từ hạt |
| Nâu đất | #6B4A38 | Đất nông, thân cây |
| Nâu sâu | #3F2A20 | Đất sâu, rễ cũ |
| Teal hầm hạt | #23403A | Hầm hạt giống |
| Navy | #3A3A66 | Nhân vật người, một điểm nhấn lạnh |

Đây là gợi ý khởi đầu: bạn đổi hex tuỳ ý và giữ nguyên vai trò. Màu chữ trên nền do agent chọn và kiểm tra tương phản WCAG AA.

### Chuyển tông theo độ sâu

Độ sâu là độ tối và độ lặng. Mỗi khu vực được vẽ theo tông của nó; phần chuyển giữa các khu vực do agent làm bằng CSS.

1. Tán cây: kem ấm và xanh sáng, nhiều ánh sáng.
2. Thân và mặt đất: xanh vừa, nâu đất.
3. Rễ: nâu sáng ở gần mặt đất, sâu dần theo năm cũ.
4. Mạng nấm: nền tối, sợi sáng nhạt.
5. Hầm hạt giống: teal đậm, ánh vàng ấm toả từ các hạt.

### Nhân vật

Bot: sinh vật nhỏ cỡ hạt đậu, dáng như một hạt giống có hai lá non làm tai hoặc cánh; thân tròn mềm, mắt chấm, không mặc đồ. Hãy tránh thỏ trắng má hồng và các hình dáng quen thuộc trong tranh tham khảo để bot nhận ra là của riêng bạn. Biểu cảm cần có: vui, ngạc nhiên, ngượng, suy nghĩ, buồn ngủ, tự hào.

Hình đại diện (C08, tuỳ chọn): một nhân vật người rất nhỏ là bạn, xuất hiện dưới tán cây, cạnh rễ và bên kệ hạt giống.

## Quy cách kỹ thuật

Xuất PNG trong suốt, sRGB; cảnh rộng ở ×1,5 và vật nhỏ ở ×2 so với kích thước hiển thị, mỗi asset tối đa 16 màu.

### Kích thước và xuất file

- Cảnh rộng (tán cây, đường chân trời, thân, mặt đất, hầm hạt giống): vùng hiển thị tối đa 1200 px, xuất rộng 1800 px. Giữ nội dung quan trọng trong vùng an toàn 700 px ở giữa để cắt gọn trên điện thoại (màn hình 390 px).
- Vật nhỏ và nhân vật: xuất ×2 so với kích thước hiển thị ghi trong bảng asset.
- Icon, rễ, nấm và khung thoại: vẽ nét phẳng, agent sẽ chuyển thành SVG.

### Nét và màu

- Nét viền đều tay, khoảng 2 đến 3 px ở kích thước hiển thị (4 đến 6 px ở ×2). Lệch nhẹ là được, nhưng giữ nhất quán giữa các asset.
- Tối đa 16 màu mỗi asset, tô phẳng. Tránh chuyển màu mượt nhiều lớp, bóng mờ, phát sáng và viền nhoè: chúng khó nén và làm file nặng.
- Không vẽ chữ trong tranh. Chữ là HTML để trình đọc màn hình đọc được.
- Hạt giấy toàn site đã có ở G01; đừng nướng thêm nhiễu nặng vào từng asset.

### Khung hoạt hình

- 3 đến 6 khung mỗi vòng, cùng kích thước canvas, cùng điểm neo (chân nhân vật đặt cố định).
- Khung 01 phải là tư thế tĩnh đẹp nhất: đó là ảnh hiển thị khi bật Pause motion hoặc khi người xem chọn giảm chuyển động.
- Phát ở 6 đến 8 fps, nên khác biệt giữa các khung cần rõ, theo kiểu hoạt hình vẽ tay. Vòng lặp phải khớp từ khung cuối về khung đầu.
- Không chớp sáng hay nhấp nháy mạnh (WCAG 2.3.1: tối đa 3 lần chớp mỗi giây). Sấm bão thể hiện bằng đổi tông nhẹ, không loé sáng.

### Đặt tên và thư mục

- Ảnh tĩnh: `ID_ten-ngan.png`, ví dụ `D01_tan-sau.png`. Khung hoạt hình: `ID_ten-ngan_f01.png` đến `f06`.
- `art-src` chứa file gốc (không đưa lên web); `art-export` chứa PNG xuất ra để bàn giao.

### Tái sử dụng và mô tả

- Được lật ngang, phóng hoặc thu, xoay để dùng lại; không dùng bộ lọc đổi màu (cần tông khác thì vẽ riêng).
- Mỗi asset kèm một câu mô tả tối đa 15 từ để làm alt text; asset thuần trang trí ghi "trang trí".

## Ngân sách dung lượng

Tranh sau tối ưu đặt mục tiêu khoảng 1,5 MB cho cả Explorer, trong đó hầm hạt giống và tán cây chiếm hơn một nửa.

*Chart: Hầm hạt giống và tán cây chiếm hơn một nửa ngân sách tranh (ước tính của brief này · 8 khu vực, KB sau tối ưu)*

Cách chia: "Cổng vào, Reviewer" gồm B01, B02, G01, G02; "Bot và nhân vật" gồm C02 đến C08; "Gợi ý và phần kết" gồm G03 đến G06 và I01 đến I03. Trang đầu gồm cổng, Reviewer và bot đứng yên C02 (khoảng 140 KB tranh) để nằm trong mục tiêu 500 KB truyền tải của prompt; các khu vực còn lại tải dần khi cuộn.

## Danh sách asset

49 asset chia theo ưu tiên: P0 cần cho bản đầu, P1 nâng chất lượng, P2 chỉ làm nếu còn thời gian. Tiền tố của ID cho biết khu vực: G dùng chung, B cổng vào, C bot và nhân vật, D tán cây, E thân và mặt đất, F rễ, M mạng nấm, H hầm hạt giống, I phần kết.

### P0: vẽ trước (26 mục, 22 khung)

| ID | Khu vực | Asset | Hiển thị (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| G01 | Dùng chung | Hạt giấy: texture lặp liền mạch, xám trong suốt, phủ toàn site | 256×256 (lặp) | 1 |
| G02 | Dùng chung | Icon điều khiển vẽ tay ×6: Pause motion, Play motion, đổi chế độ, âm thanh, leo lên lại, menu | 32×32 mỗi icon | 1 |
| B01 | Cổng vào | Ba tranh nhỏ cho ba chế độ: Reviewer (chiếc lá có đồng hồ), Explorer (cánh cửa trong thân cây), Low-carbon (mầm dưới mặt trời nhỏ) | 160×160 mỗi tranh | 1 |
| B02 | Cổng vào | Cây thu nhỏ cho đầu trang Reviewer, nhận ra ngay là cây của site | 600×400 | 1 |
| C01 | Bot | Bảng thiết kế nhân vật bot (không đưa lên web): 3 góc nhìn, 6 biểu cảm, tỉ lệ, bảng màu | tuỳ ý | không có |
| C02 | Bot | Bot đứng yên: thở và chớp mắt; khung 1 là tư thế tĩnh | 160×160 | 4 · 6 fps |
| C03 | Bot | Bot đi hoặc bay xuống khi cuộn | 160×160 | 4 · 8 fps |
| C07 | Bot | Khung thoại vẽ tay, 2 kiểu (nói, nghĩ), co giãn được, không có chữ | 9-slice | 1 |
| D01 | Tán cây | Tán cây lớp sau: lá tối, cành lớn | 1200×700 | 1 |
| D02 | Tán cây | Tán cây lớp giữa | 1200×700 | 1 |
| D03 | Tán cây | Tán cây lớp trước: lá sáng, chừa chỗ cho lấp lánh | 1200×700 | 1 |
| D04 | Tán cây | Mây ×3 hình khác nhau | 300×140 mỗi hình | 1 |
| D05 | Tán cây | Mặt trời: đĩa và tia, tĩnh | 220×220 | 1 |
| D06 | Tán cây | Mưa: tile lặp liền mạch, chạy khi thời tiết là mưa | 400×400 | 4 · 8 fps |
| E01 | Thân và đất | Thân cây một đoạn dọc, có vân vỏ, ghép dọc liền mạch được | 360×900 | 1 |
| E04 | Thân và đất | Mặt đất: đường ngăn không khí và đất, cỏ, vài cỏ ba lá, chỗ bot hạ cánh | 1200×260 | 1 |
| F01 | Rễ | Rễ chính: một sợi dài ngoằn ngoèo làm trục timeline, nét hơi lệch | rộng 40, dài tuỳ ý | 1 |
| F02 | Rễ | Rễ nhánh ×8 kiểu ngắn, nối từ rễ chính tới từng mục | 160×80 mỗi kiểu | 1 |
| F03a | Rễ | Hoa nở cho Dự án và Kinh nghiệm (2 loại): nụ, nửa nở, nở; chạy một lần khi cuộn tới | 96×96 | 3 · 6 fps mỗi loại |
| M01 | Mạng nấm | Nấm nút ×5 kiểu: người, dự án, bài báo, cộng đồng, bạn đồng hành | 64×64 | 1 |
| M02 | Mạng nấm | Icon lăng kính ×5: XR, AI, participatory design, sustainability, empathy | 48×48 | 1 |
| M03 | Mạng nấm | Mẫu sợi nấm: 3 độ dày nét hơi lệch, làm chuẩn để agent dựng bằng SVG | tham chiếu | không có |
| H01 | Hầm hạt giống | Cảnh hầm: kệ trống, tông teal đậm, ánh vàng ấm | 1200×700 | 1 |
| H02 | Hầm hạt giống | Hạt ký ức đóng ×8 kiểu khác hình và màu | 64×96 mỗi hạt | 1 |
| H03 | Hầm hạt giống | Hạt mở ra, dùng chung cho mọi ký ức, chạy một lần | 200×200 | 4 · 8 fps |
| H04 | Hầm hạt giống | Tranh ký ức kiểu nhân vật "khoét" trong lá, khoảng 8 tranh; chủ đề chốt sau phỏng vấn, vẽ 3 tranh đầu trước | 320×320 mỗi tranh | 1 |

### P1: nâng chất lượng (21 mục, 18 khung)

| ID | Khu vực | Asset | Hiển thị (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| G03 | Dùng chung | Lấp lánh: sao 4 cánh ×3 cỡ; nhấp nháy bằng độ mờ, không cần khung | 12 đến 28 | 1 |
| G04 | Dùng chung | Gợi ý cuộn: mầm nhỏ nghiêng đầu báo "cuộn xuống" | 48×64 | 3 · 6 fps |
| G05 | Dùng chung | Ảnh chia sẻ (OG): cảnh tĩnh cây và bot, không tải khi xem trang | 1200×630 | 1 |
| G06 | Dùng chung | Favicon: mầm cây | 512×512 | 1 |
| C04 | Bot | Bot mở hạt giống, chạy một lần | 200×200 | 5 · 8 fps |
| C05 | Bot | Bot biểu cảm tĩnh ×6: vui, ngạc nhiên, ngượng, suy nghĩ, buồn ngủ, tự hào | 160×160 mỗi tư thế | 1 |
| C06 | Bot | Bot ngủ, hiện khi bật Pause motion | 160×160 | 1 |
| C08 | Bot | Hình nhỏ đại diện bạn, 3 tư thế tĩnh: đứng dưới tán, đi cạnh rễ, ngồi bên kệ hạt | 120×160 mỗi tư thế | 1 |
| D07 | Tán cây | Mây bão ×2, không tia chớp, không loé sáng | 360×180 | 1 |
| D08 | Tán cây | Lá bay trong gió ×3 hình lá nhỏ (chuyển động bằng CSS) | 48×48 | 1 |
| D09 | Tán cây | Tán cây khô hạn: lớp trước thay thế, lá héo, vàng nhạt | 1200×700 | 1 |
| D10 | Tán cây | Đường chân trời thành phố tương lai 2D: xanh khói, mái xanh, một biểu tượng "vòng XR" của riêng bạn (nâng lên P0 nếu bạn có nội dung XR để kể) | 1200×200 | 1 |
| E02 | Thân và đất | Mấu cành ×6, điểm gắn nhãn kỹ năng | 120×80 | 1 |
| E03 | Thân và đất | Nhãn kỹ năng hình lá ×3 kiểu, co giãn được | 9-slice | 1 |
| F03b | Rễ | Hoa nở cho Bài báo và Giải thưởng (2 loại): nụ, nửa nở, nở | 96×96 | 3 · 6 fps mỗi loại |
| F04 | Rễ | Dấu thời tiết ×3 icon: bão, hạn, lũ | 64×64 | 1 |
| F05 | Rễ | Con giun làm con trỏ độ sâu (vạch năm do agent dựng bằng code) | 48×48 | 1 |
| H05 | Hầm hạt giống | Hạt không nảy mầm: 3 hạt héo tĩnh và hoạt cảnh héo, đất, mầm; chạy một lần | 160×160 | 4 · 6 fps |
| I01 | Phần kết | Dây leo "leo lên lại": dải dọc nối hầm lên tán | 200×600 | 1 |
| I02 | Phần kết | Thư lá: phong bì hình lá cho mục Contact | 240×240 | 1 |
| I03 | Phần kết | Lá CV: tờ giấy hình lá | 120×120 | 1 |

### P2: chỉ làm nếu còn thời gian (2 mục)

| ID | Khu vực | Asset | Hiển thị (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| D11 | Tán cây | Nước lũ: dải nước ở mặt đất khi thời tiết là "lũ" | 1200×200 | 1 |
| F06 | Rễ | Vật chôn dưới đất ×6 làm cột mốc thời kỳ: đá cuội, hạt dẻ, chìa khoá cũ, hoá thạch lá, v.v. | 96×96 mỗi vật | 1 |

## Hoạt hình theo khung

Tổng cộng 40 khung ở 9 hoạt cảnh, tất cả chạy 6 đến 8 fps và chỉ chạy khi có lý do. Năm hàng đầu là P0, bốn hàng sau là P1.

| ID | Chuyển động | Khung | fps | Kiểu | Khi nào chạy |
| --- | --- | --- | --- | --- | --- |
| C02 | Bot thở, chớp mắt | 4 | 6 | Lặp hữu hạn | Khi bot trong khung nhìn, tối đa 3 vòng |
| C03 | Bot đi hoặc bay xuống | 4 | 8 | Lặp | Chỉ khi người xem đang cuộn |
| D06 | Mưa | 4 | 8 | Lặp | Khi thời tiết là mưa và nằm trong khung nhìn |
| F03a | Hoa nở, 2 loại | 6 | 6 | Một lần | Khi rễ vào khung nhìn |
| H03 | Hạt mở ra | 4 | 8 | Một lần | Khi bấm hạt hoặc bot tới điểm dừng |
| G04 | Gợi ý cuộn | 3 | 6 | Lặp hữu hạn | Khi chưa cuộn sau vài giây, dừng sau 2 vòng |
| C04 | Bot mở hạt giống | 5 | 8 | Một lần | Khi bot tới một hạt ký ức |
| F03b | Hoa nở, 2 loại | 6 | 6 | Một lần | Khi rễ vào khung nhìn |
| H05 | Hạt héo thành mầm | 4 | 6 | Một lần | Khi tới hạt không nảy mầm |

Quy tắc chung: khung 1 luôn là tư thế tĩnh; mọi hoạt cảnh dừng khi người xem bật Pause motion; vòng lặp tự chạy lâu hơn 5 giây luôn có cách tạm dừng.

## Gói tối thiểu khi ít thời gian

Nếu hạn nộp hồ sơ gấp, 20 mục và 11 khung hoạt hình là đủ để site đẹp và dùng được.

- Dùng chung và cổng vào: G01, G02, B02 (cổng dùng nút chữ thay cho B01).
- Bot: C01, C02, C07 (bot di chuyển giữa các điểm dừng bằng CSS, bỏ C03).
- Tán cây: D01, D03, D05 (bỏ lớp giữa D02; các kiểu thời tiết chỉ đổi tông bằng CSS, bỏ mây và mưa).
- Thân và đất: E01, E04.
- Rễ: F01, F02, và F03a rút gọn còn 1 loại hoa, 3 khung.
- Mạng nấm: M01, M02 (sợi nấm agent dựng theo nét mặc định, bỏ M03).
- Hầm hạt giống: H01, H02 chỉ 4 kiểu hạt, H03, H04 chỉ 3 tranh ký ức.

Để tiết kiệm công sức, hãy lật ngang, phóng hoặc thu và xoay để dùng lại (ví dụ nhánh rễ, lá, hạt). Thêm D10 nếu bạn muốn kể hướng XR ngay từ bản đầu.

## Phần agent làm bằng code (không cần vẽ)

Những thứ sau do agent dựng, nên bạn chỉ vẽ nhân vật, cây và vật thể:

- Nền trời và đất: màu CSS cộng lớp hạt giấy G01, chuyển tông dần theo độ sâu.
- Mạng nấm: nền tối và các sợi nối dựng bằng SVG theo nét mẫu M03.
- Thước năm bên lề rễ và vị trí con giun F05.
- Lấp lánh nhấp nháy bằng độ mờ, tán cây đung đưa nhẹ, lá bay trong gió, đổi tông khi thời tiết đổi.
- Hiệu ứng parallax khi cuộn.
- Ghép sprite sheet, nén sang AVIF hoặc WebP, chuyển nét phẳng sang SVG, lắp alt text.
- Bản Low-carbon: agent tự tạo phiên bản 2 tông hoặc dithering từ tranh của bạn, bạn không cần vẽ thêm.

## Quy trình bàn giao và checklist

Bàn giao theo sáu lô để agent dựng site với tranh thật sớm và đo dung lượng từng lô.

1. Bạn vẽ một lô và xuất PNG vào `art-export` theo quy tắc đặt tên.
2. Gửi lô cho agent, kèm một câu mô tả (alt text) cho mỗi asset.
3. Agent tối ưu (AVIF, WebP, SVG, sprite sheet), đo dung lượng từng asset và báo asset nào vượt 1,5 lần ngân sách khu vực để bạn đơn giản hoá. Agent không tự giảm chất lượng ngầm.
4. Agent lắp vào bản preview và chụp ảnh mobile, desktop cho bạn xem.
5. Bạn phản hồi bằng ảnh chụp và một câu; sửa xong thì sang lô tiếp theo.

### Checklist theo lô

- [ ] Lô 1, nền tảng: C01, G01, G02, B01, B02
- [ ] Lô 2, tán cây và bot: C02, C03, C07, D01, D02, D03, D04, D05, D06
- [ ] Lô 3, thân, rễ và nấm: E01, E04, F01, F02, F03a, M01, M02, M03
- [ ] Lô 4, hầm hạt giống: H01, H02, H03, H04 (3 tranh đầu)
- [ ] Lô 5, P1: G03 đến G06, C04 đến C06, C08, D07 đến D10, E02, E03, F03b, F04, F05, H05, I01 đến I03
- [ ] Lô 6, P2 (tuỳ chọn): D11, F06

### Cần chốt trước khi vẽ

- Bạn tự vẽ toàn bộ hay thuê một phần? 49 mục có thể chia lô cho nhiều người.
- Chủ đề của khoảng 8 tranh ký ức (H04) sẽ chốt sau buổi phỏng vấn nội dung. Gợi ý: lần đầu tò mò về giao diện, một thất bại, một người thầy, trải nghiệm XR đầu tiên, buổi co-design đầu tiên, quyết định nộp AISS.
- Trang Design notes ghi rõ tranh được tạo bằng Nano Banana 3 từ prompt của bạn rồi chọn lọc và hậu kỳ, kèm tên mô hình; nếu nhờ hoạ sĩ vẽ phần nào thì ghi tên và giấy phép của phần đó.

## Tạo tranh bằng Nano Banana 3

Toàn bộ 49 asset được chia thành 51 request (khoảng 150 ảnh con, 36 khung hoạt hình; 4 khung mưa dựng bằng code). Bạn dán prompt vào khung chat Gemini, tải ảnh về, rồi script hậu kỳ đưa ảnh về đúng quy cách của brief. Gọi API là lựa chọn phụ vì có tính phí.

| Bước | Việc | Kết quả |
| --- | --- | --- |
| 1 | ANCHOR: sinh 4 bản từ prompt chữ, chọn 1 bản | `refs/anchor.png`, ảnh khoá phong cách thay cho tranh tham khảo |
| 2 | C01: bảng nhân vật bot, đính kèm anchor | `refs/bot.png` |
| 3 | Lô 1 đến 6: dán prompt, đính kèm anchor và bot, lưu theo mã request | `art-src/pick/<REQ>.png` |
| 4 | `post.py process`: tách nền, cắt ô lưới, căn khung, tối đa 16 màu, xuất PNG8, WebP, AVIF, đo dung lượng | `art-export/` và `report.md` |
| 5 | `compose.py`: hạt giấy G01, tile mưa D06, ghép dọc thân cây E01, favicon G06 | tile liền mạch, không nhờ AI |

Các quy tắc giữ cho tranh đúng chất và đúng ngân sách:

- Không đưa tranh của hoạ sĩ khác vào Gemini. Phong cách được khoá bằng ảnh anchor do chính Gemini vẽ từ mô tả chữ.
- Khung hoạt hình sinh chung trong một ảnh lưới (ví dụ 4 khung nằm ngang) để nhân vật không đổi mặt giữa các khung; script báo cờ nếu hai khung giống hệt hoặc nhảy bất thường.
- Nano Banana 3 hỗ trợ nền trong suốt gốc. Ảnh nào không có kênh alpha thật bị bỏ qua và được vẽ lại trên nền magenta để tách bằng code.
- Prompt cấm hạt giấy, bóng và chuyển màu để ảnh nén được; hạt giấy chỉ có ở G01.
- Tạo ảnh bằng API tính phí và không có ở gói miễn phí; dán tay dùng hạn mức của gói Gemini bạn đang có.

Bộ công cụ đầy đủ (prompt, script, hướng dẫn) nằm trong `aiss-art-pipeline.zip`.
