/* Звуки интерфейса — только мягкие щелчки (синтез WebAudio, без файлов). Кот звуков не издаёт.
   tap — нажатие на что угодно кликабельное; pop — надел / снял вещь на коте.
   Чтобы не надоедало: 8 разных «голосов» щелчка идут в перемешанном порядке (весь набор, потом заново),
   и нота каждый раз другая — два одинаковых звука подряд не бывает.
   Один жест = один звук: всё, что пришло в течение 70 мс после звука, молчит.
   Браузер даёт играть звук только после первого действия посетителя — до этого всё молчит.
   Вкл/выкл — кнопка-динамик в шапке, выбор помнится в localStorage ('snd'). */
(function () {
  let ctx = null, master = null, noise = null;
  let on = localStorage.getItem('snd') !== '0';

  function unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC();
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600;   // убираем всё резкое
      master = ctx.createGain(); master.gain.value = 0.22;
      master.connect(lp).connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate);
      const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, unlock, { capture: true, passive: true }));
  const ready = () => on && ctx && ctx.state === 'running';

  /* один жест — один звук */
  let lastAt = 0;
  const gate = () => { const t = performance.now(); if (t - lastAt < 70) return false; lastAt = t; return true; };

  /* тон: синус/треугольник с быстрым затуханием; f0 -> f1 за len секунд */
  function tone(f0, f1, len, peak, type = 'sine', at = 0) {
    const t = ctx.currentTime + 0.005 + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(master); o.start(t); o.stop(t + len + 0.02);
  }
  /* шорох бумаги: короткий шум через полосовой фильтр */
  function rustle(f, len, peak) {
    const t = ctx.currentTime + 0.005, s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 1.4;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(bp).connect(g).connect(master); s.start(t); s.stop(t + len + 0.02);
  }

  /* 8 голосов щелчка, f — нота */
  const VOICES = [
    f => tone(f, f * 0.75, 0.09, 0.5),                                   // деревянный «ток»
    f => tone(f * 0.7, f * 1.1, 0.11, 0.42),                             // «блуп» вверх
    f => tone(f * 1.5, f * 1.3, 0.045, 0.3, 'triangle'),                 // тихий тик
    f => { tone(f, f * 0.95, 0.05, 0.34); tone(f * 1.26, f * 1.2, 0.06, 0.3, 'sine', 0.045); }, // двойной
    f => { tone(f, f * 0.98, 0.16, 0.36); tone(f * 2, f * 1.96, 0.08, 0.06); },                 // щипок
    f => tone(f * 0.5, f * 0.4, 0.1, 0.6),                               // мягкий «тумп»
    f => rustle(f * 2, 0.05, 0.5),                                       // бумага
    f => tone(f * 1.2, f * 0.6, 0.12, 0.38),                             // капля вниз
  ];
  const NOTES = [392, 440, 494, 523, 587, 659, 698, 784];               // G4–G5, мягкая гамма

  /* мешок голосов: весь набор в случайном порядке, на стыке наборов повтора нет */
  let bag = [], lastVoice = -1, lastNote = -1;
  function nextVoice() {
    if (!bag.length) {
      bag = VOICES.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
      if (bag[bag.length - 1] === lastVoice) [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    return (lastVoice = bag.pop());
  }
  function nextNote() {
    let n; do n = Math.floor(Math.random() * NOTES.length); while (n === lastNote);
    lastNote = n; return NOTES[n] * (0.99 + Math.random() * 0.02);
  }

  function tap() { if (!ready() || !gate()) return; VOICES[nextVoice()](nextNote()); }
  /* надел — вверх, снял — вниз; нота тоже каждый раз своя */
  function pop(up = true) {
    if (!ready() || !gate()) return;
    const f = nextNote() * 0.8;
    up ? tone(f, f * 1.45, 0.12, 0.55) : tone(f * 1.35, f * 0.95, 0.11, 0.45);
  }

  window.Snd = {
    get on() { return on; },
    toggle() { if (on) tap(); on = !on; localStorage.setItem('snd', on ? '1' : '0'); if (on) { unlock(); setTimeout(tap, 40); } return on; },   // щёлкает и при выключении
    tap, pop,
  };
})();
