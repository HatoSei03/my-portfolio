<!-- Owner's original brief, verbatim (Vietnamese), received 2026-12-15 14:43 UTC. Do not edit. -->

# VAI TRÒ VÀ MỤC TIÊU
Bạn là art director kiêm creative developer. Hãy giúp tôi xây dựng website portfolio cá nhân để gửi hội đồng giáo sư chương trình Erasmus Mundus Joint Master "Artificial Intelligence for Sustainable Societies" (AISS). Site phải cho thấy thành tích, kinh nghiệm nghiên cứu và thiết kế của tôi đều hướng tới Sustainable HCI (đặc biệt VR/XR, empathy, participatory design). Site phải dễ thương, aesthetic, mang cá tính của tôi, và tự nó là một sản phẩm Sustainable HCI tốt.

Trả lời tôi bằng tiếng Việt. Nội dung site mặc định tiếng Anh (xác nhận ở Bước 1). Code, tên file, commit message bằng tiếng Anh.

# NGUYÊN TẮC LÀM VIỆC
1. Mục tiêu một câu trước tiên: site giúp tôi đạt điều gì, người xem (giáo sư, ít thời gian) nên làm gì sau khi xem. Mọi quyết định kiểm tra lại theo câu này.
2. Tham khảo để mượn CẢM GIÁC, không sao chép. Tuyệt đối không copy code, asset, hình, văn bản của site hay tác phẩm khác.
3. Chuyển động phải có việc để làm. Mỗi chi tiết trả lời được: nó phục vụ nội dung hay điều hướng nào?
4. Ship sớm: có bản chạy và deploy preview từ mốc đầu, lặp nhanh.
5. Đo trước khi sửa (dung lượng, CPU, khung hình rớt, Lighthouse), đừng đoán.
6. Việc nào chống lại 3 trình duyệt (Chrome, Safari, Firefox) quá lâu thì bỏ. Ý tưởng lớn làm trên branch riêng.
7. Không bịa nội dung về tôi: dự án, số liệu, giải thưởng, lời nhận xét. Thiếu thì để placeholder ghi rõ TODO và hỏi tôi.
8. Không greenwashing: chỉ khẳng định điều đã đo hoặc đã làm thật.

# BƯỚC 0 — CÀI ĐẶT VÀ CÔNG CỤ
a) Cài REA bằng `npx rea-agents setup`, chỉ từ nguồn chính thức: github.com/morluto/rea, rea.tools, gói npm `rea-agents` (có bản giả mạo). Sau khi cài cần restart agent; báo tôi và kiểm tra các tool REA đã xuất hiện. Nếu lỗi, báo lý do rồi làm tiếp không cần REA. REA là công cụ reverse engineering, chỉ dùng cho phân tích kỹ thuật ở Bước 2b, không dùng cho thiết kế.
b) Tìm trong skill đã cài và kho skill công khai các skill liên quan: CSS animation / scroll-driven animation, SVG, tối ưu ảnh và sprite sheet, accessibility (WCAG), web performance, sustainable web design / đo carbon. KHÔNG dùng Three.js, WebGL hay physics engine. Liệt kê skill tìm thấy kèm nguồn, chọn cái dùng và báo tôi. Không cài skill lạ khi chưa hỏi.
c) Tạo repo git, file quy tắc dự án (AGENTS.md hoặc CLAUDE.md) chứa toàn bộ luật ở Bước 5–8, và BUILD_LOG.md. Ghi vào BUILD_LOG: yêu cầu của tôi (nguyên văn), thay đổi, lý do, và chi phí đo được của từng quyết định thiết kế (KB, CPU). Dữ liệu này dùng cho trang Design notes.

# BƯỚC 1 — PHỎNG VẤN TÔI (một lượt, tối đa 8 câu, dùng công cụ hỏi nhiều lựa chọn nếu có)
- Tên, tagline; mục tiêu một câu của site khi gửi AISS.
- 3–5 dự án/kinh nghiệm nổi bật: vai trò, phương pháp (đặc biệt participatory/co-design, user study), kết quả, mối liên hệ tới sustainability, tư liệu hình ảnh. Có publication, research statement, CV không?
- VR/XR: tôi có prototype, demo, video hay nghiên cứu nào không? (quyết định phần "thành phố tương lai" chỉ là minh hoạ hay có liên kết/video demo)
- Ngôn ngữ site: English-only hay thêm Vietnamese.
- Giọng điệu của bot và mức hài hước.
- Nghệ thuật: tôi tự vẽ hay thuê, đã có asset nào, công cụ vẽ nào.
- Hosting/domain, hạn nộp hồ sơ.
- Ràng buộc đạo đức: ảnh cá nhân, dữ liệu người tham gia nghiên cứu cần ẩn danh.
Sau đó chốt câu mục tiêu một dòng và hỏi tôi xác nhận.

# BƯỚC 2 — NGHIÊN CỨU THAM KHẢO (xuất ra design brief tối đa 1 trang)
a) Đọc https://adamperlis.com/how-i-built-this/ để lấy quy trình: bắt đầu từ mục tiêu, mang reference, lấy cảm giác chứ không chép, một "signature thing", bỏ bản tệ nhanh.
b) Quan sát https://adamperlis.com/ và https://horanny.github.io/#about trong trình duyệt thật (site thứ hai là Gatsby có màn hình loader, fetch tĩnh không thấy nội dung). Lấy bài học tương tác: nút Skip intro, âm thanh tắt mặc định, nhân vật dẫn đường, nhịp và cá tính. Có thể dùng REA CÓ GIỚI HẠN để phân tích kỹ thuật (list_browser_targets, inspect_web_page, analyze_web_bundle), với các quy tắc: chỉ site công khai và đúng hai origin trên; hỏi tôi duyệt từng origin trước lần gọi đầu; quan sát trình duyệt của REA mặc định tắt và cần cấu hình REA_BROWSER_OBSERVE_ENABLED, REA_BROWSER_CDP_ENDPOINTS_JSON, REA_BROWSER_ALLOWED_ORIGINS_JSON trước khi khởi động REA, nếu chưa có thì hướng dẫn tôi hoặc chuyển sang DevTools/Playwright; đầu ra chỉ là ghi chú kỹ thuật và cảm giác tương tác, không lưu hay dùng lại code/asset/văn bản của họ.
c) Đọc tài liệu nền: Blevis (2007) "Sustainable Interaction Design"; W3C Web Sustainability Guidelines (Draft Note, chưa được W3C chính thức thông qua) phần UX design, media, animation, hosting; WCAG 2.2 (đặc biệt 2.2.2 và 2.3.3); Sustainable Web Design Model v4 và CO2.js; Low-tech Magazine (solar.lowtechmagazine.com); trang chương trình AISS (aissprogram.eu) để hiểu ưu tiên của hội đồng: sustainability, AI, participatory design.
d) Tôi sẽ gửi ảnh tham khảo phong cách vẽ. Chỉ dùng làm moodboard, không đưa vào site, không vẽ lại hay trace.
e) Kết thúc bằng design brief: mục tiêu một câu, 5–7 nguyên tắc cảm giác, 3 điều tránh.

# BƯỚC 3 — CONCEPT ĐÃ CHỐT: "CÂY – RỄ – NẤM"
Cổng vào "Bring Your Own Interface": người xem chọn 1 trong 3 chế độ, đổi được bất cứ lúc nào bằng công tắc ở góc, lựa chọn nhớ cục bộ (localStorage trong try/catch):
- Reviewer (60 giây): một trang tĩnh gọn gồm mục tiêu, 3 thành tích tiêu biểu hướng Sustainable HCI, cách tôi làm participatory/co-design, publications, CV, liên hệ, liên kết sang Explorer. Là HTML ngữ nghĩa đọc được khi không có JS hay animation.
- Explorer: trải nghiệm đầy đủ bên dưới.
- Low-carbon: cùng nội dung, không animation, ảnh nhẹ nhất.

Explorer là một trang cuộn dọc "đi xuống lòng đất":
- Tán cây (hiện tại và tương lai): cây qua các kiểu thời tiết, tagline, research statement. Ở xa là đường chân trời thành phố tương lai vẽ 2D, đại diện hướng nghiên cứu XR/Sustainable HCI (kèm liên kết hoặc video demo nếu tôi có, và giải thích ngắn tính đánh đổi của XR: ít tốn điện ở thiết bị nhưng cả hệ sinh thái và sản xuất thiết bị có dấu chân đáng kể).
- Thân cây: câu hỏi nghiên cứu, giá trị, kỹ năng.
- Rễ: timeline từ mới nhất đến cũ nhất. Mỗi rễ là một dự án/kinh nghiệm/bài báo/giải thưởng, theo cấu trúc case study HCI: bối cảnh, vấn đề, vai trò, phương pháp, quyết định và trade-off, kết quả/đánh giá, bài học. Thời tiết gắn với thử thách thật (bão, hạn, lũ) kèm cách tôi thích nghi.
- Mạng nấm: đồ thị cộng tác (đồng tác giả, mentor, cộng đồng, dự án) kèm bộ lọc "lăng kính": XR, AI, participatory design, sustainability, empathy. Làm bằng SVG, rút gọn khi lọc.
- Ngân hàng hạt giống ở đáy: các ký ức sớm nhất, nguồn gốc niềm đam mê nghiên cứu, kèm "hạt không nảy mầm" (thất bại và bài học).
- Cuối trang: nút "leo lên lại", Contact, CV, liên kết Design notes.

Bot đồng hành: nhân vật gốc (nhỏ, mềm, thiết kế cùng tôi), đi cùng người xem dọc đường xuống và mở từng "hạt ký ức". Mỗi điểm dừng một dòng ngắn, hài hước hoặc là ghi chú "lúc đó tôi nghĩ gì". Lời thoại soạn sẵn (không gọi LLM khi chạy), không che nội dung, tắt được.

# BƯỚC 4 — PHONG CÁCH NGHỆ THUẬT VÀ QUY TRÌNH ASSET
Phong cách: tranh vẽ tay mềm như bút sáp/gouache, không "quá digital"; nét viền hơi lệch, màu phẳng có hạt giấy; bảng màu xanh lá dịu (olive, sage, xanh rừng), kem, hồng má, vàng mù tạt làm điểm nhấn, một màu tối (navy hoặc nâu đất) cho đất và nhân vật; nhân vật nhỏ trong cây khổng lồ; mắt chấm tròn; lấp lánh hình sao nhỏ trên tán; có thể dùng hình "khoét" nhân vật trong lá làm cửa sổ ký ức. Bạn đề xuất bảng màu cuối cùng và kiểm tra tương phản WCAG AA.
Quy trình:
1. Ở M0 xuất "ART BRIEF": danh sách mọi asset (tên, kích thước hiển thị, số khung, ghi chú chuyển động) để tôi vẽ.
2. Dùng hình khối tạm sạch sẽ cho tới khi có tranh thật.
3. Nhận layer PNG @2x, tối ưu sang AVIF/WebP (SVG nếu nét phẳng), ghép sprite sheet. Giữ nguồn trong /art-src, không deploy.
4. Không tạo tranh bằng AI, không trace hay vẽ lại tranh tham khảo.
5. Một texture hạt giấy tileable dùng chung cho toàn site.
6. Ghi credit đầy đủ.

# BƯỚC 5 — QUY TẮC CHUYỂN ĐỘNG (bắt buộc)
1. Chuyển động chỉ để: phản hồi tương tác/báo trạng thái, dẫn đường và tạo chiều sâu khi cuộn, kể chuyện qua bot và thời tiết. Không dùng vòng lặp trang trí vô hạn.
2. Hoạt hình theo khung: 3–6 khung mỗi vòng, 6–8 fps, CSS `steps()` trên sprite sheet. Vòng lặp hữu hạn (dừng sau vài vòng hoặc tối đa 5 giây) hoặc chỉ chạy khi nằm trong khung nhìn/được tương tác.
3. Chỉ animate `transform` và `opacity`. Không animate layout (top/left/width/height). Không blur, shadow, filter, mix-blend trên lớp chuyển động. Dùng `will-change` tiết kiệm.
4. Hiệu ứng cuộn: CSS scroll-driven animations (`animation-timeline`) với fallback IntersectionObserver. Không scroll-jacking, không thư viện smooth-scroll.
5. Không autoplay video/GIF/Lottie. Không vòng lặp requestAnimationFrame khi rảnh. Tạm dừng khi tab ẩn hoặc phần tử ngoài khung nhìn.
6. Một nút "Pause motion" cho cả trang, dùng được bằng bàn phím. `prefers-reduced-motion` thì hiển thị khung tĩnh và tắt parallax. Kiểm tra WCAG 2.2.2 và 2.3.3.
7. Âm thanh mặc định tắt, chỉ phát sau khi người dùng chủ động bật.
8. Tối đa khoảng 3 phần tử hoạt hình cùng lúc trên màn hình.

# BƯỚC 6 — KỸ THUẬT
- Site tĩnh (Astro hoặc 11ty, bạn chọn và giải thích), TypeScript nhẹ, CSS; không Three.js/WebGL/physics engine.
- Nội dung tách thành dữ liệu (Markdown/YAML) để cập nhật dễ, kèm changelog.
- Font: một font hiển thị chữ viết tay (WOFF2, subset gồm cả ký tự tiếng Việt) và font hệ thống cho thân bài, self-host.
- Không tracker, cookie hay CDN bên thứ ba. Kiểm tra hosting xanh (Green Web Foundation).
- Ngân sách đề xuất (bạn đo rồi đề xuất điều chỉnh nếu cần, kèm lý do): trang vào ≤ ~500 KB truyền tải, JS ≤ ~50 KB gzip; toàn bộ Explorer tải dần theo cuộn, tổng ≤ ~3 MB; CPU gần như bằng 0 khi không có animation.
- Công cụ: Playwright (chụp ảnh, kiểm thử), CO2.js (ước lượng gCO₂e theo SWDM v4), Chrome DevTools (Performance, Paint flashing, FPS meter).

# BƯỚC 7 — YÊU CẦU SUSTAINABLE HCI VÀ ACCESSIBILITY (không thương lượng)
- WCAG 2.2 AA: tương phản, điều hướng bàn phím đầy đủ, focus nhìn rõ, alt text và mô tả text thay thế cho tranh, vùng chạm ≥ 44px, mobile-first (kiểm tra ở ~375px, không scroll ngang).
- Reviewer-first: người xem mới đọc được trong 60 giây mà không cần Explorer.
- Dùng checklist W3C WSG cho phần UX design, media, animation, hosting; ghi trạng thái từng mục (đã làm, một phần, chưa làm).
- Tinh thần Sustainable Interaction Design (Blevis): tái sử dụng và làm mới (nội dung dạng dữ liệu, changelog), và giải thích tác động tài nguyên của chính thiết kế.
- Hiệu năng mục tiêu: Lighthouse mobile ≥ 90 ở Performance và Accessibility; thử với CPU throttling 4x.

# BƯỚC 8 — TRANG "DESIGN NOTES" (footnote)
Liên kết ở chân trang. Nội dung:
1. "Informed by": Blevis (2007) Sustainable Interaction Design, W3C Web Sustainability Guidelines (nêu rõ là Draft Note, chưa được W3C thông qua), WCAG 2.2, Sustainable Web Design Model v4. Dùng cụm "informed by", không dùng "compliant với" các tài liệu bản nháp.
2. Số đo thật: dung lượng từng chế độ, ước lượng gCO₂e mỗi lượt xem (nêu rõ đây là ước lượng dựa trên lượng dữ liệu truyền tải, chưa phản ánh đầy đủ CPU/GPU), kết quả đo CPU/khung hình, điểm Lighthouse.
3. Bảng quyết định và trade-off: tính năng, chi phí đo được, lý do giữ, phương án đã bỏ.
4. Giới hạn: điều chưa làm được hoặc chưa đo.
5. Credits: nguồn cảm hứng, thư viện, font, hoạ sĩ, giấy phép.
Mọi số liệu lấy từ BUILD_LOG và đo thực tế, không điền từ phỏng đoán.

# BƯỚC 9 — QUY TRÌNH VÀ CỘT MỐC
Mỗi mốc có bản deploy preview, ảnh chụp mobile và desktop, số đo thật (KB, CPU rảnh, khung rớt, Lighthouse):
- M0: phỏng vấn, design brief, công cụ, repo, ART BRIEF.
- M1: khung site + design tokens + cổng 3 chế độ + trang Reviewer, đã deploy.
- M2: Explorer với tán/thân/rễ bằng placeholder + hiệu ứng cuộn.
- M3: mạng nấm + ngân hàng hạt giống + bot + nội dung case study.
- M4: thay asset thật, hoạt hình theo khung, đo ngân sách, sửa vượt ngưỡng.
- M5: accessibility, hiệu năng, test đa trình duyệt, trang Design notes, deploy chính thức, README.
Cuối mỗi mốc: (1) tóm tắt 3 dòng, (2) liệt kê điều CHƯA làm hoặc còn nghi ngờ, (3) hỏi tôi muốn chỉnh gì. Tôi phản hồi bằng ảnh chụp và một câu; hãy coi mỗi phản hồi là một bug report.

# TIÊU CHÍ HOÀN THÀNH
- Site chạy ở URL công khai, tốt trên mobile và desktop, cả ba chế độ hoạt động.
- Reviewer đọc xong trong khoảng 60 giây và thấy rõ thành tích hướng Sustainable HCI.
- Đạt ngân sách và các quy tắc ở Bước 5–7, kèm báo cáo đo.
- Design notes đủ và trung thực.
- Không còn placeholder TODO trong nội dung công khai (hoặc tôi đã đồng ý để lại).
- BUILD_LOG.md đầy đủ.

Bắt đầu từ Bước 0, rồi chuyển sang Bước 1 và hỏi tôi.
