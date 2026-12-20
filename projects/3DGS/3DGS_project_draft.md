# 3DGS: Text-driven 3D interior scene generation (draft v2)

Nguồn đã đọc: bài SOICT 2025 (14 trang, bản trong `paper version/`), báo cáo khóa luận `KL_2025_TGMT09_BaoCao.pdf` (143 trang). Slide 208 MB chưa đọc vì báo cáo và bài báo đã đủ thông tin.
v2 (19/12): theo trả lời của bạn, trang chỉ trình bày nội dung và số liệu của **bài báo**. Hình minh hoạ lấy từ báo cáo khóa luận (và 2 hình sơ đồ/so sánh panorama từ bài báo). Clip baseline vs ours đã cắt từ `visualization/`. Tất cả lưu ở `figures/`.

---

## Phần A. Nhận xét của hội đồng (AISS + HCI researcher)

### Điểm mạnh
1. **Đây là bằng chứng nghiên cứu cứng nhất trong hồ sơ.** Bài được bình duyệt và in (Springer, SOICT 2025), bạn là tác giả chính và tác giả liên hệ. Hội đồng sẽ coi đây là bằng chứng bạn làm được một vòng nghiên cứu trọn vẹn: tìm baseline, đặt giả thuyết, làm thực nghiệm có đối chứng, viết và qua phản biện.
2. **Báo cáo kết quả trung thực.** Bài báo tự nói LPIPS xấu đi (0.1508 → 0.1649) và depth regularization "dời chỗ chứ không xoá" lỗi texture (ví dụ phòng giặt). Đây là thói quen tốt, nên giữ tinh thần này trên trang web.
3. **Có ý thức về chi phí.** Best-of-N làm bước tạo panorama chậm hơn khoảng 6 lần (3.13 → 19.07 s), và bạn bù lại bằng cách tối ưu PNVI (122 → 80 s). Đây là một lựa chọn đánh đổi có cân nhắc, và nó nối được với câu chuyện "AI tốn tài nguyên" mà AISS quan tâm.
4. **Bộ 50 câu mô tả song ngữ Anh–Việt, 34 loại phòng.** Đây là đóng góp nhỏ nhưng thật, và cho thấy bạn nghĩ đến người dùng không nói tiếng Anh.

### Lỗ hổng và rủi ro
1. **Không có người dùng nào tham gia đánh giá.** Mọi kết quả đều là chỉ số máy (CLIP, Discontinuity, PSNR, SSIM, LPIPS). Câu "giúp người không chuyên hình dung ý tưởng nội thất" trong khóa luận chỉ là động cơ, chưa được kiểm chứng. Với hồ sơ HCI, đây là điểm hội đồng sẽ hỏi ngay. **Cách xử lý tốt nhất là nói thẳng điều này trong phần reflection**, và dùng nó làm lý do bạn chuyển sang HCI (TEEP có đo con người).
2. **"Ground truth" của PSNR/SSIM không phải phòng thật.** Bài báo viết "rendered vs ground-truth images", nhưng ảnh tham chiếu ở đây là các ảnh phối cảnh do chính pipeline tạo ra (dùng để huấn luyện 3DGS). Vậy PSNR/SSIM đo độ trung thành của 3DGS với ảnh đầu vào, không đo độ "thật" của căn phòng. Trên trang web không nên viết "more realistic rooms". Bạn đã xác nhận: tính trên view huấn luyện. Trang web ghi đúng điều này.
3. **Con số "35%" đang bị dùng sai trên site.** `profile.yaml` (mục soict) ghi "cut processing time by 35% (122 to 80 s) against the baselines". Thực ra 35% chỉ là bước PNVI, và "against the baselines" không đúng vì đây là so với code PNVI gốc. Bài báo chỉ nói phần tăng tốc này bù lại thời gian Best-of-N cộng thêm, không nêu con số cho cả pipeline, nên trang không đưa con số tổng. Dòng đó cũng ghi "Improved reconstruction quality" mà không nhắc LPIPS xấu đi. Đề xuất sửa ở Phần D.
4. **Chưa có kết quả tách theo ngôn ngữ.** Bài báo nói bộ dữ liệu song ngữ "allows evaluation of cross-linguistic consistency", nhưng không có bảng nào so sánh kết quả tiếng Anh với tiếng Việt. Bạn xác nhận không có kết quả tách riêng. Trang chỉ viết hệ thống nhận câu mô tả tiếng Anh hoặc tiếng Việt, không viết "works equally well in both languages".
5. **Liên hệ với bền vững còn yếu, và không nên ép.** Đây chủ yếu là một dự án computer vision. Có thể có lập luận "thử nghiệm không gian trong môi trường ảo thay cho mô hình vật lý", nhưng không có dữ liệu nào ủng hộ, và chạy trên A100 cũng có footprint riêng. AGENTS.md cấm greenwashing, nên trang này **không** gắn tag `sustain`. Giá trị của dự án đối với AISS là: kỹ năng kỹ thuật (3D, generative AI, có thể dùng cho VR), thói quen đánh giá có đối chứng, và bài học về giới hạn của đánh giá chỉ bằng chỉ số máy.
6. **Phân vai.** Bạn nói bạn là người làm chính, còn Cát Thanh tìm hiểu các công trình liên quan, bối cảnh và hỗ trợ viết tài liệu. Trang web sẽ ghi đúng như vậy. Câu "led a team of two" trên site hơi phóng đại với nhóm 2 người. Đề xuất đổi thành "main author; worked with one teammate".

### Kết luận của hội đồng
Giữ dự án này trong top 5, nhưng đặt đúng vai trò: **bằng chứng năng lực kỹ thuật và phương pháp thực nghiệm**, không phải bằng chứng về bền vững hay HCI. Phần reflection nên nối nó với hướng đi hiện tại một cách trung thực: "tôi đo được máy tốt hơn bao nhiêu, nhưng chưa biết con người có thấy tốt hơn không".

---

## Phần B. Trang dự án (English)

### Card summary
My B.Sc. thesis, extended into a paper at SOICT 2025: a pipeline that turns a short text prompt (English or Vietnamese) into a 3D interior scene that can be viewed from any angle. I improved how the starting panorama is chosen, added depth guidance to 3D Gaussian Splatting, and made the slowest step faster.

### Text-driven 3D interior scene generation

**When:** 2024 – 2025
**Where:** Faculty of Information Technology, University of Science, VNU-HCM
**Supervisor:** Assoc. Prof. Quoc-Ngoc Ly
**Team:** Ngoc-Thao Le (me) and Cat-Thanh Hoang-Le
**Paper:** Ngoc-Thao Le, Cat-Thanh Hoang-Le, Quoc-Ngoc Ly. *Text-Driven 3D Interior Scene Generation Using 3D Gaussian Splatting.* SOICT 2025, Springer, pp. 97–110. [doi:10.1007/978-981-92-2597-2_8](https://doi.org/10.1007/978-981-92-2597-2_8)
**Thesis:** graded 9.8/10, the highest score in the Computer Vision committee at the August 2025 thesis defence session.

#### The problem
Making a 3D model of a room usually needs special software and many hours of work. Recent methods can create a 3D room from a sentence, but they still have clear problems. Objects are often broken or repeated in the 360° image that the 3D scene is built from (Fig. 2). Surfaces can look rough, and small "floating" pieces appear in empty space. The process is also slow. There was also no shared set of test prompts for indoor scenes, so methods were hard to compare fairly.

#### My role
I was the main author and did most of the work. I designed and ran the experiments, wrote the code changes, and wrote the paper. My teammate, Cat-Thanh Hoang-Le, reviewed related work and background and helped me write the documentation.

#### Method
The pipeline builds on an existing method, FastScene, and has two stages (Fig. 1):

1. **Text to images.** A diffusion model (Diffusion360) creates a 360° panorama from the prompt. The panorama is then turned into many normal "perspective" views, and an inpainting step (PNVI) fills the gaps.
2. **Images to 3D.** The views are used to train a 3D Gaussian Splatting model, which can be rendered in real time from any angle.

I made three changes:

- **Choosing a better panorama (Best-of-N).** Instead of keeping the first panorama, the system creates four with different random seeds. It then keeps the one with the best balance of two scores: how well it matches the text (CLIP score) and how smoothly its edges join (discontinuity score).
- **Depth guidance for 3D Gaussian Splatting.** I added estimated depth maps (Depth Anything V2) as an extra training signal, so the model keeps walls, floors and furniture in the right place.
- **A faster inpainting step.** I rewrote parts of the PNVI code, with caching, mixed-precision inference, tighter loops and simpler file input/output.

To test the system, we wrote 50 prompts in both English and Vietnamese, covering 34 room types, from living rooms to mudrooms.

#### What I found
- **Panorama choice.** Best-of-N matched the text better (CLIP 55.69 → 60.03) and had far fewer broken edges (discontinuity 111.48 → 45.24). It also beat a newer model, Flux2Pano, on both scores (Fig. 3). The cost is time: this step went from 3.1 to 19.1 seconds.
- **Speed.** The inpainting step went from 122 to 80 seconds (35% faster). This saving offsets the extra time that Best-of-N adds.
- **Depth guidance.** Rendered views were closer to the training views (PSNR 26.42 → 27.43 dB; SSIM 0.878 → 0.897), and surfaces looked smoother, with fewer floating pieces (Fig. 4 and the video). However, LPIPS became worse (0.151 → 0.165). In some scenes, such as the laundry room, the depth term moved texture errors to another place instead of removing them.

These scores compare the 3D model with the same images it was trained on, which the pipeline itself created. They show that the 3D model is more faithful to its input. They do not show that the rooms look more real to people. We also did not report results separately for English and Vietnamese prompts.

#### Reflection
This project taught me how to run a fair experiment: start from a clear baseline, change one part at a time, and report the results that go against you as well as the ones that support you. It also showed me what is missing. I can say that the system scores better, but no person ever looked at these rooms and told me whether they were useful, believable or easy to change. I hoped the tool could help non-experts picture a space, but I never tested that hope.

The trade-off in Best-of-N also stayed with me. Better quality cost more GPU time, and I had to recover that time somewhere else. When I now think about AI for sustainable societies, I see the same question at a bigger scale: who gains from a better model, and what does it cost to run?

My current work moves in this direction. In the Hai-Lin VR study I use the same skills in 3D and generative AI, but I now measure how people respond, not only how the model performs.

#### Visuals
All rooms in these figures are AI-generated, not photographs (caption note required by AGENTS.md).

- **Fig. 1** `figures/fig1_pipeline.png` (from the paper). Alt: "Diagram: a text prompt becomes a selected 360° panorama, then several perspective views, then a 3D scene built with depth-guided Gaussian Splatting."
- **Fig. 2** `figures/thesis_object_mismatch_oneshot.png` (from the thesis). Caption: "One-shot generation can repeat objects: this bedroom panorama has two beds." Alt: "A 360° bedroom panorama in which the same bed appears twice."
- **Fig. 3** `figures/fig2_panorama_comparison.png` (from the paper). Caption: "One-shot (FastScene), Best-of-N and Flux2Pano, for one English and one Vietnamese prompt." Alt: "Panoramas of a bedroom and a kitchen from three methods; circles mark broken or repeated objects in the other two methods."
- **Fig. 4** (from the thesis; baseline left, depth-guided right). Pick two or three:
  - `figures/thesis_spa_baseline_vs_depth.png`. Alt: "Two renders of a spa room; the left one has a rough edge under the massage bed, the right one is smoother."
  - `figures/thesis_playroom_baseline_vs_depth.png`. Alt: "Two renders of a playroom; the left chair and table are distorted, the right ones are more solid, though both still show some artifacts."
  - `figures/thesis_laundry_baseline_vs_depth.png`. Caption: "Here the depth term moves the texture error rather than removing it." Alt: "Two renders of a laundry room; circles mark a grainy area on a different washing machine in each render."
  - `figures/thesis_reading_nook_baseline_vs_depth.png`, `figures/thesis_mudroom_baseline_vs_depth.png` (spare).
- **Video** `figures/clip_baseline_vs_ours.mp4` (12 s, 1280×360, no sound, labelled). Cut from your screen recordings `visualization/Baseline.mp4` and `Ours.mp4`, cropped to the viewer only (the browser tabs and the ngrok address are removed). Caption: "Moving through the generated spa scene: baseline (left) and depth-regularized 3DGS (right). The two camera paths are similar but not identical." Alt: "Side-by-side video of a camera moving around a massage table in two 3D reconstructions of the same AI-generated spa room."

#### Links to themes
- **AI:** generative models, 3D reconstruction, careful evaluation.
- **XR (partly):** 3D Gaussian Splatting renders in real time, which is useful for VR scenes. This project did not include a VR study.
- Not tagged `sustain`, `empathy` or `pd`: the project had no sustainability outcome and no participants.

---

## Phần C. Câu hỏi cho bạn

Đã trả lời hết Q1–Q9 (19/12). Q9: ghi theo đợt bảo vệ (tháng 8/2025), không ghi theo khóa, vì đợt đó có cả sinh viên K20 bảo vệ.

---

## Phần D. Đề xuất sửa `profile.yaml` (chưa sửa, chờ bạn đồng ý)

Mục `highlights > soict`:
- `role`: "First and corresponding author; led a team of two" → **"First and corresponding author; main contributor, working with one teammate (supervisor: Assoc. Prof. Quoc-Ngoc Ly)"**
- `points`: "Improved reconstruction quality (PSNR +1.01 dB; SSIM +0.0193) and cut processing time by 35% (122 to 80 s) against the baselines." → **"Better panorama choice (CLIP 55.69 → 60.03; discontinuity 111.48 → 45.24) and closer 3D fit to the input views (PSNR +1.01 dB, SSIM +0.019; LPIPS slightly worse); inpainting step 35% faster (122 → 80 s), which offsets the extra time of Best-of-N."**
- `todo: Why this matters for sustainable interaction` → thay bằng một câu trung thực, ví dụ: **"No users took part; the project showed me the limits of judging a system only by metrics, which led me to human-centred studies such as Hai-Lin."**

Mục timeline `soict` text: "PSNR +1.01 dB, SSIM +0.0193, processing time -35%." → **"Panorama selection, depth-guided 3D Gaussian Splatting, inpainting step 35% faster."**
