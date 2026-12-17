/* trainers.js – Trainers page */
(async function () {
  const grid = document.getElementById("trainerGrid");
  try {
    const trainers = await PF.loadJSON("data/trainers.json");
    grid.innerHTML = trainers.map(PF.trainerCard).join("");
  } catch (err) { PF.showError(grid, err); }
})();
