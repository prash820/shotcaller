// Everything that changes from film to film lives here. Times are seconds of the finished film,
// read from the voice: line starts from audio/timings.json, word starts from the transcript.
// The numbers below are placeholders. Replace every one with a checked figure and its source.

export const FILM = {
  end: 21.0,                                    // film length: "total" in audio/timings.json
  brand: 'Your desk name',                      // the sign-off on the end card
  sources: 'Sources: name each report or filing here, with its month and year.',
};

// The hook card. Up to three short lines; "key" is the last line and sits on the colour block.
export const TITLE = { lines: ['Your claim', 'goes'], key: 'here', sub: 'One small line of context', until: 4.0, pulseAt: 3.2 };

// One beat per spoken line after the hook. Each gets a station in the world: a scoreboard and a counted stack.
//   at: when the line starts.  value: the number on the board.  units: discs in the stack (keep the ratios honest).
export const BEATS = [
  { at: 4.0,  label: 'FIRST NUMBER · YEAR',  value: 950,  prefix: '₹', suffix: ' Cr', color: 'green', units: 9 },
  { at: 9.0,  label: 'SECOND NUMBER · YEAR', value: 42,   prefix: '+', suffix: '%',   color: 'green', units: 14 },
  { at: 14.0, label: 'THIRD NUMBER · YEAR',  value: 252,  prefix: '₹', suffix: ' Cr', color: 'red',   units: 5 },
];

// Captions: [start, html]. Two words at a time, each held until the next. '' clears the caption after a sentence.
// Colour only the number that matters: <span class="g"> green, <span class="r"> red, <span class="a"> amber.
export const CAPS = [
  [0.15, 'Your hook'], [1.0, '<span class="r">one number</span>'], [2.2, 'said plainly'], [3.6, ''],
  [4.2, 'First point'], [5.2, '<span class="g">₹950 crore</span>'], [7.0, 'in two words'], [8.5, ''],
  [9.2, 'Second point'], [10.3, 'up <span class="g">42%</span>'], [12.0, 'in a year'], [13.5, ''],
  [14.2, 'Third point'], [15.3, '<span class="r">₹252 crore</span>'], [17.0, 'and why'], [18.2, ''],
];

// Pop-up objects: [sprite, x, y, size, in, out, tilt]. x and y are the centre, in pixels of the 1080 x 1920 frame.
// Each one appears on the word that names it. At most two on screen. Files live in library/sprites/.
export const POPS = [
  ['coins', 540, 250, 250, 5.2, 8.6, 5],
  ['bars', 690, 250, 240, 9.2, 13.6, 5], ['up', 400, 250, 230, 10.3, 13.6, -6],
  ['down', 540, 250, 250, 15.3, 18.3, 5],
];
