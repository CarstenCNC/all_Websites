/* =========================================================================
   step2part – Effekte
   1) Fliegende Späne + Funken (Canvas) im Hero
   2) Scroll-Reveal (IntersectionObserver)
   3) Animierte Kennzahlen (Counter)
   Alles respektiert prefers-reduced-motion.
   ========================================================================= */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------
     1) SPÄNE + FUNKEN
     Emittiert Metallspäne (rotierende Splitter) und heiße Funken aus einer
     "Werkzeug"-Zone. Späne fliegen mit Schwerkraft, Funken glühen und
     verlöschen. Partikelzahl gedeckelt für Performance.
  --------------------------------------------------------------------- */
  function initSparks() {
    var canvas = document.getElementById("spark-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var W = 0, H = 0, dpr = 1;
    var chips = [], sparks = [];
    var MAX_CHIPS = 46, MAX_SPARKS = 70, emitDelay = 60;
    var paused = false;
    var inView = true, rafId = 0, resizeRaf = 0, lastEmit = 0, lastFrame = 0;

    var chipColors = ["#d4d4d4", "#bfbfbf", "#9a9a9a", "#d7b489", "#7f7f7f"];
    var sparkColors = ["#ffd27a", "#ff9a3d", "#ff6a3d", "#ffe6a8"];

    function resize() {
      var r = canvas.parentElement.getBoundingClientRect();
      W = r.width; H = r.height;
      var pixelBudget = 5000000;
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(pixelBudget / Math.max(1, W * H)));
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var compact = W <= 720 || (navigator.connection && navigator.connection.saveData);
      MAX_CHIPS = compact ? 28 : 46;
      MAX_SPARKS = compact ? 42 : 70;
      emitDelay = compact ? 82 : 60;
      chips = chips.slice(-MAX_CHIPS);
      sparks = sparks.slice(-MAX_SPARKS);
    }

    function scheduleResize() {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(function () {
        resizeRaf = 0;
        resize();
        if (reduce) drawStatic();
      });
    }

    // Emitterzone: rechts oben (wie an einer Spindel), zufällige Streuung
    function emitter() {
      var compact = W <= 720;
      return {
        x: W * (compact ? 0.8 + Math.random() * 0.17 : 0.67 + Math.random() * 0.27),
        y: H * (compact ? 0.07 + Math.random() * 0.13 : 0.1 + Math.random() * 0.22)
      };
    }

    function spawnChip() {
      if (chips.length >= MAX_CHIPS) return;
      var e = emitter();
      chips.push({
        x: e.x, y: e.y,
        vx: -(1.4 + Math.random() * 3.2),
        vy: -(0.6 + Math.random() * 1.8),
        g: 0.045 + Math.random() * 0.04,
        len: 6 + Math.random() * 12,
        w: 1.4 + Math.random() * 2.2,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 0, ttl: 130 + Math.random() * 90,
        color: chipColors[(Math.random() * chipColors.length) | 0],
        curl: 0.6 + Math.random() * 0.6
      });
    }

    function spawnSpark() {
      if (sparks.length >= MAX_SPARKS) return;
      var e = emitter();
      var a = Math.PI + (Math.random() - 0.5) * 1.5; // Richtung ~ nach links
      var sp = 1.5 + Math.random() * 4;
      sparks.push({
        x: e.x, y: e.y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.5,
        g: 0.05,
        r: 0.8 + Math.random() * 1.6,
        life: 0, ttl: 26 + Math.random() * 34,
        color: sparkColors[(Math.random() * sparkColors.length) | 0]
      });
    }

    function step(ts) {
      rafId = 0;
      if (reduce || !inView || document.hidden) return;
      var dt = lastFrame ? Math.min((ts - lastFrame) / 16.667, 2) : 1;
      lastFrame = ts;
      ctx.clearRect(0, 0, W, H);

      if (ts - lastEmit > emitDelay) {
        lastEmit = ts;
        var n = 1 + (Math.random() * 2 | 0);
        for (var i = 0; i < n; i++) spawnChip();
        for (var j = 0; j < 3; j++) spawnSpark();
      }

      // Funken
      for (var s = sparks.length - 1; s >= 0; s--) {
        var p = sparks[s];
        p.life += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.life > p.ttl || p.y > H + 20) { sparks.splice(s, 1); continue; }
        var k = 1 - p.life / p.ttl;
        ctx.globalAlpha = k * (p.x < W * 0.48 ? 0.38 : 1);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color; ctx.shadowBlur = 8;
        ctx.fill();
        // kurzer Schweif
        ctx.shadowBlur = 0;
        ctx.strokeStyle = p.color; ctx.globalAlpha = k * 0.5; ctx.lineWidth = p.r * 0.7;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 2, p.y - p.vy * 2); ctx.stroke();
      }
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;

      // Späne (gekrümmte Splitter)
      for (var c = chips.length - 1; c >= 0; c--) {
        var q = chips[c];
        q.life += dt; q.vy += q.g * dt; q.vx *= Math.pow(0.995, dt); q.x += q.vx * dt; q.y += q.vy * dt; q.rot += q.vr * dt;
        if (q.life > q.ttl || q.y > H + 30 || q.x < -30) { chips.splice(c, 1); continue; }
        var kk = q.life < 20 ? q.life / 20 : (q.life > q.ttl - 30 ? (q.ttl - q.life) / 30 : 1);
        ctx.save();
        ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.globalAlpha = Math.max(0, kk) * 0.9 * (q.x < W * 0.48 ? 0.45 : 1);
        ctx.strokeStyle = q.color; ctx.lineWidth = q.w; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-q.len / 2, 0);
        ctx.quadraticCurveTo(0, -q.len * q.curl, q.len / 2, 0); // typische Span-Krümmung
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(step);
    }

    function start() {
      if (reduce || paused || !inView || document.hidden || rafId) return;
      lastFrame = 0;
      rafId = requestAnimationFrame(step);
    }

    function stop() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      lastFrame = 0;
    }

    function drawStatic() {
      chips = [];
      for (var m = 0; m < 14; m++) spawnChip();
      chips.forEach(function (q) { q.x = W * Math.random() * 0.45 + W * 0.5; q.y = H * Math.random(); });
      ctx.clearRect(0, 0, W, H);
      chips.forEach(function (q) {
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.globalAlpha = 0.42; ctx.strokeStyle = q.color; ctx.lineWidth = q.w; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-q.len / 2, 0); ctx.quadraticCurveTo(0, -q.len * q.curl, q.len / 2, 0); ctx.stroke();
        ctx.restore();
      });
    }

    resize();
    window.addEventListener("resize", scheduleResize, { passive: true });

    if (reduce) {
      drawStatic();
      return;
    }

    var control = document.createElement("button");
    var english = document.documentElement.lang === "en";
    control.type = "button";
    control.className = "motion-toggle";
    control.setAttribute("aria-pressed", "false");
    control.textContent = english ? "Pause animation" : "Animation pausieren";
    canvas.parentElement.appendChild(control);
    control.addEventListener("click", function () {
      paused = !paused;
      canvas.parentElement.classList.toggle("motion-paused", paused);
      control.setAttribute("aria-pressed", String(paused));
      control.textContent = paused ? (english ? "Resume animation" : "Animation fortsetzen") : (english ? "Pause animation" : "Animation pausieren");
      if (paused) stop(); else start();
    });

    // Pausieren, wenn Hero nicht sichtbar (Performance/Akku)
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          inView = en.isIntersecting;
          if (inView) start();
          else stop();
        });
      }, { threshold: 0.01 }).observe(canvas.parentElement);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });
    start();
  }

  /* ---------------------------------------------------------------------
     2) SCROLL-REVEAL
  --------------------------------------------------------------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------------
     3) COUNTER  (<span data-count="250" data-suffix="+">)
  --------------------------------------------------------------------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var dec = (el.getAttribute("data-decimals") | 0);
    var dur = 1400, t0 = null;
    function frame(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var v = target * eased;
      el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString(S2P && S2P.lang === "en" ? "en-US" : "de-DE");
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = dec ? target.toFixed(dec) : Math.round(target).toLocaleString(S2P && S2P.lang === "en" ? "en-US" : "de-DE");
    }
    requestAnimationFrame(frame);
  }
  function initCounters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  }

  function boot() {
    initSparks(); initReveal(); initCounters();
    requestAnimationFrame(function () { document.documentElement.classList.add("js"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
