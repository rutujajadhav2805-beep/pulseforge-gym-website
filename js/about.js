/* about.js – About page: values + animated stats */
(async function () {
  try {
    const site = await PF.loadJSON("data/site.json");
    document.getElementById("values").innerHTML = site.values.map(v => `
      <div class="col-md-4 reveal"><div class="pf-card">
        <div class="icon-box"><i class="bi ${PF.esc(v.icon)}"></i></div>
        <h3>${PF.esc(v.title)}</h3><p>${PF.esc(v.text)}</p></div></div>`).join("");
    const stats = document.getElementById("aboutStats");
    stats.innerHTML = site.stats.map(s => `
      <div class="col-6"><div class="pf-card text-center">
        <div class="price"><span data-count="${s.value}" data-suffix="${s.suffix}">0</span></div>
        <p>${PF.esc(s.label)}</p></div></div>`).join("");
    runCounters(stats);
  } catch (err) { PF.showError(document.getElementById("values"), err); }
})();
