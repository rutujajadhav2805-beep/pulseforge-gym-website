/* home.js – Home page: stats, services, featured classes, testimonials */
(async function () {
  const $ = id => document.getElementById(id);
  try {
    const [site, classes, trainers, reviews] = await Promise.all([
      PF.loadJSON("data/site.json"), PF.loadJSON("data/classes.json"),
      PF.loadJSON("data/trainers.json"), PF.loadJSON("data/testimonials.json")
    ]);

    // Hero stats (first three)
    $("heroStats").innerHTML = site.stats.slice(0, 3).map(s =>
      `<div class="col-4 hero-stat"><strong><span data-count="${s.value}" data-suffix="${s.suffix}">0</span></strong><span>${PF.esc(s.label)}</span></div>`).join("");
    runCounters($("heroStats"));

    // Services
    $("services").innerHTML = site.services.map(s => `
      <div class="col-md-6 col-lg-4 reveal"><div class="pf-card">
        <div class="icon-box"><i class="bi ${PF.esc(s.icon)}"></i></div>
        <h3>${PF.esc(s.title)}</h3><p>${PF.esc(s.text)}</p></div></div>`).join("");

    // Featured classes: first three
    $("featuredClasses").innerHTML = classes.slice(0, 3).map(c => PF.classCard(c, trainers)).join("");

    // Testimonials carousel
    $("reviewSlides").innerHTML = reviews.map((r, i) => `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <div class="pf-card quote-card">
          <div class="stars mb-2" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
          <p>“${PF.esc(r.text)}”</p>
          <strong>${PF.esc(r.name)}</strong><br><small class="text-muted">PulseForge member</small>
        </div></div>`).join("");
    $("reviewDots").innerHTML = reviews.map((_, i) =>
      `<button type="button" data-bs-target="#reviewCarousel" data-bs-slide-to="${i}" ${i === 0 ? 'class="active" aria-current="true"' : ""} aria-label="Review ${i + 1}"></button>`).join("");
  } catch (err) {
    ["services", "featuredClasses", "reviewSlides"].forEach(id => PF.showError($(id), err));
  }
})();
