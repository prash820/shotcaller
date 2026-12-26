#!/usr/bin/env python3
"""Turns a word-timed transcript of the voice into a first draft of the caption list.

  python3 tools/words.py <words.json> [--max-words 2] [--max-chars 16]

words.json is the JSON that Whisper writes with word timestamps, run on vo.wav (so times are film times):
  whisper vo.wav --model small --language en --word_timestamps True --output_format json
Any transcriber works if you give this the same shape: {"segments": [{"words": [{"word", "start", "end"}]}]}.
Prints [start, text] rows for the CAPS list, an empty caption after each sentence, and the heard text so you can
check it against the script. The transcript is a timing source only: fix spellings and numbers by hand.
"""
import argparse, json
ap = argparse.ArgumentParser(); ap.add_argument("json"); ap.add_argument("--max-words", type=int, default=2); ap.add_argument("--max-chars", type=int, default=16)
a = ap.parse_args()
words = [w for s in json.load(open(a.json))["segments"] for w in s.get("words", [])]
print("Heard: " + "".join(w["word"] for w in words).strip() + "\n")
chunk, rows = [], []
def flush(end_sentence):
    global chunk
    if chunk:
        rows.append((chunk[0]["start"], " ".join(w["word"].strip() for w in chunk).rstrip(".,")))
        if end_sentence: rows.append((chunk[-1]["end"] + 0.35, ""))
    chunk = []
for w in words:
    txt = w["word"].strip()
    if chunk and (len(chunk) >= a.max_words or len(" ".join(x["word"].strip() for x in chunk)) + len(txt) + 1 > a.max_chars): flush(False)
    chunk.append(w)
    if txt[-1:] in ".?!": flush(True)
flush(True)
print("const CAPS = [")
for s, t in rows: print(f"  [{s:.2f}, {json.dumps(t, ensure_ascii=False)}],")
print("];")
