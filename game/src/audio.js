function createSoundEngine() {
  var engine = {
    ctx: null,
    muted: false,
    tickOn: false,
    tickTimer: null
  };
  engine.ensure = function () {
    if (!engine.ctx) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        engine.ctx = new AC();
      } catch (e) {
        engine.ctx = null;
      }
    }
    if (engine.ctx && engine.ctx.state === 'suspended') engine.ctx.resume();
    return engine.ctx;
  };
  engine.tone = function (freq, dur, type, vol, when, slideTo) {
    if (engine.muted) return;
    var ctx = engine.ensure();
    if (!ctx) return;
    var t0 = ctx.currentTime + (when || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  };
  engine.noise = function (dur, vol, low) {
    if (engine.muted) return;
    var ctx = engine.ensure();
    if (!ctx) return;
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = low || 900;
    var gain = ctx.createGain();
    gain.gain.value = vol || 0.15;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  };
  engine.click = function () { engine.tone(1250, 0.06, 'square', 0.05); };
  engine.pickup = function () {
    engine.tone(520, 0.09, 'sine', 0.12);
    engine.tone(780, 0.12, 'sine', 0.12, 0.07);
  };
  engine.dialTick = function () { engine.tone(1900, 0.03, 'square', 0.04); };
  engine.thunk = function () {
    engine.tone(140, 0.18, 'triangle', 0.2, 0, 70);
    engine.noise(0.12, 0.12, 500);
  };
  engine.locked = function () {
    engine.tone(220, 0.08, 'square', 0.07);
    engine.tone(180, 0.1, 'square', 0.07, 0.09);
  };
  engine.unlock = function () {
    engine.tone(392, 0.12, 'triangle', 0.14);
    engine.tone(523, 0.12, 'triangle', 0.14, 0.1);
    engine.tone(659, 0.2, 'triangle', 0.14, 0.2);
  };
  engine.paper = function () { engine.noise(0.25, 0.08, 2400); };
  engine.creak = function () {
    engine.tone(90, 0.5, 'sawtooth', 0.05, 0, 160);
    engine.noise(0.4, 0.06, 700);
  };
  engine.win = function () {
    var notes = [523, 659, 784, 1047, 784, 1047];
    for (var i = 0; i < notes.length; i++) engine.tone(notes[i], 0.35, 'triangle', 0.14, i * 0.16);
    engine.tone(1319, 0.7, 'sine', 0.1, 1.0);
  };
  engine.startTicking = function () {
    if (engine.tickOn || !engine.ensure()) return;
    engine.tickOn = true;
    engine.tickTimer = setInterval(function () {
      if (engine.muted || !engine.ctx) return;
      engine.tone(2100, 0.025, 'square', 0.018);
      setTimeout(function () { engine.tone(1500, 0.025, 'square', 0.015); }, 500);
    }, 1000);
  };
  return engine;
}
