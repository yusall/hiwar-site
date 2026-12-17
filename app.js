(() => {
  window.hiwarReady = true;
  const stage = document.querySelector(".stage");
  if (!stage) return;
  const msgs = [...stage.querySelectorAll(".msg")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  /* The conversation: typing dots, then each line, one at a time */
  let timers = [];
  let started = false;
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function showAll() {
    clear();
    msgs.forEach(m => { m.classList.remove("is-typing"); m.classList.add("is-shown"); });
  }

  function play(delay, keepTyping) {
    clear();
    msgs.forEach((m, i) => {
      m.classList.remove("is-shown");
      if (!(keepTyping && i === 0)) m.classList.remove("is-typing");
    });
    let t = delay;
    msgs.forEach(m => {
      if (m.classList.contains("them")) {
        const words = m.querySelectorAll(".w").length;
        at(t, () => m.classList.add("is-typing"));
        t += (t === delay ? 300 : 420) + words * 90;
        at(t, () => { m.classList.remove("is-typing"); m.classList.add("is-shown"); });
        t += 320;
      } else {
        t += 450;
        at(t, () => m.classList.add("is-shown"));
      }
    });
  }

  function start() {
    if (started) return;
    started = true;
    if (reduce.matches) { showAll(); return; }
    msgs[0].classList.add("is-typing");
    const fonts = document.fonts ? document.fonts.load('1em "Scheherazade New"', "مرحبا") : Promise.resolve();
    Promise.race([fonts, new Promise(r => setTimeout(r, 400))]).then(() => play(0, true));
  }

  const inView = stage.getBoundingClientRect().top < innerHeight * 0.75;
  if (reduce.matches || inView || !("IntersectionObserver" in window)) {
    start();
  } else {
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { io.disconnect(); start(); }
    }, { threshold: 0.35 });
    io.observe(stage);
  }

  reduce.addEventListener?.("change", e => { if (e.matches) showAll(); });

  const replay = stage.querySelector(".replay");
  replay?.addEventListener("click", () => {
    closeGloss();
    if (reduce.matches) { showAll(); return; }
    started = true;
    msgs.forEach(m => m.classList.remove("is-shown", "is-typing"));
    play(260);
  });

  /* Tap a word to see what it means */
  let open = null;
  function closeGloss() {
    if (!open) return;
    open.classList.remove("open");
    open.querySelector(".w").setAttribute("aria-expanded", "false");
    open = null;
  }
  stage.addEventListener("click", e => {
    const btn = e.target.closest(".w");
    if (!btn) { closeGloss(); return; }
    const wd = btn.parentElement;
    if (open === wd) { closeGloss(); return; }
    closeGloss();
    wd.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
    open = wd;
  });
  document.addEventListener("click", e => { if (!stage.contains(e.target)) closeGloss(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && open) {
      const btn = open.querySelector(".w");
      closeGloss();
      btn.focus();
    }
  });
})();
