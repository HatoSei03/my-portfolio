# TEEP / Hai-Lin: project page draft (v5, 2026-12-16)

v5: Lambert (2024) definition corrected from the excerpt the owner sent (see 1.2d).

v4 changes: Part 2 rewritten in plain English at about IELTS 6.5–7.0 (short sentences, no decoration, no overclaiming); measurement plan and N = 36 confirmed by the owner (Q22); Lambert (2024) reference verified via Crossref (Q13); reflection approved (Q23). Part 2 has no TODOs left.

v3 changes: all remaining answers folded in (Q1b–Q21); new section 1.2c with measurement recommendations and a sample-size calculation; Part 2 updated (role, mentor, hardware, counterbalancing, AI pipeline, APPA, reflection). Remaining questions are at the end of Part 3.

v2 changes: answers to Q1, Q2, Q5, Q9, Q10 folded in; new sources `refs/The connectedness to nature scale.pdf` (Mayer & Frantz 2004) and `refs/Taijiang Field Trip.csv` (3 responses, 18–19 May 2026). New critique 1.2b on measurement. Answered questions are struck in Part 3.

Sources read: `refs/HaiLin.pdf` (12 slides, lab framework deck), `refs/Design Process.pdf` (8 slides, "Report week 4"),
`refs/Experimental Design Specification.docx`, `visualization/*` (7 photos + HaiLin_model.mp4, the video was not opened),
and `src/data/profile.yaml` (current site copy for the NCKU highlight).

Nothing below is invented. Every fact I could not confirm from these files is marked **[Q#]** and listed in Part 3.
Part 1 is the critique (in Vietnamese, for you). Part 2 is the page copy (English, for the site). Part 3 is the questions.

---

## Part 1. Phản biện (góc nhìn hội đồng AISS + HCI researcher)

### 1.1 Điểm mạnh (giữ và đẩy lên đầu)
1. **Thiết kế thí nghiệm có kỷ luật.** Bảng *informational equivalence* (A và B cùng facts, cùng options, cùng consequence cards; chỉ khác kênh truyền đạt) là chi tiết mà một giáo sư HCI đọc 10 giây là thấy "người này hiểu confound". Câu tự giới hạn trong spec ("kết luận là agent-mediated vs. textual communication, không phải tách riêng hiệu ứng của sự hiện diện agent") còn tốt hơn nữa. Đây là bằng chứng rigor mạnh nhất, phải lên trang.
2. **Trung lập về giá trị, minh bạch về trọng số.** Agent không được khen/chê lựa chọn, cấm từ ngữ cảm xúc ("destroy", "save"), trọng số W1 được nói rõ là *một* cấu hình giá trị chứ không phải "đúng", có sensitivity W0–W4. Đây khớp trực tiếp với tinh thần "AI for sustainable societies": không greenwash, không nudge ngầm. Hiếm sinh viên master nào làm được.
3. **Bối cảnh thật, xung đột thật.** Qigu clam ponds và Da-Chao-Gou canal là tranh chấp năng lượng mặt trời vs. đất ngập nước có thật ở Đài Giang. Bài toán "energy transition vs. habitat vs. sinh kế" là đúng trọng tâm AISS (just transition), không phải bài "cứu chim" đơn giản. Câu hỏi nghiên cứu trong spec ("How can a living, producing, and conserving wetland confront the demands of energy transition without reducing nature or communities to a mere resource?") rất hay, nên trích.
4. **Có pipeline kỹ thuật chạy được.** Unity VR + state machine cho agent + eye tracking + CSV log (gaze, time to first fixation, fixation, decision, reaction time, agent state).
5. **Thiết kế nhân vật có gốc địa phương.** Moodboard ghép nón lá/nón tre, vỏ hàu, rừng ngập mặn, chim nước, người dân địa phương. Đây là "place-based design" có thể kể thành câu chuyện ngắn.

### 1.2 Lỗ hổng mà hội đồng sẽ thấy ngay
1. **Chưa có kết quả.** Slide "Implementation status" ghi pilot study và data analysis là việc còn lại. Trang phải nói thẳng "study designed and built; pilot pending/ongoing" **[Q1]**. Không được viết như thể đã chứng minh agent tăng empathy.
2. **Giả thuyết trong deck mâu thuẫn với spec.** Slide Summary viết agent sẽ "*accelerating the cognitive processing speed toward sustainable choices*". Spec lại nói "the study does not assume that any particular decision is objectively correct or inherently more sustainable". Một reviewer sẽ bắt lỗi này. Trên site, dùng phiên bản trung lập (H1–H3 + H4 exploratory). Tương tự, tên chỉ số "Sustainability Assessment Index" cho weighted score hơi ngược với tinh thần trung lập; trên site gọi là "decision orientation score".
3. **Chuỗi nhân quả attention → awareness → empathy → decision** là chuỗi mediation. Với within-subject và pilot nhỏ thì không kiểm định được chuỗi này. Trên site trình bày như *conceptual framework* chứ không phải kết quả.
4. **Within-subject với cùng hai kịch bản ở cả hai điều kiện:** người tham gia sẽ gặp lại cùng facts và options lần thứ hai. Cần nói có counterbalancing không, có dùng kịch bản song song không **[Q4]**. Nếu chưa giải quyết, nên đưa vào phần "Limitations / what I'd change" (đây là điểm cộng, không phải điểm trừ).
5. **Đo awareness/empathy bằng thang nào?** Tài liệu không nêu thang đo state ecological awareness / state ecological empathy **[Q5]**. Thiết bị eye tracking/headset **[Q6]**, cỡ mẫu dự kiến **[Q7]**, ethics/IRB **[Q8]** cũng chưa có.
6. **Thiếu "tôi đã làm gì" rõ ràng.** Deck là của lab hay của bạn? Profile hiện ghi "independently designed the experimental protocol and built the Unity VR prototype". Cần xác nhận ranh giới: ai đặt câu hỏi nghiên cứu, ai làm scenario/consequence cards, ai code, lab đã có sẵn gì (ví dụ eye-tracking pipeline) **[Q2, Q3]**.

### 1.2b Đo lường (mới, sau khi đọc thang CNS và CSV) — quan trọng nhất cho rigor
1. **CNS là thang đo *trait*, không phải *state*.** Abstract của Mayer & Frantz (2004) ghi rõ CNS đo "individuals' *trait* levels of feeling emotionally connected to the natural world". Dùng nguyên CNS để đo "state ecological awareness" sau mỗi điều kiện là lệch construct, và 14 mục về "I often feel…" khó thay đổi sau 10 phút VR. Gợi ý: (a) dùng CNS làm *covariate/baseline* trước thí nghiệm (đúng vai trò trait), và (b) dùng phiên bản *state* của CNS (mình nhớ là có trong Mayer et al., 2009, *Environment and Behavior*, nhưng **bạn cần kiểm tra lại**) hoặc các câu hỏi awareness gắn với nội dung kịch bản sau mỗi điều kiện. Ngoài ra CNS còn đo *connectedness*, gần với empathy/relational hơn là "awareness" (hiểu quan hệ trong hệ sinh thái).
2. **Empathy suy ra từ gaze và lựa chọn là rủi ro lớn nhất.** Nhìn lâu vào con chim không có nghĩa là đồng cảm (có thể là tò mò, lạ mắt, hay khó đọc chữ). Nếu empathy chỉ đo bằng attention + decision thì H1 và H3 gần như trùng nhau, và chuỗi attention → empathy trở thành vòng tròn. Hội đồng tâm lý học sẽ hỏi ngay câu này. Gợi ý: thêm một thang self-report về state empathy với tự nhiên (ví dụ thang state empathy chuyển thể, cần bạn tìm thang phù hợp), và để gaze là *chỉ số hành vi đi kèm*, không phải thước đo empathy. Trên site mình viết trung tính: "empathy-related behavioural indicators", và để TODO cho thang self-report.
3. **Thang trả lời:** CNS gốc có các mục đảo chiều (trong form của bạn là mục 4, 12, 14). Nhớ reverse-score khi phân tích; chi tiết này không lên site, chỉ để bạn kiểm tra.
4. **Field trip CSV (3 người, tại Birdwatching Pavilion, 18–19/5/2026)** là *formative probe* rất đẹp: hỏi 10 giây đầu nhìn thấy gì, vật nhân tạo "lạc chỗ", âm thanh tự nhiên vs. con người, và "nếu Hai-Lin đứng ở đầm hôm nay, cô ấy chỉ vào đâu để cho thấy mình đau". Đây chính là chỗ field data đi vào thiết kế agent. Nhưng n = 3, lại là người đi cùng bạn, nên chỉ dùng như *design input*, tuyệt đối không báo cáo điểm CNS trung bình như một kết quả.
5. **Pilot một phần:** nói đúng như vậy ("partial pilot on the implemented scenario"). Nếu có số người và quan sát định tính (ví dụ bug, chỗ người dùng bối rối), đó là nội dung tốt cho mục "What I found so far" **[Q1b]**.

### 1.2c Khuyến nghị đo lường và cỡ mẫu (trả lời Q5b, Q5c, Q7)

**CNS bản nào?** Vì bạn đo CNS *trước* VR, đó đúng là vai trò của bản **trait** gốc (Mayer & Frantz, 2004): baseline/covariate, mô tả mẫu. Bản **state** (các mục viết lại kiểu "At this moment, I feel…") được dùng trong Mayer, Frantz, Bruehlman-Senecal & Dolliver (2009), *Environment and Behavior* 41(5), 607–643, doi:10.1177/0013916508319745 (mình đã xác minh bài báo tồn tại qua Crossref; **bạn cần mở bài để lấy đúng nguyên văn các mục state và cách họ dùng**). Đề xuất:
- Trước thí nghiệm: CNS trait (14 mục, như bạn đang làm).
- Sau *mỗi* điều kiện: state CNS. Bản này mới thật sự trả lời "Hai-Lin có làm người ta *lúc đó* thấy gắn kết hơn không". Lưu ý là state CNS đo *connectedness*, nên nó gần với empathy/relational hơn là "awareness". Trên site mình gọi đúng tên là "state connectedness to nature".
- "State ecological awareness" (hiểu các quan hệ trong hệ sinh thái) nên đo bằng vài câu hỏi hiểu biết gắn với kịch bản (ví dụ: "việc che phủ mặt ao ảnh hưởng gì tới sinh vật đáy và chim trú đông?"), chấm theo rubric, có hai bộ tương đương cho hai bản kịch bản song song.

**Empathy self-report:** gợi ý thang **State Empathy Scale** (Shen, 2010, *Western Journal of Communication* 74(5), 504–524, doi:10.1080/10570314.2010.512278; 12 mục, affective/cognitive/associative). Nhưng có một bẫy thiết kế: thang này hỏi về đồng cảm với *nhân vật trong thông điệp*, mà ở điều kiện B không có nhân vật. Nếu hỏi "tôi đồng cảm với Hai-Lin" thì B không trả lời được, so sánh sẽ hỏng. Phải viết lại mục cho cùng một đối tượng ở cả hai điều kiện, ví dụ "các loài và cộng đồng ở Taijiang", và ghi rõ là *adapted*. Gaze lúc này trở thành chỉ số hành vi bổ trợ (process measure), không phải thước đo empathy.

**Cỡ mẫu (Q7).** Thiết kế within-subject 2 điều kiện, nên phép kiểm chính là so sánh cặp (paired t, hoặc mixed model có thêm thứ tự và bản kịch bản). Mình tính power cho paired t hai phía, α = .05:

| Hiệu ứng nhỏ nhất muốn phát hiện (d_z) | Power .80 | Power .90 |
|---|---|---|
| 0.3 (nhỏ) | 90 | 119 |
| 0.4 | 52 | 68 |
| 0.5 (trung bình) | 34 | 44 |
| 0.6 | 24 | 32 |

Đề xuất khả thi: **một outcome chính duy nhất** (state empathy đã adapted) và **N = 36** (d_z = 0.5, power ≈ .83). 36 chia hết cho 4 nên counterbalance đủ 2 thứ tự điều kiện × 2 cách ghép bản kịch bản, mỗi ô 9 người. Thêm khoảng 10% dự phòng cho dữ liệu eye tracking hỏng (~40 người tuyển). Ba outcome còn lại (attention, state connectedness, decision) để là secondary/exploratory, có hiệu chỉnh Holm. Nếu muốn kiểm định cả ba outcome chính ngang nhau (α = .0167) thì cần 44 người.
Nói thật: với N = 36, power cho hiệu ứng d_z = 0.4 chỉ khoảng .65. Meta-analysis của Ventura et al. (2020, *Cyberpsychology, Behavior, and Social Networking*, doi:10.1089/cyber.2019.0681) cho thấy hiệu ứng VR lên perspective-taking là d ≈ 0.51 nhưng lên empathy chỉ d ≈ 0.21 và không có ý nghĩa thống kê. Vậy N = 36 là nghiên cứu "phát hiện hiệu ứng từ trung bình trở lên", và nên viết đúng như vậy. Đó là một giới hạn trung thực, nên đưa lên site.
Trước main study, nên chạy pilot 5–8 người để kiểm tra usability, thời lượng và chất lượng dữ liệu eye tracking. Pilot không dùng để kiểm định giả thuyết.

**Eye tracking (Q6):** dữ liệu hiện chưa đúng, nên site chỉ được viết "integrated, being validated". Trước pilot nên có bước kiểm tra độ chính xác: nhìn vào các điểm đã biết vị trí, rồi đo sai số góc.

**IRB (Q8):** pilot nội bộ thì ổn, nhưng main study với người ngoài lab cần ethics approval, cộng thêm consent cho dữ liệu gaze. Ghi vào phần next steps.

### 1.2d Lambert (2024) — đối chiếu với trích đoạn bạn gửi (v5)
- Trong deck, câu trích "a shift from seeing nature as an Object to seeing it as a Subject with agency" **không có** trong hai trích đoạn bạn gửi. Nếu câu này có nguyên văn ở chỗ khác trong bài thì có thể giữ trong deck, nhưng cần ghi số trang. Còn trên site, mình đã đổi sang định nghĩa có trong trích đoạn: ecological empathy gồm hai thành phần, (1) *contextual understanding of more-than-human interdependencies* và (2) *more-than-human awareness and earthy system perspective-taking*.
- Điểm này có lợi cho bạn: hai thành phần của Lambert khớp gần như một-một với hai biến của bạn. (1) ứng với **state ecological awareness**, tức các câu hỏi hiểu biết theo kịch bản. (2) ứng với **state ecological empathy**, tức perspective-taking và connectedness. Bạn nên nói điều này trong proposal, vì nó cho thấy hai biến không phải tự đặt ra mà có gốc lý thuyết.
- Lambert xem ecological empathy là thứ được *luyện tập và xây dựng theo thời gian*. Một buổi VR chỉ đo được trạng thái tức thời. Site đã ghi rõ điều này, và nó cũng là lý do hợp lý để chọn chữ "state".

### 1.3 Những chỗ dễ bị đọc thành "co-design/impact" mà bạn chưa làm (không được viết)
- **Phỏng vấn ≠ co-design.** Tài liệu cho thấy phỏng vấn người địa phương để hiểu bối cảnh (consultation / formative inquiry). Không có bằng chứng người dân tham gia thiết kế Hai-Lin, chấm điểm consequence cards hay duyệt kịch bản. Trên site dùng "formative interviews", "grounded in", **không** dùng "co-designed with the community", "participatory design with residents".
- **Đã làm rõ (Q9, Q10):** phỏng vấn 2 người dân + 1 cán bộ vườn quốc gia (người lái thuyền Sicao); Noki (mentor của bạn trong lab, hỗ trợ kính VR), Azalea và Ted đi field trip cùng và làm form. "Post-experience" trong deck nghĩa là sau field trip, còn "pre-experiment" là trước thí nghiệm VR, nên hai cách gọi đều đúng. Trên site mình gọi là "field-trip observation form" cho khỏi nhầm.
- **Scoring matrix (Q11):** do bạn tự chấm, giáo sư đã duyệt, chưa được chuyên gia ở Taijiang kiểm tra. Site ghi đúng như vậy, và "expert review" chỉ được viết là next step.
- **APPA (Q12):** bạn là student volunteer và tham gia roundtable workshop. Site viết đúng như vậy, không viết "presented".
- **Bảng điểm 1–5 trong scoring matrix** là do bạn/lab chấm, không phải do stakeholder chấm, cũng không phải đo lường thực địa. Trên site nói rõ "researcher-assigned, transparent, with sensitivity analysis" **[Q11]**.
- **Không có impact cộng đồng/chính sách.** Không viết "helps Taijiang decide", "supports local planning". Chỉ nói đây là công cụ nghiên cứu.
- **Hình ảnh hội thảo (conference.jfif, lab.jfif, mentor.jfif):** banner ghi June 17–19 nhưng không rõ hội thảo nào và bạn tham dự hay trình bày **[Q12]**. Không dùng chữ "presented at" cho tới khi xác nhận.
- **Công cụ AI cho nhân vật** (Nano Banana 2, Hyper3D, AccuRIG): phải ghi rõ, đúng quy tắc disclosure của site (AGENTS.md). Viết là "AI-assisted pipeline, directed and curated by me", không viết "I sculpted/modelled".
- **Trích dẫn "Lambert, 2024"** cho định nghĩa ecological empathy: cần reference đầy đủ trước khi đưa lên **[Q13]**.

### 1.4 Liên kết với AISS (dùng nhưng đừng thổi phồng)
- Sustainability: just energy transition, xung đột renewable vs. habitat vs. livelihood; trọng số minh bạch và sensitivity là cách "đưa giá trị ra ánh sáng".
- Empathy: chuyển nature từ *object* sang *subject* trong giao diện ra quyết định; đo empathy ở mức *state*, không tuyên bố thay đổi thái độ lâu dài.
- Participatory: hiện tại ở mức formative interviews. Hướng tiếp theo thật (nếu bạn muốn nói): đưa consequence cards/trọng số cho người dân và cán bộ địa phương thẩm định. Chỉ viết như *next step*, không phải việc đã làm.
- Phản tư về chi phí môi trường của VR (đã có trong `xr_note` của site): nên một câu ở phần reflection.

### 1.5 Ảnh nên dùng
1. `HaiLin.jpg` (hero, alt text cần mô tả). 2. Moodboard từ `Design Process.pdf` trang 4 (cho thấy nguồn gốc địa phương). 3. `presentation.jfif` (bạn trình bày ở lab). 4. Bảng informational equivalence (render lại thành HTML table, không dùng ảnh). 5. `in_lab.jfif` (setup VR/eye tracking) nếu được phép chụp. Không cần `working.jfif`, `lab.jfif` trừ khi để cho không khí. Ảnh có mặt người khác: cần hỏi ý kiến họ **[Q14]**.

---

## Part 2. Project page draft (English, for the site)

> v4: rewritten in plain English (about IELTS 6.5–7.0): short sentences, common words, no claims beyond what was done.

### Card summary

**Hai-Lin: a VR agent that speaks for a wetland**
In a two-month research internship in Taiwan, I designed a VR study that compares two ways of presenting the same land-use conflict in the Taijiang wetland: through Hai-Lin, an agent who speaks for the place, or through a text dashboard. I wrote the proposal, built the Unity prototype and ran the fieldwork. The study is partly piloted.

(Short version: *A VR study comparing an agent that speaks for a Taiwanese wetland with a text dashboard. Prototype built, partly piloted.*)

---

### Hai-Lin
**Visual attention, connectedness and empathy when a VR agent speaks for a wetland**

TEEP 2026 · Visual Cognition and Modeling Lab, National Cheng Kung University (NCKU), Taiwan
Research Intern, supervised by Distinguished Prof. Cheng-Ta Yang · May – June 2026
Tags: XR · Empathy · Sustainability · Human–AI interaction

#### The problem
Taijiang is a wetland on the coast of Tainan. People farm hard clams in the ponds of Qigu and oysters along the Da-Chao-Gou canal. Wintering waterbirds, including the Black-faced Spoonbill, feed in the shallow water. The area is also a target for new solar farms.

Most tools for this kind of decision show nature as data: maps, numbers and scores. Nature is something to manage, not someone to listen to.

In May 2026 I visited Taijiang and interviewed two local residents and a national park officer, who is also a boat captain on the Sicao waterways. Three ideas came up again and again:
- People love the place deeply and have done all their lives.
- Fast development makes it hard to picture the wetland as living nature.
- People feel too small to change anything, so they see conservation as the government's job.

The boat captain ended our talk with "Taijiang chaiyo!" ("Keep fighting, Taijiang!").

This led to my research question: **if the ecosystem took part in the decision as a voice, instead of appearing as data on a screen, would people look at it, relate to it and decide differently?**

The study does not assume that one option is the right one. I build on Lambert (2024), who describes ecological empathy as having two parts: understanding how humans and other living things depend on each other, and being aware of more-than-human beings and taking their perspective. Lambert also sees ecological empathy as something people practise and build over time. One VR session cannot do that, so I only measure how people feel and understand in the moment.

#### My role
I did the project myself, from the proposal to the Unity code. Every week I presented my progress at the lab meeting and changed the design based on the questions I received. My lab mentor, Noki, helped me with the VR equipment.
- Wrote the proposal and the experimental design: hypotheses, conditions, scenarios, rules for equal information, criteria and weights.
- Planned and ran the fieldwork in Taijiang: an observation form for the three people on the field trip with me (Noki, Azalea and Ted), and the three interviews.
- Designed the character Hai-Lin.
- Built the VR prototype in Unity: scenario flow, dialogue state machine, animation, eye tracking and data logging.

#### Method
**Design.** Each participant tries both conditions (within-subject design):
- **A. Hai-Lin:** an agent in VR explains the situation by speaking (with subtitles). She looks at the participant, uses gestures, calls them by name and can show that she cares about Taijiang.
- **B. Text dashboard:** the same content on text panels, with no agent.

The order of the conditions is counterbalanced. Each scenario has two parallel versions, so participants never see the same wording or layout twice.

**Equal information.** Both conditions give the same facts, options, consequence cards, uncertainty and feedback after each choice. Hai-Lin may show feelings about the place, but she never recommends an option, never thanks people for a choice and never judges it. Because condition B is text and condition A is an embodied agent, I will describe any difference as an effect of agent-based versus text-based communication. I cannot claim it is the effect of the agent's presence alone.

| | A: Hai-Lin | B: Text dashboard |
|---|---|---|
| Facts | Same | Same |
| Consequence cards | Yes | Yes |
| How content is given | Spoken by Hai-Lin, with subtitles | Text panels |
| Gaze, gestures, position | Yes | No |
| Uses the participant's name | Yes | No |
| Feelings about the place | Yes, but no recommendation | No |
| Praise or criticism of choices | No | No |

**Two connected scenarios.** The first scenario is about clam ponds in Qigu and a plan to cover them with solar panels. The second is about floating solar panels on the Da-Chao-Gou canal, which connects the ponds. Both scenarios have the same five steps: local context, the conflict, four options, reviewing consequences and choosing, and feedback. The choice in the first scenario does not change the second one.

**Four options, none of them "correct".** A: energy first. B: regulated solar with farming kept. C: shared management with local farmers. D: conservation zone with no solar. Option D keeps the habitat and the farming practice, but it produces no local electricity.

**Consequence cards.** Each option has six cards: energy, livelihood, production, habitat, landscape and long-term uncertainty. The cards use careful language such as "may reduce" or "needs close monitoring", and avoid words such as "destroy" or "save".

**Values made visible.** I scored each option from 1 to 5 on each criterion, and my supervisor reviewed the scores. Experts in Taijiang have not reviewed them yet; that is a next step. The main set of weights puts habitat first (0.25), then livelihood (0.20). This is one stated set of values, not the truth, so I also test four other weight sets to see whether the results change.

**Measures.**
- Eye tracking (HTC Vive Pro 2 with a Tobii eye tracker): where people look, how soon and for how long. The tracker is installed but does not yet give valid data, so I need to check its accuracy before collecting data.
- Choices and reaction times in the scenarios.
- Connectedness to nature: the Connectedness to Nature Scale (Mayer & Frantz, 2004) once before VR, and the state version (Mayer et al., 2009) after each condition.
- Empathy: a self-report state empathy scale adapted from Shen (2010). In both conditions it asks about the same target, the animals, plants and people of Taijiang. Eye tracking gives extra behavioural information, but I do not treat gaze as a measure of empathy.

**Sample.** 36 participants, with state empathy as the one main outcome. This gives about 83% power to detect a medium within-subject effect (d_z = 0.5). It is not enough to detect a small effect. Before the main study, I will need ethics approval.

**Research questions.** Compared with the dashboard, does Hai-Lin change (1) where people look, (2) how connected they feel to nature, (3) how much empathy they feel, and (4) what they choose? The fourth question is exploratory.

#### What I built
- **Hai-Lin.** Her body is based on the Black-faced Spoonbill, with details from other rare birds of Taijiang. She wears a local Taiwanese farmer's hat. Her name means "sea and mountain", for the mixed landscape of Taijiang. I drew her on paper first and wrote the prompts, then refined her one detail at a time with AI tools: Nano Banana 2 for images and textures, Hyper3D for the 3D model and AccuRIG for the skeleton. I animated her in Unity with a state machine, so her movements follow each step of the scenario.
- **The VR scenario** in Unity: start and calibration, then greeting, introduction, the conversation (with a normal and a worried state for Hai-Lin), the decision, feedback and goodbye.
- **Data logging** to CSV: gaze, first fixation, fixations, choices, reaction times and Hai-Lin's state.
- **Status.** The scenario flow, dialogue, animation and choice logging work. Eye tracking is connected but not yet accurate. Still to do: the full consequence-card interface, the complete scenarios, the pilot and the analysis.

#### What I found so far
I have no results on the hypotheses yet. The pilot has only been partly run. What I have so far comes from the fieldwork, and it shaped the design.
- **What people notice first.** At the Birdwatching Pavilion, the three people on the field trip with me wrote down what they noticed in the first ten seconds. They noticed birds, bird movement and the open lake first. Then they noticed man-made things: railings, sandbags, supports for plants damaged by typhoons, a big red ball in the water. All three were surprised to see jellyfish in the river. I used this list to decide what Hai-Lin should point at.
- **What "hurts" the place.** When asked what Hai-Lin would point at to show she is hurting, all three named construction: new buildings and solar panels.
- **The interviews** gave me the three themes above: love for the place, difficulty seeing it as living nature, and a feeling of helplessness.
- **Pilot.** One person from the lab tried the opening part, where you meet Hai-Lin, but not the decision scenarios yet. They enjoyed the VR scene and talking with the agent. This is a good sign, but it is also the novelty effect that the design needs to control.

These are notes from a small number of people, not study results.

#### What I learned
- **A fair comparison takes most of the work.** Most of my design time went into giving the dashboard the same content as the agent, so that the only real difference is the way the content is delivered.
- **Giving nature a voice also gives it influence.** A friendly bird with sad eyes can push people more than a chart can. That is why I wrote clear rules about what Hai-Lin must not say.
- **Gaze is not empathy.** Eye tracking shows where people look, not why. So I added a self-report measure instead of reading feelings from eye movements.
- **Measures depend on language.** The same questionnaire item can read differently in English and in Chinese, and to Western and East Asian respondents. Many of the questions from my lab were about this.
- **Interviews informed the design, but people did not design it with me.** Next time, I want to bring the cards and the scores back to residents and park staff and let them check and change them.
- **VR has its own footprint.** A headset study about solar panels on a wetland is not carbon-free. The goal is to test whether this kind of interface helps people weigh trade-offs, before anyone uses it on a larger scale.
- **Everything was new to me.** Unity, experimental design in HCI and the way a psychology lab works were all new. The hardest skill was writing the research question: I made it narrower step by step until it was specific and possible to test. Empathy toward nature is still an open problem, and studying it well needs more interviews, more participants and more time.

#### Also during TEEP
I was a student volunteer at the 2026 APPA Summit & Conference at NCKU, "Exploring Human Wellbeing, Technology, and Social Resilience". I also joined its roundtable workshop, where students discussed current issues in psychology with professors.

#### Links to the themes of this portfolio
- **Sustainability:** a conflict between renewable energy, habitat and livelihoods, with the values written down and tested.
- **Empathy:** presenting nature as a subject in a decision interface, and measuring how people feel in the moment.
- **Participation:** a field observation form and interviews in Taijiang. Asking local people and experts to review the scenarios is the next step; it has not happened yet.
- **XR and AI:** an embodied agent that follows design rules so that it informs people without pushing them.

#### References
- Lambert, L. M. (2024). Ecological empathy: Relational theory and practice. *Ecosystems and People, 20*(1), 2396919. https://doi.org/10.1080/26395916.2024.2396919
- Mayer, F. S., & Frantz, C. M. (2004). The connectedness to nature scale: A measure of individuals' feeling in community with nature. *Journal of Environmental Psychology, 24*(4), 503–515. https://doi.org/10.1016/j.jenvp.2004.10.001
- Mayer, F. S., Frantz, C. M., Bruehlman-Senecal, E., & Dolliver, K. (2009). Why is nature beneficial? The role of connectedness to nature. *Environment and Behavior, 41*(5), 607–643. https://doi.org/10.1177/0013916508319745
- Shen, L. (2010). On a scale of state empathy during message processing. *Western Journal of Communication, 74*(5), 504–524. https://doi.org/10.1080/10570314.2010.512278

#### Credits
Supervisor: Distinguished Prof. Cheng-Ta Yang, VCM Lab, NCKU. Lab mentor: Noki. Field trip: Noki, Azalea and Ted. Programme: TEEP 2026. Hai-Lin was made with AI tools (Nano Banana 2, Hyper3D, AccuRIG) from my own sketches and prompts, then animated by me in Unity.

**Photos:** `HaiLin.jpg` (main image), the moodboard (Design Process.pdf, p. 4), `presentation.jfif` (lab meeting), `in_lab.jfif` (VR setup), `conference.jfif` / `lab.jfif` / `mentor.jfif` (APPA, with Prof. Yang). All photos of other people are approved for use.

**Alt text for the main image:** "Hai-Lin, a friendly bird character with a woven farmer's hat, open white wings, a green woven vest, a skirt of leaves and shoes shaped like oyster shells."

---

## Part 3. Questions for you

~~Q1. Pilot đã chạy chưa? Nếu rồi: bao nhiêu người, kết quả sơ bộ gì (kể cả "không thấy khác biệt")? Nếu chưa: dự kiến khi nào?~~ (answered)
~~Q2. Phần nào là của riêng bạn, phần nào của lab/mentor? (đặt câu hỏi nghiên cứu, viết spec, chấm scoring matrix, code Unity, pipeline eye tracking có sẵn chưa)~~ (answered)
~~Q3. Có làm việc nhóm với ai trong lab cho project này không?~~ (answered)
~~Q4. Thứ tự A/B có counterbalance không? Hai điều kiện dùng cùng kịch bản Qigu/Da-Chao-Gou hay có bản song song?~~ (answered)
~~Q5. Thang đo state ecological awareness và state ecological empathy là gì (tên thang, tự xây hay dùng có sẵn)?~~ (answered)
~~Q6. Headset và eye tracker dùng loại nào? Pupil diameter đã thêm chưa?~~ (answered)
~~Q7. Cỡ mẫu dự kiến cho pilot/main study?~~ (answered)
~~Q8. Có ethics approval / IRB không, hay pilot nội bộ?~~ (answered)
~~Q9. Phỏng vấn: bao nhiêu người, vai trò gì? Profile ghi "2 residents + 1 national park conservation officer", deck trích "Sicao Boat Captain, Staff". Phỏng vấn trực tiếp tại Taijiang, bằng ngôn ngữ nào (có phiên dịch không)?~~ (answered)
~~Q10. Bảng "Post-Experience Responses" (Noki, Azalea, Ted) là gì? Một bài tập quan sát thực địa? Ai là người tham gia (lab members?) và mục đích?~~ (answered)
~~Q11. Scoring matrix 1–5 do ai chấm? Có dựa vào tài liệu/phỏng vấn nào không?~~ (answered)
~~Q12. Ảnh hội thảo June 17–19 là sự kiện gì? Bạn tham dự hay trình bày? Người trong mentor.jfif là ai (có được nêu tên không)?~~ (answered)
~~Q13. Reference đầy đủ cho "Lambert, 2024".~~ (answered)
~~Q14. Có được phép đăng ảnh có mặt người khác (conference, lab, mentor) không?~~ (answered)
~~Q15. Thời gian TEEP chính xác (từ tháng nào đến tháng nào)?~~ (answered)
~~Q16. Có trình bày định kỳ ở lab meeting không (ảnh presentation.jfif)?~~ (answered)
~~Q17. Hai-Lin là con gì (black-faced spoonbill? chim khác?) và tên có nghĩa gì? Nón là nón địa phương Đài Loan hay cảm hứng nón lá Việt Nam (nếu có cả hai, đó là một chi tiết rất đẹp để kể)?~~ (answered)
~~Q18. Xác nhận pipeline AI (Nano Banana 2 / Hyper3D / AccuRIG) và mức độ bạn tự chỉnh sửa; animation có làm thêm trong Unity không?~~ (answered)
~~Q19. Một bài học cá nhân bạn muốn giữ ở phần reflection.~~ (answered)
~~Q1b. Pilot một phần: bao nhiêu người, kịch bản nào, bạn quan sát được gì (bối rối, lỗi, thời lượng)?~~ (answered)
~~Q5b. CNS dùng lúc nào: trước thí nghiệm (baseline), sau mỗi điều kiện, hay cả hai? Có dùng bản state không?~~ (answered)
~~Q5c. Có thể thêm một thang self-report cho state empathy không, hay empathy chỉ dựa trên gaze và lựa chọn?~~ (answered)
~~Q20. Bảng Noki/Azalea/Ted trong deck tên "Post-Experience Responses" nhưng form là pre-experiment: tên nào đúng?~~ (answered)
~~Q21. Một thay đổi cụ thể trong thiết kế đến từ câu hỏi phản biện của lab?~~ (answered)

**Còn lại (v3):**
Q13. Reference đầy đủ cho "Lambert, 2024" (định nghĩa ecological empathy), nếu muốn trích trên site.
~~Q22. Bạn có chọn phương án đo lường ở mục 1.2c không (state CNS sau mỗi điều kiện, State Empathy Scale bản adapted, N = 36)? Nếu chọn, mình bỏ các chữ "proposed/planned" trên site. Nếu chưa, site sẽ giữ đúng chữ "planned".~~ (answered)
~~Q23. Bạn có đồng ý với các câu reflection mình đã viết lại từ ý của bạn không?~~ (answered)
