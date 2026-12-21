var HOTSPOTS = [
  { id: 'book', label: 'The red book', x: 236, y: 250, w: 34, h: 120 },
  { id: 'clock', label: 'The stopped clock — 9:15', x: 470, y: 88, w: 130, h: 130 },
  { id: 'painting', label: 'Lighthouse painting', x: 770, y: 118, w: 190, h: 140 },
  { id: 'drawer', label: 'The desk drawer', x: 470, y: 500, w: 150, h: 70 },
  { id: 'safe', label: 'The wall safe', x: 800, y: 380, w: 170, h: 170 },
  { id: 'keypad', label: 'The door keypad', x: 1148, y: 296, w: 52, h: 84 },
  { id: 'door', label: 'The locked door', x: 1030, y: 150, w: 190, h: 470 },
  { id: 'lamp', label: 'The desk lamp', x: 640, y: 400, w: 70, h: 90 },
  { id: 'hint', label: 'Ask for a hint', x: 1180, y: 20, w: 80, h: 34 }
];

function hotspotAt(x, y) {
  for (var i = HOTSPOTS.length - 1; i >= 0; i--) {
    var h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function useBook(state, sound) {
  if (state.bookPulled) {
    setMessage(state, 'The gap where the red book stood is empty now.');
    sound.click();
    return;
  }
  state.bookPulled = true;
  addItem(state, { id: 'brass-key', short: 'Brass Key', name: 'A small brass key' });
  addItem(state, { id: 'dial-slip', short: 'Dial Slip', name: 'A slip: 12 — 27 — 4' });
  setMessage(state, 'Behind the red book: a brass key, and a slip of paper — 12, 27, 4.', 6000);
  sound.pickup();
  sound.paper();
}

function useClock(state, sound) {
  setMessage(state, 'The clock stopped at 9:15. Its hands have not moved in years — yet they point like an answer.', 6000);
  sound.click();
}

function usePainting(state, sound) {
  setMessage(state, 'A lighthouse in a storm, painted by the clockmaker himself. The beam points at the safe, as if to say: look there.', 6000);
  sound.click();
}

function useLamp(state, sound) {
  state.lampOn = !state.lampOn;
  setMessage(state, state.lampOn ? 'The lamp glows warm again.' : 'The lamp goes dark. The room feels colder.');
  sound.click();
}

function useDrawer(state, sound) {
  if (state.drawerOpen) {
    setMessage(state, 'The drawer is open. Inside: a note about the clock, already read.');
    sound.click();
    return;
  }
  if (!hasItem(state, 'brass-key')) {
    setMessage(state, 'Locked. The keyhole is small and brass — a small brass key would fit.');
    sound.locked();
    return;
  }
  state.drawerUnlocked = true;
  state.drawerOpen = true;
  addItem(state, { id: 'clock-note', short: 'Clock Note', name: 'Note: the clock keeps the door secret' });
  setMessage(state, 'The brass key turns. Inside the drawer: a note — "The clock keeps the door\'s secret: hour, then minutes."', 7000);
  sound.unlock();
}

function useSafe(state, sound) {
  if (state.safeOpen) {
    setMessage(state, 'The safe stands open and empty.');
    sound.click();
    return;
  }
  state.modal = 'dial';
  setMessage(state, 'A three-wheel dial. The slip said 12 — 27 — 4.', 5000);
  sound.click();
}

function useDoor(state, sound) {
  if (state.won) return;
  if (state.boltOpen) {
    if (hasItem(state, 'exit-key')) {
      state.doorKeyUsed = true;
      removeItem(state, 'exit-key');
      state.won = true;
      state.winAt = Date.now();
      setMessage(state, 'The ornate key turns. The door swings open — you are free.', 8000);
      sound.creak();
      sound.win();
    } else {
      setMessage(state, 'The bolt is open, but the handle will not turn. Something from the safe must fit it.');
      sound.locked();
    }
    return;
  }
  state.modal = 'keypad';
  setMessage(state, 'A four-digit keypad. The clock keeps the secret: hour, then minutes.', 5000);
  sound.click();
}

function useKeypadDigit(state, sound, digit) {
  if (state.keypadEntry.length >= 4) return;
  state.keypadEntry += digit;
  sound.dialTick();
}

function useKeypadClear(state, sound) {
  state.keypadEntry = '';
  sound.click();
}

function useKeypadEnter(state, sound) {
  if (state.keypadEntry.length !== 4) {
    setMessage(state, 'Four digits, please.');
    sound.locked();
    return;
  }
  if (state.keypadEntry === DOOR_CODE) {
    state.boltOpen = true;
    state.keypadEntry = '';
    state.modal = null;
    setMessage(state, 'Click — the bolt slides open. Now the handle needs the key from the safe.', 6000);
    sound.unlock();
  } else {
    state.keypadTries++;
    state.keypadEntry = '';
    setMessage(state, 'Wrong code. The keypad buzzes its refusal.' + (state.keypadTries >= 2 ? ' Remember: hour, then minutes — 9:15.' : ''));
    sound.locked();
  }
}

function useDialWheel(state, sound, wheel, dir) {
  state.dial[wheel] = (state.dial[wheel] + dir + 40) % 40;
  sound.dialTick();
}

function useDialLever(state, sound) {
  var ok = state.dial[0] === DIAL_CODE[0] && state.dial[1] === DIAL_CODE[1] && state.dial[2] === DIAL_CODE[2];
  if (ok) {
    state.safeSolved = true;
    state.safeOpen = true;
    state.modal = null;
    addItem(state, { id: 'exit-key', short: 'Ornate Key', name: 'An ornate key, heavy and cold' });
    setMessage(state, 'Clunk — the safe opens. Inside: an ornate key, surely the door\'s.', 6000);
    sound.unlock();
  } else {
    setMessage(state, 'The lever refuses. The wheels read ' + state.dial.join(' — ') + ', but the slip said 12 — 27 — 4.');
    sound.locked();
  }
}

function handleRoomClick(state, sound, x, y) {
  var slot = inventoryHit(x, y);
  if (slot >= 0) {
    var item = state.inventory[slot];
    if (item) {
      state.selected = state.selected === item.id ? null : item.id;
      setMessage(state, item.name + (state.selected ? ' — selected. Click something to use it on.' : '.'), 4000);
      sound.click();
    }
    touch(state);
    return;
  }
  var hot = hotspotAt(x, y);
  if (!hot) {
    touch(state);
    return;
  }
  touch(state);
  if (hot.id === 'book') useBook(state, sound);
  else if (hot.id === 'clock') useClock(state, sound);
  else if (hot.id === 'painting') usePainting(state, sound);
  else if (hot.id === 'drawer') useDrawer(state, sound);
  else if (hot.id === 'safe') useSafe(state, sound);
  else if (hot.id === 'door') useDoor(state, sound);
  else if (hot.id === 'keypad') { state.modal = 'keypad'; setMessage(state, 'A four-digit keypad. The clock keeps the secret: hour, then minutes.', 5000); sound.click(); }
  else if (hot.id === 'lamp') useLamp(state, sound);
  else if (hot.id === 'hint') requestHint(state, sound);
}
