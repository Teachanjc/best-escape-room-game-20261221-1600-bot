var HINT_TEXTS = [
  'Something on the shelf does not belong with the others. Look for the red spine.',
  'The red book hid a brass key — and a slip of paper with three numbers. The drawer takes the key; the safe takes the numbers.',
  'The drawer note says the clock keeps the door secret: hour, then minutes. The clock reads 9:15.',
  'The safe dial wants 12, then 27, then 4 — set each wheel and pull the lever. The door keypad wants 0915.',
  'Enter 0915 on the door keypad, then use the ornate key from the safe on the handle.'
];

function hintFor(state) {
  if (state.won) return 'You are out. Breathe the night air.';
  if (state.boltOpen && hasItem(state, 'exit-key')) return HINT_TEXTS[4];
  if (state.safeOpen) return HINT_TEXTS[4];
  if (state.drawerOpen) return HINT_TEXTS[3];
  if (state.bookPulled) return HINT_TEXTS[2];
  if (state.hintLevel > 0) return HINT_TEXTS[1];
  return HINT_TEXTS[0];
}

function hintAvailable(state) {
  return Date.now() - state.lastActionAt > 45000 || state.hintLevel > 0;
}

function requestHint(state, sound) {
  state.hintLevel++;
  state.hintShownAt = Date.now();
  touch(state);
  var text = hintFor(state);
  setMessage(state, 'Hint — ' + text, 8000);
  if (sound) sound.paper();
  return text;
}
