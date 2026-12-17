/* calculator.js – BMI + daily calorie calculator (Home page) */
(function () {
  const form = document.getElementById("bmiForm");
  if (!form) return;
  const out = document.getElementById("bmiOut");
  const marker = document.getElementById("bmiMarker");

  form.addEventListener("submit", e => {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) { out.textContent = ""; return; }

    const h = parseFloat(form.height.value) / 100;   // cm -> m
    const w = parseFloat(form.weight.value);          // kg
    const age = parseInt(form.age.value, 10);
    const male = form.gender.value === "male";

    const bmi = w / (h * h);
    const label = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy range" : bmi < 30 ? "Overweight" : "Obese range";

    // Mifflin-St Jeor equation for resting energy, ×1.4 for a lightly active person
    const bmr = 10 * w + 6.25 * (h * 100) - 5 * age + (male ? 5 : -161);
    const maintain = Math.round(bmr * 1.4 / 10) * 10;

    out.innerHTML = `Your BMI is <span class="text-success">${bmi.toFixed(1)}</span> · ${label}<br>
      <small class="text-muted fw-normal">About ${maintain.toLocaleString("en-IN")} kcal/day to maintain your weight (estimate).</small>`;
    // Position marker on bar: map BMI 15..40 to 0..100%
    marker.style.left = Math.max(0, Math.min(100, ((bmi - 15) / 25) * 100)) + "%";
  });

  form.addEventListener("reset", () => {
    form.classList.remove("was-validated");
    out.textContent = ""; marker.style.left = "0%";
  });
})();
