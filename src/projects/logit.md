---
# One file per project. The Explorer drawer, the page /projects/<slug>/ and the Low-carbon text all render this file.
# Facts here come from the owner's project draft (LOGiT_project_draft.md v3, 2026-12-17), Part 2, the team's pitch deck and demo video,
# and the GDSC-HCMUS post of 3 March 2024 (result). Hoa et al. (2019) was added on 2026-12-22 as background; every source predates the project (January 2024). Nothing is added by the site.
id: logit
slug: logit
kicker: "GDSC Hackathon Vietnam 2024 · Top 4, Southern region"
title: LOGiT
subtitle: A health diary that connects patients and doctors after discharge
lede: >-
  Upper-level hospitals in Vietnam are overloaded, partly because patients who worry about a symptom often bypass local
  clinics and go straight to them. At GDSC Hackathon Vietnam 2024, our team of four built a mobile app that helps discharged patients log symptoms
  and take their medicine on time, and alerts their doctor when something looks wrong. I researched the problem,
  wrote the personas and designed the main screens. We finished in the Top 4 of the Southern region.
tags: [sustain]
facts:
  - [Event, "GDSC Hackathon Vietnam 2024, Southern region Demo Day, FPT University Ho Chi Minh City, 2 March 2024"]
  - [Result, "Top 4 of the Southern region"]
  - [Role, "Product manager, UI design and business analysis, in a team of four (leader: Võ Minh Khôi)"]
  - [Team, "Võ Minh Khôi, Nhâm Đức Huy, Lê Ngọc Thảo, Trần Thiên Phúc"]
  - [When, "January – March 2024"]
# the short version, in the order AISS asks for: background, contribution, skills needed (and what I did), outcome
brief:
  background: >-
    Upper-level hospitals in Vietnam are overloaded, partly because many patients bypass local clinics. After they leave hospital, patients forget
    symptoms and medicine, or travel far to ask whether a symptom is serious. LOGiT keeps patients and doctors in touch between appointments.
  contribution: "Product manager in a team of four. Võ Minh Khôi led the team, and we worked out the solution together."
  skills:
    - [Product management, "Divided the tasks and kept track of the work."]
    - [Problem research, "Researched hospital overcrowding, care after discharge and the difficulties of patients and doctors."]
    - [Personas, "Wrote the personas. They were assumed, with one doctor's quick check of the problem."]
    - [App interface design, "Designed the main feature screens for patients and doctors."]
    - [Presenting, "Presented LOGiT with my team at the Demo Day."]
  outcome: "A working app shown on the Android emulator, and Top 4 in the Southern region. No patients or doctors have tested it."
status:
  - { label: Problem research, state: done, note: "Overcrowded hospitals and follow-up care after discharge" }
  - { label: Personas and solution, state: done, note: "Assumed personas, with one doctor's quick reality check" }
  - { label: Main screens, state: done, note: "Interface design for patients and for doctors" }
  - { label: Working app, state: done, note: "Flutter and Firebase, shown on the Android emulator" }
  - { label: Testing with patients and doctors, state: none, word: "Not done", note: "Only the team tested it, on the emulator" }
  - { label: Prescription scanning and a telehealth link, state: none, note: "Planned by the team, never built" }
hero: hero
figures:
  hero:
    photo: logit-logo
    transparent: true
    alt: "The LOGiT logo: the word LOGiT in bold black capitals, with a red medical cross in the place of the T."
    caption: "The LOGiT logo. “Log it”, with the T drawn as a medical cross."
    tilt: 1.5
  login:
    photo: logit-login
    wide: true
    alt: "The login screens of the two apps side by side. A yellow arrow points to the patient app on the left, and another points to the doctor app on the right."
    caption: "One app, two kinds of users: the patient sign-in on the left, the doctor sign-in on the right."
    tilt: -0.5
  demo-patient:
    video: logit-patient
    poster: logit-patient-poster
    size: lg
    alt: "A silent excerpt of the demo with two phones side by side. A health blog with articles, a body figure on which a symptom is logged, and a reminder screen."
    caption: "The patient side in our demo: health articles, logging a symptom on a body figure, and reminders."
    note: "20 seconds, no sound. It starts only when you press play."
    tilt: 0.6
  demo-doctor:
    video: logit-doctor
    poster: logit-doctor-poster
    size: lg
    alt: "A silent excerpt of the demo with two phones side by side. A doctor creates a diagnosis and opens a medical record, then a notification list shows an alert about a patient's symptom."
    caption: "The doctor side in our demo: a diagnosis and a medical record, and an alert about a patient's symptom."
    note: "10 seconds, no sound. It starts only when you press play."
    tilt: -0.6
  demo-both:
    video: logit-both
    poster: logit-both-poster
    size: lg
    alt: "A silent excerpt of the demo with two phones side by side. They connect by QR code. Then an appointment request is sent, messages are exchanged and an appointment is booked."
    caption: "Both sides in our demo: connecting by QR code, then an appointment request, messages and booking."
    note: "24 seconds, no sound. It starts only when you press play."
    tilt: 0.5
  club:
    photo: logit-club
    wide: true
    alt: "Fourteen young people pose in two rows in front of the Hackathon Vietnam banner for the Southern region Demo Day, some making hand signs."
    caption: "At the Demo Day, with the HCMUS teams and the GDSC-HCMUS club. Photo: GDSC-HCMUS."
    tilt: -0.7
---

## The problem

Upper-level hospitals in Vietnam are overloaded. In 2023, news reports described patients leaving home at 3 or 4 am to queue for a check-up. The queue is only the visible part of the problem. Many patients bypass local clinics and travel to these hospitals, even when they could be treated closer to home. According to a 2015 Ministry of Health review, this was true for 54 to 65% of patients at central hospitals (cited in Hoa et al., 2019).

Why do they go so far? Hoa et al. explain that patients expect better care at large hospitals, and suggest that some are unsure how severe their condition is. Our team saw the same worry: when patients cannot judge a symptom, they want a big hospital to check it. This was our reading of the problem, and we did not measure it.

We chose one part of this problem: what happens after patients leave hospital. We saw four difficulties:

- They forget the details of their symptoms by the time they see the doctor again.
- They forget their medicine or take the wrong dose.
- Some travel long distances just to ask whether a symptom is serious.
- Doctors are overloaded and find it hard to see which patients need help first.

This led to our idea: if patients and doctors can stay in touch between appointments, the doctor can judge whether a symptom needs a visit, and some trips to a crowded hospital can be avoided.

## The Sustainable Development Goals

Our proposal named two of the United Nations' Sustainable Development Goals. They are the goals we aimed at. We did not measure any effect on them.

:::sdg
- 3: The app is meant to make care after discharge easier to reach, to monitor and to manage, for patients and for their doctors.
- 11: Fewer unnecessary hospital visits would help hospitals in crowded cities deliver care more efficiently.
:::

## My role

- **Product management.** I divided the tasks and kept track of the work. Our team leader, Võ Minh Khôi, stepped in when needed.
- **Research.** I researched the problem: hospital overcrowding, follow-up care after discharge and the difficulties of patients and doctors.
- **Personas and solution.** I wrote the personas and worked out the solution together with the team.
- **UI design.** I designed the main feature screens of the app.
- **Testing.** Like everyone in the team, I tested the app on the Android emulator.
- **Presenting.** I presented LOGiT with my team at the Southern region Demo Day.

## What we built

A mobile app (Flutter and Firebase) with two kinds of users.

@fig login

For **patients**:

- A health diary to log unusual symptoms and see how they change over time.
- Reminders for medicine, appointments and other daily health tasks.
- Health articles related to their condition, from trusted sources, which they can bookmark.

@fig demo-patient

For **doctors**:

- An alert when a patient reports an unusual symptom, so they can give advice or book an appointment.
- An archive of each patient's documents and the doctor's notes over time.

@fig demo-doctor

For **both**: connecting by QR code or text code, appointment booking and in-app messaging. In the demo, a patient sends an appointment request from a symptom report, the two sides chat, and the patient is told when the doctor confirms.

@fig demo-both

### Assumed personas

We designed around assumed personas: a 45-year-old woman with a long-term illness who cares for her family, a doctor at a busy private clinic, and public and private hospitals. The personas were not built from interviews with patients. As a quick reality check, a teammate asked a doctor he knows whether the problems we described were real, and the doctor confirmed them. Beyond that check, the idea was not tested with patients or doctors.

## What we planned next

- Scanning prescriptions automatically to make the app easier for older users.
- A telehealth link between levels of care: when a patient visits the nearest local clinic, the doctor there can easily consult a specialist at a higher-level hospital.

Neither was built.

## At the Demo Day

Our team presented LOGiT at the Southern region Demo Day of GDSC Hackathon Vietnam 2024, at FPT University Ho Chi Minh City on 2 March 2024. The post of the GDSC-HCMUS club on 3 March 2024 lists LOGiT in the Top 4 of the Southern region.

@fig club

## What I learned

:::cards
- **Design for more than one stakeholder.** Patients want reassurance and simple reminders; doctors want fewer, clearer alerts. A feature that helps one side can overload the other, for example too many symptom reports.
- **Health data needs more than a secure database.** We relied on Firebase security, but a real system would also need clear rules on consent, who sees what, and what happens if an urgent symptom is missed.
- **Personas are not people.** Our personas were reasonable guesses, checked only by one doctor. It took me until Hai-Lin, in 2026, to really act on this lesson and let interviews and fieldwork shape the design.
- **Sustainability is also social.** Fewer unnecessary trips and hospital stays save patients time and money and ease pressure on health workers. This was my first project framed around the Sustainable Development Goals.
- **Digital is not yet easier.** Hospitals in Vietnam are moving to digital records, which is a good sign. But in this middle stage, staff often keep paper records and also upload them to the system, so going digital can add work before it saves any. An app like LOGiT only reduces the load on doctors if it fits into how hospitals really work.
- **The real goal is healthier communities.** I kept asking how a tool like this could truly reduce the burden on doctors and hospitals, and help people understand their own health better, not just send more messages to a busy clinic.
- **Medical AI must not guess.** We planned to add AI later. I learned that this is the riskiest part: an AI that compares a patient's own words about a symptom with a doctor's medical terms must understand medical meaning very precisely, or it may give a wrong signal. For health, privacy and accuracy come before convenience.
:::

## Credits and sources

:::refs
- Hoa, N. T., Tam, N. M., Derese, A., Markuns, J. F., & Peersman, W. (2019). Patient experiences of primary care quality amongst different types of health care facilities in central Vietnam. *BMC Health Services Research, 19*, 275. [doi:10.1186/s12913-019-4089-y](https://doi.org/10.1186/s12913-019-4089-y). Added when I wrote this page; it was not in our 2024 proposal.
- Hospitals in HCM City face overcrowding (20 February 2023). Viet Nam News. [vietnamnews.vn](https://vietnamnews.vn/society/1485257/hospitals-in-hcm-city-face-overcrowding.html)
- Bệnh viện Việt Đức quá tải, bệnh nhân tới khám tăng kỷ lục (25 July 2022). VietnamPlus. [vietnamplus.vn](https://www.vietnamplus.vn/benh-vien-viet-duc-qua-tai-benh-nhan-toi-kham-tang-ky-luc-post807564.vnp)
- Why are hospitals so overcrowded and is there anything that can be done? (7 January 2023). The Irish Times. [irishtimes.com](https://www.irishtimes.com/health/2023/01/07/why-are-hospitals-so-overcrowded-and-is-there-anything-that-can-be-done/)
:::

**Credits.** Team LOGiT: Võ Minh Khôi (leader, full-stack), Nhâm Đức Huy (UI design, front end), Lê Ngọc Thảo (product manager, UI design, business analysis), Trần Thiên Phúc (back end). All of us tested the app. Built with Flutter and Firebase.

**Images.** The login screens and the three clips are from our own demo video (the screen recording of the app running on the Android emulator). The group photo is from the GDSC-HCMUS club (Google Developer Group on Campus, HCMUS). The result is from the club's post of 3 March 2024. The names, photos and numbers shown in the demo app are sample data.

**Sustainable Development Goals.** The icons are from the United Nations, shown whole and unaltered, for information only. This page has not been approved by the United Nations and does not imply its endorsement.
