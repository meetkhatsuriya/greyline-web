/*
 * Greyline Web scroll scenes.
 * Sets a CSS variable --p (0 to 1) on every [data-scene] element as the page scrolls,
 * so the homepage animations are plain CSS driven by scroll position.
 *   data-scene="pin"    progress across a tall section with a sticky child
 *   data-scene="enter"  progress as the element moves up the viewport
 *   data-scene-min      below this viewport width, use data-scene-fallback instead
 * Also counts up [data-countup] numbers when they come into view.
 */
(function () {
  if (window.__glScenes) return;
  window.__glScenes = true;

  var mq = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce = !!(mq && mq.matches);
  var els = [];
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };

  function collect() {
    els = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
    measure();
  }
  /* Cache scene geometry so scrolling never forces layout reads.
     Re-measured on resize and client-side navigation only. */
  function measure() {
    var sy = window.scrollY || 0;
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      el.__top = r.top + sy;
      el.__height = r.height;
      el.__track = undefined;
    });
  }

  function update() {
    var vh = window.innerHeight, vw = window.innerWidth, sy = window.scrollY || 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var min = +(el.getAttribute("data-scene-min") || 0);
      if (reduce || vw < min) {
        el.style.setProperty("--p", el.getAttribute("data-scene-fallback") || (el.getAttribute("data-scene") === "pin" ? "0" : "1"));
        continue;
      }
      var top = el.__top - sy, bottom = top + el.__height;
      // Off screen: nothing to animate (but make sure it rests at its end state).
      if (bottom < -vh * 0.5 || top > vh * 1.5) {
        var rest = bottom < 0 ? "1" : "0";
        if (el.__p !== rest) { el.__p = rest; el.style.setProperty("--p", rest); }
        continue;
      }
      var p;
      if (el.getAttribute("data-scene") === "pin") {
        p = -top / Math.max(1, el.__height - vh);
      } else {
        var s = +(el.getAttribute("data-scene-start") || 0.9);
        var e = +(el.getAttribute("data-scene-end") || 0.4);
        p = (vh * s - top) / (vh * (s - e));
      }
      var v = clamp(p).toFixed(3);
      if (el.__p !== v) { el.__p = v; el.style.setProperty("--p", v); }
      if (el.__track === undefined) {
        var t = el.querySelector("[data-track]");
        el.__track = t && t.parentElement ? Math.max(0, t.scrollWidth - t.parentElement.clientWidth) : 0;
        if (t) el.style.setProperty("--track", el.__track + "px");
      }
    }
  }

  var raf = 0;
  function request() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(); }); }

  var io = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          var el = en.target, to = +el.getAttribute("data-countup"), t0 = performance.now();
          (function step(t) {
            var k = Math.min(1, (t - t0) / 1400);
            el.textContent = String(Math.round(to * (k >= 1 ? 1 : 1 - Math.pow(2, -10 * k))));
            if (k < 1) requestAnimationFrame(step);
          })(t0);
        });
      }, { threshold: 0.5 })
    : null;

  function prepareCounters() {
    if (reduce || !io) return;
    document.querySelectorAll("[data-countup]:not([data-cu])").forEach(function (el) {
      el.setAttribute("data-cu", "1");
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return; // already on screen: leave the final value
      el.textContent = "0";
      io.observe(el);
    });
  }


  /* Desktop mouse parallax for the hero deck: lerped --mxp/--myp (-1..1),
     hover-capable pointers only, never under reduced motion. */
  var mx = 0, my = 0, tx = 0, ty = 0, hero = null, pRaf = 0, heroRect = null, lastT = 0;
  function parallaxStep(t) {
    pRaf = 0;
    var dt = lastT ? Math.min(50, t - lastT) : 16.7;
    lastT = t;
    var f = 1 - Math.pow(0.94, dt / 16.7);
    mx += (tx - mx) * f; my += (ty - my) * f;
    if (hero) {
      hero.style.setProperty("--mxp", mx.toFixed(3));
      hero.style.setProperty("--myp", my.toFixed(3));
    }
    if (Math.abs(tx - mx) > 0.001 || Math.abs(ty - my) > 0.001) pRaf = requestAnimationFrame(parallaxStep);
    else lastT = 0;
  }
  if (!reduce && window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", function (e) {
      if (!hero || !document.contains(hero)) { hero = document.querySelector(".hero-deck"); heroRect = null; }
      if (!hero) return;
      if ((window.scrollY || 0) > window.innerHeight * 2) { tx = 0; ty = 0; }
      else {
        tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
        ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
      }
      if (!pRaf) pRaf = requestAnimationFrame(parallaxStep);
    }, { passive: true });
  }

  /* Pause decorative loops (hero float, results slider) while offscreen.
     Slides and bars pause together, so sync is preserved; hover never pauses. */
  var pauseIo = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          en.target.classList.toggle("anim-paused", !en.isIntersecting);
        });
      }, { rootMargin: "80px" })
    : null;
  function preparePauses() {
    if (!pauseIo) return;
    document.querySelectorAll(".hero-deck, .results-slider, .logo-wall, .marquee-focus-pause, .ticker").forEach(function (el) {
      if (!el.__pauseObserved) { el.__pauseObserved = true; pauseIo.observe(el); }
    });
  }

  function init() { collect(); update(); prepareCounters(); preparePauses(); }

  if (mq && mq.addEventListener) {
    mq.addEventListener("change", function () {
      reduce = mq.matches;
      els.forEach(function (el) { el.__p = undefined; });
      update();
      prepareCounters();
    });
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", function () { measure(); heroRect = null; request(); });
  window.addEventListener("load", function () { measure(); request(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Client-side navigation swaps the page content: pick up new scenes.
  var moQueued = false;
  var mo = new MutationObserver(function (list) {
    if (moQueued) return;
    for (var i = 0; i < list.length; i++) {
      var added = list[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        var n = added[j];
        if (n.nodeType === 1 && (n.matches("[data-scene],[data-countup],.hero-deck,.results-slider,.logo-wall,.marquee-focus-pause,.ticker") ||
            (n.querySelector && n.querySelector("[data-scene],[data-countup],.hero-deck,.results-slider,.logo-wall,.marquee-focus-pause,.ticker")))) {
          moQueued = true;
          requestAnimationFrame(function () {
            moQueued = false;
            collect(); prepareCounters(); preparePauses(); request();
          });
          return;
        }
      }
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });
})();
