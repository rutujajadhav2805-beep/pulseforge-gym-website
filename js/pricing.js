/* pricing.js – Pricing page: monthly/yearly toggle + FAQ accordion */
(async function () {
  const grid = document.getElementById("planGrid");
  const toggle = document.getElementById("billing");
  const note = document.getElementById("billNote");
  let plans = [];
  try {
    plans = await PF.loadJSON("data/plans.json");
    const faq = await PF.loadJSON("data/faq.json");
    document.getElementById("faqList").innerHTML = faq.map((f, i) => `
      <div class="accordion-item">
        <h3 class="accordion-header"><button class="accordion-button ${i ? "collapsed" : ""} pf-display fs-5" type="button" data-bs-toggle="collapse" data-bs-target="#f${i}" aria-expanded="${i === 0}">${PF.esc(f.q)}</button></h3>
        <div id="f${i}" class="accordion-collapse collapse ${i ? "" : "show"}" data-bs-parent="#faqList"><div class="accordion-body text-muted">${PF.esc(f.a)}</div></div>
      </div>`).join("");
  } catch (err) { PF.showError(grid, err); return; }

  function render() {
    const yearly = toggle.checked;
    note.textContent = yearly ? "Billed yearly · save 20%" : "Billed monthly";
    grid.innerHTML = plans.map(p => `
      <div class="col-md-6 col-lg-4 reveal visible"><div class="pf-card plan ${p.popular ? "popular" : ""}">
        ${p.popular ? '<span class="ribbon">Most popular</span>' : ""}
        <h3>${PF.esc(p.name)}</h3>
        <p class="price mb-0">${PF.inr(yearly ? p.yearly : p.monthly)}<small> / month</small></p>
        ${yearly ? `<small class="text-muted"><s>${PF.inr(p.monthly)}</s> billed ${PF.inr(p.yearly * 12)} per year</small>` : ""}
        <ul class="checks">${p.features.map(f => `<li>${PF.esc(f)}</li>`).join("")}</ul>
        <a class="btn ${p.popular ? "btn-lime" : "btn-outline-lime"} w-100" href="booking.html?plan=${p.id}">Choose ${PF.esc(p.name)}</a>
      </div></div>`).join("");
  }
  toggle.addEventListener("change", render);
  render();
})();
