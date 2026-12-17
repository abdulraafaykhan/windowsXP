/*
 * Tiny synthesized sounds (Web Audio). No audio files are shipped.
 */
window.XP = window.XP || {};

XP.sound = (function () {
  let ctx = null;
  let muted = (function () { try { return localStorage.getItem('rxp.muted') === 'true'; } catch (e) { return false; } })();

  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // Play a list of [frequency, startOffset, duration] notes as soft pads.
  function chord(notes, gain) {
    if (muted) return;
    const c = ac();
    if (!c) return;
    const now = c.currentTime + 0.02;
    const master = c.createGain();
    master.gain.value = gain || 0.12;
    master.connect(c.destination);
    notes.forEach(function (n) {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'triangle';
      o.frequency.value = n[0];
      g.gain.setValueAtTime(0, now + n[1]);
      g.gain.linearRampToValueAtTime(1, now + n[1] + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + n[1] + n[2]);
      o.connect(g);
      g.connect(master);
      o.start(now + n[1]);
      o.stop(now + n[1] + n[2] + 0.05);
    });
  }

  return {
    muted: function () { return muted; },
    setMuted: function (m) {
      muted = !!m;
      try { localStorage.setItem('rxp.muted', String(muted)); } catch (e) { /* ignore */ }
      if (!muted) chord([[880, 0, 0.18]], 0.08);
    },
    // Rising arpeggio (E-flat major-ish), about 2.5 seconds.
    startup: function () {
      chord([
        [311.1, 0, 2.4], [466.2, 0.0, 2.4],
        [622.3, 0.35, 2.0], [784.0, 0.7, 1.8],
        [932.3, 1.05, 1.6], [1244.5, 1.3, 1.3]
      ], 0.09);
    },
    shutdown: function () {
      chord([
        [932.3, 0, 0.9], [784.0, 0.25, 0.9], [622.3, 0.5, 1.0], [466.2, 0.75, 1.3]
      ], 0.09);
    },
    ding: function () { chord([[1046.5, 0, 0.35], [1318.5, 0.08, 0.4]], 0.08); }
  };
})();
