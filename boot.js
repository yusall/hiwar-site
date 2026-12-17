document.documentElement.classList.add("js");
setTimeout(function () {
  // If app.js has not run in 4 s, drop the js class so every control falls back to its no-script state
  if (!window.hiwarReady) document.documentElement.classList.remove("js");
}, 4000);
