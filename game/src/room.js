function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWall(ctx, state) {
  var g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, '#233d3a');
  g.addColorStop(0.75, '#1a2e2c');
  g.addColorStop(1, '#142422');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 560);
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(0, 520, 1280, 40);
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(0, 516, 1280, 6);
  ctx.fillStyle = '#241a12';
  for (var x = 0; x < 1280; x += 90) {
    ctx.fillRect(x, 522, 3, 38);
  }
  var fg = ctx.createLinearGradient(0, 560, 0, 720);
  fg.addColorStop(0, '#4a3421');
  fg.addColorStop(1, '#2e2013');
  ctx.fillStyle = fg;
  ctx.fillRect(0, 560, 1280, 160);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (var y = 585; y < 720; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#7a1f1f';
  ctx.beginPath();
  ctx.ellipse(640, 640, 300, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#5a3a22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 640, 300, 42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232, 201, 106, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(640, 640, 268, 32, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawBookshelf(ctx, state) {
  ctx.fillStyle = '#3b2a18';
  ctx.fillRect(56, 120, 260, 380);
  ctx.strokeStyle = '#1e150c';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 120, 260, 380);
  var shelves = [150, 250, 350, 450];
  var colors = ['#7a3b2e', '#3e5a4a', '#8a6a2f', '#4a3a6e', '#6e3a2e', '#2e4a6e', '#5a6e2e'];
  for (var s = 0; s < 3; s++) {
    var y0 = shelves[s];
    for (var i = 0; i < 9; i++) {
      var bx = 66 + i * 27;
      var bh = 82 - ((i * 37) % 18);
      var tilt = (i === 4 && s === 1) ? -0.12 : 0;
      ctx.save();
      ctx.translate(bx + 11, y0 + bh);
      ctx.rotate(tilt);
      if (s === 1 && i === 7 && !state.bookPulled) {
        ctx.fillStyle = '#a02318';
      } else if (s === 1 && i === 7 && state.bookPulled) {
        ctx.restore();
        continue;
      } else {
        ctx.fillStyle = colors[(i + s * 3) % colors.length];
      }
      ctx.fillRect(-11, -bh, 22, bh);
      ctx.fillStyle = 'rgba(232, 220, 180, 0.75)';
      ctx.fillRect(-11, -bh + 12, 22, 4);
      ctx.fillRect(-11, -bh + 26, 22, 2);
      ctx.restore();
    }
    ctx.fillStyle = '#2a1d10';
    ctx.fillRect(56, y0 + 84, 260, 8);
  }
  ctx.fillStyle = '#2a1d10';
  ctx.fillRect(56, 486, 260, 14);
  if (state.bookPulled) {
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(243, 262, 26, 86);
    ctx.fillStyle = '#e8c96a';
    ctx.font = 'bold 11px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('✦', 256, 258);
  }
  if (state.hover && state.hover.id === 'book' && !state.bookPulled) {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.strokeRect(236, 250, 34, 120);
  }
}

function drawClock(ctx, state) {
  var cx = 535, cy = 153, r = 62;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#2a1a0c';
  ctx.beginPath();
  ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#1c1a16';
  ctx.font = 'bold 13px Georgia';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (var n = 1; n <= 12; n++) {
    var a = (n / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(n), cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14));
  }
  var ha = ((CLOCK_HOUR % 12) + CLOCK_MINUTE / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  var ma = (CLOCK_MINUTE / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#1c1a16';
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ha) * (r - 26), cy + Math.sin(ha) * (r - 26));
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ma) * (r - 12), cy + Math.sin(ma) * (r - 12));
  ctx.stroke();
  ctx.fillStyle = '#a02318';
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fill();
  if (state.hover && state.hover.id === 'clock') {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 13, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 13px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('9 : 15', cx, cy + r + 28);
}

function drawPainting(ctx, state) {
  var x = 770, y = 118, w = 190, h = 140;
  ctx.fillStyle = '#6a4a1e';
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  ctx.strokeStyle = '#2a1a0c';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 8, y - 8, w + 16, h + 16);
  var g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#1e2e4a');
  g.addColorStop(0.6, '#3a4a5e');
  g.addColorStop(1, '#101c2e');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.arc(x + 148, y + 30, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9b98a';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + h);
  ctx.lineTo(x + 44, y + 40);
  ctx.lineTo(x + 58, y + 40);
  ctx.lineTo(x + 72, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a1f1f';
  ctx.fillRect(x + 40, y + 34, 22, 10);
  ctx.fillStyle = 'rgba(232, 201, 106, 0.9)';
  ctx.beginPath();
  ctx.moveTo(x + 51, y + 38);
  ctx.lineTo(x + 150, y + 14);
  ctx.lineTo(x + 150, y + 26);
  ctx.lineTo(x + 51, y + 44);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#0e1a2e';
  for (var i = 0; i < 4; i++) {
    ctx.fillRect(x + 8 + i * 44, y + h - 22 - (i % 2) * 6, 34, 8);
  }
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 11px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('— The Lighthouse, by E. Marlowe —', x + w / 2, y + h + 24);
  if (state.hover && state.hover.id === 'painting') {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 8, y - 8, w + 16, h + 16);
  }
}

function drawDesk(ctx, state) {
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(340, 430, 380, 26);
  ctx.strokeStyle = '#241a10';
  ctx.lineWidth = 3;
  ctx.strokeRect(340, 430, 380, 26);
  ctx.fillStyle = '#3a2617';
  ctx.fillRect(352, 456, 22, 150);
  ctx.fillRect(686, 456, 22, 150);
  ctx.fillStyle = '#2e1e10';
  ctx.fillRect(470, 470, 150, 70);
  ctx.strokeStyle = '#1e150c';
  ctx.lineWidth = 2;
  ctx.strokeRect(470, 470, 150, 70);
  ctx.fillStyle = '#2e1e10';
  ctx.fillRect(620, 470, 90, 70);
  ctx.strokeRect(620, 470, 90, 70);
  ctx.fillStyle = '#c9a94e';
  ctx.beginPath();
  ctx.arc(545, 505, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(539, 505, 12, 4);
  if (state.drawerOpen) {
    ctx.fillStyle = '#1a120a';
    ctx.fillRect(470, 500, 150, 46);
    ctx.fillStyle = '#e8dcc0';
    ctx.save();
    ctx.translate(545, 522);
    ctx.rotate(-0.06);
    ctx.fillRect(-34, -12, 68, 24);
    ctx.restore();
    ctx.fillStyle = '#3a2f1c';
    ctx.font = '10px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('the clock keeps', 545, 519);
    ctx.fillText('the door\'s secret', 545, 531);
  } else {
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 12px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText(state.drawerUnlocked ? 'OPEN' : 'LOCKED', 545, 474);
  }
  if (state.hover && state.hover.id === 'drawer') {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.strokeRect(470, 500, 150, 40);
  }
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(420, 414);
  ctx.rotate(-0.05);
  ctx.fillRect(-30, -20, 60, 40);
  ctx.restore();
  ctx.strokeStyle = '#3a2f1c';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(394, 408);
  ctx.lineTo(446, 408);
  ctx.moveTo(394, 416);
  ctx.lineTo(446, 416);
  ctx.stroke();
  ctx.fillStyle = '#1c1a16';
  ctx.beginPath();
  ctx.ellipse(672, 424, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(672, 424);
  ctx.lineTo(672, 396);
  ctx.stroke();
  if (state.lampOn) {
    var flick = Math.sin(Date.now() / 90) * 0.05 + Math.sin(Date.now() / 47) * 0.03;
    var lg = ctx.createRadialGradient(672, 396, 4, 672, 396, 150);
    lg.addColorStop(0, 'rgba(255, 214, 130, ' + (0.34 + flick) + ')');
    lg.addColorStop(1, 'rgba(255, 214, 130, 0)');
    ctx.fillStyle = lg;
    ctx.fillRect(522, 246, 300, 300);
    ctx.fillStyle = '#ffd682';
    ctx.beginPath();
    ctx.moveTo(652, 400);
    ctx.lineTo(692, 400);
    ctx.lineTo(682, 366);
    ctx.lineTo(662, 366);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = '#5a4a34';
    ctx.beginPath();
    ctx.moveTo(652, 400);
    ctx.lineTo(692, 400);
    ctx.lineTo(682, 366);
    ctx.lineTo(662, 366);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#2e1e10';
  ctx.fillRect(600, 414, 46, 16);
  ctx.fillStyle = '#8a1f1f';
  ctx.beginPath();
  ctx.arc(622, 408, 9, 0, Math.PI * 2);
  ctx.fill();
}

function drawSafe(ctx, state) {
  var x = 800, y = 380, w = 170, h = 170;
  ctx.fillStyle = '#23282c';
  ctx.fillRect(x - 10, y - 10, w + 20, h + 20);
  ctx.strokeStyle = '#101314';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - 10, y - 10, w + 20, h + 20);
  ctx.fillStyle = '#39424a';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#14181a';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = '#c9b98a';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
  var cx = x + w / 2, cy = y + 68;
  ctx.fillStyle = '#14181a';
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6a7680';
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy - 26);
  ctx.stroke();
  ctx.fillStyle = '#c9b98a';
  ctx.font = 'bold 12px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText(state.safeOpen ? 'OPEN' : 'DIAL LOCK', cx, y + 130);
  if (state.safeOpen) {
    ctx.fillStyle = '#0e1214';
    ctx.fillRect(x + 20, y + 140, w - 40, 18);
  }
  if (state.hover && state.hover.id === 'safe' && !state.safeOpen) {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 10, y - 10, w + 20, h + 20);
  }
}

function drawDoor(ctx, state) {
  var x = 1030, y = 150, w = 190, h = 470;
  ctx.fillStyle = '#241608';
  ctx.fillRect(x - 12, y - 12, w + 24, h + 24);
  var g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, '#5a3a1e');
  g.addColorStop(0.5, '#6e4a28');
  g.addColorStop(1, '#4a3018');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  for (var px = x + 24; px < x + w; px += 24) {
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px, y + h);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2a1a0c';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 14, y + 16, w - 28, 200);
  ctx.strokeRect(x + 14, y + 240, w - 28, 220);
  ctx.fillStyle = '#c9a94e';
  ctx.beginPath();
  ctx.arc(x + 34, y + 330, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(x + 34, y + 330, 34, 7);
  ctx.fillStyle = '#1c1a16';
  ctx.font = 'bold 15px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT', x + w / 2, y + 52);
  ctx.fillStyle = '#0e1214';
  ctx.fillRect(1148, 296, 52, 84);
  ctx.strokeStyle = '#39424a';
  ctx.lineWidth = 2;
  ctx.strokeRect(1148, 296, 52, 84);
  for (var i = 0; i < 4; i++) {
    ctx.fillStyle = state.boltOpen ? '#3e8a4a' : '#a02318';
    ctx.beginPath();
    ctx.arc(1158 + i * 12, 310, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 13px Georgia';
  ctx.fillText(state.boltOpen ? 'OPEN' : 'LOCK', 1174, 340);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = '10px Georgia';
  ctx.fillText('0-9', 1174, 362);
  if (state.hover && (state.hover.id === 'door' || state.hover.id === 'keypad')) {
    ctx.strokeStyle = '#e8c96a';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 12, y - 12, w + 24, h + 24);
  }
  if (state.boltOpen) {
    ctx.strokeStyle = '#3e8a4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 20, y + 330);
    ctx.lineTo(x + 60, y + 330);
    ctx.stroke();
  }
}

function drawMessageBar(ctx, state) {
  ctx.fillStyle = 'rgba(8, 12, 11, 0.88)';
  ctx.fillRect(40, 600, 900, 40);
  ctx.strokeStyle = '#6b5a34';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 600, 900, 40);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 15px Georgia';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  var msg = state.message;
  if (Date.now() > state.messageUntil) msg = 'Click around the room. The way out is in here somewhere.';
  ctx.fillText(msg.length > 108 ? msg.slice(0, 105) + '…' : msg, 56, 621);
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(8, 12, 11, 0.8)';
  ctx.fillRect(0, 0, 1280, 46);
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 20px Georgia';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE CLOCKMAKER\'S STUDY', 24, 24);
  ctx.fillStyle = '#c9b98a';
  ctx.font = '13px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('One room. Three locks. One way out.', 640, 25);
  var mins = Math.floor((Date.now() - state.startedAt) / 60000);
  var secs = Math.floor(((Date.now() - state.startedAt) / 1000) % 60);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#c9b98a';
  ctx.fillText('⏱ ' + mins + ':' + (secs < 10 ? '0' : '') + secs, 1168, 24);
  ctx.fillStyle = '#3a2f1c';
  roundRect(ctx, 1180, 20, 80, 26, 5);
  ctx.fill();
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 1.5;
  roundRect(ctx, 1180, 20, 80, 26, 5);
  ctx.stroke();
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 13px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('HINT ?', 1220, 34);
  if (state.hover && state.hover.id === 'hint') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    roundRect(ctx, 1180, 20, 80, 26, 5);
    ctx.stroke();
  }
  if (state.hover && state.hover.label && state.hover.id !== 'hint') {
    ctx.fillStyle = 'rgba(8, 12, 11, 0.9)';
    var tw = ctx.measureText(state.hover.label).width + 24;
    roundRect(ctx, 640 - tw / 2, 52, tw, 26, 5);
    ctx.fill();
    ctx.strokeStyle = '#6b5a34';
    ctx.stroke();
    ctx.fillStyle = '#e8dcc0';
    ctx.font = '13px Georgia';
    ctx.fillText(state.hover.label, 640, 66);
  }
}

function drawKeypadModal(ctx, state) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(0, 0, 1280, 720);
  var x = 490, y = 130, w = 300, h = 440;
  ctx.fillStyle = '#1e2428';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 12);
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 20px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('DOOR KEYPAD', 640, y + 40);
  ctx.fillStyle = '#0e1214';
  roundRect(ctx, x + 40, y + 62, w - 80, 52, 8);
  ctx.fill();
  ctx.fillStyle = '#7ee2a0';
  ctx.font = 'bold 34px monospace';
  var disp = state.keypadEntry;
  while (disp.length < 4) disp += '–';
  ctx.fillText(disp.split('').join(' '), 640, y + 96);
  var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '✓'];
  for (var i = 0; i < 12; i++) {
    var kx = x + 40 + (i % 3) * 76;
    var ky = y + 140 + Math.floor(i / 3) * 62;
    ctx.fillStyle = '#39424a';
    roundRect(ctx, kx, ky, 64, 50, 8);
    ctx.fill();
    ctx.strokeStyle = '#6a7680';
    ctx.lineWidth = 1.5;
    roundRect(ctx, kx, ky, 64, 50, 8);
    ctx.stroke();
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 22px Georgia';
    ctx.fillText(keys[i], kx + 32, ky + 33);
  }
  ctx.fillStyle = '#c9b98a';
  ctx.font = 'italic 13px Georgia';
  ctx.fillText('The clock keeps the secret: hour, then minutes.', 640, y + 400);
  ctx.fillStyle = '#8a9a94';
  ctx.font = '12px Georgia';
  ctx.fillText('Click outside to close', 640, y + 422);
}

function drawDialModal(ctx, state) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(0, 0, 1280, 720);
  var x = 440, y = 150, w = 400, h = 380;
  ctx.fillStyle = '#1e2428';
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, h, 12);
  ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 20px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('THE WALL SAFE', 640, y + 40);
  ctx.font = 'italic 14px Georgia';
  ctx.fillStyle = '#c9b98a';
  ctx.fillText('Three wheels — the slip said 12, 27, 4.', 640, y + 66);
  for (var i = 0; i < 3; i++) {
    var wx = x + 50 + i * 110;
    ctx.fillStyle = '#0e1214';
    roundRect(ctx, wx, y + 100, 80, 60, 8);
    ctx.fill();
    ctx.fillStyle = '#7ee2a0';
    ctx.font = 'bold 30px monospace';
    var v = String(state.dial[i]);
    ctx.fillText(v.length < 2 ? '0' + v : v, wx + 40, y + 138);
    ctx.fillStyle = '#39424a';
    roundRect(ctx, wx + 8, y + 180, 64, 36, 6);
    ctx.fill();
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 18px Georgia';
    ctx.fillText('▲ +1', wx + 40, y + 204);
    ctx.fillStyle = '#39424a';
    roundRect(ctx, wx + 8, y + 228, 64, 36, 6);
    ctx.fill();
    ctx.fillStyle = '#e8dcc0';
    ctx.fillText('▼ −1', wx + 40, y + 252);
  }
  ctx.fillStyle = '#8a1f1f';
  roundRect(ctx, x + 110, y + 300, 180, 44, 8);
  ctx.fill();
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 2;
  roundRect(ctx, x + 110, y + 300, 180, 44, 8);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 17px Georgia';
  ctx.fillText('PULL THE LEVER', 640, y + 328);
  ctx.fillStyle = '#8a9a94';
  ctx.font = '12px Georgia';
  ctx.fillText('Click outside to close', 640, y + 366);
}

function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(6, 10, 9, 0.82)';
  ctx.fillRect(0, 0, 1280, 720);
  var mins = Math.floor((state.winAt - state.startedAt) / 60000);
  var secs = Math.floor(((state.winAt - state.startedAt) / 1000) % 60);
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 54px Georgia';
  ctx.textAlign = 'center';
  ctx.fillText('YOU ESCAPED', 640, 300);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 22px Georgia';
  ctx.fillText('The clockmaker\'s study lets you go at last.', 640, 350);
  ctx.font = '17px Georgia';
  ctx.fillText('Escaped in ' + mins + 'm ' + (secs < 10 ? '0' : '') + secs + 's  •  ' + state.keypadTries + ' wrong code' + (state.keypadTries === 1 ? '' : 's') + '  •  ' + state.hintLevel + ' hint' + (state.hintLevel === 1 ? '' : 's') + ' used', 640, 396);
  ctx.fillStyle = '#7ee2a0';
  ctx.font = 'bold 18px Georgia';
  ctx.fillText('Click anywhere to play again', 640, 470);
}

function drawRoom(ctx, state) {
  ctx.clearRect(0, 0, 1280, 720);
  drawWall(ctx, state);
  drawBookshelf(ctx, state);
  drawClock(ctx, state);
  drawPainting(ctx, state);
  drawDesk(ctx, state);
  drawSafe(ctx, state);
  drawDoor(ctx, state);
  drawMessageBar(ctx, state);
  drawInventory(ctx, state);
  drawTopBar(ctx, state);
  var vg = ctx.createRadialGradient(640, 360, 300, 640, 360, 820);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 1280, 720);
  if (state.modal === 'keypad') drawKeypadModal(ctx, state);
  else if (state.modal === 'dial') drawDialModal(ctx, state);
  if (state.won) drawWin(ctx, state);
}
