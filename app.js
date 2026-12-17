(() => {
  window.hiwarReady = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const calm = () => reduce.matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* Timers a demo can cancel all at once */
  function timers() {
    let ids = [];
    return {
      at(ms, fn) { ids.push(setTimeout(fn, ms)); },
      clear() { ids.forEach(clearTimeout); ids = []; }
    };
  }

  /* Run once, when a demo first comes into view */
  function onView(el, fn, threshold = 0.45) {
    if (!("IntersectionObserver" in window)) { fn(); return; }
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { io.disconnect(); fn(); }
    }, { threshold });
    io.observe(el);
  }

  const announce = (root, text) => { const l = $("[data-live]", root); if (l) l.textContent = text; };
  const showOne = (els, key, attr = "k") => els.forEach(e => e.classList.toggle("is-on", e.dataset[attr] === String(key)));

  /* Ustādh Adam's voice. Never plays until pressed, and only one voice plays at a time. */
  const voices = new Set();
  function voice(audio, { onStart, onTick, onStop }) {
    let raf = 0;
    const loop = () => { onTick && onTick(audio.currentTime); raf = requestAnimationFrame(loop); };
    const end = () => { cancelAnimationFrame(raf); onStop && onStop(); };
    audio.addEventListener("playing", () => { cancelAnimationFrame(raf); loop(); onStart && onStart(); });
    audio.addEventListener("timeupdate", () => onTick && onTick(audio.currentTime));
    audio.addEventListener("pause", end);
    audio.addEventListener("ended", end);
    audio.addEventListener("error", end, true);
    const v = {
      play() {
        voices.forEach(o => o !== v && o.stop());
        try { audio.currentTime = 0; } catch (e) {}
        const p = audio.play();
        if (p && p.catch) p.catch(end);
      },
      stop() { if (!audio.paused) audio.pause(); },
      get busy() { return !audio.paused; }
    };
    voices.add(v);
    return v;
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) voices.forEach(v => v.stop()); });

  /* The lesson turn in the hero */
  const turn = $(".turn");
  if (turn) {
    const t = timers();
    const lines = $$(".tline", turn);
    const synced = $$(".wo", lines[0]).map(w => [w, parseFloat(w.dataset.t) || 0]);
    const hear = $(".hear", turn);
    const state = $(".tstate-t", turn);
    const mic = $(".mic", turn);
    const again = $(".again", turn);
    const hearT = $(".hear-t", turn);
    const heard = $$(".hline", turn);
    const labels = $$(".miclabel span", turn);
    let step = 0, busy = false;
    lines.forEach(l => $$(".wo", l).forEach((w, i) => w.style.setProperty("--i", i)));

    const showLine = k => lines.forEach((l, i) => {
      l.classList.toggle("is-on", i === k);
      l.classList.toggle("fresh", i === k && k > 0);
    });

    const v = voice($("audio", turn), {
      onStart() { turn.classList.add("speaking"); state.textContent = "Speaking"; lines[0].classList.add("sync"); },
      onTick(now) { synced.forEach(([w, s]) => w.classList.toggle("said", now >= s - 0.04)); },
      onStop() {
        turn.classList.remove("speaking");
        state.textContent = "Your teacher";
        lines[0].classList.remove("sync");
        hear.setAttribute("aria-pressed", "false");
      }
    });

    hear.addEventListener("click", () => {
      if (hear.getAttribute("aria-pressed") === "true") { v.stop(); hear.setAttribute("aria-pressed", "false"); return; }
      if (busy) return;
      if (!lines[0].classList.contains("is-on")) showLine(0);
      hear.setAttribute("aria-pressed", "true");
      v.play();
    });

    mic.addEventListener("click", () => {
      if (busy || step >= 2) return;
      busy = true;
      v.stop();
      const k = step + 1;
      const line = heard.find(h => h.dataset.k === String(k));
      const words = $$(".hw", line);
      heard.forEach(h => { h.classList.remove("is-on", "marked"); $$(".hw", h).forEach(w => w.classList.remove("on")); });
      turn.classList.add("listening");
      showOne(labels, "l");
      mic.setAttribute("aria-label", "Listening");
      announce(turn, "Listening");
      const gap = calm() ? 0 : 280;
      t.at(1500, () => {
        line.classList.add("is-on");
        words.forEach((w, i) => t.at(i * gap, () => w.classList.add("on")));
      });
      const heardAt = 1500 + words.length * gap + 300;
      t.at(heardAt, () => { turn.classList.remove("listening"); line.classList.add("marked"); });
      t.at(heardAt + 500, () => {
        step = k;
        turn.dataset.step = k;
        hearT.textContent = "Hear the first line again";
        showLine(k);
        announce(turn, "You said " + line.textContent + ". Ustādh Adam: " + lines[k].textContent);
        if (k === 1) {
          showOne(labels, "1");
          mic.setAttribute("aria-label", "Try again in Arabic");
        } else {
          showOne(labels, "none");
          const hadFocus = document.activeElement === mic;
          turn.classList.add("finished");
          if (hadFocus) setTimeout(() => again.focus({ preventScroll: true }), 130);
        }
        busy = false;
      });
    });

    again.addEventListener("click", () => {
      t.clear();
      v.stop();
      step = 0; busy = false;
      hearT.textContent = "Hear Ustādh Adam";
      turn.dataset.step = 0;
      turn.classList.remove("finished", "listening");
      heard.forEach(h => { h.classList.toggle("is-on", h.dataset.k === "0"); h.classList.remove("marked"); $$(".hw", h).forEach(w => w.classList.remove("on")); });
      showLine(0);
      showOne(labels, "0");
      mic.setAttribute("aria-label", "Answer in Arabic");
      announce(turn, "Back to the start");
      setTimeout(() => mic.focus({ preventScroll: true }), 170);
    });
  }

  /* 1. Tap a word to see what it means */
  $$(".words").forEach(d => {
    let touched = false;
    const set = (gw, on) => { gw.classList.toggle("open", on); $(".gb", gw).setAttribute("aria-expanded", String(on)); };
    d.addEventListener("click", e => {
      const b = e.target.closest(".gb");
      if (!b) return;
      touched = true;
      const gw = b.parentElement;
      set(gw, !gw.classList.contains("open"));
    });
    onView(d, () => setTimeout(() => { if (!touched) set($$(".gw", d)[1], true); }, 600));
  });

  /* 2. Hear the question, then answer it */
  const sayD = $(".say");
  if (sayD) {
    const t = timers();
    const hear = $(".hear2", sayD);
    const mic = $(".mic2", sayD);
    const words = $$(".sheard .hw", sayD);
    const labels = $$(".mic2label span", sayD);
    let busy = false;
    const v = voice($("audio", sayD), {
      onStart() { sayD.classList.add("speaking"); },
      onStop() { sayD.classList.remove("speaking"); hear.setAttribute("aria-pressed", "false"); }
    });
    hear.addEventListener("click", () => {
      if (hear.getAttribute("aria-pressed") === "true") { v.stop(); hear.setAttribute("aria-pressed", "false"); return; }
      hear.setAttribute("aria-pressed", "true");
      v.play();
    });
    mic.addEventListener("click", () => {
      if (busy) return;
      busy = true;
      v.stop();
      t.clear();
      sayD.classList.remove("done", "answering");
      words.forEach(w => w.classList.remove("on"));
      sayD.classList.add("listening");
      showOne(labels, "l");
      mic.setAttribute("aria-label", "Listening");
      announce(sayD, "Listening");
      const gap = calm() ? 0 : 300;
      t.at(1400, () => { sayD.classList.add("answering"); words.forEach((w, i) => t.at(i * gap, () => w.classList.add("on"))); });
      t.at(1400 + words.length * gap + 350, () => {
        sayD.classList.remove("listening");
        sayD.classList.add("done");
        showOne(labels, "1");
        mic.setAttribute("aria-label", "Answer again");
        announce(sayD, "You answered: أنا بخير. I’m well. Well said.");
        busy = false;
      });
    });
  }

  /* 3. A call with Ustādh Adam, who remembers your last lesson */
  const call = $(".call");
  if (call) {
    const t = timers();
    const status = $(".cs", call);
    const clock = $(".clock", call);
    const idle = $(".cline.idle", call);
    const lines = [$('.cline[data-k="s"]', call), $('.cline[data-k="l"]', call)];
    const words = $$(".wo", lines[0]);
    const start = $(".callb", call);
    const end = $(".endb", call);
    let secs = 0, tick = 0;
    const setClock = () => { clock.textContent = "00:" + String(Math.min(secs, 59)).padStart(2, "0"); };

    function hangUp(refocus) {
      t.clear();
      clearInterval(tick);
      call.classList.remove("live", "speaking", "listening");
      lines.forEach(l => l.classList.remove("is-on"));
      idle.classList.add("is-on");
      words.forEach(w => w.classList.remove("on"));
      status.textContent = "Up to 10 minutes a day";
      announce(call, "Call ended");
      if (refocus) setTimeout(() => start.focus({ preventScroll: true }), 170);
    }

    start.addEventListener("click", () => {
      const hadFocus = document.activeElement === start;
      secs = 0; setClock();
      call.classList.add("live");
      idle.classList.remove("is-on");
      status.textContent = "Calling";
      announce(call, "Calling Ustādh Adam");
      if (hadFocus) setTimeout(() => end.focus({ preventScroll: true }), 120);
      const pace = calm() ? 0 : 190;
      t.at(900, () => {
        tick = setInterval(() => { secs++; setClock(); }, 1000);
        call.classList.add("speaking");
        status.textContent = "On the call";
        lines[0].classList.add("is-on");
        words.forEach((w, i) => t.at(i * pace, () => w.classList.add("on")));
        announce(call, "Ustādh Adam: " + lines[0].textContent);
      });
      const listenAt = 900 + words.length * pace + 1000;
      t.at(listenAt, () => {
        call.classList.remove("speaking");
        call.classList.add("listening");
        status.textContent = "Your turn";
      });
      t.at(listenAt + 1600, () => {
        lines[0].classList.remove("is-on");
        lines[1].classList.add("is-on");
        announce(call, "You: نعم، غرفتي صغيرة. Yes, my room is small.");
      });
    });
    end.addEventListener("click", () => hangUp(true));
  }

  /* 4. The notebook fills, then a quick revision */
  const book = $(".book");
  if (book) {
    const t = timers();
    const rows = $$(".blist li", book);
    const count = $(".bcount", book);
    const start = $(".bstart", book);
    const back = $(".bback", book);
    const tiles = $$(".tile", book);
    const words = n => n === 1 ? "1 word needs a quick look" : n + " words need a quick look";
    let sel = null, right = 0, filled = false;

    if (!calm() && "IntersectionObserver" in window) {
      book.classList.add("filling");
      count.textContent = words(1);
      onView(book, () => {
        if (filled) return;
        rows.forEach((r, i) => t.at(250 + i * 420, () => { r.classList.add("in"); count.textContent = words(i + 1); }));
        t.at(250 + rows.length * 420 + 300, () => book.classList.remove("filling"));
      }, 0.4);
    }

    start.addEventListener("click", () => {
      t.clear();
      filled = true;
      book.classList.remove("filling", "finished");
      rows.forEach(r => r.classList.add("in"));
      tiles.forEach(x => { x.classList.remove("sel", "right", "wrong"); x.removeAttribute("aria-disabled"); });
      sel = null; right = 0;
      book.dataset.view = "match";
      announce(book, "Match each word to its meaning.");
      setTimeout(() => tiles[0].focus({ preventScroll: true }), 160);
    });

    $(".mgrid", book).addEventListener("click", e => {
      const tile = e.target.closest(".tile");
      if (!tile || tile.classList.contains("right")) return;
      if (!sel || sel === tile || sel.parentElement === tile.parentElement) {
        if (sel) sel.classList.remove("sel");
        sel = sel === tile ? null : tile;
        if (sel) sel.classList.add("sel");
        return;
      }
      const a = sel; sel = null;
      a.classList.remove("sel");
      if (a.dataset.p === tile.dataset.p) {
        [a, tile].forEach(x => { x.classList.add("right"); x.setAttribute("aria-disabled", "true"); });
        right++;
        const en = a.lang === "ar" ? tile : a, ar = a.lang === "ar" ? a : tile;
        if (right === tiles.length / 2) {
          book.classList.add("finished");
          announce(book, "Right. All three fixed for today.");
          setTimeout(() => back.focus({ preventScroll: true }), 220);
        } else {
          announce(book, "Right: " + ar.textContent + " means " + en.textContent + ".");
        }
      } else {
        [a, tile].forEach(x => { x.classList.remove("wrong"); void x.offsetWidth; x.classList.add("wrong"); });
        setTimeout(() => [a, tile].forEach(x => x.classList.remove("wrong")), 520);
        announce(book, "Not that pair. Try another.");
      }
    });

    back.addEventListener("click", () => {
      book.dataset.view = "book";
      count.textContent = "All fixed for today";
      $$(".blist small", book).forEach(s => { s.textContent = "Fixed today"; s.classList.add("fixed"); });
      announce(book, "Back in the notebook. All fixed for today.");
      setTimeout(() => start.focus({ preventScroll: true }), 160);
    });
  }

  /* 5. Step along a chapter, one short sitting at a time */
  const path = $(".path");
  if (path) {
    const t = timers();
    const map = $(".map", path);
    const stops = $$(".stop", path);
    const labels = $$("text", path);
    const segs = $$(".seg", path).map(s => {
      const on = s.cloneNode();
      on.setAttribute("class", "segon");
      s.after(on);
      return on;
    });
    const titles = $$(".pt", path), mins = $$(".pm", path), btn = $(".pgo", path), btnLabels = $$(".pl", path);
    let at = 2, intro = false;

    function render() {
      stops.forEach((s, i) => { s.classList.toggle("done", i < at); s.classList.toggle("now", i === at); });
      labels.forEach((l, i) => { l.classList.toggle("done", i < at); l.classList.toggle("now", i === at); });
      segs.forEach((s, i) => s.classList.toggle("on", i < at));
      showOne(titles, Math.max(at, 2), "i");
      showOne(mins, Math.max(at, 2), "i");
      showOne(btnLabels, at >= stops.length ? "again" : "go");
    }
    function pop(s) {
      if (calm()) return;
      s.classList.remove("pop"); void s.getBoundingClientRect(); s.classList.add("pop");
      setTimeout(() => s.classList.remove("pop"), 500);
    }

    if (!calm() && "IntersectionObserver" in window) {
      at = 0; intro = true; render();
      onView(path, () => {
        if (!intro) return;
        [1, 2].forEach((n, i) => t.at(350 + i * 450, () => { pop(stops[n - 1]); at = n; render(); if (n === 2) intro = false; }));
      }, 0.5);
    } else render();

    btn.addEventListener("click", () => {
      t.clear();
      if (intro) { intro = false; at = 2; }
      if (at >= stops.length) {
        at = 2; render();
        announce(path, "Back at A note of thanks.");
        return;
      }
      const doneName = labels[at].textContent;
      pop(stops[at]);
      at++;
      render();
      announce(path, at >= stops.length
        ? doneName + " done. Chapter 2 is done. You can stop here."
        : doneName + " done. Next: " + labels[at].textContent + ".");
    });
  }

  reduce.addEventListener && reduce.addEventListener("change", () => voices.forEach(v => v.stop()));
})();
