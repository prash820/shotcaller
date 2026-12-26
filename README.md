<p align="center">
  <img src="docs/banner.svg" alt="Shotcaller: the open index of edit styles for short video" width="100%">
</p>

<p align="center">
  <b>Tell your agent what the film is about. It picks the edit style, then builds it.</b><br>
  An open, machine-readable index of edit styles, formats, tools and checks for short vertical video.<br>
  Works with Claude Code or any agent that can read JSON or speak MCP.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#the-styles">The styles</a> ·
  <a href="#how-an-agent-uses-it">How it works</a> ·
  <a href="index/INDEX.md">Full index</a> ·
  <a href="#add-a-style">Add a style</a>
</p>

<!-- stats:start -->
<table align="center"><tr><td align="center"><b>51</b><br><sub>edit styles</sub></td><td align="center"><b>10</b><br><sub>looks with code</sub></td><td align="center"><b>7</b><br><sub>recipes</sub></td><td align="center"><b>56</b><br><sub>tools and skills</sub></td><td align="center"><b>8</b><br><sub>checks</sub></td></tr></table>
<!-- stats:end -->

## Why

Ask an agent for "a reel about X" and you get the same film every time: stock clips, a caption, a zoom. Editors do not work like that. They choose a grammar first, such as a split frame with proof on top, objects placed on a table, or one 3D room with a moving camera, and the grammar decides everything after it.

Shotcaller writes those grammars down. Each one says what the viewer sees, the beats in order, what to copy, what to leave out, the numbers measured from real films, and how much work it is. An agent reads that and makes a choice it can explain.

## Quick start

**1. Read it.** [`index/INDEX.md`](index/INDEX.md) is the whole index on one page. [`index/index.json`](index/index.json) is the same for machines.

**2. Plug it into your agent.**

```bash
git clone <this repo> && cd shotcaller
claude mcp add shotcaller -- python3 "$PWD/index/server.py"
```

Your agent now has six read-only tools:

| Tool | What it answers |
|---|---|
| `video_types` | Which kinds of video have a full recipe |
| `recipe` | The whole stack for one kind: steps, look, style, tools, voice, checks |
| `find` | Any entry by need, for example "tabletop explainer" |
| `get` | Everything about one entry |
| `looks` | The visual styles that have working code |
| `rules` | The must and never rules a film is held to |

The server only reads the index. It never runs a tool, spends, downloads or posts.

**3. Build a film.** The kit that makes the built styles is in this repo.

```bash
npm install
npx playwright-core install chromium
```

Then ask: *"Make a 30 second reel about ..."*. The agent starts from the `reel-director` skill with a four-line brief and waits for your yes.

## How an agent uses it

```mermaid
flowchart LR
  A[Your brief] --> B{Pick a style}
  B --> C[Style entry<br>beats, copy, reject, numbers]
  C --> D[Recipe<br>steps, tools, slots]
  D --> E[Build<br>templates and skills]
  E --> F[Checks<br>stills, loudness, facts]
  F --> G[Film + what was not checked]
  F -. your verdict .-> B
```

## The styles

<!-- gallery:start -->
61 styles in 14 families. ● proven  ◐ built  ○ studied

<details open>
<summary><b>3D worlds</b> (11)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **3D set-piece fact story**<br><sub>`format-3d-set-piece-fact-reel`</sub> | A surprising true story is told as a chain of small premium 3D sets, one per spoken line, built from simple objects, gauges and counters whose changes land on the words. | high |
| ◐ | **Hook-first mechanism reel**<br><sub>`format-hook-first-mechanism-reel`</sub> | A short 3D reel that opens on an event already happening with the question as its title, narrates only what is on screen in one world with one camera, and saves the big reason for the last fifth. | high |
| ◐ | **True event retold in 3D**<br><sub>`format-true-event-3d-story`</sub> | A real historic event is retold in about half a minute of rendered 3D shots with no people on screen, one picture per line, and a cutaway that explains why it turned out that way. | high |
| ◐ | **Studio glide with kinetic type**<br><sub>`format-glide-studio-kinetic-type`</sub> | One 3D subject sits on a studio sweep while a single real camera orbits it and serif type and cards float in depth, wired to points on the subject. | high |
| ◐ | **Top-down invisible flow explainer**<br><sub>`format-top-down-flow-explainer`</sub> | A studio 3D model is seen from above with its roof ghosted while an invisible flow (air, gas, heat) is drawn moving through it under a short voice-over. | high |
| ◐ | **Point-cloud scan explainer**<br><sub>`format-point-cloud-scan-explainer`</sub> | A scene made of dots is swept by a scan line, bursts apart and reforms as a colour-by-distance point cloud, with pinned pill labels and a running counter explaining how a sensor sees. | high |
| ◐ | **Real clip then 3D comparison**<br><sub>`format-quote-clip-then-3d-comparison`</sub> | A short credited clip of a public figure's own words sets the hook, then two rendered 3D subjects are compared through a few lenses and the viewer is asked to pick, with no winner named. | high |
| ○ | **3D mechanism shorts**<br><sub>`grammar-3d-mechanism`</sub> | One mechanism shown, not told: build-up, evolution or you-are-there, in one world with one camera |  |
| ○ | **Slow-motion ladder (silent)**<br><sub>`grammar-slowmo-ladder`</sub> | Music only: real speed, slam to very slow, then step back up, one numbered question per step, a live readout that never stops |  |
| ○ | **3D mechanism world**<br><sub>`look-3d-mechanism`</sub> | One plain 3D world where each beat adds a part that fixes one problem; x-ray ghosts, cutaways, numbers as labels in the scene | high |
| ○ | **Pixel 3D explainer**<br><sub>`look-pixel-3d`</sub> | A 3D scene with a pixelation and limited-palette pass, sign-plate titles and a live readout; no voice | high |

</details>

<details>
<summary><b>Motion graphics</b> (12)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **Poster title card**<br><sub>`look-poster-title`</sub> | Condensed black capitals, key word on a tilted accent block, one small context line | low |
| ◐ | **Technical drawing sheet walkthrough**<br><sub>`format-blueprint-sheet-reel`</sub> | The whole video is one large technical drawing sheet: a camera pans, cuts and zooms between plan, elevation, section and exploded figures as they draw in on each spoken line. | high |
| ◐ | **Silent two-line type edit**<br><sub>`format-silent-type-quiet-edit`</sub> | A silent 14.5 second greyscale piece: one line of type fills in like an install bar, flips to a second line as the ground turns dark, then a real product macro and the mark. | low |
| ◐ | **Two-word backed captions**<br><sub>`look-backed-captions`</sub> | White bold captions on a dark rounded backing, two words at a time, the key number coloured | low |
| ◐ | **Glossy toy pop-ups**<br><sub>`look-toy-sprites`</sub> | Small glossy 3D objects that pop in on the noun that names them | low |
| ◐ | **Line stage**<br><sub>`look-line-stage`</sub> | A near-black stage with a soft teal glow: thin off-white line icons that draw themselves, one big serif keyword, small spaced labels, line charts and framed pictures, one gold accent a scene | low |
| ◐ | **Lit-word captions**<br><sub>`look-lit-word-captions`</sub> | One line of two to four words; each word lights up as it is said; the key word is underlined; a faint dark backing | low |
| ○ | **Fixed logo over flashing worlds loop**<br><sub>`grammar-fixed-logo-lock-loop`</sub> | A seamless loop of a few seconds where the wordmark never moves while about 25 duotone pictures flash behind it, fast at first and then slowing like a slot machine. | medium |
| ○ | **One-canvas object explainer with moving camera**<br><sub>`grammar-one-canvas-object-explainer`</sub> | A narrated motion-design explainer where every beat is a designed object on one continuous gridded stage, and a camera glides, pushes and tilts between them instead of cutting. | medium |
| ○ | **Flat-colour kinetic type story**<br><sub>`grammar-flat-colour-kinetic-type-story`</sub> | A narrated flat vector animation where each beat gets its own colour field and one illustration that moves on the key word, with the narration typing on at the top and a progress bar under a brand rule. | medium |
| ○ | **Printed magazine page explainer**<br><sub>`grammar-magazine-poster-explainer`</sub> | A voice-over explainer drawn as pages of one printed magazine, with a black-and-white hero on a single accent disc, a headline built word by word on the voice, and a dark app world redrawn in the same ink. | medium |
| ○ | **White title pill**<br><sub>`look-title-pill`</sub> | Title in a white rounded pill over the scene | low |

</details>

<details>
<summary><b>Voice-over explainers</b> (7)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **Known-object story reel**<br><sub>`format-beloved-object-story-reel`</sub> | A 60 to 80 second narrated story about something the viewer already uses or remembers, cut fast from screen captures, receipts, archive, plates and concept cards with word-timed captions. | high |
| ◐ | **Narrated explainer with the speaker popping in**<br><sub>`grammar-narrator-pop-in`</sub> | The voice runs over illustrated scenes; the speaker fills the frame only for the hook, one or two turns and the ask |  |
| ◐ | **Studio hero infographic explainer**<br><sub>`format-studio-hero-infographic-explainer`</sub> | One clean studio plate of the subject is held on a light grey stage while titles, pills, guides and number graphics build on it in time with a deadpan voice-over. | high |
| ◐ | **Three things list reel**<br><sub>`format-three-things-list-reel`</sub> | A narrated reel that opens on one odd claim about a familiar thing, promises three things about it and walks through them as three tabbed sections of photo cards with labels. | medium |
| ◐ | **Bookended culture fact explainer**<br><sub>`format-bookended-culture-explainer`</sub> | A calm 40 to 50 second narrated fact story that opens and closes on the same reusable branded clip, with a new picture every beat: real photos, archive pages read word by word, diagrams and cards. | high |
| ○ | **Split-frame proof and second strand explainer**<br><sub>`grammar-split-frame-proof-explainer`</sub> | A faceless voice-over explainer where the frame is split top and bottom, the top holding the proof and the bottom running a second visual strand, each half changing on an offset rhythm. | medium |
| ○ | **Question hook with stacked numbers**<br><sub>`grammar-question-hook-stacked-numbers`</sub> | A fast voice-over explainer that opens on a typed question, answers it by 5 s, then stacks bold numbers over footage and plays real evidence clips full frame. | low |

</details>

<details>
<summary><b>On camera</b> (5)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **Object-pop creator explainer**<br><sub>`grammar-object-pop`</sub> | Claim and title in the first second, an object per noun, two-word captions, almost no cuts |  |
| ○ | **Speaker below an illustrated stage**<br><sub>`grammar-speaker-below-stage`</sub> | A person talks to camera in the bottom of the frame for the whole film while a line-art stage above them turns each sentence into a picture |  |
| ○ | **Talking head with document-chain cutaways**<br><sub>`grammar-talking-head-document-chain`</sub> | A presenter in mid close-up answers one question, cutting away every 2 to 4 s to a chain of documents such as archive photos, a name tree and type cards, with two-line subtitles burned in. | low |
| ○ | **Split-frame talking head over collage**<br><sub>`grammar-split-frame-talking-head-collage`</sub> | A personal video essay where the presenter talks in the top third while a cut-out collage below changes every 1 to 2 s, with a short boxed caption on the seam. | medium |
| ○ | **Founder at the bench build log**<br><sub>`format-founder-build-log`</sub> | The founder talks on camera at a workbench with real prototypes, cut with top-down inserts of parts on plywood that carry a small rotated version label. | medium |

</details>

<details>
<summary><b>Film essays</b> (8)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ◐ | **Source-clipping narrated film essay**<br><sub>`format-source-clipping-narrated-essay`</sub> | A lightly narrated reel in a shooting-script look: credited film stills, dated source clippings on paper, drawn marks and diagrams, each cut landing on its word, closing on a silent credits card. | medium |
| ◐ | **One craft choice film essay**<br><sub>`format-craft-choice-film-essay`</sub> | One named maker's single strange choice is shown on the film's own frames, explained in the maker's own words on a clipping, traced through the film and paid off at the end. | medium |
| ◐ | **Story device diagram essay**<br><sub>`format-device-diagram-film-essay`</sub> | A named storytelling device from popular cinema is defined in one sentence, drawn as a moving film-length strip, proven in a maker's words and tested on one film. | medium |
| ◐ | **Second life of a film essay**<br><sub>`format-second-life-film-essay`</sub> | A film's afterlife is told through what changed in the film or how it was shown (a re-cut, a restoration, a re-release), with the first verdict shown only as a dated receipt. | medium |
| ○ | **Music-only beat-pop photo essay**<br><sub>`grammar-beat-pop-photo-essay`</sub> | A music-only essay on black where typed words are the script and photos pop on whole, frame-accurate, on every drum hit, with nothing moving between hits. | medium |
| ○ | **Letterbox window chaptered film decode**<br><sub>`grammar-letterbox-chaptered-film-decode`</sub> | A voiceless film reading where the footage plays in a wide window on a black vertical frame, split into numbered chapters, with captions below and dashed circles, lines and arrows drawn on the picture as proof. | low |
| ○ | **Myth tested with verdict stamp**<br><sub>`format-myth-verdict-stamp-reel`</sub> | One claim everyone repeats is quoted exactly, traced to its earliest source, tested against the record and stamped true, false or no source, followed by what is true instead. | medium |
| ○ | **Calm field note on a ritual**<br><sub>`format-audience-ritual-field-note`</sub> | A curious, respectful narrator describes one practice of audiences or venues, proves it with a dated report and ends on its strange consequence and a share prompt. | low |

</details>

<details>
<summary><b>Product films</b> (5)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ◐ | **One story through many looks**<br><sub>`format-multi-engine-product-film`</sub> | A product origin story where each beat is told in a different visual engine (drawing sheet, source receipt, depth-moved archive photo, studio 3D, product orbit) with one voice and a scored bed. | high |
| ○ | **Beat-cut wide and macro beauty loop**<br><sub>`grammar-beat-cut-wide-macro-beauty-loop`</sub> | A short music-only product beauty film of one object in a studio set, opening on a held wide and then cutting on every beat between wides and macros with a low, always-moving camera. | high |
| ○ | **One-take road fly-by**<br><sub>`grammar-one-take-flyby`</sub> | A single continuous shot of a moving vehicle that approaches head-on, is tracked along its flank at wheel height and pulls away, with music only. | medium |
| ○ | **Macro-first monochrome product reveal**<br><sub>`grammar-macro-first-product-reveal`</sub> | A three-shot rendered product film that shows two shots of material texture before the whole product floats, tumbles and eases to rest in a set of its own colour. | high |
| ○ | **One question one test proof**<br><sub>`format-single-test-proof-reel`</sub> | A 25 to 45 second reel that asks one question about the product and answers it with a single unedited test, captioned in a black pill. | low |

</details>

<details>
<summary><b>Data and numbers</b> (3)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ◐ | **Dark stage with scoreboards**<br><sub>`look-dark-stage-scoreboard`</sub> | One dark 3D room from the subject's world; numbers are counted stacks and hanging dot-matrix boards; one moving camera | high |
| ◐ | **Moving-axis chart**<br><sub>`look-moving-axis-chart`</sub> | One chart whose scale stretches and then changes meaning, instead of three charts | medium |
| ○ | **Follow the money bar essay**<br><sub>`format-money-bars-film-essay`</sub> | A number that does not add up is drawn as bars that grow and redraw as the voice explains who reported it, which kind of figure it is and who actually got paid. | medium |

</details>

<details>
<summary><b>Documents as proof</b> (1)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ○ | **Paper receipt and archive explainer**<br><sub>`grammar-paper-receipt-archive-explainer`</sub> | A calm voice-over explainer built from re-typeset headlines, data cards and credited archive images on grainy off-white paper, with one yellow highlight and crops that land on the spoken word. | medium |

</details>

<details>
<summary><b>Tabletop</b> (1)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ○ | **Tabletop cutting-mat explainer**<br><sub>`grammar-tabletop-cutting-mat-explainer`</sub> | An overhead camera looks down on a cutting mat where hands place real objects, letter tiles and sticky notes on the spoken word, intercut with a talking head that carries the argument. | medium |

</details>

<details>
<summary><b>Quizzes and loops</b> (2)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **Two option which-one loop**<br><sub>`format-two-option-which-one-loop`</sub> | Two things everyone knows sit on cards under one question, a single stat is shown happening on both at once, the surprising winner lands and the video rewinds to frame 0. | medium |
| ◐ | **Silent guess-by-detail quiz loop**<br><sub>`format-silent-crop-quiz-loop`</sub> | Six tight crops of one detail appear one at a time on black with a short countdown, then all answers are revealed together, a score card follows and the video loops. | medium |

</details>

<details>
<summary><b>Story serials</b> (1)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ○ | **Second-person vote-driven story serial**<br><sub>`grammar-second-person-vote-serial`</sub> | A narrated cartoon serial where the viewer is the hero who has just come into money, a game HUD tracks the score, fact cards teach a true rule, and each episode ends on a ballot the comments decide. | high |

</details>

<details>
<summary><b>Carousels</b> (2)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **Bold minimal story carousel**<br><sub>`format-story-carousel-3x4`</sub> | A swipe story of 8 to 10 tall slides, each with one giant word or number, one studio plate or inset photo and one short line, ending on a recap table and a share prompt. | medium |
| ◐ | **Familiar-thing question carousel**<br><sub>`format-question-cover-carousel-4x5`</sub> | A 7 to 10 slide carousel whose cover borrows something the viewer already knows to open one question, which every later slide answers with one giant word, one visual and one short line. | medium |

</details>

<details>
<summary><b>Hook rules</b> (2)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ● | **Frame one hook gate**<br><sub>`format-frame-one-hook-gate`</sub> | A pass or fail check applied before any script: frame one must state the twist in text and show that exact thing on screen, with a payoff by second three. | low |
| ◐ | **Weekly news hook pitch**<br><sub>`format-weekly-news-hook`</sub> | A weekly scan for a famous name or event that has a true, showable fact behind it, pitched as three candidates with a frame-one line and built in the fastest container that fits. | low |

</details>

<details>
<summary><b>Posting systems</b> (1)</summary>

| | Style | What the viewer sees | Effort |
|---|---|---|---|
| ○ | **Fixed-slot weekly posting calendar**<br><sub>`format-weekly-slot-calendar`</sub> | A posting system where each weekday has a fixed format, slots are filled two weeks ahead from a ranked bench and the owner approves the week in four batched checkpoints. | low |

</details>

<!-- gallery:end -->

Every style, with its beats and numbers, is in [`index/INDEX.md`](index/INDEX.md).

## What an entry looks like

<details>
<summary>One style, with its lists cut short</summary>

<!-- sample:start -->
```json
{
 "id": "grammar-tabletop-cutting-mat-explainer",
 "kind": "grammar",
 "name": "Tabletop cutting-mat explainer",
 "job": "An overhead camera looks down on a cutting mat where hands place real objects, letter tiles and sticky notes on the spoken word, intercut with a talking head that carries the argument.",
 "family": "tabletop",
 "fits": [
  "explainer",
  "creator process story",
  "..."
 ],
 "aspect": "9:16",
 "length_s": [
  31,
  113
 ],
 "copy": [
  "Film from overhead onto a self-healing cutting mat with its grid and angle guides visible. Everything happens on it.",
  "Put the hook on frame 1 as stacked type on the mat: big bold words with small connecting words between them, building down from the top word by word, with the real object under the type.",
  "..."
 ],
 "reject": [
  "The reference's own mat colours, tiles as a signature, face and series names.",
  "The earlier maker-vlog and single-take talking-head formats.",
  "..."
 ],
 "measured": {
  "length_s_median": 58.8,
  "length_s_p10_p90": [
   31,
   113
  ],
  "cuts_per_min": 4.2,
  "median_shot_s": 7.0,
  "voice_wpm": 170,
  "loudness_lufs": -14.4,
  "narrator_pitch_hz": 151,
  "caption_chars": 150,
  "references_studied": 175
 },
 "made_with": [
  "live action",
  "overhead phone on an arm",
  "..."
 ],
 "effort": "medium",
 "status": "studied",
 "medium": "reel"
}
```
<!-- sample:end -->

</details>

`status` says how far to trust an entry:

| Status | Meaning |
|---|---|
| `studied` | Measured from reference films. Not built here yet. |
| `built` | A template or engine in this repo makes it. |
| `proven` | Made, then approved or shown to perform. |

## Grammar, not content

A style here is a way of building a film. No entry names the creators or films it was learned from, and none carries their footage, music, wording or design assets. Copy the structure, then make your own film.

## Add a style

1. Add an entry to `index/sources/styles.json` (copy an existing one).
2. Run `python3 index/build.py`. It rebuilds the index, this page's gallery and the counts, and stops on a repeated id or a recipe that names a missing entry.
3. Open a pull request. Say which films you measured it from in the description, not in the entry.

## What is in the repo

| Folder | What it holds |
|---|---|
| `index/` | The index sources, the built `index.json` and `INDEX.md`, the builder and the MCP server |
| `.claude/skills/` | 15 skills an agent loads: direction, script, voice, sound, 3D scene, overlays, charts, sprites, render checks and more |
| `templates/` | Starters for a 3D stage, a chart, a line stage and a sprite maker |
| `tools/` | Frame capture, render, sound mix, word timing and the output check |
| `examples/` | One finished film's sources, without its audio |
| `vendor/` | Three.js and two typefaces, with their licences |

## Credits and licences

- Three.js in `vendor/` is MIT. The typefaces in `vendor/fonts/` are under the SIL Open Font Licence.
- Three skills are other people's work and keep their licence files beside them: `code-to-video-cpp` (MIT), `shader-art-coding` (MIT) and `find-broll` (MIT).
- Outside tools listed in the index as pointers are links only. Follow each one's own licence.
- Everything else in this repo is MIT. See `LICENSE`.
