# SIC (Smart Interior Consultant): project page draft (v1, 2026-12-17)

Sources read: `refs/Datathon_SIC_Proposal.pdf` (28-page proposal, Nov 2023), `refs/HKKTT_Pitch.pdf` (13-slide final pitch), `visualization/demo.mp4` (38 s, frames checked), 7 photos, and `src/data/profile.yaml` (current site text: "VietnamDatathon, First Prize; led a five-person team linking text-generated room images to IKEA product retrieval", 2023).

Nothing below is invented. Facts I could not check are marked **[Q#]**. Part 1 is the critique (Vietnamese), Part 2 is the page (plain English, about IELTS 6.5–7.0), Part 3 is the questions.

---

## Part 1. Phản biện (hội đồng AISS + HCI researcher)

### 1.1 Điểm mạnh
1. **Kết quả rõ ràng, có kiểm chứng bên ngoài.** Đội lọt Top 24 vòng bán kết, vào chung kết rồi giành Quán quân (First Prize, 50.000.000 VND) tại Vietnam Datathon 2023. Có ảnh chính thức của ban tổ chức.
2. **Có sản phẩm chạy được.** Video demo cho thấy một web app: người dùng gõ mô tả phòng (kể cả bằng tiếng Việt, ví dụ "Phòng ngủ nhỏ với giường màu trắng"), hệ thống tạo ảnh phòng rồi hiện danh sách sản phẩm IKEA tương ứng.
3. **Quy trình làm việc chuyên nghiệp.** Có timeline chi tiết, phân công theo người, đi từ khảo sát 5 bộ dữ liệu, chọn dataset, viết proposal, làm việc với mentor, đến code trong 24 giờ.
4. **Mầm của hướng nghiên cứu sau này.** Tạo cảnh nội thất từ văn bản (2023) dẫn tới khóa luận và bài SOICT 2025 về tạo cảnh nội thất 3D từ văn bản. Đây là một mạch kỹ thuật liên tục.

### 1.2 Vấn đề lớn nhất: độ phù hợp với AISS
SIC là công cụ **thương mại bán lẻ**. Kết luận của proposal ghi rõ mục tiêu là "increase the user experience of the products and increase sales". Tính năng "Get Insights" còn lưu prompt của người dùng để IKEA phân tích xu hướng. Một hội đồng về *sustainable societies* đọc dự án này sẽ hỏi: công cụ giúp mua *nhiều hơn* thì liên quan gì đến bền vững?

Có hai cách xử lý trung thực. Tuyệt đối không được greenwash, ví dụ viết "giúp giảm hàng trả lại / giảm lãng phí" khi không có dữ liệu.
- **Cách A (mình đề xuất):** trình bày SIC là dự án kỹ thuật và làm việc nhóm sớm. Phần reflection nói thẳng là lúc đó bạn thiết kế để tăng doanh số, còn bây giờ bạn sẽ đặt câu hỏi khác: gợi ý phối đồ với nội thất người dùng *đã có*, ưu tiên đồ cũ hoặc bền, và hỏi xem có cần mua không. Cách này biến điểm yếu thành bằng chứng về sự trưởng thành trong tư duy, và AISS đánh giá cao điều đó.
- **Cách B:** cân nhắc thay SIC bằng một dự án gần chủ đề hơn trong top 5. Ví dụ S:Tour (du lịch di sản và làng nghề, giải Nhất WebDev Adventure) hoặc LOGiT (chăm sóc sau xuất viện). Đây là quyết định của bạn **[Q1]**.

### 1.3 Lỗ hổng khác
1. **Vai trò chưa khớp.** Profile ghi "Led a five-person team". Nhưng bảng phân công trong proposal ghi Thảo phụ trách phần 6 (Performance Metrics) và 9 (Limitations), và là người nộp bài. Các phần Methodology và Core Functionality là của Khôi và Kiệt. Bạn là leader chính thức không, và trong 24 giờ code bạn làm phần nào (UI, prompt, mô hình, ghép nối) **[Q2]**?
2. **Phương pháp đổi giữa proposal và bản cuối.** Proposal dùng Stable Diffusion 2 (depth-conditional, img2img, upscaling, inpainting). Bản pitch cuối dùng SDXL base 1.0 và một mô hình classification fine-tune trên Roboflow để nhận dạng đồ nội thất trong ảnh. Site nên mô tả đúng bản đã làm. Cụ thể ảnh tạo ra được nối với sản phẩm IKEA thế nào: nhận dạng loại đồ trong ảnh rồi lọc dataset theo loại **[Q3]**?
3. **Chưa có đánh giá thật.** Proposal liệt kê nhiều metric (style matching accuracy, ease of use, generation time…), nhưng không có số đo nào. Site không được viết như thể đã đánh giá. Nếu có số liệu (ví dụ thời gian tạo ảnh, độ chính xác của classifier) thì đưa lên **[Q4]**.
4. **Dataset:** IKEA Products, giá tính bằng SAR, lấy từ website IKEA Saudi Arabia năm 2020 (bộ dữ liệu do ban tổ chức cung cấp, Dataset 4). Ảnh sản phẩm do nhóm tự thu thập và gán nhãn. Cần xác nhận cách thu thập ảnh **[Q5]**, vì câu hỏi bản quyền ảnh IKEA có thể bị hỏi.
5. **Prompt tiếng Việt:** demo nhận prompt tiếng Việt. Đó là do mô hình tự hiểu, hay nhóm có bước dịch sang tiếng Anh **[Q6]**? Nếu có bước dịch, đó là chi tiết HCI đáng nói (khả năng tiếp cận cho người dùng Việt).
6. **Quyền riêng tư:** tính năng lưu prompt để phân tích cho doanh nghiệp. Reflection nên có một câu về điều này.

### 1.4 Không được viết
- Không viết "sustainable", "reduces waste", "eco-friendly" cho SIC.
- Không viết "partnered with IKEA" hay "for IKEA". IKEA chỉ là bộ dữ liệu của cuộc thi. Nên ghi rõ: "an independent student project using a public IKEA product dataset, not affiliated with IKEA".
- Không viết "users loved it" hay "tested with users", vì không có user test.

### 1.5 Ảnh nên dùng
`champion.jfif` (ảnh chính thức "Quán quân" của ban tổ chức), một khung từ `demo.mp4` (prompt → ảnh phòng → danh sách sản phẩm), `working moment.jfif`. Ảnh `funny moment.jfif` (ngủ gục sau đêm code) hợp với tone vui nhẹ của site nếu bạn muốn, kèm một caption ngắn.

---

## Part 2. Project page draft (English, for the site)

> Written for option A in 1.2. If you choose option B, this page is not needed.

### Card summary
**SIC: Smart Interior Consultant**
At Vietnam Datathon 2023, our team of five built a web app in 24 hours: you describe a room in words, it generates an image of the room and lists matching furniture from an IKEA product dataset. We won First Prize. TODO: your role in one phrase [Q2].

(Short version: *Describe a room, get an AI image and a matching furniture list. First Prize, Vietnam Datathon 2023.*)

---

### SIC: Smart Interior Consultant
Vietnam Datathon 2023 · First Prize (champion) · Final round 17 December 2023 · TODO: organiser, city and theme [Q7]
TODO: role [Q2], team HKKTT, five members · Nov – Dec 2023
Tags: AI · Generative models · Interaction design

An independent student project using a public IKEA product dataset provided by the competition. It is not affiliated with IKEA.

#### The problem
Furnishing a room online is slow. Shoppers search item by item through thousands of products, and it is hard to imagine how pieces will look together or fit their style. Many people give up or make choices they are not happy with. We wanted a tool where people simply describe the room they want and see it.

#### My role
TODO [Q2]. From the proposal: I wrote the performance metrics and the limitations and future work sections, and submitted the proposal for the team.

#### What we built
- **From words to a room.** The user types a description, for example "a small bedroom with a white bed", in English or Vietnamese TODO: how Vietnamese was handled [Q6]. Stable Diffusion XL generates an image of the room.
- **From the room to products.** A classification model, fine-tuned on labelled IKEA product images with Roboflow, recognises the furniture in the generated image. The app then shows matching items from the dataset, with name, description, price, availability and a link. TODO: confirm how matching works [Q3].
- **Data.** We cleaned the competition's IKEA product dataset (removing records without a valid size or link), collected an image for each product and labelled the images to train the classifier TODO: confirm [Q5].
- **Process.** We compared five retail datasets, chose one, wrote a proposal, worked with a mentor for two weeks, then built and presented the app during the 24-hour final.

#### What we did not do
We did not test the app with users or measure how well the images matched what people asked for. Our proposal listed metrics for this, such as style-matching accuracy, ease of use and generation time, but there was no time to run them. TODO: add any real numbers [Q4].

#### What I learned
- **A clear demo matters.** In 24 hours, a simple flow that works (describe, see, shop) persuaded the judges more than a long feature list.
- **Plans change when you build.** Our proposal planned one set of models; the final app used a different one because it worked better in the time we had.
- **I would ask a different question today.** We designed SIC to help people buy more, faster, and to collect their prompts for business insights. Now I would ask whether the tool could help people use what they already have: suggest how to combine their existing furniture, show second-hand or long-lasting options, or simply ask if a new item is needed. I would also be more careful about storing what users type.
- **It started a longer path.** Generating interior scenes from text became the topic of my bachelor's thesis, where I moved from single images to 3D scenes.

TODO: one personal line about the team or the 24 hours [Q8].

#### Credits
Team HKKTT: TODO names as they want to be shown [Q9]. Models: Stable Diffusion XL base 1.0 (Stability AI, CreativeML Open RAIL++-M licence); Roboflow for classifier training. Dataset: IKEA products (Dataset 4, Vietnam Datathon 2023).

**Alt text (demo frame):** "The SIC web app: a text box with the prompt 'a modern changing room with wardrobe', a generated image of the room, and a grid of matching wardrobes."

---

## Part 3. Questions for you

Q1. Bạn giữ SIC trong top 5 (cách A) hay thay bằng dự án khác gần chủ đề hơn, ví dụ S:Tour hoặc LOGiT (cách B)?
Q2. Vai trò của bạn: có phải team leader chính thức không? Trong 24 giờ bạn làm phần nào (UI, prompt, mô hình, ghép nối, thuyết trình)?
Q3. Ảnh tạo ra được nối với sản phẩm IKEA thế nào: classifier nhận dạng loại đồ rồi lọc theo loại, hay có bước so khớp hình ảnh (ví dụ CLIP)?
Q4. Có số đo nào không (thời gian tạo ảnh, độ chính xác của classifier, phản hồi của giám khảo)?
Q5. Ảnh sản phẩm lấy từ đâu (crawl từ link trong dataset?) và gán nhãn bao nhiêu ảnh?
Q6. Prompt tiếng Việt được xử lý thế nào (mô hình tự hiểu hay có bước dịch)?
Q7. Ban tổ chức Vietnam Datathon 2023 là ai, và chủ đề năm đó là gì (ảnh có dòng "…the future of data-driven retail")? Có bao nhiêu đội tham gia?
Q8. Một kỷ niệm hoặc bài học cá nhân trong 24 giờ đó?
Q9. Tên các thành viên (Khôi, Kiệt, Trí, Hiếu?) có được nêu đầy đủ không?
