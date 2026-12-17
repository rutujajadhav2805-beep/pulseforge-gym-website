/* booking.js – Booking page: validation, localStorage bookings, confirmation modal */
(async function () {
  const form = document.getElementById("bookingForm");
  const classSel = document.getElementById("classId");
  const planSel = document.getElementById("plan");
  const dateInp = document.getElementById("date");
  const list = document.getElementById("myBookings");
  const KEY = "pf_bookings";
  let classes = [], plans = [];

  try {
    [classes, plans] = await Promise.all([PF.loadJSON("data/classes.json"), PF.loadJSON("data/plans.json")]);
  } catch (err) { PF.showError(document.getElementById("formError"), err); return; }

  // Fill the dropdowns from JSON
  classSel.innerHTML = '<option value="">Choose a class…</option>' + classes.map(c =>
    `<option value="${c.id}">${PF.esc(c.name)} – ${c.days.join("/")} ${PF.esc(c.time)}</option>`).join("");
  planSel.innerHTML = '<option value="">No plan, just the free class</option>' + plans.map(p =>
    `<option value="${p.id}">${PF.esc(p.name)} – ${PF.inr(p.monthly)}/month</option>`).join("");

  // Pre-select from ?class=...&plan=...
  const params = new URLSearchParams(location.search);
  if (params.get("class")) classSel.value = params.get("class");
  if (params.get("plan")) planSel.value = params.get("plan");

  // Date can't be in the past (use local date, not UTC)
  const pad = n => String(n).padStart(2, "0");
  const t = new Date();
  dateInp.min = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;

  // Custom rule: the date's weekday must be one the class runs on
  function checkDay() {
    const c = classes.find(x => x.id === classSel.value);
    dateInp.setCustomValidity("");
    const feedback = document.getElementById("dateFeedback");
    feedback.textContent = "Please pick a date.";
    if (c && dateInp.value) {
      const [y, m, d] = dateInp.value.split("-").map(Number);
      const day = PF.DAYS[new Date(y, m - 1, d).getDay()];
      if (!c.days.includes(day)) {
        dateInp.setCustomValidity("wrong day");
        feedback.textContent = `${c.name} runs on ${c.days.join(", ")}. ${day} is not one of them.`;
      }
    }
  }
  classSel.addEventListener("change", checkDay);
  dateInp.addEventListener("change", checkDay);

  function renderBookings() {
    const items = PF.store.get(KEY, []);
    if (!items.length) { list.innerHTML = '<p class="text-muted mb-0">No bookings yet. Your confirmed classes will appear here.</p>'; return; }
    list.innerHTML = items.map(b => `
      <div class="booking-item d-flex justify-content-between align-items-center gap-2 mb-2">
        <div><strong>${PF.esc(b.className)}</strong><br>
          <small class="text-muted"><i class="bi bi-calendar-event me-1"></i>${PF.esc(b.date)} · ${PF.esc(b.time)} · ${PF.esc(b.name)}</small></div>
        <button class="btn btn-sm btn-outline-danger" data-cancel="${b.ref}" aria-label="Cancel booking ${PF.esc(b.ref)}"><i class="bi bi-trash"></i></button>
      </div>`).join("");
  }

  list.addEventListener("click", e => {
    const btn = e.target.closest("[data-cancel]");
    if (!btn) return;
    PF.store.set(KEY, PF.store.get(KEY, []).filter(b => b.ref !== btn.dataset.cancel));
    renderBookings();
    PF.toast("Booking cancelled.", "warn");
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    checkDay();
    form.classList.add("was-validated");
    if (!form.checkValidity()) { form.querySelector(":invalid").focus(); return; }

    const c = classes.find(x => x.id === classSel.value);
    const booking = {
      ref: "PF" + Date.now().toString(36).toUpperCase(),
      name: form.fullName.value.trim(), email: form.email.value.trim(), phone: form.phone.value.trim(),
      classId: c.id, className: c.name, time: c.time, date: dateInp.value,
      plan: planSel.value, notes: form.notes.value.trim()
    };
    const all = PF.store.get(KEY, []);
    all.unshift(booking);
    PF.store.set(KEY, all);

    document.getElementById("modalBody").innerHTML =
      `Thanks <strong>${PF.esc(booking.name)}</strong>! You're booked into <strong>${PF.esc(c.name)}</strong> on
       <strong>${PF.esc(booking.date)}</strong> at <strong>${PF.esc(c.time)}</strong>.<br>
       <span class="text-muted">Reference: ${booking.ref}. Arrive 10 minutes early.</span>`;
    new bootstrap.Modal(document.getElementById("okModal")).show();
    form.reset(); form.classList.remove("was-validated");
    renderBookings();
  });

  renderBookings();
})();
