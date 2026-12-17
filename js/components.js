/* ============================================================
   components.js – builds the shared navbar and footer with JS,
   so we write them once instead of copying into every page.
   ============================================================ */
(function () {
  const NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About", href: "about.html" },
    { id: "classes", label: "Classes", href: "classes.html" },
    { id: "trainers", label: "Trainers", href: "trainers.html" },
    { id: "pricing", label: "Pricing", href: "pricing.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];
  const page = document.body.dataset.page;

  const links = NAV.map(n =>
    `<li class="nav-item"><a class="nav-link ${n.id === page ? "active" : ""}" ${n.id === page ? 'aria-current="page"' : ""} href="${n.href}">${n.label}</a></li>`
  ).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
    <nav class="navbar navbar-expand-lg sticky-top pf-nav">
      <div class="container">
        <a class="navbar-brand brand" href="index.html" aria-label="PulseForge Fitness home"><img src="images/favicon.svg" alt="" width="34" height="34"><span class="brand-text">PULSE<b>FORGE</b></span></a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"
                aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            ${links}
            <li class="nav-item ms-lg-2 mt-2 mt-lg-0">
              <button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle light / dark theme"><i class="bi bi-sun-fill"></i></button>
            </li>
            <li class="nav-item ms-lg-2 mt-2 mt-lg-0"><a class="btn btn-lime btn-sm px-3 py-2" href="booking.html">Book a Class</a></li>
          </ul>
        </div>
      </div>
    </nav>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <a class="brand" href="index.html" aria-label="PulseForge home"><img src="images/favicon.svg" alt="" width="34" height="34"><span class="brand-text">PULSE<b>FORGE</b></span></a>
            <p class="text-muted mt-3" style="max-width:320px">Strength, cardio, yoga and community under one roof. Train smarter, feel stronger.</p>
            <div class="social mt-3">
              <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
              <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
              <a href="#" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
            </div>
          </div>
          <div class="col-6 col-lg-2"><h4>Explore</h4>
            <ul><li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li><li><a href="classes.html">Classes</a></li><li><a href="trainers.html">Trainers</a></li></ul></div>
          <div class="col-6 col-lg-2"><h4>More</h4>
            <ul><li><a href="pricing.html">Pricing</a></li><li><a href="pricing.html#faq">FAQ</a></li><li><a href="booking.html">Book a Class</a></li><li><a href="contact.html">Contact</a></li></ul></div>
          <div class="col-lg-4"><h4>Visit us</h4>
            <ul>
              <li><i class="bi bi-geo-alt me-2"></i>12 Fitness Lane, Main Road, Your City</li>
              <li><i class="bi bi-telephone me-2"></i>+91 98XXX XXXXX</li>
              <li><i class="bi bi-envelope me-2"></i>hello@pulseforge.example</li>
              <li><i class="bi bi-clock me-2"></i>Mon – Sat 5:30 AM – 10 PM · Sun 7 AM – 12 PM</li>
            </ul>
          </div>
        </div>
        <p class="copy mb-0">© ${year} PulseForge Fitness Studio. All rights reserved.</p>
      </div>
    </footer>
    <button id="toTop" type="button" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* ---- Light / dark theme toggle (remembered in localStorage) ---- */
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  function paintIcon() {
    if (!btn) return;
    const dark = root.getAttribute("data-bs-theme") !== "light";
    btn.innerHTML = dark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
  }
  paintIcon();
  if (btn) {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-bs-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-bs-theme", next);
      try { localStorage.setItem("pf-theme", next); } catch (e) { /* storage blocked – ignore */ }
      paintIcon();
    });
  }
})();
