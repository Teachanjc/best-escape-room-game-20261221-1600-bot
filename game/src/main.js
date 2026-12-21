var canvas = document.getElementById('game');
var ctx = canvas.getContext('2d');
var gameState = createGameState();
var sound = createSoundEngine();

window.GAME = {
  state: gameState,
  sound: sound,
  hotspotAt: hotspotAt,
  inventoryHit: inventoryHit,
  clickAt: function (x, y) {
    var rect = canvas.getBoundingClientRect();
    var evt = new MouseEvent('click', {
      clientX: rect.left + x * (rect.width / canvas.width),
      clientY: rect.top + y * (rect.height / canvas.height),
      bubbles: true
    });
    canvas.dispatchEvent(evt);
  }
};

function canvasPos(evt) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (canvas.width / rect.width),
    y: (evt.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function keypadKeyAt(x, y) {
  var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '✓'];
  for (var i = 0; i < 12; i++) {
    var kx = 530 + (i % 3) * 76;
    var ky = 270 + Math.floor(i / 3) * 62;
    if (x >= kx && x <= kx + 64 && y >= ky && y <= ky + 50) return keys[i];
  }
  return null;
}

function dialHitAt(x, y) {
  for (var i = 0; i < 3; i++) {
    var wx = 490 + i * 110;
    if (x >= wx + 8 && x <= wx + 72 && y >= 330 && y <= 366) return { wheel: i, dir: 1 };
    if (x >= wx + 8 && x <= wx + 72 && y >= 378 && y <= 414) return { wheel: i, dir: -1 };
  }
  if (x >= 550 && x <= 730 && y >= 450 && y <= 494) return { lever: true };
  return null;
}

function insideModal(x, y) {
  if (gameState.modal === 'keypad') return x >= 490 && x <= 790 && y >= 130 && y <= 570;
  if (gameState.modal === 'dial') return x >= 440 && x <= 840 && y >= 150 && y <= 530;
  return false;
}

canvas.addEventListener('mousemove', function (evt) {
  var p = canvasPos(evt);
  gameState.hover = null;
  if (!gameState.modal) {
    if (inventoryHit(p.x, p.y) >= 0) {
      var item = gameState.inventory[inventoryHit(p.x, p.y)];
      if (item) gameState.hover = { id: 'item', label: item.name };
    } else {
      gameState.hover = hotspotAt(p.x, p.y);
    }
  }
  canvas.style.cursor = gameState.hover ? 'pointer' : 'default';
});

canvas.addEventListener('click', function (evt) {
  sound.ensure();
  sound.startTicking();
  var p = canvasPos(evt);
  if (gameState.won) {
    gameState = createGameState();
    window.GAME.state = gameState;
    setMessage(gameState, 'The door is locked. The clockmaker left in a hurry — find his way out.', 6000);
    return;
  }
  if (gameState.modal === 'keypad') {
    var key = keypadKeyAt(p.x, p.y);
    if (key === 'C') useKeypadClear(gameState, sound);
    else if (key === '✓') useKeypadEnter(gameState, sound);
    else if (key) useKeypadDigit(gameState, sound, key);
    else if (!insideModal(p.x, p.y)) { gameState.modal = null; sound.click(); }
    touch(gameState);
    return;
  }
  if (gameState.modal === 'dial') {
    var hit = dialHitAt(p.x, p.y);
    if (hit && hit.lever) useDialLever(gameState, sound);
    else if (hit) useDialWheel(gameState, sound, hit.wheel, hit.dir);
    else if (!insideModal(p.x, p.y)) { gameState.modal = null; sound.click(); }
    touch(gameState);
    return;
  }
  handleRoomClick(gameState, sound, p.x, p.y);
});

document.addEventListener('keydown', function (evt) {
  if (gameState.modal === 'keypad') {
    if (evt.key >= '0' && evt.key <= '9') useKeypadDigit(gameState, sound, evt.key);
    else if (evt.key === 'Enter') useKeypadEnter(gameState, sound);
    else if (evt.key === 'Backspace' || evt.key === 'Delete') useKeypadClear(gameState, sound);
    else if (evt.key === 'Escape') gameState.modal = null;
    touch(gameState);
  } else if (gameState.modal === 'dial') {
    if (evt.key === 'Escape') gameState.modal = null;
    touch(gameState);
  } else if (evt.key === 'h' || evt.key === 'H') {
    requestHint(gameState, sound);
  }
});

function frame() {
  drawRoom(ctx, gameState);
  requestAnimationFrame(frame);
}

setMessage(gameState, 'The door is locked. The clockmaker left in a hurry — find his way out.', 7000);
requestAnimationFrame(frame);
