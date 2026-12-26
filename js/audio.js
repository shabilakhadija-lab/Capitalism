/* Backsound & efek suara disintesis dengan WebAudio (tanpa file audio). */
const Snd = (() => {
  let ac, master, timers = [], nodes = [], mode = null, muted = false;
  const f = n => 440 * Math.pow(2, (n - 69) / 12);
  function init() {
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = muted ? 0 : .6; master.connect(ac.destination); }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { ac = null; }
  }
  function tone(freq, dur, type = 'square', vol = .1, when = 0, slide) {
    if (!ac) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  function noise(dur, vol, freq = 1500, when = 0, loop = false) {
    if (!ac) return;
    const b = ac.createBuffer(1, ac.sampleRate * 1, ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = b; s.loop = loop; flt.type = 'bandpass'; flt.frequency.value = freq; g.gain.value = vol;
    s.connect(flt); flt.connect(g); g.connect(master); const t = ac.currentTime + when; s.start(t);
    if (!loop) { g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.stop(t + dur); } else nodes.push(s);
  }
  function stop() { timers.forEach(clearInterval); timers = []; nodes.forEach(n => { try { n.stop(); } catch (e) {} }); nodes = []; mode = null; }
  function drone(n, vol) {
    if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = f(n); l.type = 'lowpass'; l.frequency.value = 260; g.gain.value = vol;
    o.connect(l); l.connect(g); g.connect(master); o.start(); nodes.push(o);
  }
  /* intro: dengung gelap, detak jantung, melodi minor, desis TV */
  function news() {
    init(); if (mode === 'news') return; stop(); mode = 'news';
    drone(38, .13); drone(38.12, .13); drone(45, .07); noise(1, .012, 3000, 0, true);
    const mel = [62, 65, 69, 68, 65, 62, 61, 0, 62, 65, 70, 69, 65, 64, 62, 0]; let i = 0;
    const step = () => {
      tone(70, .18, 'sine', .5, 0, 40); tone(62, .18, 'sine', .35, .24, 38);
      const n = mel[i++ % mel.length]; if (n) { tone(f(n), 1.3, 'triangle', .16, .1); tone(f(n + 12), .9, 'sine', .04, .35); }
    };
    step(); timers.push(setInterval(step, 900));
  }
  /* permainan: chiptune bernuansa gamelan (tangga nada mirip pelog) */
  function play() {
    init(); if (mode === 'play') return; stop(); mode = 'play';
    const s = [62, 63, 65, 69, 70, 74, 75, 77], seq = [0,2,3,2,4,3,2,1, 0,2,3,5,4,3,2,-1, 3,4,5,7,6,5,4,3, 2,3,4,2,1,2,0,-1]; let i = 0;
    timers.push(setInterval(() => {
      const k = i % seq.length, n = seq[k];
      if (n >= 0) tone(f(s[n]), .22, 'square', .035);
      if (i % 4 === 0) tone(f([38, 38, 46, 45][(i >> 3) % 4]), .5, 'triangle', .16);
      if (i % 16 === 0) { tone(f(50), 1.8, 'sine', .14); tone(f(50) * 2.76, .9, 'sine', .025); }
      if (i % 2 === 1) noise(.04, .025, 7000);
      i++;
    }, 230));
  }
  const sfx = {
    klik: () => tone(520, .06, 'square', .07),
    uang: () => [988, 1319, 1568].forEach((v, i) => tone(v, .12, 'square', .08, i * .07)),
    bad: () => tone(220, .35, 'sawtooth', .13, 0, 70),
    good: () => [523, 659, 784, 1047].forEach((v, i) => tone(v, .14, 'triangle', .14, i * .08)),
    foto: () => { noise(.06, .25, 4000); noise(.08, .2, 2500, .09); },
    stempel: () => { tone(110, .2, 'square', .25, 0, 40); noise(.12, .2, 600); },
    sirene: () => { for (let i = 0; i < 6; i++) tone(i % 2 ? 620 : 880, .34, 'square', .09, i * .34); },
    ketik: () => noise(.025, .1, 3500),
  };
  function toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .6; return muted; }
  // senyapkan saat aplikasi di latar belakang
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
  return { init, news, play, stop, sfx, toggle };
})();
