# Index

Built 2026-12-26 02:46 by `index/build.py` from `index/sources/`. Do not edit this page: edit the sources and rebuild.

136 entries: 7 recipe, 10 look, 51 grammar, 56 capability, 8 check, 3 rules, 1 method.

## Video types

| Recipe | What it makes | Status | Example |
|---|---|---|---|
| `recipe-3d-data-reel` 3D data reel (numbers as objects) | 30 to 40 s: a news or business story told as counted objects and scoreboards in one 3D room, with a voice, captions and pop-ups | built | examples/cultfit-ipo |
| `recipe-brand-explainer` Brand explainer or launch film | 25 to 40 s for a service provider or product: the customer's problem as the hook, the brand as the guide, one clear ask | built |  |
| `recipe-chart-beat` Chart beat | 8 s: one comparison shown as a chart whose axis stretches and then changes meaning; stands alone or sits inside a reel | built | templates/chart |
| `recipe-mechanism-short` 3D mechanism short | 40 to 70 s: how one thing works, built up part by part in one world | to build |  |
| `recipe-silent-ladder` Silent slow-motion explainer | 28 to 34 s, music only: a mechanism at real speed, slammed to slow motion and stepped back up, one question per step | to build |  |
| `recipe-on-camera-stage` On camera with a stage above | 30 to 60 s: a person talks to camera in the bottom of the frame for the whole film while line-art scenes above them picture each sentence | built | templates/line-stage |
| `recipe-narrated-line-explainer` Narrated explainer, speaker pops in | 30 to 60 s: the voice runs over line-art scenes; the speaker fills the frame for the hook, a turn or two and the ask | built | templates/line-stage |

### 3D data reel (numbers as objects)

1. Brief (four lines) and wait for yes
2. Facts sheet from sources read now; script with numbers spelled as words, one line per beat
3. Audition three to five voices on the hook line; the person picks; generate one file per line
4. tools/mix.py: gaps, bed, master; copy total into FILM.end
5. Transcribe vo.wav for word times
6. Copy templates/starter-3d; set beats.js from timings; rebuild the stations as objects from the subject's world
7. Captions from tools/words.py, fixed by hand; pop-ups on nouns; end card with sources
8. Stills at every caption and pop-in; fix overlaps
9. tools/render.sh, then tools/check.py
10. Hand over with what was not checked; log the verdict

- **look:** `look-dark-stage-scoreboard`, `look-poster-title`, `look-backed-captions`, `look-toy-sprites`, `look-moving-axis-chart`
- **grammar:** `grammar-object-pop`, `grammar-3d-mechanism`
- **engines:** `tpl-starter-3d`, `ex-cultfit-ipo`, `tpl-chart`, `tpl-sprite-maker`, `lib-sprites`, `lib-three`, `tool-shoot`, `tool-render`
- **voice:** `slot-voice`, `tool-voice-scratch`, `slot-transcribe`
- **sound:** `tool-mix`, `slot-music`
- **script:** `skill-reel-brief-script`
- **checks:** `check-brief`, `check-facts`, `check-voice-heard`, `check-hook-frame`, `check-stills`, `check-specs`, `check-transcript`, `check-watched`

### Brand explainer or launch film

1. Brief with the fifth line: what the brand gets
2. Apply rules-brand-story: big-fact hook checked live, customer as hero, start and end feeling named
3. Script, voice, mix as in the data reel
4. World: the customer's place, not the brand's office; the brand's colours and real logo file only if supplied
5. Last beat is the ask
6. Stills, render, check, hand over, log

- **look:** `look-dark-stage-scoreboard`, `look-poster-title`, `look-backed-captions`, `look-toy-sprites`
- **grammar:** `grammar-object-pop`
- **engines:** `tpl-starter-3d`, `lib-sprites`, `lib-three`, `skill-find-broll`, `tool-shoot`, `tool-render`
- **voice:** `slot-voice`, `tool-voice-scratch`, `slot-transcribe`
- **sound:** `tool-mix`, `slot-music`
- **script:** `skill-reel-brief-script`
- **checks:** `check-brief`, `check-facts`, `check-voice-heard`, `check-hook-frame`, `check-stills`, `check-specs`, `check-transcript`, `check-watched`

### Chart beat

1. Put the series in D; label any computed ratio as your calculation
2. Write three headlines, one claim each
3. Set the step times to the voice
4. Stills at each step, then render

- **look:** `look-moving-axis-chart`
- **engines:** `tpl-chart`, `tool-shoot`, `tool-render`
- **voice:** `slot-voice`
- **sound:** `tool-mix`, `slot-music`
- **script:** `skill-reel-brief-script`
- **checks:** `check-facts`, `check-stills`, `check-specs`, `check-watched`

### 3D mechanism short

1. Pick the story shape: build-up, evolution or you-are-there
2. One part per beat, each fixing one problem
3. Model parts from simple shapes; ghost the shell, keep the key part solid
4. End on the finished thing

- **look:** `look-3d-mechanism`, `look-backed-captions`
- **grammar:** `grammar-3d-mechanism`
- **engines:** `tpl-starter-3d`, `lib-three`, `skill-code-to-video-cpp`, `skill-shader-art-coding`, `tool-shoot`, `tool-render`
- **voice:** `slot-voice`, `slot-transcribe`
- **sound:** `tool-mix`, `slot-music`
- **script:** `skill-reel-brief-script`
- **checks:** `check-brief`, `check-facts`, `check-voice-heard`, `check-hook-frame`, `check-stills`, `check-specs`, `check-transcript`, `check-watched`

### Silent slow-motion explainer

1. Title question plus one startling number on frame 1
2. A readout that changes every frame
3. Numbered question chapters of 3 to 5 s
4. Loop the last second back to the title
5. Cut to a beat grid; no voice cost

- **look:** `look-pixel-3d`
- **grammar:** `grammar-slowmo-ladder`
- **engines:** `tpl-starter-3d`, `lib-three`, `tool-shoot`, `tool-render`
- **sound:** `slot-music`, `tool-mix`
- **script:** `skill-reel-brief-script`
- **checks:** `check-brief`, `check-facts`, `check-hook-frame`, `check-stills`, `check-specs`, `check-watched`

### On camera with a stage above

1. Brief (four lines) and wait for yes
2. Facts sheet; script in the person's own voice, one idea per sentence
3. The voice is the person's: their recording, or lines generated in a voice they own; mix and master
4. Speaker footage for the whole film on a plain dark background, as speaker.webm
5. Transcribe for word times
6. Copy templates/line-stage; layout 'split'; one scene per sentence in beats.js, each element on its word
7. Captions as lines of two to four words with the key word marked
8. Stills at every scene start and every element's arrival; fix overlaps and empty stages
9. tools/render.sh, then tools/check.py
10. Hand over with what was not checked; log the verdict

- **look:** `look-line-stage`, `look-lit-word-captions`
- **grammar:** `grammar-speaker-below-stage`
- **engines:** `tpl-line-stage`, `lib-line-icons`, `lib-fonts`, `slot-speaker`, `slot-image`, `tool-shoot`, `tool-render`
- **voice:** `slot-voice`, `tool-voice-scratch`, `slot-transcribe`
- **sound:** `tool-mix`, `slot-music`
- **script:** `skill-reel-brief-script`, `skill-reel-line-stage`
- **checks:** `check-brief`, `check-facts`, `check-voice-heard`, `check-hook-frame`, `check-stills`, `check-specs`, `check-transcript`, `check-watched`

### Narrated explainer, speaker pops in

1. Brief (four lines) and wait for yes
2. Facts sheet; script with the on-camera lines marked: the hook, one or two turns, the ask
3. Voice auditions or the person's own voice; mix and master
4. Speaker footage for the on-camera lines, placed at their times in a film-length speaker.webm
5. Transcribe for word times
6. Copy templates/line-stage; layout 'full'; face: true on the on-camera scenes; one scene per sentence between them
7. Captions as lines of two to four words with the key word marked
8. Stills at every scene start and every element's arrival
9. tools/render.sh, then tools/check.py
10. Hand over with what was not checked; log the verdict

- **look:** `look-line-stage`, `look-lit-word-captions`
- **grammar:** `grammar-narrator-pop-in`
- **engines:** `tpl-line-stage`, `lib-line-icons`, `lib-fonts`, `slot-speaker`, `slot-image`, `tool-shoot`, `tool-render`
- **voice:** `slot-voice`, `tool-voice-scratch`, `slot-transcribe`
- **sound:** `tool-mix`, `slot-music`
- **script:** `skill-reel-brief-script`, `skill-reel-line-stage`
- **checks:** `check-brief`, `check-facts`, `check-voice-heard`, `check-hook-frame`, `check-stills`, `check-specs`, `check-transcript`, `check-watched`

## Looks

| Id | Look | What it is | Effort | Status | Never |
|---|---|---|---|---|---|
| `look-dark-stage-scoreboard` | Dark stage with scoreboards | One dark 3D room from the subject's world; numbers are counted stacks and hanging dot-matrix boards; one moving camera | high | built |  |
| `look-poster-title` | Poster title card | Condensed black capitals, key word on a tilted accent block, one small context line | low | proven |  |
| `look-backed-captions` | Two-word backed captions | White bold captions on a dark rounded backing, two words at a time, the key number coloured | low | built |  |
| `look-toy-sprites` | Glossy toy pop-ups | Small glossy 3D objects that pop in on the noun that names them | low | built | Numbered chrome numerals as point markers (rejected twice) |
| `look-moving-axis-chart` | Moving-axis chart | One chart whose scale stretches and then changes meaning, instead of three charts | medium | built |  |
| `look-title-pill` | White title pill | Title in a white rounded pill over the scene | low | rejected | Rejected as a title format; use look-poster-title |
| `look-3d-mechanism` | 3D mechanism world | One plain 3D world where each beat adds a part that fixes one problem; x-ray ghosts, cutaways, numbers as labels in the scene | high | to build |  |
| `look-pixel-3d` | Pixel 3D explainer | A 3D scene with a pixelation and limited-palette pass, sign-plate titles and a live readout; no voice | high | to build |  |
| `look-line-stage` | Line stage | A near-black stage with a soft teal glow: thin off-white line icons that draw themselves, one big serif keyword, small spaced labels, line charts and framed pictures, one gold accent a scene | low | built | More than one gold thing in a scene; A serif keyword in every scene: about one scene in three; A whole sentence on the stage: captions carry the words |
| `look-lit-word-captions` | Lit-word captions | One line of two to four words; each word lights up as it is said; the key word is underlined; a faint dark backing | low | built |  |

## Edit styles and formats (grammars)

| Id | Style | Family | What it is | Fits | Effort | Status |
|---|---|---|---|---|---|---|
| `grammar-object-pop` | Object-pop creator explainer | talking-head | Claim and title in the first second, an object per noun, two-word captions, almost no cuts | explainer, creator explainer, news reel |  | proven |
| `grammar-3d-mechanism` | 3D mechanism shorts | 3d-render | One mechanism shown, not told: build-up, evolution or you-are-there, in one world with one camera | explainer, mechanism, how it works, engineering, science |  | studied |
| `grammar-slowmo-ladder` | Slow-motion ladder (silent) | 3d-render | Music only: real speed, slam to very slow, then step back up, one numbered question per step, a live readout that never stops | mechanism, how it works, engineering, silent reel |  | studied |
| `grammar-speaker-below-stage` | Speaker below an illustrated stage | talking-head | A person talks to camera in the bottom of the frame for the whole film while a line-art stage above them turns each sentence into a picture | explainer, on-camera, teaching |  | studied |
| `grammar-narrator-pop-in` | Narrated explainer with the speaker popping in | voice-over-explainer | The voice runs over illustrated scenes; the speaker fills the frame only for the hook, one or two turns and the ask | explainer, story |  | built |
| `grammar-split-frame-proof-explainer` | Split-frame proof and second strand explainer | voice-over-explainer | A faceless voice-over explainer where the frame is split top and bottom, the top holding the proof and the bottom running a second visual strand, each half changing on an offset rhythm. | explainer, tech explainer, history of a thing, news reel | medium | studied |
| `grammar-question-hook-stacked-numbers` | Question hook with stacked numbers | voice-over-explainer | A fast voice-over explainer that opens on a typed question, answers it by 5 s, then stacks bold numbers over footage and plays real evidence clips full frame. | explainer, business explainer, money explainer, news reel | low | studied |
| `grammar-paper-receipt-archive-explainer` | Paper receipt and archive explainer | document-evidence | A calm voice-over explainer built from re-typeset headlines, data cards and credited archive images on grainy off-white paper, with one yellow highlight and crops that land on the spoken word. | explainer, news reel, history reel, art explainer, data reel | medium | studied |
| `grammar-beat-cut-wide-macro-beauty-loop` | Beat-cut wide and macro beauty loop | product-film | A short music-only product beauty film of one object in a studio set, opening on a held wide and then cutting on every beat between wides and macros with a low, always-moving camera. | product launch, product beauty loop, design reveal, car reel | high | studied |
| `grammar-one-take-flyby` | One-take road fly-by | product-film | A single continuous shot of a moving vehicle that approaches head-on, is tracked along its flank at wheel height and pulls away, with music only. | product launch, product beauty loop, car reel | medium | studied |
| `grammar-fixed-logo-lock-loop` | Fixed logo over flashing worlds loop | motion-graphics | A seamless loop of a few seconds where the wordmark never moves while about 25 duotone pictures flash behind it, fast at first and then slowing like a slot machine. | logo reveal, brand identity reel, product launch, teaser | medium | studied |
| `grammar-one-canvas-object-explainer` | One-canvas object explainer with moving camera | motion-graphics | A narrated motion-design explainer where every beat is a designed object on one continuous gridded stage, and a camera glides, pushes and tilts between them instead of cutting. | explainer, how-to, tips reel, tool walkthrough | medium | studied |
| `grammar-beat-pop-photo-essay` | Music-only beat-pop photo essay | film-essay | A music-only essay on black where typed words are the script and photos pop on whole, frame-accurate, on every drum hit, with nothing moving between hits. | culture essay, identity story, brand manifesto, history reel, story | medium | studied |
| `grammar-tabletop-cutting-mat-explainer` | Tabletop cutting-mat explainer | tabletop | An overhead camera looks down on a cutting mat where hands place real objects, letter tiles and sticky notes on the spoken word, intercut with a talking head that carries the argument. | explainer, creator process story, product explainer, craft reel, series | medium | studied |
| `grammar-letterbox-chaptered-film-decode` | Letterbox window chaptered film decode | film-essay | A voiceless film reading where the footage plays in a wide window on a black vertical frame, split into numbered chapters, with captions below and dashed circles, lines and arrows drawn on the picture as proof. | film essay, scene breakdown, listicle, series | low | studied |
| `grammar-talking-head-document-chain` | Talking head with document-chain cutaways | talking-head | A presenter in mid close-up answers one question, cutting away every 2 to 4 s to a chain of documents such as archive photos, a name tree and type cards, with two-line subtitles burned in. | explainer, meaning of a name, history reel, film essay | low | studied |
| `grammar-macro-first-product-reveal` | Macro-first monochrome product reveal | product-film | A three-shot rendered product film that shows two shots of material texture before the whole product floats, tumbles and eases to rest in a set of its own colour. | product launch, product teaser, material showcase | high | studied |
| `grammar-second-person-vote-serial` | Second-person vote-driven story serial | story-serial | A narrated cartoon serial where the viewer is the hero who has just come into money, a game HUD tracks the score, fact cards teach a true rule, and each episode ends on a ballot the comments decide. | story, serial, interactive story, explainer inside fiction, quiz | high | studied |
| `grammar-flat-colour-kinetic-type-story` | Flat-colour kinetic type story | motion-graphics | A narrated flat vector animation where each beat gets its own colour field and one illustration that moves on the key word, with the narration typing on at the top and a progress bar under a brand rule. | story, culture story, explainer, history reel, data reel | medium | studied |
| `grammar-magazine-poster-explainer` | Printed magazine page explainer | motion-graphics | A voice-over explainer drawn as pages of one printed magazine, with a black-and-white hero on a single accent disc, a headline built word by word on the voice, and a dark app world redrawn in the same ink. | explainer, news reel, product feature explainer, service explainer | medium | studied |
| `grammar-split-frame-talking-head-collage` | Split-frame talking head over collage | talking-head | A personal video essay where the presenter talks in the top third while a cut-out collage below changes every 1 to 2 s, with a short boxed caption on the seam. | film essay, profile of a person, opinion essay, critique | medium | studied |
| `format-studio-hero-infographic-explainer` | Studio hero infographic explainer | voice-over-explainer | One clean studio plate of the subject is held on a light grey stage while titles, pills, guides and number graphics build on it in time with a deadpan voice-over. | object and part explainers, before and after stories, history of an everyday thing, three-point fact stories, myth and jargon explainers | high | built |
| `format-story-carousel-3x4` | Bold minimal story carousel | carousel | A swipe story of 8 to 10 tall slides, each with one giant word or number, one studio plate or inset photo and one short line, ending on a recap table and a share prompt. | origin stories, myth checks, culture and nostalgia facts, one surprising number with its story, save-worthy recaps | medium | proven |
| `format-question-cover-carousel-4x5` | Familiar-thing question carousel | carousel | A 7 to 10 slide carousel whose cover borrows something the viewer already knows to open one question, which every later slide answers with one giant word, one visual and one short line. | explaining an unfamiliar term through a familiar object, quality and materials education, next-day recap of a reel's verified facts, culture and history facts | medium | built |
| `format-two-option-which-one-loop` | Two option which-one loop | quiz-loop | Two things everyone knows sit on cards under one question, a single stat is shown happening on both at once, the surprising winner lands and the video rewinds to frame 0. | head-to-head product comparisons, one measurable spec with a surprising winner, news stories that are a choice between two things, comment-driving posts | medium | proven |
| `format-silent-crop-quiz-loop` | Silent guess-by-detail quiz loop | quiz-loop | Six tight crops of one detail appear one at a time on black with a short countdown, then all answers are revealed together, a score card follows and the video loops. | guess the product from one detail, sound, crop or count play-along posts, audiences who like to test themselves, share-to-a-friend challenges | medium | built |
| `format-three-things-list-reel` | Three things list reel | voice-over-explainer | A narrated reel that opens on one odd claim about a familiar thing, promises three things about it and walks through them as three tabbed sections of photo cards with labels. | hidden features of an everyday object, one subject with three separate facts, rules and regulations made plain, series that repeat weekly | medium | built |
| `format-frame-one-hook-gate` | Frame one hook gate | hook-rule | A pass or fail check applied before any script: frame one must state the twist in text and show that exact thing on screen, with a payoff by second three. | every reel, carousel cover and short, reviewing ideas before spending on a build, fixing posts that flopped despite polish | low | proven |
| `format-hook-first-mechanism-reel` | Hook-first mechanism reel | 3d-render | A short 3D reel that opens on an event already happening with the question as its title, narrates only what is on screen in one world with one camera, and saves the big reason for the last fifth. | why does this thing do that, sounds and behaviours people notice in things they own, hidden mechanisms, reaching strangers who do not follow the page | high | built |
| `format-true-event-3d-story` | True event retold in 3D | 3d-render | A real historic event is retold in about half a minute of rendered 3D shots with no people on screen, one picture per line, and a cutaway that explains why it turned out that way. | a famous incident explained by engineering, the story behind a classic object, survival and near-miss stories, culture posts with no product | high | built |
| `format-weekly-news-hook` | Weekly news hook pitch | hook-rule | A weekly scan for a famous name or event that has a true, showable fact behind it, pitched as three candidates with a frame-one line and built in the fastest container that fits. | topical posts, borrowing recognition from sport, cinema or public figures, keeping one weekly slot open for news | low | built |
| `format-weekly-slot-calendar` | Fixed-slot weekly posting calendar | posting-system | A posting system where each weekday has a fixed format, slots are filled two weeks ahead from a ranked bench and the owner approves the week in four batched checkpoints. | running one or several pages week by week, one post a day, teams where an agent prepares and a person approves | low | studied |
| `format-source-clipping-narrated-essay` | Source-clipping narrated film essay | film-essay | A lightly narrated reel in a shooting-script look: credited film stills, dated source clippings on paper, drawn marks and diagrams, each cut landing on its word, closing on a silent credits card. | film craft explainers, any subject that cannot be shown freely and must be proven with sources, trust-first channels, history told from documents | medium | built |
| `format-craft-choice-film-essay` | One craft choice film essay | film-essay | One named maker's single strange choice is shown on the film's own frames, explained in the maker's own words on a clipping, traced through the film and paid off at the end. | lighting, framing, writing, sound, edit and design choices, crew jobs nobody explains, a detail viewers missed, field-guide carousels about one job | medium | built |
| `format-device-diagram-film-essay` | Story device diagram essay | film-essay | A named storytelling device from popular cinema is defined in one sentence, drawn as a moving film-length strip, proven in a maker's words and tested on one film. | story structure explainers, where a scene sits in a film and why, genre conventions studied seriously, diagram-only carousels | medium | built |
| `format-second-life-film-essay` | Second life of a film essay | film-essay | A film's afterlife is told through what changed in the film or how it was shown (a re-cut, a restoration, a re-release), with the first verdict shown only as a dated receipt. | flop to cult stories, re-cuts, restorations and re-releases, a detail that made something last, timeline carousels of changing verdicts | medium | built |
| `format-money-bars-film-essay` | Follow the money bar essay | data | A number that does not add up is drawn as bars that grow and redraw as the voice explains who reported it, which kind of figure it is and who actually got paid. | budgets and box office mechanics, gross against net against share, disputed figures, saveable worked examples | medium | studied |
| `format-myth-verdict-stamp-reel` | Myth tested with verdict stamp | film-essay | One claim everyone repeats is quoted exactly, traced to its earliest source, tested against the record and stamped true, false or no source, followed by what is true instead. | fact-checking famous trivia, trust-building posts, claims about how something was made, three-claim carousels with one verdict each | medium | studied |
| `format-audience-ritual-field-note` | Calm field note on a ritual | film-essay | A curious, respectful narrator describes one practice of audiences or venues, proves it with a dated report and ends on its strange consequence and a share prompt. | how things are shown and sold to audiences, venue practices and pricing, fan and audience rituals, share-first posts that are cheap to research | low | studied |
| `format-bookended-culture-explainer` | Bookended culture fact explainer | voice-over-explainer | A calm 40 to 50 second narrated fact story that opens and closes on the same reusable branded clip, with a new picture every beat: real photos, archive pages read word by word, diagrams and cards. | forgotten facts and word origins, history of what people wear, use or buy, how to spot quality, story-first accounts that sell last | high | built |
| `format-blueprint-sheet-reel` | Technical drawing sheet walkthrough | motion-graphics | The whole video is one large technical drawing sheet: a camera pans, cuts and zooms between plan, elevation, section and exploded figures as they draw in on each spoken line. | how a product is built, parts and mechanism explainers, origin of a design | high | built |
| `format-glide-studio-kinetic-type` | Studio glide with kinetic type | 3d-render | One 3D subject sits on a studio sweep while a single real camera orbits it and serif type and cards float in depth, wired to points on the subject. | signals and symptoms explained on one object, three-part diagnostic stories, premium single-subject explainers | high | built |
| `format-top-down-flow-explainer` | Top-down invisible flow explainer | 3d-render | A studio 3D model is seen from above with its roof ghosted while an invisible flow (air, gas, heat) is drawn moving through it under a short voice-over. | why something spreads or travels the way it does, airflow, heat and smell, everyday physics with a practical fix | high | built |
| `format-3d-set-piece-fact-reel` | 3D set-piece fact story | 3d-render | A surprising true story is told as a chain of small premium 3D sets, one per spoken line, built from simple objects, gauges and counters whose changes land on the words. | odd corporate and product history, survey numbers and statistics, ingredient or component stories, facts that need a number shown | high | proven |
| `format-point-cloud-scan-explainer` | Point-cloud scan explainer | 3d-render | A scene made of dots is swept by a scan line, bursts apart and reforms as a colour-by-distance point cloud, with pinned pill labels and a running counter explaining how a sensor sees. | how a sensor or machine perceives the world, scale and speed made visible, data-heavy technology explainers | high | built |
| `format-multi-engine-product-film` | One story through many looks | product-film | A product origin story where each beat is told in a different visual engine (drawing sheet, source receipt, depth-moved archive photo, studio 3D, product orbit) with one voice and a scored bed. | a first product reveal, linking a product to a piece of history, a deliberate product exception on a culture page | high | built |
| `format-silent-type-quiet-edit` | Silent two-line type edit | motion-graphics | A silent 14.5 second greyscale piece: one line of type fills in like an install bar, flips to a second line as the ground turns dark, then a real product macro and the mark. | a new meaning for a familiar phrase, quiet product teasers, low-effort weekend posts | low | built |
| `format-beloved-object-story-reel` | Known-object story reel | voice-over-explainer | A 60 to 80 second narrated story about something the viewer already uses or remembers, cut fast from screen captures, receipts, archive, plates and concept cards with word-timed captions. | histories of tools and gadgets people love, people who chose users over money, what an old product taught, attention-first posts before anything is on sale | high | proven |
| `format-founder-build-log` | Founder at the bench build log | talking-head | The founder talks on camera at a workbench with real prototypes, cut with top-down inserts of parts on plywood that carry a small rotated version label. | hardware in development, showing honest progress before launch, version-by-version stories | medium | studied |
| `format-single-test-proof-reel` | One question one test proof | product-film | A 25 to 45 second reel that asks one question about the product and answers it with a single unedited test, captioned in a black pill. | answering one buyer doubt, durability, privacy or performance claims, trust posts before a sale | low | studied |
| `format-quote-clip-then-3d-comparison` | Real clip then 3D comparison | 3d-render | A short credited clip of a public figure's own words sets the hook, then two rendered 3D subjects are compared through a few lenses and the viewer is asked to pick, with no winner named. | a public figure's remark that starts a debate, two products compared without taking a side, news-week posts | high | built |

### Object-pop creator explainer (`grammar-object-pop`)

Claim and title in the first second, an object per noun, two-word captions, almost no cuts

- Copy: Hook claim with a title card on frame 0
- Copy: A cut-out object pops on each noun
- Copy: Two-word captions on the word
- Copy: Constant small motion
- Reject: Its numbered rule markers
- Reject: Its white title pill
- Reject: Its speaking pace: 212 wpm read as too fast here; use 150 to 170
- Measured: voice_wpm 212, cuts_in_30s 2, loudness_lufs -14.1

### 3D mechanism shorts (`grammar-3d-mechanism`)

One mechanism shown, not told: build-up, evolution or you-are-there, in one world with one camera

- Copy: Each new part fixes one problem
- Copy: X-ray ghost with the key part solid
- Copy: Size against something everyone knows
- Copy: Numbers as labels inside the scene
- Copy: A small human for scale
- Copy: End on the finished thing
- Measured: length_s 39 to 74

### Slow-motion ladder (silent) (`grammar-slowmo-ladder`)

Music only: real speed, slam to very slow, then step back up, one numbered question per step, a live readout that never stops

- Copy: Frame 1 is a question plus one startling number
- Copy: A persistent readout across the top
- Copy: Numbered question chapters of 3 to 5 s with a one-line answer
- Copy: Callout labels with leader lines
- Copy: Loop back to the title
- Measured: length_s 28 to 34, cuts 1 to 2, loudness_lufs -14.0

### Speaker below an illustrated stage (`grammar-speaker-below-stage`)

A person talks to camera in the bottom of the frame for the whole film while a line-art stage above them turns each sentence into a picture

- Copy: The speaker never leaves the frame; only the stage changes
- Copy: The speaker is on a plain dark background that matches the stage, so there is no visible edge
- Copy: One picture per sentence, built from line icons, a photo in a frame, a chart or one big word
- Copy: Captions sit on the seam between the stage and the speaker
- Copy: A full-frame end card with the ask
- Reject: Its wording, footage, pictures and name
- Reject: Speaker footage shot in a bright room: it shows as a hard box under the stage
- Measured: length_s 58, speaker_share_of_frame bottom 40%, stage_share_of_frame top 55%, stage_change_every_s 2 to 3, caption_words_per_line 2 to 4, caption_height 57% from the top, serif_keywords_in_film 4

### Narrated explainer with the speaker popping in (`grammar-narrator-pop-in`)

The voice runs over illustrated scenes; the speaker fills the frame only for the hook, one or two turns and the ask

- Copy: Speaker on screen for 20 to 40% of the words, in runs of 2 to 4 seconds
- Copy: Hook and ask are on camera; everything between is a picture unless the line is an opinion
- Copy: The speaker's background is the stage colour, so cutting to them does not flash
- Reject: Face runs over 4 seconds in the middle of the film

### Split-frame proof and second strand explainer (`grammar-split-frame-proof-explainer`)

A faceless voice-over explainer where the frame is split top and bottom, the top holding the proof and the bottom running a second visual strand, each half changing on an offset rhythm.

- Copy: Split the frame top and bottom for most of the runtime. The top holds the proof, such as code or the bad output. The bottom runs a second strand, such as a comparison image or a diagram.
- Copy: Change each half about every 3 s, offset from the other, so the whole frame changes about every 1.6 s.
- Copy: Lift the key output off the screen and turn it into giant coloured diagonal type for about 3 s.
- Copy: Build an accumulation: drop items in one every 2.6 s onto a growing pile under a ticking year, and land the payoff on the pile.
- Copy: Use no running captions, only 1 to 3 keyword type.
- Copy: Run a music bed throughout, about 11 to 16 dB under the voice, and make the last line call back to the hook.
- Copy: Never let the frame sit still. Even a static screenshot has the second strand acting underneath it.
- Reject: The comic and meme strand, which fails brands that ban memes. Swap it for a second evidence strand.
- Measured: typical_length_s 43, voice_words_per_s [2.5, 3.6], frame_change_every_s 1.6, half_change_every_s 3, bed_db_under_voice [11, 16], narrator_pitch_hz [112, 117], views_median 1300000, views_top20_median 2300000, references_studied 48
- Made with: 2D compositing, After Effects style HTML renderer, re-set console screenshots, stock and archive images, voice-over

### Question hook with stacked numbers (`grammar-question-hook-stacked-numbers`)

A fast voice-over explainer that opens on a typed question, answers it by 5 s, then stacks bold numbers over footage and plays real evidence clips full frame.

- Copy: Make the question frame 1. It types in word by word with the voice, and the answer slams in by 5 s.
- Copy: Set numbers over footage in white bold condensed sans with a shadow, stacking one per build.
- Copy: Show a margin as two numbers, one over the other.
- Copy: Play the real clips the voice describes full frame, for about half the runtime, as proof.
- Copy: Bring in a new picture every 4 to 5.7 s and hold it up with a type build every 2 to 3 s. Use dissolves more than cuts.
- Copy: Run a music bed 18 to 28 dB under the voice and land hard cuts on the beat.
- Reject: Crumpled-paper texture behind the numbers.
- Reject: Generic stock footage such as laptop typing and card swipes.
- Measured: typical_length_s 58, voice_words_per_s [3.2, 4.0], new_picture_every_s [4, 5.7], build_every_s [2, 3], bed_db_under_voice [18, 28], narrator_pitch_hz [168, 180], views_median 126000, views_top20_median 1200000, references_studied 50
- Made with: stock footage, real evidence clips, number overlays, voice-over

### Paper receipt and archive explainer (`grammar-paper-receipt-archive-explainer`)

A calm voice-over explainer built from re-typeset headlines, data cards and credited archive images on grainy off-white paper, with one yellow highlight and crops that land on the spoken word.

- Copy: Show a headline as a receipt: re-typeset on grainy off-white paper, masthead first, then 0.4 s later the headline, byline and date build in. Push in slowly for 2 s, then cut to the footage it describes.
- Copy: Build a data card labels first, then values typing in row by row with dotted leaders. Slide the camera to the key column and sweep a yellow highlighter over the one value that matters.
- Copy: Let one hero document hold most of the film in many framings: open on four tight crops in 3.5 s, reveal the whole at 4.5 s, then crop to each detail as the voice names it, and end on the opening frame.
- Copy: Bring archive pictures in every 2.1 to 3.2 s. Album pages come in whole, then push into the photo.
- Copy: Prove a claim with a black-and-white to colour wipe, and prove a repeat with an A/B flicker.
- Copy: Label with small serif type and a short yellow rule, with source credits top left. No running captions.
- Copy: Run a calm stereo bed for nearly the whole runtime, 10 to 19 dB under the voice, with no hits on cuts.
- Copy: Credit and re-set every borrowed image. Never paste one in raw.
- Measured: typical_length_s 59, voice_words_per_s [3.0, 3.5], new_picture_every_s [2.1, 3.2], bed_db_under_voice [10, 19], bed_share_of_runtime_pct [91, 100], views_median 35000, views_top20_median 4000000, references_studied 742
- Made with: public-domain archive, licensed and credited footage, stills with a renderer, type cards, voice-over

### Beat-cut wide and macro beauty loop (`grammar-beat-cut-wide-macro-beauty-loop`)

A short music-only product beauty film of one object in a studio set, opening on a held wide and then cutting on every beat between wides and macros with a low, always-moving camera.

- Copy: Open on a low front three-quarter wide held 2.33 s, then a rear three-quarter held 1.44 s.
- Copy: After that, cut on the music beat with every shot lasting 0.73 to 0.84 s, alternating a wide with a macro: lamp, bumper at ground level, badge, wheel, script.
- Copy: Hold the last shot about 1.3 s on a three-quarter view.
- Copy: Keep the camera low, at bumper or wheel height, on a wide lens, and moving inside every shot.
- Copy: Light the set so it reflects in the surface and slides as the camera moves: a grid-light ceiling over mottled concrete with dark walls, graded near-monochrome.
- Copy: Colour-block variant: a black object on a saturated red seamless sweep, about 6 shots in 9 s, ending on a three-quarter hold.
- Copy: Reuse the same camera sequence and edit as a fixed template and swap the object in.
- Copy: Music only, no narrator, and no on-screen text beyond a small watermark.
- Reject: Running to 19 or 20 s. Those versions drew about 0.3 times the account median.
- Measured: length_s [9.1, 14.4], shots [6, 16], beat_shot_s [0.73, 0.84], music_bpm 78, loudness_lufs -14, plays [967000, 2300000], plays_account_median 246000, references_studied 3
- Made with: Blender, licensed 3D model, press footage of the real product, AI video from a real photo as first frame

### One-take road fly-by (`grammar-one-take-flyby`)

A single continuous shot of a moving vehicle that approaches head-on, is tracked along its flank at wheel height and pulls away, with music only.

- Copy: Use one continuous 13 s shot with no cuts.
- Copy: Start with the subject approaching head-on.
- Copy: Track the camera along its flank at wheel height, front to rear.
- Copy: Finish as the subject pulls away.
- Copy: Blur the road and trees heavily with motion blur to sell the speed, under warm overcast light.
- Copy: Music only, no narrator, and no on-screen text beyond a small watermark.
- Measured: length_s 13.0, cuts 0, loudness_lufs -14, plays 973000, plays_account_median 246000, references_studied 1
- Made with: AI video, AI video from a real photo as first frame

### Fixed logo over flashing worlds loop (`grammar-fixed-logo-lock-loop`)

A seamless loop of a few seconds where the wordmark never moves while about 25 duotone pictures flash behind it, fast at first and then slowing like a slot machine.

- Copy: Lock the wordmark in one place for the whole film: centred horizontally, its middle about 7% above the frame's centre, about 38% of the frame wide. Change everything behind it.
- Copy: Pass 1, 0 to 2.1 s: every picture holds 2 frames at 24 fps. Pass 2, 2.1 to 6.4 s: repeat the first 10 at 2 frames, then slow down in steps from 3 to 10 frames. No hold is longer than 0.42 s.
- Copy: Sort the pictures by brightness so each pass runs light to dark once, never alternating. Keep most of each frame the background colour.
- Copy: Seat the lock three ways: on top of a flat card or blank surface, behind the subject with a depth matte, or printed on an object whose flat face sits exactly under the lock.
- Copy: Grade every picture to a strict duotone of one dark and one light brand colour, with paper grain on top.
- Copy: Add construction-line frames: 2 to 3 px full-bleed rules boxing the logo, never through the wordmark, with micro labels in the cells.
- Copy: Keep the wordmark as the only big type. Around it use tiny mono or grotesk caps labels.
- Copy: Cut the last frame straight back to the first so it replays seamlessly.
- Reject: Alternating light and dark pictures at this speed. It strobes and is hard on the eyes.
- Measured: length_s 6.4, frames 153, fps 24, pictures 25, fastest_cuts_per_s 12, longest_hold_s 0.42, big_brightness_jumps_per_loop 18, likes 6361, references_studied 1
- Made with: still sequence with a fixed logo layer, brand photos graded to two colours, AI or stock plates, background removal mattes

### One-canvas object explainer with moving camera (`grammar-one-canvas-object-explainer`)

A narrated motion-design explainer where every beat is a designed object on one continuous gridded stage, and a camera glides, pushes and tilts between them instead of cutting.

- Copy: Write on a three-things spine: a claim hook, a short bridge, first, second, third, then a one-line close.
- Copy: Lay every beat out on one stage, dark charcoal or warm paper with a faint grid, and move between beats with camera glides, push-ins and 3D tilts. The picture changes every 1 to 2 s.
- Copy: Give each beat one object: UI cards, dark device cards with corner brackets and numbered chapters, or skeuomorphic props, with soft drop shadows and a slight 3D tilt.
- Copy: Build a stacked serif phrase word by word at mixed sizes with one key word huge in the accent colour. Bad words go red. Use mono for UI labels and typed prompts.
- Copy: Land the type and the object on the same spoken word.
- Copy: Add signature moves: a red rubber stamp slammed on the bad card, a colour blob morphing behind a card, a cursor and small mascot that click and drag, typed prompts in a chat box.
- Copy: Hold the palette to charcoal, warm white, one accent, and red only for bad.
- Copy: Close on an accumulation: the three chapter chips wired by a cable to the final result.
- Measured: length_s [46, 52], voice_wpm [198, 207], cuts_per_min [6.5, 8.1], median_shot_s [5, 6], picture_change_every_s [1, 2], loudness_lufs [-20.3, -15.6], narrator_pitch_hz [116, 122], views [65053, 82049], references_studied 2
- Made with: motion design, frame renderer with keyframed camera over one big canvas, AI studio plates cut out for props, voice-over

### Music-only beat-pop photo essay (`grammar-beat-pop-photo-essay`)

A music-only essay on black where typed words are the script and photos pop on whole, frame-accurate, on every drum hit, with nothing moving between hits.

- Copy: Hook, 0 to about 5 s: music quiet with no hits. Type a familiar stereotype one word every 1 to 1.5 s in a small white serif on a dark texture. The drop finishes the sentence with a hard cut to black and one big word in a wide sans.
- Copy: Hit section: place a change on each drum hit, one every 0.17 to 0.5 s. Every change is a hard pop: a photo appears whole in one frame with no slide, scale or fade, and words change in the same frame.
- Copy: Keep the ground black, photos as plain rectangles with no frames, shadows or tilt, and one small lowercase centred serif. Size goes up only on payoffs.
- Copy: Rotate devices: a fixed word with a cut-out figure swapping under it, pairs of portraits stacked offset, a locked caption at the corners of a photo that swaps on every hit, photos piling up around a typed phrase, clips in bands or vertical strips.
- Copy: Nest photos one word per hit, each new photo set inside the last, with the word in a larger serif.
- Copy: Second half: the music turns louder and sustained. Put the big changes on swells about every 1.5 s and fill between with typing.
- Copy: Mark the story's turns with a white frame, and bookend the film with the same accent colour under the hook and the last photo.
- Copy: End as the music falls: a toast built line by line on black, then a logo card for about 1.5 s.
- Reject: Celebrity and press photos used without a licence. Use public-domain archive or your own photos.
- Measured: length_s 53.5, fps 24, detected_changes 78, changes_within_50ms_of_hit 52, median_offset_from_hit_ms 26, hit_interval_s 0.32, change_interval_s [0.17, 0.5], hook_level_dbfs -24, second_half_level_dbfs -14, likes 549200, shares 100600, references_studied 1
- Made with: HTML engine with a beat list from measured onsets, public-domain archive photos, own photos, owned or licensed music track

### Tabletop cutting-mat explainer (`grammar-tabletop-cutting-mat-explainer`)

An overhead camera looks down on a cutting mat where hands place real objects, letter tiles and sticky notes on the spoken word, intercut with a talking head that carries the argument.

- Copy: Film from overhead onto a self-healing cutting mat with its grid and angle guides visible. Everything happens on it.
- Copy: Put the hook on frame 1 as stacked type on the mat: big bold words with small connecting words between them, building down from the top word by word, with the real object under the type.
- Copy: Build the title from objects, such as letter tiles spelling it out.
- Copy: Write the key ideas on hand-lettered sticky notes, laid down or lifted by a hand on the word.
- Copy: Make the proof physical: the real book, a printed page with the line marked, cut-out paper collage, the actual pen or notebook in hand.
- Copy: Insert a talking head to camera for 5 to 25 s at a time, with one-word white bold serif captions mid-frame on the spoken word.
- Copy: Hook on a claim or question that sets a cheap, real object against a famous name, then give the proof, often as a numbered series.
- Reject: The reference's own mat colours, tiles as a signature, face and series names.
- Reject: The earlier maker-vlog and single-take talking-head formats.
- Reject: Cut-out composites of props. Each prop keeps its own contact shadow.
- Measured: length_s_median 58.8, length_s_p10_p90 [31, 113], cuts_per_min 4.2, median_shot_s 7.0, voice_wpm 170, loudness_lufs -14.4, narrator_pitch_hz 151, caption_chars 150, references_studied 175
- Made with: live action, overhead phone on an arm, type added in the edit, props photographed flat and moved as paper in an HTML engine

### Letterbox window chaptered film decode (`grammar-letterbox-chaptered-film-decode`)

A voiceless film reading where the footage plays in a wide window on a black vertical frame, split into numbered chapters, with captions below and dashed circles, lines and arrows drawn on the picture as proof.

- Copy: Use a black 9:16 frame with the footage in a 2.39:1 window with rounded corners across the middle third.
- Copy: Above the window put a header in condensed caps with the series name and part number, plus the title logo. Below it put a two-line caption in small bold white sans with yellow on two or three key words.
- Copy: Open each of five numbered chapters with a 1 s black card: a big numeral, a red dot and a two or three word brush-script title.
- Copy: Give each chapter one sentence of reading over 2 to 4 shots, 8 to 10 s in all.
- Copy: Draw the proof on the frame: dashed white circles around hands, a dashed vertical line splitting the frame, a dashed arrow pointing at a background prop.
- Copy: Make framing itself the subject of a chapter, showing how distance between characters changes shot to shot.
- Copy: Music only, no voice. End on a 3 s wordmark card.
- Reject: Giving away a key plot reveal with no spoiler warning.
- Measured: length_s 63.6, cuts_per_min 2.8, loudness_lufs -14.1, chapters 5, chapter_s [8, 10], likes 35735, references_studied 1
- Made with: film footage or stills in a window, on-screen text, drawn overlays on an engine layer, music bed

### Talking head with document-chain cutaways (`grammar-talking-head-document-chain`)

A presenter in mid close-up answers one question, cutting away every 2 to 4 s to a chain of documents such as archive photos, a name tree and type cards, with two-line subtitles burned in.

- Copy: Hold a mid close-up of the presenter in a plain room with a lapel mic for about half the runtime.
- Copy: Cut away every 2 to 4 s to a document: a poster, black-and-white archive photos, a cut-out statue, frames from an older film, clips.
- Copy: Show an etymology tree on white to trace a name through its forms.
- Copy: Use a dark card with one phrase highlighted, and a serif headline typing onto a concrete texture.
- Copy: Stamp a period image with one red word.
- Copy: Burn in two lines of white bold sans subtitles in the lower third, changing every 1 to 2 s, with a wordmark top right.
- Copy: Ask the question on the first frame, open a loop to be answered at the end, and pay it off at the end.
- Reject: Ending on a reading of someone's intent given with no source.
- Measured: length_s 81, cuts_per_min 14.8, median_shot_s 3.3, loudness_lufs -14.3, narrator_pitch_hz 158, likes 3450, references_studied 1
- Made with: live action, archive material, type cards, burned-in subtitles

### Macro-first monochrome product reveal (`grammar-macro-first-product-reveal`)

A three-shot rendered product film that shows two shots of material texture before the whole product floats, tumbles and eases to rest in a set of its own colour.

- Copy: Shot 1, 0 to 2.0 s: an extreme macro on one detail, the camera arcing from the side round to the front at steady speed.
- Copy: Shot 2, 2.0 to 4.16 s: the camera skims a few millimetres over the surface along an edge with heavy motion blur. This is the fast beat.
- Copy: Shot 3, 4.16 to 7.2 s: the reveal. The whole product floats, tumbles from underside-up to top-down and eases to rest, with the last 0.6 s as a hold.
- Copy: Make the backdrop the product's own colour, light to dark in a soft vertical gradient, so one warm part is the only accent. No floor and no props.
- Copy: Light with a big soft top light and enough rake to show the surface texture and weave.
- Copy: No text and no logo card.
- Measured: length_s 7.2, fps 25, shots 3, cut_times_s [2.0, 4.16], final_hold_s 0.6, references_studied 1
- Made with: full 3D render, Blender, macro crops of own photos with a directional blur pass, AI video from a packshot

### Second-person vote-driven story serial (`grammar-second-person-vote-serial`)

A narrated cartoon serial where the viewer is the hero who has just come into money, a game HUD tracks the score, fact cards teach a true rule, and each episode ends on a ballot the comments decide.

- Copy: Open on a past-tense premise addressed to the viewer as you, with a sum of money in it. Repeat it as line one of the caption.
- Copy: Draw the hero as a simple cartoon avatar anyone can be, against painterly, dense backgrounds.
- Copy: Land the series title card at 9 to 14 s: big white condensed sans on a dark still, the last word in the one accent colour, which is taken from a prop in the story's world.
- Copy: Ride a game HUD on the top edge: three small dark chips for the cash, a second money counter and a percent meter, ticking as the story costs money.
- Copy: Cut to full-frame cream paper fact cards with a tiny mono kicker, bold black sans, a barcode, small bar charts and a rubber stamp. Each card teaches a true rule the next choice depends on.
- Copy: Use dark rule cards with an accent kicker, a time alone on black for time jumps, and text messages popping on the hero's lit phone.
- Copy: From part 2 on, open in about 7 s: the premise line again, a view counter rolling up, the vote result as a cream bar card, then straight back into the story.
- Copy: End on the ballot: one dark card per option with the word huge and three short lines (what you gain, what it costs, who comes after you), lit one at a time as the voice reads them, then an end card asking for a one-word comment.
- Reject: Votes where one option is obviously right. Lopsided splits make the vote feel pointless.
- Reject: Expecting later parts or a new season to match the pilot. Each later part kept 30 to 70 percent of the one before.
- Measured: length_s [87, 99], plays_pilot 16400000, plays_later_parts [561000, 4600000], plays_new_series_start [140000, 285000], retention_part_to_part_pct [30, 70], pilot_likes 998000, pilot_comments 13400, pilot_shares 162900, stills_per_episode [20, 25], title_card_at_s [9, 14], references_studied 3
- Made with: AI cartoon stills with motion, canvas renderer for HUD and cards, voice-over, comment counting for votes

### Flat-colour kinetic type story (`grammar-flat-colour-kinetic-type-story`)

A narrated flat vector animation where each beat gets its own colour field and one illustration that moves on the key word, with the narration typing on at the top and a progress bar under a brand rule.

- Copy: Keep a brand rule on every frame: name on the left, handle on the right, and a thin progress bar under them that fills across the runtime.
- Copy: Type the narration line on word by word near the top. Key words get a filled box in yellow, orange or red as they are said.
- Copy: Give each beat one flat colour field and one flat illustration that moves on the key word, such as clock hands sweeping or an eye opening.
- Copy: Show local-language words as objects in their own script, such as a glowing neon sign that is then stamped and struck out.
- Copy: Use number devices: a year counter that rewinds, and a bar chart for a comparison.
- Copy: Move between scenes with shape wipes.
- Copy: Open the script on a time and a place, give one explanation from the record and one from legend, and make the last line call back to the first.
- Measured: length_s 88.5, cuts_per_min 8.1, median_shot_s 6.8, voice_wpm 161, narrator_pitch_hz 152, loudness_lufs -14.6, likes 2455, references_studied 1
- Made with: flat vector motion graphics, flat illustration, engine-drawn type, voice-over with music under

### Printed magazine page explainer (`grammar-magazine-poster-explainer`)

A voice-over explainer drawn as pages of one printed magazine, with a black-and-white hero on a single accent disc, a headline built word by word on the voice, and a dark app world redrawn in the same ink.

- Copy: Alternate two worlds in blocks of about 4 to 10 s, never flicking: a light poster world on warm grey paper with a soft vignette, and a dark app world with viewfinder corner brackets.
- Copy: Give every poster page the same furniture: a masthead block top left, a round issue stamp top right that counts up, tiny side notes and figure captions, a barcode with a serial, a pill tag, a pin with real coordinates.
- Copy: Put one black-and-white hero per page on one flat accent disc, with a dotted orbit and a dot riding it. The accent is the only colour in the film.
- Copy: Build the headline word by word on the voice in two tiers, top centre: a light lowercase lead-in over a heavy lowercase punch line. Words still to be spoken wait in grey and turn black when said. No separate subtitle track.
- Copy: Swipe an accent marker underline under the key words.
- Copy: Ride a giant section word along the bottom edge, cropped by the frame and drifting sideways with motion blur, changing per section.
- Copy: Redraw the product UI by hand in the same ink, with no screen recordings: a search pill, result cards, a crossed-out ad card, a ranked list that re-sorts with the winner lit.
- Copy: Build transitions instead of cutting: horizontal band wipes that carry the text across, the disc morphing into the square behind the next hero, cards stacking and sliding with blur.
- Reject: AI-made people as heroes, and pasted cut-outs that read as bad compositing.
- Reject: The reference's own wording, accent colour and layout one for one. Each brand gets its own accent and furniture.
- Measured: length_s 48, world_block_s [4, 10], views 45500, views_vs_account_usual_x 30, references_studied 1
- Made with: After Effects style HTML canvas engine, Python frame renderer, real photos graded black and white, Blender renders, voice-over

### Split-frame talking head over collage (`grammar-split-frame-talking-head-collage`)

A personal video essay where the presenter talks in the top third while a cut-out collage below changes every 1 to 2 s, with a short boxed caption on the seam.

- Copy: Split the frame for about 55 of 79 s: the presenter talks to camera in the top 37%, and a cut-out collage fills the bottom 63%.
- Copy: Put a one to three word caption in a white box on the seam, changing on every phrase.
- Copy: In the collage, cut the subject out, mostly desaturated, over a fabric texture or a two-colour duotone of a still.
- Copy: Add a small framed card for each work the presenter names, so the list piles up on screen.
- Copy: Change the bottom panel every 1 to 2 s while the top panel holds.
- Copy: Break to full-bleed moments: the presenter holding a prop, or black-and-white candid video with large captions mid-frame.
- Copy: Open the script on a compliment phrased as a fault, carry one metaphor from the first line to the last, and end on a roll call told through the presenter's own history.
- Reject: Posters and cut-outs of real actors, which are rights-heavy and banned as decoration by some brands.
- Measured: length_s 79, split_frame_s 55, cuts_per_min 6.8, median_shot_s 7.1, voice_wpm 230, narrator_pitch_hz 239, loudness_lufs -14.2, likes 97255, references_studied 1
- Made with: live action, cut-out collage, music under voice

### Studio hero infographic explainer (`format-studio-hero-infographic-explainer`)

One clean studio plate of the subject is held on a light grey stage while titles, pills, guides and number graphics build on it in time with a deadpan voice-over.

Structure: hook on the hero plate with a small tag > turn: wipe to a variant of the same plate > before and after with a rolling year header > list intro: numbered stack of three cards > three chapters, each with its own infographic on the hero > twist: exploded or cutaway view with labels > close: back to the hero, takeaway held

- Copy: Hold one studio hero plate 3 to 8 seconds and build overlays on it; hard cut about every 2.5 seconds, some motion every 0.5 to 1 second.
- Copy: Section title in italic serif at top centre (about 118 px at y 285 on a 1080 by 1920 frame), words fading up one by one, changed for every section.
- Copy: Captions of 1 to 2 words in the same serif low in the frame (about y 1636), keeping the script's punctuation.
- Copy: Monospace caps pills anchored on the part they name, popping in with a back-ease scale from 0.55 to 1 in 0.28 seconds; mint for good, orange for a problem, white for neutral, black for the after state.
- Copy: Show a change as a variant flip: same framing and light with one element changed, revealed by a thin white vertical line wiping old to new.
- Copy: At the list, fly in three numbered black cards (photo thumb, big grey number, wide caps label) on the list words; at each chapter turn slide a 3D card carousel to the next card.
- Copy: Use measuring devices on the subject: dashed outlines, dashed guide lines with labels, brackets with a delta pill, a slider whose marker glides on the spoken word, a year header whose digits roll.
- Copy: Finish the picture: after the last word the closing frame settles, holds the takeaway in one readable line and ends 1.3 to 1.8 seconds later while the music resolves.
- Reject: small boxed photos floating in an empty stage with a new picture every second and no persistent subject
- Reject: tiny captions
- Reject: no section title
- Reject: low-resolution archive shots as the main visual
- Reject: infographics as small cards instead of full-frame layouts on the hero
- Reject: sound effects under narration
- Reject: ending abruptly or cutting back into the hook
- Reject: overlays placed without checking coordinates on the plate
- Reject: empty stage for more than 1 second
- Measured: words 170, hard_cut_interval_s 2.5, hero_hold_s [3, 8], motion_interval_s [0.5, 1], scenes_per_50_s 16, title_px 118, caption_px 56, caption_words [1, 2], pill_pop_s 0.28, end_hold_after_last_word_s [1.3, 1.8], voice_tempo 1.06, loudness_lufs -14, fps 30
- Made with: Python image compositor, AI studio plates, text-to-speech with word alignment, soft music bed

### Bold minimal story carousel (`format-story-carousel-3x4`)

A swipe story of 8 to 10 tall slides, each with one giant word or number, one studio plate or inset photo and one short line, ending on a recap table and a share prompt.

Structure: cover hook: kicker, giant title, hero, one line, swipe cue > question: dark slide with the mystery as a giant number or word > two or three story beats, broken up by dark number slides > twist: the surprise number or debunk > optional subtle tie to the maker > recap table with the winner lit, plus a share prompt

- Copy: Build at 1080 by 1440 base units, render masters at 2x, keep key content 80 px inside every edge.
- Copy: Chrome line in monospace at the top (y 70) with the slide count, a caps kicker under it (y 128), then the giant serif title (about 170 px at y 250) in solid ink.
- Copy: One line of 6 words or fewer near the bottom (68 px at y 1330, cover at y 1310) with one or two key words in a solid accent colour.
- Copy: Clean studio plates go full-bleed; busy or bright photos go in a rounded inset on the stage with the title above and the line below on clean stage.
- Copy: Dark slides carry a giant solid-colour number: orange for a problem or scale, mint for good or money, warm white for neutral.
- Copy: One label on the plate, two at most; a swipe pill on the cover only.
- Copy: Close on a small table where the winning column lights green and a question the reader can answer about their own life.
- Reject: two-line sentences on every slide
- Reject: teasers for the next carousel or a follow prompt
- Reject: dotted or dashed continuity threads crossing slide edges
- Reject: glow or halos on text and numbers
- Reject: too few slides (5 to 6) to tell a story
- Reject: titles or captions on busy full-bleed photos
- Reject: labels clipped at the edges
- Reject: missing-glyph boxes
- Measured: slide_px [1080, 1440], title_px 170, line_px 68, line_max_words 6, edge_margin_px 80, giant_number_px 300, labels_max 2
- Made with: Python image compositor, AI studio plates, real archive photos in insets

### Familiar-thing question carousel (`format-question-cover-carousel-4x5`)

A 7 to 10 slide carousel whose cover borrows something the viewer already knows to open one question, which every later slide answers with one giant word, one visual and one short line.

Structure: cover: familiar thing plus the question > dark slide: the mystery as one giant word or number > story beats with kicker, giant word, plate or diagram and one label, broken by one dark slide > twist: the surprise or the myth undone > recap: short table, the familiar thing returns, share prompt

- Copy: Put the surprising rule or result on the cover inside a frame the viewer already knows; test it by asking whether a cold viewer can say what question the carousel will answer.
- Copy: Carry the familiar thing to the end: bring it back on slide 2 and close the loop on the last slide.
- Copy: Name the term the viewer will meet in the wild as a giant word at least once and end on it.
- Copy: Layout at 1080 by 1350: chrome caps 22 px at y 64, kicker 26 px at y 118, giant word 150 px at y 230, one italic line 58 px at y 1160 with at most one word in the accent colour.
- Copy: Dark slides carry no picture: kicker, a 260 px giant word and the line sit centred.
- Copy: In drawn visuals, ink marks the part the slide is about and grey marks the rest; busy scenes go in a square inset.
- Copy: A kicker that opens with a question word is written as a whole question.
- Copy: Check every slide at 390 px wide before showing it.
- Reject: a cover that only names the topic
- Reject: a famous name on the cover that never returns
- Reject: threading one familiar thing through a whole series
- Reject: an illustrative example shown without saying it is an example
- Reject: glow, threads, teasers or follow prompts
- Reject: paragraphs
- Reject: all-lowercase captions
- Reject: a product slide ending a culture story
- Measured: slide_px [1080, 1350], giant_word_px 150, dark_giant_word_px 260, line_px 58, line_max_words 6, edge_margin_px 80, legibility_check_width_px 390
- Made with: HTML slide template rendered to images, drawn diagrams, real product photos, AI scene plates without people

### Two option which-one loop (`format-two-option-which-one-loop`)

Two things everyone knows sit on cards under one question, a single stat is shown happening on both at once, the surprising winner lands and the video rewinds to frame 0.

Structure: frame 0: the question in text over both options > the stat starts moving on both at once > the first option stops at its number > the second keeps going, one tick per unit > the answer > everything returns to frame 0 for a seamless loop

- Copy: Frame 0 is the finished hook: question set, both options on cards, no fade-in and no logo.
- Copy: Start the stat moving at about 0.85 seconds on both cards at once (a level rising, a needle swinging, a line drawing) instead of printing the number.
- Copy: Stop the first option at about 5 seconds, let the second run on from 5.3 to 6.9 seconds with a tick per unit, and land the answer at 7.5 seconds.
- Copy: From about 10 seconds return everything to frame 0 so the last frame matches the first; no outro or end card.
- Copy: Pick a stat whose winner surprises, can be shown happening and holds for every version of each option; name or rule out a version that would flip it.
- Copy: Sound is synthesised: room tone, a tick per unit and one hit on the answer.
- Copy: In a 3D version, one long-lens camera frames by the gap between the two subjects, and name plates shrink to pills after the hook.
- Copy: The caption repeats the question, gives each number with its source, adds a safety line where the topic invites a dare, and asks for a one-word answer.
- Reject: a stat that can only be printed
- Reject: a winner most people would guess
- Reject: a number with only one source
- Reject: an answer that flips for some versions
- Reject: an outro or end card that breaks the loop
- Reject: running the format on consecutive days or more than twice a week
- Reject: leaving the answer prompt out of the caption
- Reject: logos or badges drawn on rendered subjects
- Measured: stat_start_s 0.85, first_stop_s 5, second_run_s [5.3, 6.9], answer_s 7.5, reset_s 10, loudness_lufs -14, max_file_mb 40, max_per_week 2, sources_per_number 2
- Made with: Python image compositor, AI studio plates, custom C++ 3D renderer for the 3D version, synthesised sound

### Silent guess-by-detail quiz loop (`format-silent-crop-quiz-loop`)

Six tight crops of one detail appear one at a time on black with a short countdown, then all answers are revealed together, a score card follows and the video loops.

Structure: hook: all crops dim in a grid behind the challenge text > six rounds, easy to hard, each with a countdown > answers: the whole subjects switch on one by one > score card and a send-to-a-friend line > fade through black back to the hook

- Copy: Frame 0 is finished and already moving: six dim crops in a 2 by 3 grid behind two short hook lines, with a small keep-score cue.
- Copy: Each round runs about 3.5 seconds: black and a click, the detail switches on over about 0.35 seconds, a slow depth push, a needle counts 3 to 1 with a tick each, then it switches off.
- Copy: Make the game display out of an instrument that belongs to the subject's own world, with round markers that light as rounds pass.
- Copy: Crop fairly: the detail plus its own surround at the same scale every round (about 55 to 65 percent of frame width), no logo, lettering or people.
- Copy: Make a hard round hard through the crop, never through an obscure answer; order rounds easy to hard.
- Copy: Reveal answers 0.8 seconds apart with name and photo credit, then a score card, then fade fully to black before the hook returns.
- Copy: No voice: synthesised bed, clicks, ticks and rising bells, with effects about 10 dB over the bed.
- Reject: answers most viewers have never seen
- Reject: a stock neon game look
- Reject: big flashing numerals
- Reject: glow halos on text
- Reject: brightness strobing between rounds
- Reject: a wrong identification on screen
- Reject: a loop frame that shows both the score text and the hook text
- Reject: upscaling a source crop by more than 1.5 times
- Measured: rounds 6, round_s 3.5, hook_s 2, countdown_from 3, answer_stagger_s 0.8, crop_width_pct [55, 65], max_upscale 1.5, push_zoom_pct_per_round 5.5, bed_bpm 96, loudness_lufs -14.2
- Made with: Python frame renderer, depth-map parallax on openly licensed photos, synthesised sound

### Three things list reel (`format-three-things-list-reel`)

A narrated reel that opens on one odd claim about a familiar thing, promises three things about it and walks through them as three tabbed sections of photo cards with labels.

Structure: hook: the odd claim over the object > setup: say there are three things > first: fact plus a plain consequence > second: fact plus a dry aside > and finally: the third fact > close: one-line summary and an end card

- Copy: Name three section tabs up front (one word each) and show which section is active.
- Copy: Anchor every scene on a spoken phrase; each scene gets its own two or three word title.
- Copy: Show each picture as a card on a dark stage, with a focus point so the detail stays in frame.
- Copy: Add one label or one small info block (kicker, title, sub line) per scene, timed to the words it names.
- Copy: Write the spine as first, second, and finally; give each point one concrete number or fact and one plain-language consequence.
- Copy: Write numbers in the voice script as spoken words while the screen keeps digits.
- Copy: End on a card with a caps label and a three-word summary of the three points.
- Reject: more than three points
- Reject: a point with no concrete number or fact
- Reject: explaining the joke
- Reject: unverified numbers
- Measured: sections 3
- Made with: Python image compositor driven by a JSON scene spec, real photos with credits, AI stills for generic objects, text-to-speech with word alignment

### Frame one hook gate (`format-frame-one-hook-gate`)

A pass or fail check applied before any script: frame one must state the twist in text and show that exact thing on screen, with a payoff by second three.

Structure: entry test: the topic lands on the subject the page is about > entry test: a one-sentence takeaway exists > five yes or no questions > fix the hook if any answer is no > four-line brief for approval

- Copy: The twist is in the text: frame one's words say the surprising thing instead of setting it up.
- Copy: The same thing is on screen: the picture in frame one shows exactly what the words name.
- Copy: If there is a subject to recognise, it is one most people can name.
- Copy: Something changes by second three that rewards staying.
- Copy: The viewer can answer in one word, and the caption asks for that answer.
- Copy: Frame 0 is a finished hook: text set and picture in place, one line of about ten words at most in sentence case.
- Copy: Show the stat happening rather than printing it, and pick a cover frame where both the text and the thing are showing.
- Copy: When a question fails, fix the hook: move the twist from the voice into the text, swap a mood shot for the object, or turn a fact into a choice.
- Reject: a hook that sets up instead of stating the twist
- Reject: the twist only in the voice
- Reject: a mood shot in place of the object the text names
- Reject: a still picture for the first three seconds
- Reject: ending on a riddle line with no takeaway
- Reject: fade-ins, logos or black frames at the start
- Reject: a number with one source
- Measured: hook_max_words 10, payoff_by_s 3, gate_questions 5, sources_per_number 2, brief_lines 4
- Made with: checklist applied before the build

### Hook-first mechanism reel (`format-hook-first-mechanism-reel`)

A short 3D reel that opens on an event already happening with the question as its title, narrates only what is on screen in one world with one camera, and saves the big reason for the last fifth.

Structure: frame 0: the event already happening, question as title > first visible action, named in the first sentence > one picture per line while the mechanism is followed > the big why in the last fifth > settle and hold on the finished state

- Copy: Frame 0 shows the event in progress with the question on top.
- Copy: The first sentence is the first visible action, in 12 words or fewer; every later sentence names something on screen.
- Copy: Keep to 75 to 90 words, one world and one camera; one picture per line in the first 15 seconds.
- Copy: Put the big reason in the last fifth, then settle and hold 1.3 to 1.8 seconds on the finished state.
- Copy: Pick one instrument look for the whole piece (for example a thermal camera view with crosshair, spot readout, palette bar and record dot) so the numbers ride on the instrument, not on cards.
- Copy: Let the picture change state as the story runs, for example cooling from hot colours to cold and still.
- Copy: Use no music bed: room tone and the mechanism's own sounds, with the voice pausing for each effect so none sits under a spoken word.
- Reject: opening on context before the event
- Reject: sentences about things not on screen
- Reject: more than one world or camera style
- Reject: the reason given early
- Reject: an ending that cuts off without a held final state
- Reject: effects sitting under spoken words
- Measured: words [75, 90], first_sentence_max_words 12, end_hold_s [1.3, 1.8], one_picture_per_line_first_s 15
- Made with: three.js, licensed 3D model with credit, synthesised sound, text-to-speech with word alignment

### True event retold in 3D (`format-true-event-3d-story`)

A real historic event is retold in about half a minute of rendered 3D shots with no people on screen, one picture per line, and a cutaway that explains why it turned out that way.

Structure: hook: what it is, the stakes and the odd thing in the first two lines > the puzzle stated as a question > the event, one shot per line > the why: x-ray then cutaway of the mechanism > the outcome said plainly > a dry closing line, held

- Copy: Put the stakes and the puzzle in the first two lines and on frame 0 as text; dates, places and names go in on-screen tags, not the voice.
- Copy: Name the subject in full before using its short name.
- Copy: Say the outcome plainly and answer the question the hook raises.
- Copy: One picture per line, with nothing over 4 seconds in the first 15 seconds.
- Copy: Lock the camera to the subject so it is the one calm thing in frame while the world moves around it.
- Copy: For the why, ghost the body to an x-ray, then cut to a sectioned model of the part working.
- Copy: Show no people, no faces and no flashes; let every colour come from a real source in the scene.
- Copy: Start the explanation at about 13 seconds and end on a held shot.
- Reject: a first line that says nothing about the subject, stakes or puzzle
- Reject: a date as an early spoken line
- Reject: never saying how it ended
- Reject: using a short name that was never introduced
- Reject: disputed numbers stated as fact
- Reject: flashes that strobe
- Reject: generated or modelled people
- Measured: words [79, 92], max_shot_s_in_first_15_s 4, why_starts_s 13
- Made with: custom C++ renderer, 3D suite for layout and export, licensed 3D model with credit, text-to-speech with word alignment

### Weekly news hook pitch (`format-weekly-news-hook`)

A weekly scan for a famous name or event that has a true, showable fact behind it, pitched as three candidates with a frame-one line and built in the fastest container that fits.

Structure: scan the week's news > keep stories with a famous name, a true fact and a one-word answer > check each number against two sources > pitch three candidates and recommend one > pick a container and build

- Copy: Keep a story only when it has a widely known name or event, a true fact that can be shown on screen, and an answer the viewer can give.
- Copy: Read the primary source, not a summary; quote people exactly and correct errors without mocking.
- Copy: Pitch format: the news with date and source, the fact with two sources, the frame-one line and what is on screen, the container and ready day, the one-word answer.
- Copy: Choose the container by story shape: a two-option loop for a choice, a carousel for steps or a list, a narrated fact reel when it needs explaining, a real clip followed by 3D when the person's own words are the hook.
- Copy: Never reuse the format of the reel just before it.
- Copy: Drop it if it cannot be live within 4 days of the news.
- Copy: On a debate, show both sides and let the audience decide.
- Reject: war, tragedy, deaths, crime, elections and divisive politics
- Reject: rumours or anything that would need inventing
- Reject: taking a side between two real people or companies
- Reject: generated people
- Reject: a number with one source
- Reject: copying the look of the previous post
- Measured: candidates 3, max_days_after_news 4, sources_per_number 2, real_clip_max_s 6
- Made with: web research, whichever container format fits

### Fixed-slot weekly posting calendar (`format-weekly-slot-calendar`)

A posting system where each weekday has a fixed format, slots are filled two weeks ahead from a ranked bench and the owner approves the week in four batched checkpoints.

Structure: Monday: results, news candidates and next week's list for approval > Tuesday: voice takes > Tuesday: paid quotes > Thursday or Friday: final watch of every piece > daily nudge and 24-hour results log > Sunday: log the week and refill the bench

- Copy: One post a day at a fixed evening time: five reels and two carousels a week.
- Copy: Give each weekday a fixed format and keep one slot open for the week's news.
- Copy: Never run two reels in a row in the same look; a repeating format runs at most twice a week and never on consecutive days.
- Copy: Keep a ranked bench of at least 10 pieces for the main page and 6 for each side page, ranked by hook score then recent format results.
- Copy: One calendar row per post: day, page, time, format, frame-one text and picture, sources, gate score, status.
- Copy: Batch requests to the owner: one message per checkpoint, not one per post.
- Copy: Bench a format for four weeks after three misses in a row; repeat a winner within two weeks with a new subject and a new look.
- Copy: Write each approved piece as a build ticket with frame one, beats, facts with two sources, look, voice, plates, caption and gate score.
- Reject: posting or scheduling without the owner's go-ahead
- Reject: spending without an approved quote
- Reject: the same file on two pages
- Reject: pages that follow, like or comment on each other
- Reject: invented personas or fake fans
- Reject: more posts than the plan, which dilutes each one
- Measured: posts_per_day 1, reels_per_week 5, carousels_per_week 2, bench_main 10, bench_side_page 6, approval_gates 4, fill_weeks_ahead 2
- Made with: shared calendar, schedule sheet read by a publisher

### Source-clipping narrated film essay (`format-source-clipping-narrated-essay`)

A lightly narrated reel in a shooting-script look: credited film stills, dated source clippings on paper, drawn marks and diagrams, each cut landing on its word, closing on a silent credits card.

Structure: hook: a question the viewer already has, on screen only > facts told in light narration, one picture per beat > the maker's own words on a clipping > payoff that calls back to the first image > silent credits card naming people and sources

- Copy: The hook is two lines of poster type (first white, second in the highlight colour) while the voice starts straight on the facts.
- Copy: Show each source as a paper clipping with source and date in the head, exact words in the body and who said it in the foot; highlight the key phrase on its word.
- Copy: Cut each scene a tenth of a second before its word; every cut lands 3 percent large and settles over 0.35 seconds.
- Copy: Captions come from the script: one to three words, 62 px bold sans, centred at y 1408, held 2.2 seconds at most.
- Copy: Keep all text out of the app's interface zones on a 1080 by 1920 frame: top 250 px, bottom 320 px, and the right 160 px below y 960.
- Copy: Credit every still on screen in small typewriter type; box the whole still when the composition is the point, and dim it under a clipping.
- Copy: Use numbered chapters and a thin progress bar when the reel makes more than one point.
- Copy: Mix the bed at -31 LUFS under the voice and the whole reel at -14 LUFS; end with 3.6 to 3.8 seconds of credits after the voice.
- Reject: flash frames, whooshes and giant word slams under light narration
- Reject: a dramatic or machine-sounding voice
- Reject: clipped punchy lines read at a sped-up pace
- Reject: a music bed tagged humorous
- Reject: text under the app's interface
- Reject: running past 60 seconds
- Reject: a reel that only lists facts with no payoff
- Reject: setting critic against critic or taking sides
- Reject: moving film clips, songs or posters as decoration
- Reject: facts from open wikis or trivia lists
- Measured: words [120, 145], words_per_second [2.6, 2.9], caption_words [1, 3], caption_px 62, caption_hold_max_s 2.2, cut_lead_s 0.1, settle_pct 3, settle_s 0.35, bed_lufs -31, loudness_lufs -14, credits_tail_s [3.6, 3.8], held_stops_max 2, clipping_read_s_per_4_words 1, clipping_max_words 18
- Made with: HTML frame engine, credited stills from rights holders' own uploads, single-take text-to-speech with word alignment, openly licensed music bed

### One craft choice film essay (`format-craft-choice-film-essay`)

One named maker's single strange choice is shown on the film's own frames, explained in the maker's own words on a clipping, traced through the film and paid off at the end.

Structure: hook: a question about the frame > the choice, shown plainly > who and why, in the maker's words > it comes back elsewhere in the film > payoff: the last use and what it means > credits card

- Copy: Hook for about 3.6 seconds on a hero still with the question on screen only.
- Copy: Show the choice on the full frame boxed across the screen, with tags popping on the words and a dashed divider drawn on the frame.
- Copy: Give the reason as a clipping of the maker's words over a dimmed still, with a mark on the key phrase.
- Copy: Show the choice returning with zooms on parts of a still and matching tags; use numbered chapters when there are two or more places in the film.
- Copy: Match the film's own colour code in tags and on the credits card.
- Copy: Write the ending as the choice, then what it does to the story.
- Copy: For sound or music choices use a clipping and a diagram, never the film's audio.
- Copy: Close on a credits card of about 3.3 seconds naming the craftspeople and sources.
- Reject: claiming how something was physically built when nobody on record says so
- Reject: intent stated as fact without the maker's words
- Reject: an ending that just stops
- Reject: a choice only described and never shown
- Reject: dramatic voice with flashes and slams
- Measured: words [110, 140], hook_s 3.6, credits_card_s 3.3, companion_carousel_slides 8
- Made with: HTML frame engine, credited stills from rights holders' own uploads, single-take text-to-speech with word alignment

### Story device diagram essay (`format-device-diagram-film-essay`)

A named storytelling device from popular cinema is defined in one sentence, drawn as a moving film-length strip, proven in a maker's words and tested on one film.

Structure: hook: the question everyone knows, on screen only > what the film did > define the device > who moved or planned it, in their words > why the device works > the turn in the device's own story > payoff that calls back to the hook > credits card

- Copy: Make the diagram the hero: a strip running x 90 to 990 stands for the whole film, with its midpoint at 540; stills only set the scene.
- Copy: Move the diagram on the words that describe the move: a marker slides, bars part around a gap, bars merge.
- Copy: Keep the strip at y 820, or y 520 when a clipping sits under it; bar labels go below, marker labels above.
- Copy: Define the device in one plain sentence before using it, then show a maker explaining it on a dated clipping.
- Copy: Use numbered chapters for the ending, the term and the turn.
- Copy: When accounts disagree, say only what they agree on and attribute the disputed detail by name.
- Copy: Allow one short silent hold (0.8 seconds) to let a finished diagram land before the payoff line.
- Reject: mocking the film, its star or its fans
- Reject: star comparisons or rankings
- Reject: showing a sequel's plot in a piece about the first part
- Reject: a device the industry does not itself name
- Reject: showing the clip instead of drawing the beats
- Measured: words [120, 146], strip_x [90, 990], strip_mid_x 540, hold_s 0.8
- Made with: HTML frame engine, animated strip diagrams, credited stills from official uploads, single-take text-to-speech with word alignment

### Second life of a film essay (`format-second-life-film-essay`)

A film's afterlife is told through what changed in the film or how it was shown (a re-cut, a restoration, a re-release), with the first verdict shown only as a dated receipt.

Structure: hook: the strange true thing about its second life > the first verdict as a short dated receipt > what changed > the dated turn and who documented it > the catch: what the legend gets wrong > close with a bar filling its second half

- Copy: Show the first verdict as a clipping on a dimmed still, short and dated.
- Copy: Draw runtimes as bars, original against new cut, with a dashed gap for what was removed.
- Copy: Read a film's own end text as stacked rows sliding in, the last one lit.
- Copy: Mark the turn with a giant year and a clipping.
- Copy: Use a rubber stamp for the catch only when a source supports the word, with the publication and year under it.
- Copy: Close on two giant lines over a timeline bar whose second half fills.
- Reject: setting one critic against another
- Reject: saying a publication changed its mind
- Reject: calling something a flop without a source from the time
- Reject: one-sided box office comparisons
- Reject: a turn that is about who was right rather than about the film
- Reject: running long (174 words went past 60 seconds)
- Measured: companion_carousel_slides [8, 10]
- Made with: HTML frame engine, credited stills, single-take text-to-speech with word alignment

### Follow the money bar essay (`format-money-bars-film-essay`)

A number that does not add up is drawn as bars that grow and redraw as the voice explains who reported it, which kind of figure it is and who actually got paid.

Structure: hook: a number that does not add up, on screen only > the first number, who reported it and which kind > the catch: the other count > why: the mechanism in one sentence > the answer: who got paid > credits card naming every source

- Copy: Draw one bar per row growing from x 90 (zero) toward x 990 (the largest figure) on the word that names it.
- Copy: Keep bar rows 160 px apart and any bar low in the frame clear of the app's button column.
- Copy: Name on screen who reported each figure and say whether it is gross, net or share, with currency and year; define each term once.
- Copy: When sources disagree, show the range as bars side by side with a bracket for the difference.
- Copy: Say your own arithmetic is yours.
- Copy: Use a blank card when nobody has published a figure.
- Copy: Redraw the bars at the catch and back the change with a clipping of the source's exact words.
- Reject: picking the prettier number
- Reject: unattributed figures
- Reject: a maker's stated budget presented as fact
- Reject: gossip about a person's worth or a feud
- Reject: verdict stamps without a dated source
- Measured: bar_scale_x [90, 990], bar_row_gap_px 160
- Made with: HTML frame engine, animated bar diagrams, single-take text-to-speech with word alignment

### Myth tested with verdict stamp (`format-myth-verdict-stamp-reel`)

One claim everyone repeats is quoted exactly, traced to its earliest source, tested against the record and stamped true, false or no source, followed by what is true instead.

Structure: hook: the claim in five words, as a question > where it comes from: the earliest source > the evidence: makers' words or the record > the verdict stamp > what is true instead > credits card with an invitation to send a better source

- Copy: Re-type a dated example of the claim as a clipping; never screenshot a person's post.
- Copy: Show the earliest traceable source on a clipping over a dimmed still and say how far back the trail goes.
- Copy: Land the verdict as a rubber stamp (about 120 px, centred near x 540, y 760) that thuds and jolts the frame, with the deciding source and year under it.
- Copy: Use three verdicts: true needs two independent sources with one primary, false needs a primary source that contradicts, no source means the trail ends without one.
- Copy: Follow the stamp with a chapter on what is true, sourced like any other fact.
- Copy: Use stacked rows for counts.
- Reject: stamping false when the truth is no source
- Reject: accusing a person of lying or copying
- Reject: myths about private lives or disputes
- Reject: a verdict stamp that stays on screen into the next scene
- Measured: hook_words 5, stamp_px 120, verdicts 3, carousel_claims 3
- Made with: HTML frame engine, single-take text-to-speech with word alignment

### Calm field note on a ritual (`format-audience-ritual-field-note`)

A curious, respectful narrator describes one practice of audiences or venues, proves it with a dated report and ends on its strange consequence and a share prompt.

Structure: hook: the strange true thing, as a question > the ritual or practice > who does it > the receipt: a dated report or the venue's own words > the strange consequence > share prompt on a credits card

- Copy: Open on two lines of giant type or a hero still with the question.
- Copy: Draw the practice as a diagram, for example the film as a bar with a tick where the interval falls and a marker moving to the cut point.
- Copy: Use object plates in place of people: a ticket, a packet, a frame with no face.
- Copy: Show the receipt as a clipping with the manager's or the report's own words.
- Copy: Use a stamp only if the trade has its own word for the consequence.
- Copy: End on a credits card with the sources and a send-this-to line.
- Reject: mocking fans
- Reject: crowd footage or photos of identifiable people
- Reject: a ritual without a dated report
- Reject: politics or one star's fan war
- Made with: HTML frame engine, drawn diagrams and object plates, single-take text-to-speech with word alignment

### Bookended culture fact explainer (`format-bookended-culture-explainer`)

A calm 40 to 50 second narrated fact story that opens and closes on the same reusable branded clip, with a new picture every beat: real photos, archive pages read word by word, diagrams and cards.

Structure: intro: first-person hold on the product, then a warp zoom into its logo > hook: the strangest true thing, said flat > the thing everyone knows > its origin > how the world took it up > the twist or the myth undone > share prompt > logo outro

- Copy: Make the intro and outro once and reuse them: a 0.1 second hold, an exponential zoom with radial streaks into the mark, illustrations playing on that black, and a coded glitch into the logo held about half a second at the end.
- Copy: Give every scene a named device (title, stack, year roll, slider, wipe, bracket, full-bleed photo) and a new picture every beat; no picture in more than two scenes and at least 10 distinct pictures in 45 seconds.
- Copy: Voice from frame 1 at about 3.1 to 3.3 words a second; captions of 1 to 3 words changing about every 0.4 seconds; at most 6 words on screen outside a table.
- Copy: Read a real archive page along with the voice: wide on the paragraph, push to the heading, then snap in 0.4 seconds to about 1.75 times on each key word, which lights as it is said.
- Copy: Change one held subject's state with a vertical line wipe in 0.5 seconds instead of cutting away; every board settles from 3.5 percent larger on its cut.
- Copy: Move archive art by its own pixels with a depth map rather than a video model that redraws it.
- Copy: Keep tall photos whole on top and put the text in a dark band beneath, clear of the app's caption area.
- Copy: Mix a soft bed at about -30 LUFS under a voice at -16; the reel ends 1.2 seconds after the voice.
- Reject: the same product shots again and again
- Reject: text laid over existing phone video
- Reject: one slow pan with a single highlight on a document
- Reject: sound effects under narration
- Reject: folklore printed as fact
- Reject: a product pitch closing a story it is not part of
- Reject: wit aimed at a person's looks, money or class
- Reject: all-lowercase captions
- Reject: generated people
- Reject: digits sent to the voice instead of spoken words
- Measured: words [110, 150], words_per_second [3.1, 3.3], caption_words [1, 3], caption_change_s 0.4, max_words_on_screen 6, hero_hold_s [3, 8], hard_cut_interval_s 2.5, distinct_pictures_per_45_s 10, max_scenes_per_picture 2, settle_pct 3.5, wipe_s 0.5, scan_zoom 1.75, scan_snap_s 0.4, voice_tempo 1.1, max_gap_s 0.22, bed_lufs -30, voice_lufs -16, loudness_lufs -14, end_after_voice_s 1.2
- Made with: HTML frame engine, real product photos, public-domain archive with credits, AI scene plates without people, text-to-speech with word alignment

### Technical drawing sheet walkthrough (`format-blueprint-sheet-reel`)

The whole video is one large technical drawing sheet: a camera pans, cuts and zooms between plan, elevation, section and exploded figures as they draw in on each spoken line.

Structure: tight on one figure with a slow push > pull back as the name is written > elevation in context > section: what is inside > exploded view and parts list > stamp > pull back to the full sheet

- Copy: Draw everything on one paper sheet with a border, header, title block, notes and a parts list.
- Copy: Hang every scene off a spoken line; each drawing layer is a progress value that draws in as the line is said.
- Copy: Move the camera with eased keys; two keys at the same time make a cut.
- Copy: Show one note box per spoken line, placed clear of the header.
- Copy: Land a rubber stamp near the end with a short decaying camera shake.
- Copy: Finish by pulling back to show the whole sheet.
- Measured: stamp_at_s 40.95, spoken_lines 8
- Made with: HTML canvas drawing engine with a paper shader

### Studio glide with kinetic type (`format-glide-studio-kinetic-type`)

One 3D subject sits on a studio sweep while a single real camera orbits it and serif type and cards float in depth, wired to points on the subject.

Structure: hook orbit > one orbit position per point > cards drop in wired to the subject > close

- Copy: Keep one studio stage and one real camera for the whole piece.
- Copy: Orbit to the part each point is about: a front three-quarter, the rear, from above.
- Copy: Float kinetic serif type so it parallaxes against the subject.
- Copy: Drop cards in with a soft shadow and wire them to 3D anchor points on the subject.
- Copy: Add motion blur on fast moves and a slow drift under every hold.
- Copy: Use satin, low-glare paint with a contact shadow and a pool of light on the floor.
- Copy: Word claims as usually or often when a sign can have more than one cause.
- Reject: a flat drawn side-on subject
- Reject: stiff element motion with no depth
- Reject: high-gloss paint whose glare burns out
- Reject: a flat look with no contact shadow
- Measured: loudness_lufs -14.1
- Made with: 3D suite render for the world layer, Python image compositor for type and cards, licensed 3D model with credit, text-to-speech with word alignment

### Top-down invisible flow explainer (`format-top-down-flow-explainer`)

A studio 3D model is seen from above with its roof ghosted while an invisible flow (air, gas, heat) is drawn moving through it under a short voice-over.

Structure: hook: the everyday question > why it happens, with numbers > how to fix it

- Copy: Render the model from above and record each frame's camera so drawings can be placed in the model's own space.
- Copy: Draw the invisible thing over the frames: the gas, the flow lines, a ghost roof, small chips for numbers.
- Copy: Keep captions as short lines with digits on screen.
- Copy: Sit the music 20 dB under the voice by measured level and add light foley.
- Copy: End on the practical fix.
- Measured: caption_lines 11, music_db_under_voice 20, loudness_lufs -14
- Made with: 3D suite render, HTML canvas overlay drawn in model space, licensed 3D model with credit, text-to-speech

### 3D set-piece fact story (`format-3d-set-piece-fact-reel`)

A surprising true story is told as a chain of small premium 3D sets, one per spoken line, built from simple objects, gauges and counters whose changes land on the words.

Structure: hook: macro of the object the text names > the survey or number > who made it and from what > the components, one per word > the reveal > the ending fact as a counter rolling back

- Copy: Let the voice set the clock: place each line with gaps of 0.7 to 0.9 seconds and build one set per line.
- Copy: Build sets from primitives that render as premium, avoiding hard hero models.
- Copy: Open on a macro of the exact thing the hook text names, then pull out.
- Copy: Show numbers as physical instruments: a gauge needle sweeping, a lamp changing colour on one of five, a drum board rolling digits.
- Copy: Fill or reveal one object per spoken word in a list.
- Copy: End with a counter rolling to its final value while the light dies from the edges, holding 1.8 seconds after the last word.
- Copy: Keep bloom for real light sources only and grain low so glass and chrome do not glitter.
- Reject: glittery post effects that read as cheap
- Reject: a slow drift that reads as a freeze
- Reject: a brightness strobe between sets
- Reject: a line that claims more than the source says
- Measured: spoken_lines 13, line_gap_s [0.7, 0.9], tail_s 1.8, loudness_lufs -14.1
- Made with: three.js, text-to-speech with line-by-line placement, music bed under the voice

### Point-cloud scan explainer (`format-point-cloud-scan-explainer`)

A scene made of dots is swept by a scan line, bursts apart and reforms as a colour-by-distance point cloud, with pinned pill labels and a running counter explaining how a sensor sees.

Structure: cover: the scene as a dense dot photo with a scan line crossing > burst: the photo flies apart > reveal: the scan spreads from the sensor > one measurement shown as a beam > counter payoff > zoom out to range > the rival approach > settle on the subject as a cloud of dots

- Copy: Simulate the scan rather than drawing it, so scan rings and lines appear on ground and walls.
- Copy: Colour dots by distance on one ramp, nearest brightest, with no off-palette hues.
- Copy: Start the scan line crossing from frame 0, with the hook caption already set.
- Copy: Pin labels as dark pills with a thin line down to a hollow ring on the 3D point, popping from 0.8 to 1.
- Copy: Show a measurement as dots along a beam that light on the spoken number, with a label counting in fixed-width digits.
- Copy: Give the payoff as a left-aligned block: a small title, a big number counting up and a short tail line.
- Copy: Settle the camera on the subject at the end and hold; the last word ends about 1.5 seconds before the end.
- Copy: Keep the bed 20 dB under the voice.
- Reject: re-jittering every dot every frame, which triples file size
- Reject: a camera that never stops at the end
- Reject: stacked dots burning to white
- Reject: claims about which approach is safer
- Measured: end_after_last_word_s 1.52, label_px 38, label_pop_scale [0.8, 1], bed_db_under_voice 20, loudness_lufs -14.1, max_brightness_step_levels 20
- Made with: three.js, headless browser frame capture, text-to-speech with word alignment

### One story through many looks (`format-multi-engine-product-film`)

A product origin story where each beat is told in a different visual engine (drawing sheet, source receipt, depth-moved archive photo, studio 3D, product orbit) with one voice and a scored bed.

Structure: hook: a spoken count over the motif > the history, proven with a receipt > the archive photo > today's numbers > the product, come apart and held > close

- Copy: Use a drawing sheet as home base and cut out to the other looks from it.
- Copy: Prove the history with a screenshot of the real source page, one line highlighted.
- Copy: Move an archive photo by its own pixels with a depth map.
- Copy: Reuse a short range of frames from an existing studio 3D piece rather than rendering new ones.
- Copy: Keep two clocks: a layout timeline that every cue is written on and a tighter cut timeline, mapped line by line so word cues stay exact.
- Copy: Stretch a key reveal with a hold (1 second was added to the come-apart) and split the voice in silence to match.
- Copy: Hedge history as one of the first and list credits for every source in the caption.
- Reject: claims the sources disagree on, without the owner's decision
- Reject: prices, presenter faces or meme inserts
- Measured: voice_speedup_pct 7, score_bpm 102, hold_added_s 1, loudness_lufs -13.9
- Made with: HTML canvas drawing engine, receipt screenshot builder, depth-map photo mover, 3D suite renders, scored music and foley

### Silent two-line type edit (`format-silent-type-quiet-edit`)

A silent 14.5 second greyscale piece: one line of type fills in like an install bar, flips to a second line as the ground turns dark, then a real product macro and the mark.

Structure: line one fills in > hold with a slow push > turn: ground flips light to dark > line two opens > hold > real product macro > mark > end hold

- Copy: Frame 0 shows line one as empty slots so the hook reads at once; the slots fill in reading order over 1.5 seconds.
- Copy: Build the letters from thin horizontal bars that turn edge-on to change lines, top row first.
- Copy: Hold each line with a slow push of 1.2 percent a second.
- Copy: Run brightness from light to dark once.
- Copy: Give 4 seconds to a real macro of the product with hard side light and deep shadow.
- Copy: Open the mark row by row and hold to the end.
- Copy: Greys only, no sound.
- Reject: dots or perforations standing in for the bars
- Reject: brightness swings between frames
- Measured: line_one_fill_s 1.5, push_pct_per_s 1.2, product_macro_s 4, max_brightness_step_levels 20
- Made with: Python frame renderer, real product macro footage

### Known-object story reel (`format-beloved-object-story-reel`)

A 60 to 80 second narrated story about something the viewer already uses or remembers, cut fast from screen captures, receipts, archive, plates and concept cards with word-timed captions.

Structure: hook 0 to 4 s: the known object plus a claim > spec 4 to 11 s > story 11 to 37 s > twist 37 to 58 s > fate 58 to 66 s > close 66 to 70 s on a comment prompt

- Copy: Put the known object on frame 1 with the first word at 0.00 seconds and the first cut by 1.5 seconds.
- Copy: Cut at 22 to 25 cuts a minute with no shot over 7 seconds; about 30 scenes for 70 seconds.
- Copy: Captions in bold sans, 72 px, 1 to 2 words, centred at 0.625 of frame height; stress words in an upright serif at twice the size on their own line at 0.675.
- Copy: Give every scene a route: own screen capture, concept card, receipt of a real page, real product photo, licensed archive or AI plate.
- Copy: Land every overlay on or just after its word (plus 0.2 seconds); cards hold 4 to 8 seconds.
- Copy: Move stills with a sub-pixel zoom-in of about 1.5 percent a second.
- Copy: Master at -15 to -16 LUFS with the bed 15 to 18 dB under the voice and no hits on cuts.
- Copy: End on the comment prompt with no pitch; any closing moral is 20 words or fewer.
- Reject: product-only reels with no story and no person
- Reject: a long pitch at the end
- Reject: sales lines before there is anything to buy
- Reject: another creator's clips presented as your own footage
- Reject: computer renders standing in for the real product
- Reject: landscape video in a vertical feed
- Reject: leading with a buzzword
- Reject: generated real people or logos
- Reject: loud masters that clip
- Measured: max_length_s 93, cuts_per_minute [22, 25], max_shot_s 7, first_cut_by_s 1.5, hook_s [0, 4], scenes_per_70_s 30, caption_px 72, caption_words [1, 2], caption_y_frac 0.625, stress_y_frac 0.675, overlay_lag_s 0.2, card_hold_s [4, 8], still_zoom_pct_per_s 1.5, loudness_lufs [-16, -15], true_peak_dbtp -1, bed_db_under_voice [15, 18], closing_moral_max_words 20
- Made with: Python image compositor, own screen captures, receipt screenshots, licensed archive, AI object plates, text-to-speech with word alignment

### Founder at the bench build log (`format-founder-build-log`)

The founder talks on camera at a workbench with real prototypes, cut with top-down inserts of parts on plywood that carry a small rotated version label.

Structure: bench shot: the founder states the problem > top-down inserts of each version > what changed and why > end with no logo

- Copy: Shoot bench shots at eye level with real prototypes in hand.
- Copy: Shoot inserts top-down on plywood and add a rotated black version pill at the left edge; no pill on bench shots.
- Copy: Captions in a geometric sans, about 75 px, at 0.662 of frame height.
- Copy: Master quieter than narrated reels, at -18 LUFS.
- Copy: Facts only the team knows are marked as blanks to fill, and a script with any blank stays blocked.
- Reject: computer renders in place of real prototypes
- Reject: an avatar bubble in place of the person
- Reject: a logo end card
- Reject: sales lines
- Measured: caption_px 75, caption_y_frac 0.662, loudness_lufs -18
- Made with: real filmed footage, Python image compositor for captions and pills

### One question one test proof (`format-single-test-proof-reel`)

A 25 to 45 second reel that asks one question about the product and answers it with a single unedited test, captioned in a black pill.

Structure: the question > one unedited test > the result

- Copy: Ask one question only and state it at the start.
- Copy: Show one test in a single unedited take.
- Copy: Carry captions in a black pill at about 0.713 of frame height.
- Copy: Use only real product footage.
- Reject: edited or staged tests
- Reject: borrowed footage presented as your own
- Reject: more than one question
- Measured: caption_y_frac 0.713
- Made with: real filmed footage, Python image compositor for captions

### Real clip then 3D comparison (`format-quote-clip-then-3d-comparison`)

A short credited clip of a public figure's own words sets the hook, then two rendered 3D subjects are compared through a few lenses and the viewer is asked to pick, with no winner named.

Structure: the person's own clip > two subjects in 3D > four comparison lenses > close on a pick-one question

- Copy: Open on the real clip, about 6 seconds or less, with an on-screen credit.
- Copy: Quote the person exactly; if they got a fact wrong, state what is true without mocking.
- Copy: Show both subjects as 3D renders with no logos or badges.
- Copy: Walk through four lenses (product, price, people, place) and name no winner.
- Copy: End on a question asking which one the viewer would pick.
- Reject: generated people
- Reject: using a clip without rights approval and a credit
- Reject: taking a side between two real people or companies
- Reject: reusing the previous reel's look
- Measured: real_clip_max_s 6, lenses 4, build_days [2, 3]
- Made with: custom C++ 3D renderer, a short licensed or approved real clip

## Capabilities (tools, templates, libraries, skills, open slots)

| Id | Name | What it does | Run, path or link | Licence | Gates |
|---|---|---|---|---|---|
| `tool-shoot` | shoot.mjs | Captures any film page frame by frame, or a list of stills | `DUR=<s> node tools/shoot.mjs <page.html> <out_dir> [opaque/alpha] [t1,t2]` |  |  |
| `tool-render` | render.sh | Captures all frames across three browsers and encodes the film with its sound | `tools/render.sh <page.html> <seconds> <mix.wav> <out.mp4>` |  |  |
| `tool-mix` | mix.py | Places per-line voice files with gaps, ducks a music bed under them, masters to -14 LUFS, writes timings | `python3 tools/mix.py <lines_dir> <out_dir> --bed <music> --gaps a,b,c` |  |  |
| `tool-words` | words.py | Turns a word-timed transcript into a first draft of the caption list | `python3 tools/words.py <whisper.json>` |  |  |
| `tool-check` | check.py | Measures a film against the specs and writes a contact sheet | `python3 tools/check.py <film.mp4>` |  |  |
| `tool-grab` | grab.mjs | Saves transparent sprites from a sprite page | `node tools/grab.mjs <sprites.html> <out_dir>` |  |  |
| `tool-voice-scratch` | voice_say.py (scratch voice) | Free offline timing voice on macOS; shows the one-file-per-line contract; never ship it | `python3 tools/voice_say.py <script.txt> <lines_dir>` |  |  |
| `tool-teardown` | teardown.py | Measures reference videos: cuts, shot lengths, loudness, pitch, transcript, contact sheets | `python3 .claude/skills/reel-teardown/scripts/teardown.py <videos_dir> <out_dir>` |  | download |
| `slot-voice` | Any voice tool | A hosted or local text-to-speech tool, or a recorded person; must write one audio file per script line | `films/<name>/audio/lines/01.wav, 02.wav, ...` |  | paid |
| `slot-transcribe` | Any word-timing transcriber | Whisper or similar with word timestamps, run on vo.wav | `{"segments":[{"words":[{"word","start","end"}]}]}` |  |  |
| `slot-music` | Any music source | A licensed, generated or commissioned instrumental bed; record its licence | `` |  | paid, licence |
| `slot-image` | Any image tool | An image generator, icon set or 3D app for sprites; must give a square transparent PNG of one object | `library/sprites/<name>.png, 640 x 640, transparent` |  | paid, licence |
| `tpl-starter-3d` | Starter 3D reel | A working film to copy: stage, stations with counted stacks and scoreboards, moving camera, full edit layer driven by beats.js | `templates/starter-3d` |  |  |
| `tpl-chart` | Chart beat | An 8 s moving-axis chart page | `templates/chart/index.html` |  |  |
| `tpl-sprite-maker` | Sprite maker | Three.js page that renders the pop-up objects with one shared studio light | `templates/sprite-maker/sprites.html` |  |  |
| `lib-sprites` | Sprite library | Ten ready pop-up objects: bars, bell, cal, city, coins, down, pin, shop, tag, up | `library/sprites` |  |  |
| `lib-three` | Three.js r182 (vendored) | The 3D engine and its add-ons, loaded by import map with no build step | `vendor` | MIT; keep vendor/LICENSE with it | licence |
| `ex-cultfit-ipo` | Example: Cult.fit IPO reel | A finished 36.9 s film made with this kit: gym-floor world, poster title, captions, pop-ups, voice and bed | `examples/cultfit-ipo` |  |  |
| `skill-reel-director` | reel-director | Runs the whole path and calls the other skills | `.claude/skills/reel-director/SKILL.md` |  |  |
| `skill-reel-brief-script` | reel-brief-script | Brief, facts, hook and a script a voice tool says correctly | `.claude/skills/reel-brief-script/SKILL.md` |  |  |
| `skill-reel-voice` | reel-voice | Auditions, per-line generation with any tool, word timings | `.claude/skills/reel-voice/SKILL.md` |  |  |
| `skill-reel-sound` | reel-sound | Mix, bed, loudness | `.claude/skills/reel-sound/SKILL.md` |  |  |
| `skill-reel-3d-scene` | reel-3d-scene | The Three.js world and its timing contract | `.claude/skills/reel-3d-scene/SKILL.md` |  |  |
| `skill-reel-edit-overlay` | reel-edit-overlay | Title card, captions, pop-ups, end card | `.claude/skills/reel-edit-overlay/SKILL.md` |  |  |
| `skill-reel-sprites` | reel-sprites | Making or sourcing pop-up objects | `.claude/skills/reel-sprites/SKILL.md` |  |  |
| `skill-reel-chart` | reel-chart | The moving-axis chart beat | `.claude/skills/reel-chart/SKILL.md` |  |  |
| `skill-reel-render-qa` | reel-render-qa | Stills, render, checks and the hand-over report | `.claude/skills/reel-render-qa/SKILL.md` |  |  |
| `skill-reel-teardown` | reel-teardown | Studying a reference and writing its grammar | `.claude/skills/reel-teardown/SKILL.md` |  |  |
| `skill-reel-index` | reel-index | Using and maintaining this index | `.claude/skills/reel-index/SKILL.md` |  |  |
| `tpl-line-stage` | Line stage starter | A working film page for both layouts: scenes, icons, charts, captions and an optional speaker clip, drawn from beats.js | `DUR=<s> node tools/shoot.mjs films/<name>/index.html stills opaque <t1,t2,...>` |  |  |
| `lib-line-icons` | Line icons | 49 thin line icons on a 100 x 100 grid that draw themselves in | `templates/line-stage/icons.js` |  |  |
| `lib-fonts` | Fonts | Instrument Serif Italic and Montserrat SemiBold for the line stage | `vendor/fonts` |  | licence |
| `slot-speaker` | Speaker footage (any source) | The person on camera: a recording they made, or their own avatar made with their consent | `films/<name>/speaker.webm: 9:16, VP9, plain dark background, same length as the film, lips matching vo.wav` |  |  |
| `skill-reel-line-stage` | reel-line-stage | Build a narration-led film on the line stage, with the speaker below it or popping in | `.claude/skills/reel-line-stage/SKILL.md` |  |  |
| `skill-code-to-video-cpp` | code-to-video-cpp | 630 C++ 3D looks with source; CPU renders at any size, no Blender | `python3 .claude/skills/code-to-video-cpp/scripts/styles.py find "<idea>"` | MIT (petergpt and contributors); LICENSE is beside it. Its review step names one model; any independent reviewer will do | licence |
| `skill-shader-art-coding` | shader-art-coding | GLSL shader art for WebGL2: search, examples, check, viewer | `.claude/skills/shader-art-coding/SKILL.md` | MIT (gokayfem); LICENSE and CREDITS.md are beside it | licence |
| `skill-find-broll` | find-broll | Sources b-roll per beat; the person picks the final clip | `.claude/skills/find-broll/SKILL.md` | MIT (Louise de Sadeleer); LICENSE is beside it | licence, download |
| `skill-anatomy` | Anatomy | Builds detailed, interactive isometric SVG figures that explain a technical idea as a real physical object. | `https://github.com/wheresryan22/anatomy.git` | MIT License | licence |
| `skill-antialgorithm` | antialgorithm | Stops the safe, average first pick when a creative choice is left open, using a rule and a seed script. | `github.com/mankidev/antialgorithm` | MIT License | licence |
| `skill-agent-reach` | agent-reach | Searches and reads web pages and social platforms by calling command-line tools such as curl with Jina, gh, yt-dlp, xreach and mcporter. | `https://github.com/Panniantong/Agent-Reach` | MIT License | licence, download |
| `engine-local-ai-video` | Local AI video (LTX on a Mac) | Renders a short AI video clip on a Mac from a real first-frame photo and a prompt, and extends landscape photos to portrait first frames. | `` | none found | licence, download, paid |
| `engine-blueprint` | Blueprint film | Draws a portrait technical blueprint sheet in a web page and renders it frame by frame in headless Chromium, with geometry cut from 3D meshes. | `` | none found for our files; MIT for the vendored draw.js and paper.js | licence |
| `engine-cabin3d` | Cabin 3D | Builds a generic five-seat car cabin as a white model in Blender, roof cut away, and exports airflow streamline paths for a film. | `` | none found | licence |
| `engine-carousel` | Carousel slides | Draws Instagram carousel slides in a clean type-led look from a small Python slide builder. | `` | none found | licence |
| `engine-motion-glide` | Glide motion explainer engine | Renders a motion explainer on one stage with a real pinhole camera, 2.5D sprites with depth and parallax, and an optional Blender 3D world drawn through the same camera. | `` | none found | licence |
| `engine-blender-hdr-product-render` | Blender HDR product render | Builds a studio scene around a 3D model from one script, renders an orbit in Cycles with no window open, and encodes an HDR10 file plus an SDR copy. | `` | none found | licence |
| `engine-blender-street-world` | Blender procedural street world | Builds a dressed night street scene (street, building, shop, awning, board, wires, lights, mist, camera) from one script plus downloaded CC0 assets, for a slow camera move through one world. | `` | none found | download, paid |
| `engine-blender-one-take-camera` | Blender one-take camera with engine hand-over | Walks a first-person camera through the street world in one continuous take, rendering outdoors in Eevee and the dark interior in Cycles, with a dissolve between them. | `` | none found | licence, download, paid |
| `engine-blender-narrated-story` | Blender narrated story with word-timed cuts | Makes a narrated story reel in the Blender street world: a voice take is timed word by word, each shot starts on its anchor words, and one-word captions are burned in. | `` | none found | licence, paid |
| `pointer-code-made-film-styles` | Lemo-Opuscar: 99 code-made film styles | A collection of 99 film styles, each a style prompt plus a demo film drawn entirely in code: a web page rendered frame by frame in headless Chromium and encoded with ffmpeg, with no video model. | `github.com/lemomo-ai/lemo-opuscar` | Code: MIT. Style docs: CC BY-NC, plus a permission to follow and adapt them for our own films. Demo films: CC BY 4.0. | licence |
| `pointer-scrapecreators-api` | ScrapeCreators API | Returns an Instagram account's reels with play counts and other numbers, used to find a reference account's outlier reels. | `https://api.scrapecreators.com/v1/instagram/user/reels?handle=<handle>` | unknown | licence, paid |
| `pointer-scrapecreators-skills` | ScrapeCreators social media research skills | Describes how to find outlier posts: baseline the account's median, flag posts at several times it, then explain why each one worked. | `github.com/ScrapeCreators/social-media-research-skills` | unknown | licence |
| `pointer-yt-dlp` | yt-dlp | Downloads public videos and reads their metadata from the command line. | `` | unknown | licence, download |
| `pointer-sloosh` | Sloosh (voice and image generation) | Makes voice-over takes in a chosen voice and studio image plates with an image model, through an app or its MCP voice tools. | `` | unknown | licence, paid |
| `pointer-faster-whisper` | faster-whisper | Transcribes a voice take into word times so captions and cuts can follow the words. | `` | unknown | licence |
| `pointer-ltx-video-model` | LTX-2.3 and LTX-2.5 video models | Image-to-video models that run locally on a Mac to make short clips from a first frame and a prompt. | `` | LTX-2 licence (Lightricks). Our notes say it is free under 10 million dollars revenue and claims no rights in outputs. | licence, download |

## Checks

| Id | Check | What it verifies | Run |
|---|---|---|---|
| `check-brief` | Four-line brief | Posts, watches, leaves knowing, must not say: sent and approved before any script |  |
| `check-facts` | Facts sheet | Every on-screen and spoken number appears in FACTS.md with a source and date |  |
| `check-voice-heard` | Voice heard | The person has listened to the chosen voice before the full render |  |
| `check-hook-frame` | Frame 0 | The first frame is a finished picture that states the claim with the sound off |  |
| `check-stills` | Stills sheet | One still per caption, pop-in, scoreboard and the end card, read for overlaps and wrong numbers | `DUR=<s> node tools/shoot.mjs <page> <dir> opaque t1,t2,...` |
| `check-specs` | Specs, loudness, freezes | Size, frame rate, -14 LUFS, peak, no frozen or black stretches, plus a one-frame-a-second sheet | `python3 tools/check.py <film.mp4>` |
| `check-transcript` | Transcript against script | The film's audio is transcribed and compared with the script; garbled names are flagged for a listen |  |
| `check-watched` | A person watches it | Nothing is called done until a person has watched and listened; the agent says plainly that it has not |  |

## Rules

### House rules (every film) (`rules-house`)

Must:
- Send the four-line brief (posts, watches, leaves knowing, must not say) and wait for a yes before any script
- Every number comes from a source read for this film and listed in FACTS.md
- The person hears the voice before a full render
- 1080 x 1920, 30 fps, -14 LUFS, true peak at or under -1 dBFS
- Sentence case, no hashtags, no em dashes
- Credit sources on the end card with month and year; label your own calculations
- Frame 0 is a finished hook; no frozen picture over 1 s except the end card
- Brightness runs one way through a run of shots, never alternating
- Check stills before a full render; long renders run with sleep held off
- Hand over with the line: checked by stills, a loudness reading, a freeze check and a transcript; not watched or listened to

Never:
- Spend, download, post or schedule without a go-ahead for that action
- Name or show a reference creator in anything shared; copy the grammar, never the content
- Generate people, logos, badges or real documents
- Clone or imitate a real person's voice without written permission
- Use another company's client names, numbers or testimonials as your own proof
- Ship third-party code or docs whose licence does not allow it
- Overwrite a draft someone has already seen

### Brand story rules (explainers, service-provider films, launch films) (`rules-brand-story`)

Must:
- Answer 'what is in it for the brand?' in the brief; name the one result the brand gets and make the last beat ask for it
- Hook on a big, plain fact the viewer already lives in (model: '100 million people use ChatGPT every day'); check the number against a live source first
- Build on the StoryBrand frame (Donald Miller, Building a StoryBrand): the customer is the hero with a problem, the brand is the guide with a plan, then a call to action, what failure costs, what success looks like
- Use emotion: name the feeling the film starts on and the one it ends on, and let the picture carry it

Never:
- Open on the brand's name, its services or a feature list
- Make the brand the hero of the story

### Edit taste (learned from review notes) (`rules-edit-taste`)

Must:
- Captions sit on a dark rounded backing and never cover the subject, a logo or a scoreboard
- During the hook the caption sits low, under the title
- The title card is poster type: condensed black capitals with the key word on a tilted colour block
- The voice runs at natural speed; numbers get a hold after them
- Audition voices and let the person pick by ear

Never:
- Numbered chrome numerals (1, 2, 3) over each point
- A white rounded pill as the title card
- Speeding the voice up to hit a length
- A stock announcer or stereotyped regional voice

## Method

**Build order.** The order that avoids rework: the voice sets the clock, so it comes before the picture

1. Recipe and rules from the index
2. Four-line brief, wait for yes
3. Facts with sources, then the script
4. Voice auditions, the person picks, generate one file per line
5. Mix: place lines, bed, master; read timings
6. Scene timed to the lines
7. Edit layer: title, captions, pop-ups, end card
8. Stills, fix, full render, measure
9. Hand over with what was and was not checked
10. Log the verdict and turn notes into rules

## Gates

- **paid:** Costs money or credits: state the cost and get a yes for each call
- **download:** Fetches third-party media or software: needs a go-ahead each time
- **licence:** Third-party licence: keep its notice, follow its terms
- **posts:** Publishes outward: only on an explicit yes
- **never:** Do not use
