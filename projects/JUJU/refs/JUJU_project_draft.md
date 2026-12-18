# JUJU: project page draft (v4, 2026-12-18)

v3: team roles from the owner (Q8); our own use of the app in Jeju added, framed as self-use rather than user testing.

v2: answers Q1–Q7 folded in. Event timeline checked on Upstage's event page. Evidence added for travellers wanting personalised and self-controlled planning (see 1.5). The "86,444 million" figure is resolved: the real number is about 86,000 foreign visitors in 2022, during COVID, so it is not used.

Sources read: `refs/Final_JUJU_Pitch.pdf` (15 slides), `refs/JUJU REPORT.pdf` (1-page summary), `refs/juju.txt` (feature notes, Vietnamese and English), `refs/Demo_JUJU.mp4` (3-minute demo, frames checked), `visualization/JUJU.png` (logo), `visualization/pitching.jpg` (pitch on stage), and the current site and CV text ("Global AI Week Hackathon, finalist (top 15), 2024. Led a four-person team; built the AI features (personalised itineraries, LLM assistant, Korean-to-English photo translation) in a Flutter/Firebase app").

Nothing below is invented. Facts I could not check are marked **[Q#]**. Part 1 is the critique (Vietnamese), Part 2 is the page (plain English, about IELTS 6.5–7.0), Part 3 is the questions.

---

## Part 1. Phản biện (hội đồng AISS + HCI researcher)

### 1.1 Điểm mạnh
1. **Có AI thật, chạy được.** App Flutter/Firebase dùng mô hình Solar của Upstage cho chatbot, tạo lịch trình, dịch Hàn–Anh (kể cả dịch ảnh chụp, ví dụ thực đơn) và đọc tài liệu (Document OCR). Có thêm RAG trên bộ dữ liệu tự xây về Jeju. Video demo cho thấy đủ luồng: trang chủ (địa điểm, ẩm thực), lập lịch theo ngày/ngân sách/số người, chỉnh lịch trình thủ công, chatbot, dịch ảnh, cộng đồng, quiz văn hóa để nhận voucher.
2. **Thiết kế "AI đề xuất, người chỉnh".** AI tạo lịch trình, nhưng người dùng có thể thêm hoặc bỏ địa điểm, sửa lại theo ý mình. Đây là một nguyên tắc human–AI interaction tốt (giữ quyền kiểm soát cho người dùng) và nên nói rõ trên trang.
3. **Trình bày trực tiếp ở Hàn Quốc.** Ảnh cho thấy đội pitch tại Global AI Week, trên sân khấu có logo Upstage và Jeju Creative Economy Innovation Center **[Q1: địa điểm, ngày, số đội]**.
4. **Có yếu tố văn hóa và kinh tế địa phương.** Quiz về văn hóa Jeju để nhận voucher của cửa hàng địa phương, hướng tới chợ đặc sản có nguồn gốc rõ ràng. Đây là phần gần nhất với "sustainable tourism".
5. **Một mạch phát triển.** Theo bạn kể, JUJU là bản nâng cấp của S:Tour (du lịch di sản và làng nghề ở Việt Nam, giải Nhất WebDev Adventure 2023), lần này có AI và áp dụng cho Jeju. Có thể kể ngắn ý này ở phần mở đầu.

### 1.2 Lỗ hổng
1. **"Sustainable tourism" đang ở mức khẩu hiệu.** Tiêu đề trên site và CV ghi "for sustainable tourism", nhưng phần lớn tính năng là tiện ích cho du khách: lập lịch, dịch, chatbot. Các phần thật sự liên quan đến bền vững là voucher và quiz cho cửa hàng địa phương, cùng chợ đặc sản có nguồn gốc rõ ràng (cả hai đã làm, theo xác nhận của bạn). App không có yếu tố môi trường nào. Hội đồng AISS sẽ hỏi: app giúp du lịch Jeju bền vững hơn ở chỗ nào? Jeju còn đang chịu áp lực quá tải du lịch, nên một app làm du lịch dễ hơn có thể làm vấn đề nặng thêm. Đề xuất: giữ chữ "sustainable" nhưng nói rõ là ở khía cạnh *kinh tế và văn hóa địa phương*, rồi đưa câu hỏi về quá tải du lịch vào phần reflection.
2. **Số liệu sai trên slide.** "86,444 million foreign tourists visited Jeju in 2022" là con số không thể đúng (gấp khoảng 10 lần dân số thế giới). Không được đưa lên site **[Q6]**.
3. **Vai trò.** Site và CV ghi "Led a four-person team; built the AI features". Material không ghi phân công. Cần bạn xác nhận ai là leader và bạn đã làm phần nào: prompt, RAG, dịch, UI **[Q2]**.
4. **Không có user research hay đánh giá.** Persona (Emma Lee, Hiroshi Tanaka) là giả định. "Key findings" trong report nói du khách "highly value" lịch trình cá nhân hóa, nhưng không có nguồn hoặc khảo sát nào. Lịch trình do LLM tạo ra cũng chưa được kiểm tra độ chính xác (có thể bịa địa điểm hoặc giờ mở cửa) **[Q4]**.
5. **[Đã trả lời: chợ đặc sản và KOC đã làm; voice translation và gợi ý theo thời tiết là kế hoạch]** **Tính năng nào đã làm, tính năng nào là kế hoạch?** juju.txt nhắc tới *voice translation*, gợi ý theo thời tiết, chợ đặc sản và hệ thống KOC. Demo chỉ cho thấy dịch ảnh, còn chợ và KOC nằm trong "Future plan" **[Q3]**.
6. **Video demo dùng cảnh quay của bên thứ ba** ("Source: Mesmerizing Time"). Nếu đưa video lên site thì phải giữ ghi nguồn. An toàn hơn là chỉ dùng screenshot app.

### 1.3 Không được viết
- "Reduces overtourism", "protects Jeju's environment", "supports local businesses" như một kết quả. Chỉ được viết là mục tiêu thiết kế.
- "Users found…" vì không có user test.
- "Real-time weather adjustments" nếu tính năng này chưa có trong app.

### 1.3b Luận cứ cho "du khách coi trọng lịch trình cá nhân hóa" (v2)
Mình kiểm tra lại được các nguồn sau:
- **McKinsey, "The way we travel now" (29/5/2024):** khảo sát 5.061 người ở Trung Quốc, Đức, UAE, Anh và Mỹ (2–3/2024). Chỉ 17% dùng đại lý du lịch trong năm qua. Lý do được nêu nhiều nhất cho việc không dùng đại lý là *muốn toàn quyền kiểm soát lịch trình* (https://www.mckinsey.com/industries/travel/our-insights/the-way-we-travel-now/). Nguồn này hỗ trợ đúng thiết kế "AI đề xuất, người dùng tự chỉnh" của JUJU, và mạnh hơn câu "highly value personalised itineraries".
- **Accenture, "Travel industry: the new trip" (25/9/2024):** khảo sát 8.000 du khách. 68% dùng tới 10 trang web khi lên kế hoạch, và thiếu cá nhân hóa khi đặt chỗ vẫn là một khó khăn (https://www.accenture.com/en/insights/travel/travel-industry-new-trip). Nguồn này hỗ trợ ý "quá nhiều lựa chọn, phân mảnh".
- Lưu ý: hai nguồn đều xuất bản *sau* khi JUJU bắt đầu (7/2024) hoặc gần cùng lúc. Trên site nên viết "published surveys support this", không viết "we based JUJU on". Câu trích UNWTO về "FIT 90%" trên slide mình chưa tìm được nguồn gốc, nên không dùng.
- **Quá tải du lịch ở Jeju (cho phần reflection):** Korea Times (15/3/2024) đưa tin Jeju cân nhắc "thuế du lịch sinh thái" (1.500 won mỗi người mỗi đêm, 5.000 won mỗi xe thuê mỗi ngày) vì ô nhiễm và nước thải từ hơn 10 triệu lượt khách mỗi năm (https://www.koreatimes.co.kr/southkorea/society/20240315/jeju-island-considers-introducing-eco-tourism-tax).
- **Con số 86.444:** Korea Times (26/12/2022) cho biết 99% trong 13,68 triệu khách đến Jeju năm 2022 là khách nội địa, tức khách nước ngoài chưa tới khoảng 90.000. Vậy 86.444 là *người*, không phải "triệu", và là năm COVID. Không cần dùng con số này.

### 1.4 Ảnh nên dùng
`pitching.jpg` (pitch trên sân khấu Global AI Week), logo `JUJU.png`, và 3–4 screenshot từ pitch hoặc demo (lập lịch, chỉnh lịch trình, dịch ảnh, quiz/voucher).

---

## Part 2. Project page draft (English, for the site)

### Card summary
**JUJU: an AI travel companion for Jeju**
At the Global AI Week AI Hackathon 2024 in Jeju, our team built a mobile app for independent travellers in Jeju: an AI plans a trip that you can then edit, translates Korean menus and signs from a photo, and a culture quiz unlocks vouchers at local shops. We were one of the 15 finalist teams and the only team from Vietnam. I led the team and designed the AI prompts, the retrieval system and the interface.

(Short version: *An AI travel app for Jeju: editable AI itineraries, photo translation and local-shop vouchers. Top 15 finalist, Global AI Week AI Hackathon 2024.*)

---

### JUJU: your on-the-go Jeju companion
Global AI Week AI Hackathon 2024, organised by Upstage with the Jeju Creative Economy Innovation Center · Finalist (top 15), the only team from Vietnam · Online rounds July–August 2024; final hackathon and demo day in Jeju, South Korea, 27–29 September 2024
Team leader, business analyst, prompt and RAG design, UI design · team HKKT, four members in the qualifying rounds, three in the final
Tags: AI · Human–AI interaction · Tourism · Local economy

#### Where it came from
In 2023 our team built S:Tour, a web app for heritage and craft tourism in Vietnam, which won First Prize at WebDev Adventure. It used ordinary routing algorithms and no AI. JUJU is the next version of the same idea: a travel companion that connects visitors with local culture, now with AI, and designed for Jeju Island in Korea.

#### The problem
More and more travellers plan their own trips instead of joining tours. On Jeju they face:
- Too many places to choose from, and no easy way to plan a trip that fits their days, budget and group.
- A language barrier: menus, signs and many local services are in Korean only.
- Little contact with local culture beyond the famous sights.

#### My role
- **Leading the team** and analysing what travellers need (business analysis).
- **Prompt design** for the itinerary planner, which the three of us built together.
- **Retrieval (RAG):** building the Jeju dataset and connecting it to the chatbot, so answers are based on real places and events.
- **UI design** of the app.

#### What we built
A mobile app (Flutter and Firebase) that uses Upstage's Solar language models.
- **AI itinerary, then human control.** The user enters dates, budget, number of people and daily hours. The AI suggests a day-by-day plan. The user can then add or remove places and change the plan by hand. We wanted the AI to suggest, not decide.
- **Chatbot.** A travel assistant that answers questions about Jeju. Its answers draw on a dataset we built about Jeju's places, food and events (retrieval-augmented generation).
- **Photo translation.** Take a photo of a menu or sign, and the app reads the Korean text and translates it into English.
- **Local culture and shops.** A homepage with places, local dishes and events. A short quiz about Jeju culture gives users vouchers to spend at local shops and attractions.
- **Local marketplace.** Local sellers list Jeju products with clear origin information. Sellers who want to be promoted in the app offer vouchers to users instead of paying for ads.
- **Travel community.** Travellers write reviews, share short videos and posts, and publish their own custom tours for others to follow.

#### What we did not do
We did not run a study with other travellers. We did use JUJU ourselves: during the final in Jeju, we were visitors too, and we planned our own trips around the island with the app. That was useful, but we built the app, so we are not neutral users. We also checked the AI itineraries by hand: whether the distances made sense and whether the places in each day connected logically for walking or driving. That is a sanity check, not a measured evaluation. Our personas, an independent traveller from the US and a family traveller from Japan, were assumptions based on published travel surveys (for example, McKinsey's 2024 survey found that people who plan without a travel agent most often say they want full control over their itinerary). Voice translation and weather-based suggestions were planned but not built.

#### What I learned
- **AI should suggest, people should decide.** Travellers who plan their own trips want control over them. So the AI makes a first plan, and the user can change every part of it.
- **A travel AI can be confidently wrong.** Grounding the chatbot in our own Jeju dataset helped, but a real product would need checks before it sends someone to a closed restaurant.
- **"Sustainable tourism" needs a clearer meaning.** Our vouchers send visitors to local shops, which supports the local economy. But Jeju already struggles with too many tourists: in 2024 the island discussed an eco-tourism tax because of pollution and sewage from more than 10 million visitors a year. An app that makes travel easier could add to that pressure. Today I would design JUJU to spread visitors across quieter places and seasons, and I would measure whether it does.
- **Language access is a design issue.** For a visitor who cannot read Korean, a menu or a bus sign is a real barrier. Removing it with a photo is a small feature, but it changes who can travel on their own.

- **Using what you built.** In Jeju we became our own users and planned our trips with JUJU. It showed us quickly where a plan felt rushed or a route made no sense, and it also showed me why a team cannot be its own only test group.
- **Learning from the room.** We were the only Vietnamese team in the final 15. Watching the international teams pitch taught me a lot about how to present an idea and which new tools other teams were using.

#### Credits
Team HKKT: Võ Minh Khôi (full-stack development, photo translation), Văn Tuấn Kiệt (LLM chat assistant), Lê Ngọc Thảo (team lead, business analysis, prompt and RAG design, UI design). All three of us built the personalised itinerary planner together. Huy, our fourth member in the qualifying rounds, helped shape the early AI direction. Built with Flutter, Firebase and Upstage Solar models (chat, document parsing, translation, embeddings). The demo video uses third-party background footage credited as "Mesmerizing Time".

**Alt text (pitch photo):** "Two team members pitch JUJU on a stage at Global AI Week; the screen shows the app's itinerary-planning screens."

---

## Part 3. Questions for you

Q1–Q7: answered (2026-12-18).
Q8. Tên đầy đủ của 3 thành viên còn lại trong team HKKT, và vai trò của từng người (giống phần credit của LOGiT)?
Q9. CV đang ghi JUJU là "built the AI features (personalised itineraries, LLM assistant, Korean-to-English photo translation)". Bạn làm prompt và RAG, vậy phần dịch ảnh có phải do bạn làm không? Nếu không, nên sửa CV thành "designed the prompts and retrieval for the itinerary planner and chatbot; led the team and designed the UI".
Q8: answered.
Q9: answered. Photo translation was built by Khôi, the LLM chat assistant by Kiệt, and the itinerary planner by all three. CV wording to change (see `CV_corrections_2026-12-17.md`).
Q10. CV và site ghi JUJU là "four-person team", nhưng bạn kể 3 người (Khôi, Kiệt, Thảo). Có thành viên thứ tư không, hay team chỉ có 3 người?
Q10: answered. There were four members; Huy (full name unknown) helped with the early AI direction in the qualifying rounds and did not take part in the final. Part 2 has no TODOs.
