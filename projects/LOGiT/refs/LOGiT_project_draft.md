# LOGiT: project page draft (v3, 2026-12-17)

v2: answers Q1–Q5 folded in; credits as given by the owner; reflection refined from the owner's notes.

Owner decision (2026-12-17): LOGiT replaces SIC as the fifth project; SIC stays only in the awards list and is not mentioned on the 3DGS page.

Sources read: `proposal.pdf` (GDSC Hackathon Vietnam 2024 project file, Vietnamese, 10 pages), `LOGiT_VN.pdf` (19-slide English pitch), `finaloffinal.mp4` (2-minute demo video, frames checked), and `src/data/profile.yaml` (current site text: "LOGiT: follow-up care at home, GDSC Hackathon Vietnam, Top 8 Southern Demo Day, 2024. Led a four-person team; built the front end…").

---

## Part 1. Phản biện (hội đồng AISS + HCI researcher)

### 1.1 Điểm mạnh
1. **Mảng xã hội của bền vững.** Bài toán có thật và được dẫn nguồn: quá tải bệnh viện ở Việt Nam (Việt Đức, Chợ Rẫy, các bệnh viện ở TP.HCM). Bệnh nhân sau xuất viện khó nhớ diễn tiến bệnh, quên thuốc, phải đi xa để tái khám. Dự án gắn với SDG 3 và SDG 11. Đây là thứ portfolio đang thiếu.
2. **Hai phía người dùng.** App có giao diện riêng cho bệnh nhân (nhật ký triệu chứng, nhắc thuốc, bài đọc sức khỏe) và cho bác sĩ (cảnh báo khi có triệu chứng bất thường, hồ sơ, lịch hẹn, nhắn tin). Thiết kế cho hai vai trò có nhu cầu khác nhau là một điểm HCI tốt.
3. **Có MVP chạy được.** Video demo cho thấy đăng nhập theo vai trò, tạo lịch điều trị, báo triệu chứng, thông báo, đặt lịch, nhắn tin và nhắc nhở (Flutter + Firebase).
4. **Kết quả:** Top 4 toàn miền Nam (theo bài đăng của GDSC-HCMUS ngày 3/3/2024, lưu ở `refs/GDSC_HCMUS_post_2024-03-03.png`); certificate phát cho các đội ghi Top 8. `profile.yaml` đang ghi Top 8, cần đổi thành Top 4.

### 1.2 Lỗ hổng
1. **Vai trò, việc phải sửa ngay.** Proposal ghi: Võ Minh Khôi là Leader. Lê Ngọc Thảo là Member, Business Analyst, Front-end developer, Tester. `profile.yaml` lại ghi "Led a four-person team". Phải sửa thành vai trò đúng. Bản v2 dùng mô tả vai trò do bạn cung cấp (research, personas, UI design chính, product manager trong credit; xem Q7).
2. **Không có user research.** Các persona (chị Hằng 45 tuổi, bác sĩ Mai Thị Anh, Bệnh viện Đa khoa Hà Nội, Hoàn Mỹ) là persona giả định. Không phỏng vấn bệnh nhân hay bác sĩ thật. Trang phải nói rõ "assumed personas" **[Q3: có hỏi bác sĩ hoặc bệnh nhân nào không?]**.
3. **Không có AI.** AI (quét đơn thuốc, hỗ trợ người cao tuổi) chỉ nằm trong kế hoạch. Trang không được gắn tag AI.
4. **Telehealth tuyến dưới – tuyến trên:** ý tưởng hay, nhưng chỉ là hướng phát triển của team. Ghi là "next step we planned", không phải tính năng.
5. **Rủi ro nội dung y tế:** app nhận báo cáo triệu chứng và có "bài đọc sức khỏe". Hội đồng có thể hỏi về an toàn: ai chịu trách nhiệm nếu triệu chứng nặng bị bỏ lỡ, dữ liệu y tế được bảo vệ thế nào. Proposal chỉ nói Firebase "bảo mật mạnh". Reflection nên thừa nhận điểm này.
6. **Số liệu ngân sách** (Firebase 25 triệu VND/tháng…) không cần đưa lên site.
7. **Không có ảnh sự kiện.** Dùng screenshot từ video demo.

### 1.3 Không được viết
- "Led", "AI-powered", "tested with patients/doctors", "partnered with hospitals". Các bệnh viện chỉ là persona.
- "Reduces hospital overcrowding". Đây là mục tiêu, không phải kết quả đo được.

---

## Part 2. Project page draft (English, for the site)

### Card summary
**LOGiT: a health diary that connects patients and doctors after discharge**
At GDSC Hackathon Vietnam 2024, our team of four built a mobile app that helps discharged patients log symptoms and take their medicine on time, and alerts their doctor when something looks wrong. I researched the problem, wrote the personas and designed the main screens. We finished in the Top 4 of the Southern region.

(Short version: *A two-sided health diary for patients after discharge and their doctors. Top 4 (Southern region), GDSC Hackathon Vietnam 2024.*)

---

### LOGiT: your trusted health diary
GDSC Hackathon Vietnam 2024 · Top 4, Southern region Demo Day, FPT University Ho Chi Minh City, 2 March 2024 · Jan – Mar 2024
Product manager, UI design and business analysis, team of four (leader: Võ Minh Khôi)
Tags: Social sustainability · Health · Interaction design

#### The problem
Big hospitals in Vietnam are often overcrowded. News reports describe patients leaving home at 3 or 4 am to queue for a check-up. After people leave hospital, the follow-up is hard:
- They forget the details of their symptoms by the time they see the doctor again.
- They forget their medicine or take the wrong dose.
- Some travel long distances just to ask whether a symptom is serious.
- Doctors are overloaded and find it hard to see which patients need help first.

Some hospital stays and visits could be avoided if patients and doctors could stay in touch between appointments.

#### My role
- **Research:** I researched the problem: hospital overcrowding, follow-up care after discharge and the difficulties of patients and doctors.
- **Personas and solution:** I wrote the personas and worked out the solution together with the team.
- **UI design:** I designed the main feature screens of the app.
- **Testing:** like everyone in the team, I tested the app on the Android emulator.

#### What we built
A mobile app (Flutter and Firebase) with two kinds of users.

For **patients**:
- A health diary to log unusual symptoms and see how they change over time.
- Reminders for medicine, appointments and other daily health tasks.
- Health articles related to their condition, from trusted sources, which they can bookmark.

For **doctors**:
- An alert when a patient reports an unusual symptom, so they can give advice or book an appointment.
- An archive of each patient's documents and the doctor's notes over time.

For **both**: appointment booking and in-app messaging.

We designed around assumed personas: a 45-year-old woman with a long-term illness who cares for her family, a doctor at a busy private clinic, and public and private hospitals. We did not interview patients. As a quick reality check, a teammate asked a doctor he knows whether the problems we described were real, and the doctor confirmed them.

#### What we planned next
- Scanning prescriptions automatically to make the app easier for older users.
- A telehealth link between levels of care: when a patient visits the nearest local clinic, the doctor there can easily consult a specialist at a higher-level hospital.

Neither was built.

#### What I learned
- **Design for two sides.** Patients want reassurance and simple reminders; doctors want fewer, clearer alerts. A feature that helps one side can overload the other, for example too many symptom reports.
- **Health data needs more than a secure database.** We relied on Firebase security, but a real system would also need clear rules on consent, who sees what, and what happens if an urgent symptom is missed.
- **Personas are not people.** Our personas were reasonable guesses, checked only by one doctor. Since then, in my research projects, I have tried to start with real people: interviews and fieldwork before design.
- **Sustainability is also social.** Fewer unnecessary trips and hospital stays save patients time and money and ease pressure on health workers. This was my first project framed around the Sustainable Development Goals.

- **Digital is not yet easier.** Hospitals in Vietnam are moving to digital records, which is a good sign. But in this middle stage, staff often keep paper records and also upload them to the system, so going digital can add work before it saves any. An app like LOGiT only reduces the load on doctors if it fits into how hospitals really work.
- **The real goal is healthier communities.** I kept asking how a tool like this could truly reduce the burden on doctors and hospitals, and help people understand their own health better, not just send more messages to a busy clinic.
- **Medical AI must not guess.** We planned to add AI later. I learned that this is the riskiest part: an AI that compares a patient's own words about a symptom with a doctor's medical terms must understand medical meaning very precisely, or it may give a wrong signal. For health, privacy and accuracy come before convenience.

#### Credits
Team LOGiT: Võ Minh Khôi (leader, full-stack), Nhâm Đức Huy (UI design, front end), Lê Ngọc Thảo (product manager, UI design, business analysis), Trần Thiên Phúc (back end); all tested the app. Built with Flutter and Firebase.

**Images:** screenshots from the demo video (patient and doctor login, health diary, symptom report, appointment booking, reminders), and a photo of the HCMUS teams with the GDSC-HCMUS club (from the club's Facebook post; save it into `projects/LOGiT/visualization/` and credit GDSC-HCMUS).

---

## Part 3. Questions for you

Q1–Q5: answered (2026-12-17).
~~Q6. Bạn kể là đội dừng ở Top 4, nhưng certificate ghi Top 8. Site đang ghi Top 8 vì có giấy tờ chứng minh. Nếu có thông báo chính thức ghi Top 4 thì gửi mình để đổi.~~ (answered: Top 4, GDSC-HCMUS post)
~~Q7. Proposal nộp cuộc thi ghi Khôi là "Leader, Product Manager", còn bạn là "Business Analyst". Credit hiện dùng đúng chữ bạn gửi ("product manager"). Nếu thực tế bạn làm PM thì giữ. Nếu muốn an toàn khi bị đối chiếu với proposal, mình đề xuất đổi thành "product design".~~ (answered: keep "product manager"; owner handled task division and management, Khôi stepped in when needed)
