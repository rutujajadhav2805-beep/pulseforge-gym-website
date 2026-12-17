/* classes.js – Classes page: filter by category, day and search text */
(async function () {
  const grid = document.getElementById("classGrid");
  const tbody = document.querySelector("#schedule tbody");
  const search = document.getElementById("search");
  const daySel = document.getElementById("daySel");
  const count = document.getElementById("count");
  const chips = document.querySelectorAll(".filter-btn");
  let classes = [], trainers = [], category = "all";

  try {
    [classes, trainers] = await Promise.all([PF.loadJSON("data/classes.json"), PF.loadJSON("data/trainers.json")]);
  } catch (err) { PF.showError(grid, err); return; }

  const coach = id => (trainers.find(t => t.id === id) || { name: "TBA" }).name;

  function render() {
    const q = search.value.trim().toLowerCase();
    const day = daySel.value;
    const list = classes.filter(c =>
      (category === "all" || c.category === category) &&
      (day === "all" || c.days.includes(day)) &&
      (!q || (c.name + " " + coach(c.trainerId) + " " + c.level).toLowerCase().includes(q)));

    count.textContent = `${list.length} class${list.length === 1 ? "" : "es"} found`;
    grid.innerHTML = list.length
      ? list.map(c => PF.classCard(c, trainers)).join("")
      : `<div class="col-12 text-center text-muted py-5"><i class="bi bi-emoji-neutral fs-1 d-block"></i>No classes match. Try different filters.</div>`;

    tbody.innerHTML = list.map(c => `<tr>
      <td>${c.days.join(" / ")}</td><td>${PF.esc(c.time)}</td>
      <td><strong>${PF.esc(c.name)}</strong> <span class="badge badge-cat badge-${c.category} ms-1">${PF.CAT[c.category]}</span></td>
      <td>${PF.esc(coach(c.trainerId))}</td><td>${c.duration} min</td>
      <td><a class="btn btn-sm btn-outline-lime" href="booking.html?class=${encodeURIComponent(c.id)}">Book</a></td></tr>`).join("");
  }

  chips.forEach(b => b.addEventListener("click", () => {
    chips.forEach(x => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
    b.classList.add("active"); b.setAttribute("aria-pressed", "true");
    category = b.dataset.f; render();
  }));
  search.addEventListener("input", render);
  daySel.addEventListener("change", render);
  render();
})();
