---
name: reel-brief-script
description: Write the brief and the spoken script for a short vertical reel. Use before any reel is built, when someone gives a topic, a company, a filing, a product or a service and wants a script, a hook or a voice-over. Covers the four-line brief, checking facts, the brand story rules, and how to write lines a voice tool will say correctly.
---

# Brief and script

## 1. The four-line brief (send it, then wait)

Before any script, send exactly four lines and wait for a yes.

1. **Posts:** which page or account this goes on.
2. **Watches:** who the viewer is.
3. **Leaves knowing:** the one thing they know when it ends.
4. **Must not say:** claims, names or tones to avoid.

For an explainer, a service-provider film or a launch film, add a fifth: **What the brand gets:** the one result the brand wants from this film. The last beat asks for it.

## 2. Facts first

List every number and claim the film will use, each with its source and date. Read the source yourself; do not carry a number from memory or from a summary. Keep the list in `films/<name>/FACTS.md`. Anything you derived (a ratio, a percentage) is marked as your calculation and says so on screen. If two sources disagree, say so and ask.

A number that is not in FACTS.md does not go in the script, on a scoreboard or in a caption.

## 3. The shape

A 30 second reel holds a hook and four to six beats. One beat is one spoken line and one picture.

- **Hook (first 3 to 6 seconds).** A big, plain fact the viewer already lives in, or a tension between two facts ("lost ₹252 crore last year, and just got cleared to go public"). Not the brand's name, not "did you know", not a question the viewer has no reason to care about.
- **Beats.** One number each. Lead with the thing, then the number, then what it means: "Revenue hit seventeen hundred and twenty-one crore. Up forty-two percent in a year."
- **Last beat.** What is still unknown, what happens next, or the ask.

### Brand story rules (explainers, service-provider films, launch films)

1. Answer "what is in it for the brand?" in the brief, and make the last beat ask for it.
2. The hook must land: a big fact the viewer already lives in. Check the number against a live source.
3. Build on the StoryBrand frame (Donald Miller, *Building a StoryBrand*): the customer is the hero with a problem; the brand is the guide with a plan; then a clear call to action, what failure costs, and what success looks like.
4. Use emotion: name the feeling the film starts on and the feeling it ends on, and let the picture carry it.

Never open on the brand's name or a feature list. Never make the brand the hero.

## 4. Write for the ear and for the voice tool

- One line per beat, one row per line in `script.txt`. Each row becomes one audio file, so a single line can be redone without touching the rest.
- **Spell numbers as words**, the way a person would say them: "two hundred and fifty-two crore", "seventeen hundred and twenty-one", "two fifty-two" for a repeat. Voice tools read digits and symbols unpredictably.
- Short sentences. A question and its answer ("Losses? Down to two fifty-two crore.") gives the edit a natural cut point.
- Write names the way they sound if the tool trips on them ("Cult fit" for Cult.fit), and check the result by ear.
- Pace: about 150 to 170 words a minute at natural speed. Count the words. 30 seconds is 75 to 85 words. Do not plan to speed the voice up to fit; cut words instead.
- Every line names something the picture can show: an object, a count, a place.

## 5. What to hand over

`script.txt`, `FACTS.md`, and the on-screen source line for the end card ("Sources: ..., month year"). Sentence case everywhere. No hashtags. No em dashes.
