---
# One file per project. The Explorer drawer, the page /projects/<slug>/ and the Low-carbon text all render this file.
# Add a new project by copying this file: set `id` to the matching id in profile.yaml (roots and highlights).
# Facts here come from the owner's project draft (TEEP_project_draft.md v5, 2026-12-16). Nothing is added by the site.
id: ncku
slug: hailin
kicker: "TEEP 2026 · Visual Cognition and Modeling Lab, NCKU"
title: Hai-Lin
subtitle: Visual attention, connectedness and empathy when a VR agent speaks for a wetland
lede: >-
  In a two-month research internship in Taiwan, I designed a VR study that compares two ways of presenting
  the same land-use conflict in the Taijiang wetland: through Hai-Lin, an agent who speaks for the place,
  or through a text dashboard. I wrote the proposal, built the Unity prototype and ran the fieldwork.
  The study is partly piloted.
tags: [xr, empathy, sustain, ai]
facts:
  - [Programme, "TEEP 2026"]
  - [Role, "Research Intern"]
  - [Supervisor, "Distinguished Prof. Cheng-Ta Yang"]
  - [Lab, "Visual Cognition and Modeling Lab, National Cheng Kung University (NCKU), Taiwan"]
  - [When, "May – June 2026"]
# the short version, in the order AISS asks for: background, contribution, skills needed (and what I did), outcome
brief:
  background: >-
    Taijiang is a wetland on the coast of Tainan, Taiwan, where people farm clams and wintering waterbirds feed. It is also a target for
    new solar farms. Decisions like this often show nature only as maps, numbers and scores. My question: if the wetland took part as a voice,
    would people look at it, relate to it and decide differently?
  contribution: "My own project, from the proposal to the prototype. My supervisor and the lab gave feedback every week, and my lab mentor helped with the VR equipment."
  skills:
    - [Experimental design, "Wrote the proposal: hypotheses, two conditions, rules for equal information and a plan for 36 participants."]
    - [Interviews and field observation, "Planned and ran the fieldwork in Taijiang: three interviews and an observation form."]
    - [Character design with AI tools, "Drew Hai-Lin on paper, then refined her with AI tools for images, the 3D model and the skeleton."]
    - [VR prototyping in Unity, "Built the scenario flow, dialogue, animation and data logging, and connected the eye tracker."]
  outcome: "A complete study design and a Unity prototype whose scenario flow, dialogue and choice logging work. One person has tried the opening part. Eye tracking is not accurate yet, and there are no study results yet."
status:
  - { label: Study designed, state: done, note: "Hypotheses, conditions, scenarios, equal-information rules" }
  - { label: Prototype built, state: done, note: "Scenario flow, dialogue, animation and choice logging work" }
  - { label: Eye tracking, state: partial, note: "Connected, not yet accurate" }
  - { label: Pilot, state: partial, note: "One lab member tried the opening part" }
  - { label: Main study, state: next, note: "36 people, after ethics approval" }
  - { label: Results, state: next, note: "None yet" }
hero: hailin
figures:
  hailin:
    photo: hailin
    alt: "Hai-Lin, a friendly bird character with a woven farmer's hat, open white wings, a green woven vest, a skirt of leaves and shoes shaped like oyster shells."
    caption: "Hai-Lin, rendered from her 3D model."
    tilt: -1.4
  moodboard:
    photo: moodboard
    wide: true
    alt: "A moodboard titled Design Process. Hai-Lin stands in the middle, with arrows to close-ups of her woven conical hat, her bird face, her woven vest, her leaf skirt and her oyster-shell shoes. Around them are the references: tourists in conical hats on a mangrove canal, wetland birds including the Black-faced Spoonbill, a mangrove tunnel over a river, oyster beds, and a person in a bright green jacket whose face is covered by a heart."
    caption: "The moodboard: details of Hai-Lin next to the references from Taijiang that inspired them."
    tilt: -0.5
  rigging:
    photo: rigging
    alt: "A laptop screen showing the AccuRIG tool, with a dark 3D model of Hai-Lin and coloured joint markers. A cup of tea stands beside the laptop."
    caption: "Rigging her skeleton in AccuRIG."
    tilt: 1
  model:
    video: hailin-model
    poster: hailin-poster
    alt: "A ten-second clip of Hai-Lin's animated 3D model moving on a plain grey floor, with a small cat sticker drifting across the frame."
    caption: "A motion of Hai-Lin in the scenario."
    note: "Ten seconds. It starts only when you press play."
    tilt: -1
  presentation:
    photo: presentation
    alt: "Presenting the Hai-Lin project to the lab. A wall screen shows a slide titled Hai-Lin Project."
    caption: "Presenting my weekly progress at the lab meeting."
    tilt: 1
  lab:
    photo: lab
    alt: "A lab room with a patterned carpet, camera tripods and computer monitors where the VR study is set up."
    caption: "The VR set-up area in the lab at NCKU."
    tilt: -1
  appa-roundtable:
    photo: appa-roundtable
    alt: "Five people sit around a table in front of a wall of sticky notes and smile for a selfie."
    caption: "Roundtable workshop at the 2026 APPA Summit & Conference, NCKU."
    tilt: -1
  appa-group:
    photo: appa-group
    alt: "A group of students and staff pose together in front of a conference banner."
    caption: "With other students at the 2026 APPA Summit & Conference."
    tilt: 1.2
  appa-prof:
    photo: appa-prof
    alt: "Distinguished Prof. Cheng-Ta Yang and I stand side by side in front of the APPA Summit & Conference slide, both wearing name badges."
    caption: "With my supervisor, Distinguished Prof. Cheng-Ta Yang, at the 2026 APPA Summit & Conference."
    layout: side
    tilt: -1.2
  state-machine:
    photo: state-machine
    zoom: true
    label: "State machine of Hai-Lin"
    alt: "State machine diagram of Hai-Lin in the VR scenario. It runs from Initialization to Calibration, Idle and Greetings, then into a Conversation block with Introduction, State Interaction (Environmental Awareness, Normal State, Distressed State), Decision Point and Feedback, and ends with Farewell. The paragraph above describes each transition."
    caption: "The state machine that drives Hai-Lin in the VR scenario."
---

## The problem

Taijiang is a wetland on the coast of Tainan. People farm hard clams in the ponds of Qigu and oysters along the Da-Chao-Gou canal. Wintering waterbirds, including the Black-faced Spoonbill, feed in the shallow water. The area is also a target for new solar farms.

Tools for this kind of decision often show nature as data: maps, numbers and scores. Nature becomes something to manage, not someone to listen to.

In May 2026 I visited Taijiang and interviewed two local residents and a national park officer, who is also a boat captain on the Sicao waterways. Three ideas came up again and again:

- People love the place deeply and have done all their lives.
- Fast development makes it hard to picture the wetland as living nature.
- People feel too small to change anything, so they see conservation as the government's job.

> "Taijiang chaiyo!" ("Keep fighting, Taijiang!")
> — the boat captain, ending our talk

This led to my research question: **if the ecosystem took part in the decision as a voice, instead of appearing as data on a screen, would people look at it, relate to it and decide differently?**

The study does not assume that one option is the right one. I build on Lambert (2024), who describes ecological empathy as having two parts: understanding how humans and other living things depend on each other, and being aware of more-than-human beings and taking their perspective. Lambert also sees ecological empathy as something people practise and build over time. One VR session cannot do that, so I only measure how people feel and understand in the moment.

## My role

I took this project from the proposal to the Unity prototype. I set up the experiment, ran the interviews and designed the character and the scenarios myself. My lab mentor, Noki, helped me with the VR equipment.

- Wrote the proposal and the experimental design: hypotheses, conditions, scenarios, rules for equal information, criteria and weights.
- Planned and ran the fieldwork in Taijiang: an observation form for the three people on the field trip with me (Noki, Azalea and Ted), and the three interviews.
- Designed the character Hai-Lin.
- Built the VR prototype in Unity: scenario flow, dialogue state machine, animation, eye tracking and data logging.

Every week I presented my progress at the lab meeting. My supervisor, Prof. Yang, and the lab members listened and gave me feedback, and through it I improved the design step by step. I also learned from the other members' psychology experiments, such as deepfake detection and the cold pressor test. This helped me grow in experimental design.

@fig presentation

## Method

### Design

Each participant tries both conditions (within-subject design):

:::cards
- **A. Hai-Lin.** An agent in VR explains the situation by speaking (with subtitles). She looks at the participant, uses gestures, calls them by name and can show that she cares about Taijiang.
- **B. Text dashboard.** The same content on text panels, with no agent.
:::

The order of the conditions is counterbalanced. Each scenario has two parallel versions, so participants never see the same wording or layout twice.

### Equal information

Both conditions give the same facts, options, consequence cards, uncertainty and feedback after each choice. Hai-Lin may show feelings about the place, but she never recommends an option, never thanks people for a choice and never judges it. Because condition B is text and condition A is an embodied agent, I will describe any difference as an effect of agent-based versus text-based communication. I cannot claim it is the effect of the agent's presence alone.

| | A: Hai-Lin | B: Text dashboard |
|---|---|---|
| Facts | Same | Same |
| Consequence cards | Yes | Yes |
| How content is given | Spoken by Hai-Lin, with subtitles | Text panels |
| Gaze, gestures, position | Yes | No |
| Uses the participant's name | Yes | No |
| Feelings about the place | Yes, but no recommendation | No |
| Praise or criticism of choices | No | No |

### Two connected scenarios

The first scenario is about clam ponds in Qigu and a plan to cover them with solar panels. The second is about floating solar panels on the Da-Chao-Gou canal, which connects the ponds. Both scenarios have the same five steps: local context, the conflict, four options, reviewing consequences and choosing, and feedback. The choice in the first scenario does not change the second one.

### Four options, none of them "correct"

:::cards
- **A. Energy first.**
- **B. Regulated solar** with farming kept.
- **C. Shared management** with local farmers.
- **D. Conservation zone** with no solar. It keeps the habitat and the farming practice, but it produces no local electricity.
:::

### Consequence cards

Each option has six cards: energy, livelihood, production, habitat, landscape and long-term uncertainty. The cards use careful language such as "may reduce" or "needs close monitoring", and avoid words such as "destroy" or "save".

### Values made visible

I scored each option from 1 to 5 on each criterion, and my supervisor reviewed the scores. Experts in Taijiang have not reviewed them, which is a limit of this version. The main set of weights puts habitat first (0.25), then livelihood (0.20). This is one stated set of values, not the truth, so I also test four other weight sets to see whether the results change.

### Measures

- **Eye tracking** (HTC Vive Pro 2 with a Tobii eye tracker): where people look, how soon and for how long. The tracker is installed but does not yet give valid data, so I need to check its accuracy before collecting data.
- **Choices and reaction times** in the scenarios.
- **Connectedness to nature:** the Connectedness to Nature Scale (Mayer & Frantz, 2004) once before VR, and the state version (Mayer et al., 2009) after each condition.
- **Empathy:** a self-report state empathy scale adapted from Shen (2010). In both conditions it asks about the same target, the animals, plants and people of Taijiang. Eye tracking gives extra behavioural information, but I do not treat gaze as a measure of empathy.

### Sample and questions

36 participants, with state empathy as the one main outcome. This gives about 83% power to detect a medium within-subject effect (d<sub>z</sub> = 0.5). It is not enough to detect a small effect. Before the main study, I will need ethics approval.

Compared with the dashboard, does Hai-Lin change (1) where people look, (2) how connected they feel to nature, (3) how much empathy they feel, and (4) what they choose? The fourth question is exploratory.

## What I built

### Hai-Lin

Her body is based on the Black-faced Spoonbill, with details from other rare birds of Taijiang. She wears a local Taiwanese farmer's hat. Her name means "sea and mountain", for the mixed landscape of Taijiang. Her personality is modelled on the people of Taijiang: humorous and amiable.

I drew her on paper first and wrote the prompts, then refined her one detail at a time with AI tools: Nano Banana 2 for images and textures, Hyper3D for the 3D model and AccuRIG for the skeleton. Then I animated her in Unity with a state machine, so her movements follow each step of the scenario.

@fig moodboard

@gallery hailin rigging model

### The scenario as a state machine

Made in Unity. Hai-Lin runs on the state machine below. After calibration she waits in an idle state. When a person comes closer than 3 metres (human distance, HD), she greets them, and if nobody responds she times out and goes back to idle. When the person accepts the conversation, she introduces herself and moves into the interaction states. There she is aware of the environment and stays in a normal state until an environmental conflict triggers a distressed state. She then proposes the problem, the person makes a decision, and Hai-Lin gives feedback. Feedback leads back to environmental awareness, and when the feedback is finished she says goodbye.

@fig state-machine

### Data logging

Gaze, first fixation, fixations, choices, reaction times and Hai-Lin's state are written to a CSV file.

### Status

The scenario flow, dialogue, animation and choice logging work. Eye tracking is connected but not yet accurate. Still to do: the full consequence-card interface, the complete scenarios, the pilot and the analysis.

@fig lab

## What I found so far

I have no results on the hypotheses yet. The pilot has only been partly run. What I have so far comes from the fieldwork, and it shaped the design.

- **What people notice first.** At the Birdwatching Pavilion, the three people on the field trip with me wrote down what they noticed in the first ten seconds. They noticed birds, bird movement and the open lake first. Then they noticed man-made things: railings, sandbags, supports for plants damaged by typhoons, a big red ball in the water. All three were surprised to see jellyfish in the river. I used this list to decide what Hai-Lin should point at.
- **What "hurts" the place.** When asked what Hai-Lin would point at to show she is hurting, all three named construction: new buildings and solar panels.
- **The interviews** gave me the three themes above: love for the place, difficulty seeing it as living nature, and a feeling of helplessness.
- **Pilot.** One person from the lab tried the opening part, where you meet Hai-Lin, but not the decision scenarios yet. They enjoyed the VR scene and talking with the agent. This is a good sign, but it may also be a novelty effect: people often enjoy VR simply because it is new. I need to keep this in mind when I read the results.

:::note
These are notes from a small number of people, not study results.
:::

## What I learned

:::cards
- **A fair comparison takes most of the work.** Most of my design time went into giving the dashboard the same content as the agent, so that the only real difference is the way the content is delivered.
- **Giving nature a voice also gives it influence.** A friendly bird with sad eyes can push people more than a chart can. That is why I wrote clear rules about what Hai-Lin must not say.
- **Gaze is not empathy.** Eye tracking shows where people look, not why. So I added a self-report measure instead of reading feelings from eye movements.
- **Measures depend on language.** The same questionnaire item can read differently in English and in Chinese, and to Western and East Asian respondents. Many of the questions from my lab were about this.
- **Interviews informed the design, but people did not design it with me.** In my next study, co-design comes first: local people should help define the problem, the options and the scores before anything is built.
- **VR has its own footprint.** A headset study about solar panels on a wetland is not carbon-free. The goal is to test whether this kind of interface helps people weigh trade-offs, before anyone uses it on a larger scale.
- **Everything was new to me.** Unity, experimental design in HCI and the way a psychology lab works were all new. The hardest skill was writing the research question: I made it narrower step by step until it was specific and possible to test. Empathy toward nature is still an open problem, and studying it well needs more interviews, more participants and more time.
:::

## Also during TEEP

I was a student volunteer at the 2026 APPA Summit & Conference at NCKU, "Exploring Human Wellbeing, Technology, and Social Resilience". I also joined its roundtable workshop, where students discussed current issues in psychology with professors.

@gallery appa-roundtable appa-group

@fig appa-prof

## Links to the themes of this portfolio

- **Sustainability:** a conflict between renewable energy, habitat and livelihoods, with the values written down and tested.
- **Empathy:** presenting nature as a subject in a decision interface, and measuring how people feel in the moment.
- **Participation:** a field observation form and interviews in Taijiang. Local people and experts have not reviewed the scenarios. I want to co-design my next study from the start, beginning with a place in Vietnam.
- **XR and AI:** an embodied agent that follows design rules so that it informs people without pushing them.

## References and credits

:::refs
- Lambert, L. M. (2024). Ecological empathy: Relational theory and practice. *Ecosystems and People, 20*(1), 2396919. [doi:10.1080/26395916.2024.2396919](https://doi.org/10.1080/26395916.2024.2396919)
- Mayer, F. S., & Frantz, C. M. (2004). The connectedness to nature scale: A measure of individuals' feeling in community with nature. *Journal of Environmental Psychology, 24*(4), 503–515. [doi:10.1016/j.jenvp.2004.10.001](https://doi.org/10.1016/j.jenvp.2004.10.001)
- Mayer, F. S., Frantz, C. M., Bruehlman-Senecal, E., & Dolliver, K. (2009). Why is nature beneficial? The role of connectedness to nature. *Environment and Behavior, 41*(5), 607–643. [doi:10.1177/0013916508319745](https://doi.org/10.1177/0013916508319745)
- Shen, L. (2010). On a scale of state empathy during message processing. *Western Journal of Communication, 74*(5), 504–524. [doi:10.1080/10570314.2010.512278](https://doi.org/10.1080/10570314.2010.512278)
:::

**Credits.** Supervisor: Distinguished Prof. Cheng-Ta Yang, VCM Lab, NCKU. Lab mentor: Noki. Field trip: Noki, Azalea and Ted. Programme: TEEP 2026.

**AI disclosure.** Hai-Lin was made with AI tools (Nano Banana 2, Hyper3D, AccuRIG) from my own sketches and prompts, then animated by me in Unity. All photos of other people are used with their approval.

{{draft: Sources of the reference photos in the moodboard to be added by the author.}}
