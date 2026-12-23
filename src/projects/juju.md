---
# One file per project. The Explorer drawer, the page /projects/<slug>/ and the Low-carbon text all render this file.
# Facts here come from the owner's project draft (JUJU_project_draft.md v4, 2026-12-18), Part 2, the team's pitch deck, the demo video
# and the organisers' slide in the owner's photo. Nothing is added by the site.
id: juju
slug: juju
kicker: "Global AI Week AI Hackathon 2024 · Finalist (top 15)"
title: JUJU
subtitle: An AI travel companion for independent travellers in Jeju
lede: >-
  Independent travellers in Jeju face Korean-only signs and too many choices, and see little local culture beyond the
  famous sights. At the Global AI Week AI Hackathon 2024, our team built a mobile app for them. An AI plans
  a trip that you can then edit, the app translates Korean menus and signs from a photo, and a culture quiz unlocks
  vouchers at local shops. We were one of the 15 finalist teams and the only team from Vietnam. I led the team and
  designed the AI prompts, the retrieval system and the interface.
tags: [ai, sustain]
facts:
  - [Event, "Global AI Week AI Hackathon 2024, organised by Upstage with the Jeju Creative Economy Innovation Center"]
  - [Result, "Finalist, one of the top 15 teams and the only team from Vietnam"]
  - [Role, "Team leader, business analysis, prompt and retrieval design, UI design"]
  - [Team, "Team HKKT: Võ Minh Khôi, Văn Tuấn Kiệt and Lê Ngọc Thảo in the final; Bui Quoc Huy also took part in the qualifying rounds"]
  - [When, "Online rounds July – August 2024; final and demo day in Jeju, South Korea, 27 – 29 September 2024"]
# the short version, in the order AISS asks for: background, contribution, skills needed (and what I did), outcome
brief:
  background: >-
    More and more people plan their own trips. On Jeju Island, South Korea, they face Korean-only menus and signs, too many places to choose
    from, and little contact with local culture beyond the famous sights. JUJU is an app that plans, translates and leads visitors to local shops.
  contribution: "Team leader. We were three in the final, and we built the itinerary planner together."
  skills:
    - [Leading a team and business analysis, "Led the team and analysed what independent travellers need."]
    - [Prompt design, "Designed the prompts for the AI itinerary planner, which the user can then edit."]
    - [Retrieval (RAG) and building a dataset, "Built the Jeju dataset and connected it to the chatbot."]
    - [App interface design, "Designed the interface of the app."]
    - [Presenting, "Pitched JUJU to the judges at the final in Jeju."]
  outcome: "A working mobile app, one of 15 finalists and the only team from Vietnam. We used it ourselves in Jeju. We did not test it with other travellers."
status:
  - { label: Problem and concept, state: done, note: "Independent travellers on Jeju: too many choices, Korean-only signs, little local culture" }
  - { label: Working app, state: done, note: "Flutter and Firebase with Upstage Solar models, shown in a demo video" }
  - { label: Pitch in Jeju, state: done, note: "Final and demo day, 27 – 29 September 2024" }
  - { label: Finalist, state: done, note: "One of 15 teams" }
  - { label: Testing with other travellers, state: none, word: "Not done", note: "Only the team used the app, in Jeju" }
  - { label: Voice translation and weather-based suggestions, state: none, note: "Planned by the team, never built" }
hero: hero
figures:
  hero:
    photo: juju-logo
    transparent: true
    alt: "The JUJU logo: the word JUJU in cream capital letters on a round teal badge, with a small orange flame shape above the last U."
    caption: "The JUJU logo."
    tilt: 1.5
  demo-plan:
    video: juju-plan
    poster: juju-plan-poster
    layout: phone
    alt: "A silent screen recording of the app on a phone. The traveller picks dates, a budget and the number of travellers, then a day-by-day plan appears with an estimated cost. The traveller opens a place and adds or removes places from the list."
    caption: "The planner in our demo: dates, budget and group size go in, a day-by-day plan with an estimated cost comes out, and places can be added or removed."
    note: "21 seconds, no sound. It starts only when you press play."
    tilt: -0.6
  demo-chat:
    video: juju-chat
    poster: juju-chat-poster
    layout: phone
    alt: "A silent screen recording of the chat assistant. The traveller types a question about the ecosystem of Jeju and the assistant answers with a paragraph of text."
    caption: "The assistant in our demo: a question about Jeju's ecosystem, and its answer."
    note: "14 seconds, no sound. It starts only when you press play."
    tilt: 0.6
  demo-translate:
    video: juju-translate
    poster: juju-translate-poster
    layout: phone
    alt: "A silent screen recording of photo translation. A photographed Korean menu with a bowl of food is shown, a button reads Translate to English, and the translated menu with prices appears below it."
    caption: "Photo translation in our demo: a photographed Korean menu is read and translated into English."
    note: "14 seconds, no sound. It starts only when you press play."
    tilt: -0.5
  demo-explore:
    video: juju-explore
    poster: juju-explore-poster
    layout: phone
    alt: "A silent screen recording of the home screen. A map of Jeju, a row of cultural attractions, a page with the details of the Manjanggul Lava Tube and a row of special cuisines and cafés."
    caption: "The home screen in our demo: a map, cultural attractions, a page for each place, and local food and cafés."
    note: "14 seconds, no sound. It starts only when you press play."
    tilt: 0.5
  demo-quiz:
    video: juju-quiz
    poster: juju-quiz-poster
    layout: phone
    alt: "A silent screen recording of the culture quiz. True-or-false questions about Jeju, then a result screen with no correct answers, then a result screen with three correct answers and a voucher."
    caption: "The culture quiz in our demo: true-or-false questions about Jeju, then a result. A pass earns a voucher."
    note: "9 seconds, no sound. It starts only when you press play."
    tilt: -0.6
  pitch:
    photo: juju-pitch
    wide: true
    alt: "Two team members stand at a lectern, one speaking into a microphone, beside a large screen that shows the app's itinerary-planning screens under the title App Features. Other teams sit at tables in front, seen from behind."
    caption: "Pitching JUJU at the final in Jeju. The slide shows the itinerary-planning screens. Photo: the organisers of the Global AI Week AI Hackathon."
    tilt: -0.6
  organisers:
    photo: juju-organisers
    alt: "A large screen in the hall in Jeju shows the organisers' slide About the Global AI Week AI Hackathon: over 610 participants from over 43 countries, a final of 15 teams from 13 countries, and 13 global AI and business experts."
    caption: "The organisers' slide: over 610 participants from over 43 countries; a final of 15 teams from 13 countries."
    tilt: 0.6
  table:
    photo: juju-table
    alt: "On a table, a laptop shows a mountain landscape, next to a plush mascot toy with a green screen face and the text fit@hcmus, a Global AI Week sign and a team name card."
    caption: "Our table during the final."
    tilt: -0.8
  group:
    photo: juju-group
    alt: "Dozens of people in dark team shirts pose in a hall under a Global AI Week banner. Some hold signs and make hand gestures."
    caption: "A group photo at the final in Jeju. Photo: the organisers."
    tilt: 0.5
---

## Where it came from

In 2023 our team built S:Tour, a web app for heritage and craft tourism in Vietnam, which won First Prize at WebDev Adventure. It used ordinary routing algorithms and no AI. JUJU is the next version of the same idea: a travel companion that connects visitors with local culture, now with AI, and designed for Jeju Island in Korea.

## The problem

More and more travellers plan their own trips instead of joining tours. On Jeju they face:

- Too many places to choose from, and no easy way to plan a trip that fits their days, budget and group.
- A language barrier: menus, signs and many local services are in Korean only.
- Little contact with local culture beyond the famous sights.

A published survey fits this picture. In spring 2024, a few months before the hackathon, McKinsey surveyed 5,061 travellers in five countries. Only 17% had used a travel agent in the past year, and the reason given most often for not using one was wanting full control of the itinerary.

## My role

- **Leading the team** and analysing what travellers need (business analysis).
- **Prompt design** for the itinerary planner, which the three of us built together.
- **Retrieval (RAG).** I built the Jeju dataset and connected it to the chatbot, so that its answers are based on real places and events.
- **UI design** of the app.
- **Pitch.** I pitched JUJU to the judges at the final in Jeju.

## What we built

A mobile app (Flutter and Firebase) that uses Upstage's Solar language models. The clips below are cropped from our demo video. They show only the app, without sound, and they start only when you press play.

### AI itinerary, then human control

The user enters dates, budget, number of people and daily hours. The AI suggests a day-by-day plan. The user can then add or remove places and change the plan by hand. We wanted the AI to suggest, not to decide.

@fig demo-plan

### Conversational assistant

A travel assistant that answers questions about Jeju. Its answers draw on a dataset we built about Jeju's places, food and events (retrieval-augmented generation).

@fig demo-chat

### Photo translation

The user takes a photo of a menu or a sign. The app reads the Korean text and translates it into English.

@fig demo-translate

### Local culture and shops

A home screen with places, local dishes and events. A short quiz about Jeju culture gives users vouchers to spend at local shops and attractions.

@fig demo-explore

@fig demo-quiz

### Marketplace and community

- **Local marketplace.** The app holds data on real local stores and on Jeju's specialty products, with clear origin information, and our demo shows some of it. In our design, sellers who want to be promoted in the app offer vouchers to users instead of paying for ads. The store data is real. The vouchers in the demo are samples.
- **Travel community.** Travellers write reviews, share short videos and posts, and publish their own custom tours for others to follow.

## What we tested, and what we did not

We did not run a study with other travellers, so we cannot say whether JUJU helps them. We did use the app ourselves: during the final in Jeju we were visitors too, and we planned our own trips around the island with it. That was useful, but we built the app, so we were not neutral users.

We also checked the AI itineraries by hand, for whether the distances made sense and whether the places in each day connected logically for walking or driving. That is a sanity check, not a measured evaluation.

Our two personas, an independent traveller from the US and a family traveller from Japan, were assumptions based on published travel surveys, not on interviews. Voice translation and weather-based suggestions were planned and not built.

## At the final in Jeju

The final hackathon and demo day took place in Jeju, South Korea, on 27 – 29 September 2024. According to the organisers' slide, the event drew over 610 participants from over 43 countries, and 15 teams from 13 countries reached the final. We were the only team from Vietnam.

@fig pitch

@gallery organisers table group

## What I learned

:::cards
- **AI should suggest, people should decide.** Travellers who plan their own trips want control over them. So the AI makes a first plan, and the user can change every part of it.
- **A travel AI can be confidently wrong.** We grounded the chatbot in our own Jeju dataset to reduce this, but we did not measure how much it helped. A real product would need checks before it sends someone to a closed restaurant.
- **"Sustainable tourism" needs a clearer meaning.** Our vouchers send visitors to local shops, which is meant to support the local economy. But Jeju already struggles with too many tourists: in 2024 the island discussed an eco-tourism tax because of pollution and sewage from more than 10 million visitors a year. An app that makes travel easier could add to that pressure. Today I would design JUJU to spread visitors across quieter places and seasons, and I would measure whether it does.
- **Language access is part of accessibility.** For a visitor who cannot read Korean, a menu or a bus sign is a real barrier. Translating it from a photo is a small feature, but it can make travelling alone less stressful.
- **Using what you built.** In Jeju we became our own users and planned our trips with JUJU. It showed us quickly where a plan felt rushed or a route made no sense. It also showed me why a team cannot be its own only test group.
- **Learning from the room.** We were the only Vietnamese team among the final 15. Watching the international teams pitch taught me a lot about how to present an idea and which new tools other teams were using.
:::

## Credits and sources

:::refs
- McKinsey & Company (29 May 2024). The way we travel now. [mckinsey.com](https://www.mckinsey.com/industries/travel/our-insights/the-way-we-travel-now/). Added when I wrote this page; it was not in our pitch.
- The Korea Times (15 March 2024). Jeju Island considers introducing eco-tourism tax. [koreatimes.co.kr](https://www.koreatimes.co.kr/southkorea/society/20240315/jeju-island-considers-introducing-eco-tourism-tax)
:::

**Credits.** Team HKKT: Võ Minh Khôi (full-stack development, photo translation), Văn Tuấn Kiệt (LLM chat assistant) and Lê Ngọc Thảo (team lead, business analysis, prompt and RAG design, UI design, pitch). All three of us built the personalised itinerary planner together. Bui Quoc Huy, our fourth member in the qualifying rounds, helped shape the early AI direction and did not take part in the final. Built with Flutter, Firebase and Upstage Solar models (chat, document parsing, translation, embeddings).

**Images.** The clips are cropped from our demo video, which also uses third-party background footage credited as "Mesmerizing Time". That footage is not used on this page. The maps in the app screens are Google Maps. The pitch photo and the group photo were taken by the organisers of the Global AI Week AI Hackathon and are used here with credit. The store data in the app is real, and the vouchers shown in the demo are samples. {{draft: where the place photos in the app screens came from}}
