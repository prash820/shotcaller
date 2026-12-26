---
name: reel-voice
description: Choose and generate the voice-over for a reel with any text-to-speech tool or a human recording, then get exact timings from it. Use when a script is approved and needs a voice, when someone says the voice sounds wrong, robotic or stereotyped, or when lines need re-recording.
---

# Voice

This kit does not depend on any voice service. Use whichever the person has: a hosted text-to-speech API, a local model, or a person with a microphone. The only contract is the output.

## The contract

One audio file per script line, named in order, in `films/<name>/audio/lines/`:

```
01.wav  02.wav  03.wav ...      (wav, mp3, m4a, flac, ogg or aiff)
```

Everything downstream (`tools/mix.py`, the transcript, the timings) reads only this folder. To plug in a tool, write a small script that reads `script.txt` and writes these files. `tools/voice_say.py` is a free, offline example of that shape using the macOS `say` command; use it for timing drafts only, never in a film.

## Steps

1. **Ask what they have.** Which voice tool, and whether it costs money. If it does, show the cost for the whole script before generating and wait for a yes. Ask again for re-records.
2. **Audition.** Generate the hook line only, in three to five different voices. Send the files. The person picks by ear; do not pick for them and do not render a film on a voice they have not heard.
3. **Generate the lines**, one call per line, with the same voice and settings. Keep the raw files.
4. **Check each line** by transcribing it (step below) and comparing with the script. A transcript catches a wrong word or a missing number. It does not tell you whether a name sounds right: flag any name the transcript garbles and ask the person to listen.
5. **Place them** with `reel-sound`. That writes `audio/timings.json`.

## Choosing a voice

- Avoid the default "announcer" or the stock regional voice the tool suggests first. Those read as stereotyped. One film here was sent back for exactly that.
- A calm, natural narrator at normal speed beats an energetic one sped up.
- Match the audience, not a caricature of it.
- Never clone or imitate a real person's voice without their written permission. Never use a voice built from a broadcaster or celebrity.

## Pace

- Keep natural speed. Speeding a voice to 1.15x to hit a length got the note "this is so fast". Cut words instead.
- Give numbers room: the gap after a line with a big number should be 0.7 to 0.9 seconds; other gaps 0.45 to 0.6.
- A 30 second script usually lands at 33 to 37 seconds with honest gaps. That is fine.

## Word timings

Captions and pop-up objects land on words, so you need the time of every word. Run any transcriber that gives word timestamps on `audio/vo.wav` (the voice alone, already placed on the film's clock). With Whisper:

```
whisper audio/vo.wav --model small --language en --word_timestamps True --output_format json --output_dir audio
python3 tools/words.py audio/vo.json          # prints a first draft of the caption list
```

Treat the transcript as a clock, not as text: its spellings and numbers will be wrong ("Cultford", "1721"). Take the times, write the words yourself.
