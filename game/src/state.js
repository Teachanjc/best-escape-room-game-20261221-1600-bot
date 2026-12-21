function createGameState() {
  return {
    startedAt: Date.now(),
    lastActionAt: Date.now(),
    won: false,
    winAt: 0,
    modal: null,
    message: 'The door is locked. The clockmaker left in a hurry — find his way out.',
    messageUntil: Date.now() + 6000,
    hover: null,
    selected: null,
    inventory: [],
    bookPulled: false,
    drawerOpen: false,
    drawerUnlocked: false,
    safeOpen: false,
    safeSolved: false,
    dial: [0, 0, 0],
    dialStage: 0,
    keypadEntry: '',
    keypadTries: 0,
    boltOpen: false,
    doorKeyUsed: false,
    hintLevel: 0,
    hintShownAt: 0,
    ticks: 0,
    lampOn: true,
    candleFlicker: 0
  };
}

var DOOR_CODE = '0915';
var DIAL_CODE = [12, 27, 4];
var CLOCK_HOUR = 9;
var CLOCK_MINUTE = 15;

function hasItem(state, id) {
  for (var i = 0; i < state.inventory.length; i++) {
    if (state.inventory[i].id === id) return true;
  }
  return false;
}

function addItem(state, item) {
  if (hasItem(state, item.id)) return false;
  state.inventory.push(item);
  return true;
}

function removeItem(state, id) {
  for (var i = 0; i < state.inventory.length; i++) {
    if (state.inventory[i].id === id) {
      state.inventory.splice(i, 1);
      if (state.selected === id) state.selected = null;
      return true;
    }
  }
  return false;
}

function setMessage(state, text, ms) {
  state.message = text;
  state.messageUntil = Date.now() + (ms || 5000);
}

function touch(state) {
  state.lastActionAt = Date.now();
}

function solvedCount(state) {
  var n = 0;
  if (state.bookPulled) n++;
  if (state.drawerOpen) n++;
  if (state.safeOpen) n++;
  if (state.boltOpen) n++;
  if (state.won) n++;
  return n;
}
