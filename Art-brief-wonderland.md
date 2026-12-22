# Art brief: Thao in Wonderland (Explorer v2)

Dec 21, 2026 @HatoSei

## Tổng quan

Brief gồm 54 asset (31 P0, 19 P1, 4 P2) và khoảng 60 khung hoạt hình cho bản Explorer mới "Thao in Wonderland". Mục tiêu sau tối ưu: toàn bộ tranh của Explorer khoảng 2,2 MB, trang đầu dưới 500 KB.

Câu chuyện: Thảo chào người xem ở cổng, Seed bot ôm một hạt giống câu hỏi chạy vào cánh cửa nhỏ ở gốc cây, người xem rơi xuống lòng đất, gặp năm gốc rễ có cửa (năm project), rồi tới vườn hạt giống để gieo câu hỏi của chính mình. Trời đi từ sáng sớm pastel, qua hoàng hôn, vào đêm tím, rồi hửng bình minh ở vườn.

Cách dùng:

- Vẽ theo thứ tự P0, rồi P1, rồi P2. Trong lúc chờ tranh, agent dùng hình khối tạm.
- Câu chữ (câu hỏi trên cửa, lời thoại) chưa chốt. Tranh không chứa chữ nên không phải vẽ lại khi đổi câu.
- Tranh tham khảo chỉ để lấy cảm giác. Không vẽ lại hay trace tác phẩm của người khác.
- Phần agent làm bằng code (bầu trời chuyển màu, bóng đổ, ánh sáng theo con trỏ, rễ sáng dần, chuyển cảnh mây, bản Light path) không cần vẽ.

## Hướng nghệ thuật

Sách tranh bìa cứng làm bằng giấy cắt: mỗi vật là một mảnh giấy tô màu pastel, có viền giấy kem mỏng, xếp chồng thành nhiều lớp và chuyển động kiểu stop-motion.

Tham khảo: [The Silly Bunny](https://thesillybunny.co/) (Noomo), đã xem trực tiếp ngày 21/12. Lấy từ đó:

- Cảm giác sách tranh nhiều màu, nhân vật và vật như được cắt ra từ trang sách.
- Hoạt hình 2D kiểu stop-motion đơn giản, ít khung.
- Chuyển cảnh bằng mây: cảnh cũ lùi sau lớp mây, cảnh mới hiện ra từ mây.
- Nhân vật mời bấm: rê chuột vào Seed bot thì con trỏ đổi thành nhãn "click on me".
- **Sách pop-up:** cuốn sách mở ra khi cuộn, nhân vật và cây nấm đứng bật lên từ trang. Mình làm bản 2D: các mảnh giấy dựng lên bằng CSS 3D transform (chỉ transform và opacity), không dùng three.js.
- **Sticker viền trắng:** mây, mặt trời, nhãn chữ đều như sticker cắt có viền trắng dày. Mặt trời có khuôn mặt, ló lên sau đám mây.
- **Nút hình vé:** nút mua sách hình tấm vé vàng có răng cưa hai đầu, dán nghiêng nhẹ.
- **Vật nhỏ bay quanh:** bướm, chim nhỏ lượn ở mép màn hình.
- **Chữ:** tiêu đề in hoa đậm, xen một chữ nghiêng mềm màu khác (như "silly"). Mình làm tương tự bằng Fraunces đậm và Fraunces nghiêng.
- Không lấy: mô hình 3D, AR, nền tím xanh đậm bão hoà (mình giữ pastel), và các tracker như Google Tag Manager và Hotjar mà site đó tải.

Đặc điểm cần giữ:

- **Giấy cắt:** mỗi mảnh có viền giấy kem #FFFBF5 dày khoảng 4 px ở kích thước hiển thị, mép hơi lệch như cắt bằng kéo. Bóng đổ do agent làm bằng CSS, không vẽ vào tranh.
- **Chất liệu:** màu phẳng pastel, hạt bút sáp hoặc gouache nhẹ. Không bóng loáng như vector.
- **Lớp:** cảnh rộng tách thành 2 đến 3 lớp (sau, giữa, trước) để agent làm parallax.
- **Nhân vật:** tròn, mũm mĩm, mắt chấm, miệng một nét, má hồng. Thảo và Seed bot cao gần bằng nhau ở cổng, nhỏ dần so với rễ ở dưới lòng đất.
- **Màu nhận diện:** tím pastel (lá mầm của Seed bot) xuất hiện ở mọi cảnh: viền cửa, lá, con trỏ, hạt giống.
- **Không khí:** tươi, tò mò, dịu dàng. Ban đêm vẫn sáng sủa kiểu đêm trong sách thiếu nhi, không đen tối.

### Bảng màu

| Vai trò | Ngày | Đêm | Dùng cho |
| --- | --- | --- | --- |
| Nền giấy | Kem sữa #FFFBF5 | Tím than #2A2540 | Nền, viền giấy cắt (ngày) |
| Màu chính | Oải hương #C9B6F2 | #9C86DA | Lá Seed bot, viền cửa, hạt giống |
| Tím đậm nhấn | #A58BE0 | #7C66C2 | Nét chi tiết trên lá, bóng trong màu tím |
| Bạc hà | #BFEBD9 | #6FC2A9 | Cỏ, lá cây, rễ Hai-Lin |
| Xanh chanh nhạt | #D7F2B0 | #93C66A | Tán cây lớp trước, rễ Miva |
| Vàng bơ | #FFF0B3 | #F2D27C | Ánh nắng, đom đóm, rễ 3DGS |
| Xanh trời | #BFE3FF | #86B8E8 | Trời, mây, rễ JUJU |
| Hồng đào | #FFD3C2 | #E99C8C | Má, hoa, rễ LOGiT |
| Kem thân bot | #F6E9CF | #E2D2B4 | Thân Seed bot |
| Nét viền | Mận đậm #3E3552 | #3E3552 | Nét viền mọi tranh |

Mỗi gốc rễ và căn phòng project có một màu riêng: Hai-Lin bạc hà, Miva xanh chanh, 3DGS vàng bơ, JUJU xanh trời, LOGiT hồng đào. Màu chữ do agent chọn và kiểm tra tương phản WCAG AA.

### Chuyển tông theo cảnh

1. Cổng và tán cây: sáng sớm, kem, xanh trời, nắng vàng bơ.
2. Cú rơi: hồng đào hoàng hôn rồi tím (agent chuyển màu trời bằng CSS; vách hang vẽ 2 tông ngày và đêm).
3. Hall of Doors: đêm tím than, năm rễ sáng màu riêng.
4. Vườn hạt giống: tím than chuyển sang hồng bình minh ở chân trời.

### Chữ

Không vẽ chữ trong tranh. Chữ là HTML. Font đã chốt: tiêu đề Fraunces (trục Soft và Wonky), thân bài Nunito, cả hai tự host.

### Nhân vật

**Seed bot (người dẫn đường):** giữ nguyên thiết kế hiện tại: thân tròn màu kem, má hồng, mắt chấm, hai lá mầm trên đầu. Lá mầm đổi từ tím xám sang oải hương #C9B6F2 với gân #A58BE0. Thêm viền giấy kem như mọi vật khác.

**Thảo:** nhân vật người của bạn, phong cách tròn trịa cùng bộ với Seed bot. Trang phục có một chi tiết tím (khăn, kẹp tóc hoặc túi) để nối với Seed bot. Có một túi áo hoặc chậu cây nhỏ để Seed bot ló ra.

## Quy cách kỹ thuật

Xuất PNG trong suốt, sRGB; cảnh rộng ở ×1,5 và vật nhỏ ở ×2 so với kích thước hiển thị, mỗi asset tối đa 16 màu.

### Kích thước và xuất file

- Cảnh rộng: vùng hiển thị tối đa 1200 px, xuất rộng 1800 px. Giữ nội dung quan trọng trong vùng an toàn 700 px ở giữa để cắt gọn trên điện thoại 390 px.
- Vật nhỏ và nhân vật: xuất ×2 so với kích thước ghi trong bảng.
- Icon, rễ sáng và khung thoại: vẽ nét phẳng, agent chuyển thành SVG.

### Nét và màu

- Nét viền mận đậm #3E3552, khoảng 2 đến 3 px ở kích thước hiển thị. Lệch nhẹ là được, nhưng giữ nhất quán.
- Viền giấy kem khoảng 4 px bao ngoài nét viền.
- Tối đa 16 màu mỗi asset, tô phẳng. Tránh chuyển màu mượt, phát sáng vẽ sẵn và viền nhoè: ánh sáng do agent làm bằng CSS.
- Hạt giấy toàn site dùng G01 có sẵn; đừng nướng thêm nhiễu nặng vào từng asset.
- Asset có bản ngày và đêm thì vẽ hai bản riêng, cùng canvas, cùng vị trí (agent đổi qua lại bằng độ mờ). Không dùng bộ lọc đổi màu.

### Khung hoạt hình

- 3 đến 6 khung mỗi vòng, cùng kích thước canvas, cùng điểm neo (chân nhân vật cố định).
- Khung 01 là tư thế tĩnh đẹp nhất: dùng khi bật Pause motion hoặc khi người xem chọn giảm chuyển động.
- Phát ở 6 đến 8 fps, kiểu stop-motion: khác biệt giữa các khung rõ, cho phép mảnh giấy lệch nhẹ giữa các khung.
- Không chớp sáng mạnh (WCAG 2.3.1: tối đa 3 lần mỗi giây).

### Đặt tên và thư mục

- Ảnh tĩnh: `ID_ten-ngan.png`, ví dụ `H02_cua-hailin.png`. Bản đêm thêm `_night`. Khung hoạt hình: `ID_ten-ngan_f01.png` đến `f06`.
- `art-src` chứa file gốc (không đưa lên web); `art-export` chứa PNG xuất ra để bàn giao.

### Tái sử dụng và mô tả

- Được lật ngang, phóng, thu, xoay để dùng lại.
- Mỗi asset kèm một câu mô tả tối đa 15 từ để làm alt text; asset thuần trang trí ghi "trang trí".
- Tranh làm bằng AI phải ghi rõ trong Credits: tên model, ai viết prompt, cách chọn và chỉnh sau.

## Ngân sách dung lượng

| Khu vực | Ước tính sau tối ưu |
| --- | --- |
| Cổng (tải ngay) | 260 KB |
| Seed bot và Thảo | 320 KB |
| Tán cây | 330 KB |
| Cú rơi | 280 KB |
| Hall of Doors và đầu phòng | 520 KB |
| Vườn hạt giống | 330 KB |
| Dùng chung | 160 KB |
| **Tổng** | **khoảng 2,2 MB** |

Trang đầu chỉ tải cổng, Seed bot đứng yên và Thảo vẫy tay. Các khu vực khác tải dần khi cuộn tới.

## Danh sách asset

Tiền tố ID: G dùng chung, S Seed bot, T Thảo, B cổng, K tán cây, R cú rơi, H Hall of Doors và các phòng, V vườn hạt giống.

### P0: vẽ trước (31 mục)

| ID | Khu vực | Asset | Hiển thị (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| G02 | Dùng chung | Icon điều khiển ×7: Pause, Play, âm thanh bật, âm thanh tắt, light path, đóng, lên đầu trang | 32×32 mỗi icon | 1 |
| G03 | Dùng chung | Con trỏ: lá tím nhỏ (thường) và hạt giống tím (khi rê vào vật bấm được) | 32×32 mỗi kiểu | 1 |
| G04 | Dùng chung | Mây giấy cắt cho chuyển cảnh ×4 hình, bản ngày và đêm | 600×300 mỗi hình | 1 |
| G05 | Dùng chung | Khung thoại giấy cắt ×2 (nói, nghĩ), co giãn được | 9-slice | 1 |
| S00 | Seed bot | Tô lại bộ có sẵn với lá oải hương và viền giấy: 6 mặt, đứng yên 4 khung, đi 4 khung, ngủ | như bộ cũ (72 đến 160) | như bộ cũ |
| S01 | Seed bot | Bảng nhân vật cập nhật (không lên web): 3 góc nhìn, màu mới, tỉ lệ so với Thảo | tuỳ ý | không có |
| S02 | Seed bot | Vẫy tay chào | 160×160 | 4 · 6 fps |
| S03 | Seed bot | Ló ra từ túi áo hoặc chậu cây của Thảo | 160×160 | 3 · 6 fps |
| S04 | Seed bot | Ôm hạt giống tím và chạy | 160×160 | 4 · 8 fps |
| S05 | Seed bot | Rơi, hai lá mầm xoay như cánh quạt | 160×160 | 4 · 8 fps |
| S06 | Seed bot | Gõ cửa, chạy một lần | 160×160 | 3 · 8 fps |
| S07 | Seed bot | Ngồi trên lá, cười (mờ dần bằng CSS) | 160×160 | 1 |
| T01 | Thảo | Bảng nhân vật (không lên web): 3 góc nhìn, bảng màu, tỉ lệ | tuỳ ý | không có |
| T02 | Thảo | Bước ra và vẫy tay chào | 240×320 | 4 · 6 fps |
| T03 | Thảo | Ngồi dưới gốc cây, ngước nhìn bong bóng câu hỏi | 240×240 | 1 |
| B01 | Cổng | Cảnh đồng cỏ buổi sáng, cây lớn phía xa; 2 lớp (sau, trước) | 1200×700 | 1 |
| B02 | Cổng | Cửa lớn "Explore": cửa vòm gỗ viền lá tím; đóng và hé mở có ánh sáng | 320×420 mỗi trạng thái | 2 |
| B03 | Cổng | Cửa lá nhỏ "Light path"; đóng và hé mở | 160×220 mỗi trạng thái | 2 |
| K01 | Tán cây | Tán cây pastel 3 lớp (sau, giữa, trước) | 1200×700 mỗi lớp | 1 |
| K02 | Tán cây | Bong bóng câu hỏi ×3 hình và hoạt cảnh vỡ | 96×96 | 3 · 8 fps |
| K03 | Tán cây | Cửa nhỏ ở gốc cây; đóng và mở | 120×160 mỗi trạng thái | 2 |
| R01 | Cú rơi | Vách hang đất ghép dọc liền mạch, bản ngày và đêm | 1200×800 | 1 |
| R02 | Cú rơi | Đồ vật trôi ×6: kính VR, sổ phác thảo Miva, vé tới Jeju, ống nghe, căn phòng nhỏ xíu, lá đước | 160×160 mỗi vật | 1 |
| H01 | Hall of Doors | Sảnh rễ dưới lòng đất ban đêm, chừa chỗ cho 5 cửa | 1200×800 | 1 |
| H02 | Hall of Doors | 5 gốc rễ có cửa, mỗi rễ một màu và một kích thước; đóng và hé mở | 240×360 mỗi cửa, 2 trạng thái | 2 mỗi cửa |
| H03 | Hall of Doors | Vỏ hạt giống đã nứt ở đầu mỗi rễ ×5 màu | 64×64 mỗi vỏ | 1 |
| H04 | Hall of Doors | Mẫu sợi rễ sáng: 3 độ dày, để agent dựng bằng SVG từ rễ xuống vườn | tham chiếu | không có |
| V01 | Vườn | Luống đất ban đêm, chân trời hửng hồng; chỗ 5 sợi rễ đổ vào | 1200×600 | 1 |
| V02 | Vườn | Khay hạt giống và 6 hạt rời, mỗi hạt một hình | 320×160 khay, 48×48 mỗi hạt | 1 |
| V03 | Vườn | Hạt nảy mầm thành lá tím, chạy một lần | 128×160 | 5 · 8 fps |
| V04 | Vườn | 5 mầm nhỏ theo 5 màu rễ | 96×128 mỗi mầm | 1 |

### P1: nâng chất lượng (17 mục)

| ID | Khu vực | Asset | Hiển thị (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| G06 | Dùng chung | Lấp lánh và đom đóm: sao 4 cánh ×3 cỡ, chấm sáng ×2 | 12 đến 28 | 1 |
| G07 | Dùng chung | Túi hạt đo tài nguyên: 5 trạng thái, từ túi trống tới mầm lớn | 64×64 mỗi trạng thái | 1 |
| G08 | Dùng chung | Favicon: đầu Seed bot với lá tím | 512×512 | 1 |
| G09 | Dùng chung | Ảnh chia sẻ (OG): Thảo, Seed bot và cây ở cổng | 1200×630 | 1 |
| S08 | Seed bot | Gieo hạt và tưới nước, chạy một lần | 160×160 | 5 · 8 fps |
| S09 | Seed bot | Nhãn "click on me" dạng mảnh giấy treo | 120×48 | 1 |
| T04 | Thảo | Vẫy tay tạm biệt ở vườn (bản tĩnh) | 240×320 | 1 |
| K04 | Tán cây | Mặt trời có khuôn mặt ngủ hoặc cười, ló lên sau đám mây, viền sticker | 220×220 | 1 |
| K05 | Tán cây | Thành phố tương lai vẽ lại theo phong cách giấy cắt pastel (thay đường chân trời cũ) | 1200×200 | 1 |
| R03 | Cú rơi | Lá và cánh hoa trôi ×4 | 48×48 mỗi hình | 1 |
| H05 | Phòng | Tranh đầu phòng ×5, mỗi phòng một màu rễ: đước và lau sậy (Hai-Lin), hội đồng sinh vật (Miva), câu chữ biến thành căn phòng (3DGS), quầy hàng địa phương Jeju (JUJU), con đường từ bệnh viện về nhà (LOGiT) | 600×280 mỗi tranh | 1 |
| H06 | Phòng | Dấu "đã ghé": mầm nhỏ cắm cạnh cửa | 32×32 | 1 |
| H07 | Phòng | Hạt nhỏ "What I still wonder" | 24×24 | 1 |
| V05 | Vườn | Chiếc lá lớn cho Seed bot ngồi | 200×120 | 1 |
| V06 | Vườn | Thư lá (email) và lá CV vẽ lại theo phong cách mới | 160×160 mỗi vật | 1 |
| V07 | Vườn | Bình tưới nhỏ màu tím | 64×64 | 1 |
| B04 | Cổng | Nhãn gỗ nhỏ cho dòng "60-second version" | 200×60 | 1 |
| B05 | Cổng | Sách pop-up: bìa sách và trang mở đôi, để Thảo và Seed bot bật lên từ trang ở cổng | 900×560 trang mở, 450×560 bìa | 1 |
| G10 | Dùng chung | Nút hình tấm vé, răng cưa hai đầu, màu vàng bơ và oải hương, co giãn được | 9-slice | 1 |

### P2: chỉ làm nếu còn thời gian (4 mục)

| ID | Khu vực | Asset | Hiển thị (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| S10 | Seed bot | Biểu cảm bản đêm có viền tím nhạt quanh thân | 160×160 | 1 |
| R04 | Cú rơi | Seed bot vẫy tay khi rơi ngang đồ vật | 160×160 | 3 · 6 fps |
| H08 | Hall of Doors | Chìa khoá vàng bơ và hoạt cảnh mở khoá | 96×96 | 4 · 8 fps |
| V08 | Vườn | Bướm giấy bay quanh mầm | 48×48 | 4 · 8 fps |

## Đợt 3 (2026-12-22): cho flow "vào gốc cây rồi rơi"

Flow: Seed bot đứng cạnh Thảo → bấm vào bot hoặc gốc cây → bot chạy vào cửa → tối → sáng dần, nhìn từ trên xuống miệng hố bên trong gốc cây → bot nhảy vào → rơi.

| ID | Khu vực | Asset | Kích thước vẽ (px) | Khung · fps |
| --- | --- | --- | --- | --- |
| B07 | Cổng | Cửa vòm có mặt đồng hồ cho "The 60-second version": gỗ màu đào, mặt đồng hồ kem viền tím, tay nắm vàng; đóng và hé mở có ánh sáng. Cùng kiểu với B02 và cửa lá | 480×640 mỗi trạng thái | 2 |
| K03b | Tán cây | Gốc cây K03 với cửa mở, bên trong KHÔNG có cầu thang: thân cây rỗng, tối màu mận, thấy mép một cái hố tròn trên sàn. Giữ nguyên canvas, vị trí và cửa của K03 | bằng K03 | 1 |
| R07 | Cú rơi | Bên trong gốc cây nhìn từ trên xuống: vân gỗ và rễ bao quanh, giữa là miệng hố trong suốt đặt vừa R05. Thay nền trời ở đầu cú rơi | 1800×1200 | 1 |
| S12 | Seed bot | Nhảy xuống hố: ló đầu nhìn xuống, nhún, bật lên, rơi xuống nhìn từ trên. Bốn khung cùng canvas, cùng điểm neo | 320×320 mỗi khung | 4 · 8 fps |
| S13 | Seed bot | (Tuỳ chọn) Chạy nhanh ôm hạt, bước dài hơn S04, lá bạt về sau | 320×320 mỗi khung | 4 · 8 fps |
| B08 | Sách | Trang phải khi lật: trang phẳng và trang cong góc, hai hình cạnh nhau | theo hình đã vẽ | 2 |
| B09 | Sách | Mặt sau của trang vừa lật (trang trái), đủ góc cong và các lớp giấy | theo hình đã vẽ | 1 |

Trạng thái ngày 2026-12-22: đã nhận và đã dùng B05c, B08, B09, K03b, R07, S12, S13. **Còn thiếu B07** (cửa đồng hồ): trang đang dùng cửa vẽ bằng mã.

## Hoạt hình theo khung

| ID | Chuyển động | Khung | fps | Kiểu | Khi nào chạy |
| --- | --- | --- | --- | --- | --- |
| T02 | Thảo vẫy tay | 4 | 6 | Lặp hữu hạn | Khi vào trang, 2 vòng |
| S02 | Seed bot vẫy tay | 4 | 6 | Lặp hữu hạn | Ở cổng, 2 vòng |
| S03 | Seed bot ló ra | 3 | 6 | Một lần | Sau khi Thảo vẫy tay |
| K02 | Bong bóng vỡ | 3 | 8 | Một lần | Khi bấm bong bóng |
| S04 | Seed bot ôm hạt chạy | 4 | 8 | Lặp | Từ tán cây tới cửa gốc cây |
| S05 | Seed bot rơi | 4 | 8 | Lặp | Chỉ khi người xem đang cuộn qua cú rơi |
| S06 | Seed bot gõ cửa | 3 | 8 | Một lần | Khi bấm một cửa rễ |
| V03 | Hạt nảy mầm | 5 | 8 | Một lần | Khi người xem gieo câu hỏi |
| S08 | Seed bot gieo và tưới | 5 | 8 | Một lần | Cùng lúc với V03 |

Quy tắc chung: khung 1 luôn là tư thế tĩnh; mọi hoạt cảnh dừng khi bật Pause motion; vòng lặp tự chạy lâu hơn 5 giây luôn có cách tạm dừng.

## Gói tối thiểu khi ít thời gian

Nếu hạn gấp, 18 mục sau đủ để chạy trọn câu chuyện:

- Dùng chung: G02, G04, G05.
- Nhân vật: S00, S02, S05, S07, T02.
- Cổng và tán cây: B01, B02, K01 (chỉ lớp trước và lớp sau), K03.
- Cú rơi: R01, R02.
- Hall of Doors: H01, H02.
- Vườn: V01, V03.

Bong bóng câu hỏi, vỏ hạt và mầm theo màu có thể làm tạm bằng hình khối CSS.
