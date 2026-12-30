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

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = [];
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };

  function collect() { els = Array.prototype.slice.call(document.querySelectorAll("[data-scene]")); }

  function update() {
    var vh = window.innerHeight, vw = window.innerWidth;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var min = +(el.getAttribute("data-scene-min") || 0);
      if (reduce || vw < min) {
        el.style.setProperty("--p", el.getAttribute("data-scene-fallback") || (el.getAttribute("data-scene") === "pin" ? "0" : "1"));
        continue;
      }
      var r = el.getBoundingClientRect();
      // Off screen: nothing to animate (but make sure it rests at its end state).
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) {
        var rest = r.bottom < 0 ? "1" : "0";
        if (el.__p !== rest) { el.__p = rest; el.style.setProperty("--p", rest); }
        continue;
      }
      var p;
      if (el.getAttribute("data-scene") === "pin") {
        p = -r.top / Math.max(1, r.height - vh);
      } else {
        var s = +(el.getAttribute("data-scene-start") || 0.9);
        var e = +(el.getAttribute("data-scene-end") || 0.4);
        p = (vh * s - r.top) / (vh * (s - e));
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
            var k = Math.min(1, (t - t0) / 1600);
            el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 4))));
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
  var mx = 0, my = 0, tx = 0, ty = 0, hero = null, pRaf = 0;
  function parallaxStep() {
    pRaf = 0;
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    if (hero) {
      hero.style.setProperty("--mxp", mx.toFixed(3));
      hero.style.setProperty("--myp", my.toFixed(3));
    }
    if (Math.abs(tx - mx) > 0.001 || Math.abs(ty - my) > 0.001) pRaf = requestAnimationFrame(parallaxStep);
  }
  if (!reduce && window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", function (e) {
      if (!hero || !document.contains(hero)) hero = document.querySelector(".hero-deck");
      if (!hero) return;
      var r = hero.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) { tx = 0; ty = 0; }
      else {
        tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
        ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
      }
      if (!pRaf) pRaf = requestAnimationFrame(parallaxStep);
    }, { passive: true });
  }

  function init() { collect(); update(); prepareCounters(); }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", function () { els.forEach(function (el) { el.__track = undefined; }); request(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Client-side navigation swaps the page content: pick up new scenes.
  var mo = new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var added = list[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        if (added[j].nodeType === 1) { collect(); prepareCounters(); request(); return; }
      }
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });
})();
