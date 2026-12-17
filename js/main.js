/* ============================================================
   main.js – behaviour shared by all pages:
   scroll-reveal animation, animated counters, back-to-top.
   ============================================================ */
(function () {
  /* Reveal elements as they scroll into view.
     A MutationObserver also picks up cards that JS adds later. */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }), { threshold: 0.12 })
    : null;

  function watch(root = document) {
    root.querySelectorAll(".reveal:not(.visible)").forEach(el => io ? io.observe(el) : el.classList.add("visible"));
  }
  watch();
  new MutationObserver(() => watch()).observe(document.body, { childList: true, subtree: true });

  /* Count-up numbers: <span data-count="1200" data-suffix="+"> */
  window.runCounters = function (root = document) {
    root.querySelectorAll("[data-count]").forEach(el => {
      const end = +el.dataset.count, suffix = el.dataset.suffix || "", dur = 1400, t0 = performance.now();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function tick(now) {
        const p = reduce ? 1 : Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN") + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  };

  /* Back-to-top button */
  const toTop = document.getElementById("toTop");
  if (toTop) {
    addEventListener("scroll", () => toTop.classList.toggle("show", scrollY > 500), { passive: true });
    toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  }
})();
