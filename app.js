(() => {
  "use strict";
  const DATA = window.ROUTINES;
  const $ = (id) => document.getElementById(id);
  const el = {
    home: $("home"), play: $("play"), done: $("done"), list: $("routineList"),
    rIcon: $("rIcon"), step: $("step"), stage: $("stage"), name: $("name"), how: $("how"),
    card: $("card"), fig: $("fig"), pacer: $("pacer"), nextPill: $("nextPill"),
    switchPill: $("switchPill"), breathLbl: $("breathLbl"), count: $("count"),
    timerWrap: $("timerWrap"), timer: $("timer"), barFill: $("barFill"),
    runBtns: $("runBtns"), pauseBtns: $("pauseBtns"),
    pauseBtn: $("pauseBtn"), nextBtn: $("nextBtn"), resumeBtn: $("resumeBtn"), quitBtn: $("quitBtn")
  };

  const STAGE_FADE = 550; // ms, matches #stage transition in CSS
  const FIG_FADE = 450;   // ms, matches #fig transition in CSS
  const DONE_HOLD = 4000; // ms the "Routine complete" screen stays up

  // ---------- player state ----------
  let routine = null, idx = 0;
  let phase = "idle";       // idle | leadin | gap | run | done
  let paused = false;
  let phaseEnd = 0, phaseDur = 0, pausedRemain = 0;
  let switched = false;
  let raf = 0, token = 0, shownSecs = -1;

  const now = () => performance.now();
  const move = () => routine.moves[idx];
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  // ---------- screens ----------
  function show(screen) {
    for (const s of [el.home, el.play, el.done]) s.classList.toggle("on", s === screen);
  }

  function buildHome() {
    for (const r of DATA.list) {
      const b = document.createElement("button");
      b.className = "routine-btn";
      b.innerHTML = `<span class="ico" aria-hidden="true">${r.icon}</span><span class="label"></span><span class="len">${r.minutes} min</span>`;
      b.querySelector(".label").textContent = r.name;
      b.setAttribute("aria-label", `${r.name}, ${r.minutes} minutes`);
      b.addEventListener("click", () => start(r));
      el.list.appendChild(b);
    }
  }

  // ---------- rendering ----------
  function render() {
    const m = move();
    el.step.textContent = `${idx + 1} of ${routine.moves.length}`;
    el.name.textContent = m.name;
    el.how.textContent = m.how;
    el.fig.src = `figures/${m.fig}.svg`;
    el.fig.alt = m.name;
    el.fig.classList.remove("flip", "hide");
    el.switchPill.classList.remove("on");
    el.pacer.classList.toggle("on", !!m.breath);
    el.pacer.style.transform = "translate(-50%,-50%) scale(.55)";
    el.breathLbl.classList.remove("on");
    setTimer(m.secs);
    el.barFill.style.transform = "scaleX(0)";
  }

  function setTimer(secs) {
    if (secs !== shownSecs) { shownSecs = secs; el.timer.textContent = fmt(secs); }
  }

  // ---------- flow ----------
  function start(r) {
    audio.unlock();
    wake.acquire();
    routine = r; idx = 0; paused = false; token++;
    for (const m of r.moves) { const i = new Image(); i.src = `figures/${m.fig}.svg`; }
    el.rIcon.textContent = r.icon;
    setPausedUi(false);
    el.stage.classList.remove("out");
    render();
    show(el.play);
    enter("leadin", DATA.leadInSecs * 1000);
    el.count.classList.add("on");
    loop();
  }

  function enter(p, durMs) {
    phase = p; phaseDur = durMs; phaseEnd = now() + durMs; switched = false;
  }

  function goTo(i, { sound = false } = {}) {
    if (sound) audio.swoop();
    const my = ++token;
    idx = i;
    el.nextPill.classList.remove("on");
    el.count.classList.remove("on");
    el.stage.classList.add("out");
    // the gap starts counting once the new move has faded in
    enter("gap", STAGE_FADE + DATA.gapSecs * 1000);
    setTimeout(() => {
      if (my !== token) return;
      render();
      el.stage.classList.remove("out");
      el.nextPill.textContent = `Next up · ${DATA.gapSecs}`;
      el.nextPill.classList.add("on");
    }, STAGE_FADE);
  }

  function advance(auto) {
    if (idx >= routine.moves.length - 1) finish(auto);
    else goTo(idx + 1, { sound: auto });
  }

  function startRun() {
    el.nextPill.classList.remove("on");
    el.count.classList.remove("on");
    enter("run", move().secs * 1000);
  }

  function finish(auto) {
    if (auto) audio.swoop();
    phase = "done"; token++;
    cancelAnimationFrame(raf);
    wake.release();
    show(el.done);
    const my = token;
    setTimeout(() => { if (my === token) { phase = "idle"; routine = null; show(el.home); } }, 1000 + DONE_HOLD);
  }

  function quit() {
    token++; phase = "idle"; paused = false; routine = null;
    cancelAnimationFrame(raf);
    wake.release();
    show(el.home);
  }

  function pause() {
    if (paused || !["leadin", "gap", "run"].includes(phase)) return;
    paused = true;
    pausedRemain = Math.max(0, phaseEnd - now());
    cancelAnimationFrame(raf);
    setPausedUi(true);
  }

  function resume() {
    if (!paused) return;
    paused = false;
    phaseEnd = now() + pausedRemain;
    setPausedUi(false);
    wake.acquire();
    audio.unlock();
    loop();
  }

  function setPausedUi(p) {
    el.timerWrap.classList.toggle("dim", p);
    el.runBtns.classList.toggle("off", p);
    el.pauseBtns.classList.toggle("off", !p);
  }

  function switchSides() {
    audio.swoop();
    el.fig.classList.add("hide");
    setTimeout(() => { el.fig.classList.toggle("flip"); el.fig.classList.remove("hide"); }, FIG_FADE);
    el.switchPill.classList.add("on");
    const my = token;
    setTimeout(() => { if (my === token) el.switchPill.classList.remove("on"); }, 2600);
  }

  // ---------- breathing pacer ----------
  function updatePacer(m, elapsedS) {
    const pattern = m.breath;
    const cycle = pattern.reduce((a, [, s]) => a + s, 0);
    let t = elapsedS % cycle, scale = 0.55, label = "";
    for (const [lbl, s] of pattern) {
      if (t < s) {
        const k = 0.5 - Math.cos(Math.PI * (t / s)) / 2; // eased 0..1
        label = lbl;
        if (lbl.startsWith("Breathe in")) scale = 0.55 + 0.45 * k;
        else if (lbl.startsWith("Breathe out")) scale = 1 - 0.45 * k;
        else scale = 1;
        break;
      }
      t -= s;
    }
    el.pacer.style.transform = `translate(-50%,-50%) scale(${scale.toFixed(4)})`;
    if (el.breathLbl.textContent !== label) el.breathLbl.textContent = label;
    el.breathLbl.classList.add("on");
  }

  // ---------- main loop ----------
  function loop() {
    cancelAnimationFrame(raf);
    const frame = () => {
      if (paused || !routine || phase === "done" || phase === "idle") return;
      const rem = phaseEnd - now();
      if (phase === "leadin") {
        const n = Math.max(1, Math.ceil(rem / 1000));
        if (el.count.textContent !== String(n)) el.count.textContent = n;
        if (rem <= 0) startRun();
      } else if (phase === "gap") {
        const n = Math.max(1, Math.ceil(Math.min(rem, DATA.gapSecs * 1000) / 1000));
        const txt = `Next up · ${n}`;
        if (el.nextPill.textContent !== txt && !el.stage.classList.contains("out")) el.nextPill.textContent = txt;
        if (rem <= 0) startRun();
      } else if (phase === "run") {
        const m = move();
        const r = Math.max(0, rem);
        setTimer(Math.ceil(r / 1000));
        el.barFill.style.transform = `scaleX(${(1 - r / phaseDur).toFixed(4)})`;
        if (m.sides && !switched && r <= phaseDur / 2) { switched = true; switchSides(); }
        if (m.breath) updatePacer(m, (phaseDur - r) / 1000);
        if (rem <= 0) { advance(true); }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  // ---------- controls ----------
  el.pauseBtn.addEventListener("click", pause);
  el.resumeBtn.addEventListener("click", resume);
  el.quitBtn.addEventListener("click", quit);
  el.nextBtn.addEventListener("click", () => { if (routine && phase !== "done") advance(false); });

  // swipe right on the figure goes back one move
  let tx = 0, ty = 0;
  el.card.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  el.card.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (dx > 70 && Math.abs(dy) < 60 && routine && phase !== "done") {
      if (paused) { paused = false; setPausedUi(false); loop(); }
      goTo(Math.max(0, idx - 1));
    }
  }, { passive: true });

  // auto-pause when the app is hidden (power button, app switch); keep the screen awake again on return
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else if (routine && phase !== "done") wake.acquire();
  });

  // ---------- keep the screen awake ----------
  const wake = {
    lock: null,
    async acquire() {
      if (!("wakeLock" in navigator) || this.lock) return;
      try {
        this.lock = await navigator.wakeLock.request("screen");
        this.lock.addEventListener("release", () => { this.lock = null; });
      } catch (_) { this.lock = null; }
    },
    release() { if (this.lock) { this.lock.release().catch(() => {}); this.lock = null; } }
  };

  // ---------- the "swoop": a soft breath of wind, made in the browser ----------
  const audio = {
    ctx: null, noise: null,
    unlock() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.ctx = new AC();
          const len = Math.floor(this.ctx.sampleRate * 2.2);
          const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const d = buf.getChannelData(0);
          let b = 0; // brown-ish noise: softer than white noise
          for (let i = 0; i < len; i++) { b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = b * 3.5; }
          this.noise = buf;
        }
        if (this.ctx.state === "suspended") this.ctx.resume();
      } catch (_) { /* sound is optional */ }
    },
    swoop() {
      const c = this.ctx;
      if (!c || !this.noise) return;
      const t = c.currentTime + 0.02, dur = 1.8;
      const src = c.createBufferSource(); src.buffer = this.noise;
      const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.8;
      bp.frequency.setValueAtTime(260, t);
      bp.frequency.exponentialRampToValueAtTime(950, t + dur * 0.45);
      bp.frequency.exponentialRampToValueAtTime(320, t + dur);
      const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1600;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.5, t + dur * 0.45);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      src.connect(bp).connect(lp).connect(g).connect(c.destination);
      src.start(t); src.stop(t + dur + 0.05);
    }
  };

  // ---------- offline support ----------
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (_) {}
  }

  buildHome();
})();
