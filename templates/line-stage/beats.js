// Everything that changes from film to film lives here. Times are seconds of the finished film, read from the
// voice: line starts from audio/timings.json, word starts from the transcript. Never time a scene to a guess.
// The numbers below are placeholders. Replace every one with a checked figure and its source.

export const FILM = {
  end: 21.0,                 // film length: "total" in audio/timings.json
  // 'split': the speaker stays in the bottom of the frame for the whole film and scenes play above them.
  // 'full':  scenes fill the frame, and the speaker fills it instead on scenes marked face: true.
  layout: 'split',
  // The speaker's take: 9:16, on a plain dark background, the same length as the film, as VP9 .webm
  // (Playwright's Chromium cannot play H.264). null draws the film without a speaker.
  speaker: null,             // e.g. 'speaker.webm'
  speakerY: 400,             // split only: the band shows the take from this row down (head and shoulders)
  brand: 'Your desk name',   // the sign-off on the end card ('' for no end card)
  sources: 'Sources: name each report or filing here, with its month and year.',
};

// One scene per sentence or clause: `at` is when its first word is said. A scene holds until the next one.
// Place things around the middle of the stage; the page scales each scene's group to fill the stage, so relative
// sizes and positions are what matter. Stage box: split x 70-1010, y 150-990; full x 90-990, y 250-1230.
//
// Every element: { kind, id, x, y, w, at }  x, y = centre, w = width, at = the second its word is said.
//   word      { text }                         one big serif keyword; at most one a scene
//   label     { text }                         small spaced capitals: a name, a place, a unit
//   icon      { icon, text? }                  a line icon from icons.js, with an optional small label
//   row       { icon, count, highlight? }      the same icon 2 to 7 times; highlight = index drawn in gold
//   link      { from, to }                     a thin line from one element's id to another's
//   counter   { from, to, prefix?, suffix?, text? }
//   bars      { values, labels?, highlight?, title?, prefix?, suffix? }      axis starts at zero
//   curve     { values, labels?, title?, prefix?, suffix? }
//   timeline  { labels: ['2023: ₹2', ...], highlight? }
//   donut     { value, text? }                 a share of a whole, 0 to 100
//   photo     { src, round? }                  a picture in a thin frame (your own or licensed; never a generated person)
//   drawing   { src }                          a transparent PNG of white line work
// Optional on any element:  gold: true   motion: 'up' | 'down' | 'left' | 'right'
//   acts: [{ at, do: 'pulse' | 'grow' | 'gold' | 'exit', }, { at, do: 'move', x, y }]
export const SCENES = [
  { at: 0.0, face: true, els: [
    { kind: 'word', id: 'w', text: 'claim', x: 540, y: 520, w: 760, at: 0 },      // at 0: on screen from the first frame
    { kind: 'label', id: 'l', text: 'one line of context', x: 540, y: 700, w: 460, at: 1.4 },
  ] },
  { at: 3.6, els: [
    { kind: 'row', id: 'r', icon: 'person', count: 5, highlight: 2, x: 540, y: 520, w: 760, at: 3.6 },
    { kind: 'label', id: 'l', text: 'one in five', x: 540, y: 690, w: 380, at: 4.6 },
  ] },
  { at: 7.0, els: [
    { kind: 'icon', id: 'a', icon: 'laptop', x: 300, y: 560, w: 260, at: 7.0 },
    { kind: 'icon', id: 'b', icon: 'factory', x: 780, y: 560, w: 260, at: 8.6, acts: [{ at: 9.6, do: 'gold' }] },
    { kind: 'link', id: 'k', from: 'a', to: 'b', at: 8.1 },
  ] },
  { at: 10.6, els: [
    { kind: 'counter', id: 'c', from: 2, to: 15, prefix: '₹', suffix: ' lakh', text: 'a month', x: 540, y: 560, w: 620, at: 11.4 },
  ] },
  { at: 14.0, els: [
    { kind: 'curve', id: 'ch', values: [3, 4, 6, 9, 14, 22], labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6'], title: 'revenue', prefix: '₹', suffix: ' L', x: 540, y: 570, w: 800, at: 14.0 },
  ] },
  { at: 17.4, face: true, els: [
    { kind: 'word', id: 'w', text: 'Follow', x: 540, y: 560, w: 700, at: 17.4, gold: true },
  ] },
];

// Captions: one list per line on screen; each word is [start, text] or [start, text, 1] for the key word (underlined).
// Two to four words a line. A line holds until the next one starts. Write figures as figures ("₹15 lakh", "62%").
export const CAPS = [
  [[0, 'Your'], [0.5, 'claim', 1], [0.9, 'said'], [1.2, 'plainly']],
  [[3.6, 'One'], [3.9, 'in'], [4.2, 'five', 1]],
  [[7.0, 'From'], [7.4, 'a'], [7.6, 'laptop']],
  [[8.1, 'to'], [8.4, 'a'], [8.6, 'factory', 1]],
  [[10.6, 'Two'], [11.0, 'lakh'], [11.4, 'to'], [11.8, '₹15 lakh', 1]],
  [[14.0, 'Every'], [14.5, 'quarter', 1], [15.2, 'it'], [15.5, 'grew']],
  [[17.4, 'Follow', 1], [17.9, 'for'], [18.2, 'more']],
];
