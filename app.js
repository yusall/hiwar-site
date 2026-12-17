document.documentElement.classList.add("js");
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  const calm = () => reduceMQ.matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const G = window.gsap;
  const hasG = !!(G && window.ScrollTrigger);
  if (hasG) G.registerPlugin(ScrollTrigger, ...(window.SplitText ? [SplitText] : []));

  const announce = (root, text) => { const l = $("[data-live]", root); if (l) l.textContent = text; };
  const showOne = (els, key, attr = "k") => els.forEach(e => e.classList.toggle("is-on", e.dataset[attr] === key));
  const now = () => performance.now() / 1000;
  const frame = () => new Promise(r => requestAnimationFrame(r));

  /* One voice at a time: every demo registers a halt() that stops it and leaves it calm.
     register() returns claim(), which a demo calls before it starts anything with sound. */
  const halts = [];
  const register = halt => { halts.push(halt); return () => halts.forEach(h => { if (h !== halt) h(); }); };
  const haltAll = () => halts.forEach(h => h());

  /* One sequence at a time per demo. Starting a new one cancels the old one at its next pause. */
  const STOP = Symbol("stop");
  function runner() {
    let id = 0;
    return {
      start(fn) {
        const my = ++id;
        const alive = () => my === id;
        const guard = () => { if (!alive()) throw STOP; };
        const sleep = ms => new Promise((res, rej) => setTimeout(() => (alive() ? res() : rej(STOP)), ms));
        return Promise.resolve().then(() => fn({ alive, guard, sleep })).catch(e => { if (e !== STOP) console.error(e); });
      },
      stop() { id++; }
    };
  }

  /* The real recordings (Ustādh Adam, Sara, Zayd), measured offline as loudness every 20 ms (0 to z).
     The voice shape follows these when sound is off, and the live analyser when it is on. */
  const ENV = {
    "adam-ismi": "0000bcjvricbbba8oroonlnpqqqqoqwzxxvrnkifdcbaaa9887888d6422111100000000016cacb9abfyztrqrpopppnjheb7321110000cqvwqdbaabcb6dqqolljijkjkjgd93111100000000001hkjgeeotsroopmmlmlkjjigc7222111ckljmvwvuqpnmrssooooppppqpoonnnoononnkggeeba998764222110000000",
    "adam-kayfa": "0cgwzvuvvuri869ozunkkikkigtwvvvvuskilkih621c9bedb986",
    "adam-kayfa-word": "01dbbvzxxwvurnje8433458ffdb9754300",
    "adam-haluki": "0boooztprttuqoltxoc22a557ceca753221111100",
    "sara-wrong": "004xsniggefjeivxxxxwrjjjjieltvzxwwurljaehgfb964000",
    "adam-nearly": "00iosuvxzyxwvvuuspkjiiihfc9875433211100000000000000000002aedb9axzwvrstspjc943hrwsdbcccca9qrqlmjfec9632111100000000000000022388sywtrpoppsqqrrrppoooopopooonjhecb977642211110000",
    "sara-right": "00002owqmeeeegfgwzzvttsjedefdjtzyvvqplf8efec978754322100000",
    "adam-ahsanti": "00006kpkjiihgd832223nztwupsstp549gtrppld42234kmlgffggg9cb976555522111100000000000007ddb96a7alzrnlla534466646hnsvyungghjhfeb9751114344332211100000000000",
    "zayd-hello": "012htyuromnmnpvspnjjklmlkkhcbca9kkkjjhfcacbca987666666666666566666667cizzytxvvutpjdcdedcoomllmklmijiiffdb77766776669aiossronnkgdcfsvsrqqokhfdcb88a987777777777777777666dqzyvonljlliabfnpysqsqmkki889bfoijjjmnmlifdca8899998876221110000"
  };
  const envAt = (k, t) => {
    const s = ENV[k], i = Math.max(0, t * 50), a = Math.floor(i);
    const x = parseInt(s[a] || "0", 36), y = parseInt(s[a + 1] || "0", 36);
    return (x + (y - x) * (i - a)) / 35;
  };

  /* ---------- Audio: plays only after a tap ---------- */
  const audio = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    const url = k => "audio/" + k + ".mp3";
    const raw = {}, bufs = {};
    let ctx = null, current = null, resuming = null;
    const fetchRaw = k => (raw[k] = raw[k] || fetch(url(k)).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error("audio " + r.status)))).catch(e => { delete raw[k]; throw e; }));
    // iPhone: Web Audio is silenced by the ring/silent switch unless the page asks for media playback,
    // which has to happen before the context is made. Older iPhones also need a media element playing.
    const setPlayback = () => { try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} };
    setPlayback();
    let keepAlive = null;
    function wakeMedia() {
      try {
        if (!keepAlive) { keepAlive = new Audio("audio/silence.mp3"); keepAlive.loop = true; keepAlive.preload = "auto"; keepAlive.setAttribute("playsinline", ""); }
        const p = keepAlive.play(); if (p && p.catch) p.catch(() => {});
      } catch (e) {}
    }
    function unlock() {
      if (!AC) return null;
      setPlayback();
      wakeMedia();
      if (!ctx) {
        ctx = new AC();
        const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource();
        s.buffer = b; s.connect(ctx.destination); s.start(0);
        // Decode whatever has been fetched already, so the first tap does not wait for it
        Object.keys(raw).forEach(k => buffer(k).catch(() => {}));
      }
      if (ctx.state !== "running") resuming = ctx.resume();
      return ctx;
    }
    // Resolves once the context is running (or after 700 ms, so a stuck context never blocks a demo)
    const running = () => (!ctx || ctx.state === "running" || !resuming) ? Promise.resolve()
      : Promise.race([resuming.catch(() => {}), new Promise(r => setTimeout(r, 700))]);
    async function buffer(k) {
      if (bufs[k]) return bufs[k];
      const ab = await fetchRaw(k);
      bufs[k] = await new Promise((res, rej) => ctx.decodeAudioData(ab.slice(0), res, rej));
      return bufs[k];
    }
    function stop() { if (current) current.kill(); current = null; }
    async function play(k, from = 0, to = null) {
      stop();
      const me = { kill() {} };
      current = me;
      const c = unlock();
      if (!c) { // Very old browsers: a plain audio element, no analyser
        const el = new Audio(url(k));
        el.currentTime = from;
        me.kill = () => el.pause();
        await el.play();
        return { analyser: null, time: () => el.currentTime, ended: new Promise(r => { el.onpause = r; el.onended = r; }) };
      }
      const buf = await buffer(k);
      await running();
      if (current !== me) return null;
      const src = c.createBufferSource(), an = c.createAnalyser(), g = c.createGain();
      an.fftSize = 256; an.smoothingTimeConstant = 0.5;
      src.buffer = buf; src.connect(g); g.connect(an); an.connect(c.destination);
      const t0 = c.currentTime + 0.04, dur = Math.max(0.05, Math.min(buf.duration, to == null ? buf.duration : to) - from);
      // Short fades so a clip cut from a longer take never clicks at either end
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(1, t0 + 0.008);
      g.gain.setValueAtTime(1, t0 + dur - 0.015); g.gain.linearRampToValueAtTime(0, t0 + dur);
      src.start(t0, from, dur);
      me.kill = () => { try { src.stop(); } catch (e) {} };
      const ended = new Promise(r => { src.onended = () => { if (current === me) current = null; r(); }; });
      return { analyser: an, data: new Uint8Array(an.frequencyBinCount), time: () => from + Math.max(0, c.currentTime - t0), ended };
    }
    return {
      play, stop, unlock,
      sleep() { if (keepAlive) keepAlive.pause(); },
      // Fetched, decoded and the context running: resolves when a clip can start at once
      async prepare(k) { if (!unlock()) return; await buffer(k); await running(); },
      get unlocked() { return !!ctx; },
      warm(...keys) { keys.forEach(k => fetchRaw(k).catch(() => {})); }
    };
  })();
  document.addEventListener("visibilitychange", () => { if (document.hidden) { audio.stop(); audio.sleep(); haltAll(); } });

  /* ---------- Voice shape: rounded bars on a canvas ---------- */
  const shapes = new Set();
  let raf = 0;
  const loop = () => {
    raf = 0;
    const t = now();
    shapes.forEach(s => { if (!s.tick(t)) shapes.delete(s); });
    if (shapes.size) raf = requestAnimationFrame(loop);
  };
  const kick = s => { shapes.add(s); if (!raf) raf = requestAnimationFrame(loop); };
  const bell = (i, n) => { const c = (n - 1) / 2; return 0.3 + 0.7 * Math.exp(-Math.pow((i - c) / (n * 0.26), 2)); };

  function voiceShape(canvas, { color, bars = 41, gap = 0.5, onLevel } = {}) {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const lv = new Float32Array(bars);
    let W = 0, H = 0, dpr = 1, source = null, tint = color;
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      draw();
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = tint;
      const step = W / bars, bw = Math.max(2, Math.min(6, step * (1 - gap)));
      for (let i = 0; i < bars; i++) {
        const h = Math.max(bw, lv[i] * H), x = i * step + (step - bw) / 2, y = (H - h) / 2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, bw, h, bw / 2); else ctx.rect(x, y, bw, h);
        ctx.fill();
      }
    }
    const api = {
      set(fn, c) { source = fn; if (c) tint = c; kick(api); },
      idle() { source = null; kick(api); },
      tick(t) {
        let moving = false, sum = 0;
        for (let i = 0; i < bars; i++) {
          let target = source ? source(t, i, bars) : 0;
          if (calm() && source) target = 0.55 * bell(i, bars);
          const k = target > lv[i] ? 0.45 : 0.16;
          lv[i] += (target - lv[i]) * k;
          sum += lv[i];
          if (Math.abs(target - lv[i]) > 0.003) moving = true;
        }
        draw();
        if (onLevel) onLevel(source ? sum / bars : 0);
        if (!source && !moving && tint !== color) tint = color;
        return moving || (!!source && !calm());
      }
    };
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(canvas); else size();
    return api;
  }
  const envSource = (k, getT) => (t, i, n) => {
    const d = Math.abs(i - (n - 1) / 2);
    const flick = 0.82 + 0.18 * Math.sin(t * 23 + i * 1.9);
    return Math.min(1, envAt(k, getT() - d * 0.014) * bell(i, n) * flick * 1.1);
  };
  const liveSource = (h, back) => (t, i, n) => {
    if (i === 0) { h.analyser.getByteFrequencyData(h.data); h.live = h.data.some(v => v > 0); }
    // The analyser reads zero if the context stalled while the clip should be loud: use the measured loudness instead
    if (!h.live && back) { const v = back(t, i, n); if (v > 0.12) return v; }
    const c = (n - 1) / 2, d = Math.abs(i - c) / c;
    const bin = Math.min(h.data.length - 1, Math.floor(2 + d * 30));
    return Math.min(1, (h.data[bin] / 255) * 1.35 * (1 - d * 0.3));
  };
  // The live analyser whenever sound is playing, the measured loudness otherwise
  const sourceFor = (h, key, getT) => h && h.analyser ? liveSource(h, envSource(key, getT)) : envSource(key, getT);
  // Light up words in time; resolves when the line is done or the sequence is cancelled.
  async function follow(words, times, getT, total, ended, ctl, onLit) {
    let done = false;
    if (ended) ended.then(() => { done = true; });
    const w0 = now();
    while (ctl.alive()) {
      const t = getT();
      words.forEach((w, i) => { const on = t >= times[i] - 0.04; w.classList.toggle("lit", on); if (on && onLit) onLit(w); });
      // The wall clock backs up the audio clock, which can stall if the AudioContext is not running
      if (done || t >= total || now() - w0 > total + 1.5) break;
      await frame();
    }
    ctl.guard();
  }

  /* ---------- Magnetic, springy controls on fine pointers ---------- */
  if (hasG && finePointer) {
    $$("[data-magnetic]").forEach(el => {
      el.addEventListener("pointermove", e => {
        if (calm()) return;
        const r = el.getBoundingClientRect();
        const pull = Math.min(10, r.width * 0.12);
        const x = ((e.clientX - r.left) / r.width - 0.5) * 2 * pull;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 2 * pull * 0.7;
        G.to(el, { "--mx": x + "px", "--my": y + "px", duration: 0.35, ease: "power3.out", overwrite: "auto" });
      });
      el.addEventListener("pointerleave", () => G.to(el, { "--mx": "0px", "--my": "0px", duration: 0.7, ease: "elastic.out(1, 0.45)", overwrite: "auto" }));
    });
  }
  // A demo pressing its own control, so a passive visitor sees what a tap does.
  const ghostPress = el => { if (hasG && !calm()) G.fromTo(el, { "--s": 1 }, { "--s": 0.9, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" }); };

  // Gentle arrival for new elements. Under reduced motion it is a fade only.
  const arrive = (el, from = {}) => {
    if (!hasG) return;
    G.fromTo(el, calm() ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96, ...from },
      { opacity: 1, y: 0, scale: 1, duration: calm() ? 0.3 : 0.55, ease: "power3.out", clearProps: "transform,opacity" });
  };

  /* ================= Hero: Ustādh Adam speaks, you answer ================= */
  const talk = $(".talk");
  let heroStart = () => {};
  if (talk) {
    const run = runner();
    const claim = register(() => { run.stop(); settle(); });
    const thread = $(".thread", talk), list = $(".tlist", talk), first = $(".msg.first", talk);
    const hear = $(".hear", talk), mic = $(".mic", talk), again = $(".again", talk), pulse = $(".pulse", talk);
    const ring = $(".ring", talk);
    const states = $$(".st", talk), labels = $$(".ml", talk);
    const firstWords = $$(".w", first), firstTimes = firstWords.map(w => parseFloat(w.dataset.t) || 0);
    const CREAM = "#FFFBF3", SOFT = "rgba(255,251,243,.55)";
    let step = 0, pulseTween = null;

    const shape = voiceShape($(".vshape", talk), {
      color: CREAM,
      onLevel(l) { if (ring) { ring.style.opacity = l > 0.02 ? Math.min(1, 0.35 + l * 2.5) : 0; if (!calm()) ring.style.transform = `scale(${1 + l * 0.28})`; } }
    });
    const setState = s => showOne(states, s, "s");
    const setLabel = k => {
      showOne(labels, k);
      if (k === "listen") mic.setAttribute("aria-label", "Listening"); else if (k !== "done") mic.setAttribute("aria-label", "Answer in Arabic");
      if (pulseTween) { pulseTween.kill(); pulseTween = null; G && G.set(pulse, { opacity: 0, scale: 1 }); }
      if (k === "turn" && hasG && !calm()) pulseTween = G.fromTo(pulse, { opacity: 0.8, scale: 1 }, { opacity: 0, scale: 1.55, duration: 1.5, ease: "power2.out", repeat: -1 });
    };
    const scrollThread = () => {
      // Scroll by whole bubbles, so the top one is never cut in half
      const H = thread.clientHeight, total = list.scrollHeight;
      let over = 0;
      for (const m of $$(".msg", list)) { if (total - m.offsetTop <= H) { over = m.offsetTop; break; } over = m.offsetTop; }
      if (total <= H) over = 0;
      if (hasG) G.to(list, { y: -over, duration: calm() ? 0 : 0.6, ease: "power3.out" });
      else list.style.transform = `translateY(${-over}px)`;
    };
    const add = id => {
      const node = $("#" + id).content.firstElementChild.cloneNode(true);
      list.append(node);
      arrive(node);
      scrollThread();
      return node;
    };

    function reset() {
      audio.stop();
      $$(".msg:not(.first)", list).forEach(m => m.remove());
      if (hasG) G.set(list, { y: 0 });
      first.classList.remove("sync");
      firstWords.forEach(w => w.classList.remove("lit"));
      talk.classList.remove("finished", "listening");
      hear.setAttribute("aria-pressed", "false");
      shape.idle(); setState("idle"); setLabel("answer");
      step = 0;
    }

    // One bubble's line, lit word by word in time with its recording. With sound after a tap;
    // before that it plays silently, the shape following the clip's measured loudness.
    async function speakLine(ctl, m, sound, you) {
      const key = m.dataset.clip, end = parseFloat(m.dataset.end) || 2;
      const words = $$(".w", m), times = words.map(w => parseFloat(w.dataset.t) || 0);
      if (you) words.forEach(w => { w.style.opacity = 0; });
      else { m.classList.add("sync"); words.forEach(w => w.classList.remove("lit")); }
      setState(you ? "listen" : "speak");
      let h = null;
      if (sound) { try { h = await audio.play(key); } catch (e) { h = null; } ctl.guard(); }
      const t0 = now(), getT = h ? h.time : () => now() - t0;
      shape.set(sourceFor(h, key, getT), you ? SOFT : CREAM);
      const show = w => {
        if (!you || w.dataset.on) return;
        w.dataset.on = "1";
        if (hasG) G.fromTo(w, { opacity: 0, y: calm() ? 0 : 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" });
        else w.style.opacity = 1;
      };
      await follow(words, times, getT, end + 0.05, h && h.ended, ctl, show);
      words.forEach(w => { w.classList.add("lit"); show(w); });
      m.classList.remove("sync");
      shape.idle(); setState("idle");
    }

    // Sara's turn k (1: the slip, 2: the fix), then Ustādh Adam's reply
    async function turn(ctl, k, sound, auto) {
      audio.stop();
      // Drop bubbles left from this turn or later (repeated taps), and settle the earlier ones
      $$(".msg:not(.first)", list).slice((k - 1) * 2).forEach(m => m.remove());
      $$(".msg", list).forEach(m => { m.classList.remove("sync"); $$(".w", m).forEach(w => { w.classList.add("lit"); w.style.opacity = ""; }); });
      scrollThread();
      first.classList.remove("sync"); firstWords.forEach(w => w.classList.add("lit"));
      if (auto) ghostPress(mic);
      talk.classList.add("listening");
      setLabel("listen");
      announce(talk, "Listening");
      await ctl.sleep(450);
      const you = add(k === 1 ? "t-you-1" : "t-you-2");
      await speakLine(ctl, you, sound, true);
      const tick = $(".tick", you);
      if (tick && hasG) G.fromTo(tick, { scale: calm() ? 1 : 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2.2)" });
      await ctl.sleep(500);
      talk.classList.remove("listening");
      setLabel("answer");
      if (k === 1) you.classList.add("marked");
      step = k;
      await ctl.sleep(450);
      await speakLine(ctl, add(k === 1 ? "t-adam-1" : "t-adam-2"), sound, false);
      if (k === 2) { talk.classList.add("finished"); setLabel("done"); }
      else setLabel("turn");
    }

    // The whole exchange from a given point. pressed: the turn the visitor pressed the mic for, if any.
    async function exchange(ctl, from, sound, pressed = 0) {
      hear.setAttribute("aria-pressed", String(sound));
      if (from === 0) {
        await speakLine(ctl, first, sound, false);
        setLabel("turn");
        await ctl.sleep(sound ? 900 : 1500);
        from = 1;
      }
      for (let k = from; k <= 2; k++) {
        await turn(ctl, k, sound, k !== pressed);
        if (k === 1) await ctl.sleep(sound ? 1000 : 1600);
      }
      hear.setAttribute("aria-pressed", "false");
    }

    // Stop here and rest: every bubble readable, the mic or the finished state showing
    function settle() {
      audio.stop();
      $$(".msg.sync", list).forEach(m => m.classList.remove("sync"));
      $$(".msg .w", list).forEach(w => { w.classList.add("lit"); w.style.opacity = ""; });
      talk.classList.remove("listening");
      hear.setAttribute("aria-pressed", "false"); shape.idle(); setState("idle");
      setLabel(step >= 2 ? "done" : "turn");
      if (step >= 2) talk.classList.add("finished");
    }

    // The first visit plays the whole exchange once, silently. Any tap takes over with sound.
    heroStart = () => run.start(async ctl => {
      await ctl.sleep(calm() ? 300 : 900);
      await exchange(ctl, 0, false);
    });

    hear.addEventListener("click", () => {
      if (hear.getAttribute("aria-pressed") === "true") {
        run.stop(); settle();
        return;
      }
      claim();
      audio.unlock();
      run.start(async ctl => { reset(); await exchange(ctl, 0, true); });
    });
    // Nothing keeps playing once the hero has scrolled away
    if ("IntersectionObserver" in window) {
      let seen = false;
      new IntersectionObserver(es => {
        const on = es.some(e => e.isIntersecting);
        if (on) seen = true;
        else if (seen) { seen = false; run.stop(); settle(); }
      }).observe(talk);
    }
    mic.addEventListener("click", () => {
      if (step >= 2) return;
      claim();
      audio.unlock();
      const hadFocus = document.activeElement === mic;
      run.start(async ctl => {
        $$(".msg.you .w", list).forEach(w => { w.style.opacity = ""; });
        await exchange(ctl, step + 1, true, step + 1);
        if (hadFocus) again.focus({ preventScroll: true });
      });
    });
    again.addEventListener("click", () => {
      claim();
      audio.unlock();
      run.start(async ctl => {
        reset();
        mic.focus({ preventScroll: true });
        await exchange(ctl, 0, true);
      });
    });
  }

  /* ================= Inside a lesson ================= */
  const lesson = $(".lesson");
  const scenes = [];
  if (lesson) {
    const panel = $(".panel", lesson);
    const claim = register(() => scenes.forEach(s => s.halt()));

    // Each scene plays one short moment, then rests with a replay button.
    function scene(el, play, reset) {
      const run = runner(), replay = $(".replay", el);
      const s = {
        el,
        play(sound = false) {
          replay.classList.remove("ready");
          return run.start(async ctl => {
            ctl.sound = sound;
            reset();
            await play(ctl);
            replay.classList.add("ready");
          });
        },
        stop() { run.stop(); audio.stop(); },
        // Halted by another demo: back to the calm resting state, replay ready
        halt() { run.stop(); reset(); replay.classList.add("ready"); },
        run
      };
      replay.addEventListener("click", () => { claim(); audio.stop(); audio.unlock(); s.play(true); });
      scenes.push(s);
      return s;
    }

    /* 1. Tap a word to hear it */
    const wordsEl = $(".scene.words", lesson);
    if (wordsEl) {
      const gws = $$(".gw", wordsEl), finger = $(".finger", wordsEl);
      const shape = voiceShape($(".vshape", wordsEl), { color: "#1B3DA8", bars: 25, gap: 0.45 });
      const openOnly = gw => gws.forEach(g => g.classList.toggle("open", g === gw));
      const sayWord = async (ctl, b, withSound) => {
        const k = b.dataset.k || "adam-kayfa", from = parseFloat(b.dataset.from), to = parseFloat(b.dataset.to);
        let h = null;
        if (withSound) { try { h = await audio.play(k, from, to); } catch (e) { h = null; } ctl.guard(); }
        const t0 = now(), getT = h ? h.time : () => from + now() - t0;
        shape.set(sourceFor(h, k, getT));
        const w0 = now();
        while (ctl.alive() && getT() < to && now() - w0 < to - from + 1.5) await frame();
        ctl.guard();
        shape.idle();
      };
      const place = b => {
        const r = b.getBoundingClientRect(), p = wordsEl.getBoundingClientRect();
        return { x: r.left - p.left + r.width / 2, y: r.top - p.top + r.height * 0.62 };
      };
      const s = scene(wordsEl, async ctl => {
        await ctl.sleep(500);
        for (const gw of gws) {
          const b = $(".gb", gw);
          if (hasG && !calm()) {
            const at = place(b);
            G.set(finger, { x: at.x + 26, y: at.y + 40, opacity: 0, scale: 1.25 });
            G.to(finger, { x: at.x, y: at.y, opacity: 1, duration: 0.55, ease: "power3.out" });
            await ctl.sleep(560);
            G.to(finger, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" });
            ghostPress(b);
          }
          openOnly(gw);
          await sayWord(ctl, b, !!ctl.sound);
          await ctl.sleep(900);
        }
        if (hasG) G.to(finger, { opacity: 0, duration: 0.3 });
        await ctl.sleep(400);
      }, () => { openOnly(null); shape.idle(); if (hasG) G.set(finger, { opacity: 0 }); });
      wordsEl.addEventListener("click", e => {
        const b = e.target.closest(".gb");
        if (!b) return;
        claim();
        audio.unlock();
        s.run.start(async ctl => {
          if (hasG) G.to(finger, { opacity: 0, duration: 0.2 });
          openOnly(b.parentElement);
          announce(panel, b.getAttribute("aria-label").replace(". Hear it", ""));
          await sayWord(ctl, b, true);
          $(".replay", wordsEl).classList.add("ready");
        });
      });
      document.addEventListener("keydown", e => { if (e.key === "Escape") openOnly(null); });
    }

    /* 2. The notebook keeps it */
    const book = $(".scene.book", lesson);
    if (book) {
      const fresh = $(".brow.fresh", book), others = $$(".brow:not(.fresh)", book), n = $(".n", book);
      scene(book, async ctl => {
        await ctl.sleep(450);
        const before = others.map(r => r.getBoundingClientRect().top);
        fresh.hidden = false;
        n.textContent = "3";
        if (hasG) {
          others.forEach((r, i) => { const dy = before[i] - r.getBoundingClientRect().top; if (dy && !calm()) G.from(r, { y: dy, duration: 0.7, ease: "power3.out" }); });
          G.fromTo(fresh, calm() ? { opacity: 0 } : { opacity: 0, y: -28, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" });
          G.fromTo(fresh, { backgroundColor: "rgba(27,61,168,.12)" }, { backgroundColor: "rgba(27,61,168,0)", duration: 1.6, delay: 0.5, ease: "power1.out" });
          if (!calm()) G.fromTo(n, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out", delay: 0.15 });
        }
        await ctl.sleep(1500);
      }, () => { fresh.hidden = true; n.textContent = "2"; if (hasG) G.set([fresh, ...others, n], { clearProps: "all" }); });
    }

    /* 3. Chapter by chapter: the path fills in, then the banner moves on to the next chapter */
    const path = $(".scene.path", lesson);
    if (path) {
      const stops = $$(".stop", path), texts = $$("text", path);
      const banners = $$(".bn", path), labels = $$(".cl", path);
      const segs = $$(".seg", path).map(s => {
        const on = s.cloneNode();
        on.setAttribute("class", "segon");
        s.after(on);
        const len = on.getTotalLength();
        on.style.strokeDasharray = len;
        on.style.strokeDashoffset = len;
        return { el: on, len };
      });
      const mark = at => {
        stops.forEach((s, i) => { s.classList.toggle("done", i < at); s.classList.toggle("now", i === at); });
        texts.forEach((t, i) => { t.classList.toggle("done", i < at); t.classList.toggle("now", i === at); });
      };
      const chapter = (c, animate) => {
        showOne(labels, String(c), "c");
        const [a, b] = banners;
        if (!hasG) { a.style.opacity = c === 2 ? 1 : 0; b.style.opacity = c === 3 ? 1 : 0; return; }
        G.killTweensOf(banners);
        if (!animate) { G.set(a, { xPercent: c === 2 ? 0 : -100, opacity: 1 }); G.set(b, { xPercent: c === 3 ? 0 : 100, opacity: 1 }); return; }
        if (calm()) { G.set(banners, { xPercent: 0 }); G.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.5 }); G.to(a, { opacity: 0, duration: 0.5 }); return; }
        G.to(a, { xPercent: -100, duration: 0.9, ease: "expo.inOut" });
        G.fromTo(b, { xPercent: 100 }, { xPercent: 0, duration: 0.9, ease: "expo.inOut" });
        G.fromTo(labels[1].children, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.35, ease: "power3.out" });
      };
      const pop = s => { if (hasG && !calm()) G.fromTo($(".sg", s), { scale: 0.6 }, { scale: 1, duration: 0.6, ease: "back.out(2.6)" }); };
      scene(path, async ctl => {
        await ctl.sleep(450);
        for (let i = 0; i < segs.length; i++) {
          const sg = segs[i];
          if (hasG && !calm()) G.to(sg.el, { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" });
          else sg.el.style.strokeDashoffset = 0;
          await ctl.sleep(calm() ? 220 : 580);
          mark(i + 1);
          pop(stops[i]); pop(stops[i + 1]);
          await ctl.sleep(220);
        }
        await ctl.sleep(450);
        pop(stops[stops.length - 1]);
        chapter(3, true);
        announce(panel, "Chapter 2 done. Next, chapter 3: the house.");
        await ctl.sleep(1100);
      }, () => {
        segs.forEach(s => { if (hasG) G.killTweensOf(s.el); s.el.style.strokeDashoffset = s.len; });
        mark(0);
        chapter(2, false);
      });
    }
  }

  /* ================= Call Zayd ================= */
  const call = $(".call");
  if (call) {
    const run = runner();
    const claim = register(() => { if (call.dataset.state === "ring" || call.dataset.state === "live") end(false); else run.stop(); });
    const callb = $(".callb", call), endb = $(".endb", call), clock = $(".clock", call);
    const cstates = $$(".cs", call), btnLabels = $$(".cbl", call), rings = $$(".cring", call);
    const arWords = $$(".car .w", call), enWords = $$(".cen .w", call);
    const shape = voiceShape($(".cshape", call), { color: "#FFFBF3", bars: 31 });
    let timer = 0, ringTl = null;
    const set = s => { call.dataset.state = s; showOne(cstates, s, "s"); };
    const stopClock = () => { clearInterval(timer); timer = 0; };
    const clearRings = () => { if (ringTl) ringTl.kill(); ringTl = null; if (hasG) G.set(rings, { opacity: 0, scale: 1 }); };
    const hideWords = () => [...arWords, ...enWords].forEach(w => { w.style.opacity = 0; w.style.transform = ""; delete w.dataset.on; });
    const reveal = (w, dur) => {
      if (hasG) G.fromTo(w, { opacity: 0, y: calm() ? 0 : 8 }, { opacity: 1, y: 0, duration: dur, ease: "power3.out" });
      else w.style.opacity = 1;
    };

    function end(refocus) {
      run.stop(); audio.stop(); stopClock(); clearRings(); shape.idle();
      set("ended");
      showOne(btnLabels, "again");
      announce(call, "Call ended");
      if (refocus) setTimeout(() => callb.focus({ preventScroll: true }), 60);
    }

    let autoCall = false;
    const allWords = [...arWords, ...enWords], wordTimes = allWords.map(w => parseFloat(w.dataset.t) || 0);
    callb.addEventListener("click", () => {
      const hadFocus = document.activeElement === callb;
      const sound = !autoCall;   // a real tap plays Zayd's voice; the one silent play on scroll does not
      autoCall = false;
      if (sound) { claim(); audio.unlock(); }
      const ready = sound ? audio.prepare("zayd-hello").catch(() => {}) : null;
      run.start(async ctl => {
        stopClock(); hideWords(); shape.idle();
        set("ring");
        announce(call, "Calling Zayd");
        if (hadFocus) endb.focus({ preventScroll: true });
        if (hasG && !calm()) {
          ringTl = G.timeline({ repeat: -1 });
          rings.forEach((r, i) => ringTl.fromTo(r, { opacity: 0.7, scale: 1 }, { opacity: 0, scale: 1.7, duration: 1.4, ease: "power2.out" }, i * 0.45));
        }
        await ctl.sleep(2000);
        // Keep ringing until the voice is ready, so it is never skipped (gives up after 5 s)
        if (ready) await Promise.race([ready, ctl.sleep(5000)]);
        ctl.guard();
        clearRings();
        set("live");
        let secs = 0; clock.textContent = "0:00";
        timer = setInterval(() => { secs++; clock.textContent = "0:" + String(secs).padStart(2, "0"); }, 1000);
        await ctl.sleep(500);
        let h = null;
        if (sound) { try { h = await audio.play("zayd-hello"); } catch (e) { h = null; } ctl.guard(); }
        const t0 = now(), getT = h ? h.time : () => now() - t0;
        shape.set(sourceFor(h, "zayd-hello", getT));
        announce(call, "Zayd: Ahlan ya Sara. Hello Sara, I’m Zayd. What would you like to ask?");
        await follow(allWords, wordTimes, getT, 4.6, h && h.ended, ctl, w => { if (!w.dataset.on) { w.dataset.on = "1"; reveal(w, 0.4); } });
        allWords.forEach(w => { if (!w.dataset.on) { w.dataset.on = "1"; reveal(w, 0.3); } });
        shape.idle();
        await ctl.sleep(2600);
        end(document.activeElement === endb);
      });
    });
    endb.addEventListener("click", () => end(true));
    // The first time the card comes into view it plays the call once by itself, silently. A tap on Call plays it with sound.
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect();
        if (call.dataset.state !== "idle") return;
        setTimeout(() => { if (call.dataset.state === "idle") { ghostPress(callb); autoCall = true; callb.click(); } }, 500);
      }, { rootMargin: "0px 0px -30% 0px", threshold: 0.35 });
      io.observe(call);
    }
  }

  /* ================= Motion: smooth scroll, kinetic type, pinned lesson ================= */
  function lessonStacked() {
    lesson.classList.add("stacked");
    $$(".beat", lesson).forEach(b => {
      const sc = $(`.scene[data-b="${b.dataset.b}"]`, lesson);
      if (sc) sc.prepend(...$$("h2, .bline", b));
    });
    scenes.forEach(s => {
      if (!("IntersectionObserver" in window)) { s.play(); return; }
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); s.play(); } }, { threshold: 0.5 });
      io.observe(s.el);
    });
  }

  // The hero starts hidden in CSS (html.js:not(.go)) so it cannot flash before the intro; this lets it show
  const reveal = () => document.documentElement.classList.add("go");

  function setupMotion() {
    if (!hasG || calm() || innerHeight < 640) {
      if (lesson) lessonStacked();
      reveal();
      heroStart();
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    // Headings rise word by word from behind their line. English only: Arabic is never split.
    const split = (el, vars) => window.SplitText
      ? SplitText.create(el, { type: "words,lines", mask: "lines", linesClass: "line", autoSplit: true, onSplit: self => vars(self.words) })
      : null;

    // Hero entrance, then Adam begins
    const h1 = $(".hero h1");
    const intro = G.timeline({ defaults: { ease: "expo.out" } });
    split(h1, words => G.from(words, { yPercent: 110, duration: 1.1, stagger: 0.07, ease: "expo.out", delay: 0.1 }));
    intro.fromTo(".lead", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, clearProps: "transform,opacity" }, 0.45)
         .fromTo(".talk", { opacity: 0, y: 40, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 1.2, transformOrigin: "50% 0%", clearProps: "transform,opacity" }, 0.3)
         .from(".talk .face, .talk .who", { opacity: 0, x: -12, duration: 0.8, stagger: 0.08, clearProps: "transform,opacity" }, 0.6);
    reveal();   // the tweens above already hold both at opacity 0, so the CSS hold can go
    heroStart();

    // Other headings play as they come into view
    $$(".calls h2, .end h2").forEach(h => split(h, words => G.from(words, {
      yPercent: 110, duration: 1, stagger: 0.06, ease: "expo.out",
      scrollTrigger: { trigger: h, start: "top 85%", once: true }
    })));

    // The lesson. On touch screens it is three plain cards in the normal scroll: a pin that holds and
    // snaps the page eats taps on iPhone. With a mouse or trackpad it is pinned, one beat per screen.
    if (lesson && !finePointer) {
      lessonStacked();
      $$(".scene", lesson).forEach(el => G.from(el, {
        opacity: 0, y: 40, duration: 0.9, ease: "expo.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      }));
    } else if (lesson) {
      lesson.classList.add("pinned");
      const beats = $$(".beat", lesson), sceneEls = scenes.map(s => s.el), railFill = $(".rail i", lesson);
      const beatSplits = beats.map(b => split($("h2", b), () => null));
      const wideMQ = matchMedia("(min-width: 64rem)");
      const wide = () => wideMQ.matches;
      let active = -1;
      const go = i => {
        if (i === active) return;
        const prev = active;
        active = i;
        beats.forEach((b, k) => b.classList.toggle("is-on", k === i));
        const sp = beatSplits[i];
        if (sp && sp.words) G.fromTo(sp.words, { yPercent: wide() ? 40 : 110, opacity: wide() ? 0.4 : 1 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "expo.out", overwrite: true });
        if (prev >= 0) {
          scenes[prev].stop();
          G.to(sceneEls[prev], { opacity: 0, y: i > prev ? -30 : 30, duration: 0.45, ease: "power2.in", overwrite: true, onComplete: () => { if (active !== prev) sceneEls[prev].classList.remove("is-on"); } });
        }
        sceneEls[i].classList.add("is-on");
        G.fromTo(sceneEls[i], { opacity: 0, y: prev < 0 ? 0 : (i > prev ? 40 : -40) }, { opacity: 1, y: 0, duration: 0.7, delay: prev < 0 ? 0 : 0.25, ease: "expo.out", overwrite: true });
        scenes[i].play();
      };
      sceneEls.forEach((el, k) => { if (k) { el.classList.remove("is-on"); } });
      G.from($(".panel", lesson), {
        opacity: 0, y: 60, scale: 0.97, duration: 1.1, ease: "expo.out",
        scrollTrigger: { trigger: lesson, start: "top 75%", once: true }
      });
      ScrollTrigger.create({
        trigger: $(".lpin", lesson),
        start: "top top",
        end: () => "+=" + window.innerHeight * 3,
        pin: true,
        anticipatePin: 1,
        onEnter: () => { if (active < 0) go(0); },
        onUpdate: self => {
          const p = self.progress;
          if (railFill) railFill.style.transform = wide() ? `scaleY(${p})` : `scaleX(${p})`;
          if (active >= 0 || p > 0) go(Math.min(2, Math.floor(p * 3)));
        }
      });
      // Play the first beat as soon as the lesson is mostly on screen, before the pin starts
      ScrollTrigger.create({ trigger: lesson, start: "top 55%", once: true, onEnter: () => { if (active < 0) go(0); } });
    }

    // The call panel settles into place
    G.from(".call", { opacity: 0, y: 50, scale: 0.97, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".calls", start: "top 75%", once: true } });

    // Coming soon: حِوَار arrives as one whole word, then the links
    G.from(".end-ar", { opacity: 0, yPercent: 25, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".end", start: "top 80%", once: true } });
    G.from(".follow li", { opacity: 0, y: 20, duration: 0.8, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: ".follow", start: "top 92%", once: true } });

    document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]) : Promise.resolve();
  fontsReady.then(setupMotion).catch(e => { reveal(); console.error(e); });
  // Preload lightly: the hero's clips on the first interaction, the others as their section nears the screen
  const heroClips = ["adam-ismi", "sara-wrong", "adam-nearly", "sara-right", "adam-ahsanti", "adam-kayfa", "adam-kayfa-word", "adam-haluki", "zayd-hello"];
  const firstTouch = () => { audio.warm(...heroClips); ["pointerdown", "keydown"].forEach(ev => removeEventListener(ev, firstTouch, true)); };
  ["pointerdown", "keydown"].forEach(ev => addEventListener(ev, firstTouch, true));
  if ("IntersectionObserver" in window) {
    [[".lesson", ["adam-kayfa", "adam-kayfa-word", "adam-haluki"]], [".calls", ["zayd-hello"]]].forEach(([sel, keys]) => {
      const el = $(sel); if (!el) return;
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); audio.warm(...keys); } }, { rootMargin: "0px 0px 60% 0px" });
      io.observe(el);
    });
  }
  reduceMQ.addEventListener && reduceMQ.addEventListener("change", () => location.reload());
  window.hiwarReady = true;
})();
