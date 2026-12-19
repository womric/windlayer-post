// Procedural sound only — small WebAudio oscillators, no audio files, so the
// game stays a fully offline static bundle.
WP.audio = (function () {
  let ctx = null;
  function ensure() {
    if (!WP.S.sound) return null;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, gain, slideTo, delay) {
    const ac = ensure(); if (!ac) return;
    const t0 = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    g.gain.setValueAtTime(gain || 0.08, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }
  return {
    click() { tone(660, 0.07, 'triangle', 0.05); },
    ring(combo) { tone(880 + combo * 60, 0.22, 'sine', 0.09); tone(1320 + combo * 60, 0.3, 'sine', 0.05, null, 0.06); },
    miss() { tone(300, 0.18, 'sine', 0.05, 210); },
    thud() { tone(90, 0.3, 'square', 0.12, 45); },
    drop() { tone(520, 0.35, 'sine', 0.07, 180); },
    surge() { tone(240, 0.45, 'sawtooth', 0.045, 720); },
    storm() { tone(140, 0.8, 'sawtooth', 0.06, 90); tone(196, 0.8, 'triangle', 0.05, 130, 0.1); },
    grade() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'triangle', 0.08, null, i * 0.11)); },
    fail() { tone(392, 0.5, 'triangle', 0.08, 196); }
  };
})();
