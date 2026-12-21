var INVENTORY_SLOTS = 5;
var INV_Y = 648;
var INV_H = 56;
var INV_X = 340;
var INV_W = 600;

function inventorySlotRect(i) {
  var w = INV_W / INVENTORY_SLOTS;
  return { x: INV_X + i * w + 4, y: INV_Y + 4, w: w - 8, h: INV_H - 8 };
}

function inventoryHit(x, y) {
  if (y < INV_Y || y > INV_Y + INV_H || x < INV_X || x > INV_X + INV_W) return -1;
  var w = INV_W / INVENTORY_SLOTS;
  var i = Math.floor((x - INV_X) / w);
  if (i < 0 || i >= INVENTORY_SLOTS) return -1;
  return i;
}

function drawItemIcon(ctx, item, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  if (item.id === 'brass-key') {
    ctx.strokeStyle = '#d8a94e';
    ctx.fillStyle = '#d8a94e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-s * 0.28, 0, s * 0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.08, 0);
    ctx.lineTo(s * 0.42, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 0.3, 0);
    ctx.lineTo(s * 0.3, s * 0.2);
    ctx.moveTo(s * 0.42, 0);
    ctx.lineTo(s * 0.42, s * 0.2);
    ctx.stroke();
  } else if (item.id === 'dial-slip') {
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(-s * 0.3, -s * 0.32, s * 0.6, s * 0.64);
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-s * 0.3, -s * 0.32, s * 0.6, s * 0.64);
    ctx.fillStyle = '#3a2f1c';
    ctx.font = 'bold ' + Math.round(s * 0.28) + 'px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('12', 0, -s * 0.16);
    ctx.fillText('27', 0, s * 0.05);
    ctx.fillText('4', 0, s * 0.24);
  } else if (item.id === 'clock-note') {
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(-s * 0.32, -s * 0.3, s * 0.64, s * 0.6);
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-s * 0.32, -s * 0.3, s * 0.64, s * 0.6);
    ctx.strokeStyle = '#3a2f1c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -s * 0.13);
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 0.12, 0);
    ctx.stroke();
  } else if (item.id === 'exit-key') {
    ctx.strokeStyle = '#e8c96a';
    ctx.fillStyle = '#e8c96a';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(-s * 0.3, -s * 0.08, s * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.12, -s * 0.05);
    ctx.lineTo(s * 0.4, s * 0.12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 0.26, s * 0.07);
    ctx.lineTo(s * 0.34, s * 0.22);
    ctx.moveTo(s * 0.4, s * 0.12);
    ctx.lineTo(s * 0.46, s * 0.26);
    ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(s * 0.42, s * 0.14, s * 0.05, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawInventory(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 12, 11, 0.85)';
  ctx.fillRect(INV_X, INV_Y, INV_W, INV_H);
  ctx.strokeStyle = '#6b5a34';
  ctx.lineWidth = 2;
  ctx.strokeRect(INV_X, INV_Y, INV_W, INV_H);
  ctx.fillStyle = '#c9b98a';
  ctx.font = 'bold 11px Georgia';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', INV_X - 12, INV_Y + INV_H / 2);
  for (var i = 0; i < INVENTORY_SLOTS; i++) {
    var r = inventorySlotRect(i);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = '#4a4232';
    ctx.lineWidth = 1;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    var item = state.inventory[i];
    if (item) {
      drawItemIcon(ctx, item, r.x + r.w / 2, r.y + r.h / 2 - 4, 26);
      ctx.fillStyle = '#d8cba0';
      ctx.font = 'bold 10px Georgia';
      ctx.textAlign = 'center';
      ctx.fillText(item.short, r.x + r.w / 2, r.y + r.h - 9);
      if (state.selected === item.id) {
        ctx.strokeStyle = '#e8c96a';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2);
      }
    }
  }
  ctx.restore();
}
